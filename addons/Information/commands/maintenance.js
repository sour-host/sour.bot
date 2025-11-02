const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "maintenance",
    description: "Notify a channel about maintenance.",
    options: [
        {
            name: "channelid",
            type: 3, // String type (channel ID)
            description: "The channel ID where the notification will be sent.",
            required: true,
        },
        {
            name: "service",
            type: 3, // String type (service name)
            description: "The name of the service under maintenance.",
            required: true,
        },
        {
            name: "eta",
            type: 3, // String type (ETA)
            description: "The estimated time of completion for the maintenance.",
            required: true,
        },
    ],
    run: async (client, interaction) => {
        try {
            const channelId = interaction.options.getString("channelid");
            const service = interaction.options.getString("service");
            const eta = interaction.options.getString("eta");

            const channel = await client.channels.fetch(channelId);

            console.log("Channel Type:", channel.type);
            console.log("Is Text Based Channel?", channel.isTextBased());

            // Check if the channel exists and is a text-based channel
            if (!channel || !channel.isTextBased()) {
                return interaction.reply({
                    content: "❌ Invalid channel ID. Please provide a valid text channel ID.",
                    ephemeral: true,
                });
            }


            const logoEmbed = new EmbedBuilder()
                .setColor("#2ad655")
                .setImage("https://media.discordapp.net/attachments/1411401821809020949/1434521038632517784/image.png?ex=6908a153&is=69074fd3&hm=f5985e4afa2fdc0aaac9971e39f60f1353027c89035abe773526f0f5bc39f83b&=&format=webp&quality=lossless")
                .setFooter({ text: "Powered by Sour.Host" });


            const embed = new EmbedBuilder()
                .setColor("#2ad655") 
                .setTitle(`🚧 **${service}** Service Maintenance 🚧`)
                .setDescription(`
          We are currently performing scheduled maintenance on the **${service}** service.
          Our team is working hard to resolve any issues, and we apologize for the inconvenience.

          **Estimated Time of Resolution (ETA):** _${eta}_

          Please stay tuned for updates. Thank you for your patience! 🙏
        `)
                .addFields(
                    { name: "🛠️ Service Under Maintenance", value: `${service}`, inline: false },
                   
                )
                .setFooter({ text: "We appreciate your patience and understanding." })
                .setTimestamp();

            await channel.send({ embeds: [logoEmbed, embed] });

            await interaction.reply({
                content: `✅ Maintenance notification for **${service}** has been sent to <#${channelId}>.`,
                ephemeral: true,
            });
        } catch (error) {
            console.error("Error sending maintenance notification:", error);
            await interaction.reply({
                content: "❌ There was an error while sending the maintenance notification.",
                ephemeral: true,
            });
        }
    }
};
