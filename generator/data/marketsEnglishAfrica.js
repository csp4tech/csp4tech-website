// Nigeria, Kenya and Ghana (29 Dec 2026), South Africa (2 Jan 2027). The owner asked for English-speaking
// countries. No office, staff or clients there: never claim any.
// Sources, checked 29 Dec 2026: PwC tax summaries (Nigeria, Kenya, Ghana);
// NRS e-invoicing timetable of 17 Feb 2026; KRA VAT guidance (KES 5 million;
// the KES 8 million of the Finance Act 2025 had no start date yet); GRA notice
// on Act 1151; Zoho Books Kenya edition (zoho.com/ke/books/etims-compliance)
// and Nigeria edition (Zoho Books updates, October 2026). Zoho Payroll has no
// edition for these countries, and Zoho has no data centre in Africa.
// Check again: Nigeria e-invoicing January 2027 and 1 July 2027.
const FACTS = (currency) => ({ dataCentre: "None in Africa yet. We choose the region with you", currency, week: "Saturday and Sunday weekend", languages: "In English" });
const FAQ = (name, city, extra) => [
  { q: `Do you have an office in ${name}?`, a: `No. Our offices are in Beirut, Riyadh and Noida. We offer our services in ${name} online and in English, and visits to ${city} can be arranged.` },
  ...extra,
  { q: `Where is our Zoho data kept?`, a: `Zoho has no data centre in Africa yet (checked December 2026). Your account is created in one of its other regions. We choose it with you at the start, because it is difficult to change later.` },
  { q: `How long does an ERP project take?`, a: `Most projects take 6 to 12 weeks, depending on the number of departments and the data to move. You approve a plan with dates before the work starts.` },
  { q: `Can WhatsApp be connected to the system?`, a: `Yes. Messages are saved with the customer's record in Zoho CRM, so any salesperson can continue the conversation.` },
];
const GLANCE = (best, tax, pay, city) => [
  ["Best for", best], ["Invoices and tax", tax], ["Salaries", pay],
  ["How long it takes", "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."],
  ["How we work", `Online with your team in ${city}, in English, with visits by arrangement.`],
];
const NOTE = "This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.";

