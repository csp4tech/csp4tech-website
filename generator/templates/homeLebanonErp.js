// Homepage section: ERP and Zoho in Lebanon. Links the six pages built for
// the searches "ERP solutions / implementation companies / SMEs / CRM and ERP /
// Zoho One / Zoho partner in Lebanon". Facts only from config (no prices).
const config = require("../data/config");

const I = {
  erp: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
  guide: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  sme: '<path d="M3 21h18"/><path d="M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/>',
  flow: '<path d="M4 6h10"/><path d="M10 12h10"/><path d="M4 18h10"/><circle cx="17" cy="6" r="2"/><circle cx="7" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  one: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M7 12h10"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
};
const ic = (k) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const LINKS = [
  ["erp", "ERP Solutions in Lebanon", "Sales, stock, accounting and HR in one system, on Zoho One, Odoo or Business Central.", "/solutions/erp-solutions-lebanon"],
  ["guide", "Choosing an ERP Implementation Company", "The types of partners in Lebanon, how to check them, and what to ask before you sign.", "/solutions/erp-implementation-companies-lebanon"],
  ["sme", "ERP Software for SMEs", "Start with the department that hurts most and grow on the same system.", "/solutions/erp-software-for-smes-lebanon"],
  ["flow", "CRM and ERP Implementation", "From first call to final payment: leads, quotes, orders, stock and invoices in one flow.", "/solutions/crm-erp-implementation-lebanon"],
  ["one", "Zoho One Implementation", "The right Zoho One apps, in the right order, set up for Lebanon.", "/solutions/zoho-one-implementation-lebanon"],
  ["pin", "Zoho Partner in Lebanon", "On-site from Beirut to Tripoli, Sidon, Tyre and Zahle.", "/lebanon/"],
];

const CHIPS = ["USD and LBP together", "11% Lebanese VAT", "Ministry chart of accounts", "Arabic and English"];

module.exports = function homeLebanonErp() {
  const [first, ...rest] = LINKS;
  return `
  <section class="lerp" aria-labelledby="lerp-title">
    <div class="container lerp-wrap">
      <div class="lerp-intro">
        <span class="lerp-kick">ERP &amp; Zoho in Lebanon</span>
        <h2 id="lerp-title">Lebanon's ERP and Zoho partner, <span>based in Beirut</span></h2>
        <p class="lerp-lead">${config.siteName} is a Zoho Authorized Partner with its head office in Beirut Digital District. We implement ERP and CRM for Lebanese companies, set up for the way business really works here.</p>
        <ul class="lerp-chips">${CHIPS.map((c) => `<li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>${c}</li>`).join("")}</ul>
        <dl class="lerp-facts">
          <div><dt>Since</dt><dd>${config.stats.founded}</dd></div>
          <div><dt>Projects</dt><dd>${config.stats.projectsDelivered}</dd></div>
          <div><dt>Zoho</dt><dd>Authorized Partner</dd></div>
        </dl>
        <div class="lerp-cta">
          <a class="btn btn-primary" href="/contact-us">Get a free consultation</a>
          <a class="lerp-link" href="/solutions/erp-solutions-lebanon">Explore ERP in Lebanon ${ARROW}</a>
        </div>
      </div>
      <div class="lerp-grid">
        <a class="lerp-card lerp-card-main" href="${first[3]}">
          <span class="lerp-ic">${ic(first[0])}</span>
          <h3>${first[1]}</h3>
          <p>${first[2]}</p>
          <span class="lerp-go">Read more ${ARROW}</span>
        </a>
        ${rest.map(([k, t, d, h]) => `<a class="lerp-card" href="${h}">
          <span class="lerp-ic">${ic(k)}</span>
          <div><h3>${t}</h3><p>${d}</p></div>
          <span class="lerp-arrow">${ARROW}</span>
        </a>`).join("")}
      </div>
    </div>
  </section>`;
};
