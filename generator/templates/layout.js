const TITLES = require("../data/titles");
const { DESCS } = require("../data/seoUpdate");
const { arabicOf, alternates } = require("../lib/arabic");
const config = require("../data/config");
const { organizationSchema } = require("./schema");
const { NAV, FOOTER, FOOTER_MORE } = require("../data/mainNav");
const ODOO = require("../data/odooApps");
const { cleanPath, cleanHtml } = require("../lib/urls");
const { sizeAttrs } = require("../lib/imageSize");

// Everything that lands inside an HTML attribute (title, description, og/
// twitter tags) goes through this. A single unescaped double quote closes the
// attribute early: one blog excerpt opening with a quoted phrase silently
// produced an EMPTY meta description for that whole page before this existed.
function esc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function groupByCategory(products) {
  const map = {};
  products.filter((p) => p.nav !== false).forEach((p) => {
    if (!map[p.category]) map[p.category] = [];
    map[p.category].push(p);
  });
  return config.nav.productCategories
    .filter((c) => map[c])
    .map((c) => ({ category: c, items: map[c] }));
}

const CHEV = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const navIcon = (i) => (i.icon ? `<img src="/images/${i.icon}" alt="" aria-hidden="true" width="22" height="22" loading="lazy" decoding="async">` : "");

// The apps of each system in the Solutions menu, in groups.
function systemGroups(x, products) {
  if (x.id === "zoho") {
    return config.nav.productCategories
      .map((c) => [c, products.filter((p) => p.category === c).map((p) => ({ name: p.name, href: `/zoho-products/${p.slug}`, icon: `logos/${p.logo}` }))])
      .filter(([, items]) => items.length);
  }
  if (x.id === "odoo") return [["", ODOO.map((a) => ({ name: a.name, href: `/odoo/${a.slug}`, icon: `platform-logos/${a.logo}` }))]];
  return [["", x.links]];
}
const appLinks = (items) => items.map((i) => `<a href="${i.href}">${navIcon(i)}<span>${i.name}</span></a>`).join("");

// The Solutions menu: solutions and systems on one side, the apps of the chosen
// system on the other. Without JavaScript the Zoho list shows.
function systemsMenu(n, products) {
  const S = n.systems;
  return `
          <li class="nav-full"><div class="nav-item has-mega">
            <a href="${n.href}" class="nav-link" aria-haspopup="true">${n.name} ${CHEV}</a>
            <div class="mega-menu ns" data-systems>
              <div class="ns-rail">
                <div class="nav-drop-list">${n.items.map((i) => `<a href="${i.href}">${navIcon(i)}${i.name}</a>`).join("")}</div>
                <p>${S.title}</p>
                <div class="nav-drop-list ns-tabs">${S.items.map((x, k) => `<a href="${x.href}" data-system="${x.id}"${k ? "" : ' class="is-on"'}>${navIcon(x)}<b>${x.name}</b>${CHEV}</a>`).join("")}</div>
                <div class="nav-drop-foot">${n.foot.map(([t, h]) => `<a href="${h}">${t}</a>`).join("")}</div>
              </div>
              ${S.items.map((x, k) => `<div class="ns-pane ns-${x.id}" data-pane="${x.id}"${k ? " hidden" : ""}>
                ${x.text ? `<p class="ns-lead"><b>${x.name}</b>${x.text}</p>` : ""}<div class="ns-cols">${systemGroups(x, products).map(([t, items]) => `<div class="ns-group">${t ? `<p>${t}</p>` : ""}${appLinks(items)}</div>`).join("")}</div>
                <a href="${x.href}" class="ns-all">${x.all}</a>
              </div>`).join("")}
            </div>
          </div></li>`;
}

function mobileSystems(S, products) {
  return `<p class="mn-group">${S.title}</p>${S.items.map((x) => `<details class="mn-sys"><summary><span>${navIcon(x)}${x.name}</span></summary><div>${systemGroups(x, products).map(([t, items]) => `${t ? `<p>${t}</p>` : ""}${appLinks(items)}`).join("")}<a href="${x.href}" class="mn-all">${x.all}</a></div></details>`).join("")}`;
}

