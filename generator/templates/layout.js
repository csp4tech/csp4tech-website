const config = require("../data/config");
const { organizationSchema } = require("./schema");
const SECTIONS = require("../data/sections");
const INDUSTRIES = require("../data/industryHub");
const INDUSTRY_ICONS = require("../data/industryIcons");
const INTEGRATIONS = require("../data/integrationPages");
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

function megaMenu(products) {
  const groups = groupByCategory(products);
  return `
  <div class="nav-item has-mega">
    <a href="/zoho-products/" class="nav-link" aria-haspopup="true">Zoho Products <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></a>
    <div class="mega-menu">
      ${groups
        .map(
          (g) => `
      <div class="mega-col">
        <p class="mega-col-title">${g.category}</p>
        ${g.items.map((p) => `<a href="/zoho-products/${p.slug}">${p.logo ? `<img src="/images/logos/${p.logo}" alt="" width="16" height="16" class="nav-app-icon" loading="lazy" decoding="async">` : ""}${p.name}</a>`).join("")}
      </div>`
        )
        .join("")}
      <div class="mega-cta">
        <span style="font-size:.85rem;color:var(--color-ink-soft)">55+ Zoho apps, one local implementation partner.</span>
        <a href="/zoho-products/" class="btn btn-ghost btn-sm">Browse all products</a>
      </div>
    </div>
  </div>`;
}

// Mega menu for a hub section (Solutions, AI & Apps). Reads the same
// generator/data/sections.js the build does, so the nav can never drift out of
// step with the pages that actually exist.
function sectionMegaMenu(section) {
  return `
  <div class="nav-item has-mega">
    <a href="${section.base}" class="nav-link" aria-haspopup="true">${section.navLabel} <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></a>
    <div class="mega-menu" style="width:min(540px,92vw);grid-template-columns:repeat(${section.groups.length},minmax(0,1fr));gap:18px 24px;">
      ${section.groups
        .map(
          (g) => `
      <div class="mega-col">
        <p class="mega-col-title">${g.heading}</p>
        ${g.slugs
          .map((slug) => {
            const e = section.entries.find((x) => x.slug === slug);
            return e ? `<a href="${section.base}${e.slug}">${e.kicker}</a>` : "";
          })
          .join("")}
      </div>`
        )
        .join("")}
      <div class="mega-cta">
        <span style="font-size:.85rem;color:var(--color-ink-soft)">${section.navCta}</span>
        <a href="${section.base}" class="btn btn-ghost btn-sm">See all ${section.label.toLowerCase()}</a>
      </div>
    </div>
  </div>`;
}

// Industries mega menu: the 19 industries in three columns. Business types
// are one click further, on each industry page.
function industriesMegaMenu() {
  // Every industry with its business types underneath (owner's request,
  // Dec 2026). CSS columns keep groups together; the panel scrolls.
  const total = INDUSTRIES.reduce((n, i) => n + i.businesses.length, 0);
  return `
  <div class="nav-item has-mega">
    <a href="/industries/" class="nav-link" aria-haspopup="true">Industries <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></a>
    <div class="mega-menu mega-industries">
      <div class="ind-menu-cols">
        ${INDUSTRIES.map(
          (i) => `
        <div class="ind-menu-group">
          <a class="ind-menu-title" href="/industries/${i.slug}"><span class="ind-menu-ico" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${INDUSTRY_ICONS[i.slug] || ""}</svg></span>${i.name}</a>
          ${i.businesses.map((b) => `<a class="ind-menu-sub" href="/industries/${i.slug}/${b.slug}">${b.name}</a>`).join("")}
        </div>`
        ).join("")}
      </div>
      <div class="mega-cta">
        <span style="font-size:.85rem;color:var(--color-ink-soft)">Zoho CRM dashboards for ${total} types of business, in ${INDUSTRIES.length} industries.</span>
        <a href="/industries/" class="btn btn-ghost btn-sm">See all industries</a>
      </div>
    </div>
  </div>`;
}

function mobileIndustries() {
  return `
    <details>
      <summary>Industries</summary>
      <div>
        ${INDUSTRIES.map((i) => `<a href="/industries/${i.slug}">${i.name}</a>`).join("")}
        <a href="/industries/"><strong>All industries</strong></a>
      </div>
    </details>`;
}

