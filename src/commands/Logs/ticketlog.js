import { setLogChannel } from './logHelper.js';

export default {
  name: 'ticketlog',
  description: 'Configure ticket log.',
  category: 'Logs',
  async execute({ message, args, db }) {
    await setLogChannel({ message, args, db, type: 'ticketlog' });
  },
};