const markets = [
  {
    slug: "nigeria", country: "Nigeria", kicker: "Nigeria",
    title: "ERP Software in Nigeria: Sales, Stock, Accounting and Payroll",
    metaTitle: "ERP Software in Nigeria | Zoho Partner, CRM & NRS",
    metaDescription: "ERP software and CRM for companies in Nigeria: Zoho Books Nigeria edition with 7.5% VAT and NRS e-invoicing, naira accounts, stock, HR and payroll.",
    cardTitle: "ERP and CRM Systems in Nigeria",
    facts: FACTS("NGN"),
    intro: [
      "We set up ERP on Zoho One for companies in Lagos, Abuja, Port Harcourt and across Nigeria: sales, stock, accounting and staff in one system, in naira and dollars, and prepared for NRS electronic invoicing.",
      "We manage your project in Nigeria online and in English, during your working day. Visits can be arranged.",
    ],
    local: [
      { title: "NRS e-invoicing", text: "The Nigeria edition of Zoho Books sends invoices to the Nigeria Revenue Service through Remita. We prepare your business details and items, then test your invoices before you start." },
      { title: "VAT and withholding tax", text: "7.5% VAT, exempt and zero-rated items, and withholding tax are set for each item and customer. The VAT schedule comes out in the TaxPro Max format." },
      { title: "Naira and dollars", text: "Accounts in naira, with dollars for imports and foreign suppliers. Exchange differences are recorded for you." },
      { title: "Payroll built for Nigeria", text: "Zoho Payroll has no Nigeria edition. We build the salary sheet in Zoho Creator, with PAYE, pension and NHF rules that your HR team can update." },
    ],
    zoho: "We recommend starting with the Nigeria edition of Zoho Books and Zoho CRM, then adding Zoho Inventory for warehouses and Zoho People for staff. All of them are part of Zoho One.",
    software: "We build distributor portals, mobile apps and connections to payment gateways and banks. WhatsApp can be connected to your CRM, so each conversation stays with the customer's record.",
    zohoApps: ["books", "crm", "inventory", "people", "analytics"],
    sectorCards: [
      { t: "Import and distribution", d: "Dollar purchases, landed cost, several warehouses and credit limits for each customer, with the margin in naira." },
      { t: "Manufacturing", d: "Raw materials, production orders and finished goods, so you know the real cost of each product." },
      { t: "Oil and gas services", d: "Contracts, equipment, field teams and invoices for each project, in naira and dollars." },
      { t: "Retail and online shops", d: "Shops in different cities selling from one stock list, with every sale in the accounts." },
    ],
    atAGlance: GLANCE("Importers, distributors, manufacturers and service companies that must prepare for NRS e-invoicing.", "7.5% VAT in naira, and e-invoices sent from the Nigeria edition of Zoho Books.", "Employee files, leave and attendance in Zoho People, with a salary sheet built for PAYE, pension and NHF.", "Lagos or Abuja"),
    compliance: {
      asOf: "December 2026", sourceLabel: "PwC tax summary for Nigeria", sourceUrl: "https://taxsummaries.pwc.com/nigeria/corporate/other-taxes",
      note: `E-invoicing dates come from the NRS timetable of February 2026. ${NOTE}`,
      rows: [
        ["VAT", "7.5%"],
        ["VAT for small businesses", "Small businesses are exempt. Published texts of the new laws give different turnover limits (NGN 50 million and NGN 100 million), so ask your tax advisor which one applies to you."],
        ["E-invoicing", "Turnover above NGN 5 billion: already required. From NGN 1 billion to 5 billion: started 1 July 2026, with enforcement planned from January 2027. Below NGN 1 billion: planned for 1 July 2027."],
        ["Company income tax", "30%, and 0% for small companies (turnover up to NGN 100 million and fixed assets up to NGN 250 million)"],
        ["Development levy", "4% of assessable profit. Small companies do not pay it."],
        ["Pension", "At least 10% from the employer and 8% from the employee, for employers with 15 employees or more"],
      ],
    },
    faqs: FAQ("Nigeria", "Lagos", [
      { q: "What is the best ERP software for a company in Nigeria?", a: "It depends on your size and your work. For most small and medium companies we recommend Zoho One, because its accounting app has a Nigeria edition. For factories with detailed production we also look at Odoo." },
      { q: "Does Zoho Books support NRS e-invoicing?", a: "Yes. Since September 2026 there is a Nigeria edition of Zoho Books. It sends e-invoices to the Nigeria Revenue Service through Remita, an approved provider." },
      { q: "When must my company start e-invoicing in Nigeria?", a: "It depends on turnover. Companies from NGN 1 billion to 5 billion started on 1 July 2026, with enforcement planned from January 2027. Companies below NGN 1 billion are planned for 1 July 2027 (checked December 2026)." },
      { q: "Can the system calculate Nigerian payroll?", a: "Zoho Payroll does not cover Nigeria. We build the payroll in Zoho Creator with PAYE, pension and NHF, and your accountant approves the rules before the first salary." },
    ]),
  },
  {
    slug: "kenya", country: "Kenya", kicker: "Kenya",
    title: "ERP Software in Kenya: Sales, Stock, Accounting and Payroll",
    metaTitle: "ERP Software in Kenya | Zoho Partner, CRM & eTIMS",
    metaDescription: "ERP software and CRM for companies in Kenya: Zoho Books Kenya edition with eTIMS invoices and 16% VAT, shilling accounts, stock, HR and payroll.",
    cardTitle: "ERP and CRM Systems in Kenya",
    facts: FACTS("KES"),
    intro: [
      "We set up ERP on Zoho One for companies in Nairobi, Mombasa, Kisumu and across Kenya: sales, stock, accounting and staff in one system, with eTIMS invoices sent from your accounting.",
      "We manage your project in Kenya online and in English, during your working day. Visits can be arranged.",
    ],
    local: [
      { title: "eTIMS invoices", text: "The Kenya edition of Zoho Books is approved by the Kenya Revenue Authority. You create the invoice and send it to eTIMS with one button. We connect and test it before you start." },
      { title: "VAT returns", text: "16% VAT, zero-rated and exempt items are set for each product. The VAT report follows the VAT3 return that you file by the 20th." },
      { title: "Shillings and dollars", text: "Accounts in Kenya shillings, with dollars and euros for imports and exports. Exchange differences are recorded for you." },
      { title: "Payroll built for Kenya", text: "Zoho Payroll has no Kenya edition. We build the salary sheet in Zoho Creator, with PAYE, NSSF, SHIF and the housing levy, and rates that your HR team can update." },
    ],
    zoho: "We recommend starting with the Kenya edition of Zoho Books and Zoho CRM, then adding Zoho Inventory for warehouses and Zoho People for staff. All of them are part of Zoho One.",
    software: "We build distributor portals, mobile apps and connections to payment services and banks. WhatsApp can be connected to your CRM, so each conversation stays with the customer's record.",
    zohoApps: ["books", "crm", "inventory", "people", "analytics"],
    sectorCards: [
      { t: "Trading and distribution", d: "Imports through Mombasa with their full cost, several warehouses and van sales, with an eTIMS invoice for each sale." },
      { t: "Agriculture and export", d: "Farms, collection, packing and export orders on one record, with sales in dollars and euros and costs in shillings." },
      { t: "Hotels and tour companies", d: "Bookings, guests, suppliers and invoices together, with one view of each season." },
      { t: "Non-profit organisations", d: "Budgets, grants and spending for each donor and project, ready for the donor's report." },
    ],
    atAGlance: GLANCE("Traders, exporters, hotels, non-profits and service companies that must issue eTIMS invoices.", "16% VAT in Kenya shillings, and eTIMS invoices sent from the Kenya edition of Zoho Books.", "Employee files, leave and attendance in Zoho People, with a salary sheet built for PAYE, NSSF, SHIF and the housing levy.", "Nairobi or Mombasa"),
    compliance: {
      asOf: "December 2026", sourceLabel: "PwC tax summary for Kenya", sourceUrl: "https://taxsummaries.pwc.com/kenya/corporate/taxes-on-corporate-income",
      note: `VAT registration, eTIMS and payroll rates were checked separately in December 2026. ${NOTE}`,
      rows: [
        ["VAT", "16%"],
        ["VAT registration", "Required from KES 5 million of taxable sales in 12 months. A higher limit of KES 8 million was voted in 2025, but we found no start date for it."],
        ["E-invoicing", "Businesses issue their invoices through eTIMS, also when they are not registered for VAT."],
        ["Corporate income tax", "30%"],
        ["NSSF", "6% from the employee and 6% from the employer, on salary up to KES 108,000 a month (since February 2026)"],
        ["Health and housing", "SHIF: 2.75% from the employee. Housing levy: 1.5% from the employee and 1.5% from the employer."],
      ],
    },
    faqs: FAQ("Kenya", "Nairobi", [
      { q: "What is the best ERP software for a company in Kenya?", a: "It depends on your size and your work. For most small and medium companies we recommend Zoho One, because its accounting app has a Kenya edition with eTIMS. For factories with detailed production we also look at Odoo." },
      { q: "Is Zoho Books approved for eTIMS?", a: "Yes. Zoho states that Zoho Books is approved by the Kenya Revenue Authority for eTIMS, for businesses registered for VAT and for those that are not." },
      { q: "Who must register for VAT in Kenya?", a: "Businesses with taxable sales of KES 5 million or more in 12 months (checked December 2026). The standard rate is 16%." },
      { q: "Can the system calculate Kenyan payroll?", a: "Zoho Payroll does not cover Kenya. We build the payroll in Zoho Creator with PAYE, NSSF, SHIF and the housing levy, and your accountant approves the rules before the first salary." },
    ]),
  },
  {
    slug: "ghana", country: "Ghana", kicker: "Ghana",
    title: "ERP Software in Ghana: Sales, Stock, Accounting and Payroll",
    metaTitle: "ERP Software in Ghana | Zoho Partner & CRM System",
    metaDescription: "ERP software and CRM for companies in Ghana: cedi accounts, the 2026 VAT rules with NHIL and GETFund, stock, HR and SSNIT payroll in one Zoho system.",
    cardTitle: "ERP and CRM Systems in Ghana",
    facts: FACTS("GHS"),
    intro: [
      "We set up ERP on Zoho One for companies in Accra, Kumasi, Tema and across Ghana: sales, stock, accounting and staff in one system, in cedis and dollars, with the VAT rules in force since January 2026.",
      "We manage your project in Ghana online and in English, during your working day. Visits can be arranged.",
    ],
    local: [
      { title: "The new VAT rules", text: "15% VAT, 2.5% NHIL and 2.5% GETFund are shown as three lines on the same amount, 20% in total. The old COVID levy is removed." },
      { title: "GRA E-VAT", text: "Tax invoices go through the certified system of the Ghana Revenue Authority. Zoho Books has no Ghana edition, so we agree the connection with a certified provider before the project starts." },
      { title: "Cedis and dollars", text: "Accounts in cedis, with dollars and euros for imports. Exchange differences are recorded for you." },
      { title: "Payroll built for Ghana", text: "Zoho Payroll has no Ghana edition. We build the salary sheet in Zoho Creator, with PAYE and SSNIT rules that your HR team can update." },
    ],
    zoho: "We recommend starting with Zoho CRM and Zoho Books, set up with the taxes of Ghana, then adding Zoho Inventory for warehouses and Zoho People for staff. All of them are part of Zoho One.",
    software: "We build distributor portals, mobile apps and connections to payment services and certified E-VAT providers. WhatsApp can be connected to your CRM, so each conversation stays with the customer's record.",
    zohoApps: ["books", "crm", "inventory", "people", "analytics"],
    sectorCards: [
      { t: "Import and wholesale", d: "Containers through Tema with their full cost, several warehouses and price lists for each customer." },
      { t: "Mining and construction services", d: "Contracts, equipment, site purchases and progress invoices on one project." },
      { t: "Agriculture and food", d: "Purchases from farmers, stock, processing and export orders, in cedis and dollars." },
      { t: "Shops and pharmacies", d: "Branches in different cities with one stock list, expiry dates and daily cash counts." },
    ],
    atAGlance: GLANCE("Importers, contractors, food companies and shops that want one system instead of several files.", "VAT, NHIL and GETFund in cedis, with E-VAT invoices agreed through a certified provider.", "Employee files, leave and attendance in Zoho People, with a salary sheet built for PAYE and SSNIT.", "Accra or Kumasi"),
    compliance: {
      asOf: "December 2026", sourceLabel: "PwC tax summary for Ghana", sourceUrl: "https://taxsummaries.pwc.com/ghana/corporate/other-taxes",
      note: `VAT registration and E-VAT were checked separately in December 2026 (VAT Act 1151). ${NOTE}`,
      rows: [
        ["VAT and levies", "15% VAT, 2.5% NHIL and 2.5% GETFund: 20% in total, since 1 January 2026"],
        ["VAT registration", "Goods: from GHS 750,000 of yearly turnover. Services: no minimum turnover."],
        ["E-invoicing", "Tax invoices are issued through the certified invoicing system of the Ghana Revenue Authority (E-VAT)."],
        ["Corporate income tax", "25%"],
        ["Social security", "13% from the employer and 5.5% from the employee, on the basic salary"],
      ],
    },
    faqs: FAQ("Ghana", "Accra", [
      { q: "What is the best ERP software for a company in Ghana?", a: "It depends on your size and your work. For most small and medium companies we recommend Zoho One. For factories with detailed production we also look at Odoo." },
      { q: "What is the VAT rate in Ghana in 2026?", a: "VAT is 15%, with 2.5% NHIL and 2.5% GETFund on the same amount, so 20% in total. The COVID levy ended on 1 January 2026 (checked December 2026)." },
      { q: "Can Zoho send GRA E-VAT invoices?", a: "Not by itself: Zoho Books has no Ghana edition. The invoices must go through a certified system, so we check the available providers and test the connection with you before you decide." },
      { q: "Can the system calculate Ghanaian payroll?", a: "Zoho Payroll does not cover Ghana. We build the payroll in Zoho Creator with PAYE and SSNIT, and your accountant approves the rules before the first salary." },
    ]),
  },
  {
    // Checked 2 Jan 2027: SARS (VAT thresholds since 1 April 2026, 15% rate, VAT
    // modernisation FAQ), Zoho Books South Africa edition (zoho.com/za/books).
    slug: "south-africa", country: "South Africa", kicker: "South Africa",
    title: "ERP Software in South Africa: Sales, Stock, Accounting and Payroll",
    metaTitle: "Zoho Partner for South Africa | CRM & ZAR Accounting",
    metaDescription: "ERP software and CRM for companies in South Africa: Zoho Books South Africa edition with 15% VAT and VAT201, rand accounts, stock, HR and payroll.",
    cardTitle: "ERP and CRM Systems in South Africa",
    facts: FACTS("ZAR"),
    intro: [
      "We set up ERP on Zoho One for companies in Johannesburg, Cape Town, Durban and across South Africa: sales, stock, accounting and staff in one system, with 15% VAT and the VAT201 report.",
      "We manage your project in South Africa online and in English, during your working day. Visits can be arranged.",
    ],
    local: [
      { title: "VAT and the VAT201", text: "The South Africa edition of Zoho Books has the local VAT rates. It prepares the VAT201 report from your invoices and expenses, and your accountant checks it before you file." },
      { title: "Rand and foreign currencies", text: "Accounts in rand, with dollars, euros and pounds for imports and exports. Exchange differences are recorded for you." },
      { title: "Several branches or companies", text: "Each branch sees its own sales and stock. Each company keeps its own accounts, with one report for the group." },
      { title: "Payroll built for South Africa", text: "Zoho Payroll has no South Africa edition. We build the salary sheet in Zoho Creator, with PAYE, UIF and SDL rules that your HR team can update." },
    ],
    zoho: "We recommend starting with the South Africa edition of Zoho Books and Zoho CRM, then adding Zoho Inventory for warehouses and Zoho People for staff. All of them are part of Zoho One.",
    software: "We build customer portals, mobile apps and connections to payment services and banks. WhatsApp can be connected to your CRM, so each conversation stays with the customer's record.",
    zohoApps: ["books", "crm", "inventory", "people", "analytics"],
    sectorCards: [
      { t: "Wholesale and distribution", d: "Several warehouses, price lists for each customer, credit limits and deliveries, with the margin of each order." },
      { t: "Manufacturing and workshops", d: "Raw materials, work orders and finished goods, so you know the real cost of each product." },
      { t: "Professional services", d: "Proposals, hours, projects and invoices together, with the profit of each client." },
      { t: "Shops and online stores", d: "Shops and the website sell from one stock list, and every sale reaches the accounts." },
    ],
    atAGlance: GLANCE("Wholesalers, workshops, service companies and shops that want one system instead of several files.", "15% VAT in rand, and the VAT201 report from the South Africa edition of Zoho Books.", "Employee files, leave and attendance in Zoho People, with a salary sheet built for PAYE, UIF and SDL.", "Johannesburg, Cape Town or Durban"),
    compliance: {
      asOf: "January 2027", sourceLabel: "VAT page of the South African Revenue Service (SARS)", sourceUrl: "https://www.sars.gov.za/types-of-tax/value-added-tax/",
      note: NOTE,
      rows: [
        ["VAT", "15%"],
        ["VAT registration", "Required above ZAR 2.3 million of taxable sales in 12 months, optional from ZAR 120,000 (since 1 April 2026)"],
        ["E-invoicing", "Not mandatory. SARS plans to introduce it in phases from 2030, after consultation."],
        ["Corporate income tax", "27%"],
        ["UIF", "1% from the employee and 1% from the employer, on pay up to ZAR 17,712 a month"],
        ["Skills levy (SDL)", "1% of pay from the employer, when yearly payroll is above ZAR 500,000"],
      ],
    },
    faqs: FAQ("South Africa", "Johannesburg", [
      { q: "What is the best ERP software for a company in South Africa?", a: "It depends on your size and your work. For most small and medium companies we recommend Zoho One, because its accounting app has a South Africa edition. For factories with detailed production we also look at Odoo." },
      { q: "Does Zoho Books prepare the VAT201 in South Africa?", a: "Yes. The South Africa edition of Zoho Books prepares the VAT201 report from your transactions. Your accountant checks it before you file it with SARS." },
      { q: "When must a company register for VAT in South Africa?", a: "When its taxable sales are above ZAR 2.3 million in 12 months. The limit was ZAR 1 million until 31 March 2026 (checked January 2027)." },
      { q: "Can the system calculate South African payroll?", a: "Zoho Payroll does not cover South Africa. We build the payroll in Zoho Creator with PAYE, UIF and SDL, and your accountant approves the rules before the first salary." },
    ]),
  },
].map((m) => ({ ...m, cardText: m.intro[0] }));

