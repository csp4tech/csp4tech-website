// Zero-dependency regression tests for the generated sitemap and regional links.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { buildSitemap } = require("../lib/sitemap");
const { regionalLinks, routes, contextRoutes } = require("../templates/regionalLinks");
const arPages = require("../data/ar/pages");
const { buyerGuide, guides } = require("../templates/buyerGuides");
const titles = require("../data/titles");
const config = require("../data/config");
const schema = require("../templates/schema");

const domain = "https://www.csp4tech.com";
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "csp-seo-"));
function write(file, canonical, robots, alts = []) {
  const p = path.join(tmp, file);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, '<html><head>' + (canonical ? '<link rel="canonical" href="' + domain + canonical + '">' : '') + '<meta name="robots" content="' + robots + '">' + alts.map(([lang, url]) => '<link rel="alternate" hreflang="' + lang + '" href="' + domain + url + '">').join("") + '</head></html>');
}
try {
  const alts = [["en", "/"], ["ar", "/ar"], ["x-default", "/"]];
  write("index.html", "/", "index, follow", alts);
  write("ar/index.html", "/ar", "index, follow", alts);
  write("markets/iraq.html", "/markets/iraq", "index, follow");
  write("blog/thin.html", "/blog/thin", "noindex, follow");
  write("ar/blog/thin.html", "/ar/blog/thin", "noindex, follow");
  write("google123.html", null, "index, follow");
  const sitemap = buildSitemap(tmp, domain);
  assert.match(sitemap, /<loc>https:\/\/www\.csp4tech\.com\/markets\/iraq<\/loc>/);
  assert.equal((sitemap.match(/<url>/g) || []).length, 3);
  assert.equal((sitemap.match(/hreflang="ar"/g) || []).length, 2);
  assert.doesNotMatch(sitemap, /thin|google123|lastmod|changefreq|priority/);
  write("invalid.html", "/mismatch", "index, follow");
  assert.doesNotMatch(buildSitemap(tmp, domain), /mismatch|invalid/);
  write("orphan.html", "/orphan", "index, follow", [["en", "/orphan"], ["ar", "/missing"]]);
  assert.doesNotMatch(buildSitemap(tmp, domain), /hreflang="ar" href="[^"]*missing/);
  for (const [pagePath, links] of Object.entries({ ...Object.fromEntries(Object.entries(routes).map(([slug, pairs]) => ["/zoho-products/" + slug, pairs])), ...contextRoutes })) {
    assert.ok(arPages[pagePath], `Missing localized source: ${pagePath}`);
    const section = regionalLinks(pagePath);
    for (const [, href] of links) {
      assert.ok(section.includes('href="' + href + '"'), href);
      assert.notEqual(href, pagePath, `Self link: ${pagePath}`);
      assert.ok(arPages[href], `Missing localized destination: ${href}`);
    }
    assert.ok(section.includes('href="/markets"'));
  }
  assert.equal(regionalLinks("/unknown"), "");
  const translated = new Set(fs.readFileSync(path.join(__dirname, "../data/ar/regional.txt"), "utf8").split("\n").filter(x => x.includes(" => ")).map(x => x.split(" => ")[0]));
  for (const [pagePath, guide] of Object.entries(guides)) {
    assert.ok(arPages[pagePath], `Missing buyer guide route: ${pagePath}`);
    const section = buyerGuide(pagePath);
    assert.ok(section.includes("<h2>"));
    for (const [label, href] of guide.links) {
      assert.ok(arPages[href], `Missing buyer guide target: ${href}`);
      assert.notEqual(href, pagePath);
      assert.ok(section.includes('href="' + href + '"'));
    }
    for (const copy of [guide.heading, ...guide.items.flat(), ...guide.links.map(l => l[0])]) {
      assert.ok(translated.has(copy), `Missing buyer guide translation: ${copy}`);
    }
  }
  assert.equal(buyerGuide("/unknown"), "");
  const vendor = require("../data/vendor2027");
  const newSlugs = new Set();
  for (const post of vendor.posts) {
    const route = "/blog/" + post.slug;
    assert.ok(!newSlugs.has(post.slug), "Duplicate 2027 slug");
    newSlugs.add(post.slug);
    assert.ok(arPages[route] && arPages[route].title.includes("2027"), "Missing Arabic post metadata");
    assert.ok(post.title.includes("2027") && post.metaTitle.includes("2027"));
    assert.ok(post.body.some(b => b.h2) && post.body.some(b => b.h3), "Missing semantic subheadings");
    const blocks = [post.title, post.excerpt, ...post.body.flatMap(b => [b.h2, b.h3, b.p, ...(b.ul || [])].filter(Boolean))];
    const words = blocks.map(x => x.replace(/<[^>]+>/g, "")).join(" ").split(/\s+/).length;
    assert.ok(words > 400, "Too little buying guidance: " + route);
    for (const block of blocks) {
      const label = block.replace(/<[^>]+>/g, "");
      assert.ok(translated.has(label), "Missing guide translation: " + label);
      const href = block.match(/href="([^"]+)"/);
      if (href && href[1].startsWith("/")) assert.ok(arPages[href[1]], "Unlocalized guide destination: " + href[1]);
    }
    assert.ok(Object.values(guides).some(g => g.links.some(([, href]) => href === route)), "Orphan guide: " + route);
  }
  assert.equal(newSlugs.size, 3);
  for (const [route, expected] of Object.entries({
    "/services/zoho-implementation": "Zoho Implementation Services in MENA | CSP4TECH",
    "/services/zoho-consulting": "Zoho Consulting Services in MENA | CRM & ERP",
    "/services/zoho-migration": "Zoho CRM Migration Services | Salesforce, HubSpot & Excel",
    "/services/zoho-customization": "Zoho CRM Customization & Development | Creator & Deluge",
    "/zoho-products/creator": "Zoho Creator Development | Low-Code ERP & Custom Apps",
    "/markets/saudi-arabia": "Zoho Partner in Saudi Arabia | Riyadh, CRM & ZATCA"
  })) assert.equal(titles[route], expected, "Unexpected final title for " + route);
  const parseLd = html => JSON.parse(html.replace(/^<script type="application\/ld\+json">/, "").replace(/<\/script>$/, ""));
  const org = parseLd(schema.organizationSchema());
  assert.equal(org["@id"], config.domain + "/#organization");
  assert.equal(org.award, "Zoho Emerging Partner - Lebanon (Zoho Partner Awards 2024)");
  assert.equal(org.subjectOf.url, "https://www.zoho.com/partners/awards.html");
  assert.ok(!org.sameAs.includes(org.subjectOf.url), "An award listing is not an identity alias");
  const related = [
    parseLd(schema.websiteSchema()).publisher,
    parseLd(schema.personSchema()).worksFor,
    parseLd(schema.articleSchema({ title: "Test", excerpt: "Test", date: "2026-12-29", path: "/blog/test" })).publisher,
    parseLd(schema.serviceSchema({ name: "CRM", description: "Test", slug: "crm" })).provider,
    parseLd(schema.offeredServiceSchema({ kicker: "Consulting", metaDescription: "Test", slug: "zoho-consulting" })).provider,
    parseLd(schema.industryServiceSchema({ name: "Test", description: "Test", path: "/industries/test" })).provider,
  ];
  for (const ref of related) assert.equal(ref["@id"], org["@id"], "Organization reference must resolve to company entity");
  console.log("SEO regression tests passed.");
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

