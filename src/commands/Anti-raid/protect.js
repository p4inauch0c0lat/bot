import { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } from 'discord.js';
import { getAntiRaidState, toggleAntiRaid } from './antiRaidHelper.js';

const fields = [
  { key: 'antiban', label: 'AntiBan' },
  { key: 'antieveryone', label: 'AntiEveryone' },
  { key: 'antihere', label: 'AntiHere' },
  { key: 'antilink', label: 'AntiLink' },
  { key: 'antispam', label: 'AntiSpam' },
];

export default {
  name: 'protect',
  description: 'Panneau anti-raid.',
  category: 'Anti-raid',
  async execute({ message, config, db }) {
    const isOwner = config.owners.includes(message.author.id);
    const ownerRow = await db.get('SELECT id FROM owner WHERE id = ?', [message.author.id]);
    if (!isOwner && !ownerRow) {
      await message.reply('Commande réservée aux owners.');
      return;
    }

    const state = await getAntiRaidState(db, message.guild.id);
    const embed = buildEmbed(state, config);
    const row = new ActionRowBuilder().addComponents(
      fields.map((field) =>
        new ButtonBuilder()
          .setCustomId(`protect-${field.key}`)
          .setLabel(field.label)
          .setStyle(state[field.key] === 'on' ? ButtonStyle.Success : ButtonStyle.Secondary)
      )
    );

    const reply = await message.reply({ embeds: [embed], components: [row] });
    const collector = reply.createMessageComponentCollector({
      filter: (interaction) => interaction.user.id === message.author.id,
      time: 120000,
    });

    collector.on('collect', async (interaction) => {
      const key = interaction.customId.replace('protect-', '');
      const result = await toggleAntiRaid({ message, db, config, field: key });
      if (!result.allowed) {
        await interaction.reply({ content: result.reason, ephemeral: true });
        return;
      }
      const updatedState = await getAntiRaidState(db, message.guild.id);
      const updatedEmbed = buildEmbed(updatedState, config);
      const updatedRow = new ActionRowBuilder().addComponents(
        fields.map((field) =>
          new ButtonBuilder()
            .setCustomId(`protect-${field.key}`)
            .setLabel(field.label)
            .setStyle(updatedState[field.key] === 'on' ? ButtonStyle.Success : ButtonStyle.Secondary)
        )
      );
      await interaction.update({ embeds: [updatedEmbed], components: [updatedRow] });
    });

    collector.on('end', async () => {
      const disabledRow = new ActionRowBuilder().addComponents(
        row.components.map((component) => ButtonBuilder.from(component).setDisabled(true))
      );
      await reply.edit({ components: [disabledRow] });
    });
  },
};

function buildEmbed(state, config) {
  return new EmbedBuilder()
    .setColor(config.color)
    .setTitle('Protection Anti-raid')
    .setDescription(
      fields
        .map((field) => `${field.label}: **${state[field.key] === 'on' ? 'ON' : 'OFF'}**`)
        .join('\n')
    );
}
