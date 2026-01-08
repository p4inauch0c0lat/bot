import { EmbedBuilder } from 'discord.js';

export default {
  name: 'unmute',
  description: 'Unmute un membre.',
  category: 'Moderation',
  async execute({ message, args, config, db, sendLog }) {
    const member = message.mentions.members.first() || (args[0] ? await message.guild.members.fetch(args[0]).catch(() => null) : null);
    if (!member) {
      await message.reply('Membre introuvable.');
      return;
    }
    await member.timeout(null);
    const embed = new EmbedBuilder()
      .setColor(config.color)
      .setTitle('Unmute')
      .setDescription(`${member} a été unmute.`);
    await sendLog(message.guild, embed, 'modlog', db);
    await message.reply({ embeds: [embed] });
  },
};
