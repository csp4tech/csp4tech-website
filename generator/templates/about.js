const config = require("../data/config");

module.exports = function about() {
  return `
  <section class="hero" style="padding-bottom:40px;">
    <div class="container hero-inner has-media">
      <div class="hero-text">
        <span class="eyebrow">About CSP4TECH</span>
        <h1>Empowering businesses through Zoho — from Lebanon to the world</h1>
        <p class="lead">We're a Zoho Premium Partner headquartered in Beirut, with offices in Riyadh, the UAE and Noida, helping SMEs and enterprises across Lebanon, the Gulf, Iraq and North Africa run their operations on one connected platform: implementation, migration, training and support, delivered by a team that actually picks up the phone.</p>
      </div>
      <div class="hero-media">
        <img src="/images/illustrations/about.svg" alt="Illustration of a team working together" width="889" height="880" loading="eager">
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="stat-grid">
        <div><div class="stat-num">${config.stats.founded}</div><div class="stat-label">In business since</div></div>
        <div><div class="stat-num">${config.stats.yearsExperience}</div><div class="stat-label">Of local expertise</div></div>
        <div><div class="stat-num">${config.stats.businessesServed}</div><div class="stat-label">Businesses onboarded</div></div>
        <div><div class="stat-num">${config.stats.zohoAppsImplemented}</div><div class="stat-label">Zoho apps we implement</div></div>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container two-col">
      <div>
        <span class="kicker">Our story</span>
        <h2>Local expertise, not an outsourced ticket queue</h2>
        <p>CSP4TECH was founded to close a gap we kept seeing: Lebanese businesses adopting powerful software like Zoho, then getting generic, overseas support that didn't understand VAT rules, LBP/USD accounting, or the fact that half their sales conversations happen on WhatsApp.</p>
        <p>Since ${config.stats.founded}, we've focused on exactly that — implementation and support built around how a business actually operates, not a generic template. Today that means clients across Lebanon, the Gulf, Iraq and North Africa, all delivered by one team working out of Beirut Digital District.</p>
      </div>
      <div class="grid" style="gap:16px;">
        <div class="card"><h3>Mission</h3><p>Give growing businesses — wherever they're based — enterprise-grade tools without an enterprise-size budget or a faceless support desk.</p></div>
        <div class="card"><h3>How we work</h3><p>Discovery, configuration, migration, training, then ongoing support — a straightforward five-phase process, no black box.</p></div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Credentials</span>
        <h2>Certified, and held to a real quality standard</h2>
      </div>
      <div class="grid grid-3">
        <div class="card"><img src="/images/zoho-partner-badge.png" alt="Zoho Premium Partner badge" class="badge-img" width="600" height="167"><h3>Zoho Premium Partner</h3><p>Officially certified to implement, customize, and support the Zoho product suite.</p></div>
        <div class="card"><div class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg></div><h3>Certified Consultants</h3><p>Certified across Zoho CRM, Books, People, and Creator — not generalists learning on your project.</p></div>
        <div class="card"><div class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></div><h3>${config.languages}</h3><p>We work with your team in the language they're most comfortable in, including full Arabic/RTL support.</p></div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Compliance</span>
        <h2>Local compliance, handled properly — starting with Lebanon</h2>
        <p>Below is the Lebanese detail, because that is where most of our work sits. We go to the same depth in the other markets we serve — <a href="/solutions/zatca-e-invoicing">Saudi e-invoicing under ZATCA</a>, for instance.</p>
      </div>
      <div class="grid grid-4">
        <div class="card"><div class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg></div><h3>NSSF</h3><p style="font-size:.9rem;">Payroll and Zoho People set up around real NSSF contribution rules, not a generic template.</p></div>
        <div class="card"><div class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="14" y2="13"/><line x1="8" y1="17" x2="12" y2="17"/></svg></div><h3>VAT invoicing</h3><p style="font-size:.9rem;">Zoho Books configured for Lebanese VAT — correct rates, invoice formatting, and filing-ready reports.</p></div>
        <div class="card"><div class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 10 12 4 21 10"/><line x1="5" y1="10" x2="5" y2="19"/><line x1="10" y1="10" x2="10" y2="19"/><line x1="14" y1="10" x2="14" y2="19"/><line x1="19" y1="10" x2="19" y2="19"/><line x1="3" y1="20" x2="21" y2="20"/></svg></div><h3>Income tax (MOF)</h3><p style="font-size:.9rem;">Chart of accounts and reporting mapped to what your accountant needs for Ministry of Finance filings.</p></div>
        <div class="card"><div class="icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 2 21 6 17 10"/><path d="M21 6H7a4 4 0 0 0-4 4"/><polyline points="7 22 3 18 7 14"/><path d="M3 18h14a4 4 0 0 0 4-4"/></svg></div><h3>LBP/USD multi-currency</h3><p style="font-size:.9rem;">Dual-currency invoicing and reporting, built for how Lebanese businesses actually price and get paid.</p></div>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Process</span>
        <h2>How a typical engagement runs</h2>
      </div>
      <div class="grid grid-4">
        <div class="card"><h3>1. Discovery</h3><p style="font-size:.88rem;">We map your current process before touching any configuration.</p></div>
        <div class="card"><h3>2. Configuration</h3><p style="font-size:.88rem;">Pipelines, automations, and access set up around your real workflow.</p></div>
        <div class="card"><h3>3. Migration</h3><p style="font-size:.88rem;">Clean data migration from spreadsheets or your previous system.</p></div>
        <div class="card"><h3>4. Training &amp; go-live</h3><p style="font-size:.88rem;">Hands-on training with your team, then a supported launch.</p></div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Want to work with a Zoho partner that's actually reachable?</h2>
        <p>Tell us about your business and we'll put together a straightforward implementation plan.</p>
        <a href="/contact-us" class="btn btn-accent">Talk to Our Team</a>
      </div>
    </div>
  </section>`;
};
