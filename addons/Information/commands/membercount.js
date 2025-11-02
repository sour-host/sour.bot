const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "membercount",
  description: "Displays the number of members in the server",
  run: async (client, interaction) => {
    try {
      // Get the guild (server) from the interaction
      const guild = interaction.guild;

      // Get the member count of the guild
      const memberCount = guild.memberCount;

      // Create an embed message to display the member count
      const embed = new EmbedBuilder()
        .setColor("#2ad655") // Set your desired embed color here
        .setTitle("Server Member Count")
        .setDescription(`This server has **${memberCount}** members.`)
        .setTimestamp()
        .setFooter({ text: `Requested by ${interaction.user.username}`, iconURL: interaction.user.displayAvatarURL() });

      // Send the embed as a reply to the interaction
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error("Error fetching member count:", error);
      await interaction.reply("There was an error while fetching the member count.");
    }
  }
};
