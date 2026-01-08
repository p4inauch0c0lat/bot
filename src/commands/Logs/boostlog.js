import { setLogChannel } from './logHelper.js';

export default {
  name: 'boostlog',
  description: 'Configure boost log.',
  category: 'Logs',
  async execute({ message, args, db }) {
    await setLogChannel({ message, args, db, type: 'boostlog' });
  },
};
