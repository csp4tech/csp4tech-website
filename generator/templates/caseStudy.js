// Case study pages: /case-studies and /case-studies/<slug>.
const studies = require("../data/caseStudies");
const L = (n) => `/images/logos/${n}`;
const logoBox = (s, big) => s.logo
  ? `<span class="cs-logo${big ? " big" : ""}"><img src="/images/clients/${s.logo}" alt="${s.client}" loading="lazy"></span>`
  : `<span class="cs-logo cs-mono${big ? " big" : ""}">${s.client.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>`;
const appChips = (s) => s.apps.map(([f, n]) => `<span class="cs-app"><img src="${L(f)}" alt="" width="18" height="18" loading="lazy">${n}</span>`).join("") + (s.appsExtra ? `<span class="cs-app">${s.appsExtra}</span>` : "");

const projectBand = (s) => s.project ? `
      <div class="cs-project">
        <div class="cs-time"><b>${s.project.weeks}</b><span>weeks</span><small>Project time</small></div>
        <div class="cs-parts"><h2>${s.project.title}</h2><ul>${s.project.parts.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join("")}</ul></div>
      </div>` : "";

function card(s) {
  return `
        <a class="cs-card" href="/case-studies/${s.slug}">
          <div class="cs-card-top">${logoBox(s)}<span class="cs-meta">${s.industry}${s.country ? ` · ${s.country}` : ""}</span></div>
          <h3>${s.title.split(":")[1] ? s.title.split(":").slice(1).join(":").trim().replace(/^./, (c) => c.toUpperCase()) : s.title}</h3>
          <p>${s.summary}</p>
          <div class="cs-apps">${appChips(s)}</div>
          ${s.project ? `<span class="cs-weeks">Project time: <b>${s.project.weeks} weeks</b></span>` : ""}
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
      <div class="cs-grid">${studies.map(card).join("")}</div>
    </div>
  </section>
  <section>
    <div class="container"><div class="cta-band"><h2>Want a system like these?</h2><p>Tell us how your business works and we will show you what we would build, in a free consultation.</p><div class="hero-actions" style="margin-bottom:0;"><a href="/contact-us" class="btn btn-accent" data-open-contact data-contact-mode="demo">Request a demo</a></div></div></div>
  </section>`;
}

function page(s) {
  const others = studies.filter((o) => o.slug !== s.slug).slice(0, 3);
  return `
  <section class="cs-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/case-studies/">Case studies</a><span>/</span>${s.client}</p>
      <div class="cs-hero-grid">
        <div>
          <span class="eyebrow">Case study · ${s.industry}</span>
          <h1>${s.title}</h1>
          <p class="lead">${s.summary}</p>
        </div>
        <aside class="cs-facts">
          ${logoBox(s, true)}
          <dl>
            <dt>Client</dt><dd>${s.client}</dd>
            <dt>Industry</dt><dd>${s.industry}</dd>
            ${s.country ? `<dt>Location</dt><dd>${s.country}</dd>` : ""}
            <dt>Built with</dt><dd><div class="cs-apps">${appChips(s)}</div></dd>
          </dl>
        </aside>
      </div>${projectBand(s)}
    </div>
  </section>
  <section style="padding-top:10px;">
    <div class="container cs-body">
      <div class="cs-block"><span class="cs-num">01</span><div><h2>The challenge</h2>${s.challenge.map((p) => `<p>${p}</p>`).join("")}</div></div>
      <div class="cs-block"><span class="cs-num">02</span><div><h2>What we built</h2><ul class="cs-list">${s.built.map((b) => `<li>${b}</li>`).join("")}</ul></div></div>
      <div class="cs-block"><span class="cs-num">03</span><div><h2>What changed for the team</h2><ul class="cs-list cs-check">${s.changed.map((b) => `<li>${b}</li>`).join("")}</ul></div></div>
      ${s.quote && require("../data/testimonials").show ? `<figure class="cs-quote"><blockquote>“${s.quote}”</blockquote><figcaption>${logoBox(s)}<span><b>${s.client}</b>Client feedback</span></figcaption></figure>` : ""}
    </div>
  </section>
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
