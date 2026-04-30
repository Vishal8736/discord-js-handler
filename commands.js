// commands.js

const { Client } = require('discord.js');
const client = new Client({ intents: ['GUILDS', 'MESSAGE_CREATE'] });

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (msg) => {
  if (msg.author.bot || msg.content === '!help') return; // Skip bot messages and help command

  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();

    msg.reply(`Received data: ${data}`);
  } catch (error) {
    msg.reply(`Error fetching data: ${error.message}`);
  }
});

client.login(process.env.DISCORD_TOKEN);