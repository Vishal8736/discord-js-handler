const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('quote')
    .setDescription('Get a random inspirational quote'),
  async execute(interaction) {
    try {
      await interaction.deferReply();
      
      // Fetch random quote from API
      const response = await fetch('https://api.quotable.io/random');
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      
      const data = await response.json();
      
      // Create embed with quote
      const embed = new EmbedBuilder()
        .setTitle('📜 Random Quote')
        .setDescription(`"${data.content}"`)
        .setFooter({ text: `— ${data.author}` })
        .setColor(0x5865F2) // Discord blurple
        .setTimestamp();
      
      await interaction.editReply({ embeds: [embed] });
    } catch (error) {
      console.error('Quote command error:', error);
      await interaction.editReply({ 
        content: '❌ Failed to fetch a quote. Please try again later.', 
        ephemeral: true 
      });
    }
  },
};