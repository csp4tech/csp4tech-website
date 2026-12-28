// Templates for the /industries/ section: the hub, one page per industry and
// one page per business type. The dashboards are rebuilt in HTML from the
// "CSP Zoho Vibe mini-apps" design canvas (generator/data/industryDashboards.js)
// so they are real text that search engines and screen readers can read, and
// they reflow on a phone instead of being a fixed 1080px image.
//
// Every dashboard is labelled as sample data: the company names and figures
// on it are invented for illustration, never a client's system.

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// "an agricultural supplier", "a university", "an MEP company"
const marketCards = require("../data/marketCards");
const flags = require("../data/flags");
const an = (t) => (/^([aeio]|u(?!ni|se)|(?:MEP|NGO|HR)\b)/i.test(t) ? "an " : "a ") + t;
// Lower case, with short names such as HR and AC left in capitals.
const low = (t) => t.toLowerCase().replace(/\b(ac|hr|pr|mep|cctv|tv)\b/g, (m) => m.toUpperCase()).replace(/\bngos\b/g, "NGOs").replace(/^it /, "IT ").replace("airbnb", "Airbnb");
const BASE = "/industries/";
const INTEGRATIONS = require("../data/integrationPages");

// The same five steps on every page. They come from the canvas's closing
// artboard, so the site and the Instagram carousel promise the same thing.
const STEPS = [
  { t: "Free discovery call", d: "Tell us what you track today, even if it lives in Excel sheets, WhatsApp groups or a notebook." },
  { t: "We map your screen", d: "Together we agree the modules, the fields and the handful of numbers you want to see first every morning." },
  { t: "We build it inside Zoho CRM", d: "No separate app to log into. The dashboard runs inside your Zoho CRM, on your live data, with your users and permissions." },
  { t: "We train your team", d: "Short sessions in Arabic or English, built around your own records rather than a demo account." },
  { t: "We adjust it as you use it", d: "After go-live the first weeks always show something to change. We change it." },
];

