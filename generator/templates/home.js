// Homepage, December 2026: nine clear sections, one job each. Everything that
// used to repeat here (app grids, Odoo and CRM showcases, services, reviews,
// blog) lives on its own page and is reached from the menu. The owner asked for
// a short FAQ here on 28 Dec; the full list stays on /faq.
const homeHero = require("./homeHero");
const aiSection = require("./aiSection");
const config = require("../data/config");
const sectorArch = require("./sectorArch");
const ICONS = require("../data/industryIcons");
const { SOLUTIONS } = require("../data/mainNav");
const { sizeAttrs } = require("../lib/imageSize");

const svg = (d, s = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

const about = () => `
  <section class="ab">
    <div class="ab-art"><i></i><i></i><i></i><img class="ab-bg" src="/images/hero/about-circle-1600.webp" srcset="/images/hero/about-circle-1000.webp 1000w, /images/hero/about-circle-1600.webp 1600w, /images/hero/about-circle-2400.webp 2400w" sizes="100vw" alt="Illustration of a team seen from above, standing in a circle and joining two pieces together" width="1600" height="900" loading="lazy" decoding="async"></div>
    <div class="container">
      <div class="ab-in">
        <p class="ab-label">About us</p>
        <h2>ERP company and Zoho partner in Lebanon, Saudi Arabia and the UAE</h2>
        <p>CSP4TECH is a <a href="/lebanon">Zoho partner in Lebanon</a> and a technology company serving businesses in <a href="/markets/saudi-arabia">Saudi Arabia</a> and <a href="/markets/uae">the UAE</a>, and across the MENA region. Since ${config.stats.founded}, we have delivered more than ${config.stats.projectsDelivered.replace("+", "")} projects, in Arabic and English.</p>
        <p>Our work covers four areas: ERP and CRM, accounting and HR, AI and custom applications, and training and support. We serve companies of every size, and we set up each system around the way the client works.</p>
        <p>We choose the platform that fits you: Zoho, Odoo or Microsoft Dynamics 365 Business Central. We are certified to ISO 9001 and ISO 27001, we are a Zoho Authorized Partner, and we were named Zoho Emerging Partner for Lebanon in the 2024 Zoho Partner Awards.</p>
        <p>We know the region well: companies that work in more than one currency, tax and payroll rules that change from country to country, and teams that work in Arabic and English. Our consultants stay with you from the first meeting to daily use.</p>
        <div class="ab-actions">
          <a href="/about" class="btn ab-main">About our company</a>
          <a href="/markets" class="ab-link">See the countries we serve</a>
        </div>
      </div>
    </div>
  </section>`;

// The cards stand on the outside of a circle and turn slowly: the middle one
// is in front and the others turn to the back (owner's photo, 28 Dec). The ring script is in main.js.
const SOLUTION_SCREEN_ALTS = {
  "erp": "Illustrative Zoho One app launcher and order-to-payment workflow",
  "crm": "Illustrative Zoho CRM deal board with qualification, proposal and negotiation stages",
  "accounting": "Example accounting report showing sales by branch in Saudi Arabia, the UAE and Lebanon",
  "hr": "Example Zoho People dashboard with attendance, work schedule and leave balances",
  "inventory": "Example Zoho Inventory dashboard with sales activity, low stock and top-selling items",
  "ai": "Illustrative AI assistant retrieving overdue invoice information and preparing WhatsApp reminders",
  "odoo": "Example Odoo Inventory overview with receipts, deliveries, transfers and manufacturing",
  "bc": "Example Dynamics 365 Business Central role centre showing sales, overdue invoices and orders"
};

const solutions = () => `
  <section class="sol">
    <div class="container sol-head"><h2>Our solutions</h2></div>
    <div class="rg rs" data-ring="front">
      <div class="rg-view" role="group" aria-label="Our solutions"><ul class="rg-track">
        ${SOLUTIONS.map((s) => `<li class="rg-item"><a class="sol-card" href="${s.href}" draggable="false">
          <img src="/images/home/solutions/${s.shot}.webp" alt="${SOLUTION_SCREEN_ALTS[s.shot] || ""}" width="760" height="600" loading="lazy" decoding="async" draggable="false">
          <span class="sol-panel">
            <span class="sol-name"><span class="sol-logo"><img src="/images/${s.icon}" alt="" width="28" height="28" loading="lazy" decoding="async" draggable="false"></span><h3>${s.title || s.name}</h3></span>
            <span class="sol-more"><span><p>${s.text}</p><b class="btn">Read more</b></span></span>
          </span>
        </a></li>`).join("")}
      </ul></div>
      <div class="rg-nav" hidden><button type="button" data-ring-go="-1" aria-label="Previous solutions">${svg('<path d="M15 5l-7 7 7 7"/>', 20)}</button><button type="button" data-ring-stop aria-label="Stop the movement"><i></i></button><button type="button" data-ring-go="1" aria-label="More solutions">${svg('<path d="M9 5l7 7-7 7"/>', 20)}</button></div>
    </div>
    <p class="container sol-note">Example screens with sample data.</p>
  </section>`;

// The main products of each system, by name (asked by the owner, 2 Jan 2027).
// Short on purpose: the full lists are in the Solutions menu. CSP4TECH is an
// official partner of Zoho only, so Odoo and Microsoft say "experience".
// A <div>, not a <section>: the band colours count the sections of the page.
const SYSTEMS = [
  { name: "Zoho", logo: '<img src="/images/zoho-logo.png" alt="Zoho" width="261" height="114" loading="lazy" decoding="async">', status: "Zoho Authorized Partner", href: "/zoho-products/", all: "See all Zoho products", apps: [
    ["Zoho One", "All the apps together", "logos/one.png", "/zoho-products/one"],
    ["Zoho CRM", "Leads and deals", "logos/crm.svg", "/zoho-products/crm"],
    ["Zoho Books", "Accounting and VAT", "logos/books.svg", "/zoho-products/books"],
    ["Zoho Inventory", "Stock and orders", "logos/inventory.svg", "/zoho-products/inventory"],
    ["Zoho People", "Attendance and leave", "logos/people.svg", "/zoho-products/people"],
    ["Zoho Creator", "Custom applications", "logos/creator.svg", "/zoho-products/creator"],
    ["Zoho Desk", "Customer support", "logos/desk.svg", "/zoho-products/desk"],
    ["Zoho Analytics", "Reports and dashboards", "logos/analytics.svg", "/zoho-products/analytics"],
  ] },
  { name: "Odoo", logo: '<img src="/images/platform-logos/odoo.svg" alt="Odoo" width="240" height="76" loading="lazy" decoding="async">', status: "Implementation experience", href: "/odoo/", all: "See all Odoo apps", apps: [
    ["Odoo Sales", "Quotations and orders", "platform-logos/odoo-app-sales.svg", "/odoo/sales"],
    ["Odoo Inventory", "Warehouses and transfers", "platform-logos/odoo-app-inventory.svg", "/odoo/inventory"],
    ["Odoo Accounting", "Invoices and payments", "platform-logos/odoo-app-accounting.svg", "/odoo/accounting"],
    ["Odoo Manufacturing", "Production and costs", "platform-logos/odoo-app-manufacturing.svg", "/odoo/manufacturing"],
    ["Odoo Employees", "Employee files", "platform-logos/odoo-app-employees.svg", "/odoo/employees"],
    ["Odoo Payroll", "Salaries and payslips", "platform-logos/odoo-app-payroll.png", "/odoo/payroll"],
  ] },
  { name: "Microsoft", logo: '<img src="/images/platform-logos/microsoft.svg" alt="" width="30" height="30" loading="lazy" decoding="async">Microsoft', status: "Implementation experience", apps: [
    ["Dynamics 365 Business Central", "Finance, supply chain and operations", "platform-logos/microsoft.svg", "/solutions/microsoft-dynamics-365-services"],
  ] },
];
const systems = () => `
  <div class="sy">
    <div class="container">
      <div class="section-head"><h2>Systems we implement</h2><p>Choose a product to see what it does and how we set it up.</p></div>
      ${SYSTEMS.map((x) => `<div class="sy-row">
        <div class="sy-id"><h3 class="sy-${x.name.toLowerCase()}">${x.logo}</h3><p>${x.status}</p>${x.all ? `<a href="${x.href}">${x.all}</a>` : ""}</div>
        <ul>${x.apps.map(([n, t, f, h]) => `<li><a href="${h}"><span class="sy-ic"><img src="/images/${f}" alt="" width="34" height="34" loading="lazy" decoding="async"></span><span><b>${n}</b><small>${t}</small></span></a></li>`).join("")}</ul>
      </div>`).join("")}
    </div>
  </div>`;

// Small on purpose: one line of round logos that loops. The full map is /ecosystem.
// Logos name the tools only; no partnership is claimed.
const TOOLS = [
  ["WhatsApp", "integration-logos/whatsapp.svg", "/integrations/whatsapp-zoho-integration"],
  ["Instagram", "integration-logos/instagram.svg", "/integrations/whatsapp-zoho-integration"],
  ["Facebook", "integration-logos/facebook.svg", "/integrations/whatsapp-zoho-integration"],
  ["SAP", "integration-logos/sap.svg", "/integrations/zoho-api-integration"],
  ["Shopify", "platform-logos/shopify.svg", "/integrations/shopify-zoho-integration"],
  ["WooCommerce", "integration-logos/woocommerce.svg", "/integrations/shopify-zoho-integration"],
  ["Google Workspace", "integration-logos/google.svg", "/integrations/google-workspace-microsoft-365-zoho"],
  ["Microsoft 365", "platform-logos/microsoft.svg", "/integrations/google-workspace-microsoft-365-zoho"],
  ["Stripe", "integration-logos/stripe.svg", "/integrations/payment-gateway-zoho-integration"],
  ["Slack", "integration-logos/slack.svg", "/integrations/google-workspace-microsoft-365-zoho"],
  ["Claude", "integration-logos/claude.svg", "/ai-apps/"],
  ["ChatGPT", "integration-logos/openai.svg", "/ai-apps/"],
];
const connects = () => {
  const list = (dup) => `<ul${dup ? ' aria-hidden="true"' : ""}>${TOOLS.map(([n, f, h]) => `<li><a href="${h}"${dup ? ' tabindex="-1"' : ""}><span><img src="/images/${f}" alt="" fetchpriority="low" decoding="async"></span>${n}</a></li>`).join("")}</ul>`;
  return `
  <section class="con">
    <div class="container">
      <div class="section-head"><h2>Connected to the tools you already use</h2><p>We connect WhatsApp, social media, SAP, your online shop and your email to your business system.</p></div>
      <div class="con-line"><div class="con-track">${list()}${list(true)}</div></div>
      <p class="center-link"><a href="/ecosystem">See all integrations</a></p>
    </div>
  </section>`;
};

const WHY = [
  ['<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>', "We start with your business", "We learn how your company works before we recommend any software."],
  ['<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', "Set up for your market", "Currencies, VAT, payroll and e-invoicing follow the rules of your country."],
  ['<path d="M3 6h7a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H3zM21 6h-5a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h6z"/>', "Training in Arabic or English", "Your team learns on your own system, in the language they prefer."],
  ['<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/>', "Support after launch", "The team that built your system continues to support you."],
];
const why = () => `
  <section class="section-alt">
    <div class="container">
      <div class="section-head"><h2>Why companies choose CSP4TECH</h2></div>
      <ul class="why">${WHY.map(([d, t, p]) => `<li>${svg(d, 30)}<h3>${t}</h3><p>${p}</p></li>`).join("")}</ul>
    </div>
  </section>`;

const sectorTiles = () => sectorArch((k) => svg(ICONS[k], 28));

const clients = () => {
  const all = config.trustedByClients;
  const half = Math.ceil(all.length / 2);
  const logo = (c, dup) => `<div class="trusted-logo${dup ? " trusted-dup" : ""}"${dup ? ' aria-hidden="true"' : ""}><img src="/images/clients/${c.file}" alt="${dup ? "" : c.name}"${sizeAttrs(`clients/${c.file}`)} loading="lazy"></div>`;
  const row = (list, second) => `<div class="trusted-marquee${second ? " trusted-marquee-2" : ""}"><div class="trusted-track">${list.map((c) => logo(c)).join("")}${list.map((c) => logo(c, true)).join("")}</div></div>`;
  return `
  <section>
    <div class="container">
      <div class="section-head"><h2>Our clients</h2><p>Companies across the Middle East and North Africa use systems we delivered.</p></div>
      ${row(all.slice(0, half), false)}${row(all.slice(half), true)}
      <p class="center-link"><a href="/clients" class="btn btn-primary">View all clients</a><a href="/case-studies/">Read success stories</a></p>
    </div>
  </section>`;
};

const HOME_FAQ = [
  ["Which countries do you work in?", 'We serve companies in Lebanon, Saudi Arabia, the UAE and across the MENA region. We run projects online, and visits can be arranged. <a href="/markets">See the countries we serve</a>'],
  ["Which system is right for us: Zoho, Odoo or Business Central?", "It depends on how your company works, how many people will use the system and what you need it to do. We learn about your business first, then recommend the platform that fits and explain why."],
  ["How much does a project cost?", "The cost depends on the apps, the number of users, the data to move and the connections to other systems. After a free consultation, we send a written scope with a fixed fee, so you know the cost before you start."],
  ["How long does it take?", "Most projects take 6 to 12 weeks. The time depends on the number of apps, your data and how quickly decisions are made."],
  ["Does the system work in Arabic?", "Yes. Zoho works in Arabic and English, and each user chooses the language. Invoices can be in Arabic too. We also train your team in Arabic or English."],
  ["Can you move our data from Excel or another system?", "Yes. We prepare and import your customers, items, open invoices and balances. You check the data with us before your team starts to use the new system."],
];
const faq = () => `
  <section class="hq section-alt">
    <div class="container hq-in">
      <div class="hq-head">
        <h2>Frequently asked questions</h2>
        <p>Short answers to the questions companies ask us most.</p>
        <a href="/faq" class="btn btn-primary">See all questions</a>
      </div>
      <div class="faq">${HOME_FAQ.map(([q, a], i) => `<details${i ? "" : " open"}><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
    </div>
  </section>`;

const contact = () => `
  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Tell us what you need</h2>
        <p>Tell us how your company works today. We reply within one business day, in Arabic or English, and suggest the next step.</p>
        <a href="/contact-us" class="btn btn-accent" data-open-contact>Book a free consultation</a>
      </div>
    </div>
  </section>`;

module.exports = () => homeHero(config) + sectorTiles() + aiSection() + about() + solutions() + systems() + connects() + why() + clients() + faq() + contact() + '\n  <script src="/js/home.js" defer></script>';
