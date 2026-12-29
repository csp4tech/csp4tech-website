// "ERP by industry": one tab per industry. Tabs are radio buttons and CSS, so
// they work without a script and every text is in the page for Google.
const LIST = require("../data/erpIndustries");
const { dashboard, esc } = require("./industryPages");
module.exports = (products) => `
    <div class="container">
      <div class="section-head">
        <span class="kicker">ERP by industry</span>
        <h2>Your industry, its dashboard and its platform</h2>
        <p>Choose your industry to see a sample dashboard, the platform we would normally use and the apps inside it.</p>
      </div>
      <div class="ei">
        ${LIST.map((i, n) => `<input type="radio" name="erp-industry" id="ei-${i.id}"${n ? "" : " checked"}>`).join("")}
        <div class="ei-tabs">${LIST.map((i) => `<label for="ei-${i.id}">${i.name}</label>`).join("")}</div>
        <div class="ei-panels">
          ${LIST.map((i) => {
            const apps = i.odoo
              ? i.odoo.map(([n, l, h]) => [n, `/images/platform-logos/${l}`, h])
              : i.apps.map((s) => products.find((p) => p.slug === s)).map((p) => [p.name, `/images/logos/${p.logo}`, `/zoho-products/${p.slug}`]);
            return `<div class="ei-panel">
            <div class="ei-info">
              <a class="ei-plat" href="${i.platform.href}"><img src="${i.platform.logo}" alt="" width="34" height="34"><span><small>Platform</small><b>${i.platform.name}</b></span></a>
              <div><h3>${i.name}</h3><p>${i.why}</p></div>
              <div class="ei-apps">${apps.map(([n, l, h]) => `<a href="${h}"><img src="${l}" alt="" width="20" height="20" loading="lazy">${n}</a>`).join("")}</div>
            </div>
            ${dashboard(i.dash, { caption: false }).replace(/<div class="dash-brand"><span>[^<]*<\/span>/, `<div class="dash-brand"><span class="dash-logo"><img src="${i.platform.logo}" alt="" width="20" height="20"></span>`)}
            <p class="ei-more"><span>Sample dashboard. ${esc(i.dash.company)} and its figures are invented.</span><a href="${i.href}">More about this industry &rarr;</a></p>
          </div>`;
          }).join("\n          ")}
        </div>
      </div>
    </div>`;
