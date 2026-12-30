// /solutions/accounting-mena: one accounting offer for the region, leading to
// the detailed page of each country. The homepage card and the menu open it.
const FLAGS = require("../data/flags");
const ROWS = [
  ["sa", "Saudi Arabia", "saudi-arabia", "accounting-saudi", "Books in SAR, with your invoices sent to ZATCA for you.", ["15% VAT returns", "ZATCA Phase 2 e-invoicing with Fatoora", "Arabic and English invoices", "Figures ready for Zakat and income tax"]],
  ["ae", "United Arab Emirates", "uae", "accounting-uae", "VAT, corporate tax and e-invoicing from the same books.", ["5% VAT returns filed to EmaraTax", "9% corporate tax reports", "Mainland and free zone companies", "Ready for e-invoicing in 2027"]],
  ["lb", "Lebanon", "lebanon", "accounting-lebanon", "Dollars and pounds on the same invoice.", ["11% VAT, ready every quarter", "Payments in USD and LBP", "Ministry of Finance chart of accounts", "Exchange differences posted for you"]],
];
module.exports = function accountingMena() {
  return `
  <section class="cl-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/solutions/">Solutions</a><span>/</span>Accounting</p>
      <h1>Accounting software for the MENA region</h1>
      <p class="lead">Accounting software across MENA helps businesses manage invoices, receivables, purchases and financial reporting. CSP4TECH implements Zoho Books for companies in Saudi Arabia, the UAE and Lebanon, with the currency, language and configuration appropriate to each entity.</p>
    </div>
  </section>
  <section class="tight-top">
    <div class="container am">${ROWS.map(([f, name, slug, shot, line, pts]) => `
      <article class="am-row">
        <img src="/images/home/solutions/${shot}.webp" alt="Sample Zoho Books screen for ${name}" width="760" height="680" loading="lazy" decoding="async">
        <div>
          <h2>${FLAGS[f]}${name}</h2>
          <p>${line}</p>
          <ul>${pts.map((t) => `<li>${t}</li>`).join("")}</ul>
          <a class="btn btn-primary" href="/solutions/zoho-books-${slug}">Accounting in ${f === "ae" ? "the UAE" : name}</a>
        </div>
      </article>`).join("")}
      <p class="sol-note">Example screens with sample data.</p>
    </div>
  </section>
  <section><div class="container"><div class="cta-band"><h2>Do you work in more than one country?</h2><p>Each company keeps its own currency and tax rules, and Zoho Analytics brings the group into one report. Tell us where you work.</p><a href="/contact-us" class="btn btn-accent" data-open-contact>Book a free consultation</a></div></div></section>`;
};
