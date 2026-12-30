// Decision-focused content for established landing pages. One intent per
// page: do not create separate pages for every keyword synonym.
const guides = {
  "/solutions/erp-solutions-lebanon": {
    heading: "How to choose ERP software for your business",
    items: [
      ["Start with the process, not the number of modules", "Map the order-to-cash, purchase-to-pay and stock workflows first. List the spreadsheets and approvals that must disappear. Compare Zoho, Odoo and your current ERP on the same sample transactions, including returns, partial deliveries and exceptions."],
      ["Compare cloud ERP and total implementation cost", "For a small or medium business, compare subscription costs with configuration, integrations, data migration, training and ongoing support. Check local currency, tax and reporting needs with your accountant before choosing the platform. Do not assume one country's configuration fits every market."],
      ["Plan the move from your existing system", "Agree which balances, customer records, products and transaction history move across, which remain archived, and how your team will reconcile the migration. A pilot with real scenarios and signed user acceptance criteria reduces go-live risk."]
    ],
    links: [["ERP software for SMEs in Lebanon", "/solutions/erp-software-for-smes-lebanon"], ["Data migration services", "/services/zoho-migration"], ["ERP software in Saudi Arabia", "/solutions/erp-software-saudi-arabia"]]
  },
  "/solutions/zoho-crm-implementation": {
    heading: "What a CRM implementation should deliver",
    items: [
      ["Decide how many CRM users you need", "List the salespeople, managers and other staff who need direct access to customer records. Distinguish users who create or update deals from people who only need reports or approvals. Review the appropriate Zoho editions and licence terms before you buy."],
      ["Define a working sales process", "Our discovery starts with lead sources, qualification, account ownership, deal stages and the handover to service or finance. Agree the required fields, permissions, automation rules and reports before development so the CRM reflects your business rather than a generic demo."],
      ["Test the migration and the handover", "Check a sample of migrated accounts, contacts and open deals against the source data. Train users on live scenarios and sign off the workflows in user acceptance testing. Define who handles improvements and support after launch."]
    ],
    links: [["CRM software in Lebanon", "/solutions/crm-software-lebanon"], ["CRM for small teams: Bigin", "/zoho-products/bigin"], ["Data migration services", "/services/zoho-migration"]]
  },
  "/industries/real-estate/real-estate-agencies": {
    heading: "Property portal and real estate CRM integration",
    items: [
      ["Bayut and Property Finder enquiries", "A property enquiry should reach the CRM with its source, listing reference, budget and contact details where the portal supplies them. Assign the lead by project, location or agent, check for duplicates and measure the time to first response."],
      ["Lead capture is different from listing synchronisation", "Receiving enquiries and publishing or updating property listings are separate integration requirements. Before promising a two-way Bayut or Property Finder integration, confirm the account's authorised API or feed access, field mappings and permitted actions with the portal provider."],
      ["From enquiry to site visit and offer", "Keep the buyer's requirements, matching properties, viewing appointments, negotiations and offers on the same record. Managers can then compare source quality, follow-up rates and conversion instead of just counting incoming leads."]
    ],
    links: [["Real estate ERP software", "/solutions/real-estate-erp"], ["WhatsApp and Zoho CRM integration", "/integrations/whatsapp-zoho-integration"], ["Custom Zoho integration", "/services/zoho-integration"]]
  },
  "/solutions/distribution-erp-software": {
    heading: "Van sales software and distribution ERP: what to test",
    items: [
      ["Start with a representative delivery route", "Test stock loaded to one van, orders captured by the representative, deliveries, returns and payments. Decide whether pricing, credit limits and promotions are enforced at the time of order or approved by the office."],
      ["Handle cash, stock and connectivity exceptions", "The route must account for unsold goods, damaged items, differences between cash and receipts, and interrupted mobile connectivity. Agree what happens offline and how records are reconciled before the next route starts."],
      ["Connect field sales to inventory and accounting", "Zoho CRM can manage customers and the sales process; Zoho Inventory and Books can manage stock and finance. Where the standard workflow does not fit van sales, evaluate a tailored Zoho Creator mobile workflow and validate the integration in a pilot."]
    ],
    links: [["Inventory management software", "/solutions/inventory-management-software"], ["Zoho Creator custom applications", "/zoho-products/creator"], ["ERP software and implementation in Lebanon", "/solutions/erp-solutions-lebanon"]]
  },
  "/services/zoho-support": {
    heading: "Annual maintenance contracts for Zoho and business systems",
    items: [
      ["Separate routine support from project work", "An annual maintenance contract can cover agreed technical assistance, incident investigation, configuration fixes and system reviews. New modules, major integrations and migrations should have their own approved scope so the support agreement remains predictable."],
      ["Define the service levels before signing", "Agree the support channels, coverage hours, severity levels, response targets and escalation contacts. Clarify which issues require the software vendor, which your IT team handles, and which are included in CSP4TECH's work."],
      ["Keep a system improvement backlog", "Track recurring incidents, adoption issues, automation changes and data quality problems. Review priorities with your team and record approvals, test results and release notes rather than making uncontrolled changes to production."]
    ],
    links: [["Zoho implementation services", "/solutions/zoho-crm-implementation"], ["Custom Zoho integration", "/services/zoho-integration"], ["Data migration services", "/services/zoho-migration"]]
  },
  "/markets/bahrain": {
    heading: "Zoho implementation for Bahrain and Saudi Arabia",
    items: [
      ["One implementation plan for a multi-country business", "If your teams operate in Bahrain and Saudi Arabia, agree which customers, products and management reports are shared and which financial records and permissions must stay separate. Confirm the country-specific accounting setup before importing transactions."],
      ["Start with the workflows that matter", "Prioritise CRM, finance, inventory or support by business need. For each country, define the required integration, currency, local reporting and user acceptance tests. We scope the implementation and training around these requirements."]
    ],
    links: [["ERP software in Bahrain", "/solutions/erp-software-bahrain"], ["Zoho implementation in Saudi Arabia", "/markets/saudi-arabia"], ["Zoho implementation services", "/solutions/zoho-crm-implementation"]]
  },
  "/markets/uae": {
    heading: "Choosing a Zoho implementation partner in the UAE",
    items: [
      ["Ask for a UAE-specific implementation scope", "A useful proposal separates CRM and ERP configuration from licences, migration, integrations, training and ongoing support. Check which business entities, currencies, tax and reporting requirements will be tested with your finance team."],
      ["Validate the sales-to-finance handover", "Use one real quotation, order, invoice, payment and return as acceptance scenarios. Agree how the sales team passes approved deals to finance, who can edit records, and which reports managers need across branches."]
    ],
    links: [["CRM software in the UAE", "/solutions/crm-software-uae"], ["ERP software in the UAE", "/solutions/erp-software-uae"], ["Zoho Books in the UAE", "/solutions/zoho-books-uae"]]
  },
  "/services/zoho-implementation": {
    heading: "How to compare Zoho implementation proposals",
    items: [
      ["Separate licences from the implementation scope", "Ask each partner to list the apps, user licences, configuration, integration, migration and training separately. Compare these against your actual business requirements, not just the number of apps included."],
      ["Define acceptance criteria before development", "Agree on a business requirements document, the workflows in scope, sample transactions and who will approve user acceptance testing (UAT). Define how changes to scope are estimated and approved."],
      ["Review relevant project experience", "Look for projects with comparable processes rather than only a similar industry. For example, Areeba needed CRM for distinct business units and merchant onboarding; Morocco Welcome combined travel operations with customer records and invoicing. Review those workflows with your implementation team."],
    ],
    links: [["How to choose a Zoho partner", "/blog/how-to-choose-a-zoho-partner"], ["Areeba CRM case study", "/case-studies/areeba"], ["Morocco Welcome case study", "/case-studies/morocco-welcome"]]
  },
  "/services/zoho-consulting": {
    heading: "Zoho consulting: decide where to start",
    items: [
      ["CRM or a lighter sales pipeline?", "For a small team with one simple pipeline, Bigin may cover the essentials. Choose Zoho CRM when you need more complex modules, permissions, multiple processes or more advanced integrations. Confirm the features against your chosen edition."],
      ["One application or Zoho One?", "Map each department to the tools it uses today. If sales, finance, support and HR need connected workflows, compare Zoho One with individual subscriptions. Start with the highest-priority process; plan the other applications around shared data, permissions and adoption."],
      ["Replace an existing ERP or integrate it?", "An existing accounting or inventory system may remain the system of record while Zoho handles sales or customer service. Before deciding, assess data ownership, available APIs, reconciliation, reporting and the cost of maintaining an integration."],
    ],
    links: [["Bigin for small sales teams", "/zoho-products/bigin"], ["Zoho ERP solutions", "/solutions/zoho-erp"], ["Compare Zoho implementation proposals", "/services/zoho-implementation"]]
  },
  "/services/zoho-migration": {
    heading: "Zoho CRM migration services: acceptance checklist",
    items: [
      ["Map records and relationships", "Before moving from Salesforce, HubSpot or spreadsheets, define how accounts, contacts, leads, deals and their relationships map to Zoho CRM. Agree which custom fields, attachments, activities and history can be imported and which need an archive."],
      ["Resolve duplicates and preserve responsibilities", "Define matching rules for customer records, record owners, access permissions, currencies and required values. Run a sample import before loading the full dataset. Review exceptions with the business team rather than silently discarding records."],
      ["Reconcile and agree the cutover", "Compare record counts and a sample of linked records against the source. Test reports, automations and integrations with the migrated data. Agree on the final data freeze, backups, validation sign-off and rollback plan before switching systems."],
    ],
    links: [["CRM implementation services", "/solutions/zoho-crm-implementation"], ["Custom system integrations", "/services/zoho-integration"], ["Ongoing Zoho support", "/services/zoho-support"]]
  },
  "/services/zoho-customization": {
    heading: "Zoho CRM customization: what your team should test",
    items: [
      ["Different sales processes and permissions", "Define the stages, required fields and access rules for each business unit. Test whether one user sees only the records appropriate for their role and whether managers have the reporting visibility they need. Areeba is an example of a CRM deployment for multiple business units."],
      ["Pricing, approvals and custom applications", "For a custom quotation workflow, test the pricing calculation, exception approvals and what is recorded after approval. Consider Creator when the workflow needs a purpose-built application; Atelier33 illustrates the combination of CRM and custom applications."],
      ["Reliable integrations and automation", "Agree what happens when an integration is unavailable or a transaction is sent twice. Include retry behavior, error notifications, permissions and maintenance ownership in the acceptance tests. Document custom Deluge logic and configuration for future changes."],
    ],
    links: [["Areeba CRM case study", "/case-studies/areeba"], ["Atelier33 case study", "/case-studies/atelier33"], ["Zoho Creator development", "/zoho-products/creator"]]
  },
  "/zoho-products/creator": {
    heading: "When to build a low-code ERP on Zoho Creator",
    items: [
      ["Keep standard apps for standard processes", "Zoho Books, Inventory and CRM already cover many common business needs. Use Creator for workflows that genuinely require a custom data model, approvals, portals or mobile forms. An ERP built around Creator still needs clear responsibility for accounting, inventory and master data."],
      ["Build around a real operational workflow", "A project-based business may need supplier quotations, project costing and approval workflows that do not fit a standard sales pipeline. Atelier33 is a CSP4TECH example combining CRM, custom applications and accounting. Start with one representative transaction and validate it end to end."],
      ["Design the system boundaries before coding", "Agree where customer, product and financial records are maintained, what information is exchanged with other apps and which users may access it. Test permissions, sync failures, reporting and the handover to administrators in a pilot before scaling the application."],
    ],
    links: [["Zoho ERP solutions", "/solutions/zoho-erp"], ["Zoho customization services", "/services/zoho-customization"], ["Atelier33 case study", "/case-studies/atelier33"]]
  },
};
// Keep established pages and add decision-specific headings and buying guides.
const vendor = require("../data/vendor2027");
for (const [route, guide] of Object.entries(vendor.guides)) {
  if (guides[route]) throw new Error("Duplicate buyer guide route: " + route);
  guides[route] = guide;
}
for (const [route, links] of Object.entries(vendor.additions)) {
  if (!guides[route]) throw new Error("Missing existing buyer guide: " + route);
  for (const link of links) {
    if (!guides[route].links.some(([, href]) => href === link[1])) guides[route].links.push(link);
  }
}
// Decision-focused copy for overview pages, rather than filler text.
Object.assign(guides, {
  "/ecosystem": {
    "heading": "Plan your business software integrations",
    "items": [
      [
        "Decide which system owns each record",
        "Before connecting CRM, accounting, e-commerce and messaging, agree which system manages customers, products, orders and financial transactions. Map the fields, unique identifiers and update directions. Avoid creating competing versions of financial or customer information."
      ],
      [
        "Test the connection before launch",
        "Use authorized APIs or connectors and confirm available features with the providers. Demonstrate a normal transaction, duplicate delivery and failed synchronization. Agree retry behavior, permissions, error visibility and the team responsible for support."
      ]
    ],
    "links": [
      [
        "Explore integration services",
        "/integrations"
      ],
      [
        "2027 business software buying guide for MENA",
        "/blog/business-software-buying-guide-mena"
      ]
    ]
  },
  "/platforms": {
    "heading": "Compare business software platforms by operational fit",
    "items": [
      [
        "Keep or replace your current system?",
        "Begin with a shared requirements list. A working finance system may only need CRM or operational integration, while disconnected stock and accounts may justify a wider ERP project. Compare the cost of change, integrations, data migration and future administration using the same sample transactions."
      ],
      [
        "Evaluate platform and implementation scope separately",
        "Ask which edition, localization and extensions are needed. Review security, data ownership, user acceptance criteria and training before signing. CSP4TECH is a Zoho Authorized Partner; our work with other platforms is implementation experience, not a claim of vendor accreditation."
      ]
    ],
    "links": [
      [
        "2027 business software buying guide for MENA",
        "/blog/business-software-buying-guide-mena"
      ],
      [
        "Request a business software consultation",
        "/contact-us"
      ]
    ]
  },
  "/partnerships": {
    "heading": "What to check when choosing an implementation provider",
    "items": [
      [
        "Verify credentials with the issuing organization",
        "Confirm a claimed partnership in the software vendor's directory or through the vendor directly. Ask for the scope of relevant certifications and specific implementation experience. A credential and practical experience are different forms of evidence, and neither replaces a project demonstration."
      ],
      [
        "Ask how the project will be delivered",
        "Review the discovery, requirements documentation, migration, testing, user training and post-launch support plan. Request relevant case studies and agree on who is responsible for system administration and future improvements."
      ]
    ],
    "links": [
      [
        "Client implementation case studies",
        "/case-studies"
      ],
      [
        "Request a business software consultation",
        "/contact-us"
      ]
    ]
  }
});
const esc = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function buyerGuide(pagePath) {
  const g = guides[pagePath.replace(/(.)\/$/, "$1")];
  if (!g) return "";
  return `<section><div class="container"><div class="section-head"><h2>${esc(g.heading)}</h2></div><div class="grid-2">${g.items.map(([heading, content]) => `<div><h3>${esc(heading)}</h3><p>${esc(content)}</p></div>`).join("")}</div><div class="related-products">${g.links.map(([name, href]) => `<a href="${esc(href)}">${esc(name)}</a>`).join("")}</div></div></section>`;
}
module.exports = { buyerGuide, guides };
