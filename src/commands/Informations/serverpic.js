export default {
  name: 'serverpic',
  description: 'Icône du serveur.',
  category: 'Informations',
  async execute({ message }) {
    const icon = message.guild.iconURL({ size: 1024 });
    if (!icon) {
      await message.reply('Aucune icône.');
      return;
    }
    await message.reply(icon);
  },
};
