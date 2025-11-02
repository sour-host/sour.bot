const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "ginfo",
    description: "Show the needed information about sour.host",

    run: async (client, interaction) => {
        const config = await client.read.readYML("./addons/Information/config.yml");

        // First embed: just the logo
        const logoEmbed = new EmbedBuilder()
            .setColor(config.embedColor || "#2ad655")
            .setImage("https://media.discordapp.net/attachments/1411401821809020949/1434521038632517784/image.png?ex=6908a153&is=69074fd3&hm=f5985e4afa2fdc0aaac9971e39f60f1353027c89035abe773526f0f5bc39f83b&=&format=webp&quality=lossless")
            .setFooter({ text: "Powered by Sour.Host" });

        // Second embed: textual information
        const infoEmbed = new EmbedBuilder()
            .setTitle("Sour.Host Information")
            .setColor(config.embedColor || "#2ad655")
            .addFields(
                { name: "Host Provider", value: "Sour.Host", inline: true },
                { name: "Total Current Nodes", value: "13+", inline: true },
                { name: "Dedicated Servers", value: "7+", inline: true },
                { name: "Current CEO", value: "<@1243905119859245151>", inline: true },
                { name: "Total Clients", value: "120+", inline: true },
                { name: "Operating Since", value: "2024", inline: true },
            )
            .setTimestamp();

        // Send both embeds together (first image, then info)
        await interaction.reply({
            ephemeral: true,
            embeds: [logoEmbed, infoEmbed],
        });
    }
};
