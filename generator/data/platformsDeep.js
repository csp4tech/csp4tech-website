// Extra depth for the platform pages (Dec 2026 SEO audit: 144-253 words).
// Same rule as platforms.js: implementation experience, never "certified" or
// "authorized partner" for these platforms. No prices.
module.exports = {
  // Only the questions: the page has its own template, templates/microsoft.js.
  microsoft: {
    faqs: [
      { q: "Is Business Central suitable for a medium-sized company?", a: "Yes. Business Central is made for small and medium companies that need a full ERP: finance, purchasing, stock, sales and projects." },
      { q: "Can Business Central work with VAT and more than one currency?", a: "Yes. We set up your tax, your currencies and the exchange rates at the start of the project, together with your accountant." },
      { q: "Does Business Central support e-invoicing in Saudi Arabia and the UAE?", a: "It depends on the country and usually needs an extra app connected to the system. We check the options for your company before you decide." },
      { q: "We already use Dynamics 365. Can you take it over?", a: "Often yes. We first review what was set up, tell you what to keep and what to fix, and then continue from there." },
      { q: "Can you connect Microsoft with Zoho or with our other systems?", a: "Yes. We connect them through their APIs, so customers, orders and invoices are not typed twice." },
      { q: "Do you sell Microsoft licences?", a: "No. You buy them from Microsoft or your reseller. We help you choose the user types, so you do not pay for more than you need." },
      { q: "Are you a Microsoft partner?", a: "No. We are a Zoho Authorized Partner. For Microsoft we work from implementation experience, and if your project needs a certified Microsoft partner, we tell you." },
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
