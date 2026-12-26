// Mirrors the finished stylesheet for Arabic pages: left becomes right.
// Drawings that must not be mirrored (the hero diagram, charts, moving logo
// lines, the sectors arch) are listed in KEEP.
const KEEP = /\.(dash-(svg|x|y)\b|hx-(?!text|lead|actions|facts|note|top|second|kick|band)|hd-(axis|colwrap|line|plot|pt|chart|col|donut)|sa-(?!text)|con-(line|track)|trusted-|sq-|vb-(orb|caret|fig|xl)|aix-(orb|glow|bot)|wa-float)/;
const swap = (s) => s.replace(/\b(left|right)\b/g, (m) => (m === "left" ? "right" : "left"));

// Splits on a separator, ignoring anything inside brackets or quotes.
function split(s, sep) {
  const out = []; let depth = 0, q = "", cur = "";
  for (const c of s) {
    if (q) { if (c === q) q = ""; } else if (c === '"' || c === "'") q = c;
    else if (c === "(") depth++; else if (c === ")") depth--;
    if (c === sep && !depth && !q) { out.push(cur); cur = ""; } else cur += c;
  }
  out.push(cur);
  return out;
}

function decl(d) {
  const i = d.indexOf(":");
  if (i < 0) return d;
  let p = d.slice(0, i), v = d.slice(i + 1);
  const name = p.trim();
  if (name.startsWith("--")) return d;
  if (/^(left|right)$/.test(name)) return /^\s*50%/.test(v) ? d : swap(p) + ":" + v;
  if (/^(margin|padding|scroll-margin|scroll-padding|border)-(left|right)|^border-(top|bottom)-(left|right)-radius$/.test(name)) return swap(p) + ":" + v;
  if (/^(text-align|float|clear|transform-origin|background-position|transition|transition-property)$/.test(name)) return p + ":" + swap(v);
  if (/^background(-image)?$/.test(name)) return p + ":" + v.replace(/\bto (left|right)\b|(?<=[\s,])(left|right)(?=[\s,/]|$)/g, swap);
  const bang = /\s*!important\s*$/.exec(v), body = bang ? v.slice(0, bang.index) : v, tail = bang ? bang[0] : "";
  if (/^(margin|padding|inset|border-(width|color|style)|scroll-padding)$/.test(name)) {
    const a = split(body.trim(), " ").filter(Boolean);
    return a.length === 4 ? `${p}:${a[0]} ${a[3]} ${a[2]} ${a[1]}${tail}` : d;
  }
  if (name === "border-radius" && !body.includes("/")) {
    const a = split(body.trim(), " ").filter(Boolean);
    if (a.length === 4) return `${p}:${a[1]} ${a[0]} ${a[3]} ${a[2]}${tail}`;
    if (a.length === 3) return `${p}:${a[1]} ${a[0]} ${a[1]} ${a[2]}${tail}`;
    if (a.length === 2) return `${p}:${a[1]} ${a[0]}${tail}`;
  }
  return d;
}

module.exports = function rtl(css) {
  let out = "", buf = "", q = "", depth = 0, sel = "";
  for (const c of css) {
    if (q) { buf += c; if (c === q) q = ""; continue; }
    if (c === '"' || c === "'") { q = c; buf += c; continue; }
    if (c === "(") depth++; else if (c === ")") depth--;
    if (c === "{" && !depth) { sel = buf; out += buf + c; buf = ""; }
    else if (c === "}" && !depth) {
      out += (KEEP.test(sel) ? buf : split(buf, ";").map(decl).join(";")) + c; buf = ""; sel = "";
    } else buf += c;
  }
  return out + buf;
};
