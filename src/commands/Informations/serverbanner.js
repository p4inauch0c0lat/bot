export default {
  name: 'serverbanner',
  description: 'Bannière du serveur.',
  category: 'Informations',
  async execute({ message }) {
    const banner = message.guild.bannerURL({ size: 1024, extension: 'png' });
    if (!banner) {
      await message.reply('Aucune bannière.');
      return;
    }
    await message.reply(banner);
  },
};
