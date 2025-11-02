const { EmbedBuilder } = require("discord.js");
const fetch = require("node-fetch");

module.exports = {
  name: "status",
  description: "Check the status of the website.",
  run: async (client, interaction) => {
    try {
      // Define the website URL you want to ping
      const websiteURL = "https://sour.host"; // Replace with your website URL

      // Attempt to ping the website
      const response = await fetch(websiteURL, { method: "GET", timeout: 5000 });

      // Check if the status code is OK (200-299)
      if (response.ok) {
        const embed = new EmbedBuilder()
          .setColor("#2ad655") // Green color for online status
          .setTitle("Website Status")
          .setDescription(`The website **${websiteURL}** is **online**! ✅`)
          .addFields(
            { name: "Status Code", value: `${response.status} ${response.statusText}`, inline: true },
            { name: "Response Time", value: `${response.headers.get('x-response-time') || "N/A"} ms`, inline: true }
          )
          .setFooter({ text: `Requested by ${interaction.user.username}`, iconURL: interaction.user.displayAvatarURL() })
          .setTimestamp();

        await interaction.reply({ embeds: [embed] });
      } else if (response.status === 429) {
        // Handle the 429 Too Many Requests error
        const retryAfter = response.headers.get('Retry-After') || 60; // Default to 60 seconds if no Retry-After header

        const embed = new EmbedBuilder()
          .setColor("#e74c3c") // Red color for error status
          .setTitle("Website Status")
          .setDescription(`The website **${websiteURL}** is currently being rate-limited. Please try again in **${retryAfter} seconds**. ❌`)
          .addFields(
            { name: "Status Code", value: `${response.status} ${response.statusText}`, inline: true },
            { name: "Retry After", value: `${retryAfter} seconds`, inline: true }
          )
          .setFooter({ text: `Requested by ${interaction.user.username}`, iconURL: interaction.user.displayAvatarURL() })
          .setTimestamp();

        await interaction.reply({ embeds: [embed] });
      } else {
        // Handle other error responses (non-2xx and non-429 codes)
        const embed = new EmbedBuilder()
          .setColor("#e74c3c") // Red color for error status
          .setTitle("Website Status")
          .setDescription(`The website **${websiteURL}** returned an unexpected status. ❌`)
          .addFields(
            { name: "Status Code", value: `${response.status} ${response.statusText}`, inline: true },
            { name: "Response Time", value: `${response.headers.get('x-response-time') || "N/A"} ms`, inline: true }
          )
          .setFooter({ text: `Requested by ${interaction.user.username}`, iconURL: interaction.user.displayAvatarURL() })
          .setTimestamp();

        await interaction.reply({ embeds: [embed] });
      }
    } catch (error) {
      console.error("Error checking website status:", error);
      const embed = new EmbedBuilder()
        .setColor("#e74c3c") // Red color for error
        .setTitle("Website Status")
        .setDescription(`There was an error while checking the website **${websiteURL}**. ❌`)
        .addFields(
          { name: "Error", value: error.message, inline: true }
        )
        .setFooter({ text: `Requested by ${interaction.user.username}`, iconURL: interaction.user.displayAvatarURL() })
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });
    }
  }
};
