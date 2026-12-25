const aiSection = require("./aiSection");
const homeHero = require("./homeHero");
const { sizeAttrs } = require("../lib/imageSize");
const config = require("../data/config");
const faq = require("../data/faq");
const platforms = require("../data/platforms");
const integrations = require("../data/integrations");
const testimonials = require("../data/testimonials");
const industriesSection = require("./industries");
const odooApps = require("../data/odooApps");
const odooTpl = require("./odoo");
const homeLebanonErp = require("./homeLebanonErp");

module.exports = function home(products, blogPosts) {
  // Shown in this order. Payroll gets its own card text below: Zoho Payroll
  // does not cover Lebanon, and the homepage must not suggest it does.
  const featured = ["crm", "books", "inventory", "people", "payroll", "creator", "desk", "analytics"]
    .map((slug) => products.find((p) => p.slug === slug))
    .filter(Boolean);
  const cardText = (p) =>
    p.slug === "payroll"
      ? "Salary runs, deductions and payslips for teams in the Gulf. For Lebanon, we build payroll on Zoho People and Creator."
      : p.tagline;
  const latestPosts = blogPosts.slice(-3).reverse();

  return `
  ${homeHero(config)}
  ${aiSection()}


  <section class="section-modules">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Modules &amp; integrations</span>
        <h2>Every department, one connected system</h2>
        <p>The modules we implement for each team, all sharing one set of customer, product and finance data.</p>
      </div>
      <!-- Departments grid (Dec 2026): modules grouped by the team that uses
           them, then a strip of real logos for the integrations. -->
      ${(() => {
        const ICON = {
  crm: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>',
  erp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  acc: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/></svg>',
  hr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6"/><circle cx="18" cy="17" r="3"/><path d="M18 12v2M18 20v2M13 17h2M21 17h2"/></svg>',
  inv: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8l-9-5-9 5v8l9 5 9-5z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/></svg>',
  pur: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/></svg>',
  pos: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9h18M9 20v-6h6v6"/></svg>',
  mfg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 20h20V9l-6 4V9l-6 4V4H2z"/></svg>',
  rep: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/></svg>',
  proj: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 9h8M8 13h5"/></svg>',
  ticket: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a3 3 0 0 0 0 6v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a3 3 0 0 0 0-6V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M13 5v2M13 11v2M13 17v2"/></svg>',
  fsm: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/></svg>',
  rec: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>',
  exp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></svg>',
  mkt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
  zia: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
  wa: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5z"/></svg>',
  bio: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 11c0 3.5-1 6.5-2.5 9M7 8.5a6 6 0 0 1 10 4.5c0 2.5-.4 5-1.2 7.2M4.5 12a7.5 7.5 0 0 1 13-5.2M15 14c0 1.5-.2 3-.6 4.4"/></svg>',
  einv: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15l2 2 4-4"/></svg>',
  pay: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><circle cx="16" cy="15" r="1.5"/></svg>',
  shop: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/></svg>',
  tel: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  chat: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  sign: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  web: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20"/></svg>',
  mob: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>',
  vis: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17a3.5 3.5 0 0 1 7 0M15 9h3M15 13h3"/></svg>',
  mig: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
  ai: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 13h.01M15 13h.01M2 13h2M20 13h2"/></svg>',
  fleet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 3h15v13H1zM16 8h4l3 3v5h-7"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  gps: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>'
};
        const DEPTS = [
          ["crm", "Sales &amp; Marketing", "#1E3A8A", [["crm", "Sales &amp; CRM", "/solutions/crm-software-lebanon"], ["mkt", "Marketing Automation", "/zoho-products/campaigns"], ["chat", "Live Chat", "/zoho-products/salesiq"], ["sign", "E-signature", "/zoho-products/sign"], ["web", "Client Portals", "/solutions/client-portals"]]],
          ["acc", "Finance", "#0F8A7E", [["acc", "Accounting", "/solutions/accounting-erp-software"], ["exp", "Expense Management", "/zoho-products/expense"], ["pur", "Purchase", "/solutions/purchase-management-software"], ["pos", "Point of Sale", "/solutions/pos-system-lebanon"], ["einv", "ZATCA E-invoicing", "/solutions/zatca-e-invoicing"]]],
          ["erp", "Operations", "#B86B35", [["erp", "ERP", "/solutions/zoho-erp"], ["inv", "Inventory", "/solutions/inventory-management-software"], ["mfg", "Manufacturing", "/solutions/manufacturing-erp-software"], ["proj", "Project Management", "/zoho-products/projects"], ["fleet", "Fleet &amp; GPS", "/solutions/fleet-management-software"]]],
          ["hr", "HR &amp; People", "#6A3580", [["hr", "HR &amp; Payroll", "/solutions/payroll-software-lebanon"], ["rec", "Recruitment", "/zoho-products/recruit"], ["bio", "Biometric Attendance", "/solutions/biometric-attendance-software"], ["vis", "Visitor Management", "/solutions/visitor-management-system"]]],
          ["ticket", "Customer Service", "#C8203A", [["ticket", "Ticketing System", "/zoho-products/desk"], ["fsm", "Field Service Management", "/zoho-products/fsm"], ["tel", "Telephony &amp; Call Center", "/integrations/telephony-zoho-integration"], ["mob", "Mobile Apps", "/ai-apps/mobile-app-development"]]],
          ["rep", "Data &amp; Reporting", "#2F6390", [["rep", "Reporting &amp; Dashboards", "/zoho-products/analytics"], ["mig", "Data Migration", "/services/zoho-migration"], ["erp", "SAP Integration", "/integrations/zoho-api-integration"], ["pay", "Payment Gateways", "/integrations/payment-gateway-zoho-integration"], ["shop", "Shopify &amp; E-commerce", "/integrations/shopify-zoho-integration"]]],
        ];
        const item = ([i, t, href]) => {
          const inner = `<span class="dm-ic">${ICON[i] || ""}</span><span>${t}</span>`;
          return href ? `<a class="dm-item" href="${href}">${inner}<svg class="dm-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></a>` : `<span class="dm-item">${inner}</span>`;
        };
        const grid = `<div class="dm-grid">${DEPTS.map(([ic, name, col, items]) => `
          <div class="dm-card" style="--dm:${col}">
            <div class="dm-head"><span class="dm-badge">${ICON[ic] || ""}</span><h3>${name}</h3></div>
            <div class="dm-list">${items.map(item).join("")}</div>
          </div>`).join("")}
        </div>`;
        // Logos marked "wide" already contain the brand name, so they show alone.
        const LOGOS = [["whatsapp.svg", "WhatsApp"], ["google-workspace.svg", "Google Workspace", 1], ["slack.svg", "Slack"], ["stripe.svg", "Stripe", 1], ["sap.svg", "SAP", 1], ["woocommerce.svg", "WooCommerce", 1], ["zapier.svg", "Zapier", 1], ["facebook.svg", "Facebook"], ["instagram.svg", "Instagram"]];
        const logo = ([f, n, wide], dup) => `<span class="int-logo${wide ? " int-wide" : ""}"${dup ? ' aria-hidden="true"' : ""}><img src="/images/integration-logos/${f}" alt="${dup ? "" : n}" width="${wide ? 110 : 26}" height="26" loading="lazy" decoding="async">${wide ? "" : `<span>${n}</span>`}</span>`;
        const strip = `<div class="int-strip">
          <div class="int-strip-head"><h3>Connects to the tools you already use</h3><a href="/integrations/">See all integrations &rarr;</a></div>
          <div class="int-marquee"><div class="int-track">${LOGOS.map((l) => logo(l, false)).join("")}${LOGOS.map((l) => logo(l, true)).join("")}</div></div>
        </div>`;
        return grid + strip;
      })()}
    </div>
  </section>

  <section class="section-after-hero">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Our clients</span>
        <h2>Trusted by leading companies across the region</h2>
        <p>Organisations in Lebanon, Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain and Morocco run their operations on systems we delivered, from Zoho and custom applications to AI automation.</p>
      </div>
      ${(() => {
        // Two rows scrolling in opposite directions: with this many logos a
        // single row would take minutes to show each one.
        const all = config.trustedByClients;
        const half = Math.ceil(all.length / 2);
        const row = (list, reverse) => `<div class="trusted-marquee${reverse ? " trusted-marquee-2" : ""}">
        <div class="trusted-track">
          ${list.map((c) => `<div class="trusted-logo"><img src="/images/clients/${c.file}" alt="${c.name}"${sizeAttrs(`clients/${c.file}`)} loading="lazy"></div>`).join("")}
          ${list.map((c) => `<div class="trusted-logo trusted-dup" aria-hidden="true"><img src="/images/clients/${c.file}" alt=""${sizeAttrs(`clients/${c.file}`)} loading="lazy"></div>`).join("")}
        </div>
      </div>`;
        return row(all.slice(0, half), false) + row(all.slice(half), true);
      })()}
    </div>
  </section>

  ${homeLebanonErp()}

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Popular apps</span>
        <h2>The Zoho apps we implement most</h2>
      </div>
      <div class="grid grid-3">
        ${featured
          .map(
            (p) => `
        <div class="card">
          ${p.logo ? `<img src="/images/logos/${p.logo}" alt="" class="product-logo" width="40" height="40">` : ""}
          <h3>${p.name}</h3>
          <p>${cardText(p)}</p>
          <a href="/zoho-products/${p.slug}" class="btn btn-ghost btn-sm">Learn more</a>
        </div>`
          )
          .join("")}
      </div>
      <p class="text-center" style="margin-top:28px;"><a href="/zoho-products/" class="btn btn-primary">Browse the Zoho apps we implement</a></p>
    </div>
  </section>

  ${odooTpl.homeSection(odooApps)}


  <!-- The CRM demo used to sit beside the headline at 520px, where it was
       decorative and too small to read. Here it is the point of the section,
       so: full width at its native 1040px, no longer aria-hidden, the float
       animation switched off (a large element drifting is a distraction, not
       a flourish). Provenance is carried by the section itself: the kicker
       reads "Zoho CRM", the heading names the product, and the recording
       shows Zoho's own branded interface and its own demo data - so nothing
       here reads as a CSP4TECH product or a client's live system. The
       video keeps its aria-label for assistive tech.
       Loading is unchanged: the poster paints immediately and the file is
       fetched only after the page load event (see main.js). -->
  <section class="crm-showcase">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Zoho CRM</span>
        <h2>A CRM built around the way you work</h2>
        <p>Zoho CRM configured to match how you sell and serve: custom modules and layouts, automated approvals and workflows, and built-in AI for routine tasks. Sales, support, finance and HR work from one customer record instead of four.</p>
      </div>

      <figure class="crm-demo app-demo">
        <div class="hv-window">
          <div class="hv-titlebar"><span></span><span></span><span></span></div>
          <video
            class="hv-video"
            data-src="/images/hero/crm-demo.mp4"
            data-src-webm="/images/hero/crm-demo.webm"
            poster="/images/hero/crm-demo-poster.webp"
            width="1920" height="1080"
            muted loop playsinline preload="none"
            aria-label="Screen recording of Zoho CRM"></video>
        </div>
      </figure>

      <div class="crm-points">
        <div class="crm-point">
          <div class="crm-point-ic is-real"><span class="cpi-logos"><img src="/images/logos/crm.svg" alt="Zoho CRM" width="26" height="26" loading="lazy" decoding="async"></span></div>
          <h3>One record for every department</h3>
          <p>Sales, support and finance work from a single customer record, with the full history in one place and no duplicate data entry between teams.</p>
          <ul class="crm-point-tags"><li>Shared timeline</li><li>Role-based access</li><li>Custom modules</li></ul>
        </div>
        <div class="crm-point">
          <div class="crm-point-ic is-real"><span class="cpi-logos"><span class="cpi-flow"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v4a3 3 0 0 0 3 3H14"/><path d="M17.5 14v-4a3 3 0 0 0-3-3H10"/></svg></span></span></div>
          <h3>Automation that runs your process</h3>
          <p>Workflow rules, approvals and blueprints assign leads, schedule follow-ups and enforce each stage of your process automatically.</p>
          <ul class="crm-point-tags"><li>Lead assignment</li><li>Approval flows</li><li>Blueprints</li></ul>
        </div>
        <div class="crm-point">
          <div class="crm-point-ic is-real"><span class="cpi-logos"><img src="/images/logos/zia.svg" alt="Zoho Zia" width="26" height="26" loading="lazy" decoding="async"></span></div>
          <h3>Zia, AI built into Zoho</h3>
          <p>Zia scores leads, detects unusual activity, predicts the best time to reach each contact and drafts replies, while your team stays in control.</p>
          <ul class="crm-point-tags"><li>Lead scoring</li><li>Anomaly alerts</li><li>Smart replies</li></ul>
        </div>
        <div class="crm-point">
          <div class="crm-point-ic is-real"><span class="cpi-logos"><img src="/images/integration-logos/claude.svg" alt="Claude" width="26" height="26" loading="lazy" decoding="async"><img src="/images/integration-logos/openai.svg" alt="ChatGPT" width="26" height="26" loading="lazy" decoding="async"></span></div>
          <h3>Integrated with Claude and ChatGPT</h3>
          <p>Through Zoho MCP, AI assistants such as Claude and ChatGPT can look up records, update deals and prepare reports in your CRM, within each user's existing permissions.</p>
          <ul class="crm-point-tags"><li>Zoho MCP</li><li>Claude</li><li>ChatGPT</li></ul>
        </div>
        <div class="crm-point">
          <div class="crm-point-ic is-real"><span class="cpi-logos"><img src="/images/platform-logos/shopify.svg" alt="Shopify" width="26" height="26" loading="lazy" decoding="async"><img src="/images/integration-logos/woocommerce.svg" alt="WooCommerce" height="16" class="cpi-wide" loading="lazy" decoding="async"></span></div>
          <h3>Integrated with your website and e-commerce</h3>
          <p>Website forms, live chat and online store orders flow straight into the CRM as leads, contacts and deals, so no enquiry or sale is ever lost.</p>
          <ul class="crm-point-tags"><li>Web forms</li><li>Shopify</li><li>WooCommerce</li></ul>
        </div>
        <div class="crm-point">
          <div class="crm-point-ic is-real"><span class="cpi-logos"><img src="/images/integration-logos/whatsapp.svg" alt="WhatsApp" width="26" height="26" loading="lazy" decoding="async"><img src="/images/integration-logos/instagram.svg" alt="Instagram" width="26" height="26" loading="lazy" decoding="async"><img src="/images/integration-logos/facebook.svg" alt="Facebook" width="26" height="26" loading="lazy" decoding="async"></span></div>
          <h3>Integrated with WhatsApp and social media</h3>
          <p>WhatsApp Business, Instagram and Facebook conversations are captured in the CRM, so your team replies from one place and every message is linked to the customer.</p>
          <ul class="crm-point-tags"><li>WhatsApp Business</li><li>Instagram</li><li>Facebook</li></ul>
        </div>
      </div>

      <p class="crm-showcase-cta"><a href="/zoho-products/crm" class="btn btn-primary">See what Zoho CRM does</a></p>
    </div>
  </section>

  <!-- Zia AI and Zoho MCP. Facts are from Zoho's own pages (zoho.com/zia,
       zoho.com/zia/agents) and Zoho's launch announcement; nothing here
       states pricing or availability dates, which Zoho has changed before.
       The chat panel is an illustration with invented demo data, labelled
       as such, and hidden from assistive tech in favour of a plain summary. -->
  <section class="section-alt">
    <div class="container">
      <div class="section-head" style="margin-bottom:0;">
        <span class="kicker">Why CSP4TECH</span>
        <h2>Your Zoho partner in Lebanon</h2>
        <p style="font-size:1.12rem;line-height:1.7;">CSP4TECH is a Zoho Authorized Partner headquartered in Beirut. We implement CRM, ERP, HR and payroll systems for Lebanese organisations, configured for VAT, NSSF and dual LBP and USD accounting.</p>
      </div>
    </div>
  </section>

  ${industriesSection()}

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">What we do</span>
        <h2>Services across the full Zoho lifecycle</h2>
        <p>Each one has its own page with the plan we follow, stage by stage.</p>
      </div>
      <div class="grid grid-3">
        <a href="/services/zoho-implementation" class="card card-link-block"><div class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg></div><h3>Implementation &amp; Migration</h3><p>From a signed requirements document to go-live, including moving your data off Salesforce, HubSpot, QuickBooks or spreadsheets.</p><span class="card-more">How an implementation runs <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span></a>
        <a href="/services/zoho-customization" class="card card-link-block"><div class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg></div><h3>Customization &amp; Integrations</h3><p>Custom Zoho Creator apps, API integrations and automation, built only where standard configuration cannot do the job.</p><span class="card-more">Customization and integration <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span></a>
        <a href="/services/zoho-support" class="card card-link-block"><div class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div><h3>Training &amp; Support</h3><p>Hands-on training on your own system, followed by ongoing support from a team that knows your setup and answers the phone.</p><span class="card-more">Training and support <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span></a>
      </div>
      <p class="text-center" style="margin-top:28px;"><a href="/services" class="btn btn-ghost">All ten services, with the plan for each</a></p>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Connected stack</span>
        <h2>Works with the tools your team already uses</h2>
      </div>
      <div class="trusted-marquee">
        <div class="trusted-track">
          ${integrations
            .map((i) => `<div class="trusted-logo"><img src="/images/${i.dir}/${i.file}" alt="${i.name}"${sizeAttrs(`${i.dir}/${i.file}`)} loading="lazy"></div>`)
            .join("")}
          ${integrations
            .map((i) => `<div class="trusted-logo trusted-dup" aria-hidden="true"><img src="/images/${i.dir}/${i.file}" alt=""${sizeAttrs(`${i.dir}/${i.file}`)} loading="lazy"></div>`)
            .join("")}
        </div>
      </div>
      <p class="text-center" style="margin-top:18px;font-size:.85rem;color:var(--color-ink-soft);">Zoho and Odoo connect to the messaging, payment and productivity tools above, natively or through Zoho Flow, Deluge and APIs. These are the integrations clients request most.</p>
    </div>
  </section>

  <section class="section-dark">
    <div class="container">
      <div class="stat-band">
        <div class="stat-band-intro">
          <span class="kicker">By the numbers</span>
          <h2>Real Zoho implementation experience</h2>
        </div>
        <div class="stat-grid">
          <div><div class="stat-num">${config.stats.founded}</div><div class="stat-label">In business since</div></div>
          <div><div class="stat-num">${config.stats.projectsDelivered}</div><div class="stat-label">Businesses onboarded</div></div>
          <div><div class="stat-num">${config.stats.zohoAppsImplemented}</div><div class="stat-label">Zoho apps we implement</div></div>
          <div><div class="stat-num">${config.stats.industriesServed}</div><div class="stat-label">Industries served</div></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section-reviews">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Client feedback</span>
        <h2>What our clients say</h2>
        <p>Businesses across the region trust CSP4TECH to implement and support the systems they run on. <a href="/case-studies/">Read our case studies →</a></p>
      </div>
    </div>
    <div class="reviews-marquee" aria-label="Client reviews">
      <div class="reviews-track">
        ${[0, 1]
          .map((copy) =>
            testimonials
              .map(
                (t) => `
        <figure class="review-card"${copy ? ' aria-hidden="true"' : ""}>
          <div class="review-top">
            <svg class="review-mark" width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9.6 6C6.5 7.3 4.5 10 4.5 13.6V18h6v-6H7.6c.2-2 1.4-3.6 3.2-4.4zM19.1 6c-3.1 1.3-5.1 4-5.1 7.6V18h6v-6h-2.9c.2-2 1.4-3.6 3.2-4.4z"/></svg>
          </div>
          <blockquote>${t.quote}</blockquote>
          <figcaption>
            <span class="review-logo"><img src="/images/clients/${t.logo}" alt="${t.company} logo" loading="lazy" decoding="async"></span>
            <span><strong>${t.company}</strong><small>CSP4TECH client</small></span>
          </figcaption>
        </figure>`
              )
              .join("")
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">From the blog</span>
        <h2>Practical guides from our implementation team</h2>
      </div>
      <div class="grid grid-3">
        ${latestPosts
          .map(
            (b) => `
        <a href="/blog/${b.slug}" class="blog-card">
          <div class="body">
            <span class="meta">${new Date(b.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · ${b.readTime}</span>
            <h3>${b.title}</h3>
            <p style="font-size:.9rem;">${b.excerpt}</p>
            <span class="read-more">Read article →</span>
          </div>
        </a>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Go deeper</span>
        <h2>Guidance for your industry and service</h2>
        <p>Each industry and service has its own detailed page, written by our consultants, including the cases where we would advise against it.</p>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <span class="kicker">Solutions</span>
          <h3>By industry and by function</h3>
          <p>Manufacturing, retail, distribution, real estate, contracting, healthcare, education, agriculture and NGOs — plus accounting, inventory, HR, attendance and visitor management.</p>
          <a href="/solutions/" class="btn btn-ghost btn-sm">Browse solutions</a>
        </div>
        <div class="card">
          <span class="kicker">AI &amp; Apps</span>
          <h3>AI and software development</h3>
          <p>AI agents, chatbots, document processing and automation built inside Zoho, plus custom software, web, mobile and e-commerce — with clear advice on where AI adds value and where it does not.</p>
          <a href="/ai-apps/" class="btn btn-ghost btn-sm">Browse AI &amp; apps</a>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="container" style="max-width:780px;text-align:center;">
      <p style="font-size:.85rem;color:var(--color-ink-soft);">Beyond Zoho, our team has hands-on implementation experience with ${platforms.map((p) => p.name).join(", ")}.
      <a href="/platforms/" style="color:var(--color-primary);font-weight:600;">See other platforms →</a></p>
    </div>
  </section>

  <section class="section-alt">
    <div class="container" style="max-width:780px;">
      <div class="section-head">
        <span class="kicker">FAQ</span>
        <h2>Common questions before you get started</h2>
      </div>
      <div class="faq">
        ${faq
          .map(
            (item) => `
        <details>
          <summary>${item.q}</summary>
          <p>${item.a}</p>
        </details>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Get Started with Zoho</h2>
        <p>Tell us what you need to solve. We reply within one business day with a clear, practical plan.</p>
        <a href="/contact-us" class="btn btn-accent">Book a Free Consultation</a>
      </div>
    </div>
  </section>`;
};
