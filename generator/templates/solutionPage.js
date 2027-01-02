// Shared template for the /solutions/ and /ai-apps/ detail pages. Both data
// sets (generator/data/solutions.js and generator/data/aiApps.js) share one
// shape, so one template renders both; `section` supplies the base path,
// breadcrumb label and the wording around the related-pages strip.
const INDUSTRIES = require("../data/industryHub");
const INTEGRATIONS = require("../data/integrationPages");
const accounting = require("./accountingCountry");
const whatsapp = require("./whatsappAgent");
const voiceCall = require("./voiceCall");
const panel = require("./samplePanel");
const erpCountries = require("./erpCountries");
const erpIndustries = require("./erpIndustries");

const WARN = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="17" x2="12" y2="17"/></svg>`;
const CHECK = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

// Links from a solution page to the matching /industries pages, so each
// solution and its industry dashboards point at each other. Industry pages
// already link back through their own `solutions` list; this reads the same
// list in reverse, so the two directions cannot drift apart.
function industryLinks(entry, section) {
  if (section.key !== "solutions") return "";
  const total = INDUSTRIES.reduce((n, i) => n + i.businesses.length, 0);
  const matches = INDUSTRIES.filter((i) => i.solutions.includes(entry.slug));
  if (!matches.length) {
    return `
    <div class="container">
      <div class="ind-notlisted">
        <div>
          <span class="kicker">Industry dashboards</span>
          <h2>See it for your type of business</h2>
          <p>We have Zoho CRM dashboards for ${total} types of business across ${INDUSTRIES.length} industries, each with its own modules, numbers and follow-ups.</p>
        </div>
        <a href="/industries/" class="btn btn-primary">Find your industry</a>
      </div>
    </div>`;
  }
  const single = matches.length === 1;
  return `
    <div class="container">
      <div class="section-head">
        <span class="kicker">Industry dashboards</span>
        <h2>${single ? `${matches[0].name}: a dashboard for each type of business` : "See it for your type of business"}</h2>
        <p>${
          single
            ? `Pick yours to see the screen we would build inside Zoho CRM, the modules and what runs by itself.`
            : `This applies across ${matches.length} industries. Pick yours to see sample dashboards built inside Zoho CRM.`
        }</p>
      </div>
      <div class="ind-grid"${single ? ' style="grid-template-columns:minmax(0,1fr);"' : ""}>
        ${matches
          .map(
            (ind) => `
        <div class="ind-card" style="--acc:${ind.accent}">
          <div class="ind-card-head">
            <h3><a href="/industries/${ind.slug}">${ind.name}</a></h3>
            <span>${ind.businesses.length} types</span>
          </div>
          <ul>
            ${(single ? ind.businesses : ind.businesses.slice(0, 6))
              .map((b) => `<li><a href="/industries/${ind.slug}/${b.slug}">${b.name}</a></li>`)
              .join("")}
          </ul>
          <a class="ind-card-more" href="/industries/${ind.slug}">${single ? `${ind.name} overview` : `All ${ind.businesses.length} ${ind.short.toLowerCase()} dashboards`} &rarr;</a>
        </div>`
          )
          .join("")}
      </div>
      <p style="text-align:center;margin:28px 0 0;"><a href="/industries/" class="btn btn-ghost">All ${total} business types in ${INDUSTRIES.length} industries</a></p>
    </div>`;
}

module.exports = function solutionPage(entry, siblings, products, section) {
  if (section.key === "solutions" && entry.slug === "erp-solutions-lebanon") return require("./erpLebanon")(entry, products);
  const others = siblings.filter((e) => e.slug !== entry.slug);
  const apps = entry.zohoApps
    .map((slug) => products.find((p) => p.slug === slug))
    .filter(Boolean);
  const ints = (entry.integrations || []).map((s) => INTEGRATIONS.find((i) => i.slug === s)).filter(Boolean);

  // Each block is plain inner HTML; backgrounds alternate automatically so
  // adding or removing a block never leaves two grey sections touching.
  const blocks = [];
  const h = entry.h || {}; // page-specific section headings

  if (entry.answer) {
    blocks.push(`
    <div class="container split-head">
      <div>
        <span class="kicker">Short answer</span>
        <h2>${entry.answerQ}</h2>
      </div>
      <p class="split-head-aside">${entry.answer}</p>
    </div>
    <div class="container">
      <dl class="ind-glance">
        ${entry.bestFor ? `<div><dt>Best for</dt><dd>${entry.bestFor}</dd></div>` : ""}
        ${apps.length ? `<div><dt>Zoho apps</dt><dd>${apps.map((p) => p.name).join(", ")}</dd></div>` : ""}
        ${ints.length ? `<div><dt>Connects with</dt><dd>${ints.map((i) => i.name).join(", ")}</dd></div>` : ""}
        <div><dt>Where we work</dt><dd>${entry.where || "Offices in Beirut (head office), Riyadh and Noida, and active in the UAE. On site in Lebanon, remote across the region."}</dd></div>
        <div><dt>Languages</dt><dd>Arabic and English, for the system and the training</dd></div>
      </dl>
    </div>`);
  }

  if (entry.slug === "crm-software-lebanon") blocks.push(...require("./crmLebanon").blocks());

  if (entry.countries) blocks.push(erpIndustries(products), erpCountries());

  if (section.key === "solutions") blocks.push(...accounting.blocks(entry.slug));

  const isWa = entry.slug === "whatsapp-ai-agent";
  if (isWa) blocks.push(...whatsapp.blocks());
  if (entry.slug === "ai-voice-agents") blocks.push(voiceCall());

  if (entry.example) {
    const x = entry.example;
    const TICK = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
    const o = x.output;
    const outBody = o.kind === "table"
      ? `<table class="agx-table"><thead><tr>${o.head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${o.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody><tfoot><tr><td colspan="${o.head.length - 1}">${o.total[0]}</td><td>${o.total[1]}</td></tr></tfoot></table>`
      : `${o.score ? `<div class="agx-score"><span>Lead score</span><b>${o.score}</b><i style="--w:${o.score}%"></i></div>` : ""}${o.chips ? `<div class="agx-chips">${o.chips.map(([k, v]) => `<span><small>${k}</small>${v}</span>`).join("")}</div>` : ""}<p class="agx-msg">${o.body}</p>`;
    blocks.push(`
    <div class="container">
      <div class="section-head">
        <span class="kicker">Example</span>
        <h2>${h.example || `Watch the ${x.agent} at work`}</h2>
        <p>${h.exampleLead || `One run of the agent from start to finish, exactly as it happens inside ${x.app}.`}</p>
      </div>
      <div class="agx" style="--ac:${x.ac}">
        <div class="agx-bar">
          <span class="agx-app"><img src="/images/logos/${x.logo}" alt="" width="22" height="22">${x.app}</span>
          <span class="agx-who"><i></i>${x.agent} · ${x.company}</span>
        </div>
        <div class="agx-cols">
          <div class="agx-col">
            <span class="agx-step-no">1</span><h3>What happened</h3>
            <div class="agx-trigger"><small>${x.trigger.when}</small><b>${x.trigger.title}</b>
              <dl>${x.trigger.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
            </div>
          </div>
          <div class="agx-col">
            <span class="agx-step-no">2</span><h3>What the ${x.agent === "AI assistant" ? "AI" : "agent"} did</h3>
            <ol class="agx-steps">${x.steps.map((st) => `<li><span>${TICK}</span>${st}</li>`).join("")}</ol>
          </div>
          <div class="agx-col">
            <span class="agx-step-no">3</span><h3>What it prepared</h3>
            <div class="agx-out">
              <div class="agx-out-head"><b>${o.title}</b><span>${o.note}</span></div>
              ${outBody}
              <div class="agx-actions">${o.actions.map((a, n) => `<span class="${n === 0 ? "agx-primary" : ""}">${a}</span>`).join("")}</div>
            </div>
          </div>
        </div>
        <div class="agx-result"><span>${TICK}</span><p><b>Result.</b> ${x.result}</p></div>
      </div>
      <p class="agx-note">Example with sample data: ${x.company} and every name and figure shown are invented for illustration. On your system the ${x.agent === "AI assistant" ? "AI" : "agent"} works on your own records.</p>
    </div>`);
  }

  if (entry.panel) blocks.push(panel(entry.panel));

  if (entry.arabic) {
    blocks.push(`
    <div class="container">
      <div class="ar-block" lang="ar" dir="rtl">
        <h2>${entry.arabic.heading}</h2>
        <p>${entry.arabic.text}</p>
      </div>
    </div>`);
  }

  blocks.push(`
    <div class="container split-head">
      <div>
        <span class="kicker">Where it usually hurts</span>
        <h2>${h.problems || section.problemsHeading}</h2>
      </div>
      <p style="margin-bottom:0;">${entry.intro[1]}</p>
    </div>
    <div class="container">
      <ul class="feature-list feature-list-2">
        ${entry.problems.map((p) => `<li><span class="check check-warn">${WARN}</span>${p}</li>`).join("")}
      </ul>
    </div>`);

  blocks.push(`
    <div class="container">
      <div class="section-head">
        <span class="kicker">What we set up</span>
        <h2>${h.included || "What's included"}</h2>
      </div>
      <div class="grid grid-3 grid-3-fixed">
        ${entry.included
          .map(
            (item) => `
        <div class="card">
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </div>`
          )
          .join("")}
      </div>
    </div>`);

  if (isWa) blocks.push(whatsapp.rules());

  if (entry.measures) {
    blocks.push(`
    <div class="container">
      <div class="section-head">
        <span class="kicker">What you can measure</span>
        <h2>${h.measures || "The numbers you get once it runs"}</h2>
        <p>Each one comes straight from the records your team keeps, so it is right without anyone building a report.</p>
      </div>
      <div class="sol-measures">
        ${entry.measures.map((m) => `<div class="card"><h3>${m.t}</h3><p>${m.d}</p></div>`).join("")}
      </div>
    </div>`);
  }

  if (apps.length) {
    blocks.push(`
    <div class="container">
      <div class="section-head">
        <span class="kicker">Built on</span>
        <h2>${h.apps || "The Zoho apps this usually involves"}</h2>
      </div>
      <div class="related-products">
        ${apps
          .map(
            (p) =>
              `<a href="/zoho-products/${p.slug}">${p.logo ? `<img src="/images/logos/${p.logo}" alt="" width="16" height="16" class="nav-app-icon">` : ""}${p.name}</a>`
          )
          .join("")}
      </div>
      <p style="font-size:0.84rem;color:var(--color-ink-soft);margin-top:16px;max-width:680px;">The exact app list depends on what you already run and what you need. We agree it with you before anything is licensed.</p>
    </div>`);
  }

  if (entry.steps) {
    blocks.push(`
    <div class="container">
      <div class="section-head">
        <span class="kicker">How we set it up</span>
        <h2>${h.steps || "The steps, in the order we take them"}</h2>
      </div>
      <ol class="ind-steps">
        ${entry.steps.map((st, n) => `<li><span>${n + 1}</span><h3>${st.t}</h3><p>${st.d}</p></li>`).join("")}
      </ol>
    </div>`);
  }

  if (ints.length) {
    blocks.push(`
    <div class="container">
      <div class="section-head">
        <span class="kicker">Integrations</span>
        <h2>Connected to the tools you already use</h2>
      </div>
      <div class="int-grid">
        ${ints
          .map(
            (i) => `
        <a class="int-card" href="/integrations/${i.slug}">
          ${i.logo ? `<span class="int-mark"><img src="${i.logo}" alt="" width="28" height="28" loading="lazy" decoding="async"></span>` : `<span class="int-mark int-mark-text">${i.mark || i.name.charAt(0)}</span>`}
          <h3 style="font-size:1.05rem;margin:14px 0 6px;">${i.title}</h3>
          <p>${i.metaDescription}</p>
          <span class="ind-biz-go">How it works &rarr;</span>
        </a>`
          )
          .join("")}
      </div>
    </div>`);
  }

  if (entry.markets) {
    blocks.push(`
    <div class="container">
      <div class="section-head">
        <span class="kicker">${entry.marketsKicker || "By market"}</span>
        <h2>${h.markets || entry.marketsHeading || "Lebanon, Saudi Arabia and the region"}</h2>
        <p>${entry.marketsLead || "The same setup is adjusted for currency, tax and language in each market we work in."}</p>
      </div>
      <div class="grid grid-3 grid-3-fixed">
        ${entry.markets.map((m) => `<div class="card"><h3>${m.t}</h3><p>${m.d}</p></div>`).join("")}
      </div>
    </div>`);
  }

  if (entry.notFit) {
    blocks.push(`
    <div class="container">
      <div class="section-head">
        <span class="kicker">Straight talk</span>
        <h2>${h.notFit || "When this is not the right fit"}</h2>
        <p>We would rather say it now than halfway through a project.</p>
      </div>
      <ul class="feature-list" style="max-width:820px;margin:0 auto;">
        ${entry.notFit.map((n) => `<li><span class="check check-warn">${WARN}</span>${n}</li>`).join("")}
      </ul>
    </div>`);
  }

  const ind = industryLinks(entry, section);
  if (ind) blocks.push(ind);

  blocks.push(`
    <div class="container faq" style="max-width:760px;">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;">
        <span class="kicker">FAQ</span>
        <h2>${h.faq || "Common questions"}</h2>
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
    </div>`);

  if (others.length) {
    blocks.push(`
    <div class="container">
      <div class="section-head">
        <span class="kicker">${section.relatedKicker}</span>
        <h2>${section.relatedHeading}</h2>
      </div>
      <div class="related-products">
        ${others.map((e) => `<a href="${section.base}${e.slug}">${e.kicker}</a>`).join("")}
      </div>
    </div>`);
  }

  return `
  <section class="product-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="${section.base}">${section.label}</a><span>/</span>${entry.kicker}</p>
      ${section.key === "solutions" && [...accounting.SLUGS, "accounting-erp-software"].includes(entry.slug) ? accounting.switcher(entry.slug) : ""}
      <div class="product-hero-icon-row">
        <span class="category-tag" style="margin-bottom:0;">${entry.kicker}</span>
      </div>
      <h1>${h.h1 || entry.title}</h1>
      <p class="tagline lead" style="margin-bottom:24px;max-width:720px;">${entry.intro[0]}</p>
      <div class="hero-actions" style="justify-content:flex-start;margin-bottom:0;">
        <a href="/contact-us" class="btn btn-primary" data-open-contact>Get a Free Consultation</a>
        <a href="${section.base}" class="btn btn-ghost">See all ${section.label.toLowerCase()}</a>
      </div>
    </div>
  </section>
${blocks.map((b, i) => `
  <section${i % 2 === 0 ? ' class="section-alt"' : ""}>${b}
  </section>`).join("\n")}

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Want a straight answer on whether this fits?</h2>
        <p>Tell us how the work runs today. We'll tell you what we would change, what we would leave alone, and what it would take.</p>
        <a href="/contact-us" class="btn btn-accent" data-open-contact>Book a Free Consultation</a>
      </div>
    </div>
  </section>`;
};
