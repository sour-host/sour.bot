const { EmbedBuilder } = require("discord.js");
const fetch = require("node-fetch");

module.exports = {
    name: "ready",
    run: async (client) => {
        // Log that the bot is ready and its stats
        client.logger.log(`Session started in ${client.user.username}`, "ready");
        client.logger.log(`Servers: ${client.guilds.cache.size}, Members: ${client.guilds.cache.reduce((a, g) => a + g.memberCount, 0)}`, "ready");

        // Define the channel ID to send status updates
        const channelId = "1433863402190667837"; 
        const channel = await client.channels.fetch(channelId);

        if (!channel || !channel.isTextBased()) {
            console.error("Invalid channel ID. Please provide a valid text channel.");
            return;
        }

        const websites = [
            "https://sour.host",
            "https://ctrl.sour.host",
            "https://billing.sour.host",
            "https://platform.sour.host",
        ];

        const pingWebsite = async (url) => {
            try {
                const response = await fetch(url, { method: "GET", timeout: 5000 });
                return response.ok
                    ? { url, status: "online", statusCode: response.status, responseTime: response.headers.get('x-response-time') || "N/A" }
                    : { url, status: "offline", statusCode: response.status, responseTime: "N/A" };
            } catch (error) {
                return { url, status: "offline", statusCode: "N/A", responseTime: "N/A" };
            }
        };

        const initialEmbed = new EmbedBuilder()
            .setColor("#2ad655")
            .setTitle("Website Status - Auto Update")
            .setDescription("Checking website status... Please wait.")
            .setFooter({ text: `Requested by ${client.user.username}`, iconURL: client.user.displayAvatarURL() })
            .setTimestamp();

        const logoEmbed = new EmbedBuilder()
            .setColor("#2ad655")
            .setImage("https://media.discordapp.net/attachments/1411401821809020949/1434521038632517784/image.png?ex=6908a153&is=69074fd3&hm=f5985e4afa2fdc0aaac9971e39f60f1353027c89035abe773526f0f5bc39f83b&=&format=webp&quality=lossless")
            .setFooter({ text: "Powered by Sour.Host" });

        const message = await channel.send({ embeds: [logoEmbed, initialEmbed] });

        const updateEmbed = async () => {
            const websiteStatuses = await Promise.all(websites.map(pingWebsite));

            const embed = new EmbedBuilder()
                .setColor("#2ad655")
                .setTitle("Website Status - Auto Update")
                .setDescription("Status of multiple websites (updated every 20 seconds):")
                .setFooter({ text: `Requested by ${client.user.username}`, iconURL: client.user.displayAvatarURL() })
                .setTimestamp();

            websiteStatuses.forEach(({ url, status, statusCode, responseTime }) => {
                embed.addFields({
                    name: `${url}`,
                    value: `${status === "online" ? "✅ Online" : "❌ Offline"}\nStatus Code: ${statusCode}\nResponse Time: ${responseTime} ms`,
                    inline: false
                });
            });

            try {
                await message.edit({ embeds: [logoEmbed, embed] });
            } catch (error) {
                console.error("Error updating the embed in the channel:", error);
            }
        };

        const intervalId = setInterval(updateEmbed, 20000);

        console.log("Website status updates have started for channel: " + channelId);
    }
};