function mobileSectionGroup(section, title) {
  const body = section.groups
    .map(
      (g) => `<p class="mn-sub">${g.heading}</p>${g.slugs
        .map((slug) => {
          const e = section.entries.find((x) => x.slug === slug);
          return e ? `<a href="${section.base}${e.slug}">${e.kicker}</a>` : "";
        })
        .join("")}`
    )
    .join("");
  return `
    <details>
      <summary>${title || section.navLabel}</summary>
      <div>${body}<a href="${section.base}" class="mn-all">All ${section.label.toLowerCase()} →</a></div>
    </details>`;
}

function mobileProductGroup(products) {
  const body = groupByCategory(products)
    .map(
      (g) => `<p class="mn-sub">${g.category}</p>${g.items
        .map((p) => `<a href="/zoho-products/${p.slug}">${p.logo ? `<img src="/images/logos/${p.logo}" alt="" width="16" height="16" class="nav-app-icon" loading="lazy" decoding="async">` : ""}${p.name}</a>`)
        .join("")}`
    )
    .join("");
  return `
    <details>
      <summary>Zoho Products</summary>
      <div>${body}<a href="/zoho-products/" class="mn-all">All Zoho products →</a></div>
    </details>`;
}

function header(products, activePath) {
  return `
  <header class="site-header">
    <div class="container">
      <a href="/" class="brand"><img src="/images/logo-mark.png" alt="" class="brand-mark" width="31" height="34"> CSP4TECH</a>
      <nav class="primary-nav" aria-label="Primary">
        <ul>
          <li>${sectionMegaMenu(SECTIONS.find((s) => s.key === "services"))}</li>
          <li>${megaMenu(products)}</li>
          ${SECTIONS.filter((s) => s.key !== "services" && s.key !== "lebanon")
            .map((section) => `<li>${sectionMegaMenu(section)}</li>${section.key === "solutions" ? `<li>${industriesMegaMenu()}</li>` : ""}`)
            .join("")}
          <li class="nav-item"><a href="/about" class="nav-link${activePath === "/about" ? " is-active" : ""}">About Us</a></li>
          <li class="nav-item has-mega">
            <a href="#" class="nav-link" aria-haspopup="true">More <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></a>
            <div class="mega-menu" style="grid-template-columns:1fr;width:230px;padding:12px;">
              <div class="mega-col" style="grid-column:1/-1;">
                <a href="/zoho-suites">Zoho Suites</a>
                <a href="/integrations/">Integrations</a>
                <a href="/compare/">Compare Zoho</a>
                <a href="/odoo/">Odoo</a>
                <a href="/platforms/">Other Platforms</a>
                <a href="/case-studies/">Case Studies</a>
                <a href="/blog/">Blog</a>
                <a href="/faq">FAQ</a>
                <a href="/glossary">Glossary</a>
                <a href="/contact-us">Contact Us</a>
              </div>
            </div>
          </li>
        </ul>
      </nav>
      <div class="header-actions">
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
    ${mobileSectionGroup(SECTIONS.find((s) => s.key === "services"))}
    ${mobileProductGroup(products)}
    ${mobileSectionGroup(SECTIONS.find((s) => s.key === "solutions"))}
    ${mobileIndustries()}
    ${mobileSectionGroup(SECTIONS.find((s) => s.key === "aiApps"))}
    ${mobileSectionGroup(SECTIONS.find((s) => s.key === "markets"))}
    <details>
      <summary>Company</summary>
      <div>
        <a href="/about">About Us</a>
        <a href="/case-studies/">Case Studies</a>
        <a href="/blog/">Blog</a>
        <a href="/faq">FAQ</a>
        <p class="mn-sub">Compare &amp; plan</p>
        <a href="/zoho-suites">Zoho Suites</a>
        <a href="/integrations/">Integrations</a>
        <a href="/compare/">Compare</a>
        <a href="/platforms/">Other Platforms</a>
      </div>
    </details>
    <a href="/contact-us">Contact Us</a>
    <button type="button" class="mn-theme" data-theme-toggle aria-label="Switch to dark mode">
      <span class="mn-theme-label"><span class="tt-moon-label">Dark mode</span><span class="tt-sun-label">Light mode</span></span>
      <svg class="tt-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
      <svg class="tt-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    </button>
    <a href="/contact-us" class="btn btn-outline-brand btn-block" style="margin-top:16px;" data-open-contact data-contact-mode="demo">Request a Demo or Quote</a>
    <a href="/get-started" class="btn btn-primary btn-block" style="margin-top:10px;">Start Free Trial</a>
  </div>`;
}

