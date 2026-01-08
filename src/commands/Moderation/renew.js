export default {
  name: 'renew',
  description: 'Recrée le salon.',
  category: 'Moderation',
  async execute({ message }) {
    const channel = message.channel;
    const clone = await channel.clone();
    await clone.setPosition(channel.position);
    await channel.delete();
  },
};
