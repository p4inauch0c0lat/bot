export default {
  name: 'sanction',
  description: 'Liste les sanctions.',
  category: 'Moderation',
  async execute({ message, args, db }) {
    const userId = args[0] || message.author.id;
    const rows = await db.all(
      'SELECT type, reason, date FROM punishments WHERE guild = ? AND user = ? ORDER BY date DESC LIMIT 10',
      [message.guild.id, userId]
    );
    if (!rows.length) {
      await message.reply('Aucune sanction.');
      return;
    }
    const lines = rows.map((row) => `• ${row.type} - ${row.reason} (${row.date})`).join('\n');
    await message.reply(lines);
  },
};
