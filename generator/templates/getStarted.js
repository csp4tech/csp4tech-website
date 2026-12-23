// /get-started — every Zoho app CSP4TECH can start a free trial for, with
// CSP4TECH's own partner sign-up links so new accounts are mapped to us.
const products = require("../data/products");
const signup = require("../data/zohoSignup");
const config = require("../data/config");

const EXTRA = {
  marketingautomation: { logo: "marketingautomation.svg", name: "Zoho Marketing Automation", tagline: "Journeys, lead scoring and campaigns across email, SMS and social." },
  survey: { logo: "survey.svg", name: "Zoho Survey", tagline: "Customer and staff surveys with live results and reports." },
  pagesense: { logo: "pagesense.svg", name: "Zoho PageSense", tagline: "Heatmaps, A/B tests and funnels to improve your website." },
  sites: { logo: "sites.svg", name: "Zoho Sites", tagline: "Build a business website without writing code." },
  sprints: { logo: "sprints.svg", name: "Zoho Sprints", tagline: "Agile boards, sprints and backlogs for product teams." },
  vault: { logo: "vault.svg", name: "Zoho Vault", tagline: "Shared password manager for teams, with access control." },
};

const GROUPS = [
  { key: "sales", label: "Sales & Marketing", slugs: ["crm", "crmplus", "bigin", "salesiq", "forms", "contracts", "campaigns", "marketingautomation", "social", "survey", "pagesense", "sites"] },
  { key: "finance", label: "Finance & Operations", slugs: ["books", "inventory", "billing", "expense", "checkout", "commerce", "financeplus"] },
  { key: "hr", label: "HR & Payroll", slugs: ["people", "payroll", "recruit", "workerly", "peopleplus"] },
  { key: "service", label: "Customer Service", slugs: ["desk", "assist", "lens", "fsm"] },
  { key: "work", label: "Projects & Collaboration", slugs: ["projects", "sprints", "workdrive", "cliq", "meeting", "sign", "notebook", "vault", "directory"] },
  { key: "data", label: "Apps, Data & Automation", slugs: ["creator", "analytics", "flow"] },
];
const TINT = { sales: "#E42527", finance: "#089949", hr: "#F9B21D", service: "#226DB4", work: "#7A4FD1", data: "#0E8A7E" };

const ext = 'target="_blank" rel="noopener"';
const arrow = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

function app(slug, group) {
  const p = products.find((x) => x.slug === slug) || {};
  const e = EXTRA[slug] || {};
  const name = p.name || e.name;
  const tagline = p.tagline || e.tagline;
  const url = signup.url(slug);
  if (!name || !url) return "";
  const short = name.replace(/^Zoho\s+/, "");
  const logo = p.logo || e.logo;
  const icon = logo
    ? `<img src="/images/logos/${logo}" alt="" width="40" height="40" loading="lazy">`
    : `<span class="gs-mono" style="--t:${TINT[group]}">${short.replace(/[^A-Za-z]/g, "").slice(0, 2)}</span>`;
  return `
        <article class="gs-app" data-gs-group="${group}" data-gs-name="${name.toLowerCase()}">
          <div class="gs-app-head">${icon}<h3>${name}</h3></div>
          <p>${tagline}</p>
          <div class="gs-app-actions">
            <a href="${url}" class="btn btn-primary btn-sm" ${ext} aria-label="Start a free trial of ${name} (opens Zoho sign-up)">Start free trial ${arrow}</a>
            ${p.slug ? `<a href="/zoho-products/${p.slug}" class="gs-more">Learn more</a>` : ""}
          </div>
        </article>`;
}

const faqs = [
  { q: "What happens after I click Start free trial?", a: "Zoho's official sign-up page opens in a new tab. You enter your name, email and company, and your trial account is ready in a few minutes. Because the account is linked to CSP4TECH, our team can help you set it up; you can also message us on WhatsApp at any time." },
  { q: "Is the trial really free?", a: "Yes. It is Zoho's own free trial, created on Zoho's sign-up page. Zoho shows you the trial terms when you sign up, and you can decide later whether to continue on a paid plan." },
  { q: "What does it mean that my account is linked to CSP4TECH?", a: "When you sign up through the buttons on this page, Zoho records CSP4TECH as your Zoho partner. That lets our team help you set up, configure and support your account, and lets Zoho involve us if you need help. You still own your account and your data." },
  { q: "I already have a Zoho account. Can I still work with you?", a: "Yes. Contact us and we will guide you through linking your existing account to CSP4TECH as your partner, without losing any data." },
  { q: "Which app should I start with?", a: "If you want sales, finance, HR and support working together, Zoho One is usually the best start. If you only need one area, start with that app, for example Zoho CRM for sales or Zoho Books for accounting. If you are not sure, request a demo and we will recommend the right setup." },
  { q: "Will you help me set it up?", a: "Yes. Implementation, data migration, integrations and training in Arabic or English are what we do. Start the trial, then request a demo or message us on WhatsApp and we will plan the setup with you." },
];

