// Makes an Arabic page from the finished English one: same structure, texts
// swapped from data/ar/*.txt, right-to-left. Because the layout is never
// copied, a design change on the English page reaches the Arabic one by itself.
// A text without a translation stays in English and is listed by the build.
const fs = require("fs");
const path = require("path");
const PAGES = require("../data/ar/pages");
const DIR = path.join(__dirname, "../data/ar");

function load(name) {
  const d = new Map();
  fs.readFileSync(path.join(DIR, `${name}.txt`), "utf8").split("\n").forEach((l) => {
    if (!l || l.startsWith("# ") && !l.includes(" => ")) return;
    if (l.startsWith("= ")) return d.set(l.slice(2).trim(), l.slice(2).trim());
    const i = l.indexOf(" => ");
    if (i > 0) d.set(l.slice(0, i).trim(), l.slice(i + 4).trim());
  });
  return d;
}

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', middot: "·", copy: "©", rarr: "→", ndash: "–", mdash: "—", hellip: "…", nbsp: " ", rsquo: "’" };
const decode = (s) => s.replace(/&(#\d+|#x[\da-f]+|[a-z]+);/gi, (m, e) => (e[0] === "#" ? String.fromCodePoint(e[1] === "x" ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] || m));
const encode = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const NUM = /\d[\d,.]*\d|\d/g;

// Same English word, other meaning on some pages: data/ar/fixes.txt.
function fixesFor(p) {
  const slug = p.split("/").pop();
  return fs.readFileSync(path.join(DIR, "fixes.txt"), "utf8").split("\n").flatMap((l) => {
    const m = l.match(/^([a-z][a-z, -]*) \| (.+?) => (.+)$/);
    return m && m[1].split(", ").includes(slug) ? [[m[2], m[3]]] : [];
  });
}

// Initials beside a name on the industry dashboards, taken from the Arabic name.
const initials = (name) => {
  const w = (name.match(/[\u0621-\u064a]+|[A-Za-z]+/g) || []).map((x) => x.replace(/^ال(?=..)/, "")).filter((x, i) => !(i === 0 && /^(د|السيد|السيدة|الآنسة|سيد|سيدة|آنسة)$/.test(x)));
  return w.slice(0, 2).map((x) => x[0]).join(" ");
};

function translator(names, missing, fixes = []) {
  const d = new Map([...names.flatMap((n) => [...load(n)]), ...fixes]);
  const one = (s) => {
    if (!/[A-Za-z]/.test(s)) return s;
    if (d.has(s)) return d.get(s);
    const nums = s.match(NUM);
    if (!nums) return null;
    const ar = d.get(s.replace(NUM, "#"));
    if (ar == null) return null;
    let i = 0;
    // "##" in the texts is a real # followed by a number (order #5521).
    return ar.replace(/##/g, "\u0000#").replace(/#/g, () => nums[i++]).replace(/\u0000/g, "#");
  };
  return (raw) => {
    const s = decode(raw).replace(/\s+/g, " ").trim();
    if (!s) return null;
    let out = one(s);
    if (out == null) {
      const parts = s.split(/( · |: )/).map((p, i) => (i % 2 ? p : one(p)));
      out = parts.includes(null) ? null : parts.join("");
    }
    if (out == null) missing.add(s);
    return out;
  };
}

const attr = (s) => encode(s).replace(/"/g, "&quot;");

function toArabic(html, page) {
  const missing = new Set();
  const t = translator(["common", "seo", "near", "regional", ...[].concat(page.texts)], missing, fixesFor(page.path));
  const links = Object.fromEntries(Object.entries(PAGES).map(([en, p]) => [en, p.path]));

  html = html
    .replace('<html lang="en">', '<html lang="ar" dir="rtl">')
    .replace(/<title>[^<]*<\/title>/, `<title>${encode(page.title)}</title>`)
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, `$1${attr(page.description)}`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, `$1${attr(page.title)}`)
    .replace(/(<link rel="canonical" href="https:\/\/[^/"]+)[^"]*/, `$1${page.path}`)
    .replace(/(<meta property="og:url" content="https:\/\/[^/"]+)[^"]*/, `$1${page.path}`)
    .replace('content="en_US"', 'content="ar_AR"')
    .replace('<link rel="stylesheet" href="/css/style.css">', '<link rel="preload" href="/fonts/plex-arabic-400.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="/css/rtl.css">')
    .replace('<script src="/js/main.js" defer>', '<script src="/js/ar.js" defer></script>\n  <script src="/js/main.js" defer>')
    // Blog pictures with an Arabic title (tools/blog-covers.js), where one exists.
    .replace(/(\/images\/og\/blog\/)([a-z0-9-]+?)(-sm)?\.jpg/g, (m, d, slug, sm = "") => (fs.existsSync(path.join(__dirname, "../assets/og/blog", `${slug}-ar${sm}.jpg`)) ? `${d}${slug}-ar${sm}.jpg` : m))
    // Client quotes are the clients' own English words: not translated, not shown.
    .replace(/\s*<figure class="cs-quote">[\s\S]*?<\/figure>/g, "")
    // Client reviews on the CRM page: left out on the owner's request.
    .replace(/\s*<section>\s*<div class="container">\s*<div class="section-head">\s*<span class="kicker" id="crm-reviews">[\s\S]*?<\/section>/, "")
    .replace(/<a href="#crm-reviews">[\s\S]*?<\/a>/g, "")
    // Pieces around bold words whose order differs in Arabic.
    .replace("/hero/about-network.svg", "/hero/about-network-ar.svg")
    .replace("</b> &amp; <b>ISO 27001</b> certified", "</b> و<b>ISO 27001</b> certified");

  // Questions and the page path, as Google reads them: only what is translated.
  const quiet = translator(["common", "seo", "near", "regional", ...[].concat(page.texts)], new Set(), fixesFor(page.path));
  html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>\n?/g, (m, src) => {
    const j = JSON.parse(src);
    if (j["@type"] === "FAQPage") {
      j.mainEntity = j.mainEntity.map((x) => {
        const q = quiet(x.name), a = quiet(x.acceptedAnswer.text);
        return q && a ? { ...x, name: q, acceptedAnswer: { ...x.acceptedAnswer, text: a } } : null;
      }).filter(Boolean);
      if (!j.mainEntity.length) return "";
      j.inLanguage = "ar";
    } else if (j["@type"] === "BreadcrumbList") {
      j.itemListElement.forEach((x) => {
        x.name = quiet(x.name) || x.name;
        if (typeof x.item === "string") x.item = x.item.replace(/^(https:\/\/[^/]+)(\/.*)?$/, (n, host, p) => host + (links[strip(p || "/")] || p || "/"));
      });
    } else if (j["@type"] === "Service") {
      Object.assign(j, { name: page.title, serviceType: page.title, description: page.description, inLanguage: "ar", url: j.url && j.url.replace(/^(https:\/\/[^/]+).*/, `$1${page.path}`) });
    } else if (j["@type"] === "Article" || j["@type"] === "BlogPosting") {
      const u = (j.url || j.mainEntityOfPage || "https://www.csp4tech.com").replace(/^(https:\/\/[^/]+).*/, `$1${page.path}`);
      Object.assign(j, { headline: quiet(j.headline) || page.title, description: page.description, inLanguage: "ar", mainEntityOfPage: u });
    } else return m;
    return `<script type="application/ld+json">${JSON.stringify(j)}</script>\n`;
  });

  const at = html.indexOf("<body>");
  const head = html.slice(0, at);
  let inHd = false, keep = false;
  const tokens = html.slice(at).split(/(<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/);
  for (let i = 0; i < tokens.length; i++) {
    const k = tokens[i];
    // Text between these two marks already has its own language.
    if (k === "<!--keep-->") keep = true;
    if (k === "<!--/keep-->") keep = false;
    if (keep) continue;
    if (i % 2) {
      if (/^<(!--|script|style|\/)/.test(k)) continue;
      if (/\sdata-hd[\s>]/.test(k)) inHd = true;
      if (/data-hd-pause/.test(k)) inHd = false;
      tokens[i] = k
        .replace(/\s(alt|aria-label|placeholder|title|data-text|data-tip|data-vb-q|data-aix-say-text)="([^"]*)"/g, (m, a, v) => {
          // Company names under their logos stay as they are written.
          if (a === "alt" && /\/clients\//.test(k)) return m;
          const ar = v && t(v);
          return ar == null || ar === "" ? m : ` ${a}="${attr(ar)}"`;
        })
        // The message that is ready to send on WhatsApp.
        .replace(/(wa\.me\/\d+\?text=)([^"]+)/, (m, a, v) => a + encodeURIComponent(t(decodeURIComponent(v)) || decodeURIComponent(v)))
        .replace("text-align:left", "text-align:right")
        .replace(/(\shref=")(\/[^"#]*)/, (m, a, h) => a + (links[strip(h)] || h));
      continue;
    }
    const ar = t(k);
    if (ar == null) continue;
    const lead = /^[.،]/.test(ar) ? "" : k.match(/^\s*/)[0];
    // The live numbers look rows up by their English label (home.js).
    if (inHd && i && /^<(span|td)\b/.test(tokens[i - 1])) tokens[i - 1] = tokens[i - 1].replace(/>$/, ` data-k="${attr(decode(k).trim())}">`);
    tokens[i] = lead + encode(ar) + k.match(/\s*$/)[0];
  }
  html = head + tokens.join("");
  if (/^\/ar\/industries\/.+\//.test(page.path)) {
    html = html.replace(/(<span class="dash-av"[^>]*>)[^<]*(<\/span>\s*<div><b>)([^<]*)/g, (m, a, b, n) => a + encode(initials(decode(n))) + b + n)
      .replace(/(<div class="dash-brand"><span>)[^<]*(<\/span><b>)([^<]*)/, (m, a, b, n) => a + encode(decode(n).replace(/^ال(?=..)/, "")[0]) + b + n);
  }
  return { html, missing: [...missing] };
}

// The language button and the links that tell Google both versions exist.
// A page without an Arabic version leads to the Arabic homepage.
const strip = (p) => (p.length > 1 ? p.replace(/\/$/, "") : p);
const arabicOf = (p) => (PAGES[strip(p)] || PAGES["/"]).path;
function alternates(p, domain) {
  const ar = PAGES[strip(p)];
  if (!ar) return "";
  const en = domain + p;
  return `<link rel="alternate" hreflang="en" href="${en}">\n<link rel="alternate" hreflang="ar" href="${domain}${ar.path}">\n<link rel="alternate" hreflang="x-default" href="${en}">`;
}

function runtimeJs() {
  return `/* Arabic texts used by the scripts. Made from data/ar/runtime.txt. */\n(function () { var d = ${JSON.stringify(Object.fromEntries(load("runtime")))}; window.CSPL = function (s) { return d[s] || s; }; })();\n`;
}

module.exports = { PAGES, toArabic, arabicOf, alternates, runtimeJs };
