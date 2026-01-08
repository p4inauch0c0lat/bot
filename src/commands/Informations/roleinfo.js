import { EmbedBuilder, PermissionsBitField } from 'discord.js';

export default {
  name: 'roleinfo',
  description: 'Infos rôle.',
  category: 'Informations',
  async execute({ message, args, config }) {
    const role = message.mentions.roles.first() || (args[0] ? message.guild.roles.cache.get(args[0]) : null);
    if (!role) {
      await message.reply('Rôle introuvable.');
      return;
    }
    const perms = new PermissionsBitField(role.permissions).toArray().slice(0, 10).join(', ') || 'Aucune';
    const embed = new EmbedBuilder()
      .setColor(config.color)
      .setTitle(role.name)
      .addFields(
        { name: 'ID', value: role.id, inline: true },
        { name: 'Couleur', value: role.hexColor, inline: true },
        { name: 'Permissions', value: perms }
      );
    await message.reply({ embeds: [embed] });
  },
};
