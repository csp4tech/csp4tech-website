const { sizeAttrs } = require("../lib/imageSize");
const config = require("../data/config");
const faq = require("../data/faq");
const platforms = require("../data/platforms");
const integrations = require("../data/integrations");
const testimonials = require("../data/testimonials");
const industriesSection = require("./industries");
const odooApps = require("../data/odooApps");
const odooTpl = require("./odoo");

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
  <section class="hero hero-photo">
    <!-- Full-bleed hero backdrop. Decorative, so alt="" and aria-hidden: the
         headline carries the meaning. Served as <picture> rather than a CSS
         background so it can carry width/height (no layout shift),
         fetchpriority (it is the largest contentful paint element) and a WebP
         source with a JPEG fallback. The artwork is used exactly as the
         client supplied it, unedited. -->
    <div class="hero-bg" aria-hidden="true">
      <picture>
        <source type="image/webp" sizes="100vw"
                srcset="/images/hero/hero-bg-1000.webp 1000w, /images/hero/hero-bg-1600.webp 1600w">
        <img src="/images/hero/hero-bg-1600.jpg" alt="" width="1600" height="900"
             sizes="100vw"
             srcset="/images/hero/hero-bg-1000.jpg 1000w, /images/hero/hero-bg-1600.jpg 1600w"
             fetchpriority="high" decoding="async">
      </picture>
    </div>
    <div class="container hero-inner has-media">
      <div class="hero-text">
        <div class="hero-badges">
          <img src="/images/zoho-partner-badge.png" alt="Zoho Authorized Partner" class="partner-badge" width="220" height="61">
          <span class="hero-plat2 hp-odoo"><span class="hp-logo"><img src="/images/platform-logos/odoo.svg" alt="Odoo" width="76" height="24"></span><span class="hp-txt"><b>Odoo</b>ERP<br>Solutions</span></span>
          <span class="hero-plat2 hp-bc"><span class="hp-logo"><img src="/images/platform-logos/microsoft.svg" alt="Microsoft" width="30" height="30"></span><span class="hp-txt"><b>Dynamics 365</b>Business<br>Central</span></span>
        </div>
        <p class="hero-top"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z"/></svg>Top Zoho Partner in Lebanon · 2026</p>
        <h1>Zoho Partner in Lebanon <em>CRM &amp; ERP Your Team Will Actually Use</em></h1>
        <p class="lead">Your partner for <a href="/solutions/" style="color:inherit;text-decoration:underline;">ERP in Lebanon</a>, <a href="/solutions/crm-software-lebanon" style="color:inherit;text-decoration:underline;">CRM</a> and business system solutions. We design, implement and support connected business ecosystems on Zoho, <a href="/platforms/odoo" style="color:inherit;text-decoration:underline;">Odoo</a> and <a href="/platforms/microsoft" style="color:inherit;text-decoration:underline;">Microsoft Dynamics 365 Business Central</a>, so sales, finance, operations and HR run on one platform. Headquartered in Beirut, with offices in Riyadh, the UAE and Noida, we deliver every project in Arabic or English.</p>
        <div class="hero-eco">
          <span class="hero-eco-title"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><circle cx="4.5" cy="6" r="2"/><circle cx="19.5" cy="6" r="2"/><circle cx="4.5" cy="18" r="2"/><circle cx="19.5" cy="18" r="2"/><path d="M6.2 7.1l3.4 3M17.8 7.1l-3.4 3M6.2 16.9l3.4-3M17.8 16.9l-3.4-3"/></svg>One connected business ecosystem</span>
          <ul>
            <li><a href="/zoho-products/crm">CRM &amp; Sales</a></li>
            <li><a href="/zoho-products/books">Finance &amp; Accounting</a></li>
            <li><a href="/zoho-products/inventory">Inventory &amp; Operations</a></li>
            <li><a href="/zoho-products/people">HR &amp; Payroll</a></li>
            <li><a href="/zoho-products/commerce">E-commerce</a></li>
            <li><a href="/ai-apps/">AI &amp; Automation</a></li>
          </ul>
        </div>

      </div>
    </div>
  </section>

  <section class="section-modules">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Modules &amp; integrations</span>
        <h2>Modules and integrations we implement</h2>
      </div>
      <!-- Modules and integrations: two rows of pills scrolling in opposite
           directions (same marquee mechanics as the client logos). -->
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
        // Colour is set per position, so the duplicate copy matches the
        // original exactly and the loop never shows a colour jump.
        const pill = ([i, t, href], dup, n) => {
          const cls = `module-pill mp-c${n % 6}${dup ? " trusted-dup" : ""}`;
          const inner = `<span class="mp-ic">${ICON[i]}</span>${t}`;
          return href
            ? `<a class="${cls}" href="${href}"${dup ? ' aria-hidden="true" tabindex="-1"' : ""}>${inner}</a>`
            : `<span class="${cls}"${dup ? ' aria-hidden="true"' : ""}>${inner}</span>`;
        };
        const row = (list, reverse) => `<div class="trusted-marquee module-marquee${reverse ? " trusted-marquee-2" : ""}">
        <div class="trusted-track module-track">
          ${list.map((x, n) => pill(x, false, n + (reverse ? 3 : 0))).join("")}
          ${list.map((x, n) => pill(x, true, n + (reverse ? 3 : 0))).join("")}
        </div>
      </div>`;
        return row([["erp", "ERP", "/solutions/zoho-erp"], ["crm", "Sales &amp; CRM", "/solutions/crm-software-lebanon"], ["acc", "Accounting", "/solutions/accounting-erp-software"], ["hr", "HR &amp; Payroll", "/solutions/payroll-software-lebanon"], ["inv", "Inventory", "/solutions/inventory-management-software"], ["pur", "Purchase", ""], ["pos", "Point of Sale", "/solutions/pos-system-lebanon"], ["mfg", "Manufacturing", "/solutions/manufacturing-erp-software"], ["ticket", "Ticketing System", "/zoho-products/desk"], ["fsm", "Field Service Management", "/zoho-products/fsm"], ["proj", "Project Management", "/zoho-products/projects"], ["rec", "Recruitment", "/zoho-products/recruit"], ["exp", "Expense Management", "/zoho-products/expense"], ["mkt", "Marketing Automation", "/zoho-products/campaigns"], ["rep", "Reporting &amp; Dashboards", "/zoho-products/analytics"], ["zia", "Zia AI", "/ai-apps/ai-crm-integration"]], false) + row([["wa", "WhatsApp Integration", "/integrations/whatsapp-zoho-integration"], ["bio", "Biometric Attendance", "/solutions/biometric-attendance-software"], ["einv", "ZATCA E-invoicing", "/solutions/zatca-e-invoicing"], ["erp", "SAP Integration", "/integrations/zoho-api-integration"], ["pay", "Payment Gateways", "/integrations/payment-gateway-zoho-integration"], ["shop", "Shopify &amp; E-commerce", "/integrations/shopify-zoho-integration"], ["tel", "Telephony &amp; Call Center", "/integrations/telephony-zoho-integration"], ["chat", "Live Chat", "/zoho-products/salesiq"], ["sign", "E-signature", "/zoho-products/sign"], ["web", "Client Portals", "/solutions/client-portals"], ["vis", "Visitor Management", "/solutions/visitor-management-system"], ["mob", "Mobile Apps", "/ai-apps/mobile-app-development"], ["ai", "AI Agents", "/ai-apps/ai-agent-development"], ["mig", "Data Migration", "/services/zoho-migration"], ["fleet", "Fleet", ""], ["gps", "GPS &amp; Telematics", ""]], true);
      })()}
    </div>
  </section>

  <section class="section-after-hero">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Our clients</span>
        <h2>Our trusted clients</h2>
        <p>Companies across Lebanon, Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain and Morocco run their operations on systems we delivered: Zoho, custom-built applications and AI automation.</p>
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

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Popular apps</span>
        <h2>Zoho products we implement most</h2>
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
        <h2>The best CRM for customization and automation</h2>
        <p>Zoho CRM shaped around how your business really works: custom modules, fields and layouts, approval steps and workflows that run on their own, and Zoho&rsquo;s own AI handling the routine work. Sales, support, finance and HR all working from one customer record instead of four.</p>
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
  <section class="zia-section" id="zia-ai">
    <div class="zia-glow zia-glow-a" aria-hidden="true"></div>
    <div class="zia-glow zia-glow-b" aria-hidden="true"></div>
    <div class="container">
      <div class="section-head zia-head">
        <span class="zia-kicker"><span class="zia-spark" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.1L20 10l-5.8 1.9L12 18l-2.2-6.1L4 10l5.8-1.9L12 2z"/></svg></span>Zia AI &amp; Zoho MCP</span>
        <h2>AI that works <span class="zia-grad">inside</span> your Zoho, not beside it</h2>
        <p>Zia is the AI built into Zoho. It reads the same records your team does, answers in plain words, and can act: through agents that run the routine work, and through Zoho MCP, which lets assistants like Claude and ChatGPT work with your Zoho data safely.</p>
      </div>

      <div class="zia-grid">
        <figure class="zia-demo">
          <p class="visually-hidden">Illustration: a user asks Zia which deals in negotiation have not moved in 14 days. Zia lists four deals, and a follow-up agent drafts emails that wait for the user to review before sending.</p>
          <div class="zia-window" aria-hidden="true">
            <div class="zia-window-bar">
              <span class="zia-dot"></span><span class="zia-dot"></span><span class="zia-dot"></span>
              <span class="zia-window-title"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.1L20 10l-5.8 1.9L12 18l-2.2-6.1L4 10l5.8-1.9L12 2z"/></svg> Ask Zia</span>
            </div>
            <div class="zia-chat">
              <div class="zia-msg zia-msg-user">Which deals in Negotiation haven't moved in 14 days?</div>
              <div class="zia-msg zia-msg-ai">
                <span class="zia-avatar"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.1L20 10l-5.8 1.9L12 18l-2.2-6.1L4 10l5.8-1.9L12 2z"/></svg></span>
                <div>
                  <p class="zia-msg-text"><strong>4 deals</strong> worth <strong>$182,400</strong> are stalled. The oldest has waited 23 days.</p>
                  <ul class="zia-deals">
                    <li><span>Cedar Logistics</span><span class="zia-badge zia-badge-warn">23 days</span></li>
                    <li><span>Harbor Clinics</span><span class="zia-badge">17 days</span></li>
                    <li><span>Northline Foods</span><span class="zia-badge">15 days</span></li>
                  </ul>
                </div>
              </div>
              <div class="zia-agent">
                <div class="zia-agent-head">
                  <span class="zia-agent-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4"/><circle cx="12" cy="3" r="1"/><circle cx="9" cy="14" r="1.2" fill="currentColor"/><circle cx="15" cy="14" r="1.2" fill="currentColor"/></svg></span>
                  <span><strong>Follow-up agent</strong> drafted 4 emails</span>
                  <span class="zia-status"><span class="zia-pulse"></span>Waiting for you</span>
                </div>
                <div class="zia-agent-actions">
                  <span class="zia-btn zia-btn-primary">Review &amp; send</span>
                  <span class="zia-btn">Edit drafts</span>
                </div>
              </div>
            </div>
          </div>
          <figcaption>Illustration with demo data</figcaption>
        </figure>

        <ul class="zia-features">
          <li>
            <span class="zia-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4"/><circle cx="12" cy="3" r="1"/><path d="M9 14h.01M15 14h.01"/></svg></span>
            <div><h3>Zia Agents</h3><p>Ready-made AI agents from Zoho's own marketplace for sales, service and operations: qualifying leads, answering routine tickets, scheduling meetings. They work around the clock on your live records.</p></div>
          </li>
          <li>
            <span class="zia-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 4 5 5L9 20H4v-5L15 4z"/><path d="m12.5 6.5 5 5"/><path d="M19 15l.8 1.7L21.5 17.5l-1.7.8L19 20l-.8-1.7-1.7-.8 1.7-.8L19 15z"/></svg></span>
            <div><h3>Agent Studio</h3><p>Your own agent, for the process that is specific to you. Described in plain language, with low-code where it needs more, and able to act across the Zoho apps you already use.</p></div>
          </li>
          <li>
            <span class="zia-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7l1 2.4 2.4 1-2.4 1L12 14l-1-2.6-2.4-1 2.4-1L12 7z"/></svg></span>
            <div><h3>Ask Zia</h3><p>Ask a question the way you would ask a colleague and get the answer from your own live data. No report builder, no export to Excel.</p></div>
          </li>
          <li>
            <span class="zia-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 7V3M15 7V3"/><path d="M6 7h12v4a6 6 0 0 1-12 0V7z"/><path d="M12 17v4"/></svg></span>
            <div><h3>Zoho MCP</h3><p>Plugs AI assistants such as Claude and ChatGPT into your Zoho apps, so they can look things up and get work done for you, only within the permissions each user already has.</p></div>
          </li>
        </ul>
      </div>

      <div class="zia-mcp" aria-label="How Zoho MCP connects an AI assistant to Zoho">
        <div class="zia-node">
          <span class="zia-node-label">Your AI assistant</span>
          <span class="zia-node-chips"><span>Claude</span><span>ChatGPT</span><span>Other MCP apps</span></span>
        </div>
        <div class="zia-link" aria-hidden="true"><span></span></div>
        <div class="zia-node zia-node-core">
          <span class="zia-node-label">Zoho MCP</span>
          <span class="zia-node-sub">Checks each user's permissions before anything is read or changed</span>
        </div>
        <div class="zia-link" aria-hidden="true"><span></span></div>
        <div class="zia-node">
          <span class="zia-node-label">Your Zoho apps</span>
          <span class="zia-node-chips"><span>CRM</span><span>Books</span><span>Desk</span><span>People</span></span>
        </div>
      </div>

      <div class="zia-trust">
        <div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><span><strong>Private by design.</strong> Zia can run on Zoho's own AI models, hosted in Zoho's own data centres, and Zoho states its models aren't trained on customer data.</span></div>
        <div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span><strong>A person decides.</strong> We set agents up so anything that reaches a customer or moves money waits for someone on your team to approve it.</span></div>
        <div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg><span><strong>Set up by us.</strong> We switch on the Zia features that are reliable for your work, build the agents you need, and connect your AI assistant through MCP.</span></div>
      </div>

      <div class="zia-cta">
        <a href="/ai-apps/ai-agent-development" class="btn zia-btn-main">Build an AI agent for your Zoho</a>
        <a href="/ai-apps/ai-crm-integration" class="btn zia-btn-ghost">How AI fits into your CRM</a>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head" style="margin-bottom:0;">
        <span class="kicker">Why CSP4TECH</span>
        <h2>Your Zoho partner in Lebanon</h2>
        <p style="font-size:1.12rem;line-height:1.7;">CSP4TECH is a Lebanon Zoho Partner offering CRM, ERP, HRMS, and Payroll automation tailored to local business needs. We help Lebanon-based organizations achieve digital transformation with VAT compliance and localized Zoho solutions.</p>
      </div>
    </div>
  </section>

  ${industriesSection()}

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">What we do</span>
        <h2>Zoho services that cover the full lifecycle</h2>
        <p>Each one has its own page with the plan we follow, stage by stage.</p>
      </div>
      <div class="grid grid-3">
        <a href="/services/zoho-implementation" class="card card-link-block"><div class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg></div><h3>Implementation &amp; Migration</h3><p>From a signed requirements document to go-live, including moving your data off Salesforce, HubSpot, QuickBooks or spreadsheets.</p><span class="card-more">How an implementation runs <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span></a>
        <a href="/services/zoho-customization" class="card card-link-block"><div class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg></div><h3>Customization &amp; Integrations</h3><p>Custom Zoho Creator apps, API integrations and automation built around how your team actually works, and only where a setting cannot do the job.</p><span class="card-more">Customization and integration <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span></a>
        <a href="/services/zoho-support" class="card card-link-block"><div class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div><h3>Training &amp; Support</h3><p>Hands-on training for your team on your own system, plus ongoing support from people who know your setup: a phone call away, not a ticket in a queue.</p><span class="card-more">Training and support <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span></a>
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
      <p class="text-center" style="margin-top:18px;font-size:.85rem;color:var(--color-ink-soft);">Zoho and Odoo connect natively (or via Zoho Flow / Deluge / API) to the messaging, payments, and productivity tools shown above — this isn't an exhaustive list, just the ones we're asked about most.</p>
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
        <p>Businesses across the region trust CSP4TECH to implement and support the systems they run on.</p>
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
        <h2>Practical Zoho guides, written by the team that implements them</h2>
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
        <h2>Pages written for your situation</h2>
        <p>Rather than one generic overview, we write up each industry and each service separately — including the cases where we would tell you not to do it.</p>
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
          <p>AI agents, chatbots, document processing and automation built inside Zoho, plus custom software, web, mobile and e-commerce — with an honest read on where AI does not help.</p>
          <a href="/ai-apps/" class="btn btn-ghost btn-sm">Browse AI &amp; apps</a>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="container" style="max-width:780px;text-align:center;">
      <p style="font-size:.85rem;color:var(--color-ink-soft);">Beyond our Zoho specialty, our team also has hands-on implementation experience with ${platforms.map((p) => p.name).join(", ")}.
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
        <p>Tell us where your team is stuck today — we'll reply within one business day with a straightforward plan.</p>
        <a href="/contact-us" class="btn btn-accent">Book a Free Consultation</a>
      </div>
    </div>
  </section>`;
};
