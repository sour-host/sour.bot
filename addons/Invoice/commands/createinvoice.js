const { EmbedBuilder } = require("discord.js");
const fs = require("fs");
const invoiceDataPath = "./data/invoices.json"; 

module.exports = {
  name: "createinvoice",
  description: "Creates an invoice for a user.",
  options: [
    {
      name: "user",
      description: "The user to create the invoice for",
      type: 6,
      required: true,
    },
    {
      name: "plan",
      description: "The hosting plan of the user",
      type: 3,
      required: true,
    },
    {
      name: "amount",
      description: "The amount of the invoice",
      type: 4, 
      required: true,
    },
  ],
  run: async (client, interaction) => {
    try {
      const user = interaction.options.getUser("user");
      const plan = interaction.options.getString("plan");
      const amount = interaction.options.getInteger("amount");
      const dueDate = new Date();
      dueDate.setMonth(dueDate.getMonth() + 1); 

      let invoiceFile = fs.readFileSync(invoiceDataPath, "utf8");
      let invoices = JSON.parse(invoiceFile); 

      if (!Array.isArray(invoices.invoices)) {
        invoices.invoices = [];
      }

      // Create new invoice
      const newInvoice = {
        invoice_id: (invoices.invoices.length + 1).toString(),
        user_id: user.id,
        amount: amount,
        currency: "EUR",
        description: `${plan} Hosting Plan`,
        status: "unpaid",
        due_date: dueDate.toISOString().split("T")[0],
        created_at: new Date().toISOString().split("T")[0],
      };

      // Push the new invoice into the array
      invoices.invoices.push(newInvoice);

      // Save the updated invoices array back to the file
      fs.writeFileSync(invoiceDataPath, JSON.stringify(invoices, null, 2));

      // Create an embed message to display the invoice details
      const embed = new EmbedBuilder()
        .setColor("#2ad655")
        .setTitle("Invoice Created")
        .setDescription(`An invoice for **${user.username}** has been created successfully!`)
        .addFields(
          { name: "Invoice ID", value: newInvoice.invoice_id },
          { name: "Amount", value: `€${amount}` },
          { name: "Description", value: `${plan} Hosting Plan` },
          { name: "Due Date", value: newInvoice.due_date },
          { name: "Status", value: newInvoice.status }
        )
        .setTimestamp()
        .setFooter({ text: `Requested by ${interaction.user.username}`, iconURL: interaction.user.displayAvatarURL() });

      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error("Error creating invoice:", error);
      await interaction.reply("There was an error while creating the invoice.");
    }
  }
};
