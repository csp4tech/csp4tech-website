// Builds the dark-mode stylesheet automatically from style.css.
//
// The site's CSS has a few hundred hard-coded light colours (white cards,
// pale section backgrounds, dark text). Rather than maintain a second
// hand-written stylesheet that drifts out of date, the build reads every
// rule, flips the colours that would look wrong on a dark page, and emits
// the result under html[data-theme="dark"]. Rules are flipped like this:
//
//   backgrounds  light (or mid-light) colours  -> dark surfaces
//   text         dark colours                  -> light text
//   borders      light colours                 -> dark hairlines
//
// Colours that already work on dark (white text, saturated brand fills,
// dark sections such as the footer) are left alone. Translucent overlays
// (alpha < 0.5) are left alone too, because they are drawn on top of
// whatever is behind them. Hand-written fixes for the few places this
// cannot judge live in assets/dark.css, which loads after this output.

const PREFIX = 'html[data-theme="dark"]';

function hexToRgb(h) {
  h = h.replace("#", "");
  if (h.length === 3 || h.length === 4) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h.slice(0, 6), 16);
  const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, a];
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
  }
  return [h, s, l];
}

function hslToRgb(h, s, l) {
  if (s === 0) { const v = Math.round(l * 255); return [v, v, v]; }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const f = (t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [Math.round(f(h + 1 / 3) * 255), Math.round(f(h) * 255), Math.round(f(h - 1 / 3) * 255)];
}

function fmt(rgb, a) {
  const [r, g, b] = rgb;
  if (a < 1) return `rgba(${r}, ${g}, ${b}, ${Math.round(a * 100) / 100})`;
  return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
}

const COLOR_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\bwhite\b/g;

function parseColor(c) {
  if (c === "white") return [255, 255, 255, 1];
  if (c[0] === "#") return hexToRgb(c);
  const m = c.match(/[\d.]+%?/g);
  if (!m || m.length < 3) return null;
  const v = m.map((x) => (x.endsWith("%") ? parseFloat(x) / 100 : parseFloat(x)));
  return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1];
}

// Each mapper returns a new colour string, or null to leave it alone.
function mapBackground(c) {
  const p = parseColor(c);
  if (!p) return null;
  const [r, g, b, a] = p;
  if (a < 0.5) return null;
  const [h, s, l] = rgbToHsl(r, g, b);
  if (l <= 0.62) return null;
  // Lightest surfaces become the darkest; pale tints keep a hint of hue.
  const nl = l > 0.97 ? 0.105 : 0.115 + (1 - l) * 0.32;
  return fmt(hslToRgb(h, Math.min(s, 0.35) * 0.7, nl), a);
}

function mapText(c) {
  const p = parseColor(c);
  if (!p) return null;
  const [r, g, b, a] = p;
  const [h, s, l] = rgbToHsl(r, g, b);
  if (l >= 0.5) return null;
  // Strongly coloured brand text (links, teal accents) is lifted, keeping
  // its hue; near-black and greys become light greys.
  if (s > 0.35) return fmt(hslToRgb(h, Math.min(s, 0.55), 0.68), a);
  return fmt(hslToRgb(h, s * 0.5, 0.93 - l * 0.55), a);
}

function mapBorder(c) {
  const p = parseColor(c);
  if (!p) return null;
  const [r, g, b, a] = p;
  if (a < 0.5) return null;
  const [h, s, l] = rgbToHsl(r, g, b);
  if (l <= 0.7) return null;
  return fmt(hslToRgb(h, Math.min(s, 0.25) * 0.6, 0.2 + (1 - l) * 0.25), a);
}

function propKind(prop) {
  prop = prop.trim().toLowerCase();
  if (prop.startsWith("--")) return null;
  if (prop === "background" || prop === "background-color" || prop === "background-image") return "bg";
  if (prop === "color" || prop === "fill" || prop === "caret-color" || prop === "-webkit-text-fill-color") return "text";
  if (prop.startsWith("border") || prop === "outline" || prop === "outline-color" || prop === "column-rule") return "border";
  return null;
}

function transformDecls(body) {
  const out = [];
  // Split on ; that are not inside parentheses (gradients, url()).
  let depth = 0, cur = "";
  const parts = [];
  for (const ch of body) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === ";" && depth === 0) { parts.push(cur); cur = ""; } else cur += ch;
  }
  if (cur.trim()) parts.push(cur);
  for (const d of parts) {
    const i = d.indexOf(":");
    if (i < 0) continue;
    const prop = d.slice(0, i), val = d.slice(i + 1);
    const kind = propKind(prop);
    if (!kind) continue;
    if (/url\(/i.test(val)) continue;
    const mapper = kind === "bg" ? mapBackground : kind === "text" ? mapText : mapBorder;
    let changed = false;
    const nv = val.replace(COLOR_RE, (c) => {
      const m = mapper(c);
      if (m) { changed = true; return m; }
      return c;
    });
    if (changed) out.push(`${prop.trim()}:${nv.trim()}`);
  }
  return out.join(";");
}

function prefixSelectors(sel) {
  return sel
    .split(",")
    .map((s) => {
      s = s.trim();
      if (!s) return s;
      if (s === ":root" || s === "html") return PREFIX;
      if (s.startsWith("html")) return PREFIX + s.slice(4);
      return `${PREFIX} ${s}`;
    })
    .join(",");
}

// Minimal block walker: handles plain rules and @media / @supports nesting,
// skips @keyframes and @font-face.
function walk(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, "");
  let i = 0, out = "";
  function block(endAt) {
    let res = "";
    while (i < css.length) {
      while (i < css.length && /\s/.test(css[i])) i++;
      if (css[i] === "}") { i++; return res; }
      const start = i;
      const brace = css.indexOf("{", i);
      if (brace < 0) { i = css.length; return res; }
      const head = css.slice(start, brace).trim();
      i = brace + 1;
      if (head.startsWith("@media") || head.startsWith("@supports")) {
        const inner = block();
        if (inner) res += `${head}{${inner}}`;
        continue;
      }
      // Find the matching close brace for a plain rule or skipped at-rule.
      let depth = 1, j = i;
      while (j < css.length && depth) {
        if (css[j] === "{") depth++;
        else if (css[j] === "}") depth--;
        j++;
      }
      const body = css.slice(i, j - 1);
      i = j;
      if (head.startsWith("@")) continue;
      // Gradient text (background-clip: text) keeps its own colours.
      if (/background-clip\s*:\s*text/i.test(body)) continue;
      const decls = transformDecls(body);
      if (decls) res += `${prefixSelectors(head)}{${decls}}`;
    }
    return res;
  }
  out = block();
  return out;
}

module.exports = function darkCss(css) {
  return walk(css);
};
