import { EmbedBuilder } from 'discord.js';

export default {
  name: 'clear',
  description: 'Supprime des messages.',
  category: 'Moderation',
  async execute({ message, args, config, db, sendLog }) {
    const amount = Number(args[0]);
    if (!amount || amount < 1 || amount > 100) {
      await message.reply('Nombre invalide (1-100).');
      return;
    }
    const deleted = await message.channel.bulkDelete(amount, true);
    const embed = new EmbedBuilder()
      .setColor(config.color)
      .setTitle('Clear')
      .setDescription(`${message.author} a supprimé ${deleted.size} messages.`)
      .addFields({ name: 'Salon', value: message.channel.toString() });
    await sendLog(message.guild, embed, 'messagelog', db);
    await message.reply({ embeds: [embed] });
  },
};
