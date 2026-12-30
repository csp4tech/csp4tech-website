// /partnerships: what CSP4TECH holds in its own name, and the platforms it
// implements without being a formal partner. The difference is stated plainly.
const credentials = require("./credentials");
const PLATFORMS = [
  ["odoo.svg", "Odoo", "/odoo/", 84, 27, "CRM, sales, stock, manufacturing and accounting."],
  ["microsoft.svg", "Microsoft Dynamics 365 Business Central", "/solutions/microsoft-dynamics-365-services", 28, 28, "Finance, supply chain and operations."],
  ["oracle.svg", "Oracle", "/platforms/oracle", 96, 13, "NetSuite and Oracle Fusion."],
  ["salesforce.svg", "Salesforce", "/platforms/salesforce", 46, 32, "Sales and service."],
  ["shopify.svg", "Shopify", "/platforms/shopify", 28, 32, "Online stores connected to stock and accounting."],
];
module.exports = function partnerships() {
  return `
  <section class="cl-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span>Partnerships</p>
      <h1>Partnerships, awards and certifications</h1>
      <p class="lead">CSP4TECH is a Zoho Authorized Partner, recognised in the Zoho Partner Awards and certified to two international ISO standards.</p>
    </div>
  </section>
  <section class="tight-top"><div class="container"><div class="section-head"><h2>Official partnership, awards and certifications</h2></div>${credentials}</div></section>
  <section class="section-alt">
    <div class="container">
      <div class="section-head"><h2>Other platforms we implement</h2><p>Our team has hands-on experience with these systems. We are not an official partner of these companies.</p></div>
      <ul class="plat">${PLATFORMS.map(([f, n, h, w, ht, t]) => `<li><a href="${h}"><span class="plat-logo"><img src="/images/platform-logos/${f}" alt="" width="${w}" height="${ht}" loading="lazy"></span><h3>${n}</h3><p>${t}</p></a></li>`).join("")}</ul>
    </div>
  </section>
  <section><div class="container"><div class="cta-band"><h2>Not sure which system fits you?</h2><p>Tell us how your business works and we will recommend one. We reply within one business day, in Arabic or English.</p><a href="/contact-us" class="btn btn-accent" data-open-contact>Book a free consultation</a></div></div></section>`;
};