const ONE_APPS = [["crm", "CRM"], ["books", "Books"], ["inventory", "Inventory"], ["people", "People"], ["desk", "Desk"], ["analytics", "Analytics"], ["creator", "Creator"], ["commerce", "Commerce"], ["salesiq", "SalesIQ"], ["recruit", "Recruit"], ["payroll", "Payroll"], ["forms", "Forms"]];

// "What do you want to do?" picker: plain needs mapped to one app each.
const PICKS = [
  { need: "Run the whole company on one system", app: "one", group: null, why: "All 45+ Zoho apps under one licence, connected from day one.", best: true },
  { need: "Track leads, quotes and sales", app: "crm", group: "sales", why: "Every lead and deal in one place, with follow-ups so no customer is forgotten." },
  { need: "Send invoices and do my accounting", app: "books", group: "finance", why: "Invoices, expenses, banks and VAT, ready for your accountant." },
  { need: "Manage stock and orders", app: "inventory", group: "finance", why: "Stock in every warehouse, purchase orders and reorder alerts." },
  { need: "Run HR, attendance and payroll", app: "people", group: "hr", why: "Employee records, leave and attendance, with Zoho Payroll in the Gulf." },
  { need: "Answer customer support requests", app: "desk", group: "service", why: "Email, WhatsApp and phone requests as tickets, each with an owner." },
];
function pick(k) {
  const p = products.find((x) => x.slug === k.app) || {};
  const name = p.name || "Zoho One";
  const url = signup.url(k.app);
  return `
        <article class="gs-pick-card${k.best ? " is-best" : ""}">
          ${k.best ? '<span class="gs-pick-flag">Most complete</span>' : ""}
          <h3>${k.need}</h3>
          <div class="gs-pick-app"><img src="/images/logos/${k.app}.png" alt="" width="32" height="32" loading="lazy"><span><small>We recommend</small><b>${name}</b></span></div>
          <p>${k.why}</p>
          <div class="gs-pick-actions">
            <a href="${url}" class="btn btn-primary btn-sm" ${ext} aria-label="Start a free trial of ${name} (opens Zoho sign-up)">Start free trial ${arrow}</a>
            ${k.group ? `<button type="button" class="gs-pick-more" data-gs-jump="${k.group}">See similar apps</button>` : `<a href="/zoho-products/one" class="gs-pick-more">What's included</a>`}
          </div>
        </article>`;
}

module.exports = function getStarted() {
  const one = signup.url("one");
  return `
  <section class="gs-hero gs-hero-short">
    <div class="container">
      <h1>Try Zoho free. <em>We help you set it up.</em></h1>
      <p class="lead">Sign up on Zoho in two minutes. Our team helps you start, in Arabic or English.</p>
      <div class="gs-hero-cta">
        <a href="${one}" class="btn btn-primary btn-lg" ${ext} aria-label="Start a free trial of Zoho One (opens Zoho sign-up)">Start free trial ${arrow}</a>
        <a href="#what-do-you-need" class="btn btn-outline-brand btn-lg">Choose one app</a>
      </div>
      <ul class="gs-trust">
        <li><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Free trial</li>
        <li><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Official Zoho sign-up</li>
        <li><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Setup help included</li>
      </ul>
    </div>
  </section>

  <section class="gs-one-wrap">
    <div class="container">
      <div class="gs-one">
        <div class="gs-one-main">
          <div class="gs-one-badge"><img src="/images/logos/one.png" alt="" width="56" height="56"><span>Everything in one licence</span></div>
          <h2>Zoho One</h2>
          <p>The whole Zoho suite under one licence: 45+ apps for sales, marketing, finance, HR, customer service and operations, all sharing the same data and users.</p>
          <ul class="gs-one-list">
            <li>CRM, Books, Inventory, People, Desk and Projects in one account</li>
            <li>One login, one admin panel, one set of users</li>
            <li>Apps connected out of the box, so data flows between teams</li>
          </ul>
          <div class="gs-one-actions">
            <a href="${one}" class="btn btn-accent" ${ext}>Start Zoho One free trial ${arrow}</a>
            <a href="/zoho-products/one" class="btn btn-ghost-light">What's in Zoho One</a>
          </div>
        </div>
        <div class="gs-one-side" data-one>
          <div class="gs-one-apps" role="group" aria-label="Some of the apps included in Zoho One">
            ${ONE_APPS.map(([slug, n], i) => {
              const pr = products.find((x) => x.slug === slug) || {};
              return `<button type="button" class="${i === 0 ? "is-on" : ""}" data-one-app data-name="Zoho ${n}" data-text="${(pr.tagline || "").replace(/"/g, "&quot;")}" data-href="/zoho-products/${slug}" data-logo="/images/logos/${slug}.png" aria-pressed="${i === 0}"><img src="/images/logos/${slug}.png" alt="" width="34" height="34" loading="lazy"><i>${n}</i></button>`;
            }).join("")}
          </div>
          <div class="gs-one-info" aria-live="polite">
            <img src="/images/logos/crm.png" alt="" width="36" height="36" data-one-logo>
            <div>
              <b data-one-name>Zoho CRM</b>
              <p data-one-text>${((products.find((x) => x.slug === "crm") || {}).tagline) || ""}</p>
            </div>
            <a class="gs-one-incl" href="/zoho-products/crm" data-one-link>Learn more</a>
          </div>
          <p class="gs-one-hint">Tap an app to see what it does. All of them come with Zoho One.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="gs-pick-sec" id="what-do-you-need">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Or start smaller</span>
        <h2>What do you want to do?</h2>
        <p>Choose the closest match. We show you the Zoho app that fits best.</p>
      </div>
      <div class="gs-pick">
        ${PICKS.map(pick).join("")}
      </div>
    </div>
  </section>

  <section class="gs-apps-sec" id="all-apps">
    <div class="container">
      <div class="gs-apps-head">
        <div>
          <h2>All Zoho apps</h2>
          <p>Already know the app you want? Find it here. Each button opens Zoho's sign-up page.</p>
        </div>
        <label class="gs-search"><span class="sr-only">Search Zoho apps</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input type="search" placeholder="Search apps, e.g. Books" data-gs-search>
        </label>
      </div>
      <div class="gs-filters" role="group" aria-label="Filter by department">
        <button type="button" class="is-active" data-gs-filter="all">All apps</button>
        ${GROUPS.map((g) => `<button type="button" data-gs-filter="${g.key}">${g.label}</button>`).join("")}
      </div>
      ${GROUPS.map((g) => `
      <div class="gs-group" data-gs-section="${g.key}">
        <h3 class="gs-group-title">${g.label}</h3>
        <div class="gs-grid">${g.slugs.map((s) => app(s, g.key)).join("")}
        </div>
      </div>`).join("")}
      <p class="gs-empty" data-gs-empty hidden>No app matches that search. <a href="/contact-us" data-open-contact data-contact-mode="demo">Ask us which app fits</a>.</p>
      <div class="gs-help">
        <div>
          <h3>Not sure which one to pick?</h3>
          <p>Tell us what your business does and we will recommend the right app, free. We can also set up apps not listed here, such as Zoho Mail, Workplace or Bookings.</p>
        </div>
        <div class="gs-help-actions">
          <a href="https://wa.me/${config.whatsapp}?text=${encodeURIComponent("Hello CSP4TECH, which Zoho app should I start with?")}" class="btn btn-whatsapp" target="_blank" rel="noopener">Ask us on WhatsApp</a>
          <a href="/contact-us" class="btn btn-outline-brand" data-open-contact data-contact-mode="demo">Book a free call</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container faq">
      <div class="section-head"><h2>Questions about starting a trial</h2></div>
      ${faqs.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Prefer to see it first?</h2>
        <p>Book a live demo on your own use case, or ask for a quote for the full setup.</p>
        <div class="hero-actions" style="margin-bottom:0;">
          <a href="/contact-us" class="btn btn-primary" data-open-contact data-contact-mode="demo">Request a Demo</a>
        </div>
      </div>
    </div>
  </section>`;
};
module.exports.faqs = faqs;

// "Get Started" buttons for every Zoho product page. With a partner sign-up
// link: free trial on Zoho (mapped to CSP4TECH). Without one: the CRM form.
module.exports.getStartedCta = function (product, onDark) {
  const url = signup.url(product.slug);
  const short = product.name.replace(/^Zoho\s+/, "");
  const demo = `<a href="/contact-us" class="btn ${onDark ? "btn-ghost-light" : "btn-outline-brand"}" data-open-contact data-contact-mode="demo">Request a Demo</a>`;
  if (url) {
    return `<a href="${url}" class="btn ${onDark ? "btn-accent" : "btn-primary"} gs-cta" ${ext} aria-label="Get started: start a free trial of ${product.name} (opens Zoho sign-up)">Get Started: Free ${short} Trial ${arrow}</a>${demo}`;
  }
  return `<a href="/contact-us" class="btn ${onDark ? "btn-accent" : "btn-primary"}" data-open-contact data-contact-mode="demo">Get Started with ${short}</a><a href="/get-started" class="btn ${onDark ? "btn-ghost-light" : "btn-outline-brand"}">See free trials</a>`;
};