const CHECK = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
const WARN = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="17" x2="12" y2="17"/></svg>`;
const ARROW = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

// ---------------------------------------------------------------------------
// The dashboard mock-up
// ---------------------------------------------------------------------------

// Value scale for the sample charts (Dec 2026): line charts are scaled from
// the highlighted point in chartTip ("Dec · 364" = the last point of the main
// line); bar charts use their own bar heights. Ticks are round numbers and
// draw their own gridlines (the SVG's fixed gridlines are hidden by CSS).
function niceStep(raw) {
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const f = raw / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
}
function yAxis(d) {
  const svgStr = d.chartSvg || "";
  let perPx = 1;
  const tipNum = d.chartTip && parseFloat(String(d.chartTip).replace(/[^0-9.]/g, ""));
  const lines = [...svgStr.matchAll(/<polyline[^>]*points="([^"]+)"[^>]*>/g)];
  if (tipNum && lines.length) {
    const main = lines[lines.length - 1][1].trim().split(/\s+/);
    const lastY = parseFloat(main[main.length - 1].split(",")[1]);
    if (lastY < 200) perPx = tipNum / (200 - lastY);
  }
  const top = 200 * perPx;
  const step = niceStep(top / 4);
  const fmt = (v) => (v >= 1000 ? (v / 1000).toFixed(v % 1000 ? 1 : 0) + "K" : String(+v.toFixed(1)));
  const ticks = [];
  for (let v = 0; v <= top * 0.92; v += step) ticks.push(v);
  return `<div class="dash-y" aria-hidden="true">${ticks.map((v) => `<span style="top:${(1 - v / top) * 100}%"><em>${fmt(v)}</em></span>`).join("")}</div>`;
}

// Some generated charts had a title period that did not match their axis
// ("per month" over weekdays, "per week" over months). Align them.
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function alignPeriod(d) {
  const x = d.xLabels || [];
  const isW = x.some((v) => WEEKDAYS.includes(v));
  const isM = x.some((v) => MONTHS.includes(v));
  let title = d.chartTitle || "";
  let xLabels = x;
  if (/per month/i.test(title) && isW) xLabels = MONTHS.slice(12 - x.length);
  if (/per (day|week)|this week|today/i.test(title) && isM) title = title.replace(/per (day|week)|this week|today/i, "per month");
  if (/per month|this month/i.test(title) && isW && xLabels === x) title = title.replace(/per month|this month/i, "this week");
  return { ...d, chartTitle: title, xLabels };
}

function dashboard(d0, { caption = true } = {}) {
  const d = alignPeriod(d0);
  const side = `
      <aside class="dash-side" aria-hidden="true">
        <div class="dash-brand"><span>${esc(d.name.charAt(0))}</span><b>${esc(d.name)}</b></div>
        <div class="dash-nav-item is-active">${esc(d.sideFirst || "Dashboard")}</div>
        ${d.groups
          .map(
            (g) => `
        <div class="dash-nav-group">${esc(g.label)}</div>
        ${g.items
          .map((it) => `<div class="dash-nav-item">${esc(it.name)}${it.count ? `<i>${esc(it.count)}</i>` : ""}</div>`)
          .join("")}`
          )
          .join("")}
      </aside>`;

  const kpis = d.kpis
    .map(
      (k) => `
          <div class="dash-kpi"><span>${esc(k.label)}</span><b>${esc(k.value)}</b><small>${esc(k.note)}</small></div>`
    )
    .join("");

  const chart = `
          <div class="dash-panel dash-chart">
            <div class="dash-panel-head"><b>${esc(d.chartTitle)}</b>${d.chartTip ? `<span class="dash-tip">${esc(d.chartTip)}</span>` : ""}</div>
            ${
              d.legend.length
                ? `<div class="dash-legend">${d.legend.map((l) => `<span><i style="background:${l.color}"></i>${esc(l.name)}</span>`).join("")}</div>`
                : ""
            }
            <div class="dash-svg has-axis">${yAxis(d)}${d.chartSvg}</div>
            <div class="dash-x">${d.xLabels.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
          </div>`;

  let right;
  if (d.donutRows && d.donutRows.length) {
    right = `
            <div class="dash-donut">
              <div class="dash-donut-svg">${d.donutSvg}</div>
              <div class="dash-donut-rows">
                ${d.donutRows
                  .map((r) => `<div><i style="background:${r.color}"></i><span>${esc(r.name)}</span><b>${esc(r.value)}</b></div>`)
                  .join("")}
              </div>
            </div>`;
  } else if (d.progress && d.progress.length) {
    right = d.progress
      .map(
        (p) => `
            <div class="dash-prog"><div><b>${esc(p.name)}</b><span>${esc(p.value)}</span></div><u><i style="width:${Number(p.pct) || 0}%;background:${p.color}"></i></u></div>`
      )
      .join("");
  } else {
    right = d.rows
      .map(
        (r) => `
            <div class="dash-row-item">
              <span class="dash-av" style="background:${r.avatarBg || "#64748B"}">${esc(r.initial)}</span>
              <div><b>${esc(r.name)}</b><small>${esc(r.meta)}</small></div>
              ${r.status ? `<em style="color:${r.statusFg || "#334155"};background:${r.statusBg || "#F1F5F9"}">${esc(r.status)}</em>` : ""}
            </div>`
      )
      .join("");
  }

  const list = `
          <div class="dash-panel dash-list">
            <div class="dash-panel-head"><b>${esc(d.listTitle)}</b>${d.listCount ? `<span>${esc(d.listCount)}</span>` : ""}</div>
            ${right}
          </div>`;

  const minis = d.minis
    .map(
      (m) => `
          <div class="dash-mini"><span>${esc(m.label)}</span><div><small>${esc(m.metric)}</small><b style="color:${m.color || "inherit"}">${esc(m.value)}</b></div></div>`
    )
    .join("");

  return `
  <figure class="dash" style="--acc:${d.accent || "#008077"}">
    <div class="dash-frame">
      ${side}
      <div class="dash-main">
        <div class="dash-top">
          <div><span class="dash-label">${esc(d.label)}</span><span class="dash-co">${esc(d.company)}</span></div>
          ${d.newButton ? `<span class="dash-new" aria-hidden="true">${esc(d.newButton)}</span>` : ""}
        </div>
        <p class="dash-hl">${esc(d.headline)}</p>
        <p class="dash-sub">${esc(d.sub)}</p>
        <div class="dash-kpis">${kpis}
        </div>
        <div class="dash-panels">${chart}${list}
        </div>
        <div class="dash-minis">${minis}
        </div>
      </div>
    </div>
    ${
      caption
        ? `<figcaption>Sample dashboard for ${esc(low(d.name))}, built inside Zoho CRM. ${esc(d.company)} and every figure on it are invented for illustration; yours runs on your own live data.</figcaption>`
        : ""
    }
  </figure>`;
}

// ---------------------------------------------------------------------------
// Shared blocks
// ---------------------------------------------------------------------------
function stepsBlock(alt) {
  return `
  <section${alt ? ' class="section-alt"' : ""}>
    <div class="container">
      <div class="section-head">
        <span class="kicker">How we build it</span>
        <h2>From a discovery call to a screen your team actually opens</h2>
      </div>
      <ol class="ind-steps">
        ${STEPS.map((s, i) => `<li><span>${i + 1}</span><h3>${s.t}</h3><p>${s.d}</p></li>`).join("")}
      </ol>
    </div>
  </section>`;
}

function appsBlock(appSlugs, products, alt, note) {
  const apps = appSlugs.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
  if (!apps.length) return "";
  return `
  <section${alt ? ' class="section-alt"' : ""}>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Built on</span>
        <h2>The Zoho apps behind it</h2>
        <p>${note || "Zoho CRM carries the dashboard. The other apps join only where they earn their place."}</p>
      </div>
      <div class="related-products">
        ${apps
          .map(
            (p) =>
              `<a href="/zoho-products/${p.slug}">${p.logo ? `<img src="/images/logos/${p.logo}" alt="" width="16" height="16" class="nav-app-icon" loading="lazy" decoding="async">` : ""}${p.name}</a>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

// "Zoho apps this business needs": shown right under the dashboard on
// every business page, one card per app with what it does for this type of
// business. The first app is the core; the rest join where they are needed.
const APP_ROLE = {
  crm: (b) => `Runs the ${b.single} dashboard: customers, deals, follow-ups and reports in one place.`,
  bookings: () => "Online booking, staff calendars and automatic reminders.",
  books: () => "Invoices, payments, VAT and multi-currency (USD/LBP) accounts.",
  desk: () => "Customer requests and complaints tracked until they are solved.",
  analytics: () => "Owner reports that combine sales, finance and operations.",
  inventory: () => "Stock, purchase orders, warehouses and reorder alerts.",
  commerce: () => "Your online store, with orders flowing into stock and accounts.",
  creator: (b) => `Custom screens for the parts of ${an(b.single)} that no standard app covers.`,
  marketingplus: () => "WhatsApp, email and social campaigns that bring customers back.",
  forms: () => "Online forms for enquiries, registrations and intake.",
  expense: () => "Staff expenses, receipts and approvals.",
  salesiq: () => "Live chat on your website, with every chat saved to the CRM.",
  practice: () => "Client work, deadlines and billing for accounting practices.",
  recruit: () => "Job openings, candidates and interviews in one pipeline.",
  billing: () => "Subscriptions, contracts and recurring invoices.",
  people: () => "Employee records, attendance and leave.",
};
function appsNeeded(b, products) {
  const apps = b.apps.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
  if (!apps.length) return "";
  return `
  <section class="ind-apps-needed">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Zoho apps you need</span>
        <h2>The Zoho platform for ${an(esc(b.single))}</h2>
        <p>The apps we set up for ${esc(low(b.name))}, and what each one does. Start with the core and add the rest when you need them.</p>
      </div>
      <div class="ind-apps-grid">
        ${apps
          .map(
            (p, i) => `
        <a class="ind-app-card" href="/zoho-products/${p.slug}">
          <span class="ind-app-top">
            ${p.logo ? `<img src="/images/logos/${p.logo}" alt="" width="32" height="32" loading="lazy" decoding="async">` : `<span class="ind-app-dot" aria-hidden="true">Z</span>`}
            <span class="ind-app-name">${p.name}</span>
            ${i === 0 ? `<span class="ind-app-badge">Core</span>` : ""}
          </span>
          <span class="ind-app-role">${(APP_ROLE[p.slug] || (() => p.tagline || ""))(b)}</span>
        </a>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

function faqBlock(faqs, alt) {
  return `
  <section${alt ? ' class="section-alt"' : ""}>
    <div class="container faq" style="max-width:760px;">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;">
        <span class="kicker">FAQ</span>
        <h2>Common questions</h2>
      </div>
      ${faqs
        .map(
          (f) => `
      <details>
        <summary>${f.q}</summary>
        <p>${f.a}</p>
      </details>`
        )
        .join("")}
    </div>
  </section>`;
}

function ctaBlock(heading, text) {
  return `
  <section>
    <div class="container">
      <div class="cta-band">
        <h2>${heading}</h2>
        <p>${text}</p>
        <div class="hero-actions" style="justify-content:center;margin:0;">
          <a href="/contact-us" class="btn btn-accent" data-open-contact>Book your free demo</a>
        </div>
      </div>
    </div>
  </section>`;
}

function solutionLinks(slugs, solutions) {
  return slugs
    .map((s) => solutions.find((e) => e.slug === s))
    .filter(Boolean)
    .map((e) => `<a href="/solutions/${e.slug}">${e.title}</a>`)
    .join("");
}

// ---------------------------------------------------------------------------
// Hub: /industries
// ---------------------------------------------------------------------------
const SECTORS = require("../data/sectors");

function hubPage(industries, hub, products) {
  const total = industries.reduce((n, i) => n + i.businesses.length, 0);
  const featured = industries.find((i) => i.slug === hub.featured.industry).businesses.find((b) => b.slug === hub.featured.business);
  return `
  <section class="product-hero ind-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span>Industries</p>
      <span class="category-tag">Industries</span>
      <h1>${hub.h1}</h1>
      <p class="tagline lead" style="max-width:760px;">${hub.lead}</p>
      <div class="hero-actions" style="justify-content:flex-start;margin-bottom:0;">
        <a href="/contact-us" class="btn btn-primary" data-open-contact>Book your free demo</a>
        <a href="#all-industries" class="btn btn-ghost">Find your sector</a>
      </div>
    </div>
  </section>

  <section class="ind-showcase">
    <div class="container">
      <div class="section-head">
        <span class="kicker">What it looks like</span>
        <h2>One example: ${low(featured.name)}</h2>
        <p>We build a screen like this for each type of business, with its own modules, numbers and charts. <a href="${BASE}${featured.industry}/${featured.slug}">See the full ${low(featured.name)} page</a>.</p>
      </div>
      ${dashboard(featured)}
    </div>
  </section>

  <section class="section-alt" id="all-industries">
    <div class="container">
      <div class="section-head">
        <h2>The sectors we work in</h2>
        <p>Open your sector to see how we set it up and which dashboards it uses.</p>
      </div>
      <div class="hub-sectors">
        ${SECTORS.map((s) => `
        <div id="${s.id}">
          <h3>${s.name}</h3>
          <p>${s.text}</p>
          ${s.pages.map((slug) => { const ind = industries.find((i) => i.slug === slug); return `<a href="${BASE}${slug}">${ind.name}</a>`; }).join("")}
        </div>`).join("")}
      </div>
    </div>
  </section>

  <section>
    <div class="container split-head">
      <div>
        <span class="kicker">What you get</span>
        <h2>${hub.whatHeading}</h2>
      </div>
      <p class="split-head-aside">${hub.whatAside}</p>
    </div>
    <div class="container">
      <div class="grid grid-3 grid-3-fixed">
        ${hub.what.map((w) => `<div class="card"><h3>${w.t}</h3><p>${w.d}</p></div>`).join("")}
      </div>
    </div>
  </section>

  ${stepsBlock(true)}

  <section>
    <div class="container">
      <div class="ind-notlisted">
        <div>
          <span class="kicker">Industry not listed?</span>
          <h2>We'll build yours.</h2>
          <p>The ${total} screens on this site are starting points, not a catalogue. If your business is not here, or runs differently from the example, we design the dashboard around how you work.</p>
        </div>
        <a href="/contact-us" class="btn btn-primary" data-open-contact>Tell us what you track today</a>
      </div>
    </div>
  </section>

  ${faqBlock(hub.faqs, true)}
  ${ctaBlock("See your own business on one screen", "Free discovery call: tell us what you track today. We build it inside your Zoho CRM, on your live data, and train your team in Arabic or English.")}`;
}

// ---------------------------------------------------------------------------
// Industry page: /industries/<industry>
// ---------------------------------------------------------------------------
function industryPage(ind, industries, products, solutions) {
  const featured = ind.businesses.find((b) => b.slug === ind.featured) || ind.businesses[0];
  const others = industries.filter((i) => i.slug !== ind.slug);
  return `
  <section class="product-hero ind-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="${BASE}">Industries</a><span>/</span>${ind.name}</p>
      <span class="category-tag">${ind.name}</span>
      <h1>${ind.h1}</h1>
      <p class="tagline lead" style="max-width:760px;">${ind.lead}</p>
      <div class="hero-actions" style="justify-content:flex-start;margin-bottom:0;">
        <a href="/contact-us" class="btn btn-primary" data-open-contact>Book your free demo</a>
        <a href="#types" class="btn btn-ghost">See the ${ind.businesses.length} business types</a>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container split-head">
      <div>
        <span class="kicker">Short answer</span>
        <h2>${ind.answerHeading}</h2>
      </div>
      <p class="split-head-aside">${ind.answer}</p>
    </div>
    <div class="container">
      <dl class="ind-glance">
        <div><dt>Business types covered</dt><dd>${ind.businesses.length}: ${ind.businesses.map((b) => b.name).join(", ")}</dd></div>
        <div><dt>Where it runs</dt><dd>Inside Zoho CRM, on your live data. No separate app.</dd></div>
        <div><dt>Main Zoho apps</dt><dd>${ind.apps
          .map((s) => products.find((p) => p.slug === s))
          .filter(Boolean)
          .map((p) => p.name)
          .join(", ")}</dd></div>
        <div><dt>Languages</dt><dd>Arabic and English, for the system and the training</dd></div>
        <div><dt>Offices</dt><dd>Beirut (head office), Riyadh and Noida</dd></div>
      </dl>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Example dashboard</span>
        <h2>${featured.name}: what the screen looks like</h2>
        <p>${featured.tagline} <a href="${BASE}${ind.slug}/${featured.slug}">Open the full ${low(featured.name)} page</a>.</p>
      </div>
      ${dashboard(featured)}
    </div>
  </section>

  <section class="section-alt" id="types">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Pick your business</span>
        <h2>${ind.businesses.length} ${low(ind.name)} dashboards</h2>
        <p>Each one has its own modules, numbers and charts. Open yours to see the screen and what we would set up.</p>
      </div>
      <div class="ind-biz-grid">
        ${ind.businesses
          .map(
            (b) => `
        <a class="ind-biz" href="${BASE}${ind.slug}/${b.slug}" style="--acc:${b.accent}">
          <span class="ind-biz-dot"></span>
          <h3>${b.name}</h3>
          <p>${esc(b.tagline)}</p>
          <span class="ind-biz-kpis">${b.kpis
            .slice(0, 3)
            .map((k) => `<i>${esc(k.label)}</i>`)
            .join("")}</span>
          <span class="ind-biz-go">See the dashboard ${ARROW}</span>
        </a>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">What they share</span>
        <h2>${ind.needsHeading}</h2>
      </div>
      <div class="grid grid-2">
        ${ind.needs.map((n) => `<div class="card"><h3>${n.t}</h3><p>${n.d}</p></div>`).join("")}
      </div>
    </div>
  </section>

  ${marketsBlock(ind)}

  ${
    ind.beforeAfter
      ? `
  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Before and after</span>
        <h2>What changes on day one</h2>
      </div>
      <div class="ba-table" role="table" aria-label="Before and after Zoho">
        <div class="ba-row ba-head" role="row"><span role="columnheader">Today</span><span role="columnheader">With the Zoho dashboard</span></div>
        ${ind.beforeAfter.map(([b, a]) => `<div class="ba-row" role="row"><span role="cell">${b}</span><span role="cell">${a}</span></div>`).join("")}
      </div>
    </div>
  </section>`
      : ""
  }

  ${stepsBlock(true)}

  ${
    ind.ai
      ? `
  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Zia AI</span>
        <h2>Where AI helps ${low(ind.name)} teams</h2>
        <p>Zia is the AI built into Zoho. What it can do depends on your Zoho edition and on how clean your data is, so we check both first.</p>
      </div>
      <div class="grid grid-3 grid-3-fixed">
        ${ind.ai.map((x) => `<div class="card"><h3>${x.t}</h3><p>${x.d}</p></div>`).join("")}
      </div>
      <p style="text-align:center;margin:24px 0 0;"><a href="/solutions/ai-productivity-software">How we set up Zoho's AI features</a> &middot; <a href="/ai-apps/">Custom AI agents and apps</a></p>
    </div>
  </section>`
      : ""
  }

  ${
    ind.integrations
      ? `
  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Integrations</span>
        <h2>Connected to the tools ${low(ind.name)} businesses use</h2>
      </div>
      <div class="int-grid">
        ${ind.integrations
          .map((sl) => INTEGRATIONS.find((i) => i.slug === sl))
          .filter(Boolean)
          .map(
            (i) => `
        <a class="int-card" href="/integrations/${i.slug}">
          ${i.logo ? `<span class="int-mark"><img src="${i.logo}" alt="" width="28" height="28" loading="lazy" decoding="async"></span>` : `<span class="int-mark int-mark-text">${esc(i.mark || i.name.charAt(0))}</span>`}
          <h3 style="font-size:1.05rem;margin:14px 0 6px;">${i.title}</h3>
          <p>${i.metaDescription}</p>
          <span class="ind-biz-go">How it works ${ARROW}</span>
        </a>`
          )
          .join("")}
      </div>
    </div>
  </section>`
      : ""
  }

  ${appsBlock(ind.apps, products, false)}
  ${faqBlock(ind.faqs, true)}

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Keep reading</span>
        <h2>Related solutions and other industries</h2>
      </div>
      <div class="related-products" style="margin-bottom:18px;">
        ${solutionLinks(ind.solutions, solutions)}
      </div>
      <div class="ind-chips">
        ${others.map((o) => `<a href="${BASE}${o.slug}">${o.name}</a>`).join("")}
      </div>
    </div>
  </section>

  ${ctaBlock(`Want this for your ${ind.ctaNoun}?`, "Free discovery call: tell us what you track today. We build it inside your Zoho CRM, on your live data, and train your team in Arabic or English.")}`;
}

// ---------------------------------------------------------------------------
// Business page: /industries/<industry>/<business>
// ---------------------------------------------------------------------------
function businessPage(b, ind, products, solutions) {
  const siblings = ind.businesses.filter((x) => x.slug !== b.slug);
  return `
  <section class="product-hero ind-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="${BASE}">Industries</a><span>/</span><a href="${BASE}${ind.slug}">${ind.name}</a><span>/</span>${b.name}</p>
      <span class="category-tag">${b.name}</span>
      <h1>${b.h1}</h1>
      <p class="tagline lead" style="max-width:760px;">${b.intro}</p>
      <div class="hero-actions" style="justify-content:flex-start;margin-bottom:0;">
        <a href="/contact-us" class="btn btn-primary" data-open-contact>Book your free demo</a>
        <a href="${BASE}${ind.slug}" class="btn btn-ghost">All ${low(ind.name)} dashboards</a>
      </div>
    </div>
  </section>

  <section class="ind-showcase">
    <div class="container">
      ${dashboard(b)}
    </div>
  </section>

  ${appsNeeded(b, products)}

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">The top row</span>
        <h2>The five numbers ${an(b.single)} checks first</h2>
        <p>Each one is a live report on your CRM records, so it is right the moment someone saves a change. The figures shown are examples.</p>
      </div>
      <div class="ind-kpi-grid">
        ${b.kpis
          .map((k) => `<div class="ind-kpi"><span>${esc(k.label)}</span><b>${esc(k.value)}</b><small>${esc(k.note)}</small></div>`)
          .join("")}
      </div>
      <p class="ind-minis-line"><b>Also on the screen:</b> ${esc(b.chartTitle.toLowerCase())}, ${esc(b.listTitle.toLowerCase())}, and three quick checks: ${b.minis
        .map((m) => `${esc(m.metric.toLowerCase())} (${esc(m.label.toLowerCase())})`)
        .join(", ")}.</p>
    </div>
  </section>

  <section>
    <div class="container split-head">
      <div>
        <span class="kicker">Where it usually hurts</span>
        <h2>What we hear from ${low(b.name)}</h2>
      </div>
      <p class="split-head-aside">${b.why}</p>
    </div>
    <div class="container">
      <ul class="feature-list feature-list-2">
        ${b.pains.map((p) => `<li><span class="check check-warn">${WARN}</span>${p}</li>`).join("")}
      </ul>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">What we set up</span>
        <h2>The modules on the left of the screen</h2>
        <p>Grouped the way your team thinks about the work. Each is a list your staff can search, filter and update from a phone.</p>
      </div>
      <div class="ind-modules">
        ${b.groups
          .map(
            (g) => `
        <div class="ind-module">
          <h3>${esc(g.label.charAt(0) + g.label.slice(1).toLowerCase())}</h3>
          <ul>${g.items.map((it) => `<li>${esc(it.name)}</li>`).join("")}</ul>
        </div>`
          )
          .join("")}
      </div>
      ${b.newButton ? `<p class="ind-minis-line">The most common job gets its own button at the top: <b>${esc(b.newButton.replace(/^\+\s*/, ""))}</b>, one tap from anywhere in the CRM.</p>` : ""}
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">What runs by itself</span>
        <h2>The follow-ups nobody has to remember</h2>
      </div>
      <div class="grid grid-3 grid-3-fixed">
        ${b.auto.map((a) => `<div class="card"><h3>${a.t}</h3><p>${a.d}</p></div>`).join("")}
      </div>
      ${
        ind.integrations
          ? `<p class="ind-minis-line" style="text-align:center;margin-left:auto;margin-right:auto;"><b>Connects with:</b> ${ind.integrations
              .map((sl) => INTEGRATIONS.find((i) => i.slug === sl))
              .filter(Boolean)
              .map((i) => `<a href="/integrations/${i.slug}">${i.name}</a>`)
              .join(" &middot; ")}</p>`
          : ""
      }
    </div>
  </section>

  ${stepsBlock(true)}
  ${faqBlock(b.faqs, true)}

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">${ind.name}</span>
        <h2>Other ${low(ind.name)} dashboards</h2>
      </div>
      <div class="related-products" style="margin-bottom:18px;">
        ${siblings.map((s) => `<a href="${BASE}${ind.slug}/${s.slug}">${s.name}</a>`).join("")}
      </div>
      <div class="ind-chips">
        ${solutionLinks(ind.solutions, solutions)}
        <a href="${BASE}">All industries</a>
      </div>
    </div>
  </section>

  ${ctaBlock(`Want this screen for your ${b.single}?`, "Free discovery call: tell us what you track today. We build it inside your Zoho CRM, on your live data, and train your team in Arabic or English.")}`;
}

// Country cards, then the points that belong to this sector only. Currency,
// VAT, language and Saudi points are already on the cards.
const ON_CARDS = /currenc|dollar|^VAT$|^Saudi Arabia$|^Arabic and English$/i;
function marketsBlock(ind) {
  const own = ind.local.filter((l) => !ON_CARDS.test(l.t));
  return `<section class="section-alt mk">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Our markets</span>
        <h2>Built for the country you work in</h2>
        <p>Every country has its own tax, currency and payroll rules. We set up your system for them, with the experience of projects delivered in the region since 2018.</p>
      </div>
      <div class="mk-grid">
        ${marketCards
          .map(
            (m) => `
        <div class="card mk-card">
          <div class="mk-top">${flags[m.flag]}<div><h3>${m.name}</h3><span>${m.presence}</span></div></div>
          <ul>${m.points.map((x) => `<li>${x}</li>`).join("")}</ul>
          <div class="mk-proof">${
            m.clients
              ? `<small>${m.work}</small><div class="mk-logos">${m.clients
                  .map(([n, f, href]) => {
                    const img = `<img src="/images/clients/${f}" alt="${n}" loading="lazy">`;
                    return href ? `<a href="${href}">${img}</a>` : `<span>${img}</span>`;
                  })
                  .join("")}</div>`
              : `<small>How we work there</small><p>${m.note}</p>`
          }</div>
          <a class="mk-link" href="${m.href}">${m.link}</a>
        </div>`
          )
          .join("")}
      </div>
      <p class="center-link mk-more">We also serve companies in Kuwait, Qatar, Bahrain, Oman, Jordan and Morocco. <a href="/locations">See all countries</a></p>
      <div class="mk-own"><h3>Also set up for your sector</h3>
        <ul class="feature-list feature-list-2">${own.map((l) => `<li><span class="check">${CHECK}</span><span><b>${l.t}.</b> ${l.d}</span></li>`).join("")}</ul>
      </div>
    </div>
  </section>`;
}

module.exports = { dashboard, hubPage, industryPage, businessPage, esc, BASE, faqBlock, ctaBlock, appsBlock, stepsBlock };
