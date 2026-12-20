const config = require("../data/config");

// About Us, rebuilt Dec 2026. Section order follows the owner's reference
// (hero, intro, differentiators, stats, journey, vision/mission, founder
// message, FAQ, CTA); all wording and design are CSP4TECH's own.

const FAQS = [
  {
    q: "Which platforms does CSP4TECH implement?",
    a: "Zoho is our core: we are a Zoho Premium Partner and implement more than 55 Zoho apps, from CRM and Books to People, Creator and Zoho One. We also implement Odoo and Microsoft Dynamics 365 Business Central when they fit a client better.",
  },
  {
    q: "Where are your offices?",
    a: "Our head office is in Beirut, Lebanon. We also have offices in Riyadh, the UAE and Noida, and we work with clients across the Gulf, Iraq and North Africa.",
  },
  {
    q: "Which languages do you work in?",
    a: "Our team works with clients and trains their staff in Arabic or English, and we set up Zoho with full Arabic and right-to-left support where it is needed.",
  },
  {
    q: "Do you handle local tax and accounting rules?",
    a: "Yes. We set up Lebanese VAT, NSSF, Ministry of Finance reporting and USD/LBP accounts, and Saudi ZATCA e-invoicing, so the system matches how your accountant actually works.",
  },
  {
    q: "What happens after go-live?",
    a: "We train your team, support the launch, and stay available for changes, new automations and new apps as your business grows.",
  },
];

