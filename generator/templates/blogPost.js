const newsletter = require("./newsletter");
function renderBlock(block) {
  if (block.h2) return `<h2>${block.h2}</h2>`;
  if (block.h3) return `<h3>${block.h3}</h3>`;
  if (block.p) return `<p>${block.p}</p>`;
  if (block.ul) return `<ul>${block.ul.map((li) => `<li>${li}</li>`).join("")}</ul>`;
  if (block.ol) return `<ol>${block.ol.map((li) => `<li>${li}</li>`).join("")}</ol>`;
  if (block.table) {
    const { cols, rows, note } = block.table;
    return `<div class="post-table"><table><thead><tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((v, i) => `<td${/^(LBP|\$)[\d, ]+$/.test(v) ? ' class="n"' : ""}>${i ? `<span class="post-l">${cols[i]}</span>` : ""}${v}</td>`).join("")}</tr>`).join("")}</tbody></table>${note ? `<p>${note}</p>` : ""}</div>`;
  }
  return "";
}

module.exports = function blogPost(post, allPosts) {
  // Related reading: other head-to-head comparisons for a comparison post,
  // otherwise the newest full-length articles.
  const pool = allPosts.filter((p) => p.slug !== post.slug && !p.thin).sort((a, b) => new Date(b.date) - new Date(a.date));
  const more = (post.compare ? pool.filter((p) => p.compare).concat(pool.filter((p) => !p.compare)) : pool).slice(0, 3);
  return `
  <section style="padding-bottom:20px;">
    <div class="container" style="max-width:760px;">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog/">Blog</a><span>/</span>${post.title}</p>
      <span class="meta" style="display:block;margin-bottom:10px;">${new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · ${post.readTime}</span>
      <h1 style="font-size:clamp(1.7rem,3.4vw,2.3rem);">${post.title}</h1>
      <p class="lead" style="margin-top:14px;">${post.excerpt}</p>
      <a class="post-author" href="/about"><img src="/images/team/mohamad-zeib.jpg" alt="" width="44" height="44" loading="lazy"><span><strong>Mohamad Zeib</strong>Founder &amp; Managing Director, CSP4TECH · Zoho Authorized Partner</span></a>
      ${post.cover ? `<img class="post-cover" src="${post.cover}" alt="${post.title.replace(/"/g, "&quot;")}" width="1200" height="630" fetchpriority="high" decoding="async">` : ""}
    </div>
  </section>
  <section style="padding-top:0;">
    <div class="container blog-post-body" style="max-width:760px;">
      ${post.body.map(renderBlock).join("")}
      <div class="card" style="margin-top:32px;background:var(--color-primary-light);border:none;">
        <p style="margin-bottom:12px;font-weight:600;color:var(--color-ink);">Want help setting this up for your team?</p>
        <a href="/contact-us" class="btn btn-primary btn-sm">Book a Free Consultation</a>
      </div>
    </div>
  </section>
  ${newsletter("article")}
  ${
    more.length
      ? `
  <section class="section-alt">
    <div class="container">
      <div class="section-head"><span class="kicker">Keep reading</span><h2>More from the blog</h2></div>
      <div class="grid grid-3">
        ${more
          .map(
            (b) => `
        <a href="/blog/${b.slug}" class="blog-card">
          ${b.coverSm ? `<img class="blog-cover" src="${b.coverSm}" alt="" width="640" height="336" loading="lazy" decoding="async">` : ""}
          <div class="body">
            <span class="meta">${new Date(b.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · ${b.readTime}</span>
            <h3>${b.title}</h3>
            <span class="read-more">Read article →</span>
          </div>
        </a>`
          )
          .join("")}
      </div>
    </div>
  </section>`
      : ""
  }`;
};