// One short dropdown per menu item (see data/mainNav.js).
function navMenu(n, products) {
  if (n.systems) return systemsMenu(n, products);
  return `
          <li><div class="nav-item has-mega">
            <a href="${n.href}" class="nav-link" aria-haspopup="true">${n.name} ${CHEV}</a>
            <div class="mega-menu nav-drop${n.wide ? " nav-drop-wide" : ""}">
              <div class="nav-drop-list">${n.items.map((i) => `<a href="${i.href}">${navIcon(i)}${i.name}</a>`).join("")}</div>
              ${n.foot ? `<div class="nav-drop-foot">${n.foot.map(([t, h]) => `<a href="${h}">${t}</a>`).join("")}</div>` : ""}
            </div>
          </div></li>`;
}

function mobileMenu(n, products) {
  return `
    <details>
      <summary>${n.name}</summary>
      <div>${n.items.map((i) => `<a href="${i.href}">${i.name}</a>`).join("")}${n.systems ? mobileSystems(n.systems, products) : ""}${(n.foot || []).map(([t, h]) => `<a href="${h}" class="mn-all">${t}</a>`).join("")}</div>
    </details>`;
}

function header(products, activePath) {
  return `
  <header class="site-header">
    <div class="container">
      <a href="/" class="brand"><img src="/images/logo-mark.png" alt="" class="brand-mark" width="31" height="34"> CSP4TECH</a>
      <nav class="primary-nav" aria-label="Primary">
        <ul>
          ${NAV.map((n) => navMenu(n, products)).join("")}
        </ul>
      </nav>
      <div class="header-actions">
        <a class="lang-switch" href="${arabicOf(activePath)}" lang="ar" hreflang="ar">عربي</a>
        <button type="button" class="theme-toggle" data-theme-toggle aria-label="Switch to dark mode" title="Switch to dark mode">
          <svg class="tt-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
          <svg class="tt-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        </button>
        <a href="/contact-us" class="btn btn-outline-brand btn-sm" data-open-contact data-contact-mode="demo">Request a Demo</a>
        <a href="/get-started" class="btn btn-primary btn-sm">Start Free Trial</a>
        <button class="menu-toggle" aria-label="Open menu" aria-expanded="false">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        </button>
      </div>
    </div>
  </header>
  <div class="mobile-nav">
    <a class="mn-lang lang-switch" href="${arabicOf(activePath)}" lang="ar" hreflang="ar">عربي</a>
    ${NAV.map((n) => mobileMenu(n, products)).join("")}
    <button type="button" class="mn-theme" data-theme-toggle aria-label="Switch to dark mode">
      <span class="mn-theme-label"><span class="tt-moon-label">Dark mode</span><span class="tt-sun-label">Light mode</span></span>
      <svg class="tt-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
      <svg class="tt-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    </button>
    <a href="/contact-us" class="btn btn-outline-brand btn-block" style="margin-top:16px;" data-open-contact data-contact-mode="demo">Request a Demo or Quote</a>
    <a href="/get-started" class="btn btn-primary btn-block" style="margin-top:10px;">Start Free Trial</a>
  </div>`;
}

