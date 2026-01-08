export default {
  name: 'rolemembers',
  description: 'Liste les membres d\'un rôle.',
  category: 'Informations',
  async execute({ message, args }) {
    const role = message.mentions.roles.first() || (args[0] ? message.guild.roles.cache.get(args[0]) : null);
    if (!role) {
      await message.reply('Rôle introuvable.');
      return;
    }
    const members = role.members.map((member) => member.user.tag).join('\n') || 'Aucun membre.';
    await message.reply(`Membres de ${role.name}:\n${members}`);
  },
};
