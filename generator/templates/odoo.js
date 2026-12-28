// Odoo section: homepage cards, /odoo/ hub and /odoo/<slug> app pages.
// Visual identity is deliberately different from the teal Zoho section:
// deep navy/indigo with warm amber accents. App logos are Odoo's originals.

const more = require("../data/marketsMore").odoo;

const GLYPH = {
  crm: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  acc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h3"/><path d="M15 15h.01"/>',
  emp: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M14 19a4 4 0 0 1 7 0"/>',
  pay: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v.01M18 14.5v.01"/>',
  inv: '<path d="M21 16V8l-9-5-9 5v8l9 5z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
  sales: '<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>',
  mfg: '<path d="M2 20h20V9l-6 4V9l-6 4V4H2z"/><path d="M6 16h2M12 16h2M18 16h.01"/>',
  studio: '<path d="m12 3 2.2 5 5.3.5-4 3.6 1.2 5.2L12 14.6 7.3 17.3l1.2-5.2-4-3.6 5.3-.5z"/>',
  ent: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/><path d="M17.25 13.5v7.5M13.5 17.25H21"/>',
  srv: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
};

function tile(app, size = 56) {
  // Odoo's original icon, shown as-is (no tinting or redrawing). The wide
  // wordmark (Enterprise) gets a wider box so it stays legible.
  const wide = app.logo === "odoo.svg";
  const w = wide ? Math.round(size * 2) : size;
  // The solid ring reads heavier than the app icons, so it is drawn smaller
  // inside the same box.
  const inner = app.logo === "odoo-mark.svg" ? Math.round(size * 0.72) : size;
  return `<span class="od-logo" style="width:${w}px;height:${size}px;"><img src="/images/platform-logos/${app.logo}" alt="" width="${wide ? w : inner}" height="${inner}" style="width:${wide ? w : inner}px;height:${inner}px;" loading="lazy" decoding="async"></span>`;
}

const check = '<span class="check"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';

function cardsGrid(apps) {
  return `<div class="od-grid">
        ${apps
          .map(
            (a) => `
        <a class="od-card" href="/odoo/${a.slug}">
          ${tile(a)}
          <h3>${a.name}</h3>
          <p>${a.card}</p>
          <span class="od-more">Learn more <span aria-hidden="true">→</span></span>
        </a>`
          )
          .join("")}
      </div>`;
}

// Homepage section, placed under "Zoho products we implement most".
function homeSection(apps) {
  return `
  <section class="od-section">
    <div class="container">
      <div class="section-head">
        <span class="kicker od-kicker">Odoo apps</span>
        <h2>Odoo ERP, <span class="od-accent">set up end to end</span></h2>
        <p>Beyond Zoho, our team implements Odoo across the full suite: setup, customization, integrations, upgrades and support.</p>
      </div>
      ${cardsGrid(apps)}
      <p class="text-center" style="margin-top:28px;"><a href="/odoo/" class="btn od-btn">Explore our Odoo services</a></p>
    </div>
  </section>`;
}

