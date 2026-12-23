// "A look inside" section for module pages (Dec 2026): a realistic sample
// screen for the module, drawn with the industry-page dashboard design.
// Injected by build.js right after the page header, keyed by page path.
const DASH = require("../data/moduleDashboards");
const { dashboard, esc } = require("./industryPages");

module.exports = function moduleShot(path) {
  const d = DASH[path.replace(/\/$/, "")];
  if (!d) return "";
  const html = dashboard(d, { caption: false }).replace(
    /<div class="dash-brand"><span>[^<]*<\/span>/,
    `<div class="dash-brand"><span class="dash-logo"><img src="${d.logo}" alt="" width="20" height="20"></span>`
  );
  return `
  <section class="mod-shot">
    <div class="container">
      <div class="section-head">
        <span class="kicker">A look inside ${esc(d.name)}</span>
        <h2>What it looks like once it is set up</h2>
      </div>
      ${html.replace(
        "</figure>",
        `<figcaption>Sample screen. ${esc(d.company)} and every figure shown are invented for illustration; your screen runs on your own live data.</figcaption></figure>`
      )}
    </div>
  </section>`;
};
module.exports.paths = Object.keys(DASH);

// Extra depth for thin module pages (data/moduleContent.js): how it works
// day to day, what changes, and regional notes. FAQs are merged at data level.
const MC = require("../data/moduleContent");
const CHECK = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
module.exports.regional = function regional(key, name) {
  const c = MC[key];
  if (!c || !c.regional) return "";
  return `
      <div class="section-head">
        <span class="kicker">Where we work</span>
        <h2>${esc(name)} in Lebanon and the region</h2>
      </div>
      <div class="grid grid-3 grid-3-fixed mod-region">
        ${c.regional.map((r) => `<div class="card"><h3>${r.t}</h3><p>${r.d}</p></div>`).join("")}
      </div>`;
};
module.exports.extra = function extra(key, name) {
  const c = MC[key];
  if (!c || !c.flow) return "";
  return `
  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Day to day</span>
        <h2>${esc(c.flowHeading)}</h2>
      </div>
      <ol class="ind-steps ind-steps-4">
        ${c.flow.map((s, n) => `<li><span>${n + 1}</span><h3>${s.t}</h3><p>${s.d}</p></li>`).join("")}
      </ol>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">What changes</span>
        <h2>What your team gets from ${esc(name)}</h2>
      </div>
      <div class="grid grid-2 mod-gains">
        ${c.gains.map((g) => `<div class="card mod-gain"><span class="check">${CHECK}</span><div><h3>${g.t}</h3><p>${g.d}</p></div></div>`).join("")}
      </div>
      <div style="margin-top:56px;">${module.exports.regional(key, name)}</div>
    </div>
  </section>`;
};

// Government approvals strip (Dec 2026). These are approvals held by Zoho's
// software, never by CSP4TECH, and the strip says so. Text only: no FTA,
// MoF or ZATCA logos, which would suggest the authority endorses us.
const SHIELD = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`;
const UAE_APPROVED = [
  ["FTA-accredited", "Zoho Books is accredited tax accounting software of the UAE Federal Tax Authority."],
  ["FTA Digital Tax Integrator", "Zoho Books can file VAT returns directly to EmaraTax."],
  ["Accredited e-invoicing provider", "Zoho Software Trading LLC is on the Ministry of Finance list of accredited e-invoicing service providers.", "https://mof.gov.ae/en/about-us/initiatives/einvoicing/einvoicing-accredited-service-providers-asps/"],
];
const KSA_APPROVED = [
  ["ZATCA-approved e-invoicing", "Zoho Books is an approved e-invoicing solution for Phase 2 integration with Fatoora."],
  ["Data in the Kingdom", "Zoho runs data centres in Riyadh and Jeddah, so your data can stay in Saudi Arabia."],
  ["Built for GOSI and Mudad", "Zoho Payroll's Saudi edition calculates GOSI and generates WPS wage files for Mudad."],
];
const UAE_PAYROLL = [
  ["Built for WPS", "Zoho Payroll generates WPS-compliant salary information files for UAE salary payments."],
  ["Pensions for nationals", "GPSSA and the GCC pension schemes are calculated in Zoho Payroll."],
  ["FTA-accredited accounting", "Payroll journals post to Zoho Books, the FTA-accredited accounting software."],
];
const TRUST = {
  "/solutions/zoho-books-uae": ["Approved by UAE authorities", UAE_APPROVED],
  "/solutions/uae-corporate-tax-software": ["Approved by UAE authorities", UAE_APPROVED],
  "/solutions/uae-e-invoicing": ["Approved by UAE authorities", UAE_APPROVED],
  "/solutions/payroll-software-uae": ["Built for UAE government systems", UAE_PAYROLL],
  "/solutions/zoho-books-saudi-arabia": ["ZATCA-approved, built for Saudi rules", KSA_APPROVED],
  "/solutions/zatca-e-invoicing": ["ZATCA-approved, built for Saudi rules", KSA_APPROVED],
  "/solutions/payroll-software-saudi-arabia": ["Built for Saudi government systems", KSA_APPROVED],
  "/markets/uae": ["Approved by UAE authorities", UAE_APPROVED],
  "/markets/saudi-arabia": ["ZATCA-approved, built for Saudi rules", KSA_APPROVED],
};
module.exports.trust = function trust(path) {
  const t = TRUST[path.replace(/\/$/, "")];
  if (!t) return "";
  const [title, items] = t;
  return `
  <section class="gov-trust">
    <div class="container">
      <div class="gov-trust-box">
        <div class="gov-trust-head"><span class="gov-trust-ico">${SHIELD}</span><div><b>${title}</b><small>Approvals held by Zoho's software, which we implement as a Zoho Authorized Partner.</small></div></div>
        <div class="gov-trust-items">
          ${items.map(([h, d, url]) => `<div class="gov-trust-item"><span class="gov-check">${CHECK}</span><div><b>${h}</b><p>${d}${url ? ` <a href="${url}" target="_blank" rel="noopener">See the official list</a>` : ""}</p></div></div>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
};
