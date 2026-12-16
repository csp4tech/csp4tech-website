// /glossary page. Terms get stable anchors so other pages and search results
// can link straight to a definition.
const groups = require("../data/glossary");

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function glossaryPage() {
  const total = groups.reduce((n, g) => n + g.terms.length, 0);
  return `
  <section class="product-hero ind-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span>Glossary</p>
      <span class="category-tag">Glossary</span>
      <h1>CRM, ERP and Zoho glossary</h1>
      <p class="tagline lead" style="max-width:760px;">${total} terms buyers ask us about, explained in plain language, with links to the pages where we set each one up.</p>
      <div class="ind-chips" style="margin-top:20px;">
        ${groups.map((g) => `<a href="#${slugify(g.heading)}">${g.heading}</a>`).join("")}
      </div>
    </div>
  </section>
  ${groups
    .map(
      (g, i) => `
  <section${i % 2 === 0 ? ' class="section-alt"' : ""} id="${slugify(g.heading)}">
    <div class="container" style="max-width:900px;">
      <h2>${g.heading}</h2>
      <dl class="gloss">
        ${g.terms
          .map(
            (t) => `
        <div id="${slugify(t.term)}"><dt>${t.term}</dt><dd>${t.def}${t.link ? ` <a href="${t.link}">Learn more</a>` : ""}</dd></div>`
          )
          .join("")}
      </dl>
    </div>
  </section>`
    )
    .join("")}
  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Not sure which of these you need?</h2>
        <p>Tell us how your business works today. We will tell you which parts matter and which to skip.</p>
        <a href="/contact-us" class="btn btn-accent" data-open-contact>Book a Free Consultation</a>
      </div>
    </div>
  </section>`;
}

function glossarySchema(domain) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "CRM, ERP and Zoho glossary",
    url: `${domain}/glossary`,
    hasDefinedTerm: groups.flatMap((g) =>
      g.terms.map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.def, url: `${domain}/glossary#${slugify(t.term)}` }))
    ),
  };
}

module.exports = { glossaryPage, glossarySchema, groups };
