export default async function sendLog(guild, embed, type, db) {
  if (!guild) return;
  const row = await db.get(
    'SELECT channel FROM logs WHERE guild = ? AND type = ? ORDER BY ROWID DESC LIMIT 1',
    [guild.id, type]
  );
  if (!row) return;
  const channel = guild.channels.cache.get(row.channel);
  if (!channel) return;
  await channel.send({ embeds: [embed] });
}
