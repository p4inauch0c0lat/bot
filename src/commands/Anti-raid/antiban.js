import { toggleAntiRaid } from './antiRaidHelper.js';

export default {
  name: 'antiban',
  description: 'Active/désactive l\'anti ban.',
  category: 'Anti-raid',
  async execute({ message, db, config }) {
    const result = await toggleAntiRaid({ message, db, config, field: 'antiban' });
    if (!result.allowed) {
      await message.reply(result.reason);
      return;
    }
    await message.reply(`antiban: ${result.state}`);
  },
};
