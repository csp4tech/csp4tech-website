// The site's main structure, in one place: the header, the phone menu and the
// footer all read it, so they can never disagree.
const sectors = require("./sectors");

const SOLUTIONS = [
  { name: "ERP", href: "/solutions/erp-solutions-lebanon", icon: "logos/one.png", shot: "erp", text: "Sales, purchasing, stock, accounting and HR in one system, with VAT and more than one currency." },
  { name: "CRM", href: "/solutions/crm-software-lebanon", icon: "logos/crm.svg", shot: "crm", text: "Every lead, call, quote and WhatsApp message in one place, so your sales team always knows the next step." },
  { name: "Accounting", title: "Accounting across MENA", href: "/solutions/accounting-mena", icon: "logos/books.svg", shot: "accounting", text: "We set up your accounting for the tax and currency rules of your country, across the MENA region." },
  { name: "HR and Payroll", href: "/solutions/payroll-software-lebanon", icon: "logos/people.svg", shot: "hr", text: "Attendance, leave, employee files and salaries, following the rules of each country you work in." },
  { name: "Inventory", href: "/solutions/inventory-management-software", icon: "logos/inventory.svg", shot: "inventory", text: "See the stock in each warehouse, the items running low and the orders still to deliver." },
  { name: "AI and Apps", href: "/ai-apps/", icon: "logos/zia.svg", shot: "ai", text: "AI agents, chatbots and custom web and mobile apps, connected to the systems you already use." },
  { name: "Odoo", href: "/odoo/", icon: "platform-logos/odoo-mark.svg", shot: "odoo", text: "Odoo CRM, sales, stock, manufacturing and accounting, set up from start to finish." },
  { name: "Business Central", href: "/solutions/microsoft-dynamics-365-services", icon: "platform-logos/microsoft.svg", shot: "bc", text: "Microsoft Dynamics 365 Business Central for finance, supply chain and operations." },
];

const NAV = [
  {
    name: "Solutions", href: "/solutions/", wide: true,
    items: SOLUTIONS.filter((s) => !["Odoo", "Business Central"].includes(s.name)),
    // The systems we implement: every Zoho app by group, the Odoo apps and
    // Microsoft, as on the site before 26 Dec (asked by the owner, 28 Dec 2026).
    // Never call this "partners": CSP4TECH is an official partner of Zoho only.
    // layout.js fills in the Zoho and Odoo lists from their data files.
    systems: {
      title: "Systems we implement",
      items: [
        { id: "zoho", name: "Zoho", href: "/zoho-products/", icon: "logos/one.png", all: "All Zoho apps" },
        { id: "odoo", name: "Odoo", href: "/odoo/", icon: "platform-logos/odoo-mark.svg", all: "More about Odoo", text: "Odoo CRM, sales, stock, manufacturing and accounting, set up from start to finish." },
        { id: "microsoft", name: "Microsoft", href: "/platforms/microsoft", icon: "platform-logos/microsoft.svg", all: "More about Microsoft", text: "Microsoft Dynamics 365 Business Central for finance, supply chain and operations.", links: [
          { name: "Business Central", href: "/solutions/microsoft-dynamics-365-services", icon: "platform-logos/microsoft.svg" },
          { name: "Dynamics 365 and Power Platform", href: "/platforms/microsoft", icon: "platform-logos/microsoft.svg" },
          { name: "Microsoft 365 with Zoho", href: "/integrations/google-workspace-microsoft-365-zoho", icon: "platform-logos/microsoft.svg" },
          { name: "Zoho or Dynamics 365? A comparison", href: "/blog/zoho-vs-microsoft-dynamics-365", icon: "platform-logos/microsoft.svg" },
        ] },
      ],
    },
    foot: [["All solutions", "/solutions/"]],
  },
  {
    name: "Ecosystem", href: "/ecosystem", wide: true,
    items: [
      { name: "Zoho", href: "/zoho-products/", icon: "logos/one.png" },
      { name: "WhatsApp", href: "/integrations/whatsapp-zoho-integration", icon: "integration-logos/whatsapp.svg" },
      { name: "Odoo", href: "/odoo/", icon: "platform-logos/odoo-mark.svg" },
      { name: "Shopify", href: "/integrations/shopify-zoho-integration", icon: "platform-logos/shopify.svg" },
      { name: "Microsoft Dynamics", href: "/solutions/microsoft-dynamics-365-services", icon: "platform-logos/microsoft.svg" },
      { name: "Online payments", href: "/integrations/payment-gateway-zoho-integration", icon: "logos/checkout.png" },
      { name: "AI assistants", href: "/ai-apps/", icon: "integration-logos/claude.svg" },
      { name: "Google and Office", href: "/integrations/google-workspace-microsoft-365-zoho", icon: "integration-logos/google.svg" },
    ],
    foot: [["See the whole ecosystem", "/ecosystem"], ["All connections", "/integrations/"]],
  },
  {
    name: "Services", href: "/services/",
    items: [
      { name: "Implementation", href: "/services/zoho-implementation" },
      { name: "Migration", href: "/services/zoho-migration" },
      { name: "Training", href: "/services/zoho-training" },
      { name: "Support", href: "/services/zoho-support" },
      { name: "Licences", href: "/services/zoho-licenses" },
    ],
    foot: [["All services", "/services/"]],
  },
  {
    name: "Industries", href: "/industries/",
    items: sectors.map((s) => ({ name: s.name, href: s.href })),
    foot: [["See all sectors", "/industries/"]],
  },
  { name: "Clients", href: "/clients", items: [{ name: "Client list", href: "/clients" }, { name: "Success stories", href: "/case-studies/" }] },
  { name: "Resources", href: "/blog/", items: [{ name: "Blog", href: "/blog/" }, { name: "FAQ", href: "/faq" }, { name: "Compare", href: "/compare/" }] },
  { name: "About Us", href: "/about", items: [{ name: "Company", href: "/about" }, { name: "Partnerships", href: "/partnerships" }, { name: "Locations", href: "/locations" }, { name: "Contact", href: "/contact-us" }] },
];

const FOOTER = [
  ["Company", [["About Us", "/about"], ["Clients", "/clients"], ["Partnerships", "/partnerships"], ["Locations", "/locations"], ["Contact", "/contact-us"]]],
  ["Solutions", [["ERP", "/solutions/erp-solutions-lebanon"], ["CRM", "/solutions/crm-software-lebanon"], ["Accounting", "/solutions/accounting-mena"], ["HR and Payroll", "/solutions/payroll-software-lebanon"], ["All solutions", "/solutions/"]]],
  ["Resources", [["Blog", "/blog/"], ["FAQ", "/faq"], ["Compare", "/compare/"], ["All services", "/services/"], ["All industries", "/industries/"]]],
];

module.exports = { NAV, FOOTER, SOLUTIONS };
