export default {
  name: 'setjoin',
  description: 'Configure le message de bienvenue.',
  category: 'Utilitaire',
  async execute({ message, args, db }) {
    if (args[0] === 'off') {
      await db.run('DELETE FROM joinsettings WHERE guild = ?', [message.guild.id]);
      await message.reply('Message de bienvenue désactivé.');
      return;
    }
    const channel = message.mentions.channels.first() || (args[0] ? message.guild.channels.cache.get(args[0]) : null);
    if (!channel) {
      await message.reply('Salon introuvable.');
      return;
    }
    const text = args.slice(1).join(' ');
    if (!text) {
      await message.reply('Message manquant.');
      return;
    }
    await db.run('INSERT OR REPLACE INTO joinsettings (guild, channel, message) VALUES (?, ?, ?)', [
      message.guild.id,
      channel.id,
      text,
    ]);
    await message.reply('Message de bienvenue configuré.');
  },
};
