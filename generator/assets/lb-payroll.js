// Lebanese salary calculation, used twice: by the build (example table in
// templates/payrollGuide.js) and by the calculator in the browser.
// Every rate lives here. Sources and dates are listed on the page itself.
(function (root) {
  var R = {
    employee: 0.03, sickness: 0.08, family: 0.06, endOfService: 0.085,
    sicknessCap: 120e6, familyCap: 28e6,
    self: 450e6, spouse: 225e6, child: 45e6, maxChildren: 5,
    bands: [[360e6, 0.02], [900e6, 0.04], [1800e6, 0.07], [3600e6, 0.11], [7200e6, 0.15], [13500e6, 0.2], [Infinity, 0.25]],
  };
  function yearlyTax(taxable) {
    var tax = 0, from = 0;
    for (var i = 0; i < R.bands.length && taxable > from; i++) {
      tax += (Math.min(taxable, R.bands[i][0]) - from) * R.bands[i][1];
      from = R.bands[i][0];
    }
    return tax;
  }
  // o: usd, rate, spouse, children, beforeTax. Returns monthly amounts in LBP.
  function calc(o) {
    var gross = o.usd * o.rate;
    var staff = Math.min(gross, R.sicknessCap) * R.employee;
    var children = Math.min(Math.max(o.children || 0, 0), R.maxChildren);
    var off = R.self + (o.spouse ? R.spouse : 0) + children * R.child;
    var taxable = Math.max(0, (gross - (o.beforeTax ? staff : 0)) * 12 - off);
    var tax = yearlyTax(taxable) / 12;
    var sick = Math.min(gross, R.sicknessCap) * R.sickness;
    var family = Math.min(gross, R.familyCap) * R.family;
    var end = gross * R.endOfService;
    return { gross: gross, staff: staff, tax: tax, net: gross - staff - tax, sick: sick, family: family, end: end, employer: sick + family + end, cost: gross + sick + family + end };
  }
  if (typeof module !== "undefined") { module.exports = { R: R, calc: calc }; return; }

  var form = document.getElementById("lb-calc");
  if (!form) return;
  var fmt = function (n) { return Math.round(n).toLocaleString("en-US"); };
  function update() {
    var rate = Math.max(1, +form.rate.value || 0);
    var r = calc({ usd: Math.max(0, +form.usd.value || 0), rate: rate, spouse: form.spouse.checked, children: +form.children.value, beforeTax: form.before.checked });
    form.querySelectorAll("[data-usd]").forEach(function (el) { el.textContent = "$" + fmt(r[el.dataset.usd] / rate); });
    form.querySelectorAll("[data-lbp]").forEach(function (el) { el.textContent = fmt(r[el.dataset.lbp]); });
  }
  form.addEventListener("input", update);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  update();
})(this);
