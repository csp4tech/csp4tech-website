// One full page for each Arab country (28 Dec 2026): hero with a sample
// invoice in the local currency, then sample screen, clients, local rules,
// what we set up, how we work, cities and questions. Content: data/markets.js,
// marketsAfrica.js, countryPages.js, accountingCountries.js, marketCards.js.
// Other countries and the Lebanon city pages keep templates/marketPage.js.
const config = require("../data/config");
const EXTRA = require("../data/countryPages");
const ACC = require("../data/accountingCountries");
const H = require("../data/lebanonHub");
const FLAGS = require("../data/flags");
const CHOOSE = require("../data/choose2027");
const creds = require("./credentials");
const { invoice } = require("./accountingCountry");
const { ourWork, ARAB, NAME } = require("./marketPage");
const example = require("./samplePanel");
const STORY = require("./countryStory");

const CHECK = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;

// The sample invoice, added up here so the totals are always right.
function sample(c) {
  if (c.acc) return invoice(ACC[c.acc].invoice);
  if (!c.inv) return "";
  const [seller, buyer, cur, dec, vat] = c.inv, k = { IQD: 1300000, DZD: 130000, EGP: 50000, MAD: 10000, NGN: 1000000, KES: 100000, GHS: 10000, ZAR: 10000 }[cur] || 1000;
  const f = (v) => `${cur} ${v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}`;
  const taxes = Array.isArray(vat) ? vat : vat ? [[cur === "JOD" ? "Sales tax" : "VAT", vat]] : [];
  const net = k + k / 4, tax = taxes.reduce((t, x) => t + (net * x[1]) / 100, 0);
  return invoice({
    seller, buyer, no: "INV-1048", idLabel: "Branch", id: c.cities[0], plain: !vat, english: c.english,
    lines: [["Office desks, 4 units", f(k)], ["Delivery", f(k / 4)]],
    totals: [...(vat ? [["Net", "", f(net)], ...taxes.map(([n, r]) => [`${n} ${r}%`, "", f((net * r) / 100)])] : []), ["Total", "", f(net + tax)]],
    extra: [["Language", c.english ? "In English" : "Arabic and English"], ["Currency", cur], ["Stock", "Updated"], ["Customer balance", "Updated"]],
    badge: "Sent to the customer",
  });
}

