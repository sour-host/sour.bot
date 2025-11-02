const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "serverinfo",
  description: "Displays detailed information about the server.",
  run: async (client, interaction) => {
    try {
      // Get the guild (server) from the interaction
      const guild = interaction.guild;

      // Get server details
      const { name, id, memberCount, ownerId, region, verificationLevel, premiumSubscriptionCount, createdAt, emojis } = guild;

      // Get the owner of the server
      const owner = await guild.members.fetch(ownerId);

      // Format the server creation date
      const createdAtFormatted = createdAt.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        timeZoneName: "short",
      });

      // Get the count of online members
      const onlineMembers = guild.members.cache.filter(member => member.presence?.status === "online").size;

      // Map verificationLevel to a string
      const verificationLevels = [
        "None", // 0
        "Low",  // 1
        "Medium", // 2
        "High",  // 3
        "Very High" // 4
      ];
      const verificationString = verificationLevels[verificationLevel] || "Unknown";

      // Ensure all fields are strings
      const boosts = `${premiumSubscriptionCount}` || "0";
      const emojisCount = `${emojis.cache.size}` || "0";
      const onlineMembersCount = `${onlineMembers}` || "0";

      // Create the embed
      const embed = new EmbedBuilder()
        .setColor("#2ad655") // Set your desired embed color
        .setTitle(`${name} Server Information`)
        .setDescription(`Here is some detailed information about the server **${name}**.`)
        .addFields(
          { name: "Server Name", value: name, inline: true },
          { name: "Server ID", value: id, inline: true },
          { name: "Server Owner", value: `${owner.user.tag} (${ownerId})`, inline: true },
          { name: "Region", value: region || "Unknown", inline: true },
          { name: "Verification Level", value: verificationString, inline: true },
          { name: "Total Members", value: `${memberCount}`, inline: true },
          { name: "Online Members", value: onlineMembersCount, inline: true },
          { name: "Server Created On", value: createdAtFormatted, inline: true },
          { name: "Boosts", value: boosts, inline: true },
          { name: "Emojis", value: emojisCount, inline: true }
        )
        .setFooter({ text: `Requested by ${interaction.user.username}`, iconURL: interaction.user.displayAvatarURL() })
        .setTimestamp();

      // Send the embed as a reply to the interaction
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error("Error fetching server info:", error);
      await interaction.reply("There was an error while fetching the server info.");
    }
  }
};