// Small inline flags for the office cards. Simplified on purpose: they are
// 28x20 icons, so national emblems are reduced to shapes that still read
// correctly at that size, and no external image or emoji font is needed.
const FLAGS = {
  lb: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="30" height="5" fill="#ED1C24"/><rect y="15" width="30" height="5" fill="#ED1C24"/><path d="M15 6.2l-3.6 6h2.1l-1.6 2.3h6.2l-1.6-2.3h2.1z" fill="#00A651"/><rect x="14.5" y="14.3" width="1" height="1.4" fill="#00A651"/></svg>',
  sa: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#006C35"/><path d="M8 7.2h14M9.5 9.2h11" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/><path d="M8 13.4h12.5l1.5-.8" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round"/></svg>',
  in: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#FF9933"/><rect y="13.33" width="30" height="6.67" fill="#138808"/><circle cx="15" cy="10" r="2.4" fill="none" stroke="#000080" stroke-width=".8"/><circle cx="15" cy="10" r=".5" fill="#000080"/></svg>',
  kw: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#007A3D"/><rect y="13.33" width="30" height="6.67" fill="#CE1126"/><path d="M0 0l7.5 6.67v6.66L0 20z" fill="#000"/></svg>',
  bh: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#CE1126"/><path d="M0 0h7.5l3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2H0z" fill="#fff"/></svg>',
  iq: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#CE1126"/><rect y="13.33" width="30" height="6.67" fill="#000"/><path d="M10 11.6h10" stroke="#007A3D" stroke-width="1.4" stroke-linecap="round"/></svg>',
  qa: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#8A1538"/><path d="M0 0h8l3 1.1-3 1.1 3 1.1-3 1.1 3 1.1-3 1.1 3 1.1-3 1.1 3 1.1-3 1.1 3 1.1-3 1.1 3 1.1-3 1.1 3 1.1-3 1.1 3 1.1-3 1.1H0z" fill="#fff"/></svg>',
  ma: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#C1272D"/><polygon points="15.00,5.80 16.14,8.84 19.37,8.98 16.84,11.00 17.70,14.12 15.00,12.33 12.30,14.12 13.16,11.00 10.63,8.98 13.86,8.84" fill="none" stroke="#006233" stroke-width=".9"/></svg>',
  om: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#DB161B"/><rect x="9" width="21" height="6.67" fill="#fff"/><rect x="9" y="13.33" width="21" height="6.67" fill="#008000"/></svg>',
  ng: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#008751"/><rect x="20" width="10" height="20" fill="#008751"/></svg>',
  ly: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#000"/><rect width="30" height="5" fill="#E70013"/><rect y="15" width="30" height="5" fill="#239E46"/><circle cx="14.2" cy="10" r="2.6" fill="#fff"/><circle cx="15" cy="10" r="2.1" fill="#000"/><polygon points="17.40,8.70 17.72,9.56 18.64,9.60 17.92,10.17 18.16,11.05 17.40,10.55 16.64,11.05 16.88,10.17 16.16,9.60 17.08,9.56" fill="#fff"/></svg>',
  jo: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#000"/><rect y="13.33" width="30" height="6.67" fill="#007A3D"/><path d="M0 0l13 10L0 20z" fill="#CE1126"/><polygon points="4.60,8.40 4.99,9.46 6.12,9.51 5.24,10.21 5.54,11.29 4.60,10.67 3.66,11.29 3.96,10.21 3.08,9.51 4.21,9.46" fill="#fff"/></svg>',
  eg: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#CE1126"/><rect y="13.33" width="30" height="6.67" fill="#000"/><path d="M15 7.6l1.5 1.2v2.4L15 12.4l-1.5-1.2V8.8z" fill="#C09300"/></svg>',
  tn: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#E70013"/><circle cx="15" cy="10" r="5" fill="#fff"/><circle cx="14.4" cy="10" r="3.7" fill="#E70013"/><circle cx="15.4" cy="10" r="3" fill="#fff"/><polygon points="14.00,10.00 15.29,9.56 15.31,8.19 16.13,9.29 17.44,8.88 16.65,10.00 17.44,11.12 16.13,10.71 15.31,11.81 15.29,10.44" fill="#E70013"/></svg>',
  dz: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="15" height="20" fill="#006233"/><circle cx="15" cy="10" r="5" fill="#D21034"/><circle cx="16.2" cy="10" r="4" fill="#fff"/><polygon points="15.70,10.00 16.99,9.56 17.01,8.19 17.83,9.29 19.14,8.88 18.35,10.00 19.14,11.12 17.83,10.71 17.01,11.81 16.99,10.44" fill="#D21034"/></svg>',
  ae: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#00732F"/><rect y="13.33" width="30" height="6.67" fill="#000"/><rect width="8" height="20" fill="#FF0000"/></svg>',
  sy: '<svg class="fo-flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#007A3D"/><rect y="13.33" width="30" height="6.67" fill="#000"/><polygon points="9.00,8.10 9.47,9.35 10.81,9.41 9.76,10.25 10.12,11.54 9.00,10.80 7.88,11.54 8.24,10.25 7.19,9.41 8.53,9.35" fill="#CE1126"/><polygon points="15.00,8.10 15.47,9.35 16.81,9.41 15.76,10.25 16.12,11.54 15.00,10.80 13.88,11.54 14.24,10.25 13.19,9.41 14.53,9.35" fill="#CE1126"/><polygon points="21.00,8.10 21.47,9.35 22.81,9.41 21.76,10.25 22.12,11.54 21.00,10.80 19.88,11.54 20.24,10.25 19.19,9.41 20.53,9.35" fill="#CE1126"/></svg>',
};

