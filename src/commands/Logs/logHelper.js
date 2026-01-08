export async function setLogChannel({ message, args, db, type }) {
  const channel = message.mentions.channels.first() || (args[0] ? message.guild.channels.cache.get(args[0]) : null);
  if (!channel || args[0] === 'off') {
    await db.run('DELETE FROM logs WHERE guild = ? AND type = ?', [message.guild.id, type]);
    await message.reply('Log désactivé.');
    return;
  }
  await db.run('DELETE FROM logs WHERE guild = ? AND type = ?', [message.guild.id, type]);
  await db.run('INSERT INTO logs (guild, type, channel) VALUES (?, ?, ?)', [message.guild.id, type, channel.id]);
  await message.reply(`Log ${type} défini sur ${channel}`);
}
