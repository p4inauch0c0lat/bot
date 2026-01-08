export default {
  name: 'unlock',
  description: 'Unlock un salon.',
  category: 'Moderation',
  async execute({ message }) {
    const channel = message.mentions.channels.first() || message.channel;
    await channel.permissionOverwrites.edit(message.guild.roles.everyone, {
      SendMessages: true,
    });
    await message.reply(`Salon ${channel} déverrouillé.`);
  },
};
