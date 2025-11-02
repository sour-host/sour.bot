const { EmbedBuilder } = require("discord.js");
const fs = require("fs");
const invoiceDataPath = "./data/invoices.json";

module.exports = {
  name: "invoicehistory",
  description: "View your payment history.",
  run: async (client, interaction) => {
    try {
      const userId = interaction.user.id;

      // Load invoices data
      let invoices = JSON.parse(fs.readFileSync(invoiceDataPath, "utf8"));

      // Filter invoices for the current user
      const userInvoices = invoices.invoices.filter((invoice) => invoice.user_id === userId);

      if (userInvoices.length === 0) {
        return await interaction.reply("You don't have any payment history.");
      }

      // Create an embed message for the payment history
      const embed = new EmbedBuilder()
        .setColor("#2ad655")
        .setTitle("Your Payment History")
        .setDescription(`Here is your payment history, **${interaction.user.username}**:`)
        .setTimestamp()
        .setFooter({ text: `Requested by ${interaction.user.username}`, iconURL: interaction.user.displayAvatarURL() });

      // Add invoice history to the embed
      userInvoices.forEach((invoice) => {
        embed.addFields(
          { name: `Invoice ID: ${invoice.invoice_id}`, value: `Amount: $${invoice.amount} - Status: ${invoice.status}` },
          { name: "Due Date", value: invoice.due_date, inline: true }
        );
      });

      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error("Error fetching payment history:", error);
      await interaction.reply("There was an error while fetching your payment history.");
    }
  }
};
