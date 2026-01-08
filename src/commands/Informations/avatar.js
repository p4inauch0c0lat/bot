export default {
  name: 'avatar',
  description: 'Change l\'avatar du bot.',
  category: 'Informations',
  async execute({ message, args }) {
    const url = args[0];
    if (!url) {
      await message.reply('URL manquante.');
      return;
    }
    try {
      await message.client.user.setAvatar(url);
      await message.reply('Avatar mis à jour.');
    } catch (error) {
      await message.reply('Impossible de changer l\'avatar.');
    }
  },
};
