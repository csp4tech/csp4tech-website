const newsletter = require("./newsletter");
module.exports = function blogIndex(posts) {
  const sorted = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));
  // Featured business technology guides lead the page, then every other article,
  // with the indexable (full-length) ones ahead of the short ones.
  const featured = sorted.filter((b) => b.featured).slice(0, 6);
  const compares = sorted.filter((b) => b.compare && !featured.includes(b));
  const rest = sorted.filter((b) => !featured.includes(b) && !compares.includes(b)).sort((a, b) => (a.thin === b.thin ? 0 : a.thin ? 1 : -1));
  const card = (b) => `
        <a href="/blog/${b.slug}" class="blog-card${b.featured ? " is-featured" : ""}">
          ${b.coverSm ? `<img class="blog-cover" src="${b.coverSm}" alt="" width="640" height="336" loading="lazy" decoding="async">` : ""}
          <div class="body">
            <span class="meta">${b.featured ? `<span class="blog-tag">${b.knowledge ? "Business guide" : "Zoho guide"}</span> ` : ""}${new Date(b.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · ${b.readTime}</span>
            <h3>${b.title}</h3>
            <p style="font-size:.9rem;">${b.excerpt}</p>
            <span class="read-more">Read article →</span>
          </div>
        </a>`;
  return `
  <section class="hero" style="padding-bottom:36px;">
    <div class="container hero-inner">
      <span class="eyebrow">Blog</span>
      <h1>Practical ERP, CRM and business technology guides</h1>
      <p class="lead">Explore ERP, CRM, AI automation and business software advice for Lebanon, the Gulf and North Africa, from CSP4Tech's implementation team.</p>
    </div>
  </section>
  <section style="padding-top:0;">
    <div class="container">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;">
        <span class="kicker">Start here</span>
        <h2>Featured business technology guides</h2>
      </div>
      <div class="grid grid-3 blog-featured">
        ${featured.map(card).join("")}
      </div>
    </div>
  </section>
  <section style="padding-top:0;">
    <div class="container">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;">
        <span class="kicker">Head to head</span>
        <h2>Software comparisons</h2>
      </div>
      <div class="grid grid-3">
        ${compares.map(card).join("")}
      </div>
    </div>
  </section>
  <section style="padding-top:0;">
    <div class="container">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;">
        <h2>All articles</h2>
      </div>
      <div class="grid grid-3">
        ${rest.map(card).join("")}
      </div>
    </div>
  </section>
  ${newsletter("blog")}`;
};
