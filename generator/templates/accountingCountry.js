// Blocks for the accounting pages: country switcher, rules table and a sample
// invoice. Content in data/accountingCountries.js.
const DATA = require("../data/accountingCountries");
const FLAGS = require("../data/flags");
const SLUGS = DATA.ORDER;
const QR = (() => {
  // Decoration only: looks like a QR code but holds no data.
  let r = "";
  const eye = (x, y) => (r += `<path d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z" fill-rule="evenodd"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`);
  eye(0, 0); eye(14, 0); eye(0, 14);
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) if (!((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) && (x * 7 + y * 11 + x * y) % 5 < 2) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  return `<svg class="inv-qr" viewBox="0 0 21 21" width="84" height="84" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
})();

function switcher(current) {
  return `
      <nav class="acc-switch" aria-label="Accounting by country">
        <a href="/solutions/accounting-mena">MENA region</a>
        ${SLUGS.map((s) => `<a href="/solutions/${s}"${s === current ? ' aria-current="page"' : ""}>${FLAGS[DATA[s].flag]}<span>${DATA[s].name}</span></a>`).join("")}
      </nav>`;
}

function invoice(v) {
  return `<figure class="inv">
        <div class="inv-top"><div><b>${v.seller}</b><span>${v.idLabel} ${v.id}</span></div><div class="inv-t"><b>${v.plain ? "Invoice" : "Tax Invoice"}</b>${v.english ? "" : `<b lang="ar" dir="rtl">${v.plain ? "فاتورة" : "فاتورة ضريبية"}</b>`}</div></div>
        <div class="inv-meta"><span>${v.no}</span><span>Customer: ${v.buyer}</span><em>${v.badge}</em></div>
        <table>${v.lines.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>
        <div class="inv-sum">${v.qr ? QR : ""}<table>${v.totals.map(([a, ar, b]) => `<tr><td>${a} <span lang="ar" dir="rtl">${ar}</span></td><td>${b}</td></tr>`).join("")}</table></div>
        <dl>${v.extra.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
        <figcaption>Sample invoice. The companies, numbers and amounts are invented.</figcaption>
      </figure>`;
}

function blocks(slug) {
  const c = DATA[slug];
  if (!c) return [];
  const v = c.invoice;
  return [`
    <div class="container">
      <div class="section-head"><h2>${c.heading}</h2><p>The points we set up in Zoho Books before the first invoice.</p></div>
      <div class="acc-rules-wrap"><table class="acc-rules">
        <thead><tr><th>Topic</th><th>The rule</th><th>What it means for your books</th></tr></thead>
        <tbody>${c.rules.map(([a, b, d]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${d}</td></tr>`).join("")}</tbody>
      </table></div>
      <p class="acc-checked">Checked on ${DATA.CHECKED}. Rules can change, so confirm your own case with your accountant or on the website of the <a href="${c.source[1]}" target="_blank" rel="noopener">${c.source[0]}</a>.</p>
    </div>`, `
    <div class="container acc-inv">
      <div>
        <h2>${c.invoiceTitle}</h2>
        <ol>${c.points.map((p) => `<li>${p}</li>`).join("")}</ol>
      </div>
      ${invoice(v)}
    </div>`];
}
module.exports = { switcher, blocks, invoice, SLUGS };
