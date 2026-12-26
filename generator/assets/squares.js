/* The square grid behind every page. The lines are plain CSS (clear.css);
   this file only lights single squares: a few at random, and the ones near
   the mouse. Nothing runs for visitors who ask for less motion, while the tab
   is hidden, or when no square is lit. */
(function () {
  var S = 48;
  var mq = window.matchMedia;
  if (!window.requestAnimationFrame || (mq && mq("(prefers-reduced-motion: reduce)").matches)) return;
  var dark = function () { return document.documentElement.getAttribute("data-theme") === "dark"; };
  var LIGHT = ["30,58,138", "15,138,126"], DARK = ["120,160,255", "94,234,212"];
  var layers = [], running = false, small = window.innerWidth < 700;

  function layer(host) {
    var c = document.createElement("canvas");
    c.className = "sq-canvas"; c.setAttribute("aria-hidden", "true");
    if (host) host.insertBefore(c, host.firstChild); else { c.classList.add("sq-page"); document.body.appendChild(c); }
    var l = { c: c, x: c.getContext("2d"), host: host, cells: {}, n: 0 };
    layers.push(l); size(l);
  }
  function size(l) {
    var r = l.host ? l.host.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight };
    var d = Math.min(window.devicePixelRatio || 1, 1.5);
    l.w = r.width; l.h = r.height;
    l.c.width = Math.round(l.w * d); l.c.height = Math.round(l.h * d);
    l.x.setTransform(d, 0, 0, d, 0, 0);
  }
  // Squares keep their place on the page, so they scroll with it.
  function top(l) { return l.host ? -l.host.getBoundingClientRect().top : window.pageYOffset; }
  function light(l, cx, cy, power, life) {
    if (cx < 0 || cy < 0) return;
    var k = cx + "_" + cy, o = l.cells[k];
    if (o) { if (o.mouse && power) { o.t = Math.min(o.t, o.life * .3); } return; }
    l.cells[k] = { x: cx, y: cy, p: power, life: life, t: 0, mouse: life < 1500, col: (cx + cy) % 2 };
    l.n++;
    if (!running) { running = true; last = 0; requestAnimationFrame(frame); }
  }
  var last = 0;
  function frame(ts) {
    var dt = last ? Math.min(50, ts - last) : 16, any = false; last = ts;
    layers.forEach(function (l) {
      if (!l.n && !l.dirty) return;
      l.x.clearRect(0, 0, l.w, l.h); l.dirty = false;
      var off = l.host ? 0 : window.pageYOffset;
      var cols = l.host || dark() ? DARK : LIGHT;
      for (var k in l.cells) {
        var o = l.cells[k]; o.t += dt;
        if (o.t >= o.life) { delete l.cells[k]; l.n--; l.dirty = true; continue; }
        var q = o.t / o.life, a = o.p * (q < .3 ? q / .3 : 1 - (q - .3) / .7);
        l.x.fillStyle = "rgba(" + cols[o.col] + "," + a.toFixed(3) + ")";
        l.x.fillRect(o.x * S + 1, o.y * S - off + 1, S - 1, S - 1);
      }
      if (l.n || l.dirty) any = true;
    });
    if (any) requestAnimationFrame(frame); else running = false;
  }
  function visible(l) {
    if (!l.host) return true;
    var r = l.host.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight;
  }
  function spark() {
    if (document.hidden) return;
    layers.forEach(function (l) {
      if (!visible(l) || l.n > 40) return;
      var from = l.host ? Math.max(0, top(l)) : window.pageYOffset;
      var h = l.host ? Math.min(l.h, from + window.innerHeight) - from : window.innerHeight;
      var x = Math.random();
      // Mostly at the sides, so text in the middle stays calm.
      if (x > .28 && x < .72 && Math.random() < .6) x = x < .5 ? x - .28 : x + .28;
      light(l, Math.floor(x * l.w / S), Math.floor((from + Math.random() * h) / S), x > .28 && x < .72 ? .1 : .2, 2600);
    });
  }
  function start() {
    document.body.classList.add("has-squares");
    layer(null);
    Array.prototype.forEach.call(document.querySelectorAll('[data-squares="dark"]'), layer);
    setInterval(spark, small ? 600 : 300);
    if (mq && mq("(hover: hover)").matches) {
      var lx = -1, ly = -1;
      window.addEventListener("pointermove", function (e) {
        layers.forEach(function (l) {
          if (!visible(l)) return;
          var y = e.clientY + top(l), cx = Math.floor(e.clientX / S), cy = Math.floor(y / S);
          if (y < 0 || y > (l.host ? l.h : 1e9)) return;
          light(l, cx, cy, .22, 1100);
          if (cx !== lx || cy !== ly) {
            light(l, cx + (Math.random() < .5 ? 1 : -1), cy, .13, 1200);
            light(l, cx, cy + (Math.random() < .5 ? 1 : -1), .13, 1300);
          }
        });
        lx = Math.floor(e.clientX / S); ly = Math.floor((e.clientY + window.pageYOffset) / S);
      }, { passive: true });
    }
    var t; window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(function () { layers.forEach(size); }, 150); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
