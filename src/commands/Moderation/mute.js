import { EmbedBuilder } from 'discord.js';

export default {
  name: 'mute',
  description: 'Mute un membre (timeout).',
  category: 'Moderation',
  async execute({ message, args, config, db, sendLog }) {
    const member = message.mentions.members.first() || (args[0] ? await message.guild.members.fetch(args[0]).catch(() => null) : null);
    if (!member) {
      await message.reply('Membre introuvable.');
      return;
    }
    const duration = Number(args[1]) || 600000;
    const reason = args.slice(2).join(' ') || 'Aucune raison';
    if (message.member.roles.highest.comparePositionTo(member.roles.highest) <= 0) {
      await message.reply('Hiérarchie insuffisante.');
      return;
    }
    await member.timeout(duration, reason);
    const embed = new EmbedBuilder()
      .setColor(config.color)
      .setTitle('Mute')
      .setDescription(`${member} a été mute.`)
      .addFields({ name: 'Raison', value: reason });
    await sendLog(message.guild, embed, 'modlog', db);
    await message.reply({ embeds: [embed] });
  },
};
