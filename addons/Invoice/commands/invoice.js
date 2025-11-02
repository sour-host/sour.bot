const { EmbedBuilder } = require("discord.js");
const fs = require("fs");
const invoiceDataPath = "./data/invoices.json"; // Path where invoices are stored

module.exports = {
  name: "invoice",
  description: "Fetch an invoice for a user.",
  options: [
    {
      name: "user",
      description: "The user to fetch the invoice for",
      type: 6, // Type 6 is for User
      required: true,
    },
  ],
  run: async (client, interaction) => {
    try {
      const user = interaction.options.getUser("user");

      // Load existing invoices data
      let invoiceFile = fs.readFileSync(invoiceDataPath, "utf8");
      let invoices = JSON.parse(invoiceFile);  // Ensure it's parsed correctly

      // Check if invoices have the correct structure and default if not
      if (!invoices || !Array.isArray(invoices.invoices)) {
        invoices = { invoices: [] }; // Initialize as empty array if it's not in the correct format
      }

      // Filter invoices by user ID
      const userInvoices = invoices.invoices.filter(invoice => invoice.user_id === user.id);

      if (userInvoices.length === 0) {
        return await interaction.reply("No invoices found for this user.");
      }

      // Create an embed message to display the user's invoices
      const embed = new EmbedBuilder()
        .setColor("#2ad655")
        .setTitle(`Invoices for ${user.username}`)
        .setDescription(`Here are the invoices for **${user.username}**:`);

      // Add invoice fields to the embed
      userInvoices.forEach((invoice) => {
        embed.addFields(
          { name: `Invoice ID: ${invoice.invoice_id}`, value: `Amount: $${invoice.amount}\nDue Date: ${invoice.due_date}\nStatus: ${invoice.status}\nDescription: ${invoice.description}` }
        );
      });

      embed.setTimestamp()
           .setFooter({ text: `Requested by ${interaction.user.username}`, iconURL: interaction.user.displayAvatarURL() });

      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error("Error fetching invoices:", error);
      await interaction.reply("There was an error while fetching the invoices.");
    }
  }
};
