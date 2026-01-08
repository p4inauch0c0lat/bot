import { setLogChannel } from './logHelper.js';

export default {
  name: 'modlog',
  description: 'Configure mod log.',
  category: 'Logs',
  async execute({ message, args, db }) {
    await setLogChannel({ message, args, db, type: 'modlog' });
  },
};
