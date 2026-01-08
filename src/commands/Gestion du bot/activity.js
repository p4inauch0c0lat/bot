import { ActivityType } from 'discord.js';

const activityMap = {
  listen: ActivityType.Listening,
  play: ActivityType.Playing,
  stream: ActivityType.Streaming,
  watch: ActivityType.Watching,
  compet: ActivityType.Competing,
  custom: ActivityType.Custom,
};

export default {
  name: 'activity',
  description: 'Change l\'activité du bot.',
  category: 'Gestion du bot',
  async execute({ message, args }) {
    const type = args.shift();
    if (!type) {
      await message.reply('Type manquant.');
      return;
    }
    if (type === 'stop') {
      message.client.user.setActivity(null);
      await message.reply('Activité désactivée.');
      return;
    }
    const activityType = activityMap[type];
    if (!activityType) {
      await message.reply('Type invalide.');
      return;
    }
    const name = args.join(' ');
    if (!name) {
      await message.reply('Texte manquant.');
      return;
    }
    message.client.user.setActivity({ name, type: activityType });
    await message.reply('Activité mise à jour.');
  },
};
