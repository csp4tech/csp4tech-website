// /platforms/microsoft: the page the Solutions menu opens for Microsoft.
// Rewritten 28 Dec 2026. Never claim a Microsoft partnership or certification,
// never say we sell Microsoft licences. Questions live in platformsDeep.js.
const { sizeAttrs } = require("../lib/imageSize");
const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const CHECK = '<span class="check"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';

const TOOLS = [
  ["Dynamics 365 Business Central", '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 13h3M8 16.5h3M15 13h2M15 16.5h2"/>', "The ERP for small and medium companies: finance, purchasing, sales, stock and projects in one system."],
  ["Dynamics 365 Sales and Customer Service", '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>', "The CRM side: leads, deals, quotations and service cases, connected to Outlook and Teams."],
  ["Power Apps", '<rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M10 7h4M10 11h4M11 18h2"/>', "Business apps for the work the standard screens do not cover, on a computer or a phone."],
  ["Power Automate", '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 3 3v6.5M15.5 18H9a3 3 0 0 1-3-3V8.5"/>', "Approvals, notifications and repeated steps that run without anyone copying data by hand."],
  ["Power BI", '<path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/>', "Reports and dashboards that show sales, stock and cash from your own systems."],
  ["Microsoft 365", '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>', "Outlook, Teams and SharePoint set up for your company, with the right access for each person."],
];

const STEPS = [
  ["We review", "We look at how you work today, which Microsoft licences you already have and what your teams avoid using."],
  ["We plan", "You receive a written scope: what we set up, what we leave out and the dates."],
  ["We set it up", "Accounts, VAT, currencies, permissions and approvals first, then purchasing, stock and sales."],
  ["We move your data", "We clean your customers, suppliers, items and balances, and test the import before the final one."],
  ["We train and support", "Your team learns on its own data, in Arabic or English, and we stay available after the start."],
];

const FITS = ["Your team already works in Outlook, Excel and Teams every day.", "You need full accounting with purchasing, stock and projects.", "You want reports in Power BI and approvals inside Teams.", "Your IT team already manages a Microsoft account."];
const OTHER = [
  ["Zoho", "/zoho-products/", "When sales and WhatsApp come first, or you want many apps for one price per person."],
  ["Odoo", "/odoo/", "When you manufacture, or you need to change the system deeply for your process."],
];

module.exports = (platform) => `
  <section class="product-hero ms-hero">
    <div class="container two-col">
      <div>
        <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/solutions/">Solutions</a><span>/</span>Microsoft</p>
        <img src="/images/platform-logos/${platform.logo}" alt="" class="platform-hero-icon"${sizeAttrs(`platform-logos/${platform.logo}`)}>
        <h1>Microsoft Dynamics 365 and Power Platform Implementation</h1>
        <p class="lead">We set up Business Central, Dynamics 365 and the Power Platform for companies in Lebanon, Saudi Arabia, the UAE and across the MENA region, in Arabic and English.</p>
        <div class="hero-actions" style="justify-content:flex-start;">
          <a href="/contact-us" class="btn btn-primary">Book a Free Consultation</a>
          <a href="/solutions/microsoft-dynamics-365-services" class="btn btn-ghost">See Business Central</a>
        </div>
      </div>
      <figure class="ms-shot"><img src="/images/home/solutions/bc.webp" alt="Example of a Business Central screen with sample data" width="760" height="600" decoding="async"><figcaption>Example screen with sample data</figcaption></figure>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head"><h2>What we set up with Microsoft</h2><p>Start with one part and add the others when you need them.</p></div>
      <div class="grid ms-tools">
        ${TOOLS.map(([t, i, p]) => `<div class="card"><div class="icon">${svg(i)}</div><h3>${t}</h3><p>${p}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container two-col ms-bc">
      <div>
        <h2>Business Central for your finance, stock and sales</h2>
        <p>Business Central replaces separate accounting, stock and sales files with one system. An order updates the stock, the invoice reaches the accounts, and the manager sees the result the same day.</p>
        <p>We agree on your chart of accounts, your tax and your currencies before the first entry, so your accountant can trust the numbers from the first month.</p>
        <a href="/solutions/microsoft-dynamics-365-services" class="btn btn-ghost">More about Business Central</a>
      </div>
      <ul class="feature-list">
        ${["Accounts, VAT and more than one currency", "Purchase orders with approvals", "Stock in several warehouses", "Quotations, orders and invoices", "Projects with their costs and income", "Work with Excel and Outlook from the same screens"].map((x) => `<li>${CHECK}${x}</li>`).join("")}
      </ul>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head"><h2>How we work on a Microsoft project</h2></div>
      <ol class="ms-steps">${STEPS.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="section-alt">
    <div class="container two-col" style="align-items:start;">
      <div>
        <h2>Is Microsoft right for your company?</h2>
        <p>It is a good choice in these cases:</p>
        <ul class="feature-list">${FITS.map((x) => `<li>${CHECK}${x}</li>`).join("")}</ul>
      </div>
      <div>
        <h3 class="ms-or">Another system may fit you better</h3>
        ${OTHER.map(([n, h, p]) => `<a class="ms-other" href="${h}"><b>${n}</b><span>${p}</span></a>`).join("")}
        <p class="ms-note">We work with all three systems, so we can compare them for your company. Our official partnership is with Zoho. For Microsoft we work from implementation experience, and you buy the licences from Microsoft or your reseller.</p>
      </div>
    </div>
  </section>

  <section>
    <div class="container faq" style="max-width:760px;">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;"><h2>Questions about Microsoft Dynamics 365</h2></div>
      ${platform.deep.faqs.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Planning a Microsoft project?</h2>
        <p>Tell us what you use today and what you need. The first consultation is free.</p>
        <a href="/contact-us" class="btn btn-accent">Book a Free Consultation</a>
      </div>
    </div>
  </section>`;
