export default {
  name: 'snipe',
  description: 'Affiche le dernier message supprimé.',
  category: 'Utilitaire',
  async execute({ message, client }) {
    const sniped = client.deletedMessages.get(message.channel.id);
    if (!sniped) {
      await message.reply('Aucun message supprimé.');
      return;
    }
    await message.reply(`${sniped.author.tag}: ${sniped.content || 'Message vide.'}`);
  },
};
