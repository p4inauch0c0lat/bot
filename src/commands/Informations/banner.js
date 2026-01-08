export default {
  name: 'banner',
  description: 'Affiche la bannière d\'un user.',
  category: 'Informations',
  async execute({ message, args }) {
    const user = message.mentions.users.first() || (args[0] ? await message.client.users.fetch(args[0]).catch(() => null) : message.author);
    if (!user) {
      await message.reply('Utilisateur introuvable.');
      return;
    }
    const fetched = await user.fetch();
    const banner = fetched.bannerURL({ size: 1024, extension: 'png' });
    if (!banner) {
      await message.reply('Aucune bannière.');
      return;
    }
    await message.reply(banner);
  },
};
