// /integrations hub and one page per integration. Data in
// generator/data/integrationPages.js; industries linked from industryHub.
const INDUSTRIES = require("../data/industryHub");
const { faqBlock, ctaBlock, appsBlock, esc } = require("./industryPages");

const BASE = "/integrations/";
const moduleShot = require("./moduleShot");
const CHECK = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
const WARN = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="17" x2="12" y2="17"/></svg>`;

function mark(i) {
  return i.logo
    ? `<span class="int-mark"><img src="${i.logo}" alt="" width="28" height="28" loading="lazy" decoding="async"></span>`
    : `<span class="int-mark int-mark-text">${esc(i.mark || i.name.charAt(0))}</span>`;
}

function hubPage(list) {
  return `
  <section class="product-hero ind-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span>Integrations</p>
      <span class="category-tag">Integrations</span>
      <h1>Connect Zoho to the tools you already use</h1>
      <p class="tagline lead" style="max-width:760px;">WhatsApp, your POS, Shopify, payment gateways, Gmail and Outlook, your phone system, and the systems that have no ready connector. Each page below explains what moves between the two, how we set it up and where the limits are.</p>
      <div class="hero-actions" style="justify-content:flex-start;margin-bottom:0;">
        <a href="/contact-us" class="btn btn-primary" data-open-contact>Book your free demo</a>
        <a href="/services/zoho-integration" class="btn btn-ghost">Our integration service</a>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="int-grid">
        ${list
          .map(
            (i) => `
        <a class="int-card" href="${BASE}${i.slug}">
          ${mark(i)}
          <h2>${i.title}</h2>
          <p>${i.metaDescription}</p>
          <span class="ind-biz-go">How it works &rarr;</span>
        </a>`
          )
          .join("")}
      </div>
    </div>
  </section>

  ${faqBlock(HUB_FAQS, false)}
  ${ctaBlock("Not sure if your system can connect?", "Tell us what it is on a free call. We check what it can share and tell you plainly whether it is worth connecting.")}`;
}

const HUB_FAQS = [
  { q: "Which systems can Zoho connect to?", a: "Zoho has ready connectors for many common tools, such as WhatsApp, Shopify, Gmail, Outlook and many phone and payment providers. For others, we connect through their API, webhooks or scheduled files." },
  { q: "Do integrations cost extra in Zoho?", a: "Many are included in Zoho plans. Some depend on the other provider, such as WhatsApp conversation fees or gateway fees, which we explain before you start." },
  { q: "What if our system has no API?", a: "If it can export files, we can import them on a schedule. If it cannot share data at all, we tell you it cannot be connected reliably." },
  { q: "Which other tools connect to Zoho CRM?", a: "Besides the pages above: Google Ads, Outlook, Slack, Twilio, Zapier and Make, Amazon through Zoho Inventory, SAP Business One through its API, and property portals such as Property Finder and Bayut through their lead feeds. Ask us about the one you use." },
];

function integrationPage(i, list, products) {
  const others = list.filter((x) => x.slug !== i.slug);
  const inds = i.useCases.map((s) => INDUSTRIES.find((x) => x.slug === s)).filter(Boolean);
  return `
  <section class="product-hero ind-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="${BASE}">Integrations</a><span>/</span>${i.kicker}</p>
      <div class="product-hero-icon-row">${mark(i)}<span class="category-tag" style="margin-bottom:0;">${i.kicker}</span></div>
      <h1>${i.title}</h1>
      <p class="tagline lead" style="max-width:760px;">${i.intro[0]}</p>
      <div class="hero-actions" style="justify-content:flex-start;margin-bottom:0;">
        <a href="/contact-us" class="btn btn-primary" data-open-contact>Book your free demo</a>
        <a href="${BASE}" class="btn btn-ghost">All integrations</a>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container split-head">
      <div>
        <span class="kicker">Short answer</span>
        <h2>${i.answerQ}</h2>
      </div>
      <p class="split-head-aside">${i.answer}</p>
    </div>
    <div class="container"><p style="max-width:820px;margin:0;">${i.intro[1]}</p></div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">What moves between the two</span>
        <h2>What the ${i.name} connection does</h2>
      </div>
      <div class="grid grid-3 grid-3-fixed">
        ${i.syncs.map((s) => `<div class="card"><h3>${s.t}</h3><p>${s.d}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">How we set it up</span>
        <h2>Four steps, in this order</h2>
      </div>
      <ol class="ind-steps ind-steps-4">
        ${i.steps.map((s, n) => `<li><span>${n + 1}</span><h3>${s.t}</h3><p>${s.d}</p></li>`).join("")}
      </ol>
    </div>
  </section>

  ${
    inds.length
      ? `
  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Who uses it most</span>
        <h2>Industries where this connection matters</h2>
        <p>See the dashboards we build for each, with the ${i.name} connection in place.</p>
      </div>
      <div class="ind-chips" style="justify-content:center;">
        ${inds.map((x) => `<a href="/industries/${x.slug}">${x.name}</a>`).join("")}
      </div>
    </div>
  </section>`
      : ""
  }

  ${appsBlock(i.apps, products, true, "The Zoho apps that take part in this connection.")}

  <section>
    <div class="container">
      ${moduleShot.regional(i.slug, i.name) ? moduleShot.regional(i.slug, i.name) + '<div style="height:56px"></div>' : ""}
      <div class="section-head">
        <span class="kicker">Before you start</span>
        <h2>The honest limits</h2>
        <p>What we tell every client on the first call, so nothing comes as a surprise later.</p>
      </div>
      <ul class="feature-list" style="max-width:820px;margin:0 auto;">
        ${i.limits.map((l) => `<li><span class="check check-warn">${WARN}</span>${l}</li>`).join("")}
      </ul>
    </div>
  </section>

  ${faqBlock(i.faqs, true)}

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">More integrations</span>
        <h2>Other tools we connect to Zoho</h2>
      </div>
      <div class="related-products">
        ${others.map((o) => `<a href="${BASE}${o.slug}">${o.title}</a>`).join("")}
        <a href="/services/zoho-integration">Zoho integration services</a>
      </div>
    </div>
  </section>

  ${ctaBlock(`Want ${i.name} connected to your Zoho?`, "Free discovery call: tell us what you use today. We check what can connect and tell you plainly what it would take.")}`;
}

module.exports = { hubPage, integrationPage, BASE, CHECK };