// One short block: company, solutions, resources, contact. The long lists it
// used to carry live on their own pages (/services/, /solutions/, /industries/,
// /locations, /markets/), each linked once.
function footer(path) {
  // The owner wants the homepage left as it is (27 Dec 2026), so this link is on every page but that one.
  const extra = { Company: path === "/" ? [] : [["Zoho in Lebanon", "/lebanon"]] };
  // The three pages of 29 Dec 2026, also not on the homepage.
  const MORE = path === "/" ? FOOTER_MORE : FOOTER_MORE.map(([t, l]) => (t === "More countries" ? [t, [...l.slice(0, 12), ["Nigeria", "/markets/nigeria"], ["Kenya", "/markets/kenya"], ["Ghana", "/markets/ghana"], ["South Africa", "/markets/south-africa"], ...l.slice(12)]] : [t, l]));
  return `
  <footer class="site-footer foot">
    <div class="container">
      <div class="foot-grid">
        ${FOOTER.map(([title, links]) => `
        <div>
          <h2 class="foot-title">${title}</h2>
          ${[...links, ...(extra[title] || [])].map(([t, h]) => `<a href="${h}">${t}</a>`).join("")}
        </div>`).join("")}
        <div class="foot-contact">
          <h2 class="foot-title">Contact</h2>
          <p>${config.address.lebanon}</p>
          <a href="tel:+${config.phone.href}">${config.phone.display}</a>
          <a href="mailto:${config.email}">${config.email}</a>
          <a href="https://wa.me/${config.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
          <div class="social-row">
            <a href="${config.social.linkedin}" aria-label="LinkedIn" target="_blank" rel="noopener me">
              <svg width="16" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M100.28 448H7.4V148.9h92.88zm-46.44-339.9C24.09 108.1 0 83.5 0 53.6 0 23.7 24.1-.9 53.84-.9c29.7 0 53.84 24.6 53.84 53.6 0 29.9-24.14 54.4-53.84 54.4zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg>
            </a>
            <a href="${config.social.facebook}" aria-label="Facebook" target="_blank" rel="noopener me">
              <svg width="10" height="16" viewBox="0 0 320 512" fill="currentColor" aria-hidden="true"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/></svg>
            </a>
            <a href="${config.social.instagram}" aria-label="Instagram" target="_blank" rel="noopener me">
              <svg width="16" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg>
            </a>
          </div>
        </div>
      </div>
      <div class="foot-more" data-foot-more>
        ${MORE.map(([title, links]) => `<details open><summary>${title}</summary><p>${links.map(([t, h]) => `<a href="${h}">${t}</a>`).join("")}</p></details>`).join("")}
      </div>
      <ul class="foot-creds" aria-label="Experience, partnerships and certifications">
        <li><img src="/images/zoho-partner-badge.png" alt="Zoho Authorized Partner" width="150" height="42" loading="lazy"></li>
        <li><b>${config.stats.projectsDelivered}</b><span>Projects delivered</span></li>
        <li><b>Since ${config.stats.founded}</b><span>Implementing systems</span></li>
        <li><b>Zoho Emerging Partner, Lebanon</b><a href="https://www.zoho.com/partners/awards.html" target="_blank" rel="noopener">Zoho Partner Awards 2024</a></li>
        <li><b>ISO 27001:2022</b><span>Information security</span></li>
        <li><b>ISO 9001:2015</b><span>Quality management</span></li>
      </ul>
      <div class="foot-bottom">
        <a class="foot-brand" href="/"><img src="/images/logo-mark.png" alt="" width="28" height="31" loading="lazy">CSP4TECH</a>
        <span>&copy; ${config.stats.founded} CSP4TECH. All rights reserved. <a href="/privacy-policy">Privacy Policy</a> <a href="/terms">Terms of Use</a></span>
      </div>
    </div>
  </footer>
  <a class="wa-float" href="https://wa.me/${config.whatsapp}" aria-label="Chat on WhatsApp" target="_blank" rel="noopener">
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none"><path d="M16 3C9 3 3.3 8.7 3.3 15.7c0 2.5.7 4.8 1.9 6.8L3 29l6.7-2.1c1.9 1 4.1 1.6 6.3 1.6 7 0 12.7-5.7 12.7-12.7C28.7 8.7 23 3 16 3z" fill="#fff"/><path d="M16 4.3C9.7 4.3 4.6 9.4 4.6 15.7c0 2.3.7 4.4 1.8 6.2l-1.2 4.4 4.5-1.2c1.7 1 3.7 1.6 5.8 1.6 6.3 0 11.4-5.1 11.4-11.4S22.3 4.3 16 4.3z" fill="#25D366"/><path d="M21.6 18.5c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-2-1.8-2.3-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6 0-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4z" fill="#fff"/></svg>
  </a>
  <button type="button" class="back-to-top" aria-label="Back to top">
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 15V5M10 5L4 11M10 5l6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
  </button>
  <script src="/js/main.js" defer></script>`;
}

