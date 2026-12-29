// Zero-dependency regression tests for the generated sitemap and regional links.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { buildSitemap } = require("../lib/sitemap");
const { regionalLinks, routes, contextRoutes } = require("../templates/regionalLinks");
const arPages = require("../data/ar/pages");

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
  console.log("SEO regression tests passed.");
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
