// /solutions/erp-solutions-lebanon: "ERP in your country". Links only, on
// purpose: the rules of each country live on that country's own page.
const FLAGS = require("../data/flags");
const G = [
  ["Lebanon and the Middle East", [["lb", "Lebanon", "/lebanon"], ["iq", "Iraq", "/solutions/erp-software-iraq"], ["jo", "Jordan", "/markets/jordan"], ["sy", "Syria", "/markets/syria"]]],
  ["The Gulf", [["sa", "Saudi Arabia", "/solutions/erp-software-saudi-arabia"], ["ae", "UAE", "/solutions/erp-software-uae"], ["qa", "Qatar", "/solutions/erp-software-qatar"], ["kw", "Kuwait", "/solutions/erp-software-kuwait"], ["bh", "Bahrain", "/solutions/erp-software-bahrain"], ["om", "Oman", "/markets/oman"]]],
  ["Africa", [["eg", "Egypt", "/markets/egypt"], ["ma", "Morocco", "/markets/morocco"], ["tn", "Tunisia", "/markets/tunisia"], ["dz", "Algeria", "/markets/algeria"], ["ly", "Libya", "/markets/libya"], ["ng", "Nigeria", null], ["za", "South Africa", "/markets/south-africa"]]],
];
module.exports = () => `
    <div class="container">
      <div class="section-head">
        <span class="kicker">Where we work</span>
        <h2>ERP in your country</h2>
        <p>The system is the same. The currency, tax rules and local setup change. Choose your country to see them.</p>
      </div>
      <div class="erp-cc">
        ${G.map(([t, list]) => `<div><h3>${t}</h3><div class="mk-flags">${list.map(([f, n, h]) => (h ? `<a href="${h}">${FLAGS[f]}${n}</a>` : `<span>${FLAGS[f]}${n}</span>`)).join("")}</div></div>`).join("\n        ")}
      </div>
    </div>`;
