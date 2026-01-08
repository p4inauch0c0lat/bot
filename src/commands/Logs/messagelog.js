import { setLogChannel } from './logHelper.js';

export default {
  name: 'messagelog',
  description: 'Configure message log.',
  category: 'Logs',
  async execute({ message, args, db }) {
    await setLogChannel({ message, args, db, type: 'messagelog' });
  },
};
