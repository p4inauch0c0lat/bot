export default {
  name: 'ping',
  description: 'Affiche la latence.',
  category: 'Informations',
  async execute({ message }) {
    const sent = await message.reply('Pong...');
    const latency = sent.createdTimestamp - message.createdTimestamp;
    await sent.edit(`Pong ! ${latency}ms`);
  },
};
