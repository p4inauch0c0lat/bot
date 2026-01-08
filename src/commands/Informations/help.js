import {
  ActionRowBuilder,
  EmbedBuilder,
  StringSelectMenuBuilder,
  StringSelectMenuOptionBuilder,
} from 'discord.js';

export default {
  name: 'help',
  description: 'Affiche la liste des commandes.',
  category: 'Informations',
  async execute({ message, client, config }) {
    const categories = new Map();
    for (const command of client.commands.values()) {
      const category = command.category || 'Autres';
      if (!categories.has(category)) categories.set(category, []);
      categories.get(category).push(command.name);
    }

    const menu = new StringSelectMenuBuilder()
      .setCustomId('help-menu')
      .setPlaceholder('Choisir une catégorie')
      .addOptions(
        new StringSelectMenuOptionBuilder().setLabel('Informations').setValue('Informations'),
        new StringSelectMenuOptionBuilder().setLabel('Logs').setValue('Logs'),
        new StringSelectMenuOptionBuilder().setLabel('Moderation').setValue('Moderation'),
        new StringSelectMenuOptionBuilder().setLabel('Gestion du bot').setValue('Gestion du bot'),
        new StringSelectMenuOptionBuilder().setLabel('Utilitaire').setValue('Utilitaire')
      );

    const embed = new EmbedBuilder()
      .setColor(config.color)
      .setTitle('Help')
      .setDescription('Sélectionne une catégorie dans le menu.');

    const row = new ActionRowBuilder().addComponents(menu);

    const reply = await message.reply({ embeds: [embed], components: [row] });

    const collector = reply.createMessageComponentCollector({
      filter: (interaction) => interaction.user.id === message.author.id,
      time: 120000,
    });

    collector.on('collect', async (interaction) => {
      const value = interaction.values[0];
      const commands = categories.get(value) || [];
      const updated = EmbedBuilder.from(embed)
        .setTitle(`Help - ${value}`)
        .setDescription(commands.map((cmd) => `\`${cmd}\``).join(', ') || 'Aucune commande.');

      await interaction.update({ embeds: [updated] });
    });

    collector.on('end', async () => {
      const disabledMenu = StringSelectMenuBuilder.from(menu).setDisabled(true);
      const disabledRow = new ActionRowBuilder().addComponents(disabledMenu);
      await reply.edit({ components: [disabledRow] });
    });
  },
};
