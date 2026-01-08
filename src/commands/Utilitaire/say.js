export default {
  name: 'say',
  description: 'Répète un message.',
  category: 'Utilitaire',
  async execute({ message, args }) {
    const text = args.join(' ');
    if (!text) {
      await message.reply('Texte manquant.');
      return;
    }
    await message.delete();
    await message.channel.send(text);
  },
};
