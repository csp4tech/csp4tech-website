const config = require("../data/config");

// About Us, rebuilt Dec 2026. Section order follows the owner's reference
// (hero, intro, differentiators, stats, journey, vision/mission, founder
// message, FAQ, CTA); all wording and design are CSP4TECH's own.

const FAQS = [
  {
    q: "Which platforms does CSP4TECH implement?",
    a: "Zoho is our core expertise. As a Zoho Authorized Partner, we implement more than 55 Zoho applications, including CRM, Books, People, Creator and Zoho One. Where a business is better served by another platform, we also implement Odoo and Microsoft Dynamics 365 Business Central.",
  },
  {
    q: "Where is CSP4TECH based?",
    a: "Our head office is in Beirut, Lebanon, with offices in Riyadh and Noida. We also work with companies in the UAE and across the Middle East and North Africa.",
  },
  {
    q: "Can you deliver projects and training in Arabic?",
    a: "Yes. Every engagement, including user training, is delivered in Arabic or English, and we configure full Arabic and right-to-left support wherever your team needs it.",
  },
  {
    q: "Does your setup cover local tax and compliance rules?",
    a: "Absolutely. We configure Lebanese VAT, NSSF, Ministry of Finance reporting and USD/LBP accounting, as well as Saudi ZATCA e-invoicing, so your system is compliant from day one.",
  },
  {
    q: "What support do you provide after go-live?",
    a: "We train your team, support the launch closely, and remain your partner for enhancements, new automations and additional applications as your business grows.",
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
  { when: String(config.stats.founded), icon: "flag", title: "Founded in Lebanon", text: "CSP4TECH is established in Beirut with a clear purpose: to deliver Zoho implementation and support grounded in a real understanding of how local businesses operate." },
  { when: "Partnership", icon: "badge", title: "Zoho Authorized Partner", text: "Our certified consultants across CRM, Books, People and Creator earn CSP4TECH recognition as a Zoho Authorized Partner." },
  { when: "Growth", icon: "globe", title: "Expanding across the MENA region", text: "A new office in Riyadh and our work in the UAE, supported by a delivery centre in Noida, extend our reach across the Middle East and North Africa, from the Gulf and Iraq to Morocco." },
  { when: "More platforms", icon: "code", title: "Odoo and Business Central", text: "We broaden our offering beyond Zoho to include Odoo and Microsoft Dynamics 365 Business Central, giving every client the platform that best fits their operations." },
  { when: "Today", icon: "spark", title: "AI and automation", text: "Zia agents, AI assistants and custom applications now automate routine work, so our clients' teams can focus on growth." },
];

function about() {
  return `
  <section class="about-hero">
    <div class="hero-bg about-hero-bg" aria-hidden="true"><img src="/images/hero/about-network.svg" alt="" width="1600" height="820" fetchpriority="high" decoding="async"></div>
    <div class="container">
      <span class="about-eyebrow">About us</span>
      <h1>Making business software simple for every team we work with</h1>
      <p>CSP4TECH is a Zoho Authorized Partner headquartered in Beirut, with offices in Riyadh and Noida, and active in the UAE. We help organisations across the MENA region unify their operations on one connected platform.</p>
    </div>
  </section>

  <section>
    <div class="container about-intro">
      <span class="kicker">Who we are</span>
      <p class="about-statement">We partner with growing businesses to make their operations <strong>simpler, faster and better connected</strong>. Since ${config.stats.founded}, CSP4TECH has helped organisations move from spreadsheets and disconnected tools to <strong>Zoho, Odoo and Business Central systems their teams genuinely adopt</strong>, each one designed around real workflows, local regulations and long-term growth.</p>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="grid grid-3 about-pillars">
        <div class="about-pillar">
          <div class="icon">${ICONS.star}</div>
          <h2>How we stand out</h2>
          <p>Every engagement begins with understanding how your business truly operates. Pipelines, automations and reports are then tailored to your team rather than taken from a template, and delivered by consultants certified on the very applications they implement.</p>
        </div>
        <div class="about-pillar">
          <div class="icon">${ICONS.shake}</div>
          <h2>What we promise you</h2>
          <p>Expect clear plans, transparent advice and a team that is always within reach. We recommend only what serves your business, and when you need support, you speak directly with the specialists who built your system.</p>
        </div>
        <div class="about-pillar">
          <div class="icon">${ICONS.heart}</div>
          <h2>We live by our values</h2>
          <ul class="about-values">
            <li><strong>Ownership.</strong> We take full responsibility for every outcome.</li>
            <li><strong>Simplicity.</strong> We turn complex processes into clear systems.</li>
            <li><strong>Integrity.</strong> Honest advice guides every recommendation.</li>
            <li><strong>Growth.</strong> We keep learning so our clients stay ahead.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="about-stats-wrap">
    <div class="container">
      <div class="about-stats">
        <div><div class="about-stat-num">${config.stats.founded}</div><div class="about-stat-label">Year founded</div></div>
        <div><div class="about-stat-num">${config.stats.businessesServed}</div><div class="about-stat-label">Businesses served</div></div>
        <div><div class="about-stat-num">${config.stats.zohoAppsImplemented}</div><div class="about-stat-label">Zoho applications</div></div>
        <div><div class="about-stat-num">4</div><div class="about-stat-label">Regional offices</div></div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Our journey</span>
        <h2>From Lebanon to the whole region</h2>
      </div>
      <ol class="about-timeline"><span class="about-tl-progress" aria-hidden="true"></span>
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
        <h2>Your business is our priority. Technology is how we get you there.</h2>
        <div class="about-vm-card">
          <div class="icon">${ICONS.eye}</div>
          <div><h3>Our vision</h3><p>To be the most trusted digital transformation partner in the MENA region, recognised for systems that deliver measurable results and support that is always within reach.</p></div>
        </div>
        <div class="about-vm-card">
          <div class="icon">${ICONS.target}</div>
          <div><h3>Our mission</h3><p>To equip growing organisations with enterprise-grade business software, implemented with care, delivered in Arabic or English, and supported by a team that understands their market.</p></div>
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
          <a href="${config.founderLinkedin}" target="_blank" rel="noopener">LinkedIn</a>
        </div>
        <div class="about-founder-msg">
          <span class="kicker">A message from our founder</span>
          <h2>Technology should simplify business, never complicate it</h2>
          <p>I founded CSP4TECH after meeting business after business that had invested in capable software, yet still relied on spreadsheets and scattered conversations to run their day. The technology was never the issue. What they lacked was a partner willing to understand their business first and implement the system properly.</p>
          <p>That conviction still guides everything we do. We listen before we build, we design around your people, and we remain by your side long after go-live. Whether you run a clinic in Beirut, a distribution company in Riyadh or a retail brand in Dubai, you receive the same commitment and a direct line to the team behind your system.</p>
          <p>Thank you for considering CSP4TECH. We look forward to growing together.</p>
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
        <div class="card"><img src="/images/zoho-partner-badge.png" alt="Zoho Authorized Partner badge" class="badge-img" width="600" height="167" loading="lazy"><h3>Zoho Authorized Partner</h3><p>Officially authorised by Zoho to implement, customise and support its full suite of business applications.</p></div>
        <div class="card"><div class="icon">${ICONS.badge}</div><h3>Certified consultants</h3><p>Specialists certified in Zoho CRM, Books, People and Creator, bringing proven expertise to every project.</p></div>
        <div class="card"><div class="icon">${ICONS.globe}</div><h3>${config.languages}</h3><p>Projects and training delivered in Arabic or English, with full Arabic and right-to-left support across your system.</p></div>
      </div>
    </div>
  </section>

  <section>
    <div class="container about-faq-wrap">
      <div class="section-head">
        <span class="kicker">FAQ</span>
        <h2>Got questions? We have the answers</h2>
      </div>
      <div class="faq">
        ${FAQS.map((f, i) => `<details${i === 0 ? " open" : ""}><summary><span><span class="about-faq-n">${String(i + 1).padStart(2, "0")}</span>${f.q}</span></summary><p>${f.a}</p></details>`).join("")}
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Grow across the region with us</h2>
        <p>Share your goals with our team and receive a clear, tailored implementation plan for your business.</p>
        <a href="/contact-us" class="btn btn-accent" data-open-contact>Get started</a>
      </div>
    </div>
  </section>`;
}

about.faqs = FAQS;
module.exports = about;
