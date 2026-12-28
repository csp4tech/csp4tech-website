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
  // o: usd, rate, spouse, children, beforeTax, days, perDay (transport in LBP),
  // legal (this month's legal transport for a day).
  // Returns monthly amounts in LBP. Transport up to the legal amount
  // carries no NSSF or salary tax; anything above it is treated as salary.
  function calc(o) {
    var gross = o.usd * o.rate;
    var days = Math.max(0, o.days || 0), perDay = Math.max(0, o.perDay || 0);
    var base = gross + days * (o.legal ? Math.max(0, perDay - o.legal) : 0);
    var staff = Math.min(base, R.sicknessCap) * R.employee;
    var children = Math.min(Math.max(o.children || 0, 0), R.maxChildren);
    var off = R.self + (o.spouse ? R.spouse : 0) + children * R.child;
    var taxable = Math.max(0, (base - (o.beforeTax ? staff : 0)) * 12 - off);
    var tax = yearlyTax(taxable) / 12;
    var sick = Math.min(base, R.sicknessCap) * R.sickness;
    var family = Math.min(base, R.familyCap) * R.family;
    var end = base * R.endOfService;
    var net = gross - staff - tax, transport = days * perDay;
    return { gross: gross, staff: staff, tax: tax, net: net, transport: transport, paid: net + transport, sick: sick, family: family, end: end, employer: sick + family + end, cost: gross + sick + family + end + transport };
  }
  if (typeof module !== "undefined") { module.exports = { R: R, calc: calc }; return; }

  var form = document.getElementById("lb-calc");
  if (!form) return;
  var MAX = 20, COLS = ["gross", "staff", "tax", "net", "transport", "paid", "employer", "cost"];
  var box = document.getElementById("lb-list"), body = box.querySelector("tbody"), full = document.getElementById("lb-full");
  var list = []; // Kept in this page only: nothing is sent or stored.
  var fmt = function (n) { return Math.round(n).toLocaleString("en-US"); };
  var num = function (el) { return Math.max(0, +el.value || 0); };
  function read() {
    var rate = Math.max(1, num(form.rate));
    var r = calc({ usd: num(form.usd), rate: rate, spouse: form.spouse.checked, children: +form.children.value, beforeTax: form.before.checked, days: Math.min(31, num(form.days)), perDay: num(form.perday), legal: num(form.legal) });
    r.rate = rate;
    return r;
  }
  function update() {
    var r = read();
    form.querySelectorAll("[data-usd]").forEach(function (el) { el.textContent = "$" + fmt(r[el.dataset.usd] / r.rate); });
    form.querySelectorAll("[data-lbp]").forEach(function (el) { el.textContent = fmt(r[el.dataset.lbp]); });
  }
  function cell(row, text) { var td = document.createElement("td"); td.textContent = text; row.appendChild(td); }
  function draw() {
    body.textContent = "";
    var usd = {}, lbp = {};
    COLS.forEach(function (k) { usd[k] = lbp[k] = 0; });
    list.forEach(function (e, i) {
      var row = document.createElement("tr"), th = document.createElement("th");
      th.scope = "row"; th.textContent = e.name; row.appendChild(th);
      COLS.forEach(function (k) { cell(row, "$" + fmt(e.r[k] / e.r.rate)); usd[k] += e.r[k] / e.r.rate; lbp[k] += e.r[k]; });
      var td = document.createElement("td"), b = document.createElement("button");
      b.type = "button"; b.textContent = document.getElementById("lb-remove").textContent;
      b.setAttribute("aria-label", b.textContent + ": " + e.name);
      b.addEventListener("click", function () { list.splice(i, 1); draw(); form.elements.employee.focus(); });
      td.appendChild(b); row.appendChild(td); body.appendChild(row);
    });
    COLS.forEach(function (k) {
      box.querySelector('[data-sum-usd="' + k + '"]').textContent = "$" + fmt(usd[k]);
      box.querySelector('[data-sum-lbp="' + k + '"]').textContent = fmt(lbp[k]);
    });
    box.hidden = !list.length;
    full.hidden = list.length < MAX;
    form.querySelector("[data-add]").disabled = list.length >= MAX;
  }
  function print(what) {
    var ar = document.documentElement.lang === "ar";
    document.querySelectorAll("[data-print-date]").forEach(function (el) { el.textContent = new Date().toLocaleDateString(ar ? "ar-LB-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric" }); });
    document.body.dataset.print = what;
    // Paper is white: leave dark mode while printing.
    var root = document.documentElement, theme = root.getAttribute("data-theme");
    if (theme === "dark") {
      root.setAttribute("data-theme", "light");
      window.addEventListener("afterprint", function () { root.setAttribute("data-theme", theme); }, { once: true });
    }
    window.print();
  }
  form.addEventListener("input", update);
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (list.length >= MAX) return;
    list.push({ name: form.elements.employee.value.trim() || document.getElementById("lb-unnamed").textContent + " " + (list.length + 1), r: read() });
    form.elements.employee.value = "";
    draw();
    form.elements.employee.focus();
  });
  form.querySelector("[data-print]").addEventListener("click", function () { print("one"); });
  box.querySelector("[data-print]").addEventListener("click", function () { print("list"); });
  update();
})(this);
