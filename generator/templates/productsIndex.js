const { groupByCategory } = require("./layout");

module.exports = function productsIndex(products) {
  const groups = groupByCategory(products);
  return `
  <section class="hero" style="padding-bottom:36px;">
    <div class="container hero-inner">
      <span class="eyebrow">Zoho Products</span>
      <h1>Every Zoho app, one implementation partner</h1>
      <p class="lead">We implement and support the full Zoho suite — ${products.length} apps across sales, finance, HR, support, analytics, and workplace productivity.</p>
    </div>
  </section>
  ${groups
    .map(
      (g) => `
  <section ${g === groups[0] ? "" : 'class="section-alt"'}>
    <div class="container">
      <h2 style="margin-bottom:24px;">${g.category}</h2>
      <div class="grid grid-3">
        ${g.items
          .map(
            (p) => `
        <a href="/zoho-products/${p.slug}" class="card">
          ${p.logo ? `<img src="/images/logos/${p.logo}" alt="" class="product-logo" width="40" height="40">` : ""}
          <h3>${p.name}</h3>
          <p>${p.tagline}</p>
        </a>`
          )
          .join("")}
      </div>
    </div>
  </section>`
    )
    .join("")}
  ${(() => {
    const more = products.filter((p) => p.nav === false);
    if (!more.length) return "";
    return `
  <section${groups.length % 2 === 0 ? "" : ' class="section-alt"'}>
    <div class="container">
      <h2 style="margin-bottom:8px;">More Zoho apps we set up</h2>
      <p style="margin-bottom:24px;max-width:720px;">Project management, email marketing, e-signatures, team chat, field service, POS and more, usually added alongside the core apps above.</p>
      <div class="grid grid-3">
        ${more
          .map(
            (p) => `
        <a href="/zoho-products/${p.slug}" class="card">
          <h3>${p.name}</h3>
          <p>${p.tagline}</p>
        </a>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
  })()}
  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Not sure which apps you need?</h2>
        <p>Tell us how your team works today and we'll recommend the right starting point.</p>
        <a href="/contact-us" class="btn btn-accent">Get a Recommendation</a>
      </div>
    </div>
  </section>`;
};
