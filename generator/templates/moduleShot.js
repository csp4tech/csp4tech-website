// "A look inside" section for module pages (Dec 2026): a realistic sample
// screen for the module, drawn with the industry-page dashboard design.
// Injected by build.js right after the page header, keyed by page path.
const DASH = require("../data/moduleDashboards");
const { dashboard, esc } = require("./industryPages");

module.exports = function moduleShot(path) {
  const d = DASH[path.replace(/\/$/, "")];
  if (!d) return "";
  const html = dashboard(d, { caption: false }).replace(
    /<div class="dash-brand"><span>[^<]*<\/span>/,
    `<div class="dash-brand"><span class="dash-logo"><img src="${d.logo}" alt="" width="20" height="20"></span>`
  );
  return `
  <section class="mod-shot">
    <div class="container">
      <div class="section-head">
        <span class="kicker">A look inside ${esc(d.name)}</span>
        <h2>What it looks like once it is set up</h2>
      </div>
      ${html.replace(
        "</figure>",
        `<figcaption>Sample screen. ${esc(d.company)} and every figure shown are invented for illustration; your screen runs on your own live data.</figcaption></figure>`
      )}
    </div>
  </section>`;
};
module.exports.paths = Object.keys(DASH);

// Extra depth for thin module pages (data/moduleContent.js): how it works
// day to day, what changes, and regional notes. FAQs are merged at data level.
const MC = require("../data/moduleContent");
const CHECK = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
module.exports.regional = function regional(key, name) {
  const c = MC[key];
  if (!c || !c.regional) return "";
  return `
      <div class="section-head">
        <span class="kicker">Where we work</span>
        <h2>${esc(name)} in Lebanon and the region</h2>
      </div>
      <div class="grid grid-3 grid-3-fixed mod-region">
        ${c.regional.map((r) => `<div class="card"><h3>${r.t}</h3><p>${r.d}</p></div>`).join("")}
      </div>`;
};
module.exports.extra = function extra(key, name) {
  const c = MC[key];
  if (!c || !c.flow) return "";
  return `
  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Day to day</span>
        <h2>${esc(c.flowHeading)}</h2>
      </div>
      <ol class="ind-steps ind-steps-4">
        ${c.flow.map((s, n) => `<li><span>${n + 1}</span><h3>${s.t}</h3><p>${s.d}</p></li>`).join("")}
      </ol>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">What changes</span>
        <h2>What your team gets from ${esc(name)}</h2>
      </div>
      <div class="grid grid-2 mod-gains">
        ${c.gains.map((g) => `<div class="card mod-gain"><span class="check">${CHECK}</span><div><h3>${g.t}</h3><p>${g.d}</p></div></div>`).join("")}
      </div>
      <div style="margin-top:56px;">${module.exports.regional(key, name)}</div>
    </div>
  </section>`;
};
