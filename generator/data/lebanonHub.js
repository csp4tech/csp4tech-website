// Content of /lebanon, the page for the search "Zoho partner in Lebanon".
// Facts come from the rest of the site: config.js, accountingCountries.js,
// markets.js (NSSF, PwC) and caseStudies.js. No prices, no "best" or "top".
module.exports = {
  h1: "Zoho Partner in Lebanon for CRM, Accounting, HR and ERP",
  lead: "CSP4TECH is a Zoho Authorized Partner with its head office in Beirut Digital District. We have set up Zoho for companies in Lebanon since 2018: in dollars and pounds, with 11% VAT, in Arabic and English, and on site at your office.",
  answerQ: "Who is CSP4TECH?",
  answer: "CSP4TECH is a Zoho Authorized Partner in Lebanon. We advise on which Zoho apps you need, supply the licences, set the system up, move your data in, train your team and support you after launch. You deal with one local team from the first meeting to everyday use.",
  glance: [
    ["Best for", "Companies in Lebanon that want sales, accounting, stock and HR in one system instead of spreadsheets and separate programs"],
    ["Partner level", "Zoho Authorized Partner, and Zoho Emerging Partner for Lebanon in the 2024 Zoho Partner Awards"],
    ["Office", "Beirut Digital District, Building 1499, Bachoura"],
    ["Where we work", "On site across Lebanon, from Tripoli to Tyre"],
    ["Languages", "Arabic and English, for the system and the training"],
    ["Certified", "ISO 9001:2015 and ISO 27001:2022"],
  ],
  work: [
    ["crm.svg", "CRM and sales", "Leads, quotes, calls and WhatsApp messages in one place, so every salesperson knows the next step.", "/solutions/crm-software-lebanon", "CRM software in Lebanon"],
    ["books.svg", "Accounting and VAT", "Zoho Books with dollar and pound invoices, 11% VAT and the Ministry of Finance chart of accounts.", "/solutions/zoho-books-lebanon", "Zoho Books in Lebanon"],
    ["one.png", "ERP on Zoho One", "Sales, purchasing, stock, accounting and HR working together as one system.", "/solutions/erp-solutions-lebanon", "ERP software in Lebanon"],
    ["people.svg", "HR and payroll", "Employee files, leave and attendance in Zoho People, with NSSF and salaries in a payroll app made for Lebanon.", "/solutions/payroll-software-lebanon", "Payroll software in Lebanon"],
    ["inventory.svg", "Stock and point of sale", "Know what is in each warehouse and branch, with sales at the counter reaching your accounts.", "/solutions/pos-system-lebanon", "POS systems in Lebanon"],
    ["creator.svg", "Custom apps and integrations", "When Zoho does not cover something, we build it: web and mobile apps, AI assistants, or a link to the program you already use.", "/services/zoho-customization", "Zoho customization"],
  ],
  rules: [
    ["VAT", "11%, returns every quarter", "Registration starts above LBP 5 billion of turnover, and each return is due within one month. Invoices, credit notes and the VAT return use one tax setting, so a change in the rate takes effect on the right date."],
    ["Two currencies", "US dollars and Lebanese pounds", "One invoice can be paid partly in each. Every payment keeps its own rate, and the exchange difference is recorded."],
    ["Chart of accounts", "Ministry of Finance chart", "Loaded with the official account numbers, or the chart your accountant already uses."],
    ["NSSF", "Employer 8% + 6% + 8.5%, employee 3%", "Sickness and maternity, family benefits and end of service, with monthly limits on the first two. Zoho Payroll does not cover Lebanon. We build the calculation in Zoho Creator, using the rules your accountant confirms."],
    ["Language", "Arabic and English", "Each user picks a language. Invoices and quotes can carry both."],
  ],
  money: {
    title: "Accounting and payroll for Lebanon",
    text: "From the first invoice to the trial balance, and from attendance to the payslip, everything ends up in the same books.",
    items: [
      ["Accounting", "Invoices, bills, expenses and bank accounts in Zoho Books, on the Ministry of Finance chart of accounts."],
      ["Trial balance", "Ready at any date, not only at year end. Open an account to see the entries behind it."],
      ["VAT", "11% on sales and purchases, recorded as you work, with a VAT report ready for your accountant to file."],
      ["Multi-currency", "Dollars and pounds side by side. The rate stays on every invoice and payment, and exchange gains and losses are recorded."],
      ["Payroll", "Salaries in dollars, pounds or both, calculated in an app we build in Zoho Creator, then posted to your accounts."],
      ["NSSF", "Employer and employee shares calculated each month with their limits, together with the end-of-service amount."],
    ],
    links: [["Zoho Books in Lebanon", "/solutions/zoho-books-lebanon"], ["Payroll software in Lebanon", "/solutions/payroll-software-lebanon"], ["Payroll guide and salary calculator", "/lebanon/payroll-guide"]],
  },
  // Sample figures. Debits and credits both total 430,900.
  trial: {
    rows: [
      ["1", "Capital", 0, 120000], ["2", "Equipment and vehicles", 68000, 0], ["3", "Stock", 54000, 0], ["4", "Customers", 47500, 0],
      ["4", "Suppliers", 0, 38200], ["4", "VAT to pay", 0, 6300], ["4", "NSSF to pay", 0, 3400], ["5", "Bank account in dollars", 41300, 0],
      ["5", "Cash in Lebanese pounds", 5000, 0], ["6", "Purchases and expenses", 152600, 0], ["6", "Salaries and NSSF", 62500, 0], ["7", "Sales", 0, 263000],
    ],
  },
  // Sample payslip: salary of $1,000 at LBP 89,500. Rates and limits from PwC
  // (July 2026): 8% and 3% up to LBP 120m. 6% up to LBP 28m since 1 May 2026 (Decree 2923).
  // End of service 8.5% with no limit (PwC Doing Business in Lebanon 2025; one PwC page prints 5%).
  pay: { salary: 1000, rate: 89500 },
  steps: [
    ["We listen", "A free first meeting, at your office or online. You show us how the work runs today."],
    ["We plan", "You get the list of apps, what each one will do, and a plan with dates before you commit."],
    ["We set it up", "We configure the apps, move your data in and test with your own invoices and customers."],
    ["We train", "Your team learns on your real data, in Arabic or English, in person where possible."],
    ["We stay", "We are with you on the first day of use, and the same team answers you afterwards."],
  ],
  stories: ["areeba", "atelier33", "class-a-properties", "allo-taxi"],
  notFit: [
    "You need the payroll calculation ready-made. Zoho Payroll does not cover Lebanon, so it has to be built.",
    "You run a complex factory with deep production planning. Odoo or Microsoft Dynamics 365 Business Central may suit you better, and we work with both.",
    "You want a program that runs only on your own server. Zoho runs online.",
  ],
  faqs: [
    { q: "Is CSP4TECH an official Zoho partner in Lebanon?", a: "Yes. CSP4TECH is a Zoho Authorized Partner with its head office in Beirut Digital District, and it was named Zoho Emerging Partner for Lebanon in the 2024 Zoho Partner Awards." },
    { q: "What does a Zoho partner do that I cannot do myself?", a: "You can buy Zoho online and start alone. A partner chooses the right apps, sets up VAT, currencies, permissions and approvals, moves your old data in, and trains your team. That is where most of the work is, and where most mistakes happen. <a href='/blog/how-to-choose-a-zoho-partner'>Read our guide to Zoho partners</a>" },
    { q: "Can I buy Zoho licences through you?", a: "Yes. We supply Zoho licences for new and existing customers, and we help you choose the right edition so you do not pay for users or apps you will not use." },
    { q: "Does Zoho work with Lebanese VAT and two currencies?", a: "Yes, once it is set up for Lebanon. Zoho Books handles 11% VAT and invoices in US dollars and Lebanese pounds. The base currency and the exchange rates must be set correctly before the first invoice, so we do that at the start." },
    { q: "Does Zoho Payroll work in Lebanon?", a: "No, Zoho Payroll does not cover Lebanon. We keep employee data in Zoho People and build the salary and NSSF calculation in Zoho Creator, using the rules your accountant confirms." },
    { q: "Can I get a trial balance on the Lebanese chart of accounts?", a: "Yes. We load the Ministry of Finance chart of accounts into Zoho Books, or the chart your accountant uses, and the trial balance follows it. You can open it for any date and export it for your accountant." },
    { q: "Do you visit companies outside Beirut?", a: "Yes. Our Lebanon office is in Beirut, and we work on site in Tripoli, Sidon, Tyre, Zahle, Jounieh, Byblos and Baabda too. We plan full working days there and do the rest online." },
    { q: "How long does it take to set up Zoho?", a: "One app, such as Zoho CRM or Zoho Books, usually takes weeks, not months. A full system takes longer, depending on the number of apps and the state of your data. You get a plan with dates before you commit." },
    { q: "How much does Zoho cost in Lebanon?", a: "It has two parts: the Zoho licences, billed per user or per employee each month or year, and the setup. The setup depends on the apps, the data to move and the training. The first meeting is free, and we quote once we agree on what you need. <a href='/solutions/zoho-pricing-lebanon'>See how Zoho pricing works in Lebanon</a>" },
    { q: "We already use Zoho, but it is not working well. Can you help?", a: "Yes. We review what was set up, tell you what to keep and what to fix, and then repair it, even if another company set it up." },
  ],
};
