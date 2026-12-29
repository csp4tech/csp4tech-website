// /lebanon/payroll-guide: Lebanese payroll rules with a salary calculator.
// Figures come from assets/lb-payroll.js, so the tables and the calculator
// cannot disagree. Checked on 28 December 2026 against the sources listed at
// the end of the page. No prices here (owner's rule).
const { R, calc } = require("../assets/lb-payroll");
const RATE = 89500;
// Transport shown first in the calculator: latest month set by the Ministry of
// Energy and Water (November 2026). Update it with the table further down.
const DAYS = 22, PER_DAY = 594558;
const n = (v) => Math.round(v).toLocaleString("en-US");
const usd = (v) => `$${n(v / RATE)}`;
const pct = (v) => `${+(v * 100).toFixed(2)}%`;

const faqs = [
  { q: "How much is NSSF in Lebanon in 2026?", a: "The employer pays 8% for sickness and maternity, 6% for family allowances and 8.5% for end of service, 22.5% in total. The employee pays 3%. The first two have a monthly ceiling, and end of service has none." },
  { q: "What is the NSSF ceiling in Lebanon?", a: "LBP 120,000,000 a month for sickness and maternity, and LBP 28,000,000 a month for family allowances since 1 May 2026. End of service is calculated on the full salary." },
  { q: "What are the salary tax rates in Lebanon?", a: "They rise from 2% to 25% of the yearly taxable salary. Each employee first deducts LBP 450,000,000 a year, with more for a spouse who does not work and for up to five children." },
  { q: "When is the R10 form due?", a: "Every quarter: by 15 January, 15 April, 15 July and 15 October. The yearly salary declarations are due by the end of February." },
  { q: "How much is the transport allowance in Lebanon?", a: "It equals the price of five litres of petrol for each day at work, with a minimum of LBP 500,000 and a maximum of LBP 800,000. For November 2026 that is LBP 594,558 a day." },
  { q: "How long is maternity leave in Lebanon?", a: "14 weeks on full pay under Law 93, published on 17 December 2026. At least 10 of them are after the birth. Fathers have 10 paid days." },
  { q: "Does Zoho Payroll work in Lebanon?", a: "No. We keep employee files, leave and attendance in Zoho People, and build the salary calculation in Zoho Creator with the rates on this page as settings you can change." },
  { q: "Can the system pay salaries in dollars and Lebanese pounds?", a: "Yes. Each salary can be split between the two currencies, and the exchange rate used is saved with each month." },
];

const row = (label, key, r, cls = "") => `<tr${cls ? ` class="${cls}"` : ""}><th scope="row">${label}</th><td data-usd="${key}">${usd(r[key])}</td><td data-lbp="${key}">${n(r[key])}</td></tr>`;