const ic = (path) =>
  `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;

const ICONS = {
  star: ic('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'),
  shake: ic('<path d="M20 12v8H4v-8"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>'),
  heart: ic('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>'),
  flag: ic('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>'),
  badge: ic('<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>'),
  globe: ic('<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
  code: ic('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'),
  spark: ic('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>'),
  eye: ic('<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'),
  target: ic('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'),
};

const JOURNEY = [
  { when: String(config.stats.founded), icon: "flag", title: "Founded in Beirut", text: "CSP4TECH starts with one goal: give Lebanese businesses Zoho implementation and support from people who understand how they work." },
  { when: "Partnership", icon: "badge", title: "Zoho Premium Partner", text: "Certified consultants across CRM, Books, People and Creator, recognised by Zoho as a Premium Partner." },
  { when: "Growth", icon: "globe", title: "Expanding across the MENA region", text: "Offices in Riyadh and the UAE, plus a delivery team in Noida, let us serve clients across the Middle East and North Africa, from the Gulf and Iraq to Morocco." },
  { when: "More platforms", icon: "code", title: "Odoo and Business Central", text: "Alongside Zoho, we now implement Odoo and Microsoft Dynamics 365 Business Central for companies that need them." },
  { when: "Today", icon: "spark", title: "AI and automation", text: "Zia agents, AI assistants and custom apps that take repetitive work off our clients' teams." },
];

function about() {
  return `
  <section class="about-hero">
    <div class="hero-bg" aria-hidden="true">
      <picture>
        <source type="image/webp" sizes="100vw" srcset="/images/hero/hero-bg-1000.webp 1000w, /images/hero/hero-bg-1600.webp 1600w">
        <img src="/images/hero/hero-bg-1600.jpg" alt="" width="1600" height="900" sizes="100vw" srcset="/images/hero/hero-bg-1000.jpg 1000w, /images/hero/hero-bg-1600.jpg 1600w" fetchpriority="high" decoding="async">
      </picture>
    </div>
    <div class="container">
      <span class="about-eyebrow">About us</span>
      <h1>Making business software simple for every team we work with</h1>
      <p>A Zoho Premium Partner headquartered in Beirut, with offices in Riyadh, the UAE and Noida, helping companies across the MENA region run on one connected system.</p>
    </div>
  </section>

  <section>
    <div class="container about-intro">
      <span class="kicker">Who we are</span>
      <p class="about-statement">We're the partner that makes your business <strong>simpler, faster and better connected</strong>. Since ${config.stats.founded}, CSP4TECH has helped companies replace spreadsheets and disconnected tools with <strong>Zoho, Odoo and Business Central systems their teams actually use</strong>, set up around real workflows, local rules and the way people already work.</p>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="grid grid-3 about-pillars">
        <div class="about-pillar">
          <div class="icon">${ICONS.star}</div>
          <h2>How we stand out</h2>
          <p>We start with how your business runs, then build the system around it. Every pipeline, automation and report is configured for your team, not copied from a template, and our consultants are certified on the apps they set up.</p>
        </div>
        <div class="about-pillar">
          <div class="icon">${ICONS.shake}</div>
          <h2>What we promise you</h2>
          <p>Clear plans, honest advice and a team that picks up the phone. If a Zoho app is not the right fit, we will say so, and when something needs fixing you talk to the people who built it.</p>
        </div>
        <div class="about-pillar">
          <div class="icon">${ICONS.heart}</div>
          <h2>The values we work by</h2>
          <p>Ownership of every project we take on, simplicity over complexity, respect for our clients' time and budget, and steady learning so we stay ahead of the platforms we implement.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="about-stats-wrap">
    <div class="container">
      <div class="about-stats">
        <div><div class="about-stat-num">${config.stats.founded}</div><div class="about-stat-label">Founded in Beirut</div></div>
        <div><div class="about-stat-num">${config.stats.businessesServed}</div><div class="about-stat-label">Businesses onboarded</div></div>
        <div><div class="about-stat-num">${config.stats.zohoAppsImplemented}</div><div class="about-stat-label">Zoho apps we implement</div></div>
        <div><div class="about-stat-num">4</div><div class="about-stat-label">Offices across the region</div></div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Our journey</span>
        <h2>From a Beirut team to a regional partner</h2>
      </div>
      <ol class="about-timeline">
        ${JOURNEY.map(
          (j) => `
        <li>
          <div class="about-tl-dot">${ICONS[j.icon]}</div>
          <div class="about-tl-body">
            <span class="about-tl-when">${j.when}</span>
            <h3>${j.title}</h3>
            <p>${j.text}</p>
          </div>
        </li>`
        ).join("")}
      </ol>
    </div>
  </section>

  <section class="section-alt">
    <div class="container two-col about-vm">
      <div>
        <span class="kicker">Vision and mission</span>
        <h2>Your business is our priority</h2>
        <div class="about-vm-card">
          <div class="icon">${ICONS.eye}</div>
          <div><h3>Our vision</h3><p>To be the most trusted business-software partner in the region, known for systems that work and support that answers.</p></div>
        </div>
        <div class="about-vm-card">
          <div class="icon">${ICONS.target}</div>
          <div><h3>Our mission</h3><p>To give growing companies enterprise-grade tools without an enterprise-size budget, delivered in Arabic or English by a team that understands their market.</p></div>
        </div>
      </div>
      <div class="about-vm-media">
        <img src="/images/illustrations/about.svg" alt="Illustration of a team working together" width="889" height="880" loading="lazy">
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="about-founder">
        <div class="about-founder-card">
          <picture class="about-founder-photo"><source type="image/webp" srcset="/images/team/mohamad-zeib.webp"><img src="/images/team/mohamad-zeib.jpg" alt="Mohamad Zeib, Founder and Managing Director of CSP4TECH" width="560" height="700" loading="lazy" decoding="async"></picture>
          <strong>Mohamad Zeib</strong>
          <span>Founder &amp; Managing Director</span>
          <a href="${config.social.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        </div>
        <div class="about-founder-msg">
          <span class="kicker">A message from our founder</span>
          <h2>Technology should make work easier, not harder</h2>
          <p>I started CSP4TECH because I kept meeting businesses that had bought good software and still ran on spreadsheets and WhatsApp threads. The tools were never the problem. What was missing was a partner who would take the time to understand the business and set the system up properly.</p>
          <p>That is still how we work. We listen first, we build around your team, and we stay with you after go-live. Whether you are a clinic in Beirut, a distributor in Riyadh or a retailer in Dubai, you get the same care and the same direct line to the people doing the work.</p>
          <p class="about-sign">Mohamad Zeib<br><span>Founder &amp; Managing Director, CSP4TECH</span></p>
        </div>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Credentials</span>
        <h2>Certified, and held to a real quality standard</h2>
      </div>
      <div class="grid grid-3">
        <div class="card"><img src="/images/zoho-partner-badge.png" alt="Zoho Premium Partner badge" class="badge-img" width="600" height="167" loading="lazy"><h3>Zoho Premium Partner</h3><p>Officially certified to implement, customize and support the Zoho product suite.</p></div>
        <div class="card"><div class="icon">${ICONS.badge}</div><h3>Certified consultants</h3><p>Certified across Zoho CRM, Books, People and Creator, not generalists learning on your project.</p></div>
        <div class="card"><div class="icon">${ICONS.globe}</div><h3>${config.languages}</h3><p>We work and train in Arabic or English, with full Arabic and right-to-left support in the system.</p></div>
      </div>
    </div>
  </section>

  <section>
    <div class="container about-faq-wrap">
      <div class="section-head">
        <span class="kicker">FAQ</span>
        <h2>Got questions? We have answers</h2>
      </div>
      <div class="faq">
        ${FAQS.map((f, i) => `<details${i === 0 ? " open" : ""}><summary><span><span class="about-faq-n">${String(i + 1).padStart(2, "0")}</span>${f.q}</span></summary><p>${f.a}</p></details>`).join("")}
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Grow with a partner that picks up the phone</h2>
        <p>Tell us about your business and we will put together a clear implementation plan.</p>
        <a href="/contact-us" class="btn btn-accent" data-open-contact>Get started</a>
      </div>
    </div>
  </section>`;
}

about.faqs = FAQS;
module.exports = about;
