// Extra depth for the platform pages (Dec 2026 SEO audit: 144-253 words).
// Same rule as platforms.js: implementation experience, never "certified" or
// "authorized partner" for these platforms. No prices.
module.exports = {
  microsoft: {
    heading: "Dynamics 365 Business Central, Power Platform and Microsoft 365",
    paragraphs: [
      "Many companies in the region already run on Microsoft: Outlook, Teams and Excel every day. For them, Dynamics 365 Business Central is a natural ERP choice, covering finance, purchasing, sales, inventory and projects with familiar Microsoft screens and tight links to Excel and Teams.",
      "We implement Business Central in stages: chart of accounts, VAT, currencies and opening balances first, then purchasing, inventory and sales. Around it we use the Power Platform for what standard screens do not cover: Power Apps for custom forms and mobile apps, Power Automate for approvals and notifications, and Power BI for management dashboards.",
      "If you are deciding between Business Central, Odoo and Zoho, we compare them honestly for your case. Each fits a different type of company, and the right answer depends on your processes, existing tools and team, not on which platform we prefer.",
    ],
    faqs: [
      { q: "Is Dynamics 365 Business Central suitable for mid-sized companies?", a: "Yes. Business Central is designed for small and mid-sized companies that need full ERP: finance, purchasing, inventory, sales and projects." },
      { q: "Can Business Central handle multiple currencies and VAT?", a: "Yes. Currencies, exchange rates and VAT posting are set up during implementation for each company." },
      { q: "Are you a Microsoft partner?", a: "Our team has hands-on implementation experience with Microsoft business applications. Zoho is where CSP4TECH holds official Authorized Partner status." },
    ],
  },
  oracle: {
    heading: "NetSuite, Fusion and E-Business Suite",
    paragraphs: [
      "Oracle NetSuite is a cloud ERP used by growing and multi-entity companies, while Oracle Fusion and E-Business Suite run in larger organisations with complex finance and supply chains. Our team works with companies that already use these systems or are moving to NetSuite.",
      "We help with NetSuite configuration, finance and inventory set-up, data migration and integrations, and support teams running Fusion or EBS. Where a company is reconsidering its ERP, we also compare NetSuite with Zoho One and other options so the decision is based on fit and total cost of ownership.",
    ],
    faqs: [
      { q: "Do you implement Oracle NetSuite?", a: "Yes. Our team has hands-on experience configuring NetSuite, migrating data and building integrations." },
      { q: "Can you support an existing Oracle EBS system?", a: "Yes. We support teams running Oracle Fusion and E-Business Suite with administration and module work." },
      { q: "Is Zoho One an alternative to NetSuite?", a: "For many small and mid-sized companies, yes. Read our guide on NetSuite alternatives." },
    ],
    links: [{ href: "/blog/netsuite-alternatives-zoho-one", label: "NetSuite alternatives: when Zoho One fits" }],
  },
  salesforce: {
    heading: "Salesforce Sales Cloud and Service Cloud",
    paragraphs: [
      "Salesforce is the CRM many international companies standardise on. Our team configures Sales Cloud and Service Cloud, custom objects and automation, integrations with other systems, and migration from spreadsheets or another CRM.",
      "We also help companies that find Salesforce more than they need, comparing it with Zoho CRM on features, licence cost and the effort to run it, and migrating to Zoho CRM where that is the better fit.",
    ],
    faqs: [
      { q: "Can you migrate data into Salesforce?", a: "Yes. We migrate accounts, contacts, deals and history from spreadsheets or another CRM." },
      { q: "Should we choose Salesforce or Zoho CRM?", a: "It depends on your size, processes and budget. Read our Zoho CRM vs Salesforce comparison, or ask us for an honest view of your case." },
      { q: "Can you move us from Salesforce to Zoho CRM?", a: "Yes. We migrate data, rebuild automation and train the team on Zoho CRM." },
    ],
    links: [{ href: "/compare/zoho-crm-vs-salesforce", label: "Zoho CRM vs Salesforce" }],
  },
  shopify: {
    heading: "Shopify stores connected to your back office",
    paragraphs: [
      "A Shopify store is quick to launch, but orders, stock and customers often end up re-typed into the accounting and inventory systems. We set up Shopify stores and, more importantly, connect them to Zoho, Odoo or your ERP so orders, stock and invoices flow automatically.",
      "That includes theme customisation in your brand, product catalogues in Arabic and English, payment gateways available in your country, delivery rules, and the integration that keeps stock and accounts correct.",
    ],
    faqs: [
      { q: "Can Shopify connect to Zoho Inventory and Books?", a: "Yes. Orders, stock and customers can sync between Shopify and Zoho Inventory and Zoho Books." },
      { q: "Can the store be in Arabic?", a: "Yes. Store content can be in Arabic, English or both." },
      { q: "Which payment gateways can we use?", a: "It depends on your country and bank. We confirm the options before setup." },
    ],
    links: [{ href: "/integrations/shopify-zoho-integration", label: "Shopify and Zoho integration" }],
  },
};
