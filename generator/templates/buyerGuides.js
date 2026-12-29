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
};
const esc = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function buyerGuide(pagePath) {
  const g = guides[pagePath.replace(/(.)\/$/, "$1")];
  if (!g) return "";
  return `<section><div class="container"><div class="section-head"><h2>${esc(g.heading)}</h2></div><div class="grid-2">${g.items.map(([heading, content]) => `<div><h3>${esc(heading)}</h3><p>${esc(content)}</p></div>`).join("")}</div><div class="related-products">${g.links.map(([name, href]) => `<a href="${esc(href)}">${esc(name)}</a>`).join("")}</div></div></section>`;
}
module.exports = { buyerGuide, guides };
