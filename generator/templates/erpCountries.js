// /solutions/erp-solutions-lebanon: "ERP in your country". Links only, on
// purpose: the rules of each country live on that country's own page.
const FLAGS = require("../data/flags");
const G = [
  ["Lebanon and the Middle East", [["lb", "Lebanon", "/lebanon"], ["iq", "Iraq", "/solutions/erp-software-iraq"], ["jo", "Jordan", "/markets/jordan"], ["sy", "Syria", "/markets/syria"]]],
  ["The Gulf", [["sa", "Saudi Arabia", "/solutions/erp-software-saudi-arabia"], ["ae", "UAE", "/solutions/erp-software-uae"], ["qa", "Qatar", "/solutions/erp-software-qatar"], ["kw", "Kuwait", "/solutions/erp-software-kuwait"], ["bh", "Bahrain", "/solutions/erp-software-bahrain"], ["om", "Oman", "/markets/oman"]]],
  ["North Africa", [["eg", "Egypt", "/markets/egypt"], ["ma", "Morocco", "/markets/morocco"], ["tn", "Tunisia", "/markets/tunisia"], ["dz", "Algeria", "/markets/algeria"], ["ly", "Libya", "/markets/libya"]]],
  // English-speaking countries (asked by the owner, 29 Dec 2026). A country
  // without a page has no link: add the address here once its page exists.
  ["English-speaking Africa", [["ng", "Nigeria", "/markets/nigeria"], ["ke", "Kenya", "/markets/kenya"], ["gh", "Ghana", "/markets/ghana"], ["ug", "Uganda", null], ["tz", "Tanzania", null], ["rw", "Rwanda", null], ["zm", "Zambia", null], ["bw", "Botswana", null], ["na", "Namibia", null], ["za", "South Africa", "/markets/south-africa"]]],
  ["Other English-speaking countries", [["gb", "United Kingdom", "/markets/uk"], ["us", "United States", "/markets/usa"], ["au", "Australia", "/markets/australia"], ["sg", "Singapore", "/markets/singapore"], ["in", "India", "/markets/india"]]],
];
const flag = (f) => FLAGS[f] || `<img class="fo-flag" src="/images/flags/${f}.svg" alt="" width="24" height="16" loading="lazy">`;
module.exports = () => `
    <div class="container">
      <div class="section-head">
        <span class="kicker">Where we work</span>
        <h2>ERP in your country</h2>
        <p>The system is the same. The currency, tax rules and local setup change. Choose your country to see them.</p>
      </div>
      <div class="erp-cc">
        ${G.map(([t, list]) => `<div><h3>${t}</h3><div class="mk-flags">${list.map(([f, n, h]) => (h ? `<a href="${h}">${flag(f)}${n}</a>` : `<span>${flag(f)}${n}</span>`)).join("")}</div></div>`).join("\n        ")}
      </div>
    </div>`;
