import { EmbedBuilder } from 'discord.js';

export async function checkPermission({ message, commandName, db, config }) {
  if (!message.guild) return true;
  if (config.owners.includes(message.author.id)) return true;

  const publicRow = await db.get('SELECT statut FROM public WHERE guild = ?', [message.guild.id]);
  if (publicRow?.statut === 'on') {
    const publicPerm = await db.get(
      'SELECT command FROM cmdperm WHERE guild = ? AND perm = ? AND command = ?',
      [message.guild.id, 'public', commandName]
    );
    if (publicPerm) return true;
  }

  const whitelistRow = await db.get('SELECT id FROM whitelist WHERE id = ?', [message.author.id]);
  if (whitelistRow) return true;

  const ownerRow = await db.get('SELECT id FROM owner WHERE id = ?', [message.author.id]);
  if (ownerRow) return true;

  const memberRoles = message.member?.roles?.cache?.map((role) => role.id) || [];
  if (!memberRoles.length) return false;

  const placeholders = memberRoles.map(() => '?').join(',');
  const perms = await db.all(
    `SELECT perm FROM permissions WHERE guild = ? AND id IN (${placeholders})`,
    [message.guild.id, ...memberRoles]
  );
  if (!perms.length) return false;

  const permPlaceholders = perms.map(() => '?').join(',');
  const permValues = perms.map((row) => row.perm);
  const commandPerm = await db.get(
    `SELECT command FROM cmdperm WHERE guild = ? AND command = ? AND perm IN (${permPlaceholders})`,
    [message.guild.id, commandName, ...permValues]
  );

  return Boolean(commandPerm);
}

export function permissionError(config) {
  return new EmbedBuilder()
    .setDescription("You don't have permission to use this command")
    .setColor(config.color);
}
