const { readdirSync } = require("fs");
const { PermissionsBitField, Routes } = require("discord.js");
const { REST } = require("@discordjs/rest");

module.exports = async (client) => {
  try {
    const guildId = client.config.guildID; 
    const data = [];
    let count = 0;

    const addonsAvailable = readdirSync("./addons/");

    for (const addonFolder of addonsAvailable) {
      const slashCommandFiles = readdirSync(`./addons/${addonFolder}/commands/`).filter(file => file.endsWith(".js"));

      for (const file of slashCommandFiles) {
        const slashCommand = require(`../../addons/${addonFolder}/commands/${file}`);

        // Check if the command is missing required properties
        if (!slashCommand.name || !slashCommand.description) {
          console.error(`Missing name or description for command in file: ${file}`);
          continue;
        }

        client.slashCommands.set(slashCommand.name, slashCommand);

        data.push({
          name: slashCommand.name,
          description: slashCommand.description,
          type: slashCommand.type,
          options: slashCommand.options || null,
          userPerms: slashCommand.userPerms
            ? PermissionsBitField.resolve(slashCommand.userPerms).toString()
            : null,
        });
        count++;
      }
    }

    // Log the number of commands loaded
    client.logger.log(`Commands reloaded: ${count}`, "cmd");

    const rest = new REST({ version: "10" }).setToken(client.config.token);

    // Register the commands **for one guild**
    await rest.put(Routes.applicationGuildCommands(client.config.clientID, guildId), {
      body: data,
    });

    // Log when commands are updated for the specific guild
    client.logger.log(`Successfully refreshed commands for guild: ${guildId}`, "cmd");

  } catch (error) {
    console.error("Error refreshing commands:", error);
  }
};
