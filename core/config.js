require("dotenv").config();

module.exports = {
    token: process.env.TOKEN || "",
    clientID: process.env.CLIENT_ID || "",
    guildID: process.env.guildID || "",
    prefix: "!", // GLOBAL PREFIX
}