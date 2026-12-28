// One-off generator for the blog cover images (1200x630 JPEG): one per post,
// in CSP4TECH colours, with the post's title and the official logos of the
// Zoho apps (or platforms) it is about. NOT part of the normal build: it needs
// Playwright. Run it after adding or retitling posts:
//
//   node generator/tools/blog-covers.js
//
// Output: generator/assets/og/blog/<slug>.jpg, copied by build.js to
// /images/og/blog/. build.js uses a cover only if its file exists.
// Name posts to make only those: node generator/tools/blog-covers.js <slug> <slug>
// Arabic covers (<slug>-ar.jpg) are made for the posts listed in AR below; the
// Arabic pages use them when the file exists.
// After running it, make the small card versions (<slug>-sm.jpg, 640x336)
// with Pillow: resize each cover to 640x336 at quality 80.
const fs = require("fs");
const path = require("path");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
const posts = require("../data/blog");
const { coverFor } = require("../data/blogCovers");

const A = path.join(__dirname, "..", "assets");
const OUT = path.join(A, "og", "blog");
const LOGO = "data:image/png;base64," + fs.readFileSync(path.join(A, "logo-mark.png")).toString("base64");
const uri = (rel) => {
  const f = path.join(A, rel);
  const ext = path.extname(f).slice(1);
  const mime = ext === "svg" ? "image/svg+xml" : "image/png";
  return `data:${mime};base64,${fs.readFileSync(f).toString("base64")}`;
};
const PLEX = fs.readFileSync(path.join(A, "fonts/plex-arabic-700.woff2")).toString("base64");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

const AR = {
  "how-to-choose-a-zoho-partner": ["اختيار شريك Zoho", "ماذا يفعل شريك Zoho، وكيف تختاره؟"],
  "how-to-choose-a-crm": ["اختيار نظام CRM", "كيف تختار نظام إدارة العملاء (CRM) المناسب لشركتك"],
};

function html(post, ar) {
  const c = ar ? { ...coverFor(post), tag: ar[0] } : coverFor(post);
  const title = ar ? ar[1] : post.title.replace(/<[^>]+>/g, "");
  const size = title.length > 95 ? 40 : title.length > 70 ? 46 : 52;
  const tiles = c.logos.slice(0, 3).map((l, i) => `<div class="t t${i}"><img src="${uri(l)}" alt=""></div>`).join("");
  return `<!doctype html><html${ar ? ' lang="ar" dir="rtl"' : ""}><head><meta charset="utf-8"><style>
  @font-face{font-family:I;src:local("Inter"),local("Inter Regular");}
  html,body{margin:0;width:1200px;height:630px;overflow:hidden}
  .c{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,"DejaVu Sans",sans-serif;
     background:radial-gradient(circle at 12% 18%,#0B8C82 0,#005C56 42%,#00403C 100%);}
  .c:before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.07) 1.5px,transparent 1.5px);background-size:26px 26px;}
  .glow{position:absolute;right:-140px;bottom:-160px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(242,102,30,.38),rgba(242,102,30,0) 65%);}
  .txt{position:absolute;left:60px;top:52px;width:640px;color:#fff;}
  .brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:22px;letter-spacing:.3px}
  .brand img{height:34px;background:#fff;border-radius:8px;padding:4px}
  .tag{display:inline-block;margin-top:40px;background:#F2661E;color:#fff;font-weight:700;font-size:17px;border-radius:99px;padding:7px 16px}
  h1{margin:20px 0 0;font-size:${size}px;line-height:1.1;font-weight:800;letter-spacing:-1px}
  .foot{position:absolute;left:60px;bottom:42px;color:#9FD9D2;font-size:17px;font-weight:600}
  .tiles{position:absolute;right:70px;top:50%;transform:translateY(-50%);width:380px;height:420px}
  .t{position:absolute;background:#fff;border-radius:34px;box-shadow:0 30px 60px rgba(0,0,0,.32);display:flex;align-items:center;justify-content:center}
  .t img{width:62%;height:62%;object-fit:contain}
  .t0{width:230px;height:230px;left:${c.logos.length === 1 ? 75 : 0}px;top:${c.logos.length === 1 ? 95 : 20}px}
  .t1{width:170px;height:170px;left:210px;top:190px;transform:rotate(6deg)}
  .t2{width:130px;height:130px;left:40px;top:275px;transform:rotate(-7deg)}
  ${ar ? `@font-face{font-family:Plex;src:url(data:font/woff2;base64,${PLEX});unicode-range:U+0600-06FF,U+FB50-FDFF,U+FE70-FEFF}.c{font-family:Plex,Inter,sans-serif}.txt{left:auto;right:60px}.brand{direction:ltr;justify-content:flex-end}h1{letter-spacing:0;line-height:1.35}.foot{left:auto;right:60px}.tiles{right:auto;left:70px}.glow{right:auto;left:-140px}` : ""}
  </style></head><body><div class="c"><div class="glow"></div>
    <div class="txt">
      <div class="brand"><img src="${LOGO}" alt="">CSP4TECH</div>
      <span class="tag">${esc(c.tag)}</span>
      <h1>${esc(title)}</h1>
    </div>
    <div class="foot">${ar ? "csp4tech.com &middot; شريك معتمد من Zoho" : "csp4tech.com &middot; Zoho Authorized Partner"}</div>
    <div class="tiles">${tiles}</div>
  </div></body></html>`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const only = process.argv.slice(2);
  for (const p of posts.filter((x) => !only.length || only.includes(x.slug))) {
    await page.setContent(html(p), { waitUntil: "load" });
    await page.screenshot({ path: path.join(OUT, `${p.slug}.jpg`), type: "jpeg", quality: 82 });
    if (AR[p.slug]) {
      await page.setContent(html(p, AR[p.slug]), { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(OUT, `${p.slug}-ar.jpg`), type: "jpeg", quality: 82 });
    }
  }
  await browser.close();
  console.log(`Wrote ${posts.length} blog covers to ${OUT}`);
})();
