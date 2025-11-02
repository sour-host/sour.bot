const { EmbedBuilder } = require("discord.js");
const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");

const invoiceDataPath = "./data/invoices.json";
const templatePath = path.join(__dirname, "../templates/invoice.html");

module.exports = {
  name: "generatepdfinvoice",
  description: "Generate a PDF for a specific invoice.",
  options: [
    {
      name: "invoice_id",
      description: "The invoice ID",
      type: 3,
      required: true,
    },
  ],
  run: async (client, interaction) => {
    try {
      await interaction.deferReply({ ephemeral: false });

      const invoiceId = interaction.options.getString("invoice_id");
      const invoices = JSON.parse(fs.readFileSync(invoiceDataPath, "utf8"));

      if (!invoices || !Array.isArray(invoices.invoices)) {
        return await interaction.editReply("Invalid invoice data structure.");
      }

      const invoice = invoices.invoices.find((inv) => inv.invoice_id === invoiceId);
      if (!invoice) {
        return await interaction.editReply("Invoice not found.");
      }

      // Load HTML template
      let html = fs.readFileSync(templatePath, "utf8");

      // Replace placeholders with actual data
      html = html
        .replace("{{invoice_id}}", invoice.invoice_id)
        .replace("{{amount}}", invoice.amount)
        .replace("{{description}}", invoice.description)
        .replace("{{due_date}}", invoice.due_date)
        .replace("{{status}}", invoice.status);

      // Output PDF path
      const pdfFilePath = path.join(__dirname, `../data/invoices/${invoice.invoice_id}.pdf`);

      // Launch Puppeteer and create PDF
      const browser = await puppeteer.launch();
      const page = await browser.newPage();
      await page.setContent(html, { waitUntil: "networkidle0" });
      await page.pdf({ path: pdfFilePath, format: "A4", printBackground: true });
      await browser.close();

      // Send PDF as attachment
      await interaction.editReply({
        content: `Here is your professional PDF invoice for **${invoiceId}**:`,
        files: [{ attachment: pdfFilePath, name: `${invoice.invoice_id}.pdf` }],
      });
    } catch (error) {
      console.error("Error generating PDF invoice:", error);
      await interaction.editReply("There was an error while generating the PDF invoice.");
    }
  },
};