function calculator() {
  const r = calc({ usd: 1000, rate: RATE, days: DAYS, perDay: PER_DAY, legal: PER_DAY });
  const heads = ["Gross salary", "Employee NSSF", "Salary tax", "Net salary", "Transport", "Paid to the employee", "Employer NSSF", "Total cost"];
  const keys = ["gross", "staff", "tax", "net", "transport", "paid", "employer", "cost"];
  return `
    <p class="lbc-paper">CSP4TECH · csp4tech.com · <span data-print-date></span></p>
    <form class="lbc ph-no-capture" id="lb-calc" autocomplete="off" novalidate>
      <div class="lbc-in">
        <h2>Salary calculator</h2>
        <label>Employee name (optional)<input type="text" name="employee" maxlength="60"></label>
        <label>Gross monthly salary in dollars<input type="number" name="usd" value="1000" min="0" step="50" inputmode="decimal"></label>
        <label>Pounds for one dollar<input type="number" name="rate" value="${RATE}" min="1" step="100" inputmode="decimal"></label>
        <label>Children (up to five)<select name="children">${[0, 1, 2, 3, 4, 5].map((c) => `<option>${c}</option>`).join("")}</select></label>
        <label>Days at work this month<input type="number" name="days" value="${DAYS}" min="0" max="31" step="1" inputmode="numeric"></label>
        <label>Transport for each day, in pounds<input type="number" name="perday" value="${PER_DAY}" min="0" step="1" inputmode="numeric"></label>
        <label>Legal transport for each day this month<input type="number" name="legal" value="${PER_DAY}" min="0" step="1" inputmode="numeric"></label>
        <label class="lbc-check"><input type="checkbox" name="spouse"> Spouse who does not work</label>
        <label class="lbc-check"><input type="checkbox" name="before"> Deduct the employee NSSF share before tax</label>
        <p>The Ministry of Finance guide calculates tax on the full salary. Tick the last box only if your accountant deducts NSSF first.</p>
      </div>
      <div class="lbc-out" aria-live="polite">
        <table>
          <thead><tr><th>Each month</th><th>USD</th><th>LBP</th></tr></thead>
          <tbody>
            ${row("Gross salary", "gross", r)}
            ${row("Employee NSSF, 3%", "staff", r)}
            ${row("Salary tax", "tax", r)}
            ${row("Net salary", "net", r, "lbc-total")}
            ${row("Transport", "transport", r)}
            ${row("Paid to the employee", "paid", r, "lbc-total")}
            ${row("Employer: sickness and maternity, 8%", "sick", r)}
            ${row("Employer: family allowances, 6%", "family", r)}
            ${row("Employer: end of service, 8.5%", "end", r)}
            ${row("Total cost for the company", "cost", r, "lbc-total")}
          </tbody>
        </table>
        <p>An estimate for a full-time employee registered with the NSSF. Transport has no salary tax and no NSSF contributions for sickness and family up to the legal amount. We also don't count the 8.5% end-of-service contribution on it. Confirm this point with the NSSF. Anything above the legal amount is counted as salary. School and family allowances are not included.</p>
        <div class="lbc-actions"><button type="submit" class="btn btn-primary" data-add>Add to the list</button><button type="button" class="btn btn-ghost" data-print>Print this result</button></div>
        <p id="lb-full" role="status" hidden>The list is full: 20 employees is the limit.</p>
      </div>
      <span id="lb-remove" hidden>Remove</span><span id="lb-unnamed" hidden>Employee</span>
    </form>
    <div class="lbc-list ph-no-capture" id="lb-list" hidden>
      <div class="lbc-list-head"><h2>Your employees</h2><button type="button" class="btn btn-ghost" data-print>Print the list</button></div>
      <div class="lbc-scroll" tabindex="0">
        <table>
          <thead><tr><th>Employee</th>${heads.map((h) => `<th>${h}</th>`).join("")}<td></td></tr></thead>
          <tbody></tbody>
          <tfoot>
            <tr><th scope="row">Total in USD</th>${keys.map((k) => `<td data-sum-usd="${k}"></td>`).join("")}<td></td></tr>
            <tr><th scope="row">Total in LBP</th>${keys.map((k) => `<td data-sum-lbp="${k}"></td>`).join("")}<td></td></tr>
          </tfoot>
        </table>
      </div>
      <p>The list stays on your screen. We do not receive or save the names or salaries, and closing the page clears it.</p>
    </div>`;
}

