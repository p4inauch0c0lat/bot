import fs from 'fs/promises';

export default {
  name: 'setcolor',
  description: 'Affiche ou change la couleur.',
  category: 'Gestion du bot',
  async execute({ message, args, config }) {
    const color = args[0];
    if (!color || !/^#?[0-9A-F]{6}$/i.test(color)) {
      await message.reply(`Couleur actuelle: ${config.color}`);
      return;
    }
    config.color = color.startsWith('#') ? color : `#${color}`;
    await fs.writeFile('./config.json', JSON.stringify(config, null, 2));
    await message.reply(`Couleur mise à jour: ${config.color}`);
  },
};
