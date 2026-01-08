import { Client, Collection, EmbedBuilder, GatewayIntentBits, Partials } from 'discord.js';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import loadDatabase from './loadDatabase.js';
import { checkPermission, permissionError } from './permissions.js';
import sendLog from './sendlog.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const configPath = path.join(__dirname, '..', 'config.json');
const configData = JSON.parse(await fs.readFile(configPath, 'utf-8'));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction],
});

client.commands = new Collection();
client.deletedMessages = new Map();
client.giveaways = new Map();
const antiSpamBuckets = new Map();

const db = await loadDatabase();
const config = { ...configData };

const commandsPath = path.join(__dirname, 'commands');
const categoryDirs = await fs.readdir(commandsPath);

for (const category of categoryDirs) {
  const categoryPath = path.join(commandsPath, category);
  const stat = await fs.stat(categoryPath);
  if (!stat.isDirectory()) continue;
  const files = (await fs.readdir(categoryPath)).filter((file) => file.endsWith('.js'));
  for (const file of files) {
    const filePath = path.join(categoryPath, file);
    const command = (await import(filePath)).default;
    if (!command?.name) continue;
    client.commands.set(command.name, command);
  }
}

client.on('messageCreate', async (message) => {
  if (!message.guild || message.author.bot) return;

  const antiraid = await db.get('SELECT * FROM antiraid WHERE guild = ?', [message.guild.id]);
  if (antiraid?.antieveryone === 'on' && message.content.includes('@everyone')) {
    await handleRaidBlock(message, 'antieveryone');
    return;
  }
  if (antiraid?.antihere === 'on' && message.content.includes('@here')) {
    await handleRaidBlock(message, 'antihere');
    return;
  }
  if (antiraid?.antilink === 'on' && /(https?:\/\/|discord\.gg\/)/i.test(message.content)) {
    await handleRaidBlock(message, 'antilink');
    return;
  }
  if (antiraid?.antispam === 'on') {
    const key = `${message.guild.id}:${message.author.id}`;
    const now = Date.now();
    const bucket = antiSpamBuckets.get(key) || [];
    const updated = bucket.filter((timestamp) => now - timestamp < 5000);
    updated.push(now);
    antiSpamBuckets.set(key, updated);
    if (updated.length >= 5) {
      await handleRaidBlock(message, 'antispam');
      return;
    }
  }

  const prefix = config.prefix;
  if (!message.content.startsWith(prefix)) return;
  const [name, ...args] = message.content.slice(prefix.length).trim().split(/\s+/);
  if (!name) return;
  const command = client.commands.get(name.toLowerCase());
  if (!command) return;

  const allowed = await checkPermission({ message, commandName: command.name, db, config });
  if (!allowed) {
    await message.reply({ embeds: [permissionError(config)] });
    return;
  }

  try {
    await command.execute({ message, args, client, config, db, sendLog });
  } catch (error) {
    await message.reply('Une erreur est survenue.');
  }
});

client.on('messageDelete', (message) => {
  if (!message.guild || message.author?.bot) return;
  client.deletedMessages.set(message.channel.id, {
    content: message.content,
    author: message.author,
    createdAt: message.createdAt,
  });
});

client.on('guildMemberAdd', async (member) => {
  const row = await db.get('SELECT channel, message FROM joinsettings WHERE guild = ?', [member.guild.id]);
  if (!row?.channel || !row?.message) return;
  const channel = member.guild.channels.cache.get(row.channel);
  if (!channel) return;
  const formatted = row.message.replace(/\{user\}/g, `<@${member.id}>`);
  await channel.send(formatted);
});

client.on('guildBanAdd', async (ban) => {
  const antiraid = await db.get('SELECT antiban FROM antiraid WHERE guild = ?', [ban.guild.id]);
  if (antiraid?.antiban !== 'on') return;
  const audit = await ban.guild.fetchAuditLogs({ type: 22, limit: 1 });
  const entry = audit.entries.first();
  if (!entry) return;
  const executorId = entry.executor?.id;
  if (!executorId) return;
  if (config.owners.includes(executorId)) return;
  const ownerRow = await db.get('SELECT id FROM owner WHERE id = ?', [executorId]);
  if (ownerRow) return;
  try {
    await ban.guild.members.unban(ban.user.id, 'Anti-raid antiban');
  } catch (error) {
    return;
  }
});

async function handleRaidBlock(message, type) {
  try {
    await message.delete();
  } catch (error) {
    return;
  }
  const embed = new EmbedBuilder()
    .setColor(config.color)
    .setDescription(`Anti-raid (${type}) a supprimé un message.`)
    .addFields({ name: 'Utilisateur', value: `<@${message.author.id}>`, inline: true });
  await sendLog(message.guild, embed, 'raidlog', db);
}

client.once('ready', () => {
  console.log(`Connecté en tant que ${client.user.tag}`);
});

if (!config.token) {
  console.log('Token manquant dans config.json');
} else {
  client.login(config.token);
}
