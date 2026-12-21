// One-off generator for the social share images (1200x630 JPEG) used by the
// /industries pages. NOT part of the normal build: it needs Playwright, which
// the site itself does not. Run it only when dashboards or names change:
//
//   node generator/tools/og-images.js
//
// Output goes to generator/assets/og/, which build.js copies to /images/og/.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const industries = require("../data/industryHub");
const { dashboard } = require("../templates/industryPages");

const CSS = fs.readFileSync(path.join(__dirname, "..", "assets", "style.css"), "utf8");
const LOGO = "data:image/png;base64," + fs.readFileSync(path.join(__dirname, "..", "assets", "logo-mark.png")).toString("base64");
const OUT = path.join(__dirname, "..", "assets", "og");

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function frame(d, kicker, heading, sub) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}
  html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:#004E49;}
  .og{position:relative;width:1200px;height:630px;overflow:hidden;background:radial-gradient(circle at 15% 20%,#0B8C82 0,#005C56 45%,#00403C 100%);font-family:Inter,sans-serif;}
  .og-text{position:absolute;left:56px;top:54px;width:420px;color:#fff;}
  .og-brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:22px;letter-spacing:.3px;}
  .og-brand img{height:34px;background:#fff;border-radius:8px;padding:4px;}
  .og-kicker{display:inline-block;margin-top:46px;background:#F2661E;color:#fff;font-weight:700;font-size:16px;border-radius:99px;padding:6px 14px;}
  .og-h{margin:18px 0 12px;font-size:46px;line-height:1.08;font-weight:800;letter-spacing:-1px;color:#fff;}
  .og-sub{font-size:20px;line-height:1.35;color:#CDEEEA;margin:0;}
  .og-foot{position:absolute;left:56px;bottom:44px;color:#9FD9D2;font-size:17px;font-weight:600;}
  .og-dash{position:absolute;left:520px;top:64px;width:1040px;transform:scale(.66);transform-origin:top left;}
  .og-dash .dash-frame{box-shadow:0 40px 80px rgba(0,0,0,.35);}
  </style></head><body><div class="og">
    <div class="og-text">
      <div class="og-brand"><img src="${LOGO}" alt="">CSP4TECH</div>
      <span class="og-kicker">${esc(kicker)}</span>
      <h1 class="og-h">${esc(heading)}</h1>
      <p class="og-sub">${esc(sub)}</p>
    </div>
    <div class="og-foot">csp4tech.com &middot; Zoho Authorized Partner</div>
    <div class="og-dash">${dashboard(d, { caption: false })}</div>
  </div></body></html>`;
}

(async () => {
  const jobs = [];
  const total = industries.reduce((n, i) => n + i.businesses.length, 0);
  const hubIndustry = industries.find((i) => i.slug === industries.hub.featured.industry);
  const hubBiz = hubIndustry.businesses.find((b) => b.slug === industries.hub.featured.business);
  jobs.push({ file: "index.jpg", html: frame(hubBiz, "Zoho CRM dashboards", "Made for your industry", `${total} business types across ${industries.length} industries`) });
  industries.forEach((ind) => {
    const f = ind.businesses.find((b) => b.slug === ind.featured) || ind.businesses[0];
    jobs.push({ file: `${ind.slug}.jpg`, html: frame(f, "Zoho CRM dashboards", ind.name, `${ind.businesses.length} business types, built inside Zoho CRM`) });
    ind.businesses.forEach((b) => {
      jobs.push({ file: `${ind.slug}/${b.slug}.jpg`, html: frame(b, ind.name, b.term, b.tagline) });
    });
  });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const j of jobs) {
    const out = path.join(OUT, j.file);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await page.setContent(j.html, { waitUntil: "load" });
    await page.screenshot({ path: out, type: "jpeg", quality: 78 });
  }
  await browser.close();
  console.log(`Wrote ${jobs.length} share images to ${OUT}`);
})();