// Search-engine verification meta tags. Each is emitted only when its value is
// filled in, so the site never ships an empty or placeholder tag.
function verificationTags() {
  const out = [];
  if (config.seo && config.seo.googleSiteVerification) {
    out.push(`<meta name="google-site-verification" content="${esc(config.seo.googleSiteVerification)}">`);
  }
  if (config.seo && config.seo.bingSiteVerification) {
    out.push(`<meta name="msvalidate.01" content="${esc(config.seo.bingSiteVerification)}">`);
  }
  return out.join("\n");
}

// Analytics, also opt-in: nothing loads until an ID is configured, so the site
// stays script-free (and cookie-banner-free) by default. Note that
// vercel.json's `script-src 'self'` must be widened for whichever provider is
// switched on, or the browser will refuse to run the script.
function analyticsTags() {
  if (!config.seo) return "";
  // PostHog runs next to whichever provider below is on, from our own file.
  const posthog = config.seo.posthog.token ? `<script src="/js/posthog.js" defer></script>\n` : "";
  if (config.seo.plausibleDomain) {
    return posthog + `<script defer data-domain="${esc(config.seo.plausibleDomain)}" src="https://plausible.io/js/script.js"></script>`;
  }
  if (config.seo.googleTagId) {
    const id = esc(config.seo.googleTagId);
    return posthog + `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');</script>`;
  }
  return posthog;
}


// The contact form as a dialog, rendered on every page except the two where
// it would be redundant. Field NAMES are identical to the inline form on the
// contact page because Zoho keys on the label; the element IDs are prefixed
// so the two forms can never collide if both ever appear on one page.
//
// It is a real form with a real action: if JavaScript never runs, the dialog
// stays hidden and the triggers remain ordinary links to /contact-us.
function contactModal(path) {
  if (path === "/contact-us" || path === "/thank-you") return "";
  // Left-hand "why us" panel: real numbers and real client logos only - no
  // testimonial until a client has given us one in their own words.
  const pickFiles = config.contactModalClients || [];
  const picks = pickFiles
    .map((f) => config.trustedByClients.find((c) => c.file === f))
    .filter(Boolean);
  const markets = ["Saudi Arabia", "UAE", "Qatar", "Kuwait", "Iraq", "Lebanon", "Egypt", "Morocco"];
  return `
  <div class="cm-overlay" data-contact-modal hidden>
    <div class="cm-panel cm-split" role="dialog" aria-modal="true" aria-labelledby="cmTitle" aria-describedby="cmLead">
      <button type="button" class="cm-close" data-close-contact aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      <aside class="cm-why">
        <span class="cm-pill">Why businesses choose ${config.siteName}</span>
        <p class="cm-why-title">Systems set up around the way your business works, by a team that is easy to reach.</p>
        <ul class="cm-markets" aria-label="Where we work">
          ${markets.map((m) => `<li>${m}</li>`).join("")}
        </ul>
        <div class="cm-stats">
          <div><strong>${config.stats.founded}</strong><span>Implementing since</span></div>
          <div><strong>${config.stats.projectsDelivered}</strong><span>Projects delivered</span></div>
          <div><strong>3</strong><span>Platforms: Zoho, Odoo, Microsoft</span></div>
        </div>
        <p class="cm-why-kicker">Selected clients we work with</p>
        <ul class="cm-clients">
          ${picks.map((c) => `<li><img src="/images/clients/${c.file}" alt=""${sizeAttrs(`clients/${c.file}`)} loading="lazy"><span>${c.name}</span></li>`).join("")}
        </ul>
        <p class="cm-offices">Lebanon, Saudi Arabia, the UAE and the MENA region &middot; Arabic and English</p>
      </aside>
      <div class="cm-form">
      <h2 id="cmTitle">Let's talk about your business requirements</h2>
      <p id="cmLead" class="cm-lead">Tell us what you are trying to solve. A real person reads every message and replies within one business day, with no obligation.</p>
      <form data-contact-form novalidate action="/api/lead" method="POST" accept-charset="UTF-8">
        <input type="text" name="aG9uZXlwb3Q" value="" style="display:none;" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="visually-hidden" aria-hidden="true">
          <label for="cmWebsite">Leave this field blank</label>
          <input type="text" id="cmWebsite" name="website" tabindex="-1" autocomplete="off">
        </div>
        <input type="hidden" name="t" data-form-loaded-at value="">
        <fieldset class="cm-type">
          <legend>I would like to</legend>
          <label><input type="radio" name="Request Type" value="Consultation" checked><span>Get a free consultation</span></label>
          <label><input type="radio" name="Request Type" value="Demo"><span>Book a demo</span></label>
          <label><input type="radio" name="Request Type" value="Quote"><span>Request a quote</span></label>
        </fieldset>
        <div class="form-grid-2">
          <div class="form-row"><label for="cmFirstName">First name *</label><input id="cmFirstName" name="First Name" type="text" autocomplete="given-name" required></div>
          <div class="form-row"><label for="cmLastName">Last name *</label><input id="cmLastName" name="Last Name" type="text" autocomplete="family-name" required></div>
        </div>
        <div class="form-grid-2">
          <div class="form-row"><label for="cmEmail">Work email *</label><input id="cmEmail" name="Email" type="email" autocomplete="email" required></div>
          <div class="form-row"><label for="cmPhone">Phone (with country code) *</label><input id="cmPhone" name="Phone" type="tel" autocomplete="tel" required></div>
        </div>
        <div class="form-row">
          <label for="cmCompany">Company name *</label>
          <input id="cmCompany" name="Company" type="text" autocomplete="organization" required>
        </div>
        <div class="form-row">
          <label for="cmMessage">What are you interested in, and what are you trying to solve? *</label>
          <textarea id="cmMessage" name="Description" rows="4" required
            placeholder="What you need - ERP, CRM, accounting, HR, a custom app or AI, or not sure yet - and the problem you want solved."></textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-block">Send message</button>
        <p data-form-status class="cm-status"></p>
        <p class="cm-alt">Prefer to talk? <a href="https://wa.me/${config.whatsapp}" target="_blank" rel="noopener">WhatsApp ${config.phone.display}</a></p>
      </form>
      </div>
    </div>
  </div>`;
}

