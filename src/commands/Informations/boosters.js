export default {
  name: 'boosters',
  description: 'Liste les boosters.',
  category: 'Informations',
  async execute({ message }) {
    await message.guild.members.fetch({ withPresences: false });
    const boosters = message.guild.members.cache.filter((member) => member.premiumSince);
    const list = boosters.map((member) => member.user.tag).join('\n') || 'Aucun booster.';
    await message.reply(`Boosters (${boosters.size})\n${list}`);
  },
};
