const { EmbedBuilder } = require("discord.js");
const fs = require("fs");
const invoiceDataPath = "./data/invoices.json";

module.exports = {
  name: "markpaid",
  description: "Mark an invoice as paid.",
  options: [
    {
      name: "invoice_id",
      description: "The invoice ID to mark as paid",
      type: 3,
      required: true,
    },
  ],
  run: async (client, interaction) => {
    try {
      const invoiceId = interaction.options.getString("invoice_id");

      // Load invoices data
      let invoices = JSON.parse(fs.readFileSync(invoiceDataPath, "utf8"));

      // Find the invoice by ID
      const invoice = invoices.invoices.find((inv) => inv.invoice_id === invoiceId);

      if (!invoice) {
        return await interaction.reply("Invoice not found.");
      }

      // Mark the invoice as paid
      invoice.status = "paid";

      // Save the updated invoice data
      fs.writeFileSync(invoiceDataPath, JSON.stringify({ invoices }, null, 2));

      // Create an embed to confirm the invoice has been marked as paid
      const embed = new EmbedBuilder()
        .setColor("#2ad655")
        .setTitle("Invoice Status Updated")
        .setDescription(`Invoice **${invoiceId}** has been marked as paid.`)
        .addFields(
          { name: "Invoice ID", value: invoice.invoice_id },
          { name: "Amount", value: `$${invoice.amount}` },
          { name: "Status", value: invoice.status }
        )
        .setTimestamp()
        .setFooter({ text: `Requested by ${interaction.user.username}`, iconURL: interaction.user.displayAvatarURL() });

      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error("Error marking invoice as paid:", error);
      await interaction.reply("There was an error while updating the invoice status.");
    }
  }
};
