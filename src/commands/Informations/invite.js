export default {
  name: 'invite',
  description: 'Invite le bot.',
  category: 'Informations',
  async execute({ message, client }) {
    const url = `https://discord.com/oauth2/authorize?client_id=${client.user.id}&permissions=8&scope=bot`;
    await message.reply(`Invite: ${url}`);
  },
};
