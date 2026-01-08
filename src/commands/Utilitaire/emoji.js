export default {
  name: 'emoji',
  description: 'Crée un emoji.',
  category: 'Utilitaire',
  async execute({ message, args }) {
    const input = args[0];
    if (!input) {
      await message.reply('Emoji manquant.');
      return;
    }
    const match = input.match(/<a?:(\w+):(\d+)>/);
    if (!match) {
      await message.reply('Format invalide.');
      return;
    }
    const name = match[1];
    const id = match[2];
    const url = `https://cdn.discordapp.com/emojis/${id}.${input.startsWith('<a:') ? 'gif' : 'png'}`;
    const emoji = await message.guild.emojis.create({ attachment: url, name });
    await message.reply(`Emoji créé: ${emoji}`);
  },
};
