import { setLogChannel } from './logHelper.js';

export default {
  name: 'voice-logs',
  description: 'Configure voice log.',
  category: 'Logs',
  async execute({ message, args, db }) {
    await setLogChannel({ message, args, db, type: 'voicelog' });
  },
};
