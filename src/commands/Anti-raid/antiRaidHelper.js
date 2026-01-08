export async function toggleAntiRaid({ message, db, config, field }) {
  const current = await db.get('SELECT * FROM antiraid WHERE guild = ?', [message.guild.id]);
  const state = current?.[field] || 'off';
  const next = state === 'on' ? 'off' : 'on';

  const isOwner = config.owners.includes(message.author.id);
  const ownerRow = await db.get('SELECT id FROM owner WHERE id = ?', [message.author.id]);
  const isAdmin = message.member.permissions.has('Administrator');

  if (next === 'on' && !(isOwner || ownerRow || isAdmin)) {
    return { allowed: false, reason: 'Activation réservée aux owners/admins.' };
  }

  if (next === 'off' && !(isOwner || ownerRow)) {
    return { allowed: false, reason: 'Désactivation réservée aux owners.' };
  }

  await db.run(
    `INSERT INTO antiraid (guild, ${field}) VALUES (?, ?)
     ON CONFLICT(guild) DO UPDATE SET ${field} = excluded.${field}`,
    [message.guild.id, next]
  );

  return { allowed: true, state: next };
}

export async function getAntiRaidState(db, guildId) {
  const row = await db.get('SELECT * FROM antiraid WHERE guild = ?', [guildId]);
  return row || {
    antiban: 'off',
    antieveryone: 'off',
    antihere: 'off',
    antilink: 'off',
    antispam: 'off',
  };
}
