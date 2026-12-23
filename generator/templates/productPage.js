const { getStartedCta } = require("./getStarted");
const moduleShot = require("./moduleShot");

module.exports = function productPage(product, allProducts) {
  const related = allProducts
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  return `
  <section class="product-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/zoho-products/">Zoho Products</a><span>/</span>${product.name}</p>
      <div class="product-hero-icon-row">
        ${product.logo ? `<img src="/images/logos/${product.logo}" alt="" class="product-hero-icon" width="56" height="56">` : ""}
        <span class="category-tag" style="margin-bottom:0;">${product.category}</span>
      </div>
      <h1>${product.name}</h1>
      <p class="tagline lead" style="margin-bottom:24px;">${product.tagline}</p>
      <div class="hero-actions" style="justify-content:flex-start;">
        ${getStartedCta(product)}
      </div>
    </div>
  </section>

  <section>
    <div class="container two-col">
      <div>
        <h2 style="font-size:1.4rem;">What ${product.name} does</h2>
        <p>${product.description}</p>
        <p style="font-weight:600;color:var(--color-ink);">${product.useCase}</p>
      </div>
      <div class="card">
        <h3>Key features</h3>
        <ul class="feature-list">
          ${product.features.map((f) => `<li><span class="check"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>${f}</li>`).join("")}
        </ul>
      </div>
    </div>
  </section>

  ${product.deep ? `
  <section class="section-alt">
    <div class="container two-col">
      <div>
        <h2 style="font-size:1.4rem;">${product.deep.heading}</h2>
        ${product.deep.paragraphs.map((t) => `<p>${t}</p>`).join("")}
      </div>
      <div class="card">
        <h3>What we set up</h3>
        <ul class="feature-list">
          ${product.deep.points.map((f) => `<li><span class="check"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>${f}</li>`).join("")}
        </ul>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Go deeper</span>
        <h2>More on ${product.name}</h2>
      </div>
      <div class="related-products">
        ${product.deep.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}
      </div>
    </div>
  </section>
  ` : ""}

  ${moduleShot.extra(product.slug, product.name)}

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">How we implement it</span>
        <h2>${product.name}, configured around your business</h2>
        <p>The short version. The full stage-by-stage plan, with what you have at the end of each stage, is on the <a href="/services/zoho-implementation" style="color:var(--color-primary);font-weight:600;">implementation page</a>.</p>
      </div>
      <div class="grid grid-4">
        <div class="card"><h3>1. Discovery</h3><p style="font-size:.88rem;">We map how your team works today before configuring anything.</p></div>
        <div class="card"><h3>2. Setup</h3><p style="font-size:.88rem;">${product.name} configured to your workflow — not left on defaults.</p></div>
        <div class="card"><h3>3. Migration</h3><p style="font-size:.88rem;">Clean data migration from your current system or spreadsheets.</p></div>
        <div class="card"><h3>4. Training</h3><p style="font-size:.88rem;">Hands-on training so your team is confident from day one.</p></div>
      </div>
    </div>
  </section>

  ${
    related.length
      ? `
  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Related apps</span>
        <h2>Other apps in ${product.category}</h2>
      </div>
      <div class="related-products">
        ${related.map((p) => `<a href="/zoho-products/${p.slug}">${p.logo ? `<img src="/images/logos/${p.logo}" alt="" width="16" height="16" class="nav-app-icon">` : ""}${p.name}</a>`).join("")}
      </div>
    </div>
  </section>`
      : ""
  }

  ${product.deep && product.deep.faqs ? `
  <section>
    <div class="container faq" style="max-width:760px;">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;">
        <span class="kicker">FAQ</span>
        <h2>${product.name}: common questions</h2>
      </div>
      ${product.deep.faqs.map((f) => `
      <details>
        <summary>${f.q}</summary>
        <p>${f.a}</p>
      </details>`).join("")}
    </div>
  </section>` : ""}

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Ready to set up ${product.name}?</h2>
        <p>Start your free trial now, or book a demo and we'll scope the right configuration for your team.</p>
        <div class="hero-actions" style="margin-bottom:0;">${getStartedCta(product, true)}</div>
      </div>
    </div>
  </section>`;
};
