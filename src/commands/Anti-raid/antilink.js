import { toggleAntiRaid } from './antiRaidHelper.js';

export default {
  name: 'antilink',
  description: 'Active/désactive l\'anti lien.',
  category: 'Anti-raid',
  async execute({ message, db, config }) {
    const result = await toggleAntiRaid({ message, db, config, field: 'antilink' });
    if (!result.allowed) {
      await message.reply(result.reason);
      return;
    }
    await message.reply(`antilink: ${result.state}`);
  },
};
