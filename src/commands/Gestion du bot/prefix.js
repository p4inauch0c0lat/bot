import fs from 'fs/promises';

export default {
  name: 'prefix',
  description: 'Affiche ou change le préfixe.',
  category: 'Gestion du bot',
  async execute({ message, args, config }) {
    if (!args[0]) {
      await message.reply(`Préfixe actuel: ${config.prefix}`);
      return;
    }
    config.prefix = args[0];
    await fs.writeFile('./config.json', JSON.stringify(config, null, 2));
    await message.reply(`Préfixe mis à jour: ${config.prefix}`);
  },
};
