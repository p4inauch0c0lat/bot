import { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } from 'discord.js';

export default {
  name: 'setconfess',
  description: 'Configure le salon des confessions.',
  category: 'Utilitaire',
  async execute({ message, args, db, config }) {
    const channel = message.mentions.channels.first() || (args[0] ? message.guild.channels.cache.get(args[0]) : null);
    if (!channel) {
      await message.reply('Salon introuvable.');
      return;
    }
    await db.run('INSERT OR REPLACE INTO confess (guild, channel) VALUES (?, ?)', [message.guild.id, channel.id]);
    const embed = new EmbedBuilder()
      .setColor(config.color)
      .setTitle('Confession')
      .setDescription('Clique sur le bouton pour te confesser.');
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('confess-button').setLabel('Se confesser').setStyle(ButtonStyle.Primary)
    );
    await channel.send({ embeds: [embed], components: [row] });
    await message.reply('Salon confession configuré.');

    const collector = channel.createMessageComponentCollector({
      filter: (interaction) => interaction.customId === 'confess-button',
      time: 600000,
    });

    collector.on('collect', async (interaction) => {
      await interaction.reply({ content: 'Envoie ta confession en message privé au bot.', ephemeral: true });
    });
  },
};
