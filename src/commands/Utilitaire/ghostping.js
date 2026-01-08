export default {
  name: 'ghostping',
  description: 'Configure les salons de ghost ping.',
  category: 'Utilitaire',
  async execute({ message, args, db }) {
    if (args[0] === 'off') {
      await db.run('DELETE FROM ghostping WHERE guild = ?', [message.guild.id]);
      await message.reply('Ghost ping désactivé.');
      return;
    }
    const channel = message.mentions.channels.first() || (args[0] ? message.guild.channels.cache.get(args[0]) : null);
    if (!channel) {
      await message.reply('Salon introuvable.');
      return;
    }
    await db.run('INSERT OR REPLACE INTO ghostping (guild, channel) VALUES (?, ?)', [message.guild.id, channel.id]);
    await message.reply('Salon ghost ping configuré.');
  },
};
