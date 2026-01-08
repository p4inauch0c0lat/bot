export default {
  name: 'name',
  description: 'Change le pseudo du bot.',
  category: 'Informations',
  async execute({ message, args }) {
    const name = args.join(' ');
    if (!name) {
      await message.reply('Nom manquant.');
      return;
    }
    try {
      await message.client.user.setUsername(name);
      await message.reply('Nom mis à jour.');
    } catch (error) {
      await message.reply('Impossible de changer le nom.');
    }
  },
};
