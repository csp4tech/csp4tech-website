// Homepage, December 2026: eight clear sections, one job each. Everything that
// used to repeat here (app grids, Odoo and CRM showcases, services, reviews,
// blog, FAQ) lives on its own page and is reached from the menu.
const homeHero = require("./homeHero");
const credentials = require("./credentials");
const config = require("../data/config");
const sectors = require("../data/sectors");
const ICONS = require("../data/industryIcons");
const { SOLUTIONS } = require("../data/mainNav");
const { sizeAttrs } = require("../lib/imageSize");

const svg = (d, s = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

const about = () => `
  <section class="ab" data-squares="dark">
    <div class="container">
      <div class="ab-cols ab-top">
        <div>
          <p class="ab-label">About us</p>
          <h2>ERP, CRM and AI solutions for growing businesses</h2>
          <p>CSP4TECH is a Lebanese technology company headquartered in Beirut. Since ${config.stats.founded}, we have delivered more than ${config.stats.projectsDelivered.replace("+", "")} projects for businesses in ${config.regions.line}.</p>
          <p>Our work covers four areas: ERP and CRM, accounting and HR, AI and custom applications, and training and support. We serve companies of every size, and we set up each system around the way the client works.</p>
        </div>
        <img src="/images/hero/hero-bg-1000.webp" srcset="/images/hero/hero-bg-1000.webp 1000w, /images/hero/hero-bg-1600.webp 1600w" sizes="(max-width: 860px) 100vw, 560px" alt="Illustration of a CSP4TECH consultant with a headset and laptop, overlooking the Lebanese coast" width="1600" height="900" loading="lazy" decoding="async">
      </div>
      <div class="ab-cols">
        <p>We are a Zoho Authorized Partner and were named Zoho Emerging Partner for Lebanon in the 2024 Zoho Partner Awards. We are certified to ISO 9001 and ISO 27001, and our team also implements Odoo and Microsoft Dynamics 365 Business Central.</p>
        <p>We know how business is done here: dollars and pounds in the same accounts, VAT, NSSF, and teams that work in Arabic and English. Our consultants stay with you from the first meeting to everyday use.</p>
      </div>
      <div class="ab-actions">
        <a href="/about" class="btn ab-main">About our company</a>
        <a href="/locations" class="ab-link">See our locations</a>
      </div>
    </div>
  </section>`;

const solutions = () => `
  <section class="sol" data-slider>
    <div class="container sol-head">
      <h2>Our solutions</h2>
      <div class="sol-nav" hidden>
        <button type="button" data-prev aria-label="Previous solutions">${svg('<path d="M15 5l-7 7 7 7"/>')}</button>
        <button type="button" data-next aria-label="More solutions">${svg('<path d="M9 5l7 7-7 7"/>')}</button>
      </div>
    </div>
    <div class="sol-track" tabindex="0" role="group" aria-label="Our solutions, scroll sideways">
      ${SOLUTIONS.map((s) => `
      <a class="sol-card" href="${s.href}">
        <img src="/images/home/solutions/${s.shot}.webp" alt="" width="760" height="680" loading="lazy" decoding="async">
        <span class="sol-panel">
          <h3>${s.name}</h3>
          <span class="sol-more"><span><p>${s.text}</p><b class="btn">Read more</b></span></span>
        </span>
      </a>`).join("")}
    </div>
    <p class="container sol-note">Example screens with sample data.</p>
  </section>`;

const partners = () => `
  <section>
    <div class="container">
      <div class="section-head"><h2>Partners and certifications</h2></div>
      ${credentials}
      <p class="center-link"><a href="/partnerships">See all partnerships and platforms</a></p>
    </div>
  </section>`;

const WHY = [
  ['<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>', "We listen first", "We learn how your business works before we recommend any software."],
  ['<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', "Set up for your market", "Dollars and pounds together, VAT, NSSF and local e-invoicing rules."],
  ['<path d="M3 6h7a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H3zM21 6h-5a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h6z"/>', "Training in Arabic or English", "Your team learns on your own system, in the language they work in."],
  ['<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/>', "Support after launch", "You keep working with the same Beirut team that built your system."],
];
const why = () => `
  <section class="section-alt">
    <div class="container">
      <div class="section-head"><h2>Why companies choose CSP4TECH</h2></div>
      <ul class="why">${WHY.map(([d, t, p]) => `<li>${svg(d, 30)}<h3>${t}</h3><p>${p}</p></li>`).join("")}</ul>
    </div>
  </section>`;

const sectorTiles = () => `
  <section>
    <div class="container">
      <div class="section-head"><h2>Sectors we serve</h2></div>
      <div class="sec-grid">${sectors.map((s) => `<a href="${s.href}">${svg(ICONS[s.icon], 28)}<h3>${s.name}</h3><p>${s.text}</p></a>`).join("")}</div>
    </div>
  </section>`;

const clients = () => {
  const all = config.trustedByClients;
  const half = Math.ceil(all.length / 2);
  const logo = (c, dup) => `<div class="trusted-logo${dup ? " trusted-dup" : ""}"${dup ? ' aria-hidden="true"' : ""}><img src="/images/clients/${c.file}" alt="${dup ? "" : c.name}"${sizeAttrs(`clients/${c.file}`)} loading="lazy"></div>`;
  const row = (list, second) => `<div class="trusted-marquee${second ? " trusted-marquee-2" : ""}"><div class="trusted-track">${list.map((c) => logo(c)).join("")}${list.map((c) => logo(c, true)).join("")}</div></div>`;
  return `
  <section class="section-alt">
    <div class="container">
      <div class="section-head"><h2>Our clients</h2><p>Companies in Lebanon, the Gulf, Iraq and Morocco run their work on systems we delivered.</p></div>
      ${row(all.slice(0, half), false)}${row(all.slice(half), true)}
      <p class="center-link"><a href="/clients" class="btn btn-primary">View all clients</a><a href="/case-studies/">Read success stories</a></p>
    </div>
  </section>`;
};

const contact = () => `
  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Tell us what you need</h2>
        <p>Describe how your business works today. We reply within one business day with a clear plan, in Arabic or English.</p>
        <a href="/contact-us" class="btn btn-accent" data-open-contact>Book a free consultation</a>
      </div>
    </div>
  </section>`;

module.exports = () => homeHero(config) + about() + solutions() + partners() + why() + sectorTiles() + clients() + contact() + '\n  <script src="/js/home.js" defer></script>';
