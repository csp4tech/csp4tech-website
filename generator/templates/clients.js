// /clients: every client logo, the case studies and the credentials in one
// place. Logos come from config.trustedByClients; facts from caseStudies.js.
const config = require("../data/config");
const { sizeAttrs } = require("../lib/imageSize");
const caseTpl = require("./caseStudy");

module.exports = function clients() {
  const list = config.trustedByClients;
  return `
  <section class="cl-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span>Clients</p>
      <h1>Our clients in Lebanon and across the region</h1>
      <p class="lead">Companies in Lebanon, Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain, Iraq and Morocco run their sales, accounts, stock and service on systems we delivered, from Zoho to custom applications.</p>
      <dl class="cl-facts">
        <div><dt>Projects delivered</dt><dd>${config.stats.projectsDelivered}</dd></div>
        <div><dt>Working since</dt><dd>${config.stats.founded}</dd></div>
        <div><dt>Head office</dt><dd>Beirut</dd></div>
      </dl>
      <nav class="cl-jump" aria-label="On this page"><a href="#client-list">Client list</a><a href="#client-stories">Success stories</a><a href="/partnerships">Partnerships</a></nav>
    </div>
  </section>

  <section id="client-list">
    <div class="container">
      <div class="section-head"><h2>Companies we have worked with</h2><p>Some of these projects were delivered together with a partner company.</p></div>
      <ul class="cl-wall">${list.map((c) => `<li><img src="/images/clients/${c.file}" alt="${c.name}"${sizeAttrs(`clients/${c.file}`)} loading="lazy"><span>${c.name}</span></li>`).join("")}</ul>
    </div>
  </section>

  <section class="section-alt" id="client-stories">
    <div class="container">
      <div class="section-head"><h2>Success stories</h2><p>What each company needed, what we built and what changed.</p></div>
      <div class="cs-grid">${caseTpl.studies.map(caseTpl.card).join("")}</div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Want a system like these?</h2>
        <p>Tell us how your business works. We reply within one business day, in Arabic or English.</p>
        <a href="/contact-us" class="btn btn-accent" data-open-contact>Book a free consultation</a>
      </div>
    </div>
  </section>`;
};
