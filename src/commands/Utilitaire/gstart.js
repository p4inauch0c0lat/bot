import { EmbedBuilder } from 'discord.js';

function parseDuration(text) {
  const match = text.match(/(\d+)([smhd])/i);
  if (!match) return null;
  const value = Number(match[1]);
  const unit = match[2].toLowerCase();
  const multipliers = { s: 1000, m: 60000, h: 3600000, d: 86400000 };
  return value * (multipliers[unit] || 0);
}

export default {
  name: 'gstart',
  description: 'Démarre un giveaway.',
  category: 'Utilitaire',
  async execute({ message, args, client, config }) {
    const duration = parseDuration(args[0]);
    const winners = Number(args[1]);
    const prize = args.slice(2).join(' ');
    if (!duration || !winners || !prize) {
      await message.reply('Usage: gstart <durée> <winners> <prix>');
      return;
    }
    const embed = new EmbedBuilder()
      .setColor(config.color)
      .setTitle('Giveaway')
      .setDescription(`Prix: **${prize}**\nRéagis avec 🎉\nFin: <t:${Math.floor((Date.now() + duration) / 1000)}:R>`)
      .setFooter({ text: `${winners} gagnant(s)` });
    const giveawayMessage = await message.channel.send({ embeds: [embed] });
    await giveawayMessage.react('🎉');
    const giveaway = {
      channelId: message.channel.id,
      messageId: giveawayMessage.id,
      winners,
      prize,
      endAt: Date.now() + duration,
    };
    client.giveaways.set(giveawayMessage.id, giveaway);
    setTimeout(() => finishGiveaway(client, giveawayMessage.id), duration);
  },
};

async function finishGiveaway(client, messageId) {
  const giveaway = client.giveaways.get(messageId);
  if (!giveaway) return;
  const channel = await client.channels.fetch(giveaway.channelId).catch(() => null);
  if (!channel) return;
  const message = await channel.messages.fetch(giveaway.messageId).catch(() => null);
  if (!message) return;
  const reaction = message.reactions.cache.get('🎉');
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
  client.giveaways.delete(messageId);
}