module.exports = function countryPage(e, siblings, products, section) {
  const c = EXTRA[e.slug], name = NAME[e.slug] || e.country, saudi = e.slug === "saudi-arabia";
  const acc = c.acc && ACC[c.acc], w = c.work || {};
  const tax = e.compliance, social = tax && tax.rows.find((r) => r[0] === "Social security");
  const rules = acc ? [...acc.rules, ...(social ? [["Social security", saudi ? "GOSI" : "GPSSA", social[1]]] : []), ...c.rules] : e.local.map((l, i) => [l.title, c.mid[i], l.text]);
  const linked = JSON.stringify([c.work, c.example, c.erp]);
  const guides = (e.guides || []).filter((g) => !linked.includes(`"${g.href}"`));
  const card = ([logo, title, text, href]) => `<a class="card card-link-block" href="${href}"><img src="/images/logos/${logo}" alt="" width="36" height="36" loading="lazy" decoding="async"><h3>${title}</h3><p>${text}</p><span class="card-more">Read more &rarr;</span></a>`;
  const pick = (k, text, href) => w[k] || [text, href];
  const work = [
    ["crm.svg", "CRM and sales", ...pick("crm", "Leads, quotes, calls and WhatsApp messages in one place, so every salesperson knows the next step.", "/zoho-products/crm")],
    ["books.svg", "Accounting", ...pick("books", "Invoices, bills, expenses and bank accounts in Zoho Books, in your currency and with your local tax rules.", "/zoho-products/books")],
    ["one.png", "ERP on Zoho One", ...pick("one", "Sales, purchasing, stock, accounting and HR working together as one system.", c.erp || "/zoho-products/one")],
    ["people.svg", "HR and payroll", ...pick("people", c.payroll ? "Employee files, leave and attendance in Zoho People, with salaries in the Zoho Payroll edition for your country." : "Employee files, leave and attendance in Zoho People. We build the salary sheet for your local rules in Zoho Creator.", "/zoho-products/people")],
    w.invoicing || ["inventory.svg", "Stock and warehouses", "Know what is in each warehouse and branch, what is running low and what is on the way.", "/zoho-products/inventory"],
    ["zia.svg", "AI, apps and integrations", e.software, "/ai-apps/"],
  ];
  const others = siblings.filter((s) => s.slug !== e.slug && (EXTRA[s.slug] || s.slug === "lebanon"));
  const lang = c.english ? "in English" : "in Arabic or English";
  const how = c.english ? `We offer our services online in all of ${name}, in English. Visits can be arranged.` : saudi
    ? "Our Riyadh and Beirut teams work together on your project. Meetings in Riyadh are by appointment, and visits to other cities can be arranged."
    : c.isNew ? `We offer our services online in all of ${name}, in Arabic and English. Visits can be arranged.` : `We work online with companies in all of ${name}, in Arabic and English.${e.slug === "syria" ? "" : " Visits can be arranged."}`;
  const blocks = [
    `
    <div class="container split-head">
      <div><h2>Your Zoho partner in ${name}</h2></div>
      <p class="split-head-aside">${e.intro[1]}</p>
    </div>
    <div class="container">
      <dl class="ind-glance lb-glance">${[["Partner level", "Zoho Authorized Partner, and Zoho Emerging Partner for Lebanon in the 2024 Zoho Partner Awards"], ["Zoho data centre", e.facts.dataCentre], ["Currency", e.facts.currency], ["Working week", e.facts.week], ["Languages", e.facts.languages], ["Certified", "ISO 9001:2015 and ISO 27001:2022"]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    </div>`,
    ourWork(e.slug, name),
    e.atAGlance && `
    <div class="container">
      <div class="section-head"><h2>Zoho in ${name}: the short answer</h2></div>
      <dl class="ind-glance ct-short">${e.atAGlance.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    </div>`,
    `
    <div class="container">
      <div class="section-head"><h2>${e.notice ? "What we prepare" : "What we set up"} for companies in ${name}</h2><p>${e.zoho}</p></div>
      <div class="grid grid-3 grid-3-fixed lb-work">${work.map(card).join("")}</div>
    </div>`,
    e.services && `
    <div class="container">
      <div class="section-head"><h2>${e.services.title}</h2><p>${e.services.lead}</p></div>
      <div class="grid grid-3 grid-3-fixed">${e.services.items.map(([t, d, href]) => `<a class="card card-link-block" href="${href}"><h3>${t}</h3><p>${d}</p><span class="card-more">Read more &rarr;</span></a>`).join("")}</div>
    </div>`,
    `
    <div class="container">
      <div class="section-head"><h2>Set up for how business works in ${name}</h2><p>A new Zoho account is not prepared for your country. These are the points we set up first.</p></div>
      <div class="acc-rules-wrap"><table class="acc-rules">
        <thead><tr><th>Topic</th><th>The rule</th><th>How we set it up</th></tr></thead>
        <tbody>${rules.map(([a, b, d]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${d}</td></tr>`).join("")}</tbody>
      </table></div>
      ${acc ? `<p class="acc-checked">Checked on ${ACC.CHECKED}. Rules can change, so confirm your own case with your accountant or on the website of the <a href="${acc.source[1]}" target="_blank" rel="noopener">${acc.source[0]}</a>.</p>` : ""}
    </div>`,
    !acc && tax && `
    <div class="container">
      <div class="section-head"><h2>Tax and payroll rules in ${name}</h2></div>
      <div class="acc-rules-wrap ct-tax"><table class="acc-rules"><tbody>${tax.rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("")}</tbody></table></div>
      <p class="acc-checked">Checked ${tax.asOf} against the <a href="${tax.sourceUrl}" target="_blank" rel="noopener">${tax.sourceLabel}</a>.${tax.note ? ` <span>${tax.note}</span>` : ""}</p>
    </div>`,
    CHOOSE[e.slug] && `
    <div class="container" id="choose-2027">
      <div class="section-head"><h2>Best ERP and CRM software in ${name}: how to choose for 2027</h2><p>${CHOOSE[e.slug].short}</p></div>
      <div class="acc-rules-wrap ct-choose"><table class="acc-rules"><thead><tr><th>Your company</th><th>What to ask for in the demonstration</th></tr></thead><tbody>${CHOOSE[e.slug].tests.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join("")}</tbody></table></div>
      <p class="acc-checked"><span>We are a Zoho Authorized Partner, so we are not neutral. Give every supplier the same tests, including us.</span> <a href="/blog/business-software-buying-guide-mena">Business software buying guide for 2027</a></p>
    </div>`,
    example(c.example || e.example),
    e.sectorCards && `
    <div class="container">
      <div class="section-head"><h2>${c.isNew ? `Zoho by type of company in ${name}` : `What companies in ${name} ask us for`}</h2></div>
      <div class="grid mw-local">${e.sectorCards.map((x) => `<div class="card"><h3>${x.t}</h3><p>${x.d}</p></div>`).join("")}</div>
    </div>`,
    guides.length > 1 && `
    <div class="container">
      <div class="section-head"><h2>${e.guidesHeading || `Guides for companies in ${name}`}</h2></div>
      <div class="grid grid-3">${guides.map((g) => `<a class="card card-link-block" href="${g.href}"><h3>${g.t}</h3><p>${g.d}</p><span class="card-more">Read more &rarr;</span></a>`).join("")}</div>
    </div>`,
    `
    <div class="container">
      <div class="section-head"><h2>How we work with you</h2><p>${e.notice ? "We can finish the first two steps today. The setup starts when Zoho opens new accounts." : "Most projects take 6 to 12 weeks. You get a plan with dates before you commit."}</p></div>
      <ol class="ind-steps">${H.steps.map(([t, d], n) => `<li><span>${n + 1}</span><h3>${t}</h3><p>${n === 0 ? "A free first meeting, online or in person. You show us how the work runs today." : n === 3 ? `Your team learns on your real data, ${lang}.` : d}</p></li>`).join("")}</ol>
    </div>`,
    `
    <div class="container">
      <div class="section-head"><h2>Our partnership and certifications</h2></div>
      ${creds}
    </div>`,
    `
    <div class="container">
      <div class="section-head"><h2>Where we work in ${name}</h2><p>${how}</p></div>
      <div class="loc-list">${c.cities.map((x) => `<span>${x}</span>`).join("")}</div>
      ${saudi ? `<p class="acc-checked"><b>Riyadh office</b><br>${config.riyadh.line}<br><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(config.riyadh.line)}" target="_blank" rel="noopener">Directions</a></p>` : ""}
    </div>`,
    `
    <div class="container faq lb-faq">
      <div class="section-head"><h2>Questions about Zoho in ${name}</h2></div>
      ${e.faqs.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}
    </div>`,
    `
    <div class="container">
      <div class="section-head"><h2>Zoho partner in other countries</h2></div>
      <div class="loc-list">${others.map((s) => `<a href="${s.slug === "lebanon" ? "/lebanon" : section.base + s.slug}">${s.country}</a>`).join("")}</div>
    </div>`,
  ].filter(Boolean);
  const flag = FLAGS[{ "saudi-arabia": "sa", uae: "ae", qatar: "qa", kuwait: "kw", bahrain: "bh", oman: "om", iraq: "iq", syria: "sy", jordan: "jo", egypt: "eg", morocco: "ma", tunisia: "tn", algeria: "dz", libya: "ly", "south-africa": "za", nigeria: "ng", kenya: "ke", ghana: "gh" }[e.slug]] || "";
  const pic = sample(c);
  return `
  <section class="product-hero ct-hero${pic ? "" : " ct-solo"}">
    <div class="container">
      <div>
        <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="${section.base}">${section.label}</a><span>/</span>${e.country}</p>
        <p class="ct-flag">${flag}<span>${e.country}</span></p>
        <h1>${ARAB[e.slug] ? (saudi ? "Zoho Partner in Saudi Arabia for CRM, ERP and ZATCA" : `Zoho Partner in ${ARAB[e.slug]}: ERP and CRM Systems`) : e.title}</h1>
        <p class="tagline lead">${e.intro[0]}</p>
        <ul class="ct-points">${c.points.map((p) => `<li>${CHECK}<span>${p}</span></li>`).join("")}</ul>
        <div class="hero-actions">
          <a href="/contact-us" class="btn btn-primary" data-open-contact>Get a Free Consultation</a>
          <a href="https://wa.me/${config.whatsapp}" class="btn btn-ghost" target="_blank" rel="noopener">Message us on WhatsApp</a>
        </div>
      </div>
      ${pic}
    </div>
  </section>
${e.notice ? `
  <section>
    <div class="container"><div class="mw-notice"><h2>${e.notice.title}</h2><p>${e.notice.text}</p></div></div>
  </section>` : ""}
${STORY.has(e.slug) ? `${STORY.start(e.slug)}
<!--shot-->
${STORY.story(e.slug, name)}` : ""}
${blocks.map((b, i) => `
  <section${i % 2 === 0 ? ' class="section-alt"' : ""}>${b}
  </section>`).join("\n")}

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>${e.notice ? `Planning a system in ${name}?` : `Looking for a Zoho partner in ${name}?`}</h2>
        <p>Tell us how your business works today. We reply within one business day, ${lang}.</p>
        <a href="/contact-us" class="btn btn-accent" data-open-contact>Book a Free Consultation</a>
      </div>
    </div>
  </section>`;
};
