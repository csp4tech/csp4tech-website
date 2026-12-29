// Contextual links from core product pages to existing country-specific
// solutions, not new duplicate city/country doorway pages.
const routes = {
  crm: [
    ["CRM software in Lebanon", "/solutions/crm-software-lebanon"],
    ["CRM software in Saudi Arabia", "/solutions/crm-software-saudi-arabia"],
    ["CRM software in the UAE", "/solutions/crm-software-uae"],
    ["Zoho implementation in Iraq", "/markets/iraq"],
  ],
  books: [
    ["Zoho Books in Lebanon", "/solutions/zoho-books-lebanon"],
    ["Zoho Books in Saudi Arabia", "/solutions/zoho-books-saudi-arabia"],
    ["Zoho Books in the UAE", "/solutions/zoho-books-uae"],
    ["Accounting across MENA", "/solutions/accounting-mena"],
  ],
  one: [
    ["ERP in Lebanon", "/solutions/erp-solutions-lebanon"],
    ["ERP software in Saudi Arabia", "/solutions/erp-software-saudi-arabia"],
    ["ERP software in the UAE", "/solutions/erp-software-uae"],
    ["ERP software in Iraq", "/solutions/erp-software-iraq"],
    ["ERP software in Qatar", "/solutions/erp-software-qatar"],
    ["ERP software in Kuwait", "/solutions/erp-software-kuwait"],
    ["ERP software in Bahrain", "/solutions/erp-software-bahrain"],
    ["ERP and Zoho in Morocco", "/markets/morocco"],
    ["ERP and Zoho in Nigeria", "/markets/nigeria"],
    ["ERP and Zoho in Kenya", "/markets/kenya"],
    ["ERP and Zoho in Ghana", "/markets/ghana"],
  ],
  people: [
    ["Zoho implementation in Lebanon", "/lebanon"],
    ["Zoho implementation in Saudi Arabia", "/markets/saudi-arabia"],
    ["Zoho implementation in the UAE", "/markets/uae"],
    ["Zoho implementation in Kuwait", "/markets/kuwait"],
  ],
  payroll: [
    ["Lebanon payroll guide", "/lebanon/payroll-guide"],
    ["Payroll software in Saudi Arabia", "/solutions/payroll-software-saudi-arabia"],
    ["Payroll software in the UAE", "/solutions/payroll-software-uae"],
  ],
};

const contextRoutes = {
  "/markets/saudi-arabia": [
    ["CRM software in Saudi Arabia", "/solutions/crm-software-saudi-arabia"],
    ["ERP software in Saudi Arabia", "/solutions/erp-software-saudi-arabia"],
    ["Zoho Books in Saudi Arabia", "/solutions/zoho-books-saudi-arabia"],
    ["Custom Zoho integration", "/services/zoho-integration"],
    ["Zoho CRM implementation", "/solutions/zoho-crm-implementation"],
  ],
  "/markets/oman": [
    ["Zoho CRM implementation", "/solutions/zoho-crm-implementation"],
    ["Accounting across MENA", "/solutions/accounting-mena"],
    ["Custom Zoho integration", "/services/zoho-integration"],
  ],
  "/solutions/manufacturing-erp-software": [
    ["ERP software and implementation in Lebanon", "/solutions/erp-solutions-lebanon"],
    ["Inventory management software", "/solutions/inventory-management-software"],
  ],
  "/solutions/distribution-erp-software": [
    ["ERP software and implementation in Lebanon", "/solutions/erp-solutions-lebanon"],
    ["Inventory management software", "/solutions/inventory-management-software"],
  ],
  "/solutions/retail-erp-solution": [
    ["ERP software and implementation in Lebanon", "/solutions/erp-solutions-lebanon"],
    ["Zoho Books in Lebanon", "/solutions/zoho-books-lebanon"],
  ],
  "/solutions/accounting-erp-software": [
    ["ERP software and implementation in Lebanon", "/solutions/erp-solutions-lebanon"],
    ["Accounting across MENA", "/solutions/accounting-mena"],
  ],
  "/solutions/erp-solutions-lebanon": routes.one.filter(([, href]) => href !== "/solutions/erp-solutions-lebanon"),
  "/solutions/crm-software-lebanon": [
    ["AI CRM in Lebanon", "/solutions/ai-productivity-software"],
    ["Zoho CRM implementation", "/solutions/zoho-crm-implementation"],
  ],
  "/ai-apps/ai-consulting": [
    ["AI CRM in Lebanon", "/solutions/ai-productivity-software"],
    ["Zoho CRM implementation", "/solutions/zoho-crm-implementation"],
  ],
};

function regionalLinks(pagePath) {
  const normalized = pagePath.replace(/(.)\/$/, "$1");
  const product = normalized.match(/^\/zoho-products\/([^/]+)$/);
  const links = product ? routes[product[1]] : contextRoutes[normalized];
  if (!links) return "";
  const heading = product || normalized === "/solutions/erp-solutions-lebanon" ? "Implementation by country" : "Related ERP and CRM solutions";
  const lead = product || normalized === "/solutions/erp-solutions-lebanon" ? "Explore how our Zoho setup, integrations and support adapt to business requirements in your market." : "Explore related implementation options for your business.";

  return `
  <section>
    <div class="container">
      <div class="section-head">
        <h2>${heading}</h2>
        <p>${lead}</p>
      </div>
      <div class="related-products">
        ${links.map(([name, href]) => `<a href="${href}">${name}</a>`).join("")}
        <a href="/markets">See all markets we serve</a>
      </div>
    </div>
  </section>`;
}

module.exports = { regionalLinks, routes, contextRoutes };
