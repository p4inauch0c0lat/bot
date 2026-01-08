export default {
  name: 'greroll',
  description: 'Reroll un giveaway.',
  category: 'Utilitaire',
  async execute({ message, args, client }) {
    const messageId = args[0];
    if (!messageId) {
      await message.reply('ID manquant.');
      return;
    }
    const giveaway = client.giveaways.get(messageId);
    if (!giveaway) {
      await message.reply('Giveaway introuvable.');
      return;
    }
    const channel = await message.client.channels.fetch(giveaway.channelId).catch(() => null);
    if (!channel) {
      await message.reply('Salon introuvable.');
      return;
    }
    const giveawayMessage = await channel.messages.fetch(giveaway.messageId).catch(() => null);
    if (!giveawayMessage) {
      await message.reply('Message introuvable.');
      return;
    }
    const reaction = giveawayMessage.reactions.cache.get('🎉');
    const users = reaction ? await reaction.users.fetch() : null;
    const entries = users ? users.filter((user) => !user.bot).map((user) => user.id) : [];
    if (!entries.length) {
      await message.reply('Aucun participant.');
      return;
    }
    const winners = [];
    for (let i = 0; i < giveaway.winners; i += 1) {
      const pick = entries.splice(Math.floor(Math.random() * entries.length), 1)[0];
      if (pick) winners.push(pick);
    }
    await message.reply(`Nouveaux gagnants: ${winners.map((id) => `<@${id}>`).join(', ')}`);
  },
};
