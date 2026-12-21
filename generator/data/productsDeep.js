// Extra depth for the main product pages (Zoho CRM, Books, One).
// These were ~220 words each while competitors' equivalents run far longer,
// and they are the pages Zoho-named searches and ads land on.
// Rules kept: no prices, no fixed post-go-live support period, training in
// Arabic or English only, facts already stated elsewhere on the site.
module.exports = {
  crm: {
    heading: "Zoho CRM for Lebanese companies",
    paragraphs: [
      "Most sales teams in Lebanon sell over WhatsApp and the phone, quote in US dollars and follow up from memory. A CRM only helps if it fits that reality, so we set up Zoho CRM around how your team already works instead of forcing a textbook sales process on it.",
      "In practice that means WhatsApp conversations logged against the right contact, a pipeline whose stages match your real sales steps, quotes in dollars with VAT applied correctly, and reminders so no lead waits days for an answer. Managers get a dashboard showing what is in the pipeline, who is following up and which deals are stuck.",
      "We have delivered more than 150 Zoho projects since 2018, as a Zoho Authorized Partner working from Beirut Digital District and Riyadh. Training is done with your own team, in Arabic or English, on your own data, so people actually use the system after go-live.",
    ],
    points: [
      "Pipelines and deal stages that match how you sell",
      "WhatsApp, call and email history on every contact",
      "Quotes in USD with 11% VAT, synced to Zoho Books",
      "Lead assignment, follow-up reminders and approvals",
      "Import of your existing Excel sheets or old CRM data",
      "Dashboards for owners and sales managers",
    ],
    links: [
      { href: "/solutions/zoho-crm-implementation", label: "Zoho CRM implementation, step by step" },
      { href: "/solutions/crm-software-lebanon", label: "CRM software in Lebanon" },
      { href: "/solutions/crm-for-small-business", label: "CRM for small businesses" },
      { href: "/integrations/whatsapp-zoho-integration", label: "WhatsApp and Zoho CRM integration" },
      { href: "/compare/zoho-crm-vs-salesforce", label: "Zoho CRM vs Salesforce" },
      { href: "/industries/", label: "Zoho CRM dashboards by industry" },
    ],
    faqs: [
      { q: "Is Zoho CRM available in Lebanon and the Gulf?", a: "Yes. Zoho CRM is a cloud system, so companies in Lebanon, Saudi Arabia, the UAE and across the region sign up and use it like anywhere else. We handle the setup, data import, training and support from our offices in Beirut, Riyadh and the UAE." },
      { q: "Can Zoho CRM work with WhatsApp?", a: "Yes. WhatsApp Business conversations can be received, sent and logged inside Zoho CRM, so the whole history with a customer sits on one record instead of on one salesperson's phone." },
      { q: "Does Zoho CRM connect to Instagram and Facebook?", a: "Yes. Instagram and Facebook conversations and leads can be brought into Zoho CRM and linked to the right contact, alongside email, calls and WhatsApp." },
      { q: "Can Zoho CRM integrate with our website and online store?", a: "Yes. Website forms and live chat create leads automatically, and stores on Shopify, WooCommerce or Zoho Commerce can send customers and orders into the CRM." },
      { q: "Can we use Claude or ChatGPT with Zoho CRM?", a: "Yes. Through Zoho MCP, AI assistants such as Claude and ChatGPT can look up records, update deals and prepare summaries, only within the permissions each user already has. We set this up and secure it for you." },
      { q: "Which Zoho CRM edition do we need?", a: "It depends on your team size, processes and the features you need, such as blueprints, Zia AI or advanced customization. We recommend the right edition after a free consultation." },
      { q: "How long does a Zoho CRM setup take?", a: "It depends on the number of teams, processes and integrations. A focused sales CRM is usually much quicker than a multi-department rollout. We give you a clear plan with stages after a free consultation." },
      { q: "Do you train our team in Arabic?", a: "Yes. Training is delivered in Arabic or English, with your own team and your own data." },
    ],
  },

  books: {
    heading: "Zoho Books set up the way Lebanese accounting really works",
    paragraphs: [
      "Accounting software usually assumes one currency and one clean tax rule. Lebanese companies invoice in US dollars, collect in dollars, Lebanese pounds or both, and still need 11% VAT and a chart of accounts their accountant recognises. Zoho Books handles all of that, but only if it is configured for it from day one.",
      "We set up the currencies and exchange rates, VAT codes for sales and purchases, your chart of accounts with clean opening balances, invoice templates in Arabic and English, and bank feeds or statement imports so reconciliation stops being a month-end crisis. Your accountant gets a walkthrough so the numbers they see are the numbers they trust.",
      "Zoho Books also connects to Zoho CRM, Inventory and Expense, so a quote can become an invoice and stock can move with the sale. If you are leaving Excel, QuickBooks or another system, we migrate customers, suppliers, items and balances for you.",
    ],
    points: [
      "US dollars and Lebanese pounds, with the rate on every transaction",
      "11% VAT codes and a VAT summary for the return",
      "Your chart of accounts, including the Ministry of Finance chart",
      "Bank feeds or statement imports with matching rules",
      "Arabic and English invoice templates",
      "Migration from Excel, QuickBooks or another system",
    ],
    links: [
      { href: "/solutions/zoho-books-lebanon", label: "Zoho Books in Lebanon: USD, LBP and 11% VAT" },
      { href: "/integrations/payment-gateway-zoho-integration", label: "Payment gateway integration with Zoho Books" },
      { href: "/compare/zoho-books-vs-quickbooks", label: "Zoho Books vs QuickBooks vs Xero" },
      { href: "/solutions/accounting-erp-software", label: "Accounting and ERP software" },
      { href: "/integrations/pos-zoho-integration", label: "POS integration with Zoho Books" },
      { href: "/solutions/zatca-e-invoicing", label: "ZATCA e-invoicing for Saudi entities" },
    ],
    faqs: [
      { q: "Does Zoho Books support US dollars and Lebanese pounds together?", a: "Yes. We usually keep US dollars as the base currency, add Lebanese pounds, and record the exchange rate on each invoice and payment so reports add up in both." },
      { q: "Can Zoho Books handle 11% VAT?", a: "Yes. VAT is set up as tax codes on items, invoices and bills, and Zoho Books produces the VAT summary for each period. Your accountant still files the return, using numbers from the system." },
      { q: "Can you move our data from QuickBooks or Excel?", a: "Yes. We migrate customers, suppliers, items and opening balances at an agreed cut-off date, and check the totals with you before go-live." },
      { q: "Can one Zoho Books login cover a Lebanese and a Saudi company?", a: "Yes. Each company gets its own Zoho Books organisation with its own currency and tax rules, and you switch between them under one login." },
    ],
  },

  one: {
    heading: "Zoho One: one system for the whole company",
    paragraphs: [
      "Zoho One gives every employee access to 45+ Zoho apps under one licence: CRM for sales, Books for accounting, People for HR, Desk for support, Projects, Inventory, Analytics and more. The value is not the number of apps. It is that they share the same customers, employees and data, so departments stop retyping each other's work.",
      "The risk with Zoho One is switching on everything at once and using little of it. We start with the two or three departments where the pain is real, connect them properly, and add the rest in stages. You get a clear plan, data migrated from your current tools, and training per department in Arabic or English.",
      "Zoho One licensing comes in two models, All Employee and Flexible User, and the right choice depends on how many staff actually need access. We explain both during the free consultation so you do not pay for seats you will not use.",
    ],
    points: [
      "Sales, accounting, HR and support connected on one platform",
      "A rollout plan in stages, starting where it matters most",
      "Single admin console, users and permissions",
      "Cross-app automation so data flows between departments",
      "Company-wide dashboards in Zoho Analytics",
      "Help choosing All Employee or Flexible User licensing",
    ],
    links: [
      { href: "/solutions/zoho-erp", label: "Zoho as an ERP for growing companies" },
      { href: "/zoho-suites", label: "Zoho One vs CRM Plus and other suites" },
      { href: "/blog/netsuite-alternatives-zoho-one", label: "NetSuite alternatives: when Zoho One fits" },
      { href: "/services/zoho-implementation", label: "How a Zoho implementation runs" },
      { href: "/solutions/zoho-pricing-lebanon", label: "How Zoho pricing works in Lebanon" },
    ],
    faqs: [
      { q: "What is included in Zoho One?", a: "Zoho One bundles 45+ Zoho applications, including CRM, Books, People, Desk, Projects, Inventory and Analytics, under one licence with a single admin console." },
      { q: "Should we start with Zoho One or a single app?", a: "If two or more departments need a system now, Zoho One is often better value than separate apps. If only sales or only accounting needs help, starting with one app can make more sense. We advise on this in the free consultation." },
      { q: "Can Zoho One replace several systems we use today?", a: "Often, yes: CRM, accounting, HR, helpdesk and project tools can all move onto Zoho One. We plan the move in stages so the business keeps running while each department switches." },
      { q: "Do you implement Zoho One outside Lebanon?", a: "Yes. We work from Beirut and Riyadh and implement Zoho One for companies across the Gulf and the wider region." },
    ],
  },
};
