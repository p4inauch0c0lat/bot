import { EmbedBuilder } from 'discord.js';

export default {
  name: 'addrole',
  description: 'Ajoute un rôle à un membre.',
  category: 'Moderation',
  async execute({ message, args, config, db, sendLog }) {
    const member = message.mentions.members.first() || (args[0] ? await message.guild.members.fetch(args[0]).catch(() => null) : null);
    const role = message.mentions.roles.first() || (args[1] ? message.guild.roles.cache.get(args[1]) : null);
    if (!member || !role) {
      await message.reply('Membre ou rôle introuvable.');
      return;
    }
    if (message.member.roles.highest.comparePositionTo(role) <= 0) {
      await message.reply('Hiérarchie insuffisante.');
      return;
    }
    await member.roles.add(role);
    const embed = new EmbedBuilder()
      .setColor(config.color)
      .setTitle('Addrole')
      .setDescription(`${role} ajouté à ${member}.`);
    await sendLog(message.guild, embed, 'rolelog', db);
    await message.reply({ embeds: [embed] });
  },
};
