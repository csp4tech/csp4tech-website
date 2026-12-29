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
  for (const [route, expected] of Object.entries({
    "/services/zoho-implementation": "Zoho Implementation Services in MENA | CSP4TECH",
    "/services/zoho-consulting": "Zoho Consulting Services in MENA | CRM & ERP",
    "/services/zoho-migration": "Zoho CRM Migration Services | Salesforce, HubSpot & Excel",
    "/services/zoho-customization": "Zoho CRM Customization & Development | Creator & Deluge",
    "/zoho-products/creator": "Zoho Creator Development | Low-Code ERP & Custom Apps",
    "/markets/saudi-arabia": "Zoho Partner in Saudi Arabia | Riyadh, CRM & ZATCA"
  })) assert.equal(titles[route], expected, "Unexpected final title for " + route);
  console.log("SEO regression tests passed.");
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
