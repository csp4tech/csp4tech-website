// Country pages: a short "where do you start" table and one order followed
// through four screens (2 Jan 2027, asked by the owner: dashboard, example,
// easy to read). Companies, customers and figures are invented.
// Template: templates/countryStory.js. Arabic: ar/stories.txt.
// Dates checked 2 Jan 2027: ZATCA Wave 25 (1 February 2027), UAE Ministerial
// Decisions 243, 244 and 66 (31 March and 1 July 2027), NRS timetable
// (January and 1 July 2027), SARS VAT modernisation (not before 2030).
//   tax: [name, rate] lines. ret: % the customer keeps until the end (Qatar).
//   lines: item, quantity, price. stock: item, in stock, used, reorder level.
//   track: the three states of the invoice. wa: text of the WhatsApp message.
module.exports = {
  "saudi-arabia": {
    co: "Najd Building Supplies", cust: "Jeddah Contracting", cur: "SAR", tax: [["VAT", 15]],
    lines: [["Ceramic tiles, 60 x 60", 120, 48], ["Tile adhesive, 25 kg", 40, 22]], stock: [["Ceramic tiles, 60 x 60", 640, 120, 200], ["Tile adhesive, 25 kg", 90, 40, 60]],
    track: ["Created", "Cleared by ZATCA", "Sent to the customer"],
    invoice: "Zoho Books creates the invoice in Arabic and English, adds the QR code and sends it to ZATCA. The customer receives it after ZATCA clears it.",
    title: "Does ZATCA e-invoicing apply to you?", lead: "Look at your sales subject to VAT in each year from 2022 to 2025. One year above the limit is enough.",
    start: [
      ["Above SAR 375,000 in 2022, 2023 or 2024", "Your date has passed: 30 June 2026 or earlier", "Check today that ZATCA accepts your invoices."],
      ["Above SAR 187,500 in any year from 2022 to 2025", "Connect to Fatoora by 1 February 2027", "Start now: customer data, invoice template and a test with ZATCA."],
      ["Below these limits, and registered for VAT", "Electronic invoices, with no connection date yet", "Use a system that can connect to ZATCA later."],
    ],
    wa: "Hello CSP4TECH, I have a company in Saudi Arabia. Can you check which ZATCA date applies to us?", more: ["ZATCA e-invoicing with Zoho Books", "/solutions/zatca-e-invoicing"],
  },
  uae: {
    co: "Al Noor Trading LLC", cust: "Marina Clinics", cur: "AED", tax: [["VAT", 5]],
    lines: [["Office chair", 24, 320], ["Meeting table", 3, 1450]], stock: [["Office chair", 60, 24, 40], ["Meeting table", 14, 3, 5]],
    track: ["Created", "Checked by the service provider", "Delivered to the customer"],
    invoice: "Zoho Books creates the tax invoice with 5% VAT. With e-invoicing, it goes through an accredited service provider, and not as a PDF by email.",
    title: "When does UAE e-invoicing start for you?", lead: "Your date depends on your yearly revenue. Choosing a service provider comes first.",
    start: [
      ["Revenue of AED 50 million or more", "E-invoicing since 1 January 2027", "Check that your invoices reach your customers through your provider."],
      ["Revenue below AED 50 million", "Choose a provider by 31 March 2027, and start on 1 July 2027", "Prepare the tax numbers and addresses of your customers now."],
      ["You sell only to consumers", "Sales to consumers are not included for now", "Keep 5% VAT invoices and clean records in one system."],
    ],
    wa: "Hello CSP4TECH, I have a company in the UAE. Can you help us prepare for e-invoicing?", more: ["UAE e-invoicing with Zoho Books", "/solutions/uae-e-invoicing"],
  },
  qatar: {
    co: "Al Dafna Contracting", cust: "Lusail Projects WLL", cur: "QAR", tax: [], ret: 10, project: 1,
    lines: [["Gypsum ceiling, stage 2", 320, 95], ["Wall painting, stage 2", 640, 28]], stock: [["Gypsum boards", 410, 130, 300], ["Wall paint, 18 litres", 96, 34, 40]],
    track: ["Created", "Progress approved", "Sent to the customer"],
    invoice: "The invoice follows the approved progress of the project. The client keeps 10% until the end, and the system remembers this amount for you.",
    title: "Where should your company start in Qatar?", lead: "Qatar has no VAT and no e-invoicing date today, so you can choose the order that helps your work most.",
    start: [
      ["Contractors with several projects", "No e-invoicing date published", "Start with the cost, the progress invoices and the retention of each project."],
      ["Trading and service companies", "No VAT in force", "Start with quotes, stock and the balance of each customer."],
      ["Companies with a branch in Saudi Arabia or the UAE", "E-invoicing already concerns that branch", "Separate accounts for each country, and one report for the group."],
    ],
    wa: "Hello CSP4TECH, I have a company in Qatar. I would like to see an example for our type of work.", more: ["ERP software in Qatar", "/solutions/erp-software-qatar"],
  },
  bahrain: {
    co: "Seef Trading Co.", cust: "Manama Hotel", cur: "BHD", dec: 3, tax: [["VAT", 10]],
    lines: [["Dinner plates, set of 24", 10, 38.5], ["Glasses, box of 48", 12, 21.75]], stock: [["Dinner plates, set of 24", 46, 10, 20], ["Glasses, box of 48", 30, 12, 24]],
    track: ["Created", "Approved", "Sent to the customer"],
    invoice: "Zoho Books creates the invoice in dinars to three decimals, with 10% VAT, and keeps the amount ready for your VAT return.",
    title: "Where should your company start in Bahrain?", lead: "E-invoicing is not mandatory in Bahrain today. VAT registration depends on your yearly taxable sales.",
    start: [
      ["Taxable sales above BHD 37,500 a year", "VAT registration is required", "Start with Zoho Books: 10% VAT invoices and the VAT report."],
      ["Taxable sales from BHD 18,750 to 37,500", "VAT registration is optional", "Follow your sales each month, so you know when you reach the limit."],
      ["Companies that also sell in Saudi Arabia", "Saudi VAT and ZATCA rules can apply there", "Separate accounts for each country, and one report for the group."],
    ],
    wa: "Hello CSP4TECH, I have a company in Bahrain. I would like to see an example for our type of work.", more: ["ERP software in Bahrain", "/solutions/erp-software-bahrain"],
  },
  egypt: {
    co: "Nile Home Supplies", cust: "Alexandria Hotels Co.", cur: "EGP", tax: [["VAT", 14]],
    lines: [["Bath towels", 200, 180], ["Bed sheets", 100, 420]], stock: [["Bath towels", 900, 200, 300], ["Bed sheets", 240, 100, 180]],
    track: ["Created", "Accepted by the tax authority", "Sent to the customer"],
    invoice: "Zoho Books creates the invoice with 14% VAT and the item codes, and sends it to the Egyptian Tax Authority through a certified connector.",
    title: "Which electronic document does your company need?", lead: "It depends on who buys from you: another company, or a person in a shop.",
    start: [
      ["You sell to companies", "Electronic invoices are mandatory", "Prepare your item codes, then test the invoices with the tax authority."],
      ["You sell to people in shops", "Electronic receipts are applied in stages", "Ask your tax advisor for your date, and prepare the point of sale."],
      ["Turnover below EGP 500,000 a year", "VAT registration is not required", "Start with invoices, customers and stock in one place."],
    ],
    wa: "Hello CSP4TECH, I have a company in Egypt. Can you help us with the electronic invoice?", more: ["Egypt e-invoicing with Zoho Books", "/blog/egypt-e-invoicing-e-receipt-zoho-books"],
  },
  morocco: {
    co: "Atlas Interiors SARL", cust: "Marrakech Hotels", cur: "MAD", tax: [["VAT", 20]],
    lines: [["Armchair", 12, 1850], ["Coffee table", 6, 1200]], stock: [["Armchair", 40, 12, 15], ["Coffee table", 12, 6, 8]],
    track: ["Created", "Approved", "Sent to the customer"],
    invoice: "Zoho Books creates the invoice in dirhams with 20% VAT. Your team can use French labels and templates.",
    title: "Where should your company start in Morocco?", lead: "Electronic invoicing is planned in Morocco, but no start date is published. Clean data today makes the change easy later.",
    start: [
      ["You sell to companies in Morocco", "20% or 10% VAT. E-invoicing is planned", "Start with quotes, invoices and complete customer details."],
      ["You export to Europe", "Invoices in euros, accounts in dirhams", "Keep the exchange rate of each invoice and payment."],
      ["You have shops or branches", "One stock for each place", "Start with stock and daily sales, then connect the accounts."],
    ],
    wa: "Hello CSP4TECH, I have a company in Morocco. I would like to see an example for our type of work.", more: ["Accounting across MENA", "/solutions/accounting-mena"],
  },
  tunisia: {
    co: "Carthage Textiles", cust: "Sousse Hotels", cur: "TND", dec: 3, tax: [["VAT", 19]],
    lines: [["Cotton tablecloths", 80, 32.5], ["Napkins, pack of 12", 60, 18]], stock: [["Cotton tablecloths", 310, 80, 100], ["Napkins, pack of 12", 130, 60, 90]],
    track: ["Created", "Approved", "Sent to the customer"],
    invoice: "Zoho Books creates the invoice in dinars to three decimals, with 19% VAT. If El Fatoora applies to you, we plan the connection before you start.",
    title: "Does El Fatoora apply to your company?", lead: "The national platform is required for a growing list of companies. Your accountant confirms if you are on it.",
    start: [
      ["Your company is on the list", "Invoices go through El Fatoora", "We check the connection with you before you choose a system."],
      ["Your company is not on the list yet", "Normal invoices with VAT", "Prepare complete customer details and tax numbers."],
      ["You export", "Invoices in euros or dollars, accounts in dinars", "Keep the exchange rate of each invoice and payment."],
    ],
    wa: "Hello CSP4TECH, I have a company in Tunisia. I would like to see an example for our type of work.", more: ["Accounting across MENA", "/solutions/accounting-mena"],
  },
  algeria: {
    co: "Oran Building Supplies", cust: "Algiers Homes", cur: "DZD", dec: 0, tax: [["VAT", 19]],
    lines: [["Cement, 50 kg", 200, 850], ["Steel bars, 12 mm", 80, 1450]], stock: [["Cement, 50 kg", 1400, 200, 500], ["Steel bars, 12 mm", 220, 80, 180]],
    track: ["Created", "Approved", "Sent to the customer"],
    invoice: "Zoho Books creates the invoice in dinars with 19% VAT. Your accountant confirms the rules before the system goes live.",
    title: "Where should your company start in Algeria?", lead: "No electronic invoicing rule is in force, so most companies start with the part that costs them the most time.",
    start: [
      ["You work with Excel or old software", "No e-invoicing rule in force", "Move customers, items and balances first, then compare the figures."],
      ["You import goods", "Purchases in euros or dollars", "Start with purchases and the real cost of each item."],
      ["You have several depots", "One stock for each place", "Start with stock and transfers, then connect the accounts."],
    ],
    wa: "Hello CSP4TECH, I have a company in Algeria. I would like to see an example for our type of work.", more: ["Accounting across MENA", "/solutions/accounting-mena"],
  },
  libya: {
    co: "Sahara Trading Co.", cust: "Benghazi Stores", cur: "LYD", dec: 3, tax: [],
    lines: [["Rice, 25 kg", 60, 95], ["Cooking oil, 12 bottles", 40, 68.5]], stock: [["Rice, 25 kg", 520, 60, 200], ["Cooking oil, 12 bottles", 150, 40, 120]],
    track: ["Created", "Approved", "Sent to the customer"],
    invoice: "Zoho Books creates the invoice in dinars to three decimals. There is no VAT in Libya, so the invoice stays simple.",
    title: "Where should your company start in Libya?", lead: "Libya has no VAT and we found no national e-invoicing rule. The first step depends on how you work.",
    start: [
      ["You import and sell goods", "Purchases in dollars, sales in dinars", "Start with the real cost of each item and the margin in dinars."],
      ["You have branches in several cities", "Online system, with no server in one office", "Start with stock and sales of each branch."],
      ["You work with contracts", "Stamp duty: 1% on service and supply contracts", "Start with contracts, invoices and the balance of each client."],
    ],
    wa: "Hello CSP4TECH, I have a company in Libya. I would like to see an example for our type of work.", more: ["Accounting across MENA", "/solutions/accounting-mena"],
  },
  nigeria: {
    co: "Eko Office Supplies", cust: "Abuja Hotels Ltd", cur: "NGN", dec: 0, tax: [["VAT", 7.5]],
    lines: [["Office chair", 20, 85000], ["Filing cabinet", 6, 140000]], stock: [["Office chair", 75, 20, 30], ["Filing cabinet", 16, 6, 12]],
    track: ["Created", "Accepted by the NRS", "Sent to the customer"],
    invoice: "The Nigeria edition of Zoho Books creates the invoice with 7.5% VAT and sends it to the Nigeria Revenue Service through Remita.",
    title: "When does NRS e-invoicing start for you?", lead: "Your date depends on your yearly turnover.",
    start: [
      ["Above NGN 5 billion", "Already required", "Check today that the NRS accepts your invoices."],
      ["From NGN 1 billion to 5 billion", "Started on 1 July 2026. Enforcement is planned from January 2027", "Start now: item details, customer details and a test invoice."],
      ["Below NGN 1 billion", "Planned for 1 July 2027", "Move to Zoho Books in the first half of 2027, without a rush."],
    ],
    wa: "Hello CSP4TECH, I have a company in Nigeria. Can you help us prepare for NRS e-invoicing?", more: ["Zoho Books", "/zoho-products/books"],
  },
  kenya: {
    co: "Savanna Office Supplies", cust: "Mombasa Hotels Ltd", cur: "KES", tax: [["VAT", 16]],
    lines: [["Printer paper, box", 30, 2900], ["Reception desk", 2, 68000]], stock: [["Printer paper, box", 85, 30, 60], ["Reception desk", 9, 2, 3]],
    track: ["Created", "Sent to eTIMS", "Sent to the customer"],
    invoice: "The Kenya edition of Zoho Books creates the invoice with 16% VAT. One button sends it to eTIMS, the system of the Kenya Revenue Authority.",
    title: "Does eTIMS apply to your company?", lead: "In most cases, yes. Businesses issue their invoices through eTIMS, also when they are not registered for VAT.",
    start: [
      ["Taxable sales from KES 5 million in 12 months", "VAT registration and eTIMS invoices", "Start with Zoho Books: eTIMS and the VAT report."],
      ["Smaller businesses, not registered for VAT", "eTIMS invoices, without VAT", "Start with simple invoices and customer balances."],
      ["Importers and exporters", "16% VAT at home, dollars and euros abroad", "Add purchases and the real cost of each item."],
    ],
    wa: "Hello CSP4TECH, I have a company in Kenya. Can you help us with eTIMS invoices?", more: ["Zoho Books", "/zoho-products/books"],
  },
  ghana: {
    co: "Volta Office Supplies", cust: "Kumasi Hotels Ltd", cur: "GHS", tax: [["VAT", 15], ["NHIL", 2.5], ["GETFund", 2.5]],
    lines: [["Office desk", 10, 1950], ["Office chair", 20, 880]], stock: [["Office desk", 38, 10, 12], ["Office chair", 44, 20, 30]],
    track: ["Created", "Sent through the E-VAT provider", "Sent to the customer"],
    invoice: "The invoice shows VAT, NHIL and GETFund on three lines. It goes to the Ghana Revenue Authority through a certified provider that we choose with you.",
    title: "Do you need to register for VAT in Ghana?", lead: "The limit depends on what you sell. VAT, NHIL and GETFund are 20% in total since January 2026.",
    start: [
      ["You sell goods, from GHS 750,000 a year", "VAT registration and E-VAT invoices", "Choose the certified E-VAT provider first, then the setup."],
      ["You sell services", "VAT registration with no minimum turnover", "Start with invoices, contracts and customer balances."],
      ["You sell goods below GHS 750,000 a year", "VAT registration is not required", "Start with stock and daily sales, and follow your turnover."],
    ],
    wa: "Hello CSP4TECH, I have a company in Ghana. Can you help us with our invoices and stock?", more: ["Zoho Books", "/zoho-products/books"],
  },
  "south-africa": {
    co: "Cape Office Supplies", cust: "Durban Hotels Group", cur: "ZAR", tax: [["VAT", 15]],
    lines: [["Office desk", 8, 4200], ["Office chair", 16, 1850]], stock: [["Office desk", 30, 8, 10], ["Office chair", 42, 16, 30]],
    track: ["Created", "Approved", "Sent to the customer"],
    invoice: "The South Africa edition of Zoho Books creates the invoice in rand with 15% VAT, and adds the amount to your VAT201 report.",
    title: "Do you need to register for VAT in South Africa?", lead: "The limit changed on 1 April 2026. Electronic invoicing is not mandatory: SARS plans it in phases from 2030.",
    start: [
      ["Taxable sales above ZAR 2.3 million in 12 months", "VAT registration is required", "Start with Zoho Books: 15% VAT invoices and the VAT201 report."],
      ["Taxable sales from ZAR 120,000 to 2.3 million", "VAT registration is optional", "Ask your accountant if it helps you, and follow your sales each month."],
      ["Companies with branches in other countries", "Each country has its own tax rules", "Separate accounts for each company, and one report in rand."],
    ],
    wa: "Hello CSP4TECH, I have a company in South Africa. I would like to see an example for our type of work.", more: ["Zoho Books", "/zoho-products/books"],
  },
};
