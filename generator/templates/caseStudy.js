// Case study pages: /case-studies and /case-studies/<slug>.
const studies = require("../data/caseStudies");
const L = (n) => `/images/logos/${n}`;
const logoBox = (s, big) => s.logo
  ? `<span class="cs-logo${big ? " big" : ""}"><img src="/images/clients/${s.logo}" alt="${s.client}" loading="lazy"></span>`
  : `<span class="cs-logo cs-mono${big ? " big" : ""}">${s.client.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>`;
const appChips = (s) => s.apps.map(([f, n]) => `<span class="cs-app"><img src="${L(f)}" alt="" width="18" height="18" loading="lazy">${n}</span>`).join("") + (s.appsExtra ? `<span class="cs-app">${s.appsExtra}</span>` : "");

const PILL = { "+": "ok", "~": "wait", "-": "no" };
const cell = (v) => PILL[v[0]] ? `<em class="${PILL[v[0]]}">${v.slice(1)}</em>` : v;
const TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

// The system screen beside the title. Always sample data, always labelled.
const screen = (s) => `
        <figure class="csx-shot">
          <div class="csx-win${s.screen.num ? " num" : ""}">
            <div class="csx-bar"><img src="${L(s.screen.logo)}" alt="" width="20" height="20"><b>${s.screen.app}</b><span class="csx-tabs">${s.screen.tabs.map((t, i) => `<span${i === s.screen.on ? ' class="on"' : ""}>${t}</span>`).join("")}</span></div>
            <p class="csx-title">${s.screen.title}</p>
            <div class="csx-kpis">${s.screen.kpis.map(([t, v]) => `<div><span>${t}</span><b>${v}</b></div>`).join("")}</div>
            <table><thead><tr>${s.screen.cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${s.screen.rows.map((r) => `<tr>${r.map((v) => `<td>${cell(v)}</td>`).join("")}</tr>`).join("")}</tbody>${s.screen.total ? `<tfoot><tr>${s.screen.total.map((v) => `<td>${v}</td>`).join("")}</tr></tfoot>` : ""}</table>
          </div>
          <figcaption>Illustration with sample data, not client data</figcaption>
        </figure>`;

function card(s) {
  return `
        <a class="cs-card" href="/case-studies/${s.slug}">
          <div class="cs-card-top">${logoBox(s)}<span class="cs-meta">${s.industry}${s.country ? ` · ${s.country}` : ""}</span></div>
          <h3>${s.title.split(":")[1] ? s.title.split(":").slice(1).join(":").trim().replace(/^./, (c) => c.toUpperCase()) : s.title}</h3>
          <p>${s.summary}</p>
          <div class="cs-apps">${appChips(s)}</div>
          ${s.project && s.project.weeks ? `<span class="cs-weeks">Project time: <b>${s.project.weeks} weeks</b></span>` : ""}
          <span class="read-more">Read the case study →</span>
        </a>`;
}

function index() {
  return `
  <section class="hero" style="padding-bottom:30px;">
    <div class="container hero-inner">
      <div class="hero-text">
        <span class="eyebrow">Case studies</span>
        <h1>Systems we have built for real companies</h1>
        <p class="lead">How companies in payments, real estate, import, e-commerce, transport and services run their business on the systems we built for them, in Lebanon, Iraq, Syria and Morocco.</p>
      </div>
    </div>
  </section>
  <section style="padding-top:10px;">
    <div class="container">
      <div class="section-head"><h2>Client implementation case studies</h2></div>
      <div class="cs-grid">${studies.map(card).join("")}</div>
    </div>
  </section>
  <section>
    <div class="container"><div class="cta-band"><h2>Want a system like these?</h2><p>Tell us how your business works and we will show you what we would build, in a free consultation.</p><div class="hero-actions" style="margin-bottom:0;"><a href="/contact-us" class="btn btn-accent" data-open-contact data-contact-mode="demo">Request a demo</a></div></div></div>
  </section>`;
}

