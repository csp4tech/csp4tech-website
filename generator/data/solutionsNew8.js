// ERP pages for Qatar, Bahrain, Kuwait and Iraq, and facility and maintenance
// management (December 2026). Same shape as solutionsNew6.js.
// Checked on 27 December 2026:
// - Qatar: no VAT; e-invoicing law approved by the Cabinet in May 2026, no
//   start date (PwC GCC indirect tax roundup Q3 2026); WPS transfer within
//   seven days of the first of the month since 8 September 2026 (EY 2026-2050);
//   gratuity of three weeks' basic pay a year (Pinsent Masons); 10% income tax,
//   return with audited accounts within four months (Deloitte Highlights 2026).
// - Bahrain: 10% VAT, monthly above BHD 3 million, else quarterly (Deloitte
//   Highlights 2026); 10% corporate income tax is still a draft law; enhanced
//   WPS through LMRA since 2026 (EY 2026-0217).
// - Kuwait: no VAT and no e-invoicing announced (PwC Q3 2026); Central Bank
//   Wage Payment System launched 28 September 2026 (Chambers).
// - Iraq: 15% corporate tax, unified accounting system, 12% + 5% social
//   security (PwC Doing Business in Iraq 2025, Deloitte on Law 18 of 2023).
// - Zoho Payroll has editions for all six GCC countries, none for Iraq.
// Rules: no office in any of these countries; no prices; Odoo and Microsoft are
// experience, not partnerships.
const steps = (setup) => [
  { t: "Requirements", d: "We go through each department and write down how the work really flows." },
  { t: "Platform choice", d: "Zoho, Odoo or Business Central, with the reasons in writing." },
  { t: "Setup", d: setup },
  { t: "Migration", d: "Customers, items, balances and open documents loaded and checked." },
  { t: "Training and go-live", d: "Training by video in Arabic or English, then go-live with us beside you." },
];
const BIG = "Very large groups that need SAP S/4HANA or Oracle Fusion should work with a partner certified for those products.";
const TIME = { q: "How long does an ERP project take?", a: "A focused setup for a small company takes a few weeks. Several departments with stock, payroll and migration usually take two to four months. We agree the plan after you sign off the requirements." };

