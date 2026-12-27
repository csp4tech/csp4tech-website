// /lebanon: the full "Zoho partner in Lebanon" page (Dec 2026). The city
// pages are listed near the end and each links back here.
const config = require("../data/config");
const H = require("../data/lebanonHub");
const ACC = require("../data/accountingCountries");
const creds = require("./credentials");
const caseTpl = require("./caseStudy");
const WARN = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="17" x2="12" y2="17"/></svg>`;

// Trial balance and payslip samples, added up here so the totals are always right.
const n = (v) => (v ? Math.round(v).toLocaleString("en-US") : "");
function trialBalance() {
  const rows = H.trial.rows, sum = (i) => rows.reduce((t, r) => t + r[i], 0);
  if (sum(2) !== sum(3)) throw new Error("Lebanon trial balance sample does not balance");
  return `<figure class="inv lb-tb">
        <div class="inv-top"><div><b>Trial balance</b><span>Byblos Foods SAL · 31 December · US dollars</span></div><em>Balanced</em></div>
        <table><thead><tr><th>Class</th><th>Account</th><th>Debit</th><th>Credit</th></tr></thead>
        <tbody>${rows.map(([c, a, d, k]) => `<tr><td>${c}</td><td>${a}</td><td>${n(d)}</td><td>${n(k)}</td></tr>`).join("")}</tbody>
        <tfoot><tr><td></td><td>Total</td><td>${n(sum(2))}</td><td>${n(sum(3))}</td></tr></tfoot></table>
        <figcaption>Sample. The company and the amounts are invented.</figcaption>
      </figure>`;
}
function payslip() {
  const { salary, rate } = H.pay, base = salary * rate, cap = (m) => Math.min(base, m);
  const staff = cap(120e6) * 0.03, sick = cap(120e6) * 0.08, family = cap(18e6) * 0.06, end = base * 0.05;
  const row = (t, v) => `<tr><td>${t}</td><td>${n(v)}</td></tr>`;
  return `<figure class="inv lb-pay">
        <div class="inv-top"><div><b>NSSF on one salary</b><span>Salary $${n(salary)} · 1 USD = LBP ${n(rate)}</span></div><em>LBP</em></div>
        <table><tbody>${row("Salary in Lebanese pounds", base)}${row("Employee: medical 3%", staff)}${row("Employer: sickness and maternity 8%", sick)}${row("Employer: family benefits 6%, on the first LBP 18 million", family)}${row("Employer: end of service 5%", end)}</tbody>
        <tfoot>${row("Total employer share", sick + family + end)}</tfoot></table>
        <figcaption>Example before income tax and allowances, with the rates and limits reviewed by PwC in July 2026. Your accountant confirms your own case.</figcaption>
      </figure>`;
}

module.exports = function lebanonHub(entries, section) {
  const cities = section.groups.flatMap((g) => g.slugs).map((s) => entries.find((e) => e.slug === s));
  const stories = H.stories.map((s) => caseTpl.studies.find((c) => c.slug === s));
  const blocks = [`
    <div class="container split-head">
      <div><h2>${H.answerQ}</h2></div>
      <p class="split-head-aside">${H.answer}</p>
    </div>
    <div class="container">
      <dl class="ind-glance lb-glance">${H.glance.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>What we set up for companies in Lebanon</h2><p>Start with the part that slows you down most, and add the rest when you are ready.</p></div>
      <div class="grid grid-3 grid-3-fixed lb-work">
        ${H.work.map(([logo, t, d, href, more]) => `<a class="card card-link-block" href="${href}"><img src="/images/logos/${logo}" alt="" width="36" height="36" loading="lazy" decoding="async"><h3>${t}</h3><p>${d}</p><span class="card-more">${more} &rarr;</span></a>`).join("")}
      </div>
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>Set up for how business works in Lebanon</h2><p>A new Zoho account is not prepared for Lebanon. These are the points we set up first.</p></div>
      <div class="acc-rules-wrap"><table class="acc-rules">
        <thead><tr><th>Topic</th><th>In Lebanon</th><th>How we set it up</th></tr></thead>
        <tbody>${H.rules.map(([a, b, d]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${d}</td></tr>`).join("")}</tbody>
      </table></div>
      <p class="acc-checked">VAT rules checked on ${ACC.CHECKED}, NSSF rates against the <a href="https://taxsummaries.pwc.com/lebanon/individual/other-taxes" target="_blank" rel="noopener">PwC tax summary</a> of July 2026. Rules can change, so confirm your own case with your accountant or on the website of the <a href="https://www.finance.gov.lb" target="_blank" rel="noopener">Lebanese Ministry of Finance</a>.</p>
    </div>`, `
    <div class="container" id="accounting-payroll">
      <div class="section-head"><h2>${H.money.title}</h2><p>${H.money.text}</p></div>
      <div class="lb-money">
        <dl>${H.money.items.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>
        ${trialBalance()}
      </div>
      <div class="lb-money lb-money-2">
        ${payslip()}
        <div><h3>Payroll that reaches your accounts</h3><p>Zoho Payroll does not cover Lebanon, so we build the calculation around your company: salaries in two currencies, allowances, leave, NSSF, income tax and end of service. The rates and limits are settings you can change when the rules change.</p><p>Each month, the salary cost and the amounts due are posted to Zoho Books, so they appear in the trial balance without typing them again.</p><p class="lb-links">${H.money.links.map(([t, h]) => `<a href="${h}">${t} &rarr;</a>`).join("")}</p></div>
      </div>
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>Companies in Lebanon we have worked with</h2><p>What each one needed, what we built and what changed.</p></div>
      <div class="cs-grid lb-stories">${stories.map(caseTpl.card).join("")}</div>
      <p class="lb-more"><a href="/clients" class="btn btn-ghost">See all our clients</a></p>
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>How we work with you</h2></div>
      <ol class="ind-steps">${H.steps.map(([t, d], n) => `<li><span>${n + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol>
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>Our partnership and certifications</h2></div>
      ${creds}
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>Where we work in Lebanon</h2><p>Our Lebanon office is in Beirut Digital District. We serve the other cities from there, with planned days at your office.</p></div>
      <div class="loc-list">${cities.map((c) => `<a href="${section.base}${c.slug}">${c.country}</a>`).join("")}</div>
      <p class="acc-checked">${config.address.lebanon} · <a href="tel:+${config.phone.href}">${config.phone.display}</a></p>
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>When Zoho is not the right choice</h2><p>We would rather tell you now than halfway through a project.</p></div>
      <ul class="feature-list lb-notfit">${H.notFit.map((n) => `<li><span class="check check-warn">${WARN}</span>${n}</li>`).join("")}</ul>
    </div>`, `
    <div class="container faq lb-faq">
      <div class="section-head"><h2>Questions about Zoho in Lebanon</h2></div>
      ${H.faqs.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}
    </div>`];
  return `
  <section class="product-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span>Lebanon</p>
      <h1>${H.h1}</h1>
      <p class="tagline lead" style="margin-bottom:24px;max-width:760px;">${H.lead}</p>
      <div class="hero-actions" style="justify-content:flex-start;margin-bottom:0;">
        <a href="/contact-us" class="btn btn-primary" data-open-contact>Get a Free Consultation</a>
        <a href="https://wa.me/${config.whatsapp}" class="btn btn-ghost" target="_blank" rel="noopener">Message us on WhatsApp</a>
      </div>
    </div>
  </section>
${blocks.map((b, i) => `
  <section${i % 2 === 0 ? ' class="section-alt"' : ""}>${b}
  </section>`).join("\n")}

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Looking for a Zoho partner in Lebanon?</h2>
        <p>Tell us how your business works today. We reply within one business day, in Arabic or English.</p>
        <a href="/contact-us" class="btn btn-accent" data-open-contact>Book a Free Consultation</a>
      </div>
    </div>
  </section>`;
};
