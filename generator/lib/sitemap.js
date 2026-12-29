// Build from the actual output, not a second manually maintained list of URLs.
// This keeps the sitemap in sync with English and Arabic robots/canonical tags.
const fs = require("fs");
const path = require("path");
const xml = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

function collectPages(dist, domain) {
  const pages = new Map();
  function visit(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) { visit(file); continue; }
      if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
      const html = fs.readFileSync(file, "utf8");
      const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || "";
      const canonical = head.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
      // Search ownership files do not have a canonical and are not pages.
      if (!canonical || /<meta name="robots" content="[^"]*\bnoindex\b/i.test(head)) continue;
      const relative = path.relative(dist, file).split(path.sep).join("/");
      const expectedPath = relative === "index.html" ? "/" : "/" + relative.replace(/\/index\.html$/, "").replace(/\.html$/, "");
      // Do not advertise URL aliases or intentionally canonicalized pages.
      // Their preferred URL is collected separately when it is indexable.
      if (canonical !== domain + expectedPath) continue;
      if (pages.has(canonical)) throw new Error("Duplicate canonical: " + canonical);
      const alternates = [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)]
        .map((m) => ({ lang: m[1], href: m[2] }));
      pages.set(canonical, { canonical, alternates });
    }
  }
  visit(dist);
  return pages;
}

function buildSitemap(dist, domain) {
  const pages = collectPages(dist, domain);
  const rows = [...pages.values()].sort((a, b) => a.canonical.localeCompare(b.canonical)).map((page) => {
    // Use the same reciprocal language clusters as the HTML. Do not publish
    // a link to a noindex, missing or non-reciprocal alternate.
    const cluster = page.alternates.filter((alt) => {
      const target = pages.get(alt.href);
      return target && target.alternates.some((reverse) => reverse.href === page.canonical);
    });
    const links = cluster.some((alt) => alt.href !== page.canonical)
      ? cluster.map((alt) => '    <xhtml:link rel="alternate" hreflang="' + xml(alt.lang) + '" href="' + xml(alt.href) + '" />').join("\n")
      : "";
    // Do not invent lastmod from the date a build happened. A rebuild is not
    // a content edit. Add accurate dates only if content history is available.
    return "  <url>\n    <loc>" + xml(page.canonical) + "</loc>\n" + (links ? links + "\n" : "") + "  </url>";
  });
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + rows.join("\n") + "\n</urlset>\n";
}

module.exports = { buildSitemap, collectPages };
