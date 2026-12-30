// Extra sections on /solutions/crm-software-lebanon (30 Dec 2026).
// WhatsApp facts checked on 30 Dec 2026 on help.zoho.com, odoo.com/documentation
// and knowledge.hubspot.com. The rest repeats our own comparison article.
const caseTpl = require("./caseStudy");
const COLS = ["CRM", "Best for", "Arabic", "WhatsApp", "Good to know"];
const ROWS = [
  ["Zoho CRM", "Small and mid-sized companies that want sales, accounting and support connected", "Yes", "In the trial and every paid edition", "Quotes and invoices continue in Zoho Books"],
  ["Odoo CRM", "Companies that need stock or manufacturing first, with a simple CRM", "Yes", "Enterprise edition only", "Deep changes usually need a developer"],
  ["Microsoft Dynamics 365", "Larger companies that already work on Microsoft", "Yes", "Ask the supplier to show it", "Setup usually needs a specialised partner"],
  ["HubSpot", "Marketing teams that work in English", "Not listed for the interface", "Professional plan and above", "Strong for leads from the website"],
  ["Salesforce", "Large companies with complex sales teams", "Yes", "Ask the supplier to show it", "Very powerful, and needs someone to manage it"],
];
const CHECKS = [
  ["WhatsApp on the customer record", "Ask to see a real chat saved on a contact, with two people using the same number."],
  ["Dollars and pounds", "Ask for one quotation in USD, paid partly in LBP, with 11% VAT."],
  ["Arabic on the screen and on paper", "Check the screens, the quotation and the messages, not only the menu."],
  ["Who helps you after the start", "Ask who answers, in which language, and if they can visit your office."],
  ["Your data stays yours", "Ask how you export your contacts, deals and files if you leave."],
];
function blocks() {
  const pick = ["areeba", "class-a-properties", "ajialouna"].map((s) => caseTpl.studies.find((x) => x.slug === s));
  return [`
    <div class="container" id="compare">
      <div class="section-head"><span class="kicker">Compare</span><h2>CRM systems used in Lebanon, side by side</h2><p>We are a Zoho Authorized Partner and we also set up Odoo and Microsoft Business Central, so we are not neutral. If another system fits you better, we say so.</p></div>
      <div class="crmx"><table><thead><tr>${COLS.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${ROWS.map((r) => `<tr>${r.map((c, i) => i ? `<td><span class="crmx-l">${COLS[i]}</span><span>${c}</span></td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>
      <p class="crmx-n">Checked in December 2026. Plans change, so confirm before you buy. <a href="/blog/best-crm-software-lebanon-middle-east">Read the full CRM comparison</a></p>
    </div>`, `
    <div class="container">
      <div class="section-head"><span class="kicker">Before you buy</span><h2>Five things to check before you buy a CRM in Lebanon</h2><p>Ask every supplier the same questions, including us.</p></div>
      <ol class="crmx-c">${CHECKS.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol>
    </div>`, `
    <div class="container">
      <div class="section-head"><span class="kicker">Our work</span><h2>CRM projects we delivered in Lebanon</h2></div>
      <div class="cs-grid">${pick.map(caseTpl.card).join("")}</div>
    </div>`];
}
module.exports = { blocks };
