// Lebanon ERP pages (Dec 2026): one page per search people (and AI assistants)
// run when looking for an ERP or Zoho partner in Lebanon. Same shape as
// solutionsNew1-4. Site rules: no CSP4TECH prices, Zoho Authorized Partner
// (not Premium), Odoo/Microsoft are experience only, training in Arabic or
// English, no fixed post-go-live support period.
const LB_SETUP = [
  { t: "Dollar and lira together", d: "USD as the base currency with LBP invoices and receipts at the rate you set, so the books stay in dollars and nothing is converted by hand." },
  { t: "Lebanese VAT", d: "11% VAT codes, exempt items and VAT reports your accountant can use for the quarterly return." },
  { t: "Ministry chart of accounts", d: "The Lebanese chart of accounts numbering your auditor expects, set up inside the accounting app." },
  { t: "Arabic and English", d: "Arabic screens and right-to-left layouts where your team wants them, and bilingual invoices." },
];

module.exports = [
  // ------------------------------------------------------------ ERP solutions
  {
    slug: "erp-solutions-lebanon",
    kicker: "ERP in Lebanon, MENA and Africa",
    title: "ERP Software in Lebanon and MENA: Implementation and Consulting",
    metaTitle: "ERP Software in Lebanon & MENA | Consulting & Setup",
    metaDescription: "ERP software for companies in Lebanon, the Middle East and Africa: sales, stock, accounting and HR in one system, set up for your currency and tax rules.",
    intro: [
      "An ERP (enterprise resource planning) system puts sales, purchasing, stock, accounting, HR and reporting in one connected system, so each number is entered once and everyone works from the same figures. CSP4TECH sets it up for companies in Lebanon, across the Middle East and North Africa, and in the rest of Africa, with the currency, tax rules and language of each country.",
      "CSP4TECH is a Zoho Authorized Partner that has implemented ERP since 2018, starting in Lebanon and now serving the MENA region and Africa. Most of our ERP projects run on Zoho One. We also have hands-on implementation experience with Odoo and Microsoft Dynamics 365 Business Central (we are not an official partner of either), so we can tell you honestly which one fits your business.",
    ],
    problems: [
      "Sales, stock and accounting live in different files, and month-end means reconciling them by hand.",
      "Prices, costs and payments move between dollars and the local currency, and the old system cannot keep both straight.",
      "Stock on the shelf never matches stock in the system.",
      "Each branch or country keeps its own files, so nobody sees the whole company in one place.",
      "Management reports take days to prepare and are already out of date when they arrive.",
    ],
    included: [
      { title: "A system chosen for your business", text: "We compare Zoho One, Odoo and Business Central against how you actually sell, buy, stock and report, and say which one fits and why, before you pay for anything." },
      { title: "Sales, purchasing and stock", text: "Quotes, orders, invoices, purchase orders, warehouses, landed cost for imports and barcodes, connected so stock and accounting move together." },
      { title: "Accounting for your country", text: "Your local currency next to the dollar, the tax rules of your country, your chart of accounts and bank reconciliation, ready for your accountant and auditor." },
      { title: "HR and payroll", text: "Employees, attendance and leave in Zoho People. Payroll follows the rules of your country. Where Zoho Payroll is not available, as in Lebanon, we build it on Zoho Creator with rules your HR team can update." },
      { title: "Reports and dashboards", text: "Sales, margin, stock value, receivables and cash in one dashboard for management, updated as work happens." },
      { title: "Migration and training", text: "Your customers, items, balances and history moved in, then role-based training in Arabic or English on your own data." },
    ],
    zohoApps: ["one", "crm", "books", "inventory", "people", "creator", "analytics"],
    faqs: [
      { q: "What is the best ERP for a company in Lebanon?", a: "There is no single best. For most Lebanese SMEs that want sales, accounting, stock and HR in one cloud subscription, Zoho One is a strong fit. Odoo suits companies that want deep manufacturing or very custom flows. Business Central suits companies already standardised on Microsoft. We compare them against your processes before recommending one." },
      { q: "Can an ERP handle both dollars and Lebanese lira?", a: "Yes, if it is set up for it. We use USD as the base currency and record LBP invoices, receipts and payments at the rate you set, so reports stay in dollars." },
      { q: "How long does an ERP implementation take?", a: "Most of our projects take 6 to 12 weeks, depending on the number of departments and the data to move. The plan is agreed after requirements are signed off." },
      { q: "Which countries do you offer ERP in?", a: "Lebanon, the Gulf, Iraq, Jordan, Egypt and North Africa. We also offer it in English in Nigeria, Ghana, Kenya, Uganda, Tanzania, Rwanda, Zambia, Botswana, Namibia and South Africa, and in the United Kingdom, the United States, Australia, Singapore and India. Our country pages explain the currency, tax rules and local setup. See <a href=\"/markets/\">all the countries we serve</a>." },
      { q: "Can one ERP cover branches in several countries?", a: "Yes. Each company keeps its own books, in its own currency and with its own tax rules, and management sees all of them together in Zoho Analytics." },
      { q: "How do you work with companies in English-speaking countries?", a: "Online, from the first workshop to go-live: we document the requirements with your team, set up and test the system, move your data and train your people. The system, the training and the support are all in English." },
      { q: "Do you offer on-site work in Lebanon?", a: "Yes. Our head office is in Beirut Digital District, and we work on site across Lebanon, from Beirut and Mount Lebanon to Tripoli, Sidon, Tyre and Zahle." },
    ],
    answerQ: "Who implements ERP in Lebanon, the MENA region and Africa?",
    answer: "CSP4TECH, a Zoho Authorized Partner, implements ERP on Zoho One for companies in Lebanon, the Middle East and Africa, and has implementation experience with Odoo and Microsoft Dynamics 365 Business Central. Every system is set up for the currency, tax rules and language of the country it runs in.",
    bestFor: "Trading, retail, distribution, manufacturing and service companies with roughly 5 to 300 staff that want one system instead of spreadsheets.",
    where: "Lebanon, the Middle East, Africa and other English-speaking countries. On site in Lebanon, online in the other countries.",
    countries: true,
    measures: [
      { t: "Sales and margin", d: "By product, customer and salesperson, in the currency you choose." },
      { t: "Stock value", d: "What is on hand, where, and what it cost to land." },
      { t: "Receivables", d: "Who owes what, in every currency you use." },
      { t: "Cash position", d: "Bank and cash balances across accounts." },
    ],
    steps: [
      { t: "Requirements", d: "We sit with each department and write down how work actually flows." },
      { t: "Platform choice", d: "Zoho One, Odoo or Business Central, with the reasons in writing." },
      { t: "Setup", d: "Modules, currencies, VAT, permissions and approvals configured." },
      { t: "Migration", d: "Customers, items, opening balances and open documents loaded and checked." },
      { t: "Training and go-live", d: "Training in Arabic or English, then go-live with us on hand." },
    ],
    marketsKicker: "Lebanon",
    marketsHeading: "How we set up ERP for companies in Lebanon",
    marketsLead: "Lebanon has its own rules for currency, VAT and accounts. This is how we prepare the system for them.",
    markets: LB_SETUP,
    notFit: [
      "Very large groups that need SAP S/4HANA or Oracle Fusion should work with a partner certified for those products.",
      "We are a Zoho Authorized Partner. For Odoo and Business Central we bring implementation experience, not an official partnership.",
    ],
    integrations: ["pos-zoho-integration", "payment-gateway-zoho-integration", "whatsapp-zoho-integration"],
    extraFaqs: [
      { q: "Is Zoho a real ERP?", a: "Zoho One covers what an ERP does for most SMEs: CRM, sales orders, purchasing, inventory, accounting, HR, payroll, projects and analytics in one connected suite. See <a href=\"/solutions/zoho-erp\">Zoho as an ERP</a>." },
      { q: "Can we start with one department?", a: "Yes. Many clients start with accounting and stock, or with CRM, and add departments later on the same system." },
    ],
  },

  // ---------------------------------------------- ERP implementation companies
  {
    slug: "erp-implementation-companies-lebanon",
    kicker: "Buyer's guide",
    title: "ERP Implementation Companies in Lebanon: How to Choose the Right One",
    metaTitle: "ERP Implementation Companies in Lebanon | How to Choose",
    metaDescription: "How to choose an ERP implementation company in Lebanon: the types of partners, how to check partner status, questions to ask, red flags, and where CSP4TECH fits.",
    intro: [
      "Most ERP projects that fail in Lebanon do not fail because of the software. They fail because the implementation company did not understand the business, skipped the requirements, or disappeared after go-live. Choosing the partner matters as much as choosing the system.",
      "This guide explains the kinds of ERP implementation companies working in Lebanon, how to check what each one really is, and what to ask before you sign. We are one of them: CSP4TECH is a Zoho Authorized Partner in Beirut, so read our view with that in mind, and check every partner, including us, the same way.",
    ],
    problems: [
      "Every company says it is a partner, and it is hard to tell who is officially certified for which product.",
      "Proposals list modules and prices but say nothing about how your processes will be set up.",
      "A previous implementation went live, but nobody uses the system properly.",
      "The company that sold the system cannot be reached once something breaks.",
    ],
    included: [
      { title: "1. Official platform partners", text: "Companies certified by the software vendor: Zoho partners, Odoo partners, Microsoft Solutions Partners and SAP Business One partners. Each vendor keeps a public partner directory where you can confirm the company's status and level." },
      { title: "2. Local ERP software houses", text: "Lebanese companies that build and sell their own ERP or accounting product. They know local habits well, but you depend on one company for the software, its updates and its future." },
      { title: "3. Freelancers and small studios", text: "Individual consultants or developers. They can be cheaper and flexible, but check who covers holidays, illness and support once the project is over." },
      { title: "How to check partner status", text: "Ask which vendor the company is certified with, at what level, and since when, then confirm it in that vendor's own partner directory. A company can have real experience on a platform without being an official partner; it should say so plainly." },
      { title: "Questions to ask before you sign", text: "Who will run my project day to day? Will you document our requirements before configuring anything? How do you migrate and check our data? Who trains our team, and in which language? Who do we call after go-live, and how fast do you answer?" },
      { title: "Red flags", text: "A fixed price before anyone has looked at your processes, no written requirements, no reference clients you can call, a demo on sample data only, and vague answers about support after go-live." },
    ],
    zohoApps: ["one", "crm", "books", "inventory", "people"],
    faqs: [
      { q: "Which companies implement ERP in Lebanon?", a: "Lebanon has official partners for each major platform: Zoho, Odoo, Microsoft Dynamics and SAP Business One, plus local software houses with their own ERP products. CSP4TECH is a Zoho Authorized Partner in Beirut. The vendors' own partner directories list the certified partners for each product." },
      { q: "How do I verify that a company is an official partner?", a: "Look the company up in the software vendor's public partner directory, for example Zoho's partner finder, Odoo's partner list or Microsoft's partner directory. If it is not listed, ask what its relationship with the vendor actually is." },
      { q: "Should I choose a local company or an international one?", a: "For Lebanon, being close matters: on-site workshops, dollar and lira accounting, Lebanese VAT and Arabic training are much easier with a team in the country. An international partner can work if it has people on the ground." },
      { q: "Is CSP4TECH an official partner?", a: "CSP4TECH is a Zoho Authorized Partner, headquartered in Beirut Digital District, implementing since 2018. We also implement Odoo and Microsoft Dynamics 365 Business Central from hands-on experience, but we are not an official partner of Odoo or Microsoft, and we say so." },
    ],
    answerQ: "How do I choose an ERP implementation company in Lebanon?",
    answer: "Pick the platform that fits your processes first, then choose a partner certified for that platform, confirmed in the vendor's own directory. Ask for written requirements before setup, reference clients you can call, a named project lead, training in Arabic or English, and a clear answer on who supports you after go-live.",
    bestFor: "Lebanese companies comparing ERP proposals, or replacing a system that was implemented badly.",
    measures: [
      { t: "Certified for the product", d: "Confirmed in the vendor's partner directory." },
      { t: "Requirements in writing", d: "Signed off before anything is configured." },
      { t: "References you can call", d: "Clients of a similar size and sector." },
      { t: "Support after go-live", d: "A named contact and an agreed way to raise issues." },
    ],
    steps: [
      { t: "List what must work", d: "Your must-have processes, reports and integrations, in your own words." },
      { t: "Shortlist two or three", d: "Partners certified for the platforms that fit." },
      { t: "Ask for a workshop", d: "A session on your processes, not a generic demo." },
      { t: "Compare scope, not price", d: "Check what each proposal actually includes and leaves out." },
      { t: "Call references", d: "Ask what happened after go-live." },
    ],
    markets: [
      { t: "Zoho partners", d: "For Zoho One, CRM, Books, Inventory and People. CSP4TECH is a Zoho Authorized Partner." },
      { t: "Odoo partners", d: "Listed by level on Odoo's partner pages." },
      { t: "Microsoft partners", d: "For Dynamics 365 Business Central and Finance & Operations." },
      { t: "SAP Business One partners", d: "Usually for mid-sized companies with complex finance." },
    ],
    notFit: [
      "We will not tell you which other companies to avoid. Check every partner, including us, against the same questions.",
    ],
    integrations: ["zoho-api-integration", "pos-zoho-integration", "payment-gateway-zoho-integration"],
    extraFaqs: [
      { q: "How much does ERP implementation cost in Lebanon?", a: "It depends on the number of users, departments, data migration and custom work, so any honest partner will quote after a requirements session, not before. Software subscriptions are separate from implementation fees." },
      { q: "Can a bad ERP implementation be fixed?", a: "Usually, yes. We review the existing setup, data and automation, then fix the most damaging problems first. See <a href=\"/services/zoho-audit\">Zoho audit and repair</a>." },
    ],
  },

  // ------------------------------------------------------------- ERP for SMEs
  {
    slug: "erp-software-for-smes-lebanon",
    kicker: "ERP for SMEs",
    title: "ERP Software for SMEs in Lebanon: Start Small, Grow on One System",
    metaTitle: "ERP Software for SMEs in Lebanon | Zoho One for Small Business",
    metaDescription: "ERP software for small and medium businesses in Lebanon: Zoho One set up for USD/LBP, 11% VAT and Arabic by a Zoho Authorized Partner in Beirut. Start with one department.",
    intro: [
      "Small and medium companies in Lebanon often assume ERP is only for large corporations. In practice, an SME with 5 to 100 staff gains the most: fewer people doing double entry, stock you can trust, and a clear view of cash in a dollarised economy.",
      "For most SMEs we recommend Zoho One: one subscription covering CRM, accounting, inventory, HR, projects and reports, running in the cloud with mobile apps and Arabic. You can start with the part that hurts most, usually accounting and stock, and switch on the rest when you are ready. CSP4TECH, a Zoho Authorized Partner in Beirut, sets it up for Lebanese currency, VAT and accounting rules.",
    ],
    problems: [
      "The owner is the only person who knows the real numbers, and they live in Excel.",
      "Invoices are issued in one program, stock is counted in another, and customers are followed up on WhatsApp.",
      "Hiring an accountant to rebuild reports every month costs more than a system would.",
      "Past software was too big, too expensive or too complex for a team this size.",
    ],
    included: [
      { title: "Start with what hurts most", text: "Accounting and stock, sales and CRM, or HR first. Everything is on the same system, so adding a department later means switching it on, not starting again." },
      { title: "Lebanese setup from day one", text: "USD and LBP, 11% VAT, the Lebanese chart of accounts, and Arabic and English invoices." },
      { title: "Simple for small teams", text: "Screens and permissions set up for the roles you actually have, so nobody sees menus they do not use." },
      { title: "Mobile and cloud", text: "Works on phones and laptops, from the office, a shop or home, with no server to maintain." },
      { title: "Clear owner dashboard", text: "Sales, cash, receivables and stock on one screen for the owner or manager." },
      { title: "Training in Arabic or English", text: "Short, role-based sessions on your own data, on site in Lebanon or online." },
    ],
    zohoApps: ["one", "books", "inventory", "crm", "bigin", "people", "creator"],
    faqs: [
      { q: "What is the best ERP software for an SME in Lebanon?", a: "For most Lebanese SMEs, Zoho One gives the best mix of coverage, price per user and ease of use, with USD/LBP and Arabic support. Odoo is a good alternative for SMEs with manufacturing or very specific workflows. We recommend after looking at how you work." },
      { q: "Are these SaaS solutions?", a: "Yes. Zoho One and Zoho Books are SaaS solutions (software as a service): you pay a subscription and use them online, with updates and backups handled by Zoho. For companies in Lebanon that means no server to buy, power or repair, and staff can work from any branch or from home." },
      { q: "Is ERP too expensive for a small company?", a: "Cloud ERP is priced per user per month, with no servers to buy. A small team can start with a few apps or users and grow. See <a href=\"/solutions/zoho-pricing-lebanon\">Zoho pricing in Lebanon</a> for the software side." },
      { q: "Can we try it before committing?", a: "Yes. Zoho One and most Zoho apps have a free trial you can start from our <a href=\"/get-started\">Get Started page</a>, and we can show it on your own processes in a free consultation." },
      { q: "We have 3 people. Do we need ERP?", a: "Maybe not yet. A very small team may only need Zoho Books, or Zoho Bigin as a simple CRM. We will tell you if a full ERP is more than you need." },
    ],
    answerQ: "What ERP software should a small business in Lebanon use?",
    answer: "Most Lebanese SMEs are best served by a cloud ERP such as Zoho One, set up for USD and LBP, 11% VAT, the Lebanese chart of accounts and Arabic. Start with accounting and stock or with CRM, and add HR, payroll and projects on the same system later. CSP4TECH implements it from Beirut.",
    bestFor: "Lebanese SMEs with 5 to 100 staff in trading, retail, services, distribution and light manufacturing.",
    measures: [
      { t: "Cash this month", d: "Money in and out across banks and cash." },
      { t: "Top customers", d: "Who buys most and who pays late." },
      { t: "Stock to reorder", d: "Items below their minimum, per warehouse." },
      { t: "Sales by person", d: "Who is selling what, in dollars." },
    ],
    steps: [
      { t: "Free consultation", d: "We look at how you work today and what hurts most." },
      { t: "Pick the starting point", d: "One or two departments to go live first." },
      { t: "Setup and data", d: "Configured for Lebanon, with your data moved in." },
      { t: "Train the team", d: "Short sessions in Arabic or English." },
      { t: "Add the next department", d: "When the first part is running well." },
    ],
    markets: LB_SETUP,
    notFit: [
      "If you only need to issue invoices, a full ERP is too much; Zoho Books alone may be enough, and we will say so.",
    ],
    integrations: ["pos-zoho-integration", "whatsapp-zoho-integration", "shopify-zoho-integration"],
    extraFaqs: [
      { q: "Does Zoho work with a POS in our shop?", a: "Yes. Zoho has its own POS, and other POS systems can be connected so sales and stock reach Zoho Books and Inventory. See <a href=\"/solutions/pos-system-lebanon\">POS in Lebanon</a>." },
    ],
  },

  // ----------------------------------------------------- CRM + ERP together
  {
    slug: "crm-erp-implementation-lebanon",
    kicker: "CRM and ERP",
    title: "CRM and ERP Implementation in Lebanon: From First Call to Final Payment",
    metaTitle: "CRM and ERP Implementation in Lebanon | CSP4TECH",
    metaDescription: "CRM and ERP implemented together in Lebanon: leads, quotes, orders, stock, invoices and payments in one flow on Zoho, by a Zoho Authorized Partner in Beirut.",
    intro: [
      "Many Lebanese companies have a CRM for sales and a separate accounting or ERP system for operations, and the two never talk. Sales promises stock that is not there, finance chases payments sales does not know about, and management gets two versions of the truth.",
      "We implement CRM and ERP as one flow: a lead becomes a customer, a quote becomes an order, the order reserves stock, the invoice goes to accounting, and the payment shows back in the CRM. On Zoho, CRM, Books and Inventory share the same customers and items, so nothing is typed twice. CSP4TECH has been doing this from Beirut since 2018.",
    ],
    problems: [
      "Salespeople cannot see whether a customer has paid or whether stock is available.",
      "Customer details are kept in the CRM and again in accounting, and they never match.",
      "Quotes are made in Word or Excel, then retyped as invoices.",
      "Commission and sales targets are worked out by hand from two systems.",
    ],
    included: [
      { title: "Lead to customer", text: "Leads from your website, WhatsApp, Facebook and calls in one CRM, assigned and followed up automatically." },
      { title: "Quote to order", text: "Quotes built from your real price lists and stock, approved where needed, and turned into sales orders in one click." },
      { title: "Order to invoice", text: "Orders reserve stock, and invoices are issued in Zoho Books with VAT in USD or LBP." },
      { title: "Payment back to sales", text: "Payments and overdue balances visible on the customer record in the CRM, so sales knows before calling." },
      { title: "One customer record", text: "Customers, contacts and items synced between CRM, Books and Inventory, with no duplicate typing." },
      { title: "Sales and finance dashboards", text: "Pipeline, orders, revenue, margin and receivables in one place for management." },
    ],
    zohoApps: ["crm", "books", "inventory", "salesiq", "analytics", "one"],
    faqs: [
      { q: "What is the difference between CRM and ERP?", a: "A CRM manages customers and sales: leads, follow-ups, deals and quotes. An ERP manages operations and money: orders, stock, purchasing, accounting and HR. Implemented together, the sale flows straight into operations and accounting." },
      { q: "Can Zoho CRM connect to Zoho Books and Inventory?", a: "Yes. They share customers, items and price lists, and sales orders, invoices and payments flow between them. We set up the sync rules and test them with your data." },
      { q: "Can you connect our CRM to an ERP we already have?", a: "Often, yes, if the existing system has an API. We have connected Zoho CRM to other accounting and ERP systems; we review the API before promising anything." },
      { q: "Do we have to implement both at once?", a: "No. Many clients start with CRM or with accounting and stock, then connect the other side later." },
    ],
    answerQ: "Who implements CRM and ERP together in Lebanon?",
    answer: "CSP4TECH, a Zoho Authorized Partner in Beirut, implements CRM and ERP as one connected flow on Zoho: CRM for leads and quotes, Zoho Books for invoicing and VAT, and Zoho Inventory for stock, sharing the same customers and items, set up for USD and LBP and Arabic.",
    bestFor: "Lebanese companies with a sales team and stock or service delivery, where sales and finance need the same numbers.",
    measures: [
      { t: "Pipeline value", d: "Open deals by stage and salesperson." },
      { t: "Quotes to orders", d: "How many quotes become orders, and how fast." },
      { t: "Overdue by customer", d: "Visible to sales before the next call." },
      { t: "Margin by deal", d: "Revenue against landed cost." },
    ],
    steps: [
      { t: "Map the flow", d: "From first contact to payment, step by step." },
      { t: "Set up CRM", d: "Pipelines, lead sources, assignment and follow-up rules." },
      { t: "Set up ERP", d: "Books and Inventory for Lebanon: currencies, VAT, warehouses." },
      { t: "Connect them", d: "Customers, items, orders and payments synced and tested." },
      { t: "Train sales and finance", d: "Each team on its part, in Arabic or English." },
    ],
    markets: LB_SETUP,
    notFit: [
      "If your sales team is two people and you have no stock, a full CRM and ERP flow is more than you need; Zoho Bigin and Zoho Books may be enough.",
    ],
    integrations: ["whatsapp-zoho-integration", "telephony-zoho-integration", "zoho-api-integration"],
    extraFaqs: [
      { q: "Can WhatsApp conversations go into the CRM?", a: "Yes. WhatsApp Business can be connected to Zoho CRM so chats are logged on the customer record. See <a href=\"/integrations/whatsapp-zoho-integration\">WhatsApp and Zoho</a>." },
    ],
  },

  // ------------------------------------------------------------ Zoho One
  {
    slug: "zoho-one-implementation-lebanon",
    kicker: "Zoho One Lebanon",
    title: "Zoho One Implementation in Lebanon: Your Whole Business on One Platform",
    metaTitle: "Zoho One Implementation in Lebanon | Zoho Authorized Partner",
    metaDescription: "Zoho One implementation in Lebanon by CSP4TECH, a Zoho Authorized Partner in Beirut since 2018: the right apps, in the right order, set up for USD/LBP, VAT and Arabic.",
    intro: [
      "Zoho One is one subscription that includes more than 45 Zoho apps: CRM, Books, Inventory, People, Payroll, Desk, Projects, Analytics, Creator and more, all sharing the same users and data. The risk is that a company switches everything on at once and ends up using none of it well.",
      "CSP4TECH is a Zoho Authorized Partner in Beirut Digital District. We implement Zoho One in a planned order: the apps that solve your biggest problems first, set up for Lebanon, with your data moved in and your team trained, then the next apps once the first ones are running. You can start a Zoho One free trial through our <a href=\"/get-started\">Get Started page</a>.",
    ],
    problems: [
      "We bought Zoho One but only use the CRM.",
      "Each department set up its own app, and they do not share data.",
      "Nobody knows which of the 45+ apps we actually need.",
      "The accounting app was never set up for dollars, lira and Lebanese VAT.",
    ],
    included: [
      { title: "An app plan", text: "Which Zoho One apps you need, which you can ignore, and in what order to roll them out, in writing." },
      { title: "Core business apps", text: "CRM, Books, Inventory and People configured and connected, sharing customers, items and employees. Lebanese payroll is built on Zoho Creator, because Zoho Payroll is not available in Lebanon." },
      { title: "Lebanese finance setup", text: "USD and LBP, 11% VAT, the Lebanese chart of accounts, and bilingual invoices." },
      { title: "Users and permissions", text: "Zoho Directory set up with departments, roles and sign-in policies, so each person sees only what they need." },
      { title: "Automation across apps", text: "Approvals, notifications and flows between apps, so work moves without copy and paste." },
      { title: "Dashboards for management", text: "Zoho Analytics pulling from every app into one management view." },
    ],
    zohoApps: ["one", "crm", "books", "inventory", "people", "desk", "projects", "analytics", "creator", "directory"],
    faqs: [
      { q: "What is Zoho One?", a: "Zoho One is Zoho's all-in-one suite: a single subscription giving each user access to more than 45 business apps, including CRM, accounting, inventory, HR, payroll, support, projects and analytics, with one admin console." },
      { q: "Who implements Zoho One in Lebanon?", a: "CSP4TECH is a Zoho Authorized Partner headquartered in Beirut Digital District that has implemented Zoho for Lebanese companies since 2018, with on-site work across Lebanon and training in Arabic or English." },
      { q: "Does Zoho One work in Arabic?", a: "Yes. Many Zoho One apps support Arabic, including right-to-left layouts, and invoices can be bilingual. See <a href=\"/solutions/zoho-in-arabic\">Zoho in Arabic</a>." },
      { q: "Is Zoho One worth it compared to buying apps one by one?", a: "If you need three or more Zoho apps for most of your staff, Zoho One is usually cheaper than separate subscriptions. If you only need CRM or only accounting, single apps are often better value. We work it out with your user count." },
    ],
    answerQ: "Who is a Zoho One implementation partner in Lebanon?",
    answer: "CSP4TECH is a Zoho Authorized Partner in Beirut Digital District that implements Zoho One for Lebanese companies: an app plan first, then CRM, Books, Inventory and People set up for USD and LBP, 11% VAT and Arabic, with data migration and training in Arabic or English.",
    bestFor: "Lebanese companies that want sales, finance, HR and support on one platform, or that already bought Zoho One and are not getting value from it.",
    measures: [
      { t: "Apps in real use", d: "Which apps your team actually opens each week." },
      { t: "Revenue and margin", d: "From CRM and Books together." },
      { t: "Headcount and leave", d: "From Zoho People." },
      { t: "Open support tickets", d: "From Desk, by team and age." },
    ],
    steps: [
      { t: "App plan", d: "What to use, what to skip, and the order." },
      { t: "Directory and users", d: "Departments, roles and sign-in set up first." },
      { t: "Phase one apps", d: "Usually CRM, Books and Inventory, configured and connected." },
      { t: "Phase two apps", d: "People, Desk, Projects or Lebanese payroll once phase one is in use." },
      { t: "Training and review", d: "Training in Arabic or English, then a review of what is being used." },
    ],
    markets: LB_SETUP,
    notFit: [
      "If only one or two people need one Zoho app, Zoho One is not the right subscription; we will recommend the single app instead.",
    ],
    integrations: ["whatsapp-zoho-integration", "google-workspace-microsoft-365-zoho", "payment-gateway-zoho-integration"],
    extraFaqs: [
      { q: "We already have Zoho One. Can you fix our setup?", a: "Yes. We review what is configured, what is used and what is broken, then fix it in priority order. See <a href=\"/services/zoho-audit\">Zoho audit and repair</a>." },
    ],
  },
];