function page(s) {
  const others = studies.filter((o) => o.slug !== s.slug).slice(0, 3);
  const facts = [["Client", s.client], ["Industry", s.industry], s.country && ["Location", s.country], s.project && s.project.weeks && ["Project time", `${s.project.weeks} weeks`], s.project && ["Scope", s.project.scope]].filter(Boolean);
  return `
  <section class="cs-hero csx-hero${s.screen ? "" : " csx-solo"}${s.stages || s.compact ? " csx-fit" : ""}">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/case-studies/">Case studies</a><span>/</span>${s.client}</p>
      <div class="csx-top">
        <div>
          ${logoBox(s, true)}
          <h1>${s.title}</h1>
          <p class="lead">${s.summary}</p>
          <div class="cs-apps">${appChips(s)}</div>
        </div>${s.screen ? screen(s) : ""}
      </div>
      <dl class="csx-facts">${facts.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>
    </div>
  </section>
  <section>
    <div class="container csx-row"><h2>The challenge</h2><div>${s.challenge.map((p) => `<p>${p}</p>`).join("")}</div></div>
  </section>${s.project && !s.stages ? `
  <section class="section-alt">
    <div class="container">
      <div class="csx-head"><h2>${s.built.length ? "What the system covers" : "What we built"}</h2></div>
      <div class="csx-parts">${s.project.parts.map(([f, t, d]) => `<div>${f ? `<img src="${L(f)}" alt="" width="30" height="30" loading="lazy">` : `<span class="csx-dot" aria-hidden="true"></span>`}<h3>${t}</h3><p>${d}</p></div>`).join("")}</div>
    </div>
  </section>` : ""}
  ${s.stages ? `<section>
    <div class="container">
      <div class="csx-head"><h2>What we built</h2><p>${s.stagesLead}</p></div>
      <ol class="csx-flow csx-stages">${s.stages.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol>${s.stagesNote ? `<p class="csx-note">${s.stagesNote}</p>` : ""}
    </div>
  </section>` : !s.built.length ? "" : `<section>
    <div class="container csx-row"><h2>What we built</h2><ul class="csx-list">${s.built.map((b) => `<li>${TICK}<span>${b}</span></li>`).join("")}</ul></div>
  </section>`}${s.flow ? `
  <section class="section-alt">
    <div class="container">
      <div class="csx-head"><h2>How the work moves now</h2></div>
      <ol class="csx-flow">${s.flow.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol>
    </div>
  </section>` : ""}
  <section>
    <div class="container">
      <div class="csx-head"><h2>What changed for the team</h2></div>
      <ul class="csx-changed">${s.changed.map((b) => `<li>${TICK}<span>${b}</span></li>`).join("")}</ul>
      ${s.quote && require("../data/testimonials").show ? `<figure class="cs-quote"><blockquote>“${s.quote}”</blockquote><figcaption>${logoBox(s)}<span><b>${s.client}</b>Client feedback</span></figcaption></figure>` : ""}
    </div>
  </section>
${s.fits ? `
  <section>
    <div class="container csx-row"><h2>${s.fits.title}</h2><div><p>${s.fits.text}</p><p class="lb-links">${s.fits.links.map(([t, h]) => `<a href="${h}">${t} &rarr;</a>`).join("")}</p></div></div>
  </section>` : ""}
  <section class="section-alt">
    <div class="container">
      <div class="section-head"><span class="kicker">More case studies</span><h2>Other systems we have built</h2></div>
      <div class="cs-grid">${others.map(card).join("")}</div>
    </div>
  </section>
  <section>
    <div class="container"><div class="cta-band"><h2>Want a system like this?</h2><p>Book a free consultation and we will show you how it would work for your business.</p><div class="hero-actions" style="margin-bottom:0;"><a href="/contact-us" class="btn btn-accent" data-open-contact data-contact-mode="demo">Request a demo</a></div></div></div>
  </section>`;
}

module.exports = { card, index, page, studies };
