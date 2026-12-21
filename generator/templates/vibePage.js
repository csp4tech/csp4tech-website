// Vibe in Zoho CRM (Dec 2026). Facts from Zoho's own Vibe page and
// announcements (zoho.com/crm/customization/vibe.html): mini-apps from plain
// prompts, published as Web Tabs, metadata-only to the AI, live data at run
// time within each user's permissions, Professional edition and above plus
// Zoho One and CRM Plus, phased rollout by data centre. All illustrations are
// sample data and labelled as such. Wording and design are our own.

const svg = (d, w = 20) =>
  `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const SPARK = '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/>';

const FAQS = [
  { q: "What is Vibe in Zoho CRM?", a: "Vibe is an AI feature inside Zoho CRM that builds mini-apps, such as dashboards, trackers, leaderboards and internal tools, from a plain-language description. No coding is needed." },
  { q: "Which Zoho CRM editions include Vibe?", a: "According to Zoho, Vibe is available from the Professional edition upward, and in Zoho One and Zoho CRM Plus. Zoho is rolling it out in phases by data centre, so we confirm availability for your account." },
  { q: "Is my customer data sent to the AI?", a: "No. Zoho states that only metadata, such as module names and field structures, is shared with the AI to build the app. Published apps read your live CRM data at run time, inside Zoho CRM." },
  { q: "Who can see the apps we build?", a: "Each published app becomes a Web Tab in Zoho CRM. You choose which profiles can access it, and the app only shows the records each user is already allowed to see." },
  { q: "Can an app use data from more than one module?", a: "Yes. A Vibe app can combine data from several CRM modules, for example deals, contacts and products in one view." },
  { q: "Can we change an app after it is built?", a: "Yes. You can select a section of the app and describe the change you want, without starting again from scratch." },
  { q: "Who can build apps with Vibe?", a: "Users whose profile has the Manage Extensibility permission can see and use Vibe. We help you decide who should build, and we can build the first apps for you." },
];

const INDUSTRIES = [
  {
    k: "realestate", name: "Real estate", prompt: "Build a quick lead import tool for agents on site visits: name, phone, budget, area and property type, saved straight to Leads.",
    app: `<div class="vb-app-h"><b>Quick lead capture</b><span>Agents · mobile</span></div>
          <div class="vb-form"><div><small>Full name</small><span>Karim Nassar</span></div><div><small>Phone</small><span>+961 70 123 456</span></div><div><small>Budget</small><span>$350,000</span></div><div><small>Area</small><span>Achrafieh</span></div><div class="vb-wide"><small>Property type</small><span class="vb-chips"><em class="on">Apartment</em><em>Villa</em><em>Office</em></span></div><button type="button" tabindex="-1">Save to Leads</button></div>
          <div class="vb-list"><small>Captured today</small><div><b>Maya Haddad</b><span>Jounieh · $280K</span></div><div><b>Elie Saad</b><span>Badaro · $420K</span></div></div>`,
  },
  {
    k: "healthcare", name: "Healthcare", prompt: "Create a patient check-in and bed availability tracker for our clinic, grouped by ward.",
    app: `<div class="vb-app-h"><b>Check-in &amp; beds</b><span>Today</span></div>
          <div class="vb-kpis"><div><small>Checked in</small><b>38</b></div><div><small>Waiting</small><b>6</b></div><div><small>Beds free</small><b>11</b></div></div>
          ${["Ward A", "Ward B", "Ward C"].map((w, i) => `<div class="vb-ward"><small>${w}</small><div>${Array.from({ length: 10 }, (_, j) => `<i class="${(j * 3 + i * 5) % 7 < 4 ? "busy" : "free"}"></i>`).join("")}</div></div>`).join("")}
          <div class="vb-legend"><span><i class="busy"></i>Occupied</span><span><i class="free"></i>Available</span></div>`,
  },
  {
    k: "manufacturing", name: "Manufacturing", prompt: "Build a product sales and inventory tracker that shows units sold this month and flags low stock.",
    app: `<div class="vb-app-h"><b>Sales &amp; inventory</b><span>December</span></div>
          <table class="vb-table"><thead><tr><th>Product</th><th>Sold</th><th>Stock</th><th></th></tr></thead><tbody>
          ${[["Steel frame S-20", 420, 82], ["Aluminium panel A4", 310, 46], ["Glass unit G2", 260, 14], ["Hinge kit H1", 980, 9]].map(([n, s, st]) => `<tr><td>${n}</td><td>${s}</td><td><u><i style="width:${st}%" class="${st < 20 ? "low" : ""}"></i></u></td><td>${st < 20 ? '<em class="vb-low">Low</em>' : '<em class="vb-ok">OK</em>'}</td></tr>`).join("")}
          </tbody></table>`,
  },
  {
    k: "hospitality", name: "Hospitality", prompt: "Make a hotel operations board with room availability by floor and today's check-ins and check-outs.",
    app: `<div class="vb-app-h"><b>Rooms today</b><span>14 check-ins · 9 check-outs</span></div>
          ${[3, 2, 1].map((f) => `<div class="vb-floor"><small>Floor ${f}</small><div>${Array.from({ length: 8 }, (_, j) => { const st = ["free", "busy", "clean", "busy", "free", "busy", "busy", "clean"][(j + f) % 8]; return `<span class="vb-room ${st}">${f}0${j + 1}</span>`; }).join("")}</div></div>`).join("")}
          <div class="vb-legend"><span><i class="free"></i>Available</span><span><i class="busy"></i>Occupied</span><span><i class="clean"></i>Cleaning</span></div>`,
  },
  {
    k: "automotive", name: "Automotive", prompt: "Build a monthly deal closure dashboard for our showroom: cars sold, revenue and top salespeople.",
    app: `<div class="vb-app-h"><b>Deal closures</b><span>This month</span></div>
          <div class="vb-kpis"><div><small>Cars sold</small><b>64</b></div><div><small>Revenue</small><b>$2.1M</b></div><div><small>Avg. days to close</small><b>11</b></div></div>
          <div class="vb-chart"><div class="vb-ch"><b>Cars sold vs target</b><span><i class="l1"></i>Sold <i class="l2"></i>Target</span></div><svg viewBox="-40 -8 496 148" style="width:100%;height:auto;display:block"><line x1="0" x2="440" y1="120.0" y2="120.0" stroke="#EEF0F5"/><text x="-8" y="124.0" text-anchor="end" font-size="11" fill="#9CA3AF">0</text><line x1="0" x2="440" y1="90.0" y2="90.0" stroke="#EEF0F5"/><text x="-8" y="94.0" text-anchor="end" font-size="11" fill="#9CA3AF">20</text><line x1="0" x2="440" y1="60.0" y2="60.0" stroke="#EEF0F5"/><text x="-8" y="64.0" text-anchor="end" font-size="11" fill="#9CA3AF">40</text><line x1="0" x2="440" y1="30.0" y2="30.0" stroke="#EEF0F5"/><text x="-8" y="34.0" text-anchor="end" font-size="11" fill="#9CA3AF">60</text><line x1="0" x2="440" y1="0.0" y2="0.0" stroke="#EEF0F5"/><text x="-8" y="4.0" text-anchor="end" font-size="11" fill="#9CA3AF">80</text><rect x="0.0" y="57.0" width="31.4" height="63.0" rx="3" fill="#9CC3BC"/><rect x="57.6" y="37.5" width="31.4" height="82.5" rx="3" fill="#9CC3BC"/><rect x="131.0" y="48.0" width="31.4" height="72.0" rx="3" fill="#9CC3BC"/><rect x="204.3" y="28.5" width="31.4" height="91.5" rx="3" fill="#9CC3BC"/><rect x="277.6" y="33.0" width="31.4" height="87.0" rx="3" fill="#9CC3BC"/><rect x="351.0" y="12.0" width="31.4" height="108.0" rx="3" fill="#9CC3BC"/><rect x="408.6" y="24.0" width="31.4" height="96.0" rx="3" fill="#3F7F76"/><polyline points="0.0,45.0 73.3,42.0 146.7,39.0 220.0,36.0 293.3,33.0 366.7,30.0 440.0,27.0" fill="none" stroke="#64748B" stroke-width="1.6" stroke-dasharray="5 4"/><text x="0.0" y="136" text-anchor="middle" font-size="11" fill="#9CA3AF">Jun</text><text x="73.3" y="136" text-anchor="middle" font-size="11" fill="#9CA3AF">Jul</text><text x="146.7" y="136" text-anchor="middle" font-size="11" fill="#9CA3AF">Aug</text><text x="220.0" y="136" text-anchor="middle" font-size="11" fill="#9CA3AF">Sep</text><text x="293.3" y="136" text-anchor="middle" font-size="11" fill="#9CA3AF">Oct</text><text x="366.7" y="136" text-anchor="middle" font-size="11" fill="#9CA3AF">Nov</text><text x="440.0" y="136" text-anchor="middle" font-size="11" fill="#9CA3AF">Dec</text></svg></div>
          <table class="vb-table vb-mt"><thead><tr><th>Salesperson</th><th>Cars</th><th>Revenue</th><th>Target</th></tr></thead><tbody><tr><td>Georges A.</td><td>14</td><td><b>$462K</b></td><td><em class="vb-ok">117%</em></td></tr><tr><td>Rania M.</td><td>11</td><td><b>$371K</b></td><td><em class="vb-ok">102%</em></td></tr><tr><td>Fadi N.</td><td>9</td><td><b>$298K</b></td><td><em class="vb-low">86%</em></td></tr></tbody></table>`,
  },
  {
    k: "education", name: "Education", prompt: "Create a student application tracker with stages from enquiry to enrolment and missing documents.",
    app: `<div class="vb-app-h"><b>Applications</b><span>Fall intake</span></div>
          <div class="vb-kanban">${[["Enquiry", ["Sara K.", "Omar T."]], ["Documents", ["Lea H.", "Ali R."]], ["Interview", ["Nour F."]], ["Enrolled", ["Jad M.", "Tia S."]]].map(([st, ps]) => `<div><small>${st}</small>${ps.map((p, i) => `<span>${p}${st === "Documents" && i === 0 ? "<em>ID missing</em>" : ""}</span>`).join("")}</div>`).join("")}</div>`,
  },
];

const WHY = [
  ["<path d=\"M3 10.5L12 3l9 7.5V21H3z\"/>", "Lives inside Zoho CRM", "Every app you build opens as a tab in Zoho CRM, so your team never has to leave the CRM or learn another tool."],
  ["<ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5\"/><path d=\"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"/>", "Uses your existing data", "Apps read the modules and records you already have. There is nothing to export, copy or sync to another system."],
  ["<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/>", "Combines several modules", "One app can bring together deals, contacts, products or any custom module into a single, focused view."],
  ["<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/>", "Edit as you go", "Select any part of an app and describe the change. Vibe updates that section without rebuilding everything."],
  ["<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18\"/><path d=\"M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18\"/>", "Build in your language", "Vibe accepts prompts in multiple languages, so your team can describe what they need in the language they are most comfortable with."],
  ["<path d=\"M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z\"/><path d=\"M9 12l2 2 4-4\"/>", "Secure by design", "Only metadata such as module and field names goes to the AI. Apps run inside Zoho CRM and respect each user's permissions."],
];

const STEPS = [
  ["Describe", "Write what you need in plain words, for example a dashboard, tracker or form, and which data it should use."],
  ["Review and refine", "Vibe generates a working app on your live data. Select any section and ask for changes until it fits."],
  ["Publish as a tab", "Publish the app and it appears as a Web Tab in Zoho CRM's navigation."],
  ["Control access", "Choose which profiles can open the app. Each user only sees the records they are allowed to see."],
];

module.exports = function vibePage() {
  return `
  <section class="vb-hero">
    <div class="container vb-hero-grid">
      <div>
        <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/zoho-products/">Zoho Products</a><span>/</span><a href="/zoho-products/crm">Zoho CRM</a><span>/</span>Vibe</p>
        <span class="vb-badge">${svg(SPARK, 14)} New in Zoho CRM</span>
        <h1>Vibe in Zoho CRM</h1>
        <p class="vb-sub">Turn your ideas into CRM apps, just by describing them</p>
        <p class="vb-lead">Dashboards, trackers, leaderboards and internal tools, built in minutes from a simple prompt and running on your live Zoho CRM data. No code, no developers, no waiting.</p>
        <div class="vb-cta">
          <a href="/contact-us" class="btn btn-primary" data-open-contact>Book a Vibe demo</a>
          <a href="/zoho-products/crm" class="btn btn-ghost">Explore Zoho CRM</a>
        </div>
        <ul class="cz-hero-trust"><li>Professional edition and above</li><li>Zoho One &amp; CRM Plus</li><li>Set up by a Zoho Authorized Partner</li></ul>
      </div>
      <figure class="vb-video">
        <video class="vb-video-el" autoplay muted loop playsinline preload="metadata" poster="/images/hero/vibe-demo-poster.webp" width="1280" height="800" aria-label="Demo: Vibe builds a sales performance dashboard inside Zoho CRM from a typed prompt, then publishes it as a tab">
          <source src="/images/hero/vibe-demo.mp4" type="video/mp4">
          <source src="/images/hero/vibe-demo.webm" type="video/webm">
        </video>
        <figcaption>Demonstration with sample data</figcaption>
      </figure>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">What is Vibe?</span>
        <h2>Your own app builder, inside Zoho CRM</h2>
        <p>Vibe is an AI feature in Zoho CRM that turns a plain-language description into a working mini-app. It is ideal for the views and tools every team wants but that never justified a development project.</p>
      </div>
      <div class="vb-three">
        <div class="vb-step-card"><span class="vb-num">1</span><h3>You describe it</h3><p>"A tracker of quotes waiting for approval, grouped by sales rep."</p></div>
        <div class="vb-step-card"><span class="vb-num">2</span><h3>Vibe builds it</h3><p>A working app on your real CRM data, ready to review and adjust.</p></div>
        <div class="vb-step-card"><span class="vb-num">3</span><h3>Your team uses it</h3><p>Published as a tab in Zoho CRM for the people who need it.</p></div>
      </div>
    </div>
  </section>

  <section class="section-alt vb-showcase">
    <div class="container">
      <div class="section-head">
        <span class="kicker">See Vibe in action</span>
        <h2>One prompt, one app, for every industry</h2>
        <p>Choose an industry to see the kind of app a single prompt can create.</p>
      </div>
      <div class="vb-tabs" role="tablist" aria-label="Vibe examples by industry">
        ${INDUSTRIES.map((x, i) => `<button type="button" role="tab" class="vb-tab${i === 0 ? " is-active" : ""}" id="vb-tab-${x.k}" aria-controls="vb-panel-${x.k}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${x.name}</button>`).join("")}
      </div>
      ${INDUSTRIES.map((x, i) => `
      <div class="vb-panel${i === 0 ? " is-active" : ""}" role="tabpanel" id="vb-panel-${x.k}" aria-labelledby="vb-tab-${x.k}">
        <div class="vb-panel-prompt"><small>Prompt</small><p>${svg(SPARK, 16)}<span>${x.prompt}</span></p><small class="vb-out">Result →</small></div>
        <div class="vb-panel-app"><div class="vb-bar"><span></span><span></span><span></span><b>Zoho CRM · ${x.name}</b><em>Sample data</em></div><div class="vb-app">${x.app}</div></div>
      </div>`).join("")}
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker">Why teams use Vibe</span>
        <h2>Built on Zoho CRM, with Zoho CRM</h2>
      </div>
      <div class="vb-why">${WHY.map(([d, t, p]) => `<div class="vb-why-card"><div class="cz-ic">${svg(d)}</div><h3>${t}</h3><p>${p}</p></div>`).join("")}</div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">How it works</span>
        <h2>From idea to a live app in four steps</h2>
      </div>
      <ol class="about-timeline"><span class="about-tl-progress" aria-hidden="true"></span>
        ${STEPS.map(([t, d], i) => `
        <li><div class="about-tl-dot">${svg(i === 3 ? '<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/>' : i === 2 ? '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>' : i === 1 ? '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>' : SPARK)}</div>
        <div class="about-tl-body"><span class="about-tl-when">Step ${i + 1}</span><h3>${t}</h3><p>${d}</p></div></li>`).join("")}
      </ol>
    </div>
  </section>

  <section>
    <div class="container vb-partner">
      <div>
        <span class="kicker">Vibe with CSP4TECH</span>
        <h2>We help you get real value from Vibe</h2>
        <p>Vibe makes building easy, but good apps still need the right data model, clear prompts and sensible access rules. That is where we come in.</p>
        <ul class="feature-list">
          ${["Check that Vibe is available on your edition and data centre, and enable it", "Prepare your modules and fields so apps show the right data", "Design and build your first apps with your team", "Set up profiles and access for every published tab", "Train your team, in Arabic or English, to build their own"].map((t) => `<li><span class="check"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>${t}</li>`).join("")}
        </ul>
        <a href="/contact-us" class="btn btn-primary" data-open-contact>Talk to us about Vibe</a>
      </div>
      <div class="vb-avail">
        <h3>Availability</h3>
        <dl>
          <div><dt>Editions</dt><dd>Zoho CRM Professional, Enterprise and Ultimate, plus Zoho One and Zoho CRM Plus</dd></div>
          <div><dt>Who can build</dt><dd>Users with the Manage Extensibility permission</dd></div>
          <div><dt>Rollout</dt><dd>Released by Zoho in phases, data centre by data centre</dd></div>
          <div><dt>Data and AI</dt><dd>Only metadata is shared with the AI; apps run inside Zoho CRM on live data</dd></div>
        </dl>
        <p class="vb-small">Based on Zoho's published information. We confirm what is available on your account before starting.</p>
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container faq cz-faq">
      <div class="section-head">
        <span class="kicker">FAQ</span>
        <h2>Vibe: common questions</h2>
      </div>
      ${FAQS.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Ideas to custom apps in minutes</h2>
        <p>See Vibe on your own Zoho CRM data. Book a demo and we will build your first app together.</p>
        <a href="/contact-us" class="btn btn-accent" data-open-contact>Book a Vibe demo</a>
      </div>
    </div>
  </section>`;
};

module.exports.faqs = FAQS;
