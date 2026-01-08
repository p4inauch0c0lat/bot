export default {
  name: 'pic',
  description: 'Avatar d\'un utilisateur.',
  category: 'Informations',
  async execute({ message, args }) {
    const user = message.mentions.users.first() || (args[0] ? await message.client.users.fetch(args[0]).catch(() => null) : message.author);
    if (!user) {
      await message.reply('Utilisateur introuvable.');
      return;
    }
    await message.reply(user.displayAvatarURL({ size: 1024 }));
  },
};