function page({ title, description, path, bodyHtml, products, extraHead = "", robots = "index, follow", ogImage = "/images/og-banner.jpg", ogAlt = "" }) {
  path = cleanPath(path);
  title = TITLES[path.replace(/(.)\/$/, "$1")] || title;
  description = DESCS[path.replace(/(.)\/$/, "$1")] || description;
  // Google shows the site name above every result, so a long title drops the
  // trailing brand rather than getting cut off mid-keyword.
  if (title.length > 54 && / \| CSP4TECH$/.test(title)) title = title.replace(/ \| CSP4TECH$/, "");
  return cleanHtml(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${config.domain}${path}">
${alternates(path, config.domain)}
<!-- The logo mark is 192x214. Google wants a SQUARE icon and will skip or
     awkwardly crop one that is not, which is why these are generated padded
     to a square rather than pointing straight at the mark. -->
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192">
<link rel="icon" href="/icon-512.png" type="image/png" sizes="512x512">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="robots" content="${robots}">
<meta property="og:site_name" content="${config.siteName}">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${config.domain}${path}">
<meta property="og:image" content="${config.domain}${ogImage}">
<meta name="twitter:card" content="summary_large_image">${ogAlt ? `
<meta property="og:image:alt" content="${esc(ogAlt)}">` : ""}
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:site" content="@csp4tech">
<meta name="twitter:image" content="${config.domain}${ogImage}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&display=swap" rel="stylesheet">
<script src="/js/theme.js"></script>
<link rel="stylesheet" href="/css/style.css">
${verificationTags()}
${organizationSchema()}
${extraHead}
${analyticsTags()}
</head>
<body>
${header(products, path)}
<main>
${bodyHtml}
</main>
${footer(path)}
${contactModal(path)}
</body>
</html>`);
}

module.exports = { page, groupByCategory };
