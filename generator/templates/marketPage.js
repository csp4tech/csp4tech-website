// Detail template for /markets/<country>.
//
// The facts strip at the top is the point of these pages. It is researched,
// country-specific and verifiable — which is what separates a market page
// worth publishing from a doorway page with the country name swapped in.
const config = require("../data/config");
const CLIENTS = require("../data/marketCards");

function factsStrip(f) {
  const items = [
    ["Zoho data centre", f.dataCentre],
    ["Currency", f.currency],
    ["Working week", f.week],
    ["Languages", f.languages],
  ];
  return `
  <div class="market-facts">
    ${items
      .map(
        ([label, value]) => `
    <div class="mf-item">
      <span class="mf-label">${label}</span>
      <span class="mf-value">${value}</span>
    </div>`
      )
      .join("")}
  </div>`;
}

// --- Optional blocks. A market that has no data for one renders nothing. ---

// A plain question-and-answer summary near the top. Search engines lift blocks
// like this into featured snippets and AI answers, and a buyer who only reads
// one thing reads this.
function atAGlance(rows, country) {
  if (!rows || !rows.length) return "";
  return `
  <section>
    <div class="container" style="max-width:860px;">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;">
        <span class="kicker">At a glance</span>
        <h2>Zoho in ${country}: the short answer</h2>
      </div>
      <dl class="glance">
        ${rows.map(([q, a]) => `<dt>${q}</dt><dd>${a}</dd>`).join("")}
      </dl>
    </div>
  </section>`;
}

// The sourced numbers. Dated and attributed on purpose: an undated tax figure
// on a consulting site is a liability, and the date is what makes it credible.
function complianceTable(c, country, rules) {
  if (!c || !c.rows || !c.rows.length) return "";
  return `
  <section class="section-alt">
    <div class="container" style="max-width:860px;">
      <div class="section-head" style="text-align:left;margin:0 0 10px;max-width:none;">
        <span class="kicker">${rules ? "The rules" : "The numbers"}</span>
        <h2>${rules ? `Tax and payroll rules in ${country}` : `What ${country} actually requires`}</h2>
      </div>
      <p class="compliance-meta">Checked ${c.asOf} against ${rules ? "the " : ""}<a href="${c.sourceUrl}" target="_blank" rel="noopener">${c.sourceLabel}</a>.${rules ? "" : " We re-check when the budget law moves."}</p>
      <table class="compliance-table">
        <tbody>
          ${c.rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("")}
        </tbody>
      </table>
      ${c.note ? `<p class="compliance-note">${c.note}</p>` : ""}
    </div>
  </section>`;
}

// Where we go and who we already do this for.
function onTheGround(g, country) {
  if (!g) return "";
  const chips = (items) => `<div class="ground-chips">${items.map((i) => `<span>${i}</span>`).join("")}</div>`;
  return `
  <section>
    <div class="container">
      <div class="grid grid-2" style="gap:36px;">
        <div>
          <h2 class="ground-head">Where we work in ${country}</h2>
          ${chips(g.cities)}
          <p class="ground-note">${g.citiesNote}</p>
        </div>
        <div>
          <h2 class="ground-head">Sectors we already run</h2>
          ${chips(g.sectors)}
          <p class="ground-note">${g.sectorsNote}</p>
        </div>
      </div>
    </div>
  </section>`;
}

// What each type of company there usually needs, from data/marketsMore.js.
function sectorCards(cards, country) {
  if (!cards || !cards.length) return "";
  return `
  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">By type of business</span>
        <h2>What companies in ${country} ask us for</h2>
      </div>
      <div class="grid mw-local">
        ${cards.map((c) => `<div class="card"><h3>${c.t}</h3><p>${c.d}</p></div>`).join("")}
      </div>
    </div>
  </section>`;
}

// Clients in this country, from data/marketCards.js.
function ourWork(slug, country) {
  const list = CLIENTS[slug];
  if (!list) return "";
  return `
  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Our work</span>
        <h2>Our clients in ${country}</h2>
      </div>
      <div class="mw-grid">
        ${list
          .map((c) => {
            const body = `<span class="mw-logo"><img src="/images/clients/${c.logo}" alt="${c.name}" loading="lazy"></span><div><h3>${c.name}</h3><small>${c.sector}</small>${c.text ? `<p>${c.text}</p>` : ""}${c.href ? `<span class="card-more">Read the story &rarr;</span>` : ""}</div>`;
            return c.href ? `<a class="card mw-card" href="${c.href}">${body}</a>` : `<div class="card mw-card">${body}</div>`;
          })
          .join("")}
      </div>
    </div>
  </section>`;
}

// Arab country pages share one clear heading that matches their title tag.
// Lebanon keeps its own: /lebanon/ already targets "Zoho Partner in Lebanon".
const ARAB = {
  "saudi-arabia": "Riyadh, Saudi Arabia", uae: "the UAE", qatar: "Qatar", kuwait: "Kuwait", bahrain: "Bahrain", oman: "Oman", iraq: "Iraq",
  jordan: "Jordan", egypt: "Egypt", morocco: "Morocco", tunisia: "Tunisia", algeria: "Algeria", libya: "Libya",
};

const NAME = { uae: "the UAE" };