// A labelled row of footer links. Used for the services and per-market rows.
// Every entry must resolve to a real page — a chip pointing nowhere is a
// broken link, and a row of chips pointing at interchangeable pages is the
// doorway pattern search engines demote.
function footerChipRow(heading, blurb, items) {
  if (!items || !items.length) return "";
  return `
      <div class="footer-chips">
        <h2 class="footer-col-title">${heading}</h2>
        ${blurb ? `<p class="footer-chips-note">${blurb}</p>` : ""}
        <div class="footer-chip-grid">
          ${items.map((i) => `<a href="${i.href}">${i.label}</a>`).join("")}
        </div>
      </div>`;
}

function footer(products) {
  const groups = groupByCategory(products).slice(0, 3);
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">CSP4TECH</div>
          <p style="color:#9C9AC4;font-size:0.88rem;max-width:280px;">${config.tagline}. End-to-end Zoho consulting — implementation, migration, integrations and ongoing support — for businesses across ${config.regions.line}.</p>
          <div class="social-row" style="margin-top:16px;">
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
          <img src="/images/zoho-partner-badge.png" alt="Zoho Authorized Partner badge" class="footer-badge" style="margin-top:18px;" width="220" height="61">
          <a class="footer-award" href="https://www.zoho.com/partners/awards.html" target="_blank" rel="noopener" aria-label="Zoho Partner Awards: CSP4TECH, Zoho Emerging Partner, Lebanon">
            <span class="fa-logo"><img src="/images/zoho-logo.png" alt="Zoho" width="54" height="20" loading="lazy" decoding="async"></span>
            <span class="fa-text"><span class="fa-kick"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>Zoho Partner Awards</span><strong>Zoho Emerging Partner</strong><span class="fa-sub">Lebanon</span></span>
          </a>
        </div>
        ${groups
          .map(
            (g) => `
        <div>
          <h2 class="footer-col-title">${g.category}</h2>
          ${g.items
            .slice(0, 6)
            .map((p) => `<a href="/zoho-products/${p.slug}">${p.logo ? `<img src="/images/logos/${p.logo}" alt="" width="14" height="14" class="footer-app-icon" loading="lazy" decoding="async">` : ""}${p.name}</a>`)
            .join("")}
        </div>`
          )
          .join("")}
        <div>
          <h2 class="footer-col-title">Company</h2>
          <a href="/about">About Us</a>
          <a href="/services">Services</a>
          <a href="/blog/">Blog</a>
          <a href="/contact-us">Contact Us</a>
          <a href="/solutions/">Solutions</a>
          <a href="/solutions/">ERP in Lebanon</a>
          <a href="/solutions/crm-software-lebanon">CRM in Lebanon</a>
          <a href="/case-studies/">Case studies</a>
          <a href="/faq">FAQ</a>
          <a href="/industries/">Industries</a>
          <a href="/integrations/">Integrations</a>
          <a href="/glossary">Glossary</a>
          <a href="/ai-apps/">AI &amp; Apps</a>
          <a href="/zoho-suites">Zoho Suites</a>
          <a href="/compare/">Compare</a>
                <a href="/platforms/">Other Platforms</a>
        </div>
        <!-- The grid is four columns wide and Company is the fifth block, so it
             wraps to a second row and used to leave three cells empty. This
             fills them. It spans those three cells on desktop and the full
             width once the grid drops to two columns. -->
        <div class="footer-cta">
          <div class="fcta-text">
            <span class="fcta-eyebrow">Free consultation</span>
            <h2>Not sure where to start?</h2>
            <p>Share how your business operates today, and our consultants will recommend the platform and applications that fit your goals, along with a clear plan to get there.</p>
            <ul class="fcta-points">
              <li>Expert advice on Zoho, Odoo and Business Central</li>
              <li>A tailored roadmap for your business</li>
              <li>In Arabic or English, at no cost</li>
            </ul>
          </div>
          <div class="fcta-actions">
            <a href="/contact-us" class="fcta-btn fcta-btn-primary" data-open-contact>Book a free consultation</a>
            <a href="https://wa.me/${config.whatsapp}?text=${encodeURIComponent("Hello CSP4TECH, I'd like a free consultation.")}" class="fcta-btn fcta-btn-ghost" target="_blank" rel="noopener">Chat on WhatsApp</a>
            <span class="fcta-note">We reply within one business day.</span>
          </div>
        </div>
      </div>

      <!-- "Talk to the office nearest you": one card per office, each with its
           own flag, address, contact links, a WhatsApp shortcut and a
           directions link. Only the Beirut card shows a phone number (owner's
           instruction, Dec 2026); the others keep email and WhatsApp.
           The open/closed pill is filled in by main.js from the Beirut clock;
           without JS it shows the plain hours line instead. -->
      <div class="footer-offices">
        <div class="fo-head">
          <h2 class="footer-col-title">Talk to the office nearest you</h2>
          <span class="fo-status" data-open-status data-hours="${config.hours}">${config.hours}</span>
        </div>
        <div class="fo-grid">
          ${[
            { flag: "lb", country: "Lebanon", city: "Beirut", tag: "Head office", line: config.address.lebanon, phone: true },
            { flag: "sa", country: "Saudi Arabia", city: "Riyadh", tag: "Gulf office", line: config.riyadh.line },
            { flag: "in", country: "India", city: "Noida", tag: "India office", line: config.noida.line },
          ]
            .map(
              (o) => `
          <div class="fo-card">
            <div class="fo-top">
              ${FLAGS[o.flag]}
              <div class="fo-title"><strong>${o.city}, ${o.country}</strong><span class="fo-tag">${o.tag}</span></div>
            </div>
            <p class="fo-addr">${o.line}</p>
            ${o.phone ? `<a class="fo-link" href="tel:+${config.phone.href}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>${config.phone.display}</a>` : ""}
            <a class="fo-link" href="mailto:${config.email}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>${config.email}</a>
            <div class="fo-actions">
              <a class="fo-btn fo-btn-wa" href="https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`Hello CSP4TECH, I'd like to talk to your ${o.city} team about Zoho.`)}" target="_blank" rel="noopener">WhatsApp</a>
              <a class="fo-btn" href="https://www.google.com/maps/search/?api=1&amp;query=${o.flag === "lb" ? `${config.geo.lat},${config.geo.lng}` : encodeURIComponent(o.line)}" target="_blank" rel="noopener">Directions</a>
            </div>
          </div>`
            )
            .join("")}
        </div>
        <!-- Key markets without an office: same card style as the offices,
             but no address or phone (owner's instruction: phone on Beirut
             only). "Country page" replaces Directions. -->
        <div class="fo-grid fo-grid-4">
          ${[
            { flag: "ae", country: "UAE", inText: "the UAE", href: "/markets/uae", tag: "UAE office", text: "Zoho setup, training and support for companies across the UAE." },
            { flag: "qa", country: "Qatar", href: "/markets/qatar" },
            { flag: "kw", country: "Kuwait", href: "/markets/kuwait" },
            { flag: "iq", country: "Iraq", href: "/markets/iraq" },
          ]
            .map(
              (o) => `
          <div class="fo-card">
            <div class="fo-top">
              ${FLAGS[o.flag]}
              <div class="fo-title"><strong>${o.country}</strong><span class="fo-tag">${o.tag || "Regional market"}</span></div>
            </div>
            <p class="fo-addr">${o.text || `Zoho setup, training and support for companies in ${o.inText || o.country}, from our Beirut and Riyadh teams.`}</p>
            <a class="fo-link" href="mailto:${config.email}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>${config.email}</a>
            <div class="fo-actions">
              <a class="fo-btn fo-btn-wa" href="https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`Hello CSP4TECH, I'm in ${o.country} and I'd like to talk about Zoho.`)}" target="_blank" rel="noopener">WhatsApp</a>
              <a class="fo-btn" href="${o.href}">Country page</a>
            </div>
          </div>`
            )
            .join("")}
        </div>
        <!-- Countries served without an office there. No phone or address on
             purpose: only Lebanon's number is shown (owner's instruction).
             A chip links to the country page where one exists. -->
        <div class="fo-countries">
          <h3 class="fo-countries-title">Also serving</h3>
          <div class="fo-country-grid">
            ${[
              { flag: "bh", name: "Bahrain", href: "/markets/bahrain" },
              { flag: "om", name: "Oman", href: "/markets/oman" },
              { flag: "jo", name: "Jordan", href: "/markets/jordan" },
              { flag: "eg", name: "Egypt", href: "/markets/egypt" },
              { flag: "ma", name: "Morocco", href: "/markets/morocco" },
              { flag: "tn", name: "Tunisia", href: "/markets/tunisia" },
              { flag: "dz", name: "Algeria", href: "/markets/algeria" },
              { flag: "ly", name: "Libya", href: "/markets/libya" },
              { flag: "ng", name: "Nigeria" },
              { flag: "sy", name: "Syria" },
            ]
              .map((c) => c.href
                ? `<a class="fo-country" href="${c.href}">${FLAGS[c.flag]}<span>${c.name}</span></a>`
                : `<span class="fo-country">${FLAGS[c.flag]}<span>${c.name}</span></span>`)
              .join("")}
          </div>
        </div>
        <div class="fo-meta">
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${config.hours}</span>
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>Serving ${config.regions.line}</span>
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>Support in ${config.languages}</span>
        </div>
      </div>

      <!-- Trust strip: only credentials CSP4TECH holds in its own name. -->
      <div class="footer-trust">
        <span class="ft-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z"/></svg>Zoho Authorized Partner</span>
        <a class="ft-pill" href="https://www.zoho.com/partners/awards.html" target="_blank" rel="noopener"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>Zoho Emerging Partner · Lebanon</a>
        <span class="ft-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>ISO 9001:2015 certified</span>
        <span class="ft-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>ISO 27001:2022 certified</span>
        <span class="ft-pill">${config.stats.zohoAppsImplemented} Zoho apps implemented</span>
        <span class="ft-pill">${config.stats.projectsDelivered} projects delivered</span>
        <span class="ft-pill">Since ${config.stats.founded}</span>
      </div>

      <!-- Services and per-market link rows. Every chip points at a page that
           genuinely exists and says something specific; none of this is a
           keyword list pointing at near-identical landing pages. -->
      ${footerChipRow(
        "Our services",
        "What CSP4TECH does, by discipline and by industry.",
        [
          ...SECTIONS.find((s) => s.key === "services").entries.map((e) => ({ label: e.kicker === "Audit and Repair" ? "Zoho audit and repair" : `Zoho ${e.kicker.toLowerCase()}`, href: `/services/${e.slug}` })),
          ...SECTIONS.find((s) => s.key === "aiApps").entries.map((e) => ({ label: e.kicker, href: `/ai-apps/${e.slug}` })),
          ...SECTIONS.find((s) => s.key === "solutions").entries.map((e) => ({ label: e.kicker, href: `/solutions/${e.slug}` })),
        ]
      )}
      ${footerChipRow(
        "Zoho CRM dashboards by industry",
        "A sample dashboard for each type of business, built inside Zoho CRM on your live data.",
        INDUSTRIES.map((i) => ({ label: i.name, href: `/industries/${i.slug}` }))
      )}
      ${footerChipRow(
        "Integrations",
        "How Zoho connects to the tools you already use.",
        INTEGRATIONS.map((i) => ({ label: i.name, href: `/integrations/${i.slug}` }))
      )}
      ${footerChipRow(
        "Zoho partner across Lebanon",
        "Our home market. Our Lebanon office is in Beirut Digital District — the other cities are served from it, which each page states plainly.",
        SECTIONS.find((s) => s.key === "lebanon").entries.map((e) => ({
          label: `Zoho Partner ${e.country}`,
          href: `/lebanon/${e.slug}`,
        }))
      )}
      ${footerChipRow(
        "Zoho partner by country",
        "Our offices are in Beirut, Riyadh and Noida. Each market page sets out the Zoho data centre, currency and working week that apply there.",
        SECTIONS.find((s) => s.key === "markets").entries.map((e) => ({
          label: `Zoho Partner ${e.country}`,
          href: `/markets/${e.slug}`,
        }))
      )}
      ${footerChipRow(
        "Software &amp; AI development by country",
        "Custom software, web and mobile apps and AI work, delivered into the same markets.",
        SECTIONS.find((s) => s.key === "markets").entries.map((e) => ({
          label: `Software &amp; AI ${e.country}`,
          href: `/markets/${e.slug}#software`,
        }))
      )}

      <div class="footer-bottom">
        <span>&copy; ${new Date().getFullYear()} CSP4TECH. All rights reserved.</span>
        <span><a href="/privacy-policy">Privacy Policy</a> · <a href="/terms">Terms of Use</a></span>
        <span>Offices in Beirut, Riyadh, the UAE and Noida</span>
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
  if (config.seo.plausibleDomain) {
    return `<script defer data-domain="${esc(config.seo.plausibleDomain)}" src="https://plausible.io/js/script.js"></script>`;
  }
  if (config.seo.googleTagId) {
    const id = esc(config.seo.googleTagId);
    return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');</script>`;
  }
  return "";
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
  const markets = ["Lebanon", "Saudi Arabia", "UAE", "Iraq", "Qatar", "Kuwait"];
  return `
  <div class="cm-overlay" data-contact-modal hidden>
    <div class="cm-panel cm-split" role="dialog" aria-modal="true" aria-labelledby="cmTitle" aria-describedby="cmLead">
      <button type="button" class="cm-close" data-close-contact aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      <aside class="cm-why">
        <span class="cm-pill">Why businesses choose ${config.siteName}</span>
        <p class="cm-why-title">Zoho built around how your business really works, by a team that picks up the phone.</p>
        <ul class="cm-markets" aria-label="Where we work">
          ${markets.map((m) => `<li>${m}</li>`).join("")}
        </ul>
        <div class="cm-stats">
          <div><strong>${config.stats.founded}</strong><span>Implementing Zoho since</span></div>
          <div><strong>${config.stats.projectsDelivered}</strong><span>Projects delivered</span></div>
          <div><strong>${config.stats.zohoAppsImplemented}</strong><span>Zoho apps we implement</span></div>
        </div>
        <p class="cm-why-kicker">Selected clients we work with</p>
        <ul class="cm-clients">
          ${picks.map((c) => `<li><img src="/images/clients/${c.file}" alt=""${sizeAttrs(`clients/${c.file}`)} loading="lazy"><span>${c.name}</span></li>`).join("")}
        </ul>
        <p class="cm-offices">Offices in Beirut, Riyadh, the UAE and Noida &middot; Arabic and English</p>
      </aside>
      <div class="cm-form">
      <img src="/images/zoho-partner-badge.png" alt="Zoho Authorized Partner" class="cm-badge" width="150" height="42">
      <h2 id="cmTitle">Let's talk about your project</h2>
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
            placeholder="Which Zoho apps you have in mind - CRM, Books, People, Zoho One, a custom Creator app, or not sure yet - and the problem you want solved."></textarea>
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
${footer(products)}
${contactModal(path)}
</body>
</html>`);
}

module.exports = { page, groupByCategory };
