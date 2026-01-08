import { setLogChannel } from './logHelper.js';

const types = ['modlog', 'messagelog', 'rolelog', 'raidlog', 'boostlog', 'ticketlog', 'voicelog'];

export default {
  name: 'presetlogs',
  description: 'Configure plusieurs logs.',
  category: 'Logs',
  async execute({ message, args, db }) {
    for (const type of types) {
      await setLogChannel({ message, args, db, type });
    }
  },
};
