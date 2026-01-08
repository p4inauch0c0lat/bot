import { toggleAntiRaid } from './antiRaidHelper.js';

export default {
  name: 'antieveryone',
  description: 'Active/désactive l\'anti everyone.',
  category: 'Anti-raid',
  async execute({ message, db, config }) {
    const result = await toggleAntiRaid({ message, db, config, field: 'antieveryone' });
    if (!result.allowed) {
      await message.reply(result.reason);
      return;
    }
    await message.reply(`antieveryone: ${result.state}`);
  },
};