const f = (v) => v.toLocaleString("en-US");
const pay = (cur, basic, rows) => {
  const sum = (k) => rows.reduce((t, r) => t + (basic * r[k]) / 100, 0);
  return { sub: `Monthly salary: ${cur} ${f(basic)}`, badge: cur, cols: ["Contribution", "Employee pays", "Company pays"], rows: rows.map(([n, a, b]) => [n, a ? f((basic * a) / 100) : "0", b ? f((basic * b) / 100) : "0"]), total: ["Total", f(sum(1)), f(sum(2))], note: "Sample calculation before PAYE income tax. Your accountant confirms the rates." };
};
const base = { isNew: 1, english: 1, erp: "/solutions/erp-solutions-lebanon" };
const pages = {
  nigeria: {
    ...base, cities: ["Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan"],
    points: ["Zoho Books Nigeria edition, with NRS e-invoicing", "Naira and dollars in one system", "System, training and support in English"],
    mid: ["Introduced by company size", "7.5% VAT", "NGN and USD", "PAYE, pension and NHF"],
    inv: ["Eko Office Supplies", "Abuja Hotels Ltd", "NGN", 2, 7.5],
    dash: ["Eko Office Supplies", "NGN", "Lagos, Abuja and Port Harcourt branches, in naira.", ["Abuja Hotels Ltd", "Port Harcourt Marine", "Ibadan Stores", "Kano Textiles"], 300, "7.5% on sales"],
    example: { title: "Pension, calculated for each employee", text: ["In Nigeria the employer pays at least 10% and the employee 8%, on the monthly pay. The payroll must keep both amounts for each person.", "We build this sheet in Zoho Creator. It calculates the month, prepares the payslips and posts the total to your accounts."], links: [["HR software", "/solutions/human-resource-software"], ["Zoho Creator", "/zoho-products/creator"]], head: "Pension on one salary", ...pay("NGN", 400000, [["Pension", 8, 10]]) },
  },
  kenya: {
    ...base, cities: ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret"],
    points: ["Zoho Books Kenya edition, approved for eTIMS", "Shillings, dollars and euros in one system", "System, training and support in English"],
    mid: ["Invoices go to the KRA", "16% VAT, VAT3 return", "KES, USD and EUR", "PAYE, NSSF, SHIF and housing levy"],
    inv: ["Savanna Office Supplies", "Mombasa Hotels Ltd", "KES", 2, 16],
    dash: ["Savanna Office Supplies", "KES", "Nairobi, Mombasa and Kisumu branches, in Kenya shillings.", ["Mombasa Hotels Ltd", "Kisumu Traders", "Nakuru Farms", "Eldoret Stores"], 25, "16% on sales"],
    example: { title: "Payroll contributions, calculated for each employee", text: ["Kenyan payroll has three contributions before income tax: NSSF, SHIF and the housing levy. The rates changed in 2024 and again in February 2026.", "We build this sheet in Zoho Creator with rates that your HR team can change. It prepares the payslips and posts the total to your accounts."], links: [["HR software", "/solutions/human-resource-software"], ["Zoho Creator", "/zoho-products/creator"]], head: "Contributions on one salary", ...pay("KES", 60000, [["NSSF", 6, 6], ["SHIF", 2.75, 0], ["Housing levy", 1.5, 1.5]]) },
  },
  ghana: {
    ...base, cities: ["Accra", "Kumasi", "Tema", "Takoradi", "Tamale"],
    points: ["VAT, NHIL and GETFund under the 2026 rules", "Cedis and dollars in one system", "System, training and support in English"],
    mid: ["20% in total since January 2026", "Through a certified system", "GHS, USD and EUR", "PAYE and SSNIT"],
    inv: ["Volta Office Supplies", "Kumasi Hotels Ltd", "GHS", 2, [["VAT", 15], ["NHIL", 2.5], ["GETFund", 2.5]]],
    dash: ["Volta Office Supplies", "GHS", "Accra, Kumasi and Tema branches, in cedis.", ["Kumasi Hotels Ltd", "Tema Shipping", "Takoradi Stores", "Tamale Foods"], 3, "20% on sales"],
    example: { title: "SSNIT, calculated for each employee", text: ["In Ghana the employer pays 13% and the employee 5.5% of the basic salary. Allowances are not part of this calculation, so payroll must keep them separate.", "We build this sheet in Zoho Creator. It calculates the month, prepares the payslips and posts the total to your accounts."], links: [["HR software", "/solutions/human-resource-software"], ["Zoho Creator", "/zoho-products/creator"]], head: "Social security on one salary", ...pay("GHS", 5000, [["Social security", 5.5, 13]]) },
  },
  "south-africa": {
    ...base, cities: ["Johannesburg", "Cape Town", "Durban", "Pretoria", "Gqeberha"],
    points: ["Zoho Books South Africa edition, with the VAT201", "Rand, dollars and euros in one system", "System, training and support in English"],
    mid: ["15% VAT, VAT201 report", "ZAR, USD, EUR and GBP", "One group report", "PAYE, UIF and SDL"],
    inv: ["Cape Office Supplies", "Durban Hotels Group", "ZAR", 2, 15],
    dash: ["Cape Office Supplies", "ZAR", "Cape Town, Johannesburg and Durban branches, in rand.", ["Durban Hotels Group", "Pretoria Clinics", "Gauteng Stores", "Karoo Farms"], 4, "15% on sales"],
    example: { title: "UIF and SDL, calculated for each employee", text: ["In South Africa the employee and the employer each pay 1% for UIF, up to a monthly limit. The employer also pays the 1% skills levy when yearly payroll is above ZAR 500,000.", "We build this sheet in Zoho Creator. It calculates the month, prepares the payslips and posts the total to your accounts."], links: [["HR software", "/solutions/human-resource-software"], ["Zoho Creator", "/zoho-products/creator"]], head: "Contributions on one salary", ...pay("ZAR", 15000, [["UIF", 1, 1], ["SDL", 0, 1]]) },
  },
};
module.exports = { markets, pages };
