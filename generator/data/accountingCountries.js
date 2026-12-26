// Accounting by country: the switcher, the tax rules table and the sample
// invoice on the three country pages. Rules checked 26 December 2026 against
// the tax authorities and PwC; re-check them before editing the date below.
//   Lebanon: 12% VAT approved by Cabinet (Feb 2026) but not passed by Parliament.
//   UAE: e-invoicing dates per MoF (Ministerial Decision 66 of 2026).
//   KSA: Wave 25 announced by ZATCA on 24 July 2026.
const CHECKED = "26 December 2026";
module.exports = {
  CHECKED,
  ORDER: ["zoho-books-saudi-arabia", "zoho-books-uae", "zoho-books-lebanon"],
  "zoho-books-lebanon": {
    flag: "lb", name: "Lebanon", taxName: "VAT", heading: "Lebanese accounting rules",
    rules: [
      ["VAT rate", "11%", "The Cabinet approved a rise to 12% in February 2026, but it needs a law from Parliament, which had not passed when we checked. We keep the rate as one setting, so a change takes effect on the right date."],
      ["VAT registration", "Turnover above LBP 5 billion", "Measured over one to four consecutive quarters, since the 2024 Budget Law."],
      ["VAT return", "Every quarter, within one month", "The 2026 Budget Law extended the deadline from 20 days to one month after the quarter."],
      ["E-invoicing", "No general obligation", "Invoices still need the VAT number, the numbering and the VAT amount."],
      ["Currencies", "US dollars and Lebanese pounds", "Each invoice and each payment keeps its own rate, and exchange differences post by themselves."],
      ["Chart of accounts", "Ministry of Finance chart", "Loaded with the official numbers, or the chart your accountant already uses."],
    ],
    source: ["Lebanese Ministry of Finance", "https://www.finance.gov.lb"],
    invoice: {
      seller: "Byblos Foods SAL", buyer: "Cedar Trading SAL", no: "INV-2061", idLabel: "VAT no.", id: "Sample 000000-601",
      lines: [["Coffee machine, 2 units", "$800.00"], ["Installation", "$200.00"]],
      totals: [["Net", "الصافي", "$1,000.00"], ["VAT 11%", "الضريبة على القيمة المضافة", "$110.00"], ["Total", "المجموع", "$1,110.00"]],
      extra: [["Paid in US dollars", "$600.00"], ["Paid in Lebanese pounds", "LBP 45,645,000"], ["Rate on the day", "1 USD = LBP 89,500"], ["Balance", "$0.00"]],
      badge: "Paid in two currencies",
    },
    invoiceTitle: "One invoice, paid in dollars and pounds",
    points: ["The invoice is in dollars, with 11% VAT on its own line.", "The customer pays part in dollars and part in pounds, and both close the same invoice.", "The rate of the day is saved on the payment, not on a calculator.", "The VAT return and the customer's balance update at once."],
  },
  "zoho-books-uae": {
    flag: "ae", name: "UAE", heading: "UAE accounting rules",
    rules: [
      ["VAT rate", "5%", "With zero-rated, exempt and out-of-scope codes, and reverse charge on imports."],
      ["VAT registration", "Above AED 375,000 a year", "Voluntary registration is possible above AED 187,500."],
      ["VAT return", "VAT 201, within 28 days", "Filed on EmaraTax after each tax period, and payment is due the same day."],
      ["Corporate tax", "9% above AED 375,000 of taxable income", "The return and the payment are due within nine months of the end of your tax period."],
      ["E-invoicing, AED 50 million or more", "From 1 January 2027", "An accredited service provider had to be appointed by 30 October 2026."],
      ["E-invoicing, below AED 50 million", "From 1 July 2027", "Appoint an accredited service provider by 31 March 2027."],
    ],
    source: ["UAE Federal Tax Authority", "https://tax.gov.ae"],
    invoice: {
      seller: "Al Noor Trading LLC", buyer: "Marina Supplies LLC", no: "INV-0874", idLabel: "TRN", id: "Sample 100 0000 0000 0003",
      lines: [["Office desks, 4 units", "AED 3,200.00"], ["Delivery, Dubai", "AED 800.00"]],
      totals: [["Net", "المبلغ قبل الضريبة", "AED 4,000.00"], ["VAT 5%", "ضريبة القيمة المضافة", "AED 200.00"], ["Total", "الإجمالي", "AED 4,200.00"]],
      extra: [["Customer TRN", "Checked"], ["VAT 201 box", "Standard rated, Dubai"], ["Corporate tax", "Counted in revenue"], ["E-invoice data", "Complete"]],
      badge: "Ready for VAT 201",
    },
    invoiceTitle: "One invoice, ready for VAT, corporate tax and e-invoicing",
    points: ["It is a tax invoice in English and Arabic, with both TRNs.", "The sale goes to the right emirate on the VAT 201 return.", "The same sale counts as revenue for corporate tax.", "Missing customer data is flagged before you send it, because e-invoicing will reject it."],
  },
  "zoho-books-saudi-arabia": {
    flag: "sa", name: "Saudi Arabia", heading: "Saudi accounting rules",
    rules: [
      ["VAT rate", "15%", "With zero-rated and exempt codes, and reverse charge on imported services."],
      ["VAT registration", "Above SAR 375,000 a year", "Voluntary registration is possible above SAR 187,500."],
      ["VAT return", "Every quarter, or every month above SAR 40 million", "Due by the last day of the month after the period."],
      ["E-invoicing, Phase 2 Wave 25", "Connect to Fatoora by 1 February 2027", "For revenue subject to VAT above SAR 187,500 in 2022, 2023, 2024 or 2025. ZATCA notifies each taxpayer."],
      ["Zakat", "2.5% of the Zakat base", "On the Saudi and GCC share of ownership."],
      ["Income tax", "20%", "On the foreign shareholders' share of profit. Zakat and income tax returns are due within 120 days of your year end."],
    ],
    source: ["Zakat, Tax and Customs Authority (ZATCA)", "https://zatca.gov.sa/en"],
    invoice: {
      seller: "Najd Building Supplies", buyer: "Olaya Office Supply", no: "INV-6613", idLabel: "VAT no.", id: "Sample 300000000000003",
      lines: [["Ceramic tiles, 60 sqm", "SAR 2,400.00"], ["Delivery, Riyadh", "SAR 600.00"]],
      totals: [["Net", "المبلغ قبل الضريبة", "SAR 3,000.00"], ["VAT 15%", "ضريبة القيمة المضافة", "SAR 450.00"], ["Total", "الإجمالي", "SAR 3,450.00"]],
      extra: [["Invoice type", "Standard (B2B)"], ["ZATCA status", "Cleared, 11:02"], ["QR code", "Added"], ["Language", "Arabic and English"]],
      badge: "Cleared by ZATCA", qr: true,
    },
    invoiceTitle: "One invoice, cleared by ZATCA before it is sent",
    points: ["A business invoice goes to Fatoora first, and the customer receives it after ZATCA clears it.", "A shop invoice is given to the customer at once and reported to ZATCA after.", "The Arabic text and the QR code are added by the system.", "A rejected invoice shows the reason, so it can be corrected and sent again."],
  },
};
