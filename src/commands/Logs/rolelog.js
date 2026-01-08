import { setLogChannel } from './logHelper.js';

export default {
  name: 'rolelog',
  description: 'Configure role log.',
  category: 'Logs',
  async execute({ message, args, db }) {
    await setLogChannel({ message, args, db, type: 'rolelog' });
  },
};
