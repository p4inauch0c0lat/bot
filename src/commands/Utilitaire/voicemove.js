export default {
  name: 'voicemove',
  description: 'Déplace un membre vers le vocal du modérateur.',
  category: 'Utilitaire',
  async execute({ message }) {
    const member = message.mentions.members.first();
    if (!member) {
      await message.reply('Membre introuvable.');
      return;
    }
    const source = message.member.voice.channel;
    if (!source) {
      await message.reply('Vous devez être en vocal.');
      return;
    }
    if (!member.voice.channel) {
      await message.reply('Le membre n\'est pas en vocal.');
      return;
    }
    await member.voice.setChannel(source);
    await message.reply(`${member} déplacé.`);
  },
};
