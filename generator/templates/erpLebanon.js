// A dedicated, conversion-focused ERP page. Keeps the shared header/footer,
// language variants, contact modal, buttons, brand tokens and schema pipeline.
const { copy: c, back: b } = require("../data/erpLebanonContent");
const INTEGRATIONS = require("../data/integrationPages");
const erpIndustries = require("./erpIndustries");
const erpCountries = require("./erpCountries");
const ICONS = {
  logistics: '<path d="M2 5h13v12H2zM15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  production: '<path d="M3 21V10l6 3V8l6 4V3h4l2 18H3Zm4-4h2m3 0h2m3 0h2"/>',
  sales: '<path d="M3 20h18M5 17v-4m5 4V9m5 8V5m5 12V3"/>',
  procurement: '<path d="M4 4h3l2 12h10l2-8H8M10 20h.01M18 20h.01"/>',
  inventory: '<path d="m3 7 9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7M12 11v10m-4-16 9 4"/>',
  finance: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m2-15a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 5"/>',
  analytics: '<path d="M3 3v18h18M7 15l4-5 4 3 5-7"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  link: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>'
};
const icon = (kind, size = 22) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[kind] || ICONS.layers}</svg>`;
const textLink = (href, label) => `<a class="erp-lb-link" href="${href}"><span>${label}</span>${icon("link", 17)}</a>`;
const head = (title, lead = "") => `<div class="section-head erp-lb-head"><h2>${title}</h2>${lead ? `<p>${lead}</p>` : ""}</div>`;
const contact = (label, cls = "btn-primary") => `<a href="/contact-us" class="btn ${cls}" data-open-contact>${label}</a>`;
const proof = (label) => `<li>${icon("check",18)}<span>${label}</span></li>`;
const cards = (items) => items.map(x=>`<article class="card erp-lb-card"><h3>${x.title}</h3><p>${x.text}</p></article>`).join("");
function platform(p, main) {
  return `<article class="erp-lb-platform ${main ? "erp-lb-platform-main" : ""}">
    <div class="erp-lb-platform-top"><span class="erp-lb-platform-logo"><img src="${p.logo}" alt="" width="40" height="40" loading="lazy"></span><span class="erp-lb-platform-label">${p.tag}</span></div>
    <h3>${p.name}</h3><p>${p.desc}</p>
    ${p.features ? `<ul class="erp-lb-proof">${p.features.map(proof).join("")}</ul>` : ""}
    ${textLink(p.href,p.link)}
  </article>`;
}
// A compact photorealistic illustration with native radio controls. The pulse
// is CSS-only; content and SEO never depend on JavaScript or a 3D engine.
function ecosystem() {
  const areas = [
    { kind: "production", title: "Production", detail: "Production planning, work orders and quality control" },
    c.workflow.find(w => w.kind === "sales"),
    c.workflow.find(w => w.kind === "inventory"),
    c.workflow.find(w => w.kind === "finance"),
    { kind: "people", title: "HR", detail: "Employee records, attendance and leave" },
    { kind: "logistics", title: "Logistics", detail: "Dispatch, shipment tracking and delivery coordination" }
  ];
  return `<figure class="erp-lb-workflow erp-lb-ecosystem">
    <div class="erp-lb-workflow-panel erp-lb-scene-panel">
      <div class="erp-lb-workflow-head"><span class="erp-lb-brand-icon">${icon("layers",24)}</span><div><strong>Connected manufacturing operations</strong><span>${c.workflowSub}</span></div></div>
      <div class="erp-lb-scene">
        <img class="erp-lb-scene-img" src="/images/hero/erp-manufacturing.webp" srcset="/images/hero/erp-manufacturing-sm.webp 640w, /images/hero/erp-manufacturing.webp 1120w" sizes="(max-width:760px) calc(100vw - 48px), (max-width:1240px) 48vw, 640px" width="1120" height="701" alt="" fetchpriority="high" decoding="async">
        ${areas.map(w => `<label class="erp-lb-scene-marker marker-${w.kind}" for="erp-scene-${w.kind}" aria-hidden="true"><span></span></label><span class="erp-lb-scene-signal signal-${w.kind}" aria-hidden="true"></span>`).join("")}
      </div>
      <div role="radiogroup" aria-label="Connected manufacturing operations" class="erp-lb-scene-options">
        ${areas.map((w,i)=>`<label class="erp-lb-scene-option"><input type="radio" id="erp-scene-${w.kind}" name="erp-scene-module" aria-describedby="erp-scene-info-${w.kind}" ${i===0?"checked":""}><span>${icon(w.kind,18)}<span>${w.title}</span></span></label>`).join("")}
      </div>
      <div class="erp-lb-scene-details">
        ${areas.map(w=>`<div id="erp-scene-info-${w.kind}" class="erp-lb-scene-info info-${w.kind}"><strong>${w.title}</strong><span>${w.detail}</span></div>`).join("")}
      </div>
    </div>
    <figcaption>Illustrative example of how production, inventory, sales, finance, HR and logistics can be connected through ERP. Exact modules depend on your implementation.</figcaption>
  </figure>`;
}
module.exports = function erpLebanon(entry, products) {
  const ints = entry.integrations.map((slug) => INTEGRATIONS.find((i) => i.slug === slug)).filter(Boolean);
  const chips = (list) => `<div class="related-products erp-lb-chips">${list.map(([label, href]) => `<a href="${href}">${label}</a>`).join("")}</div>`;
  return `
  <section class="product-hero erp-lb erp-lb-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/solutions/">Solutions</a><span>/</span>${entry.kicker}</p>
      <div class="erp-lb-hero-grid">
        <div class="erp-lb-hero-copy">
          <h1>${c.title}</h1>
          <p class="erp-lb-hero-sub">${c.heroSub}</p>
          <p class="lead">${c.heroLead}</p>
          <div class="erp-lb-actions">${contact(c.demo)}<a class="btn btn-ghost" href="#erp-platforms">${c.explore}</a></div>
          <ul class="erp-lb-proof erp-lb-hero-proof">${[c.partner,c.local,c.bilingual].map(proof).join("")}</ul>
        </div>
        ${ecosystem()}
      </div>
    </div>
  </section>
  <section class="erp-lb erp-lb-benefits">
    <div class="container">
      ${head(c.proofTitle,c.proofText)}
      <div class="erp-lb-grid erp-lb-three">${cards(c.proofItems)}</div>
      <div class="erp-lb-answer">
        <div><h2>${entry.answerQ}</h2><p>${entry.answer}</p></div>
        <div><h3>${b.problemsTitle}</h3><ul class="feature-list">${entry.problems.map(p=>`<li><span class="check check-warn"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 7v6M12 17v.01"/></svg></span>${p}</li>`).join("")}</ul></div>
      </div>
    </div>
  </section>
  <section class="erp-lb section-alt" id="erp-platforms">
    <div class="container">
      ${head(c.platformTitle,c.platformLead)}
      <div class="erp-lb-platforms">
        ${platform(c.platforms[0],true)}
        <div class="erp-lb-platform-side">${c.platforms.slice(1).map(p=>platform(p,false)).join("")}</div>
      </div>
      <p class="erp-lb-note">${c.partnerClarification}</p>
    </div>
  </section>
  <section class="erp-lb">
    <div class="container">
      ${head(c.modulesTitle,c.modulesLead)}
      <div class="erp-lb-grid erp-lb-three">${c.modules.map(m=>`<article class="card erp-lb-card erp-lb-module"><span class="erp-lb-icon">${icon(m.kind,25)}</span><h3>${m.title}</h3><p>${m.text}</p>${textLink(m.href,m.link)}</article>`).join("")}</div>
    </div>
  </section>
  <section class="erp-lb erp-lb-ai">
    <div class="container">
      <div class="erp-lb-ai-panel">
        <div><h2>${c.aiTitle}</h2><p>${c.aiLead}</p>${textLink("/ai-apps/erp-ai-agent",c.aiLink)}</div>
        <ul class="erp-lb-proof">${c.aiBullets.map(proof).join("")}</ul>
      </div>
    </div>
  </section>
  <section class="erp-lb section-alt">
    <div class="container">
      ${head(c.localTitle,entry.marketsLead)}
      <div class="erp-lb-grid erp-lb-two">${entry.markets.map(m=>`<article class="card erp-lb-card"><h3>${m.t}</h3><p>${m.d}</p></article>`).join("")}</div>
      <p class="erp-lb-note">${c.localCards[3].text}</p>
    </div>
  </section>
  <section class="erp-lb">
    ${erpIndustries(products)}
    <div class="container erp-lb-more">
      <h3>${b.industryMore}</h3>
      ${chips(b.industryLinks)}
    </div>
  </section>
  <section class="erp-lb section-alt">
    <div class="container">
      ${head(c.casesTitle,c.casesLead)}
      <div class="erp-lb-grid erp-lb-three">${c.cases.map(s=>`<article class="card erp-lb-card erp-lb-case"><div class="erp-lb-case-logo"><img src="/images/clients/${s.logo}" alt="${s.name}" width="140" height="64" loading="lazy"></div><p class="erp-lb-sector">${s.sector}</p><h3>${s.name}</h3><p>${s.text}</p>${textLink(s.href,c.caseLink)}</article>`).join("")}</div>
      <div class="erp-lb-center-link"><a href="/case-studies/" class="btn btn-ghost">${c.caseAll}</a></div>
    </div>
  </section>
  <section class="erp-lb">
    <div class="container">
      ${head(c.processTitle,c.processLead)}
      <ol class="erp-lb-steps">${c.steps.map((s,index)=>`<li><span class="erp-lb-step-number" aria-hidden="true">${index+1}</span><h3>${s.title}</h3><p>${s.text}</p></li>`).join("")}</ol>
      <div class="erp-lb-pricing"><div><h2>${c.pricingTitle}</h2><p>${c.pricingText}</p></div>${contact(c.priceLink)}</div>
    </div>
  </section>
  <section class="erp-lb section-alt">
    <div class="container">
      ${head(b.measuresTitle,b.measuresLead)}
      <div class="sol-measures">${entry.measures.map(m=>`<div class="card"><h3>${m.t}</h3><p>${m.d}</p></div>`).join("")}</div>
      <div class="erp-lb-more"><h3>${b.appsTitle}</h3>${chips(entry.zohoApps.map(slug=>products.find(p=>p.slug===slug)).filter(Boolean).map(p=>[p.name,`/zoho-products/${p.slug}`]))}</div>
      <div class="erp-lb-more"><h3>${b.integrationsTitle}</h3>${chips(ints.map(i=>[i.title,`/integrations/${i.slug}`]))}</div>
      <div class="erp-lb-more"><h3>${b.notFitTitle}</h3><p>${entry.notFit[0]}</p></div>
    </div>
  </section>
  <section class="erp-lb">
    <div class="container">
      ${head(c.faqTitle)}
      <div class="faq erp-lb-faq">${entry.faqs.map(f=>`<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}</div>
    </div>
  </section>
  <section class="erp-lb section-alt">
    ${erpCountries()}
    <div class="container erp-lb-more">
      <h3>${b.relatedTitle}</h3>
      ${chips(b.related)}
    </div>
  </section>
  <section class="erp-lb erp-lb-last">
    <div class="container"><div class="cta-band"><h2>${c.ctaTitle}</h2><p>${c.ctaText}</p>${contact(c.contact,"btn-accent")}</div></div>
  </section>`;
};
