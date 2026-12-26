// "Sectors we serve" on the homepage: people in circles around a half circle.
// A circle shows assets/home/sectors/<sector id>.webp (a cut-out person on a
// transparent background, 640x800) when that file exists, else the icon.
const fs = require("fs"), path = require("path");
const sectors = require("../data/sectors");
const W = 1100, BASE = 640, SIZE = 172;
// sector id -> [short label, angle on the half circle, ring radius, colour]
const SPOT = {
  retail: ["Retail", 172, 474, "#0F8A7E"],
  trading: ["Trading and logistics", 139, 484, "#2B57C4"],
  travel: ["Travel agency", 141, 266, "#7C3AED"],
  "construction-real-estate": ["Construction and real estate", 106, 484, "#D97706"],
  "food-hospitality": ["Hospitality", 90, 262, "#C2410C"],
  healthcare: ["Healthcare", 74, 484, "#0E7490"],
  "professional-services": ["Professional services", 39, 266, "#BE185D"],
  fintech: ["Fintech", 41, 484, "#0369A1"],
  manufacturing: ["Manufacturing", 8, 474, "#64748B"],
};
// Shown in the arch only. Their pages belong to other sectors in the menu.
const EXTRA = [
  { id: "fintech", name: "Fintech", icon: "retail", href: "/industries/finance", text: "Payment companies, money transfer and lenders: onboarding, merchants, compliance and support." },
  { id: "travel", name: "Travel agency", icon: "retail", href: "/industries/travel/travel-agencies", text: "Travel agencies and tour operators: enquiries, quotes, bookings and payments." },
];
const pct = (n, of) => `${((n / of) * 100).toFixed(2)}%`;
const H = BASE + 2;

module.exports = (icon) => {
  const rings = [520, 440, 360, 280, 200].map((r, i) => `<circle cx="550" cy="${BASE}" r="${r}" fill="url(#sa-g)" opacity="${0.5 + i * 0.1}"/>`).join("");
  const dots = [[520, 24, 0], [440, 34, 1], [360, 28, 0], [280, 40, 1]].map(([r, d, rev]) => `<g class="sa-orbit${rev ? " sa-rev" : ""}" style="--d:${d}s"><circle cx="550" cy="${BASE - r}" r="6"/><circle cx="${550 - r}" cy="${BASE}" r="5"/><circle cx="550" cy="${BASE + r}" r="6"/><circle cx="${550 + r}" cy="${BASE}" r="5"/></g>`).join("");
  return `
  <section class="sa" data-sectors data-squares="dark">
    <div class="container">
      <div class="section-head"><h2>Sectors we serve</h2><p>Choose your sector and see what we build for it.</p></div>
      <div class="sa-stage">
        <svg class="sa-bg" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="sa-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3B55"/><stop offset=".5" stop-color="#101A2B"/></linearGradient></defs>${rings}<circle class="sa-wave" cx="550" cy="${BASE}" r="130"/><circle class="sa-wave sa-wave-2" cx="550" cy="${BASE}" r="130"/>${dots}<path d="M0 ${BASE}H${W}" stroke="#5B6B82" stroke-width="1.5"/></svg>
        <div class="sa-hub" aria-hidden="true"><b>CSP4TECH</b></div>
        <ul>${Object.entries(SPOT).map(([id, [label, deg, r, col]], n) => {
          const s = [...sectors, ...EXTRA].find((x) => x.id === id), a = (deg * Math.PI) / 180;
          const x = 550 + Math.cos(a) * r, y = BASE - Math.sin(a) * r;
          const has = fs.existsSync(path.join(__dirname, "../assets/home/sectors", `${id}.webp`));
          return `
          <li style="--x:${pct(x, W)};--y:${pct(y, H)};--dx:${Math.round(550 - x)}px;--dy:${Math.round(BASE - y)}px;--n:${n};--c:${col}">
            <a href="${s.href}" aria-label="${s.name}" data-text="${s.text}"><span class="sa-disc"></span>${has ? `<span class="sa-person"><img src="/images/home/sectors/${id}.webp" alt="" width="640" height="800" loading="lazy" decoding="async"></span>` : `<span class="sa-icon">${icon(s.icon)}</span>`}<strong>${label}</strong></a>
          </li>`;
        }).join("")}</ul>
      </div>
      <p class="sa-text" aria-live="polite"><span>Every sector page shows sample dashboards for each type of business.</span></p>
      <p class="center-link"><a href="/industries/" class="btn">See all industries</a></p>
    </div>
  </section>`;
};
