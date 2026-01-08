export default {
  name: 'unban',
  description: 'Unban un membre.',
  category: 'Moderation',
  async execute({ message, args }) {
    const userId = args[0];
    if (!userId) {
      await message.reply('ID manquant.');
      return;
    }
    await message.guild.members.unban(userId);
    await message.reply('Utilisateur débanni.');
  },
};
