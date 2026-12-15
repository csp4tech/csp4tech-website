// Shared template for the /solutions/ and /ai-apps/ detail pages. Both data
// sets (generator/data/solutions.js and generator/data/aiApps.js) share one
// shape, so one template renders both; `section` supplies the base path,
// breadcrumb label and the wording around the related-pages strip.
const INDUSTRIES = require("../data/industryHub");

// Links from a solution page to the matching /industries pages, so each
// solution and its industry dashboards point at each other. Industry pages
// already link back through their own `solutions` list; this reads the same
// list in reverse, so the two directions cannot drift apart.
function industryLinks(entry, section) {
  if (section.key !== "solutions") return "";
  const total = INDUSTRIES.reduce((n, i) => n + i.businesses.length, 0);
  const matches = INDUSTRIES.filter((i) => i.solutions.includes(entry.slug));
  if (!matches.length) {
    return `
  <section class="section-alt">
    <div class="container">
      <div class="ind-notlisted">
        <div>
          <span class="kicker">Industry dashboards</span>
          <h2>See it for your type of business</h2>
          <p>We have Zoho CRM dashboards for ${total} types of business across ${INDUSTRIES.length} industries, each with its own modules, numbers and follow-ups.</p>
        </div>
        <a href="/industries/" class="btn btn-primary">Find your industry</a>
      </div>
    </div>
  </section>`;
  }
  const single = matches.length === 1;
  return `
  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Industry dashboards</span>
        <h2>${single ? `${matches[0].name}: a dashboard for each type of business` : "See it for your type of business"}</h2>
        <p>${
          single
            ? `Pick yours to see the screen we would build inside Zoho CRM, the modules and what runs by itself.`
            : `This applies across ${matches.length} industries. Pick yours to see sample dashboards built inside Zoho CRM.`
        }</p>
      </div>
      <div class="ind-grid"${single ? ' style="grid-template-columns:minmax(0,1fr);"' : ""}>
        ${matches
          .map(
            (ind) => `
        <div class="ind-card" style="--acc:${ind.accent}">
          <div class="ind-card-head">
            <h3><a href="/industries/${ind.slug}">${ind.name}</a></h3>
            <span>${ind.businesses.length} types</span>
          </div>
          <ul>
            ${(single ? ind.businesses : ind.businesses.slice(0, 6))
              .map((b) => `<li><a href="/industries/${ind.slug}/${b.slug}">${b.name}</a></li>`)
              .join("")}
          </ul>
          <a class="ind-card-more" href="/industries/${ind.slug}">${single ? `${ind.name} overview` : `All ${ind.businesses.length} ${ind.short.toLowerCase()} dashboards`} &rarr;</a>
        </div>`
          )
          .join("")}
      </div>
      <p style="text-align:center;margin:28px 0 0;"><a href="/industries/" class="btn btn-ghost">All ${total} business types in ${INDUSTRIES.length} industries</a></p>
    </div>
  </section>`;
}

module.exports = function solutionPage(entry, siblings, products, section) {
  const others = siblings.filter((e) => e.slug !== entry.slug);
  const apps = entry.zohoApps
    .map((slug) => products.find((p) => p.slug === slug))
    .filter(Boolean);

  return `
  <section class="product-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="${section.base}">${section.label}</a><span>/</span>${entry.kicker}</p>
      <div class="product-hero-icon-row">
        <span class="category-tag" style="margin-bottom:0;">${entry.kicker}</span>
      </div>
      <h1>${entry.title}</h1>
      <p class="tagline lead" style="margin-bottom:24px;max-width:720px;">${entry.intro[0]}</p>
      <div class="hero-actions" style="justify-content:flex-start;margin-bottom:0;">
        <a href="/contact-us" class="btn btn-primary">Get a Free Consultation</a>
        <a href="${section.base}" class="btn btn-ghost">See all ${section.label.toLowerCase()}</a>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container split-head">
      <div>
        <span class="kicker">Where it usually hurts</span>
        <h2>${section.problemsHeading}</h2>
      </div>
      <p style="margin-bottom:0;">${entry.intro[1]}</p>
    </div>
    <div class="container">
      <ul class="feature-list feature-list-2">
        ${entry.problems
          .map(
            (p) =>
              `<li><span class="check check-warn"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="17" x2="12" y2="17"/></svg></span>${p}</li>`
          )
          .join("")}
      </ul>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">What we set up</span>
        <h2>What's included</h2>
      </div>
      <div class="grid grid-3 grid-3-fixed">
        ${entry.included
          .map(
            (item) => `
        <div class="card">
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  ${
    apps.length
      ? `
  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Built on</span>
        <h2>The Zoho apps this usually involves</h2>
      </div>
      <div class="related-products">
        ${apps
          .map(
            (p) =>
              `<a href="/zoho-products/${p.slug}">${p.logo ? `<img src="/images/logos/${p.logo}" alt="" width="16" height="16" class="nav-app-icon">` : ""}${p.name}</a>`
          )
          .join("")}
      </div>
      <p style="font-size:0.84rem;color:var(--color-ink-soft);margin-top:16px;max-width:680px;">The exact app list depends on what you already run and what you need. We agree it with you before anything is licensed.</p>
    </div>
  </section>`
      : ""
  }

  ${industryLinks(entry, section)}

  <section>
    <div class="container faq" style="max-width:760px;">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;">
        <span class="kicker">FAQ</span>
        <h2>Common questions</h2>
      </div>
      ${entry.faqs
        .map(
          (f) => `
      <details>
        <summary>${f.q}</summary>
        <p>${f.a}</p>
      </details>`
        )
        .join("")}
    </div>
  </section>

  ${
    others.length
      ? `
  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">${section.relatedKicker}</span>
        <h2>${section.relatedHeading}</h2>
      </div>
      <div class="related-products">
        ${others.map((e) => `<a href="${section.base}${e.slug}">${e.kicker}</a>`).join("")}
      </div>
    </div>
  </section>`
      : ""
  }

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Want a straight answer on whether this fits?</h2>
        <p>Tell us how the work runs today. We'll tell you what we would change, what we would leave alone, and what it would take.</p>
        <a href="/contact-us" class="btn btn-accent">Book a Free Consultation</a>
      </div>
    </div>
  </section>`;
};
