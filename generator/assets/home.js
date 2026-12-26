/* Homepage only: the solutions row, and the live numbers in the dashboard. */
(function () {
  // ---------- Solutions row: arrows on top of normal sideways scrolling ----------
  document.querySelectorAll("[data-slider]").forEach(function (box) {
    var track = box.querySelector(".sol-track"), nav = box.querySelector(".sol-nav");
    var prev = nav.querySelector("[data-prev]"), next = nav.querySelector("[data-next]");
    var smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function state() {
      var max = track.scrollWidth - track.clientWidth;
      nav.hidden = max < 8;
      var at = Math.abs(track.scrollLeft); // negative on right-to-left pages
      prev.disabled = at < 8; next.disabled = at > max - 8;
    }
    function go(d) {
      var card = track.querySelector(".sol-card");
      var step = card.getBoundingClientRect().width + 20;
      track.scrollBy({ left: (document.documentElement.dir === "rtl" ? -d : d) * step * Math.max(1, Math.floor(track.clientWidth / step) - 1), behavior: smooth ? "smooth" : "auto" });
    }
    prev.addEventListener("click", function () { go(-1); }); next.addEventListener("click", function () { go(1); });
    track.addEventListener("scroll", state, { passive: true }); window.addEventListener("resize", state); state();
  });

  // ---------- Sectors: circles fly out from the centre, movement only while
  // the section is on screen, and the line below follows the chosen sector ----------
  var sa = document.querySelector("[data-sectors]");
  if (sa) {
    var line = sa.querySelector(".sa-text span"), rest = line.textContent;
    sa.querySelectorAll("a[data-text]").forEach(function (a) {
      var on = function () { line.textContent = a.getAttribute("data-text"); }, off = function () { line.textContent = rest; };
      a.addEventListener("mouseenter", on); a.addEventListener("focus", on); a.addEventListener("mouseleave", off); a.addEventListener("blur", off);
    });
    if (window.IntersectionObserver && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sa.classList.add("anim");
      new IntersectionObserver(function (e) {
        var here = e[0].isIntersecting;
        sa.classList.toggle("seen", here);
        if (here && !sa.classList.contains("in")) { sa.classList.add("in"); setTimeout(function () { sa.classList.remove("anim", "in"); }, 1900); }
      }, { threshold: 0.12 }).observe(sa.querySelector(".sa-stage"));
    }
  }

  // ---------- Live numbers. ALL FIGURES ARE SAMPLE DATA ----------
  // One thing happens at a time (a sale, a payment, a message) and every
  // number that depends on it changes with it, as in a real system.
  var hd = document.querySelector("[data-hd]");
  if (!hd || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var main = hd.querySelector(".hd-main"), pauseBtn = document.querySelector("[data-hd-pause]");
  var panel = function (k) { return hd.querySelector('[data-hd-panel="' + k + '"]'); };
  var current = function () { return hd.querySelector("[data-hd-panel]:not([hidden])"); };
  var usd = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };

  function flash(el, note) {
    var box = el.closest(".hd-kpi, .hd-stage, tr, .hd-tk, .hd-tiles div") || el;
    box.classList.remove("hd-flash"); void box.offsetWidth; box.classList.add("hd-flash");
    if (note && box.classList.contains("hd-kpi")) {
      var s = document.createElement("span"); s.className = "hd-delta" + (note.charAt(0) === "+" ? "" : " down"); s.textContent = note;
      box.appendChild(s); setTimeout(function () { s.remove(); }, 1800);
    }
  }
  function roll(el, from, to, write) {
    var t0 = null;
    function step(ts) {
      t0 = t0 || ts; var p = Math.min(1, (ts - t0) / 700);
      el.textContent = write(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step); else el.textContent = write(to);
    }
    requestAnimationFrame(step);
  }
  function find(root, sel, text) {
    return Array.prototype.filter.call(root.querySelectorAll(sel), function (e) { return (e.getAttribute("data-k") || e.textContent).trim().indexOf(text) === 0; })[0];
  }
  function kpi(p, label) { var t = find(p, ".hd-kpi-top span", label); return t && t.closest(".hd-kpi"); }
  // Adds d to the first number in an element, keeping whatever is around it.
  function add(el, d) {
    var txt = el.textContent, m = txt.match(/[\d,]+(\.\d+)?/); if (!m) return;
    var n = parseFloat(m[0].replace(/,/g, "")), i = m.index, a = txt.slice(0, i), b = txt.slice(i + m[0].length);
    roll(el, n, n + d, function (v) { return a + Math.round(v).toLocaleString("en-US") + b; });
  }
  function bump(p, label, d, note) { var k = kpi(p, label); if (!k) return; add(k.querySelector("strong"), d); flash(k, note || (d > 0 ? "+" : "\u2212") + Math.abs(d)); }
  function foot(p, label, text) { kpi(p, label).querySelector(".hd-foot").textContent = text; }

  // --- Overview: state kept in numbers, so totals always add up.
  var S;
  function reset() { S = { sales: 184300, due: 27, owed: 41900, late: 4, tickets: 14, wa: 3, inv: 2044, leads: 42, nego: 9, won: 7, low: 6, po: 2 }; }
  var LAST = 184300 / 1.12;
  function stage(p, name, n) {
    var s = find(p, ".hd-stage > span", name).parentNode;
    s.querySelector("b").textContent = n; s.querySelector(".hd-bar i").style.setProperty("--w", Math.min(100, n / S.leads * 100) + "%"); flash(s);
  }
  function owed(p) { foot(p, "Invoices due", usd(S.owed) + " \u00b7 " + S.late + " " + CSPL("overdue")); }
  function sale(who, amount) {
    return function (p) {
      var k = kpi(p, "Sales this month"), v = k.querySelector("strong");
      roll(v, S.sales, S.sales + amount, usd); S.sales += amount;
      k.querySelector(".hd-foot").textContent = "\u25b2 " + Math.round((S.sales / LAST - 1) * 100) + "% " + CSPL("vs last month"); flash(k, "+" + usd(amount));
      var bar = p.querySelector(".hd-col i.now"); bar.style.setProperty("--h", Math.min(100, S.sales / 2090) + "%"); bar.setAttribute("data-tip", CSPL("Dec") + ": $" + Math.round(S.sales / 1000) + "K");
      stage(p, "Negotiation", --S.nego); stage(p, "Won", ++S.won);
      S.due++; S.owed += amount; bump(p, "Invoices due", 1); owed(p);
      var body = p.querySelector(".hd-inv tbody"), tr = document.createElement("tr");
      ["INV-" + (++S.inv), CSPL(who), usd(amount)].forEach(function (t) { var td = document.createElement("td"); td.textContent = t; tr.appendChild(td); });
      var td = document.createElement("td"); td.innerHTML = '<em class="due">' + CSPL("Due") + "</em>"; tr.appendChild(td);
      body.insertBefore(tr, body.firstChild); body.removeChild(body.lastChild); flash(tr);
    };
  }
  function paid(who, dollars, wasLate) {
    return function (p) {
      var tr = Array.prototype.filter.call(p.querySelectorAll(".hd-inv tr"), function (r) { return r.textContent.indexOf(CSPL(who)) > -1; })[0];
      if (!tr) return;
      var e = tr.querySelector("em"); e.className = "ok"; e.textContent = CSPL("Paid"); flash(tr);
      S.due--; S.owed -= dollars; if (wasLate) S.late--; bump(p, "Invoices due", -1); owed(p);
    };
  }
  function ticket(ch, cls, text) {
    return function (p) {
      var card = p.querySelector(".hd-support"), rows = card.querySelectorAll(".hd-tk"), d = document.createElement("div");
      d.className = "hd-tk"; d.innerHTML = '<span class="ch ' + cls + '"></span><small>' + CSPL("just now") + "</small>";
      d.firstChild.textContent = CSPL(ch); d.insertBefore(document.createTextNode(CSPL(text)), d.lastChild);
      card.insertBefore(d, rows[0]); card.removeChild(rows[rows.length - 1]); flash(d);
      S.tickets++; if (cls === "wa") S.wa++; bump(p, "Open tickets", 1); foot(p, "Open tickets", S.wa + " " + CSPL("from WhatsApp"));
    };
  }
  var OVERVIEW = [
    sale("Nour Pharmacy", 3400),
    ticket("WhatsApp", "wa", "Is the blue sofa in stock?"),
    paid("Byblos Foods", 1840),
    function (p) { stage(p, "New leads", ++S.leads); },
    paid("Olaya Office Supply", 2560, true),
    sale("Rawda Contracting", 2650),
    function (p) { S.tickets--; bump(p, "Open tickets", -1); },
    function (p) { S.low--; S.po--; bump(p, "Low-stock items", -1); foot(p, "Low-stock items", S.po + " " + CSPL("purchase order sent")); },
    paid("Nour Pharmacy", 3400),
    ticket("WhatsApp", "wa", "Please resend my invoice")
  ];
  // --- Other views: one simple event each, repeated a few times.
  function tile(p, name, d) { var s = find(p, ".hd-tiles span", name); if (s) { add(s.parentNode.querySelector("b"), d); flash(s); } }
  var OTHER = {
    sales: function (p) { bump(p, "New leads", 1); add(kpi(p, "New leads").querySelector(".hd-foot"), 1); },
    finance: function (p, i) { var a = [1250, 2400, 860, 1900, 640][i % 5]; bump(p, "Collected", a, "+" + usd(a)); bump(p, "Receivables", -a, "\u2212" + usd(a)); },
    operations: function (p) { bump(p, "Orders to ship", -1); tile(p, "To be shipped", -1); tile(p, "To be delivered", 1); },
    team: function (p) { bump(p, "Open tasks", -1); },
    support: function (p, i) { bump(p, "Open tickets", i % 2 ? -1 : 1); },
    projects: function (p) { bump(p, "Tasks done", 1); tile(p, "Done this month", 1); tile(p, "Open", -1); },
    analytics: function (p) { bump(p, "Active customers", 1); add(kpi(p, "Active customers").querySelector(".hd-foot"), 1); },
    apps: function (p, i) { bump(p, "Records this month", 3); bump(p, "Automations run", 4 + i % 4); }
  };

  var start = {}, count = {}, seen = false, hover = false, paused = false, wait = 0;
  hd.querySelectorAll("[data-hd-panel]").forEach(function (p) { start[p.getAttribute("data-hd-panel")] = p.innerHTML; });
  // Back to the first figures each time the dashboard comes into view.
  function restart() { reset(); count = {}; Object.keys(start).forEach(function (k) { panel(k).innerHTML = start[k]; }); }
  reset();
  new IntersectionObserver(function (es) {
    var on = es[0].isIntersecting;
    if (on && !seen && count.any) restart();
    if (on !== seen) wait = 3;
    seen = on;
  }, { threshold: .2 }).observe(hd);
  hd.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hover = true; });
  hd.addEventListener("pointerleave", function () { hover = false; });
  hd.addEventListener("click", function () { wait = 3; });
  if (pauseBtn) {
    pauseBtn.hidden = false;
    pauseBtn.addEventListener("click", function () { paused = !paused; pauseBtn.textContent = CSPL(paused ? "Play the live numbers" : "Pause the live numbers"); });
  }
  setInterval(function () {
    if (!seen || paused || document.hidden) return;
    if (wait > 0) { wait--; return; }
    var p = current(), k = p.getAttribute("data-hd-panel"), i = count[k] || 0;
    if (k === "overview") { if (i < OVERVIEW.length) OVERVIEW[i](p); else return; }
    else if (i < 8) OTHER[k](p, i); else return;
    count[k] = i + 1; count.any = true; wait = hover ? 3 : 2;
  }, 1000);
})();
