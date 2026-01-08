import { EmbedBuilder } from 'discord.js';

export default {
  name: 'userinfo',
  description: 'Infos utilisateur.',
  category: 'Informations',
  async execute({ message, args, config }) {
    const member = message.mentions.members.first() || (args[0] ? await message.guild.members.fetch(args[0]).catch(() => null) : message.member);
    if (!member) {
      await message.reply('Utilisateur introuvable.');
      return;
    }
    const roles = member.roles.cache.filter((role) => role.id !== message.guild.id).map((role) => role.toString());
    const embed = new EmbedBuilder()
      .setColor(config.color)
      .setTitle(`Infos de ${member.user.tag}`)
      .addFields(
        { name: 'ID', value: member.id, inline: true },
        { name: 'Créé le', value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:F>`, inline: true },
        { name: 'Rejoint le', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:F>`, inline: true },
        { name: 'Rôles', value: roles.join(', ') || 'Aucun' }
      );
    await message.reply({ embeds: [embed] });
  },
};
