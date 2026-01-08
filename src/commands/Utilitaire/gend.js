export default {
  name: 'gend',
  description: 'Force la fin d\'un giveaway.',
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
    await finishGiveaway(client, giveaway, message);
  },
};

async function finishGiveaway(client, giveaway, message) {
  const channel = await client.channels.fetch(giveaway.channelId).catch(() => null);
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
    await channel.send('Aucun participant.');
    return;
  }
  const winners = [];
  for (let i = 0; i < giveaway.winners; i += 1) {
    const pick = entries.splice(Math.floor(Math.random() * entries.length), 1)[0];
    if (pick) winners.push(pick);
  }
  await channel.send(`Gagnant(s): ${winners.map((id) => `<@${id}>`).join(', ')} pour **${giveaway.prize}**`);
  client.giveaways.delete(giveaway.messageId);
  await message.reply('Giveaway terminé.');
}
