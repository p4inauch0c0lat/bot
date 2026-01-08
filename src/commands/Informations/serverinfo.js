import { EmbedBuilder } from 'discord.js';

export default {
  name: 'serverinfo',
  description: 'Infos serveur.',
  category: 'Informations',
  async execute({ message, config }) {
    const guild = message.guild;
    const embed = new EmbedBuilder()
      .setColor(config.color)
      .setTitle(guild.name)
      .setThumbnail(guild.iconURL({ size: 256 }))
      .addFields(
        { name: 'ID', value: guild.id, inline: true },
        { name: 'Membres', value: `${guild.memberCount}`, inline: true },
        { name: 'Créé le', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:F>`, inline: true }
      );
    await message.reply({ embeds: [embed] });
  },
};
