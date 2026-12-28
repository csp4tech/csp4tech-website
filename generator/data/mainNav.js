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
    // The payroll calculator has its own line here (asked by the owner, 28 Dec
    // 2026). It is a free tool, so it is not in SOLUTIONS, which the home page uses.
    items: SOLUTIONS.filter((s) => !["Odoo", "Business Central"].includes(s.name))
      .flatMap((s) => (s.name === "HR and Payroll" ? [s, { name: "Payroll Calculator", href: "/lebanon/payroll-guide", icon: "logos/payroll-calculator.svg" }] : [s])),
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

// The lower part of the footer: one link to every main page, on every page.
// These links were on the site until 26 Dec 2026; the short footer removed them
// and most pages lost nearly all their internal links, so Google saw them as
// less important. Restored on 28 Dec 2026. Do not shorten this list.
const FOOTER_MORE = [
  ["Lebanon", [["Zoho partner in Lebanon", "/lebanon"], ["ERP software", "/solutions/erp-solutions-lebanon"], ["CRM software", "/solutions/crm-software-lebanon"], ["Accounting software", "/solutions/accounting-erp-software"], ["Payroll software", "/solutions/payroll-software-lebanon"], ["Payroll guide", "/lebanon/payroll-guide"], ["HR software", "/solutions/human-resource-software"], ["Inventory software", "/solutions/inventory-management-software"], ["Point of sale", "/solutions/pos-system-lebanon"], ["ERP for small companies", "/solutions/erp-software-for-smes-lebanon"], ["CRM for small business", "/solutions/crm-for-small-business"], ["Zoho Books in Lebanon", "/solutions/zoho-books-lebanon"], ["Zoho One in Lebanon", "/solutions/zoho-one-implementation-lebanon"], ["Zoho pricing", "/solutions/zoho-pricing-lebanon"], ["Zoho in Arabic", "/solutions/zoho-in-arabic"], ["Choosing an ERP company", "/solutions/erp-implementation-companies-lebanon"], ["CRM and ERP together", "/solutions/crm-erp-implementation-lebanon"]]],
  ["Cities in Lebanon", [["Beirut", "/lebanon/zoho-partner-beirut"], ["Baabda and Mount Lebanon", "/lebanon/zoho-partner-baabda"], ["Jounieh and Keserwan", "/lebanon/zoho-partner-jounieh"], ["Byblos (Jbeil)", "/lebanon/zoho-partner-byblos"], ["Tripoli", "/lebanon/zoho-partner-tripoli"], ["Zahle and the Bekaa", "/lebanon/zoho-partner-zahle"], ["Sidon (Saida)", "/lebanon/zoho-partner-sidon"], ["Tyre (Sour)", "/lebanon/zoho-partner-tyre"]]],
  ["Saudi Arabia", [["Zoho partner in Saudi Arabia", "/markets/saudi-arabia"], ["ERP software", "/solutions/erp-software-saudi-arabia"], ["CRM software", "/solutions/crm-software-saudi-arabia"], ["Zoho Books", "/solutions/zoho-books-saudi-arabia"], ["ZATCA e-invoicing", "/solutions/zatca-e-invoicing"], ["Payroll", "/solutions/payroll-software-saudi-arabia"]]],
  ["UAE", [["Zoho partner in the UAE", "/markets/uae"], ["ERP software", "/solutions/erp-software-uae"], ["CRM software", "/solutions/crm-software-uae"], ["Zoho Books", "/solutions/zoho-books-uae"], ["E-invoicing", "/solutions/uae-e-invoicing"], ["Corporate tax", "/solutions/uae-corporate-tax-software"], ["Payroll", "/solutions/payroll-software-uae"]]],
  ["More countries", [["Qatar", "/markets/qatar"], ["Kuwait", "/markets/kuwait"], ["Bahrain", "/markets/bahrain"], ["Oman", "/markets/oman"], ["Iraq", "/markets/iraq"], ["Jordan", "/markets/jordan"], ["Syria", "/markets/syria"], ["Egypt", "/markets/egypt"], ["Morocco", "/markets/morocco"], ["Tunisia", "/markets/tunisia"], ["Algeria", "/markets/algeria"], ["Libya", "/markets/libya"], ["ERP in Qatar", "/solutions/erp-software-qatar"], ["ERP in Kuwait", "/solutions/erp-software-kuwait"], ["ERP in Bahrain", "/solutions/erp-software-bahrain"], ["ERP in Iraq", "/solutions/erp-software-iraq"], ["All countries", "/markets/"]]],
  ["Services", [["Consulting", "/services/zoho-consulting"], ["Implementation", "/services/zoho-implementation"], ["Migration", "/services/zoho-migration"], ["Customization", "/services/zoho-customization"], ["Integration", "/services/zoho-integration"], ["Automation", "/services/zoho-automation"], ["Training", "/services/zoho-training"], ["Support", "/services/zoho-support"], ["Licences", "/services/zoho-licenses"], ["Audit and Repair", "/services/zoho-audit"]]],
  ["Business software", [["Manufacturing", "/solutions/manufacturing-erp-software"], ["Retail", "/solutions/retail-erp-solution"], ["Distribution", "/solutions/distribution-erp-software"], ["Construction", "/solutions/contracting-management-erp"], ["Real Estate", "/solutions/real-estate-erp"], ["Healthcare", "/solutions/healthcare-erp-solution"], ["Education", "/solutions/education-erp-software"], ["Agriculture", "/solutions/agriculture-erp-solution"], ["Non-Profit", "/solutions/erp-solution-non-profit"], ["Purchase Management", "/solutions/purchase-management-software"], ["Attendance", "/solutions/biometric-attendance-software"], ["Visitor Management", "/solutions/visitor-management-system"], ["Fleet and GPS", "/solutions/fleet-management-software"], ["Facility and maintenance", "/solutions/facility-maintenance-management-software"], ["Client Portals", "/solutions/client-portals"], ["Custom CRM", "/solutions/custom-crm-development"], ["Zoho CRM Implementation", "/solutions/zoho-crm-implementation"], ["Zoho ERP", "/solutions/zoho-erp"]]],
  ["CRM by industry", [["Agriculture", "/industries/agriculture"], ["Automotive", "/industries/automotive"], ["Beauty", "/industries/beauty"], ["Construction", "/industries/construction"], ["Education", "/industries/education"], ["Field services", "/industries/field-services"], ["Finance", "/industries/finance"], ["Fitness", "/industries/fitness"], ["Food and Hospitality", "/industries/food-hospitality"], ["Healthcare", "/industries/healthcare"], ["Logistics", "/industries/logistics"], ["Manufacturing", "/industries/manufacturing"], ["Media", "/industries/media"], ["Non-Profit", "/industries/non-profit"], ["Professional Services", "/industries/professional-services"], ["Real Estate", "/industries/real-estate"], ["Retail", "/industries/retail"], ["Technology", "/industries/technology"], ["Travel", "/industries/travel"]]],
  ["AI and Apps", [["AI Agents", "/ai-apps/ai-agent-development"], ["AI Chatbots", "/ai-apps/ai-chatbot-development"], ["WhatsApp AI Agent", "/ai-apps/whatsapp-ai-agent"], ["Voice Agents", "/ai-apps/ai-voice-agents"], ["AI Automation", "/ai-apps/ai-business-automation"], ["Document AI", "/ai-apps/ai-document-processing"], ["AI Consulting", "/ai-apps/ai-consulting"], ["Custom Software", "/ai-apps/custom-software-development"], ["Web Apps", "/ai-apps/web-app-development"], ["Mobile Apps", "/ai-apps/mobile-app-development"], ["Online shops", "/ai-apps/ecommerce-website"], ["IT Staff Augmentation", "/ai-apps/it-staff-augmentation"]]],
  ["Platforms and guides", [["All platforms", "/platforms/"], ["Odoo", "/odoo/"], ["Microsoft", "/platforms/microsoft"], ["Oracle", "/platforms/oracle"], ["Salesforce", "/platforms/salesforce"], ["Shopify", "/platforms/shopify"], ["Zoho Suites", "/zoho-suites"], ["WhatsApp integration", "/integrations/whatsapp-zoho-integration"], ["All integrations", "/integrations/"], ["Compare", "/compare/"], ["Glossary", "/glossary"]]],
];

module.exports = { NAV, FOOTER, FOOTER_MORE, SOLUTIONS };
