import { toggleAntiRaid } from './antiRaidHelper.js';

export default {
  name: 'antispam',
  description: 'Active/désactive l\'anti spam.',
  category: 'Anti-raid',
  async execute({ message, db, config }) {
    const result = await toggleAntiRaid({ message, db, config, field: 'antispam' });
    if (!result.allowed) {
      await message.reply(result.reason);
      return;
    }
    await message.reply(`antispam: ${result.state}`);
  },
};