module.exports = function marketPage(entry, siblings, products, section) {
  const others = siblings.filter((e) => e.slug !== entry.slug);
  const apps = entry.zohoApps.map((s) => products.find((p) => p.slug === s)).filter(Boolean);

  return `
  <section class="product-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="${section.base}">${section.label}</a><span>/</span>${entry.country}</p>
      <div class="product-hero-icon-row">
        <span class="category-tag" style="margin-bottom:0;">${entry.kicker}</span>
      </div>
      <h1>${ARAB[entry.slug] ? `Zoho Partner in ${ARAB[entry.slug]}: ERP and CRM Systems` : entry.title}</h1>
      <p class="tagline lead" style="margin-bottom:24px;max-width:760px;">${entry.intro[0]}</p>
      <p style="margin:-8px 0 22px;font-weight:600;color:var(--color-primary-dark);">${entry.notice ? `CSP4TECH is a Zoho Authorized Partner with a client in ${entry.country}.` : `Your Zoho partner in ${NAME[entry.slug] || entry.country}: CSP4TECH is a Zoho Authorized Partner.`}${section.key === "lebanon" ? ` See all our work as a <a href="/lebanon/" style="text-decoration:underline;">Zoho partner in Lebanon</a>.` : ""}</p>
      <div class="hero-actions" style="justify-content:flex-start;margin-bottom:0;">
        <a href="/contact-us" class="btn btn-primary">Get a Free Consultation</a>
        <a href="https://wa.me/${config.whatsapp}" class="btn btn-ghost" target="_blank" rel="noopener">Message us on WhatsApp</a>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      ${entry.notice ? `<div class="mw-notice"><h2>${entry.notice.title}</h2><p>${entry.notice.text}</p></div>` : ""}
      ${factsStrip(entry.facts)}
      <p style="max-width:760px;margin-top:26px;">${entry.intro[1]}</p>
    </div>
  </section>

  ${ourWork(entry.slug, NAME[entry.slug] || entry.country)}

  ${atAGlance(entry.atAGlance, NAME[entry.slug] || entry.country)}

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Local setup</span>
        <h2>${entry.notice ? "What we prepare" : "What we set up"} for ${NAME[entry.slug] || entry.country}</h2>
      </div>
      <div class="grid mw-local">
        ${entry.local
          .map(
            (item) => `
        <div class="card">
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  ${complianceTable(entry.compliance, NAME[entry.slug] || entry.country, section.key === "markets")}

  ${entry.guides ? `
  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">${entry.guidesHeading ? "Read next" : "From VAT to payroll"}</span>
        <h2>${entry.guidesHeading || `Everything for ${entry.slug === "uae" ? "the UAE" : entry.country}: tax, e-invoicing and payroll`}</h2>
      </div>
      <div class="grid grid-4 mkt-guides">
        ${entry.guides.map((g) => `<a class="card card-link-block" href="${g.href}"><h3>${g.t}</h3><p>${g.d}</p><span class="card-more">Read more &rarr;</span></a>`).join("")}
      </div>
    </div>
  </section>` : ""}

  ${sectorCards(entry.sectorCards, NAME[entry.slug] || entry.country)}

  ${onTheGround(entry.onTheGround, entry.country)}

  <section class="section-alt">
    <div class="container split-head">
      <div>
        <span class="kicker">Zoho</span>
        <h2>${entry.notice ? "Zoho plan" : "Zoho implementation"} for ${NAME[entry.slug] || entry.country}</h2>
      </div>
      <p style="margin-bottom:0;">${entry.zoho}</p>
    </div>
    ${
      apps.length
        ? `
    <div class="container">
      <div class="related-products">
        ${apps
          .map(
            (p) =>
              `<a href="/zoho-products/${p.slug}">${p.logo ? `<img src="/images/logos/${p.logo}" alt="" width="16" height="16" class="nav-app-icon" loading="lazy" decoding="async">` : ""}${p.name}</a>`
          )
          .join("")}
      </div>
    </div>`
        : ""
    }
  </section>

  <section id="software">
    <div class="container split-head">
      <div>
        <span class="kicker">Software &amp; AI</span>
        <h2>Custom software development and AI in ${NAME[entry.slug] || entry.country}</h2>
      </div>
      <p style="margin-bottom:0;">${entry.software} CSP4TECH works as a custom software development and AI development company for businesses in ${NAME[entry.slug] || entry.country}, alongside our Zoho work.</p>
    </div>
    <div class="container">
      <div class="related-products">
        <a href="/ai-apps/custom-software-development">Custom software</a>
        <a href="/ai-apps/web-app-development">Web apps</a>
        <a href="/ai-apps/mobile-app-development">Mobile apps</a>
        <a href="/ai-apps/ai-agent-development">AI agents</a>
        <a href="/ai-apps/ai-chatbot-development">Chatbots</a>
        <a href="/ai-apps/ai-document-processing">Document AI</a>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container faq" style="max-width:760px;">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;">
        <span class="kicker">FAQ</span>
        <h2>Common questions</h2>
      </div>
      ${entry.faqs
        .map(
          (f) => `
      <details>
        <summary>${f.q}</summary>
        <p>${f.a}</p>
      </details>`
        )
        .join("")}
    </div>
  </section>

  ${
    others.length
      ? `
  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">${section.relatedKicker}</span>
        <h2>${section.relatedHeading}</h2>
      </div>
      <div class="related-products">
        ${others.map((e) => `<a href="${section.base}${e.slug}">${e.country}</a>`).join("")}
      </div>
    </div>
  </section>`
      : ""
  }

  <section${others.length ? ` class="section-alt"` : ""}>
    <div class="container">
      <div class="cta-band">
        <h2>Working in ${NAME[entry.slug] || entry.country}?</h2>
        <p>Tell us how your company works today. We reply within one business day, in Arabic or English, and suggest the next step.</p>
        <a href="/contact-us" class="btn btn-accent">Book a Free Consultation</a>
      </div>
    </div>
  </section>`;
};
