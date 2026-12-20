// Dedicated Zoho CRM page (Dec 2026). Replaces the generic product template
// for /zoho-products/crm only. Every illustration is drawn in HTML with
// sample data and labelled as such: it shows the kind of setup we build, not
// a client's live system. Rules kept: no prices, no fixed support period,
// training in Arabic or English only.
const config = require("../data/config");
const testimonials = require("../data/testimonials");

const svg = (d, w = 20) =>
  `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const check = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;

const ICON = {
  pipeline: svg('<rect x="3" y="4" width="5" height="16" rx="1.2"/><rect x="10" y="4" width="5" height="11" rx="1.2"/><rect x="17" y="4" width="4" height="7" rx="1.2"/>'),
  flow: svg('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v4a3 3 0 0 0 3 3H14"/><path d="M17.5 14v-4a3 3 0 0 0-3-3H10"/>'),
  spark: svg('<path d="M12 3.5l1.6 4.4 4.4 1.6-4.4 1.6L12 15.5l-1.6-4.4L6 9.5l4.4-1.6z"/><path d="M18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>'),
  chat: svg('<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.6c0 3.4 2.9 6.3 6.3 6.3l1-1.3-1.9-1-1 .8a4.3 4.3 0 0 1-2.6-2.6l.8-1-1-1.9z"/>'),
  store: svg('<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 11.5V20h14v-8.5"/><path d="M10 20v-5h4v5"/>'),
  bot: svg('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01"/>'),
  chart: svg('<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>'),
  sliders: svg('<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>'),
  coins: svg('<circle cx="8" cy="8" r="5"/><path d="M18.1 10.4A5 5 0 1 1 10.4 18"/><path d="M7 6.5h1.5v3"/>'),
  receipt: svg('<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),
  globe: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/>'),
  phone: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
};

const frame = (title, body) => `
        <div class="cz-window" aria-hidden="true">
          <div class="cz-bar"><span></span><span></span><span></span><b>${title}</b><em>Sample data</em></div>
          <div class="cz-body">${body}</div>
        </div>`;

const deal = (n, v, c, tag) =>
  `<div class="cz-deal"><i style="background:${c}"></i><b>${n}</b><span>${v}</span>${tag ? `<em class="cz-tag-${tag.toLowerCase()}">${tag}</em>` : ""}</div>`;

const VIS = {
  pipeline: frame(
    "Deals · Pipeline",
    `<div class="cz-kanban">${[
      ["New", "#94A3B8", [deal("Cedar Medical Group", "$18,400", "#94A3B8"), deal("Al Noor Trading", "$9,750", "#94A3B8")]],
      ["Qualified", "#5E9E95", [deal("Gulf Logistics Co.", "$42,000", "#5E9E95", "Hot"), deal("Byblos Interiors", "$6,300", "#5E9E95")]],
      ["Proposal", "#8B7FC7", [deal("Riyadh Auto Parts", "SAR 126,000", "#8B7FC7"), deal("Levant Foods", "$15,200", "#8B7FC7")]],
      ["Won", "#3F9B6E", [deal("Dubai Fit Studios", "AED 58,000", "#3F9B6E", "Won"), deal("Zahle Pharma", "$21,900", "#3F9B6E", "Won")]],
    ]
      .map(([n, c, ds]) => `<div class="cz-col"><div class="cz-col-h"><i style="background:${c}"></i>${n}<small>${ds.length}</small></div>${ds.join("")}</div>`)
      .join("")}</div>`
  ),
  flow: frame(
    "Workflow · New lead",
    `<div class="cz-flow">${[
      ["Trigger", "New lead from the website or WhatsApp", "#E9A27A"],
      ["Assign", "Route to the right sales rep by country", "#5E9E95"],
      ["Engage", "Send a WhatsApp welcome message", "#5E9E95"],
      ["Follow up", "Create a call task due in 2 days", "#5E9E95"],
      ["Approve", "Discounts above 10% go to the manager", "#8B7FC7"],
    ]
      .map(([a, t, c]) => `<div class="cz-step"><span style="background:${c}"></span><div><small>${a}</small><b>${t}</b></div><em>Auto</em></div>`)
      .join("")}</div>`
  ),
  zia: frame(
    "Zia insights",
    `<div class="cz-zia">
              <div class="cz-card cz-score"><svg viewBox="0 0 36 36" width="66" height="66"><circle cx="18" cy="18" r="15.5" fill="none" stroke="#E5ECEA" stroke-width="3.5"/><circle cx="18" cy="18" r="15.5" fill="none" stroke="#3F9B6E" stroke-width="3.5" stroke-dasharray="89 100" stroke-linecap="round" transform="rotate(-90 18 18)"/><text x="18" y="21.5" text-anchor="middle" font-size="10" font-weight="800" fill="#1E293B">92</text></svg><div><small>Lead score</small><b>Gulf Logistics Co.</b><span class="cz-pill">Likely to buy</span></div></div>
              <div class="cz-card"><small>Best time to contact</small><b>Tuesday, 10:00 to 12:00</b><span class="cz-muted">Based on past replies</span></div>
              <div class="cz-card cz-warn"><small>Anomaly detected</small><b>Riyadh deals down 30%</b><span class="cz-muted">Versus the last 3 months</span></div>
              <div class="cz-card cz-wide"><small>Draft reply by Zia</small><p>Thank you for your interest. Please find our proposal attached; I am available on Tuesday morning to walk you through it.</p></div>
            </div>`
  ),
  chat: frame(
    "Conversations · Unified inbox",
    `<div class="cz-inbox">
              <div class="cz-threads">
                <div class="cz-thread is-on"><span class="cz-ch"><img src="/images/integration-logos/whatsapp.svg" alt="" width="18" height="18"></span><div><b>Rami Haddad</b><small>Can you send the quote?</small></div></div>
                <div class="cz-thread"><span class="cz-ch"><img src="/images/integration-logos/instagram.svg" alt="" width="18" height="18"></span><div><b>Lina Saab</b><small>Do you deliver to Jbeil?</small></div></div>
                <div class="cz-thread"><span class="cz-ch"><img src="/images/integration-logos/facebook.svg" alt="" width="18" height="18"></span><div><b>Pascal Khoury</b><small>Thanks, received!</small></div></div>
              </div>
              <div class="cz-convo">
                <div class="cz-linked">Linked to contact · <b>Rami Haddad</b> · Deal: Office fit-out</div>
                <div class="cz-msg cz-in">Hi, can you send the updated quote for the office fit-out?</div>
                <div class="cz-msg cz-out">Of course, Rami. Sending it now with the revised delivery date.</div>
                <div class="cz-msg cz-file">Quote_Q-1048.pdf · $12,600</div>
              </div>
            </div>`
  ),
  web: frame(
    "Website & store → CRM",
    `<div class="cz-web">
              <div class="cz-src">
                <div class="cz-card"><small>Website form</small><b>Request a demo</b><div class="cz-field">Name: Nadine Fares</div><div class="cz-field">Company: Fares Clinics</div></div>
                <div class="cz-card"><small>Online store order</small><b>Order #20431 · $340</b><span class="cz-muted">Shopify · paid</span></div>
              </div>
              <div class="cz-arrow">${svg('<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>', 26)}</div>
              <div class="cz-dst">
                <div class="cz-card cz-new"><small>New lead created</small><b>Nadine Fares</b><span class="cz-muted">Assigned to Lina · task due today</span></div>
                <div class="cz-card cz-new"><small>Deal updated</small><b>Order #20431 won</b><span class="cz-muted">Customer history updated</span></div>
              </div>
            </div>`
  ),
  mcp: frame(
    "AI assistant · connected through Zoho MCP",
    `<div class="cz-ai">
              <div class="cz-msg cz-out cz-q">Show my open deals in Riyadh above SAR 50,000</div>
              <div class="cz-ai-ans">
                <small>Found 3 deals in Zoho CRM</small>
                <table><tr><td>Riyadh Auto Parts</td><td>SAR 126,000</td><td>Proposal</td></tr><tr><td>Najd Medical</td><td>SAR 88,500</td><td>Qualified</td></tr><tr><td>Al Faisal Retail</td><td>SAR 64,000</td><td>Negotiation</td></tr></table>
                <span class="cz-muted">Want me to schedule follow-up calls for these?</span>
              </div>
              <div class="cz-ai-chips"><span><img src="/images/integration-logos/claude.svg" alt="" width="12" height="12">Claude</span><span><img src="/images/integration-logos/openai.svg" alt="" width="12" height="12">ChatGPT</span><span>Uses each user's own permissions</span></div>
            </div>`
  ),
  reports: frame(
    "Sales dashboard · Q4",
    `<div class="czr">
              <div class="czr-top"><span>This quarter ▾</span><span>All teams ▾</span><span class="czr-live">● Live</span></div>
              <div class="czr-kpis"><div class="czr-k"><div class="czr-kh"><span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></span>Revenue this quarter</div><div class="czr-kv"><b>$1.24M</b><svg width="58" height="18" viewBox="-1 -2 60 22"><polyline points="0.0,18.0 8.3,13.5 16.6,15.3 24.9,9.0 33.1,10.8 41.4,4.5 49.7,5.4 58.0,0.0" fill="none" stroke="#4F7BF7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><em><i>▲ 18%</i> vs last quarter</em></div><div class="czr-k"><div class="czr-kh"><span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg></span>Win rate</div><div class="czr-kv"><b>34%</b><svg width="58" height="18" viewBox="-1 -2 60 22"><polyline points="0.0,18.0 8.3,16.2 16.6,12.6 24.9,14.4 33.1,9.0 41.4,6.3 49.7,3.6 58.0,0.0" fill="none" stroke="#4F7BF7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><em><i>▲ 4 pts</i> vs last quarter</em></div><div class="czr-k"><div class="czr-kh"><span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg></span>Forecast (Q1)</div><div class="czr-kv"><b>$1.6M</b><svg width="58" height="18" viewBox="-1 -2 60 22"><polyline points="0.0,18.0 8.3,15.2 16.6,13.8 24.9,11.1 33.1,9.0 41.4,5.5 49.7,3.5 58.0,0.0" fill="none" stroke="#4F7BF7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><em><i>On track</i> 82% committed</em></div></div>
              <div class="czr-card"><div class="czr-ch"><b>Revenue vs target</b><span class="czr-lg"><i class="l1"></i>Actual <i class="l2"></i>Target <i class="l3"></i>Forecast</span></div><svg viewBox="-50 -10 530 180" class="czr-svg"><defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4F7BF7" stop-opacity=".25"/><stop offset="1" stop-color="#4F7BF7" stop-opacity="0"/></linearGradient></defs><line x1="0" x2="470" y1="150.0" y2="150.0" stroke="#EEF0F5"/><text x="-8" y="154.0" text-anchor="end" font-size="11" fill="#9CA3AF">$0K</text><line x1="0" x2="470" y1="107.9" y2="107.9" stroke="#EEF0F5"/><text x="-8" y="111.9" text-anchor="end" font-size="11" fill="#9CA3AF">$100K</text><line x1="0" x2="470" y1="65.8" y2="65.8" stroke="#EEF0F5"/><text x="-8" y="69.8" text-anchor="end" font-size="11" fill="#9CA3AF">$200K</text><line x1="0" x2="470" y1="23.8" y2="23.8" stroke="#EEF0F5"/><text x="-8" y="27.8" text-anchor="end" font-size="11" fill="#9CA3AF">$300K</text><path d="M0,150 L0.0,67.5 L67.1,49.9 L134.3,54.9 L201.4,38.9 L268.6,44.4 L335.7,24.6 L335.7,150 Z" fill="url(#gr)"/><polyline points="0.0,61.6 67.1,57.4 134.3,53.2 201.4,49.0 268.6,44.8 335.7,40.6 402.9,36.4 470.0,32.2" fill="none" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5 4"/><polyline points="0.0,67.5 67.1,49.9 134.3,54.9 201.4,38.9 268.6,44.4 335.7,24.6" fill="none" stroke="#2F5BD8" stroke-width="2.4" stroke-linejoin="round"/><polyline points="335.7,24.6 402.9,30.1 470.0,19.6" fill="none" stroke="#22A3A3" stroke-width="2.2" stroke-dasharray="2 4" stroke-linecap="round"/><circle cx="0.0" cy="67.5" r="2.6" fill="#fff" stroke="#2F5BD8" stroke-width="2"/><circle cx="67.1" cy="49.9" r="2.6" fill="#fff" stroke="#2F5BD8" stroke-width="2"/><circle cx="134.3" cy="54.9" r="2.6" fill="#fff" stroke="#2F5BD8" stroke-width="2"/><circle cx="201.4" cy="38.9" r="2.6" fill="#fff" stroke="#2F5BD8" stroke-width="2"/><circle cx="268.6" cy="44.4" r="2.6" fill="#fff" stroke="#2F5BD8" stroke-width="2"/><circle cx="335.7" cy="24.6" r="4" fill="#fff" stroke="#2F5BD8" stroke-width="2"/><circle cx="402.9" cy="30.1" r="2.6" fill="#fff" stroke="#22A3A3" stroke-width="2"/><circle cx="470.0" cy="19.6" r="2.6" fill="#fff" stroke="#22A3A3" stroke-width="2"/><text x="0.0" y="166" text-anchor="middle" font-size="11" fill="#9CA3AF">Jul</text><text x="67.1" y="166" text-anchor="middle" font-size="11" fill="#9CA3AF">Aug</text><text x="134.3" y="166" text-anchor="middle" font-size="11" fill="#9CA3AF">Sep</text><text x="201.4" y="166" text-anchor="middle" font-size="11" fill="#9CA3AF">Oct</text><text x="268.6" y="166" text-anchor="middle" font-size="11" fill="#9CA3AF">Nov</text><text x="335.7" y="166" text-anchor="middle" font-size="11" fill="#9CA3AF">Dec</text><text x="402.9" y="166" text-anchor="middle" font-size="11" fill="#22A3A3">Jan</text><text x="470.0" y="166" text-anchor="middle" font-size="11" fill="#22A3A3">Feb</text></svg></div>
              <div class="czr-card"><div class="czr-ch"><b>Target by team</b><span>Q4</span></div><table class="czr-t"><thead><tr><th>Team</th><th>Revenue</th><th>Target</th><th>Attainment</th></tr></thead><tbody><tr><td><b>Beirut</b></td><td>$520K</td><td>$560K</td><td><span class="czr-q"><u><i style="width:93%;background:#4F7BF7"></i></u>93%</span></td></tr><tr><td><b>Riyadh</b></td><td>$410K</td><td>$380K</td><td><span class="czr-q"><u><i style="width:100%;background:#16A34A"></i></u>108%</span></td></tr><tr><td><b>Dubai</b></td><td>$310K</td><td>$340K</td><td><span class="czr-q"><u><i style="width:91%;background:#4F7BF7"></i></u>91%</span></td></tr></tbody></table></div>
            </div>`
  ),
  custom: frame(
    "Setup · Custom module",
    `<div class="cz-custom">
              <div class="cz-mods"><small>Modules</small>${["Leads", "Deals", "Projects", "Site visits", "Warranties"].map((m, i) => `<div class="${i > 1 ? "is-custom" : ""}">${m}${i > 1 ? "<em>Custom</em>" : ""}</div>`).join("")}</div>
              <div class="cz-form"><small>Site visits · layout</small>${["Visit date", "Project (lookup)", "Engineer", "Status (picklist)", "Photos (upload)"].map((f) => `<div class="cz-ff"><span></span>${f}</div>`).join("")}<div class="cz-drop">+ Drag a field here</div></div>
            </div>`
  ),
};

const FEATURES = [
  { k: "pipeline", kicker: "Sales pipeline", title: "See every deal, at every stage", text: "Pipelines and stages that match how your team really sells, with every call, email and WhatsApp message on the customer record. Managers see what is moving, what is stuck and who needs help.", points: ["Multiple pipelines per team or product", "Multi-currency deals in USD, LBP, SAR and AED", "Quotes, sales orders and invoices from the deal"] },
  { k: "flow", kicker: "Automation", title: "Workflows that run your process", text: "Workflow rules, approval chains and blueprints assign leads, schedule follow-ups and keep each deal on the right path, so nothing depends on someone remembering.", points: ["Lead assignment by country, product or round robin", "Approvals for discounts and special terms", "Blueprints that enforce each step of a process"] },
  { k: "zia", kicker: "Zia AI", title: "AI that assists your team", text: "Zia, the AI built into Zoho, scores leads, detects unusual activity, predicts the best time to reach each contact and drafts replies, while your team stays in control of every decision.", points: ["Lead and deal scoring", "Anomaly alerts and sales predictions", "Zia Agents for routine, repeatable work"] },
  { k: "chat", kicker: "WhatsApp & social media", title: "Every conversation in one place", text: "WhatsApp Business, Instagram and Facebook messages arrive in the CRM and are linked to the right contact and deal, so your team replies from one inbox and the history never stays on one person's phone.", points: ["WhatsApp Business messaging and templates", "Instagram and Facebook conversations", "Telephony and email on the same timeline"] },
  { k: "web", kicker: "Website & e-commerce", title: "No enquiry or order slips through", text: "Website forms, live chat and online store orders flow straight into Zoho CRM as leads, contacts and deals, assigned to the right person within seconds.", points: ["Web-to-lead forms and live chat", "Shopify and WooCommerce integration", "Zoho Commerce and payment links"] },
  { k: "mcp", kicker: "Claude & ChatGPT", title: "Work with your CRM through AI assistants", text: "Through Zoho MCP, AI assistants such as Claude and ChatGPT can look up records, update deals and prepare summaries from your Zoho CRM, always within the permissions each user already has.", points: ["Ask questions about your pipeline in plain language", "Update records and create tasks from the assistant", "Set up and secured by our team"] },
  { k: "reports", kicker: "Reports & forecasting", title: "Decisions based on live numbers", text: "Real-time dashboards, forecasts and targets give owners and managers a clear view of revenue, win rates and team performance, with deeper analysis available through Zoho Analytics.", points: ["Sales forecasts and targets by team", "Dashboards for owners and managers", "Scheduled reports by email"] },
  { k: "custom", kicker: "Customization", title: "A CRM shaped around your business", text: "Custom modules, fields, layouts and buttons let Zoho CRM manage far more than sales: projects, site visits, warranties, applications or anything your business tracks.", points: ["Custom modules, fields and layouts", "Role-based access and data sharing rules", "Custom functions and integrations through APIs"] },
];

const INTEGRATIONS = [
  ["WhatsApp", "/images/integration-logos/whatsapp.svg"], ["Instagram", "/images/integration-logos/instagram.svg"], ["Facebook", "/images/integration-logos/facebook.svg"],
  ["Shopify", "/images/platform-logos/shopify.svg"], ["WooCommerce", "/images/integration-logos/woocommerce.svg"], ["Zoho Books", "/images/logos/books.png"],
  ["Zoho Desk", "/images/logos/desk.png"], ["Zoho Analytics", "/images/logos/analytics.png"], ["Google Workspace", "/images/integration-logos/google.svg"],
  ["Microsoft 365", "/images/platform-logos/microsoft.svg"], ["Slack", "/images/integration-logos/slack.svg"], ["Stripe", "/images/integration-logos/stripe.svg"],
  ["SAP Business One", "/images/integration-logos/sap.svg"], ["Claude", "/images/integration-logos/claude.svg"], ["ChatGPT", "/images/integration-logos/openai.svg"], ["Zapier", "/images/integration-logos/zapier.svg"],
];

const REGION = [
  ["coins", "Multi-currency, done right", "Deals, quotes and reports in USD, LBP, SAR and AED, with exchange rates handled consistently across sales and finance."],
  ["receipt", "Local tax and invoicing", "Quotes with Lebanese VAT, synced to Zoho Books, and Saudi ZATCA e-invoicing when your business operates in the Kingdom."],
  ["globe", "Arabic and English", "Arabic and right-to-left support in the system, with training for your team in Arabic or English."],
  ["phone", "Built for WhatsApp selling", "Most sales in the region happen on WhatsApp and the phone, so we make those channels part of the CRM from day one."],
];

const EDITIONS = [
  ["Standard", "Small sales teams moving from spreadsheets", "Pipelines, scoring, workflows and dashboards"],
  ["Professional", "Growing teams with defined processes", "Blueprints, approvals, inventory and validation rules"],
  ["Enterprise", "Multi-team or multi-country organizations", "Zia AI, advanced customization, portals and sandbox"],
  ["Ultimate", "Data-driven companies", "Higher limits with advanced analytics built in"],
  ["CRM Plus", "Sales, marketing and support together", "CRM with Desk, SalesIQ, Campaigns and Analytics"],
  ["Zoho One", "Running the whole company on Zoho", "CRM plus 45+ apps, including finance and HR"],
];

const STEPS = [
  ["flag", "Discovery", "We map how your team sells, serves and reports today, and agree what success looks like."],
  ["sliders", "Design and setup", "Pipelines, modules, fields, roles and automations configured around your process."],
  ["flow", "Data migration", "Your Excel sheets or previous CRM imported, cleaned and checked."],
  ["chat", "Integrations", "WhatsApp, email, website, store, Zoho Books and any other systems connected."],
  ["globe", "Training", "Hands-on sessions with your own team and data, in Arabic or English."],
  ["spark", "Go-live and support", "A supported launch, then ongoing improvements as your business grows."],
];
ICON.zia = ICON.spark; ICON.web = ICON.store; ICON.mcp = ICON.bot; ICON.reports = ICON.chart; ICON.custom = ICON.sliders;
ICON.flag = svg('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>');

module.exports = function crmPage(product, allProducts) {
  const deep = product.deep || {};
  const related = allProducts.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);
  const crmReviews = testimonials.filter((t) => ["areeba", "Atelier Trente Trois"].includes(t.company));
  const logos = (config.contactModalClients || [])
    .map((f) => config.trustedByClients.find((c) => c.file === f))
    .filter(Boolean);

  return `
  <nav class="czs" aria-label="Zoho CRM page menu">
    <div class="container czs-in">
      <a class="czs-brand" href="#top-crm"><img src="/images/logos/crm.png" alt="" width="30" height="30"><span><small>Zoho</small>CRM</span></a>
      <ul class="czs-menu"><li class="czs-item"><button type="button" class="czs-link" aria-expanded="false">AI <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><div class="czs-panel is-wide"><a href="#crm-zia"><b>Zia AI</b><span>Lead scoring, predictions and anomaly alerts</span></a><a href="#new-agents"><b>Zia Agents</b><span>AI agents and digital employees for routine work</span></a><a href="#new-studio"><b>Zia Agent Studio</b><span>Build your own agents without code</span></a><a href="/zoho-products/crm/vibe"><b>Vibe</b><span>Describe a page or tool and Vibe builds it</span></a><a href="#new-llm"><b>Zia LLM and AI models</b><span>Zia LLM, Claude, Gemini, Cohere or OpenAI</span></a><a href="#crm-mcp"><b>Claude & ChatGPT via MCP</b><span>Work with your CRM from AI assistants</span></a><a href="#new-prompts"><b>Smart Prompts</b><span>Summaries, next steps and drafted emails</span></a></div></li><li class="czs-item"><button type="button" class="czs-link" aria-expanded="false">Features <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><div class="czs-panel is-wide"><a href="#crm-pipeline"><b>Sales pipeline</b><span>Deals, stages, quotes and multi-currency</span></a><a href="#crm-flow"><b>Automation</b><span>Workflows, approvals, blueprints and cadences</span></a><a href="#crm-chat"><b>WhatsApp & social media</b><span>One inbox for WhatsApp, Instagram and Facebook</span></a><a href="#crm-web"><b>Website & e-commerce</b><span>Web forms, live chat, Shopify and WooCommerce</span></a><a href="#crm-reports"><b>Reports & forecasting</b><span>Dashboards, targets and forecasts</span></a><a href="#crm-custom"><b>Customization</b><span>Custom modules, fields, layouts and APIs</span></a><a href="#crm-dashboard"><b>Dashboard example</b><span>See a sales manager's home page</span></a><a href="#whats-new"><b>What's new in 2026</b><span>The latest Zoho CRM updates</span></a></div></li><li><a class="czs-link" href="#editions">Editions</a></li><li class="czs-item"><button type="button" class="czs-link" aria-expanded="false">Industries <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><div class="czs-panel is-wide"><a href="/industries/healthcare"><b>Healthcare & Wellness</b><span>Clinics, hospitals, pharmacies, labs</span></a><a href="/industries/real-estate"><b>Real Estate & Property</b><span>Agencies, developers, property managers</span></a><a href="/industries/retail"><b>Retail & E-commerce</b><span>Stores, online shops, showrooms</span></a><a href="/industries/construction"><b>Construction & Engineering</b><span>Contractors, design firms, suppliers</span></a><a href="/industries/automotive"><b>Automotive</b><span>Dealerships, garages, rentals</span></a><a href="/industries/professional-services"><b>Professional Services</b><span>Accounting, law and consulting firms</span></a><a href="/industries/logistics"><b>Logistics & Trade</b><span>Distributors, warehouses, importers</span></a><a href="/industries/"><b>All 19 industries</b><span>CRM dashboards for 165 types of business</span></a></div></li><li class="czs-item"><button type="button" class="czs-link" aria-expanded="false">Customers <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><div class="czs-panel"><a href="#crm-clients"><b>Our clients</b><span>Businesses across the region that trust us</span></a><a href="#crm-reviews"><b>Client feedback</b><span>What our CRM clients say</span></a><a href="/about"><b>About CSP4TECH</b><span>Our story, team and offices</span></a></div></li><li class="czs-item"><button type="button" class="czs-link" aria-expanded="false">Resources <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><div class="czs-panel is-wide"><a href="#crm-implementation"><b>How we implement it</b><span>Six steps from discovery to go-live</span></a><a href="#crm-integrations"><b>Integrations</b><span>Connect CRM to the tools you use</span></a><a href="#crm-faq"><b>Frequently asked questions</b><span>Answers about setup, WhatsApp, AI and editions</span></a><a href="/solutions/zoho-crm-implementation"><b>Zoho CRM implementation guide</b><span>The full stage-by-stage plan</span></a><a href="/integrations/whatsapp-zoho-integration"><b>WhatsApp and Zoho CRM</b><span>How the integration works</span></a><a href="/compare/zoho-crm-vs-salesforce"><b>Zoho CRM vs Salesforce</b><span>An honest comparison</span></a><a href="/blog/"><b>Blog</b><span>Guides and updates from our team</span></a></div></li></ul>
      <a href="/contact-us" class="czs-cta" data-open-contact>Book a demo <svg width="14" height="14" viewBox="0 0 24 24" fill="#8B7FE8" aria-hidden="true"><path d="M12 2l2.2 6.1L20 10l-5.8 1.9L12 18l-2.2-6.1L4 10l5.8-1.9z"/></svg></a>
    </div>
  </nav>
  <section class="cz-hero" id="top-crm">
    <div class="container cz-hero-grid">
      <div class="cz-hero-text">
        <p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/zoho-products/">Zoho Products</a><span>/</span>Zoho CRM</p>
        <div class="cz-hero-tagrow"><img src="/images/logos/crm.png" alt="" width="40" height="40"><span>Sales &amp; CRM</span></div>
        <h1>Zoho CRM</h1>
        <p class="cz-hero-sub">The CRM built around how your business sells</p>
        <p class="cz-hero-lead">One connected system for leads, deals, conversations and reports, configured, integrated and supported by a Zoho Premium Partner across the MENA region.</p>
        <div class="cz-hero-cta">
          <a href="/contact-us" class="btn btn-primary" data-open-contact>Get a free consultation</a>
          <a href="https://wa.me/${config.whatsapp}?text=${encodeURIComponent("Hello CSP4TECH, I'd like a Zoho CRM demo.")}" class="btn btn-ghost" target="_blank" rel="noopener">Book a demo on WhatsApp</a>
        </div>
        <ul class="cz-hero-trust"><li>Zoho Premium Partner</li><li>${config.stats.businessesServed} businesses served</li><li>Arabic or English</li></ul>
      </div>
      <figure class="cz-hero-media">
        <div class="hv-window cz-video">
          <div class="hv-titlebar"><span></span><span></span><span></span></div>
          <video class="hv-video" data-src="/images/hero/crm-demo.mp4" data-src-webm="/images/hero/crm-demo.webm" poster="/images/hero/crm-demo-poster.webp" width="1920" height="1080" muted loop playsinline preload="none" aria-label="Screen recording of Zoho CRM"></video>
        </div>
        <figcaption>Zoho CRM interface, from Zoho's own demo</figcaption>
      </figure>
    </div>
  </section>

  <section class="cz-logos-wrap" id="crm-clients">
    <div class="container">
      <p class="cz-logos-title">Trusted by businesses across the region</p>
      <div class="cz-logos">${logos.map((c) => `<img src="/images/clients/${c.file}" alt="${c.name}" loading="lazy" decoding="async">`).join("")}</div>
    </div>
  </section>


  <section class="czd-wrap" id="crm-dashboard">
    <div class="container">
      <div class="section-head">
        <span class="kicker">See it in action</span>
        <h2>A sales manager's home page in Zoho CRM</h2>
        <p>This is how Zoho CRM looks for a sales manager after we set it up: revenue against target, the sales funnel, lead sources and today's tasks, updated live from the CRM.</p>
      </div>
      <div class="zcrm" role="img" aria-label="Example of the Zoho CRM home page for a sales manager, with sample data">
        <aside class="zs"><div class="zs-brand"><img src="/images/logos/crm.png" alt="" width="22" height="22"><b>Zoho CRM</b><i>▾</i></div><div class="zs-item is-on"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V21H3z"/></svg><span>Home</span></div><div class="zs-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/></svg><span>Workqueue</span></div><div class="zs-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 17v-4M12 17V9M16 17v-6"/></svg><span>Reports</span></div><div class="zs-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M14 3.5A8 8 0 0 1 20.5 10H14z"/></svg><span>Analytics</span></div><div class="zs-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="3"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/><path d="M12 4v4"/></svg><span>Agents</span></div><div class="zs-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg><span>Vibe</span></div><div class="zs-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17l10-10M9 7h8v8"/><path d="M5 12l7 7"/></svg><span>MCP</span></div><div class="zs-team"><span class="zs-ct">CT</span><b>CRM Teamspace</b><i>▾</i></div><div class="zs-search">Search</div><div class="zs-folder"><svg width="14" height="14" viewBox="0 0 24 24" fill="#8FA8F8"><path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg><b>Sales</b></div><div class="zs-sub"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg><span>Leads</span></div><div class="zs-sub"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="3.5"/><path d="M5 20c1-3.5 3.8-5 7-5s6 1.5 7 5"/></svg><span>Contacts</span></div><div class="zs-sub"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5l8-2v18M12 9h8v12"/></svg><span>Accounts</span></div><div class="zs-sub"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12l4-4 5 5 4-4 5 5"/><path d="M3 20h18"/></svg><span>Deals</span></div><div class="zs-sub"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg><span>Quotes</span></div><div class="zs-sub"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h14l-1.5 9h-11z"/><circle cx="9" cy="19" r="1.3"/><circle cx="16" cy="19" r="1.3"/></svg><span>Sales Orders</span></div><div class="zs-folder"><svg width="14" height="14" viewBox="0 0 24 24" fill="#8FA8F8"><path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg><b>Activities</b></div><div class="zs-sub"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12l2.5 2.5 5-5"/></svg><span>Tasks</span></div><div class="zs-sub"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><span>Meetings</span></div><div class="zs-sub"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg><span>Calls</span></div></aside>
        <div class="zm">
          <div class="zm-top"><b>Home</b><div class="zm-tools"><span class="zm-search">Search records</span><span class="zm-plus">+</span><span class="zm-dot"></span><span class="zm-dot"></span><span class="zm-dot"></span><span class="zm-av">LS</span></div></div>
          <div class="zm-body">
            <div class="zm-welcome"><span class="zm-wi"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5l8-2v18M12 9h8v12"/></svg></span><b>Welcome Lina Saab</b><span class="zm-view">Sales Manager Home ▾</span></div>
            <div class="czd-kpis zk"><div><small>Revenue won</small><div class="zk-row"><b>$1.24M</b><svg class="zk-spark" viewBox="-1 -2 72 26" width="70" height="22"><polyline points="0.0,22.0 10.0,16.5 20.0,18.7 30.0,11.0 40.0,13.2 50.0,5.5 60.0,6.6 70.0,0.0" fill="none" stroke="#4F7BF7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><em><span class="up">▲ 18%</span> vs last quarter</em></div><div><small>Open pipeline</small><div class="zk-row"><b>$3.8M</b><svg class="zk-spark" viewBox="-1 -2 72 26" width="70" height="22"><polyline points="0.0,22.0 10.0,17.4 20.0,20.8 30.0,12.7 40.0,8.1 50.0,10.4 60.0,3.5 70.0,0.0" fill="none" stroke="#4F7BF7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><em><span class="">212</span> open deals</em></div><div><small>Deals won</small><div class="zk-row"><b>41</b><svg class="zk-spark" viewBox="-1 -2 72 26" width="70" height="22"><polyline points="0.0,22.0 10.0,14.7 20.0,17.6 30.0,11.7 40.0,13.9 50.0,7.3 60.0,4.4 70.0,0.0" fill="none" stroke="#4F7BF7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><em><span class="up">▲ 9</span> vs last quarter</em></div><div><small>Average deal size</small><div class="zk-row"><b>$30.2K</b><svg class="zk-spark" viewBox="-1 -2 72 26" width="70" height="22"><polyline points="0.0,22.0 10.0,17.6 20.0,19.8 30.0,11.0 40.0,13.2 50.0,6.6 60.0,4.4 70.0,0.0" fill="none" stroke="#4F7BF7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><em><span class="up">▲ 6%</span> vs last quarter</em></div><div><small>Lead conversion</small><div class="zk-row"><b>8.4%</b><svg class="zk-spark" viewBox="-1 -2 72 26" width="70" height="22"><polyline points="0.0,22.0 10.0,19.8 20.0,15.4 30.0,17.6 40.0,11.0 50.0,7.7 60.0,4.4 70.0,0.0" fill="none" stroke="#4F7BF7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><em><span class="up">▲ 1.2 pts</span> vs last quarter</em></div></div>
            <div class="czd-row czd-row-1">
              <div class="czd-card"><div class="czd-ch"><b class="zsel">Revenue vs target ▾</b><span class="czd-legend"><i style="background:#8FA8F8"></i>Revenue <i class="dash"></i>Target</span></div><svg viewBox="-26 -6 450 172" class="czd-svg"><line x1="0" x2="420" y1="150.0" y2="150.0" stroke="#EEF0F6"/><text x="-6" y="153.0" text-anchor="end" font-size="9" fill="#9AA3B5">0K</text><line x1="0" x2="420" y1="103.1" y2="103.1" stroke="#EEF0F6"/><text x="-6" y="106.1" text-anchor="end" font-size="9" fill="#9AA3B5">100K</text><line x1="0" x2="420" y1="56.2" y2="56.2" stroke="#EEF0F6"/><text x="-6" y="59.2" text-anchor="end" font-size="9" fill="#9AA3B5">200K</text><line x1="0" x2="420" y1="9.4" y2="9.4" stroke="#EEF0F6"/><text x="-6" y="12.4" text-anchor="end" font-size="9" fill="#9AA3B5">300K</text><rect x="11.6" y="64.7" width="29.4" height="85.3" rx="3" fill="#8FA8F8"/><rect x="64.0" y="53.9" width="29.4" height="96.1" rx="3" fill="#8FA8F8"/><rect x="116.5" y="58.1" width="29.4" height="91.9" rx="3" fill="#8FA8F8"/><rect x="169.1" y="38.4" width="29.4" height="111.6" rx="3" fill="#8FA8F8"/><rect x="221.6" y="44.1" width="29.4" height="105.9" rx="3" fill="#8FA8F8"/><rect x="274.1" y="26.2" width="29.4" height="123.8" rx="3" fill="#8FA8F8"/><rect x="326.6" y="32.3" width="29.4" height="117.7" rx="3" fill="#8FA8F8"/><rect x="379.1" y="10.3" width="29.4" height="139.7" rx="3" fill="#2F5BD8"/><polyline points="26.2,56.2 78.8,56.2 131.2,51.6 183.8,46.9 236.2,42.2 288.8,37.5 341.2,32.8 393.8,28.1" fill="none" stroke="#64748B" stroke-width="1.6" stroke-dasharray="4 3"/><text x="26.2" y="163" text-anchor="middle" font-size="9.5" fill="#9AA3B5">May</text><text x="78.8" y="163" text-anchor="middle" font-size="9.5" fill="#9AA3B5">Jun</text><text x="131.2" y="163" text-anchor="middle" font-size="9.5" fill="#9AA3B5">Jul</text><text x="183.8" y="163" text-anchor="middle" font-size="9.5" fill="#9AA3B5">Aug</text><text x="236.2" y="163" text-anchor="middle" font-size="9.5" fill="#9AA3B5">Sep</text><text x="288.8" y="163" text-anchor="middle" font-size="9.5" fill="#9AA3B5">Oct</text><text x="341.2" y="163" text-anchor="middle" font-size="9.5" fill="#9AA3B5">Nov</text><text x="393.8" y="163" text-anchor="middle" font-size="9.5" fill="#9AA3B5">Dec</text></svg></div>
              <div class="czd-card"><div class="czd-ch"><b class="zsel">Sales funnel ▾</b><span>This quarter</span></div><div class="czd-fun"><div class="czd-fun-row"><span>Leads</span><div><i style="width:100%"></i></div><b>486</b></div><div class="czd-fun-row"><span>Qualified</span><div><i style="width:78%"></i></div><b>212</b></div><div class="czd-fun-row"><span>Proposal</span><div><i style="width:58%"></i></div><b>118</b></div><div class="czd-fun-row"><span>Negotiation</span><div><i style="width:40%"></i></div><b>64</b></div><div class="czd-fun-row"><span>Closed Won</span><div><i style="width:26%"></i></div><b>41</b></div></div></div>
              <div class="czd-card"><div class="czd-ch"><b class="zsel">Leads by source ▾</b><span>486 leads</span></div><div class="czd-donut"><svg viewBox="0 0 120 120" width="128" height="128"><circle cx="60" cy="60" r="40" fill="none" stroke="#2F5BD8" stroke-width="18" stroke-dasharray="84.0 167.4" stroke-dashoffset="0.0" transform="rotate(-90 60 60)"/><circle cx="60" cy="60" r="40" fill="none" stroke="#6F8EF2" stroke-width="18" stroke-dasharray="63.8 187.5" stroke-dashoffset="-85.5" transform="rotate(-90 60 60)"/><circle cx="60" cy="60" r="40" fill="none" stroke="#9DB2F7" stroke-width="18" stroke-dasharray="38.7 212.6" stroke-dashoffset="-150.8" transform="rotate(-90 60 60)"/><circle cx="60" cy="60" r="40" fill="none" stroke="#22A3A3" stroke-width="18" stroke-dasharray="33.7 217.6" stroke-dashoffset="-191.0" transform="rotate(-90 60 60)"/><circle cx="60" cy="60" r="40" fill="none" stroke="#C9D3E6" stroke-width="18" stroke-dasharray="23.6 227.7" stroke-dashoffset="-226.2" transform="rotate(-90 60 60)"/><text x="60" y="57" text-anchor="middle" font-size="15" font-weight="800" fill="#1F2937">486</text><text x="60" y="72" text-anchor="middle" font-size="8.5" fill="#6B7280">leads</text></svg><div class="czd-dl"><div><i style="background:#2F5BD8"></i>WhatsApp<b>34%</b></div><div><i style="background:#6F8EF2"></i>Website<b>26%</b></div><div><i style="background:#9DB2F7"></i>Instagram<b>16%</b></div><div><i style="background:#22A3A3"></i>Referrals<b>14%</b></div><div><i style="background:#C9D3E6"></i>Events<b>10%</b></div></div></div></div>
            </div>
            <div class="zrow2"><div class="czd-card zt-card">
              <div class="czd-ch"><b class="zsel zsel-box">My Open Tasks ▾</b><span>↕ Sort</span></div>
              <table class="zt"><thead><tr><th>Due Date</th><th>Subject</th><th>Related To</th><th>Status</th><th>Priority</th><th>Contact Name</th></tr></thead><tbody><tr><td>Today</td><td class="zl">Send revised quote</td><td class="zl">Gulf Logistics Co.</td><td><em class="zt-st zt-in">In Progress</em></td><td><em class="zt-p zt-p-high">High</em></td><td class="zl">Khaled Al Otaibi</td></tr><tr><td>Today</td><td class="zl">Follow-up call after demo</td><td class="zl">Cedar Medical Group</td><td><em class="zt-st zt-not">Not Started</em></td><td><em class="zt-p zt-p-high">High</em></td><td class="zl">Dr. Nadine Fares</td></tr><tr><td>Tomorrow</td><td class="zl">Prepare contract draft</td><td class="zl">Dubai Fit Studios</td><td><em class="zt-st zt-not">Not Started</em></td><td><em class="zt-p zt-p-normal">Normal</em></td><td class="zl">Sara Mansour</td></tr><tr><td>Dec 23</td><td class="zl">Site visit and measurements</td><td class="zl">Byblos Interiors</td><td><em class="zt-st zt-waiting">Waiting</em></td><td><em class="zt-p zt-p-normal">Normal</em></td><td class="zl">Pascal Khoury</td></tr><tr><td>Dec 24</td><td class="zl">Renewal reminder</td><td class="zl">Levant Foods</td><td><em class="zt-st zt-not">Not Started</em></td><td><em class="zt-p zt-p-low">Low</em></td><td class="zl">Rami Haddad</td></tr></tbody></table>
            </div><div class="czd-card zmeet"><div class="czd-ch"><b class="zsel">Today's meetings ▾</b><span>3 meetings</span></div><div class="zmeet-i"><span class="zmeet-t">10:00</span><div><b>Demo: Zoho CRM walkthrough</b><small>Cedar Medical Group · Online</small></div></div><div class="zmeet-i"><span class="zmeet-t">12:30</span><div><b>Contract review</b><small>Gulf Logistics Co. · Riyadh office</small></div></div><div class="zmeet-i"><span class="zmeet-t">15:00</span><div><b>Quarterly business review</b><small>Levant Foods · Beirut office</small></div></div><div class="zmeet-foot"><span>Calls today</span><b>12</b><span>Emails sent</span><b>48</b></div></div></div>
          </div>
        </div>
      </div>
      <p class="czd-note">Example built in Zoho CRM's interface with sample data. Every client's home page and dashboards are designed around their own team and targets.</p>
    </div>
  </section>

  <section class="czc" aria-labelledby="czc-title">
    <div class="czc-rows"><div class="czc-row"><div class="czc-track"><a class="czc-chip" href="#crm-zia">Artificial intelligence</a><a class="czc-chip" href="#new-agents">Zia Agents</a><a class="czc-chip" href="#new-llm">Generative AI</a><a class="czc-chip" href="/zoho-products/crm/vibe">Vibe</a><a class="czc-chip" href="#new-studio">Agent Studio</a><a class="czc-chip" href="#new-prompts">Smart Prompts</a><a class="czc-chip" href="#crm-mcp">Zoho MCP</a><a class="czc-chip" href="#crm-mcp">Claude & ChatGPT</a><a class="czc-chip" href="#new-insights">Dashboard insights</a><span class="czc-dup" aria-hidden="true"><a tabindex="-1" class="czc-chip" href="#crm-zia">Artificial intelligence</a><a tabindex="-1" class="czc-chip" href="#new-agents">Zia Agents</a><a tabindex="-1" class="czc-chip" href="#new-llm">Generative AI</a><a tabindex="-1" class="czc-chip" href="/zoho-products/crm/vibe">Vibe</a><a tabindex="-1" class="czc-chip" href="#new-studio">Agent Studio</a><a tabindex="-1" class="czc-chip" href="#new-prompts">Smart Prompts</a><a tabindex="-1" class="czc-chip" href="#crm-mcp">Zoho MCP</a><a tabindex="-1" class="czc-chip" href="#crm-mcp">Claude & ChatGPT</a><a tabindex="-1" class="czc-chip" href="#new-insights">Dashboard insights</a></span></div></div><div class="czc-row is-rev"><div class="czc-track"><a class="czc-chip" href="#crm-flow">Workflows</a><a class="czc-chip" href="#crm-flow">Blueprint</a><a class="czc-chip" href="#crm-flow">Cadences</a><a class="czc-chip" href="#new-approvals">Approvals</a><a class="czc-chip" href="#crm-flow">Process automation</a><a class="czc-chip" href="#crm-custom">Layouts</a><a class="czc-chip" href="#crm-custom">Custom modules</a><a class="czc-chip" href="#new-kiosk">Kiosk Studio</a><a class="czc-chip" href="#new-command">CommandCenter</a><span class="czc-dup" aria-hidden="true"><a tabindex="-1" class="czc-chip" href="#crm-flow">Workflows</a><a tabindex="-1" class="czc-chip" href="#crm-flow">Blueprint</a><a tabindex="-1" class="czc-chip" href="#crm-flow">Cadences</a><a tabindex="-1" class="czc-chip" href="#new-approvals">Approvals</a><a tabindex="-1" class="czc-chip" href="#crm-flow">Process automation</a><a tabindex="-1" class="czc-chip" href="#crm-custom">Layouts</a><a tabindex="-1" class="czc-chip" href="#crm-custom">Custom modules</a><a tabindex="-1" class="czc-chip" href="#new-kiosk">Kiosk Studio</a><a tabindex="-1" class="czc-chip" href="#new-command">CommandCenter</a></span></div></div><div class="czc-row"><div class="czc-track"><a class="czc-chip" href="#crm-pipeline">Sales force automation</a><a class="czc-chip" href="#crm-pipeline">Pipelines</a><a class="czc-chip" href="#crm-pipeline">Territories</a><a class="czc-chip" href="#crm-reports">Forecasting</a><a class="czc-chip" href="#crm-reports">Reports</a><a class="czc-chip" href="#crm-reports">Analytics</a><a class="czc-chip" href="#crm-pipeline">Multi-currency</a><a class="czc-chip" href="#crm-pipeline">Quotes & orders</a><a class="czc-chip" href="#new-map">Map View</a><span class="czc-dup" aria-hidden="true"><a tabindex="-1" class="czc-chip" href="#crm-pipeline">Sales force automation</a><a tabindex="-1" class="czc-chip" href="#crm-pipeline">Pipelines</a><a tabindex="-1" class="czc-chip" href="#crm-pipeline">Territories</a><a tabindex="-1" class="czc-chip" href="#crm-reports">Forecasting</a><a tabindex="-1" class="czc-chip" href="#crm-reports">Reports</a><a tabindex="-1" class="czc-chip" href="#crm-reports">Analytics</a><a tabindex="-1" class="czc-chip" href="#crm-pipeline">Multi-currency</a><a tabindex="-1" class="czc-chip" href="#crm-pipeline">Quotes & orders</a><a tabindex="-1" class="czc-chip" href="#new-map">Map View</a></span></div></div><div class="czc-row is-rev"><div class="czc-track"><a class="czc-chip" href="#crm-web">Lead capture</a><a class="czc-chip" href="#new-enrichment">Lead enrichment</a><a class="czc-chip" href="#crm-chat">Omnichannel</a><a class="czc-chip" href="#crm-chat">WhatsApp</a><a class="czc-chip" href="#crm-chat">Instagram & Facebook</a><a class="czc-chip" href="#crm-web">Web forms</a><a class="czc-chip" href="#crm-web">E-commerce</a><a class="czc-chip" href="#new-everyone">Teamspaces</a><a class="czc-chip" href="#new-everyone">CRM for Everyone</a><span class="czc-dup" aria-hidden="true"><a tabindex="-1" class="czc-chip" href="#crm-web">Lead capture</a><a tabindex="-1" class="czc-chip" href="#new-enrichment">Lead enrichment</a><a tabindex="-1" class="czc-chip" href="#crm-chat">Omnichannel</a><a tabindex="-1" class="czc-chip" href="#crm-chat">WhatsApp</a><a tabindex="-1" class="czc-chip" href="#crm-chat">Instagram & Facebook</a><a tabindex="-1" class="czc-chip" href="#crm-web">Web forms</a><a tabindex="-1" class="czc-chip" href="#crm-web">E-commerce</a><a tabindex="-1" class="czc-chip" href="#new-everyone">Teamspaces</a><a tabindex="-1" class="czc-chip" href="#new-everyone">CRM for Everyone</a></span></div></div></div>
    <div class="czc-center">
      <span class="kicker">What Zoho CRM does</span>
      <h2 id="czc-title">Features that make <span>selling easier</span></h2>
      <p>Zoho CRM gives your team everything it needs to win more leads, close deals faster and measure performance. Click any feature to see how it works.</p>
      <a href="/contact-us" class="btn btn-primary" data-open-contact>Get a free consultation</a>
    </div>
  </section>

  <section class="czn section-alt" id="whats-new">
    <div class="container">
      <div class="section-head">
        <span class="kicker">What's new in 2025–2026</span>
        <h2>The latest Zoho CRM updates</h2>
        <p>Zoho CRM has changed a lot in the last year, especially with AI. These are the newest capabilities we now set up for our clients.</p>
      </div>
      <div class="czn-grid">
        <article class="czn-card" id="new-agents"><div class="czn-top"><span class="cz-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/><path d="M12 4v4"/></svg></span><em>New</em></div><h3>Zia Agents and digital employees</h3><p>Ready-made and custom AI agents that handle routine CRM work, such as qualifying leads, analysing deals and updating records, and can now be deployed as digital employees with their own role in your CRM.</p></article>
        <article class="czn-card" id="new-studio"><div class="czn-top"><span class="cz-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/></svg></span><em>New</em></div><h3>Zia Agent Studio</h3><p>A no-code builder for creating your own AI agents from a simple prompt, using hundreds of built-in actions across Zoho apps.</p></article>
        <article class="czn-card" id="new-vibe"><div class="czn-top"><span class="cz-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/></svg></span><em>New</em></div><h3>Vibe</h3><p>Describe what you need in plain language and Vibe builds it inside your CRM: custom pages, dashboards, trackers and internal tools, working on your live data.</p><a class="czn-more" href="/zoho-products/crm/vibe">Learn more about Vibe →</a></article>
        <article class="czn-card" id="new-llm"><div class="czn-top"><span class="cz-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg></span><em>New</em></div><h3>Zia LLM and your choice of AI model</h3><p>Zoho's own Zia LLM keeps your data on Zoho servers, and you can also connect other models such as Claude, Gemini, Cohere or OpenAI for Zia features.</p></article>
        <article class="czn-card" id="new-prompts"><div class="czn-top"><span class="cz-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M9 11h6M9 14h4"/></svg></span><em>New</em></div><h3>Smart Prompts and Record Assistant</h3><p>AI prompts built into records that summarise history, suggest next steps and draft emails, so reps prepare for every call in seconds.</p></article>
        <article class="czn-card" id="new-insights"><div class="czn-top"><span class="cz-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 14l3-3 3 2 5-6"/><circle cx="18" cy="7" r="1.5"/></svg></span><em>New</em></div><h3>Zia Dashboard Insights and smarter forecasts</h3><p>Zia explains what is changing in your dashboards and forecasts, turning charts into clear points your managers can act on.</p></article>
        <article class="czn-card" id="new-everyone"><div class="czn-top"><span class="cz-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5"/><path d="M15 15.5c2.6 0 4.6 1.3 5.5 4"/></svg></span><em>New</em></div><h3>CRM for Everyone and Teamspaces</h3><p>A redesigned interface where sales, marketing and support teams each get their own teamspace and modules, while sharing one customer record.</p></article>
        <article class="czn-card" id="new-map"><div class="czn-top"><span class="cz-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg></span><em>New</em></div><h3>Map View and smart addresses</h3><p>Structured address fields and an interactive map of your records, with nearby filters and distance sorting to plan field visits.</p></article>
        <article class="czn-card" id="new-enrichment"><div class="czn-top"><span class="cz-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.3-4.3"/><path d="M11 8v6M8 11h6"/></svg></span><em>New</em></div><h3>Data enrichment</h3><p>Complete lead and company records automatically with firmographic and contact details, so your team spends less time researching.</p></article>
        <article class="czn-card" id="new-command"><div class="czn-top"><span class="cz-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/></svg></span><em>New</em></div><h3>CommandCenter</h3><p>Design complete customer journeys across sales, marketing and support, now available as its own application in Zoho One and CRM Plus.</p></article>
        <article class="czn-card" id="new-kiosk"><div class="czn-top"><span class="cz-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg></span><em>New</em></div><h3>Kiosk Studio</h3><p>Guided, step-by-step screens for your team, such as onboarding checklists or service forms, built without code on top of CRM data.</p></article>
        <article class="czn-card" id="new-approvals"><div class="czn-top"><span class="cz-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg></span><em>New</em></div><h3>Approvals for every edition</h3><p>Approval processes are now available in the Standard and Professional editions, not only in the higher plans.</p></article>
      </div>
      <p class="czn-note">Some new features depend on your Zoho CRM edition and the Zoho data centre your account runs in, and Zoho releases them in phases. We confirm exactly what is available for your account during the consultation.</p>
    </div>
  </section>

  ${FEATURES.map(
    (f, i) => `
  <section class="cz-feature${i % 2 ? " is-flip section-alt" : ""}" id="crm-${f.k}">
    <div class="container cz-feature-grid">
      <div class="cz-feature-text">
        <span class="cz-kicker">${ICON[f.k]}${f.kicker}</span>
        <h2>${f.title}</h2>
        <p>${f.text}</p>
        <ul class="feature-list">${f.points.map((p) => `<li><span class="check">${check}</span>${p}</li>`).join("")}</ul>
      </div>
      <div class="cz-feature-visual">${VIS[f.k]}</div>
    </div>
  </section>`
  ).join("")}

  <section class="cz-integrations" id="crm-integrations">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Integrations</span>
        <h2>Connected to the tools you already use</h2>
        <p>We connect Zoho CRM to your messaging, website, store, finance and AI tools, so data flows automatically instead of being copied by hand.</p>
      </div>
      <div class="cz-int-grid">${INTEGRATIONS.map(([n, img, txt]) => `<div class="cz-int">${img ? `<img src="${img}" alt="" height="28" loading="lazy">` : `<span class="cz-int-txt">${txt}</span>`}<b>${n}</b></div>`).join("")}</div>
      <p class="cz-center-link"><a href="/integrations/">See all integrations</a></p>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Built for the region</span>
        <h2>Zoho CRM, set up for how business works in MENA</h2>
      </div>
      <div class="cz-region">${REGION.map(([ic, t, d]) => `<div class="cz-region-card"><div class="cz-ic">${ICON[ic]}</div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>
      ${deep.points ? `<div class="cz-setup"><h3>What we set up for you</h3><ul class="feature-list">${deep.points.map((p) => `<li><span class="check">${check}</span>${p}</li>`).join("")}</ul></div>` : ""}
    </div>
  </section>

  ${crmReviews.length ? `
  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker" id="crm-reviews">Client feedback</span>
        <h2>What our CRM clients say</h2>
      </div>
      <div class="cz-reviews">${crmReviews.map((t) => `
        <figure class="cz-review">
          <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9.6 6C6.5 7.3 4.5 10 4.5 13.6V18h6v-6H7.6c.2-2 1.4-3.6 3.2-4.4zM19.1 6c-3.1 1.3-5.1 4-5.1 7.6V18h6v-6h-2.9c.2-2 1.4-3.6 3.2-4.4z"/></svg>
          <blockquote>${t.quote}</blockquote>
          <figcaption><span class="cz-review-logo"><img src="/images/clients/${t.logo}" alt="${t.company} logo" loading="lazy"></span><span><strong>${t.company}</strong><small>Zoho CRM client</small></span></figcaption>
        </figure>`).join("")}
      </div>
    </div>
  </section>` : ""}

  <section class="section-alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker" id="editions">Editions</span>
        <h2>Which Zoho CRM edition fits you?</h2>
        <p>Zoho CRM comes in several editions, and Zoho updates what each one includes. This is a simple guide; we confirm the right edition, and the number of users, during a free consultation.</p>
      </div>
      <div class="cz-editions">${EDITIONS.map(([n, who, what], i) => `<div class="cz-edition${i === 2 ? " is-pop" : ""}">${i === 2 ? `<span class="cz-pop">Recommended</span>` : ""}<h3>${n}</h3><p class="cz-who">${who}</p><p>${what}</p></div>`).join("")}</div>
      <p class="cz-center-link"><a href="/contact-us" data-open-contact>Help me choose an edition</a></p>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head">
        <span class="kicker" id="crm-implementation">How we implement it</span>
        <h2>From first meeting to a CRM your team uses every day</h2>
        <p>The full stage-by-stage plan is on our <a href="/services/zoho-implementation">implementation page</a>.</p>
      </div>
      <ol class="about-timeline"><span class="about-tl-progress" aria-hidden="true"></span>
        ${STEPS.map(([ic, t, d], i) => `
        <li>
          <div class="about-tl-dot">${ICON[ic]}</div>
          <div class="about-tl-body"><span class="about-tl-when">Step ${i + 1}</span><h3>${t}</h3><p>${d}</p></div>
        </li>`).join("")}
      </ol>
    </div>
  </section>

  ${deep.faqs ? `
  <section class="section-alt">
    <div class="container faq cz-faq">
      <div class="section-head">
        <span class="kicker" id="crm-faq">FAQ</span>
        <h2>Zoho CRM: common questions</h2>
      </div>
      ${deep.faqs.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}
    </div>
  </section>` : ""}

  <section>
    <div class="container cz-more">
      ${deep.links ? `<div><h3>Go deeper</h3><div class="related-products">${deep.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}</div></div>` : ""}
      ${related.length ? `<div><h3>Other apps in ${product.category}</h3><div class="related-products">${related.map((p) => `<a href="/zoho-products/${p.slug}">${p.logo ? `<img src="/images/logos/${p.logo}" alt="" width="16" height="16" class="nav-app-icon">` : ""}${p.name}</a>`).join("")}</div></div>` : ""}
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Ready to set up Zoho CRM?</h2>
        <p>Share how your team sells today and we will recommend the right edition and a clear implementation plan.</p>
        <a href="/contact-us" class="btn btn-accent" data-open-contact>Book a free consultation</a>
      </div>
    </div>
  </section>`;
};