const table = (head, rows) => `<div class="acc-rules-wrap"><table class="acc-rules pg-table"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(([a, ...rest]) => `<tr><th scope="row">${a}</th>${rest.map((c, i) => `<td>${rest.length > 1 ? `<span class="pg-l">${head[i + 1]}</span>` : ""}${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

module.exports = function payrollGuide() {
  const bands = R.bands.map(([to, rate], i) => {
    const from = i ? R.bands[i - 1][0] : 0;
    return [i === 0 ? `Up to ${n(to)}` : to === Infinity ? `Above ${n(from)}` : `${n(from)} to ${n(to)}`, pct(rate)];
  });
  const examples = [500, 1000, 2000, 3500].map((s) => {
    const r = calc({ usd: s, rate: RATE });
    return [`$${n(s)}`, usd(r.staff), usd(r.tax), usd(r.net), usd(r.employer), usd(r.cost)];
  });
  const transport = (tin) => `LBP ${n(Math.min(800000, Math.max(500000, tin / 20 * 5)))}`;
  const blocks = [`
    <div class="container">
      <div class="section-head"><h2>What changed for January 2027</h2><p>Three new texts affect the payroll of every company in Lebanon.</p></div>
      <div class="grid grid-3 pg-cards">
        <div class="card"><h3>Family allowances go up</h3><p>From 1 January 2027 the NSSF allowance is LBP 3,000,000 a month for a spouse and LBP 1,600,000 for each child, up to five children (Decree 4506).</p></div>
        <div class="card"><h3>Longer family leave</h3><p>Law 93, published on 17 December 2026, gives mothers 14 weeks on full pay instead of 10, and fathers 10 paid days. A nursing mother also has one paid hour a day for a year.</p></div>
        <div class="card"><h3>Transport follows the petrol price</h3><p>Since 22 October 2026 the daily transport allowance equals the price of five litres of petrol, so the amount changes every month (Decree 4021).</p></div>
      </div>
      <p class="acc-checked">The NSSF rates, their ceilings and the salary tax ranges below stay the same.</p>
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>NSSF rates and ceilings</h2><p>What the employer and the employee pay to the National Social Security Fund each month.</p></div>
      ${table(["Branch", "Employer", "Employee", "Monthly ceiling"], [
        ["Sickness and maternity", pct(R.sickness), pct(R.employee), `LBP ${n(R.sicknessCap)}`],
        ["Family allowances", pct(R.family), "None", `LBP ${n(R.familyCap)}`],
        ["End of service", pct(R.endOfService), "None", "No ceiling"],
        ["Total", pct(R.sickness + R.family + R.endOfService), pct(R.employee), "Ceilings apply to each branch"],
      ])}
      <p class="acc-checked">The family allowances ceiling rose from LBP 18,000,000 to LBP 28,000,000 on 1 May 2026, under Decree 2923. Some published guides still show older figures, and a few print 5% for end of service. Confirm the current rate with the NSSF before you change your payroll.</p>
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>Salary tax rates</h2><p>The tax is progressive: each rate applies only to the part of the salary inside its range. Tax is calculated on the salary before the employee NSSF is taken off.</p></div>
      <div class="pg-two">
        ${table(["Yearly taxable salary in LBP", "Rate"], bands)}
        ${table(["Yearly deduction", "LBP"], [["Employee", n(R.self)], ["Spouse who does not work", n(R.spouse)], ["Each child, up to five", n(R.child)]])}
      </div>
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>What a salary costs and what the employee receives</h2><p>For a single employee without children, at LBP ${n(RATE)} for one dollar.</p></div>
      ${table(["Gross a month", "Employee NSSF", "Salary tax", "Net salary", "Employer NSSF", "Total cost"], examples)}
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>Allowances paid on top of the salary</h2></div>
      <div class="pg-two">
        ${table(["NSSF family allowance a month", "Until 31 December 2026", "From 1 January 2027"], [
          ["Spouse", "LBP 2,100,000", "LBP 3,000,000"],
          ["Each child, up to five", "LBP 1,155,000", "LBP 1,600,000"],
          ["Highest total", "LBP 7,875,000", "LBP 11,000,000"],
        ])}
        ${table(["Transport for each day at work", "Amount"], [
          ["22 to 31 October 2026", transport(2757677)],
          ["November 2026", transport(2378233)],
          ["December 2026", "Set after the month ends"],
          ["Lowest and highest amount", "LBP 500,000 to LBP 800,000"],
        ])}
      </div>
      <p class="acc-checked">To calculate transport, take the average price of a 20-litre tin of 95-octane petrol published by the Ministry of Energy and Water for the month, and divide it by four. The two monthly amounts above are our calculation from the ministry's averages.</p>
      ${table(["School grant for 2025-2026", "Each student", "Highest total for an employee"], [
        ["Public school or Lebanese University", "LBP 12,000,000", "LBP 36,000,000"],
        ["Private school or university", "LBP 36,000,000", "LBP 108,000,000"],
      ])}
      <p class="acc-checked">Decree 3402 of July 2026 covers one school year only. Check for a new decree before you pay the grant for 2026-2027.</p>
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>Payroll dates to remember</h2></div>
      ${table(["When", "What"], [
        ["Each month", "Calculate salaries, NSSF and tax, pay the employees and give each one a payslip"],
        ["15 January, 15 April, 15 July and 15 October", "Declare and pay the salary tax of the last quarter with form R10"],
        ["End of February", "Send the yearly salary declarations to the Ministry of Finance"],
        ["Before 31 March", "Send the yearly NSSF declaration, signed by the employees"],
        ["End of the next month", "Pay NSSF if you have 10 employees or more"],
        ["End of the next quarter", "Pay NSSF if you have fewer than 10 employees"],
        ["Within 15 days of hiring", "Register the new employee with the NSSF"],
      ])}
      <p class="acc-checked">Late NSSF payments cost 0.05% of the contributions for each day of delay.</p>
    </div>`, `
    <div class="container">
      <div class="section-head"><h2>Where payroll goes wrong</h2><p>The six points we check first when a company asks us to replace its salary spreadsheet.</p></div>
      <div class="grid grid-3 pg-cards">
        ${[
          ["Old ceilings", "The spreadsheet still uses last year's limits, so contributions are wrong for every salary above them."],
          ["The exchange rate", "Dollar salaries are declared at one rate and paid at another, and nobody can show which rate was used in which month."],
          ["End of service", "The amount owed to long-serving employees is unknown until someone leaves. Record it every month."],
          ["Family status", "A marriage or a new child is not recorded, so the employee pays too much tax."],
          ["Two sets of numbers", "The payroll file and the accounts show different salary costs, because entries are typed twice."],
          ["The pension law", "Law 319 will replace the end-of-service payment with a monthly pension, but it is not applied yet. The current system continues until its decrees are issued. Keep each employee's age and service dates complete."],
        ].map(([t, d]) => `<div class="card"><h3>${t}</h3><p>${d}</p></div>`).join("")}
      </div>
    </div>`, `
    <div class="container split-head">
      <div><h2>How we set this up for your company</h2></div>
      <div class="split-head-aside">
        <p>Zoho Payroll does not cover Lebanon. We keep employee files, leave and attendance in Zoho People, build the calculation in Zoho Creator, and post the result to Zoho Books.</p>
        <p>Rates, ceilings and tax ranges are settings your HR team can change when a new decree is published. Before you switch, we run one or two months next to your current payroll until the figures match.</p>
        <p><a href="/solutions/payroll-software-lebanon" class="btn btn-ghost">See payroll software for Lebanon</a></p>
      </div>
    </div>`, `
    <div class="container faq" style="max-width:760px;">
      <div class="section-head" style="text-align:left;margin:0 0 24px;max-width:none;"><h2>Common questions</h2></div>
      ${faqs.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}
    </div>`, `
    <div class="container pg-sources" style="max-width:760px;">
      <h2>Sources</h2>
      <ul>
        <li><a href="https://taxsummaries.pwc.com/lebanon/corporate/other-taxes" target="_blank" rel="noopener">PwC tax summary for Lebanon: NSSF rates and the sickness ceiling</a></li>
        <li><a href="https://www.pwc.com/m1/en/tax/documents/doing-business-guides/dbilb.pdf" target="_blank" rel="noopener">PwC, Doing Business in Lebanon 2025: end of service at 8.5%</a></li>
        <li><a href="https://lebaneselegislation.com/en/topic/income-tax-brackets/" target="_blank" rel="noopener">Lebanese income tax law: salary tax ranges and family deductions</a></li>
        <li><a href="https://almarsadonline.com/274657/" target="_blank" rel="noopener">Decree 4506: family allowances from 1 January 2027</a></li>
        <li><a href="https://hounawatani.com/80033-2/" target="_blank" rel="noopener">Law 93: maternity and paternity leave</a></li>
        <li><a href="https://almarsadonline.com/264496" target="_blank" rel="noopener">Decree 4021: transport allowance</a></li>
        <li><a href="https://www.energyandwater.gov.lb/ar/details/101241/%D9%82%D8%B1%D8%A7%D8%B1-%D8%B1%D9%82%D9%85-255-%D8%AA%D8%AD%D8%AF%D9%8A%D8%AF-%D9%85%D8%AA%D9%88%D8%B3%D8%B7-%D8%B3%D8%B9%D8%B1-%D8%B5%D8%AD%D9%8A%D9%81%D8%A9-%D8%A7%D9%84%D8%A8%D9%86%D8%B2%D9%8A%D9%86" target="_blank" rel="noopener">Ministry of Energy and Water: average petrol price for November 2026</a></li>
        <li><a href="https://www.aldic.net/ministry-of-labor-decree-3402-dated-13-july-2026-temporary-schooling-allowances/" target="_blank" rel="noopener">Decree 3402: school grants</a></li>
        <li><a href="http://www.investinlebanon.gov.lb/en/business_support_unit/faqs/taxes_and_deadlines" target="_blank" rel="noopener">IDAL: NSSF payment periods and late payment</a></li>
        <li><a href="https://www.institutdesfinances.gov.lb/sites/default/files/2024-06/Guide%20to%20Salaries-taxes-2019.pdf" target="_blank" rel="noopener">Ministry of Finance institute: salary tax guide for employers (transport and NSSF)</a></li>
        <li><a href="https://www.finance.gov.lb" target="_blank" rel="noopener">Lebanese Ministry of Finance</a></li>
      </ul>
      <p>Checked on 28 December 2026. This guide is general information and not tax advice. Your accountant confirms what applies to your company.</p>
    </div>`];
  return `
  <section class="product-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/lebanon/">Lebanon</a><span>/</span>Payroll guide</p>
      <h1>Lebanon Payroll Guide 2026 and 2027: NSSF, Salary Tax and Calculator</h1>
      <p class="tagline lead" style="margin-bottom:0;max-width:760px;">The rates, ceilings and dates an employer in Lebanon needs, and a calculator that shows the net salary and the full cost to the company.</p>
    </div>
  </section>
  <section class="section-alt pg-calc"><div class="container">${calculator()}</div></section>
  ${blocks.map((b, i) => `<section${i % 2 ? ' class="section-alt"' : ""}>${b}\n  </section>`).join("\n  ")}
  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Replace the salary spreadsheet</h2>
        <p>Show us how you run payroll today. We reply within one business day, in Arabic or English, and suggest the next step.</p>
        <a href="/contact-us" class="btn btn-accent">Book a Free Consultation</a>
      </div>
    </div>
  </section>
  <script src="/js/lb-payroll.js" defer></script>`;
};
module.exports.faqs = faqs;