function indexPage(apps) {
  return `
  <section class="od-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span>Odoo</p>
      <span class="kicker od-kicker">Odoo implementation</span>
      <h1>Odoo ERP, <span class="od-accent">set up end to end</span></h1>
      <p class="lead">CRM, accounting, HR, payroll, inventory, sales and manufacturing on one Odoo system, configured for how your company works in Lebanon, Saudi Arabia, the UAE and the wider region. Training in Arabic or English.</p>
      <div class="hero-actions" style="justify-content:flex-start;">
        <a href="/contact-us" class="btn btn-primary">Get a Free Consultation</a>
        <a href="/platforms/odoo" class="btn btn-ghost">About our Odoo work</a>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker od-kicker">Odoo apps we implement</span>
        <h2>Pick where to start</h2>
        <p>Most companies begin with two or three apps and add the rest in stages.</p>
      </div>
      ${cardsGrid(apps)}
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker od-kicker">How we work</span>
        <h2>An Odoo rollout in four stages</h2>
      </div>
      <div class="grid grid-4">
        <div class="card"><h3>1. Discovery</h3><p style="font-size:.88rem;">We map how each team works today and agree which apps come first.</p></div>
        <div class="card"><h3>2. Setup</h3><p style="font-size:.88rem;">Odoo configured to your processes, currencies and tax rules.</p></div>
        <div class="card"><h3>3. Migration</h3><p style="font-size:.88rem;">Customers, suppliers, products and balances moved and checked.</p></div>
        <div class="card"><h3>4. Training &amp; support</h3><p style="font-size:.88rem;">Hands-on training per department, then support after go-live.</p></div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker od-kicker">Is Odoo right for you?</span>
        <h2>Where Odoo fits, and where it does not</h2>
      </div>
      <div class="grid grid-4">
        ${more.sectorCards.map((c) => `<div class="card"><h3>${c.t}</h3><p style="font-size:.88rem;">${c.d}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container faq" style="max-width:760px;">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;">
        <span class="kicker od-kicker">FAQ</span>
        <h2>Questions about Odoo</h2>
      </div>
      ${more.faqs.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Zoho or Odoo? We'll tell you honestly.</h2>
        <p>We implement both, so the recommendation is about your business, not our preference.</p>
        <a href="/contact-us" class="btn btn-accent">Book a Free Consultation</a>
      </div>
    </div>
  </section>`;
}

function appPage(app, apps) {
  const related = app.related.map((s) => apps.find((a) => a.slug === s)).filter(Boolean);
  return `
  <section class="od-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/odoo/">Odoo</a><span>/</span>${app.name}</p>
      <div class="od-hero-row">
        ${tile(app, 64)}
        <span class="kicker od-kicker" style="margin:0;">Odoo implementation</span>
      </div>
      <h1>${app.name}</h1>
      <p class="lead">${app.tagline}</p>
      <div class="hero-actions" style="justify-content:flex-start;">
        <a href="/contact-us" class="btn btn-primary">Get a Free Consultation</a>
        <a href="/odoo/" class="btn btn-ghost">All Odoo apps</a>
      </div>
    </div>
  </section>

  <section>
    <div class="container two-col">
      <div>
        <h2 style="font-size:1.4rem;">What ${app.name} does</h2>
        <p>${app.what}</p>
        <h2 style="font-size:1.4rem;margin-top:28px;">For companies in Lebanon and the Gulf</h2>
        <p>${app.region}</p>
      </div>
      <div class="card od-setup">
        <h3>What we set up</h3>
        <ul class="feature-list">
          ${app.points.map((p) => `<li>${check}${p}</li>`).join("")}
        </ul>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker od-kicker">How we implement it</span>
        <h2>${app.name}, configured around your business</h2>
      </div>
      <div class="grid grid-4">
        <div class="card"><h3>1. Discovery</h3><p style="font-size:.88rem;">We map how your team works today before configuring anything.</p></div>
        <div class="card"><h3>2. Setup</h3><p style="font-size:.88rem;">${app.name} configured to your workflow, not left on defaults.</p></div>
        <div class="card"><h3>3. Migration</h3><p style="font-size:.88rem;">Clean data migration from your current system or spreadsheets.</p></div>
        <div class="card"><h3>4. Training</h3><p style="font-size:.88rem;">Hands-on training in Arabic or English on your own data.</p></div>
      </div>
    </div>
  </section>

  <section>
    <div class="container faq" style="max-width:760px;">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;">
        <span class="kicker od-kicker">FAQ</span>
        <h2>${app.name}: common questions</h2>
      </div>
      ${app.faqs.map((f) => `
      <details>
        <summary>${f.q}</summary>
        <p>${f.a}</p>
      </details>`).join("")}
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker od-kicker">Works well with</span>
        <h2>Related Odoo apps</h2>
      </div>
      ${cardsGrid(related)}
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Ready to set up ${app.name}?</h2>
        <p>Book a free consultation and we'll scope the right setup for your team.</p>
        <a href="/contact-us" class="btn btn-accent">Book a Free Consultation</a>
      </div>
    </div>
  </section>`;
}

module.exports = { homeSection, indexPage, appPage };