module.exports = [
  {
    slug: "erp-software-qatar",
    kicker: "ERP in Qatar",
    title: "ERP Software in Qatar: Projects, Stock, Accounting and HR in One System",
    metaTitle: "ERP Software in Qatar | Doha, Projects, Stock & WPS Payroll",
    metaDescription: "ERP software in Qatar for contracting, trading, retail and services: projects, stock, accounts in riyals and WPS payroll, in Arabic and English. Free demo.",
    intro: [
      "ERP software in Qatar connects project budgets, purchasing, stock and accounting. For contracting or trading businesses in Doha, the system should show actual costs while the team can still act on them. Test purchase approvals, deliveries and project billing before selecting a platform.",
      "CSP4TECH is a Zoho Authorized Partner that has implemented business systems since 2018. We offer our services in Qatar remotely, in Arabic and English, from our offices in Beirut and Riyadh. We also have implementation experience with Odoo and Microsoft Dynamics 365 Business Central (we are not an official partner of either), so we can recommend the platform that fits and explain why.",
    ],
    problems: [
      "The real cost of a project is known only after the final invoice.",
      "Progress billing, variations and retention are followed in separate Excel files.",
      "Purchase requests are approved on WhatsApp, and nobody can find them later.",
      "The salary file for the bank is prepared by hand every month.",
    ],
    included: [
      { title: "Projects and progress billing", text: "Budget, purchases, timesheets and invoices on one project record, with milestones, variations and retention followed to the last payment." },
      { title: "Accounting in riyals", text: "Books in QAR with other currencies for imports and contracts, and accounts kept ready for your auditor and the annual tax return." },
      { title: "Purchasing and stock", text: "Requests, approvals, purchase orders, warehouses, site stores, barcodes and landed cost, connected to the accounts." },
      { title: "HR and WPS payroll", text: "Zoho Payroll's Qatar edition for the wage file and end-of-service benefits, with leave, attendance and QID renewal reminders in Zoho People." },
      { title: "Sales and customers", text: "Tenders, quotes and follow-ups in the CRM, so a won deal becomes a project or an order without typing it again." },
      { title: "Arabic and English", text: "Documents, screens and training in both languages." },
    ],
    zohoApps: ["one", "books", "inventory", "crm", "projects", "people", "payroll", "analytics"],
    faqs: [
      { q: "Which ERP software is best for a company in Qatar?", a: "It depends on how you work. Zoho One suits small and mid-sized trading, contracting and service companies that want one cloud system. Odoo suits manufacturing with many production steps or very custom processes. Business Central suits companies already standardised on Microsoft. We compare them with your requirements before you pay for anything." },
      { q: "Does Qatar have VAT or e-invoicing?", a: "Not at the time of writing (December 2026). Qatar has not introduced VAT. The Cabinet approved a draft e-invoicing law in May 2026, but no start date has been announced. We keep customer and item data complete now, so the change is smaller when it comes." },
      { q: "Can the ERP prepare the WPS salary file for Qatar?", a: "Yes. Zoho Payroll's Qatar edition creates wage files for the Wage Protection System. Since 8 September 2026, wages are due on the first day of the month and must be transferred within seven days, so payroll has to be ready on time." },
      { q: "Do you have an office in Doha?", a: "No. We offer our services in Doha and across Qatar remotely, from our offices in Beirut and Riyadh. Travel to Qatar is by arrangement." },
    ],
    answerQ: "What should ERP software in Qatar include?",
    answer: "Projects, purchasing, stock, accounting in riyals and HR in one system, with progress billing and retention, the WPS wage file, end-of-service benefits, and full Arabic and English. CSP4TECH sets this up for companies in Doha and across Qatar, mainly on Zoho, and also works with Odoo and Microsoft Dynamics 365 Business Central.",
    bestFor: "Contracting, trading, distribution, retail, manufacturing, healthcare, education and service companies in Qatar with about 10 to 300 staff.",
    measures: [
      { t: "Project margin", d: "Budget against real cost while the project is still running." },
      { t: "Retention and unbilled work", d: "What clients still owe you on each contract." },
      { t: "Stock value", d: "What you hold in each warehouse and site store." },
      { t: "Cash position", d: "Receivables, payables and bank balances in riyals." },
    ],
    steps: steps("Projects, warehouses, permissions, approvals and documents."),
    marketsKicker: "By type of business",
    marketsHeading: "ERP for the way companies in Qatar work",
    marketsLead: "The modules are the same. What we set up first changes with the business.",
    markets: [
      { t: "Contracting and engineering", d: "Tenders, job costing, subcontractors, progress billing and retention. See <a href=\"/solutions/contracting-management-erp\">construction ERP</a>." },
      { t: "Distribution, trading and retail", d: "Several warehouses and shops, imports with landed cost, price lists and POS. See <a href=\"/solutions/distribution-erp-software\">distribution ERP</a> and <a href=\"/solutions/retail-erp-solution\">retail ERP</a>." },
      { t: "Manufacturing, healthcare and education", d: "Production cost, clinic operations and school fees each need their own setup. See <a href=\"/solutions/manufacturing-erp-software\">manufacturing</a>, <a href=\"/solutions/healthcare-erp-solution\">healthcare</a> and <a href=\"/solutions/education-erp-software\">education</a>." },
    ],
    notFit: [
      BIG,
      "Zoho has no data centre in Qatar. If your contracts require data to stay in the country, tell us first, because it changes which platform you can use.",
    ],
    integrations: ["pos-zoho-integration", "whatsapp-zoho-integration", "zoho-api-integration"],
    extraFaqs: [
      TIME,
      { q: "How much does ERP software cost in Qatar?", a: "The licence depends on the platform and the number of users. The setup depends on the departments, the data to move and the connections to other systems. We give you a written scope and quote after a free consultation." },
      { q: "Can we start with accounting and add the rest later?", a: "Yes. Many companies start with accounting and stock, then add projects, HR and CRM on the same system. See also our <a href=\"/markets/qatar\">Qatar page</a>." },
    ],
  },
  {
    slug: "erp-software-bahrain",
    kicker: "ERP in Bahrain",
    title: "ERP Software in Bahrain: Sales, Stock, VAT Accounting and HR in One System",
    metaTitle: "ERP Software in Bahrain | 10% VAT, Stock & Payroll, Manama",
    metaDescription: "ERP software in Bahrain for sales, stock, accounting and HR, with 10% VAT, dinars to three decimals and WPS payroll, in Arabic and English. Free demo.",
    intro: [
      "ERP software in Bahrain helps companies connect sales, purchasing, inventory, accounting and employee workflows instead of entering the same information in separate programs. Test BHD transactions, stock movements and local reporting with your accountant. Choose the platform and implementation scope that fit the size of your team.",
      "CSP4TECH sets up one system that a small team can run by itself. We are a Zoho Authorized Partner, implementing business systems since 2018, and we offer our services in Manama and across Bahrain remotely, in Arabic and English. We also have implementation experience with Odoo and Microsoft Dynamics 365 Business Central (we are not an official partner of either).",
    ],
    problems: [
      "Sales, stock and accounts are in different programs, and the same invoice is typed twice.",
      "The VAT return is rebuilt from several files each period.",
      "Prices in dinars are rounded differently on the quote, the invoice and the report.",
      "Only one employee knows how everything works.",
    ],
    included: [
      { title: "Accounting with 10% VAT", text: "Zoho Books' Bahrain edition with standard, zero-rated and exempt codes, and the figures for your VAT return taken from the same invoices and bills." },
      { title: "Dinars to three decimals", text: "Prices, discounts and VAT in BHD to three decimal places, tested on your own documents before go-live." },
      { title: "Sales, purchasing and stock", text: "Quotes, orders, purchase approvals, warehouses, barcodes and landed cost, connected to the accounts." },
      { title: "HR and payroll", text: "Zoho Payroll's Bahrain edition for the wage file, SIO contributions and end-of-service amounts, with leave and attendance in Zoho People." },
      { title: "Group reporting", text: "A separate set of books for each company, and one report for the owner or the parent company abroad." },
      { title: "Easy to run", text: "A setup without unnecessary customisation, written down and handed over, so your own administrator can manage it." },
    ],
    zohoApps: ["one", "books", "inventory", "crm", "people", "payroll", "analytics"],
    faqs: [
      { q: "Which ERP software is right for a company in Bahrain?", a: "For most small and mid-sized companies, a cloud system such as Zoho One is enough, and one person can manage it. Odoo suits manufacturing with many production steps or very custom processes, and Business Central suits companies already on Microsoft. Check VAT, three-decimal pricing and payroll first." },
      { q: "Is the ERP ready for VAT in Bahrain?", a: "Yes. The standard rate is 10%. Companies with taxable turnover above BHD 3 million a year file monthly, and most others file quarterly. The return figures come from your invoices and bills, and your accountant reviews them before filing." },
      { q: "Does Bahrain have corporate income tax?", a: "Not for most local companies at the time of writing (December 2026). A draft law with a 10% rate is going through parliament, with 2027 as the target year. Clean accounts make the change easier if it passes. Confirm the position with your tax adviser." },
      { q: "Do you have an office in Bahrain?", a: "No. We offer our services in Bahrain remotely, from our offices in Beirut and Riyadh. Travel to Bahrain is by arrangement." },
    ],
    answerQ: "What should an ERP system in Bahrain include?",
    answer: "Sales, purchasing, stock, accounting and HR in one system, with 10% VAT, prices in dinars to three decimals, the WPS wage file, SIO contributions, and Arabic and English. CSP4TECH sets this up for companies in Manama and across Bahrain, mainly on Zoho, and also works with Odoo and Microsoft Dynamics 365 Business Central.",
    bestFor: "Trading, retail, distribution, contracting and service companies in Bahrain with about 5 to 200 staff.",
    measures: [
      { t: "Sales and margin", d: "By product, branch and salesperson, in dinars." },
      { t: "VAT due", d: "Output and input VAT for the period, before you file." },
      { t: "Stock value", d: "What you hold and what it cost to bring in." },
      { t: "Late payments", d: "Which customers owe you, how much and since when." },
    ],
    steps: steps("Companies, VAT, permissions, approvals and documents."),
    marketsKicker: "Local rules",
    marketsHeading: "Bahrain's rules, built into the system",
    marketsLead: "Checked in December 2026. Confirm the details for your company with your adviser.",
    markets: [
      { t: "VAT", d: "10% standard rate, with returns to the National Bureau for Revenue every month or quarter. An e-invoicing pilot has started, with no compulsory date yet." },
      { t: "Wage Protection System", d: "Salaries go through approved banks, with wage files submitted through the LMRA system. The enhanced system became compulsory in 2026." },
      { t: "Social insurance", d: "SIO contributions for Bahraini staff, and monthly end-of-service contributions for expatriates." },
    ],
    notFit: [
      BIG,
      "Zoho has no data centre in Bahrain. If your regulator requires data to stay in the country, tell us before we start.",
      "We set up the system. Your accountant or tax adviser decides the tax position.",
    ],
    integrations: ["pos-zoho-integration", "payment-gateway-zoho-integration", "whatsapp-zoho-integration"],
    extraFaqs: [
      TIME,
      { q: "Do you also work with companies that have branches in Saudi Arabia?", a: "Yes. Each company keeps its own books and tax rules, and the group report brings them together. Our Saudi office is in Riyadh. See <a href=\"/solutions/erp-software-saudi-arabia\">ERP software in Saudi Arabia</a> and our <a href=\"/markets/bahrain\">Bahrain page</a>." },
    ],
  },
  {
    slug: "erp-software-kuwait",
    kicker: "ERP in Kuwait",
    title: "ERP Software in Kuwait: Branches, Warehouses and Accounts in One System",
    metaTitle: "ERP Software in Kuwait | Branches, Stock & KWD Accounting",
    metaDescription: "ERP software in Kuwait for trading, retail and distribution: branches, stock, accounts in dinars and payroll in one system, in Arabic and English. Free demo.",
    intro: [
      "ERP software in Kuwait helps trading and retail companies connect branch sales, warehouse stock, purchasing and accounting. A reliable system should show item availability and branch performance without waiting for month-end spreadsheets. Test returns, transfers and KWD transactions with your own records.",
      "We connect the branches, the warehouse and the accounts in one system. CSP4TECH is a Zoho Authorized Partner, implementing business systems since 2018, and we work with companies in Kuwait remotely, in Arabic and English. We also have implementation experience with Odoo and Microsoft Dynamics 365 Business Central (we are not an official partner of either).",
    ],
    problems: [
      "Each branch sends its sales in a separate Excel file.",
      "Transfers between the warehouse and the shops are not recorded, so stock counts never match.",
      "Imports are priced without freight and customs, so the margin on paper is wrong.",
      "Rounding to three decimals gives small differences that accounts correct by hand.",
    ],
    included: [
      { title: "Branches and warehouses", text: "Stock by location, transfers with approval, barcode counts and reorder levels for each branch." },
      { title: "Accounting in dinars", text: "Books in KWD to three decimal places, with other currencies for suppliers, and profit by branch." },
      { title: "Imports and landed cost", text: "Freight, customs and other charges added to each shipment, so the item cost is the real one." },
      { title: "Shops and online sales", text: "POS and online store sales go into the same stock and the same accounts." },
      { title: "HR and payroll", text: "Zoho Payroll's Kuwait edition for the wage file, PIFSS for Kuwaiti staff and end-of-service indemnity, with leave and attendance in Zoho People." },
      { title: "Arabic and English", text: "Documents, screens and training in both languages, for the shop and the head office." },
    ],
    zohoApps: ["one", "inventory", "books", "pos", "crm", "people", "payroll", "analytics"],
    faqs: [
      { q: "Which ERP software is right for a company in Kuwait?", a: "For trading, retail and distribution companies with a few branches, Zoho One is usually enough, because stock, accounts, CRM and HR are already connected. Odoo suits manufacturing or very custom processes, and Business Central suits companies already on Microsoft. We compare them with your requirements first." },
      { q: "Does Kuwait have VAT?", a: "No. Kuwait had not introduced VAT or announced compulsory e-invoicing at the time of writing (December 2026). Tax codes can be added later without starting again." },
      { q: "Can the ERP prepare the salary file for the bank?", a: "Yes. Zoho Payroll's Kuwait edition creates wage files. In September 2026 the Central Bank of Kuwait launched a Wage Payment System that follows salary transfers, so what you pay should match what is registered. We check the format your bank accepts before the first payroll." },
      { q: "Do you have an office in Kuwait?", a: "No. We work with companies in Kuwait remotely, from our offices in Beirut and Riyadh. Travel to Kuwait is by arrangement." },
    ],
    answerQ: "What should ERP software in Kuwait include?",
    answer: "Stock across branches and warehouses, purchasing with landed cost, POS, accounting in dinars to three decimals, HR and payroll, in Arabic and English. CSP4TECH sets this up for companies in Kuwait, mainly on Zoho, and also works with Odoo and Microsoft Dynamics 365 Business Central.",
    bestFor: "Trading, retail, distribution, food and service companies in Kuwait with one or many branches and about 10 to 300 staff.",
    measures: [
      { t: "Profit by branch", d: "Sales, cost and expenses for each location." },
      { t: "Stock cover", d: "How many weeks the stock of each item will last." },
      { t: "Slow items", d: "What has not sold, and how much money it holds." },
      { t: "Receivables", d: "What wholesale customers owe you, by age." },
    ],
    steps: steps("Branches, warehouses, price lists, permissions and approvals."),
    marketsKicker: "By type of business",
    marketsHeading: "ERP for the way companies in Kuwait work",
    marketsLead: "The modules are the same. What we set up first changes with the business.",
    markets: [
      { t: "Retail and showrooms", d: "POS, transfers, promotions and stock by branch. See <a href=\"/solutions/retail-erp-solution\">retail ERP</a>." },
      { t: "Trading and distribution", d: "Imports, price lists, van sales and collections. See <a href=\"/solutions/distribution-erp-software\">distribution ERP</a>." },
      { t: "Contracting and services", d: "Projects, job cost, timesheets and progress invoices. See <a href=\"/solutions/contracting-management-erp\">construction ERP</a>." },
    ],
    notFit: [
      BIG,
      "Zoho has no data centre in Kuwait. If your policy requires data to stay in the country, tell us before we start.",
    ],
    integrations: ["pos-zoho-integration", "shopify-zoho-integration", "whatsapp-zoho-integration"],
    extraFaqs: [
      TIME,
      { q: "Can we keep our current POS?", a: "Often, yes. We check whether it can share sales and stock with the ERP before we promise anything. See <a href=\"/integrations/pos-zoho-integration\">POS integration</a> and our <a href=\"/markets/kuwait\">Kuwait page</a>." },
    ],
  },
  {
    slug: "erp-software-iraq",
    kicker: "ERP in Iraq",
    title: "ERP Software in Iraq: Stock, Sales and Accounts in Dinars and Dollars",
    metaTitle: "ERP Software in Iraq | Baghdad & Erbil, IQD & USD Accounts",
    metaDescription: "ERP system for companies in Iraq: stock, sales, accounts in dinars and dollars, branches and HR in one system, in Arabic and English. Book a free demo.",
    intro: [
      "ERP software in Iraq connects sales, stock, procurement and financial reporting across currencies and branches. For companies that buy in USD and sell in IQD, test the exchange-rate workflow and stock costs against real transactions. Agree local accounting requirements and branch access before migration.",
      "We set up an ERP that keeps both currencies on every transaction and connects the branches to one set of accounts. CSP4TECH is a Zoho Authorized Partner, implementing business systems since 2018. We work with companies in Baghdad, Erbil, Basra and other cities remotely, in Arabic and English. We also have implementation experience with Odoo and Microsoft Dynamics 365 Business Central (we are not an official partner of either).",
    ],
    problems: [
      "Each employee uses a different dollar rate, so the same customer has two balances.",
      "Cash collected in the branches reaches the accounts days later.",
      "The cost of an import does not include freight, customs and the transfer fee.",
      "The head office cannot see the stock in the other cities.",
    ],
    included: [
      { title: "Dinars and dollars", text: "The real rate saved on each invoice, bill and payment, with exchange gains and losses posted automatically." },
      { title: "Imports and customs papers", text: "Freight, customs and transfer fees added to the item cost, with the customs documents attached to the purchase." },
      { title: "Branches and warehouses", text: "Stock and transfers between cities, with permissions for each branch and one view for the head office." },
      { title: "Field sales and collections", text: "Orders, deliveries and cash receipts recorded on a phone, so the office sees them the same day." },
      { title: "HR and salaries", text: "Employee files, attendance and leave in Zoho People on a Friday and Saturday weekend. Zoho Payroll has no Iraq edition, so we build the salary sheet, tax and social security in Zoho Creator." },
      { title: "Arabic and English", text: "Arabic screens and documents from right to left, with English for foreign suppliers and partners." },
    ],
    zohoApps: ["one", "books", "inventory", "crm", "people", "creator", "analytics"],
    faqs: [
      { q: "Can the ERP work in dinars and dollars together?", a: "Yes. The accounts are kept in one main currency, and each invoice, bill and payment keeps its own currency and rate. Our guide explains how: <a href=\"/blog/iraq-dinar-dollar-accounting-zoho-books\">dinar and dollar accounting</a>." },
      { q: "Can it follow Iraq's unified accounting system?", a: "The chart of accounts can be arranged to follow it, so your accountant can prepare the statutory reports. We agree the account list with your accountant before we load any balance." },
      { q: "Does it work when the internet is weak?", a: "It is a cloud system, so it needs a connection. A mobile connection is usually enough for daily work. For field teams we build forms that can be filled in offline and sent later. We test this in your branches before go-live." },
      { q: "Do you have an office in Iraq?", a: "No. We work with companies in Iraq remotely, from our offices in Beirut and Riyadh, inside your working day. Travel to Iraq is by arrangement." },
    ],
    answerQ: "What should an ERP system in Iraq include?",
    answer: "Stock, purchasing, sales, accounting and HR in one system, with dinars and dollars on each transaction, import costs, branches in several cities, and Arabic screens. CSP4TECH sets this up for companies in Baghdad, Erbil and across Iraq, mainly on Zoho, and also works with Odoo and Microsoft Dynamics 365 Business Central.",
    bestFor: "Importers, distributors, retailers, contractors and service companies in Iraq with one or more branches and about 10 to 300 staff.",
    measures: [
      { t: "Profit by shipment", d: "Sale price against the full cost of bringing the goods in." },
      { t: "Cash by branch", d: "Cash collected and deposited, in dinars and dollars." },
      { t: "Exchange difference", d: "What you gained or lost because the rate moved." },
      { t: "Stock by city", d: "What each warehouse holds and what is on the way." },
    ],
    steps: steps("Currencies, branches, permissions, approvals and Arabic documents."),
    marketsKicker: "Local rules",
    marketsHeading: "What the system has to follow in Iraq",
    marketsLead: "Checked in December 2026. The Kurdistan Region has its own rules for some of these. Confirm the details with your adviser.",
    markets: [
      { t: "Company tax", d: "15% on profit for most companies, and 35% for work linked to oil and gas production. Iraq has no VAT." },
      { t: "Social security", d: "In most private companies the employer pays 12% and the employee pays 5%, with other rates in oil and gas and an extra share for foreign staff." },
      { t: "Dollar transfers", d: "Banks ask importers for customs documents, so the papers are kept with each purchase." },
    ],
    notFit: [
      BIG,
      "A site with no internet at all needs a system installed on a local server. Zoho is not that system, and we will tell you so.",
      "We set up the system. Your accountant prepares and files the tax return.",
    ],
    integrations: ["whatsapp-zoho-integration", "pos-zoho-integration", "zoho-api-integration"],
    extraFaqs: [
      TIME,
      { q: "Is there a finance or HR system only, without a full ERP?", a: "Yes. You can start with accounting, stock or HR alone and add the rest later on the same system. See our <a href=\"/markets/iraq\">Iraq page</a>." },
    ],
  },
  {
    slug: "facility-maintenance-management-software",
    kicker: "Facility and maintenance",
    title: "Facility and Maintenance Management Software for the UAE and the Gulf",
    metaTitle: "Facility & Maintenance Management Software | UAE & Gulf",
    metaDescription: "Facility and maintenance management software on Zoho: assets, preventive maintenance, work orders and technicians, for the UAE and the Gulf. Free demo.",
    intro: [
      "Most maintenance teams spend the day answering calls. A chiller stops, a lift is stuck, a tenant complains, and the planned service waits again. The list of equipment is in one file, the contracts in another, and the history is in the technician's memory.",
      "We set up facility and maintenance management software on Zoho, so each asset has a record, planned visits are created on time, and each job shows who did what and when. It suits a company that looks after its own buildings or equipment, and a facility management company that works for clients. CSP4TECH is a Zoho Authorized Partner, active in the UAE and the Gulf.",
    ],
    problems: [
      "Planned maintenance is skipped when the week is busy, and small faults become big ones.",
      "Requests arrive by phone and WhatsApp, and some are forgotten.",
      "Nobody knows how much a machine or a building costs to maintain in a year.",
      "Clients ask for proof of response times, and the report takes days.",
    ],
    included: [
      { title: "Asset register", text: "Each building, room, machine or AC unit with its location, warranty, documents, service history and a QR code if you want one." },
      { title: "Preventive maintenance", text: "Maintenance plans by week, month or season. The work orders and visits are created on time, without anyone remembering." },
      { title: "Requests and work orders", text: "Staff, tenants or clients report a problem by form, email or WhatsApp. It becomes a work order with an owner and a deadline." },
      { title: "Technicians on their phones", text: "Technicians see their jobs, add photos, record the parts they used and collect a signature." },
      { title: "Contracts and response times", text: "Contract visits, renewal dates and agreed response times, with a report for each client or building." },
      { title: "Spare parts and cost", text: "Parts, labour and contractors recorded on the job, so you see the cost of each asset. Invoices go to Zoho Books." },
    ],
    zohoApps: ["fsm", "creator", "desk", "inventory", "books", "analytics"],
    faqs: [
      { q: "What is the difference between facility management and maintenance management software?", a: "Maintenance software follows equipment: plans, work orders, parts and cost. Facility management software also covers buildings, cleaning, contracts, clients and tenant requests. We set up the parts you need on the same system." },
      { q: "Is this a CMMS or a CAFM system?", a: "It does the daily work of a CMMS: assets, planned maintenance, work orders, technicians and parts. It is not a CAFM package with floor plans and space planning. If you need those, we will say so." },
      { q: "Which Zoho apps do you use?", a: "Zoho FSM for work orders, planned maintenance and technicians, or Zoho Creator when your process needs its own screens. Zoho Desk receives the requests, and Zoho Books handles the invoices. We choose after seeing how you work." },
      { q: "Do you work with companies in the UAE?", a: "Yes. We are active in the UAE and work with companies in Dubai, Abu Dhabi and the other emirates from our offices in Beirut and Riyadh. We do not have an office in the UAE." },
    ],
    answerQ: "What should facility and maintenance management software do?",
    answer: "Keep a record of each asset, create preventive maintenance jobs on time, turn requests into work orders, show technicians their jobs on the phone, and report cost and response time for each building or client. CSP4TECH sets this up on Zoho FSM and Zoho Creator, in Arabic and English.",
    bestFor: "Facility management companies, property owners, hotels, schools, clinics, factories and retail chains with their own maintenance team or contractors.",
    measures: [
      { t: "Planned against urgent", d: "How much of the work was planned, and how much was a breakdown." },
      { t: "Response time", d: "From the request to the technician, by building or client." },
      { t: "Cost per asset", d: "Parts, labour and contractors for each machine in a year." },
      { t: "Late visits", d: "Planned maintenance that has passed its date." },
    ],
    steps: [
      { t: "List the assets", d: "Buildings, equipment, contracts and service dates collected in one clean list." },
      { t: "Agree the plans", d: "How often each asset is serviced, and the checklist for each visit." },
      { t: "Setup", d: "Work orders, response times, permissions and the technician app." },
      { t: "Pilot", d: "One building or one team first, then the changes they ask for." },
      { t: "Training and go-live", d: "Short sessions for technicians and the office, in Arabic or English." },
    ],
    marketsKicker: "Who uses it",
    marketsHeading: "Set up for your side of the contract",
    marketsLead: "Owners, service companies and factories need different screens.",
    markets: [
      { t: "Facility management companies", d: "Client contracts, sites, response times and monthly reports. See <a href=\"/industries/real-estate/facility-management\">a sample dashboard</a>." },
      { t: "Maintenance and repair companies", d: "AC, lifts, pools and equipment, with jobs, parts and invoices. See <a href=\"/industries/field-services/maintenance-repair-companies\">a sample dashboard</a>." },
      { t: "Factories, hotels and owners", d: "Your own machines and buildings, with breakdowns and planned service in one list. See <a href=\"/solutions/manufacturing-erp-software\">manufacturing ERP</a>." },
    ],
    notFit: [
      "It does not control building systems. Readings from a BMS or sensors can be brought in only if that system shares its data.",
      "If you have a few machines and one technician, a shared calendar may be enough for now.",
    ],
    integrations: ["whatsapp-zoho-integration", "zoho-api-integration"],
    extraFaqs: [
      { q: "Can it plan maintenance by running hours or meter reading?", a: "Yes, when we build it on Zoho Creator and the readings are entered or sent by the machine's system. Plans by date are simpler, and we usually start with them." },
      { q: "Can it follow assets such as laptops, tools and vehicles?", a: "Yes. The same register can hold company assets, who has them and when they are due back. For vehicles, see <a href=\"/solutions/fleet-management-software\">fleet management software</a>." },
    ],
  },
];
