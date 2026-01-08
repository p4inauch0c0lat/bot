import { EmbedBuilder } from 'discord.js';

export default {
  name: 'warn',
  description: 'Warn un membre.',
  category: 'Moderation',
  async execute({ message, args, config, db, sendLog }) {
    const member = message.mentions.members.first() || (args[0] ? await message.guild.members.fetch(args[0]).catch(() => null) : null);
    if (!member) {
      await message.reply('Membre introuvable.');
      return;
    }
    const reason = args.slice(1).join(' ') || 'Aucune raison';
    await db.run(
      'INSERT INTO punishments (guild, user, type, reason, date) VALUES (?, ?, ?, ?, ?)',
      [message.guild.id, member.id, 'warn', reason, new Date().toISOString()]
    );

    const embed = new EmbedBuilder()
      .setColor(config.color)
      .setTitle('Warn')
      .setDescription(`${member} a été averti.`)
      .addFields({ name: 'Raison', value: reason });

    await sendLog(message.guild, embed, 'modlog', db);
    await message.reply({ embeds: [embed] });
  },
};
