import {
  ActionRowBuilder,
  EmbedBuilder,
  StringSelectMenuBuilder,
  StringSelectMenuOptionBuilder,
} from 'discord.js';

export default {
  name: 'embed',
  description: 'Builder embed interactif.',
  category: 'Utilitaire',
  async execute({ message, config }) {
    const embed = new EmbedBuilder().setColor(config.color);
    const menu = new StringSelectMenuBuilder()
      .setCustomId('embed-builder')
      .setPlaceholder('Choisir une action')
      .addOptions(
        new StringSelectMenuOptionBuilder().setLabel('Titre').setValue('title'),
        new StringSelectMenuOptionBuilder().setLabel('Description').setValue('description'),
        new StringSelectMenuOptionBuilder().setLabel('Couleur').setValue('color'),
        new StringSelectMenuOptionBuilder().setLabel('Envoyer').setValue('send')
      );
    const row = new ActionRowBuilder().addComponents(menu);

    const reply = await message.reply({ embeds: [embed], components: [row] });

    const collector = reply.createMessageComponentCollector({
      filter: (interaction) => interaction.user.id === message.author.id,
      time: 120000,
    });

    collector.on('collect', async (interaction) => {
      const selection = interaction.values[0];
      if (selection === 'send') {
        await message.channel.send({ embeds: [embed] });
        await interaction.update({ content: 'Embed envoyé.', embeds: [], components: [] });
        collector.stop();
        return;
      }
      await interaction.update({ content: `Envoie la valeur pour ${selection} dans ce salon.`, embeds: [embed] });
      const prompt = await message.channel.awaitMessages({
        filter: (msg) => msg.author.id === message.author.id,
        max: 1,
        time: 30000,
      });
      const input = prompt.first();
      if (!input) {
        await message.reply('Temps écoulé.');
        return;
      }
      if (selection === 'title') embed.setTitle(input.content);
      if (selection === 'description') embed.setDescription(input.content);
      if (selection === 'color') embed.setColor(input.content);
      await input.delete().catch(() => null);
      await reply.edit({ embeds: [embed] });
    });

    collector.on('end', async () => {
      const disabled = StringSelectMenuBuilder.from(menu).setDisabled(true);
      await reply.edit({ components: [new ActionRowBuilder().addComponents(disabled)] });
    });
  },
};
