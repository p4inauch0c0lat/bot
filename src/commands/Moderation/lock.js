import { PermissionsBitField } from 'discord.js';

export default {
  name: 'lock',
  description: 'Lock un salon.',
  category: 'Moderation',
  async execute({ message }) {
    const channel = message.mentions.channels.first() || message.channel;
    await channel.permissionOverwrites.edit(message.guild.roles.everyone, {
      SendMessages: false,
    });
    await message.reply(`Salon ${channel} verrouillé.`);
  },
};
