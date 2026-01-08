import { toggleAntiRaid } from './antiRaidHelper.js';

export default {
  name: 'antihere',
  description: 'Active/désactive l\'anti here.',
  category: 'Anti-raid',
  async execute({ message, db, config }) {
    const result = await toggleAntiRaid({ message, db, config, field: 'antihere' });
    if (!result.allowed) {
      await message.reply(result.reason);
      return;
    }
    await message.reply(`antihere: ${result.state}`);
  },
};
