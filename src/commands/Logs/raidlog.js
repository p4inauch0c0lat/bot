import { setLogChannel } from './logHelper.js';

export default {
  name: 'raidlog',
  description: 'Configure raid log.',
  category: 'Logs',
  async execute({ message, args, db }) {
    await setLogChannel({ message, args, db, type: 'raidlog' });
  },
};
