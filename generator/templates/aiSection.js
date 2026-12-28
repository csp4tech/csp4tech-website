// Homepage AI section (Dec 2026): "AI built into your system".
// A live demo window plays like a short video: a question is typed, the AI
// thinks, then answers from (sample) business data and an agent prepares the
// next step for a person to approve. Zia has six examples; the Claude and
// ChatGPT buttons open three sales and revenue questions each, asked through
// Zoho MCP. The figures agree with each other across all examples. All conversations are in the HTML, so
// search engines and screen readers get the full content; assets/main.js
// plays them in turn and shows the final state for reduced-motion visitors.

const L = (n) => `/images/logos/${n}`;
// Assistant logos: Zoho's Zia, Anthropic's Claude and OpenAI's ChatGPT
// (official marks already used on the integrations pages).
const MODEL_LOGO = { Zia: "/images/logos/zia.svg", Claude: "/images/integration-logos/claude.svg", ChatGPT: "/images/integration-logos/openai.svg" };
const mlogo = (m, s = 16, cls = "aix-mlogo") => `<img class="${cls}" src="${MODEL_LOGO[m]}" alt="" width="${s}" height="${s}" loading="lazy" decoding="async">`;
const SPARK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 6.3L20.5 10.5l-6.3 2.2L12 19l-2.2-6.3L3.5 10.5l6.3-2.2z"/></svg>';
// Two-tone icons: soft fill (class "f") under a clear outline.
const ICON = {
  dash: '<rect class="f" x="3" y="4" width="18" height="16" rx="3"/><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 16.5v-3M12 16.5v-4.5M16 16.5v-2"/>',
  follow: '<path class="f" d="M3 6h18v12H3z"/><path d="M12 18H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3"/><path d="m3.5 7.5 8.5 6 8.5-6M14 18h7M18.5 15.5 21 18l-2.5 2.5"/>',
  late: '<path class="f" d="M5 3h10l4 4v14H5z"/><path d="M19 11V7l-4-4H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h5M9 9h5M9 13h3"/><circle cx="17" cy="17" r="4.5"/><path d="M17 15v2.2l1.5 1"/>',
  support: '<path class="f" d="M4 5h16v11h-8l-4 4v-4H4z"/><path d="M6 4h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4 4v-4H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="m9 10 2.2 2.2L15.5 8"/>',
  compare: '<rect class="f" x="13" y="5" width="6" height="15" rx="1.5"/><rect x="5" y="11" width="6" height="9" rx="1.5"/><rect x="13" y="5" width="6" height="15" rx="1.5"/><path d="M4 7l3-3 3 3M7 4v4"/>',
  trend: '<path class="f" d="M4 20V14l5-4 4 3 7-7v14z"/><path d="M3 20h18M4 14l5-4 4 3 7-7M15.5 6H20v4.5"/>',
  top: '<path class="f" d="M7 4h10v6a5 5 0 0 1-10 0z"/><path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 15v5M8.5 20h7"/>',
  target: '<circle class="f" cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="3.5"/><path d="M11 13l8-8M16 5l3-2v3h3l-2 2.5h-3z"/>',
  soon: '<rect class="f" x="4" y="5" width="16" height="15" rx="2.5"/><rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M4 10h16M9 15l2 2 4-4"/>',
  web: '<rect class="f" x="3" y="4" width="18" height="13" rx="2.5"/><path d="M5.5 4h13A2.5 2.5 0 0 1 21 6.5v8a2.5 2.5 0 0 1-2.5 2.5H13l-4 3.5V17H5.5A2.5 2.5 0 0 1 3 14.5v-8A2.5 2.5 0 0 1 5.5 4z"/><path d="M8 10.5h.01M12 10.5h.01M16 10.5h.01" stroke-width="2.4"/>',
  voice: '<rect class="f" x="9" y="3" width="6" height="11" rx="3"/><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/>',
  doc: '<path class="f" d="M6 3h8l4 4v14H6z"/><path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7zM14 3v4h4M9 12h6M9 16h4"/>',
  book: '<path class="f" d="M3 5h9v15H3z"/><path d="M12 6.5C10 5 6.5 4.5 3 5v13.5c3.5-.5 7 0 9 1.5 2-1.5 5.5-2 9-1.5V5c-3.5-.5-7 0-9 1.5zM12 6.5V20"/>',
  flow: '<rect class="f" x="3" y="4" width="7" height="6" rx="1.5"/><rect x="3" y="4" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="7" height="6" rx="1.5"/><path d="M10 7h5a2.5 2.5 0 0 1 2.5 2.5V14M14 17H9a2.5 2.5 0 0 1-2.5-2.5V10"/>',
  plus: '<circle class="f" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  best: '<path class="f" d="M4 20a7 7 0 0 1 14 0z"/><circle cx="10" cy="8.5" r="3.5"/><path d="M3.5 20a6.5 6.5 0 0 1 11-4.7M18 13l1.3 2.6 2.9.4-2.100 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.100-2 2.9-.4z"/>',
};
const ico = (k, s = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

const SCENARIOS = [
  {
    say: "AI Support", tab: "Dashboards and apps", tabText: "Describe what you need, and Zoho CRM Vibe builds it", icon: "dash", model: "Zia", vibe: true,
    q: "Create a sales performance dashboard for December, by salesperson.",
  },
];

// Question and answer examples. Our own simple chat design, not a copy of either
// product's screen. "part" pieces appear one after the other.
const tbl = (head, rows, cls = "") => `<table class="ch-table ${cls}"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((x) => `<tr>${x.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const up = (t) => `<em class="up${/pts/.test(t) ? "" : " num"}">${t}</em>`;
const down = (t) => `<em class="down${/pts/.test(t) ? "" : " num"}">${t}</em>`;
const MONTHS = [["Jul", 268, 25], ["Aug", 291, 27], ["Sep", 283, 26], ["Oct", 334, 30], ["Nov", 367, 32], ["Dec", 412, 38]];
const ASSISTANTS = [
  {
    model: "Zia", tab: "Sales follow-up", tabText: "See the deals with no activity and prepare follow-up emails", icon: "follow", app: ["crm.svg", "Zoho CRM", "Read the open deals and their last activity"],
    q: "Which deals have had no activity for 14 days?",
    a: "4 deals have had no activity for 14 days or more. Together they are worth $182,400.",
    part: tbl(["Deal", "Amount", "Days waiting"], [["Cedar Logistics", "$64,000", "23"], ["Beirut Print House", "$48,500", "17"], ["Gulf Hospitality", "$41,900", "15"], ["Byblos Foods", "$28,000", "14"]]),
    end: "Cedar Logistics is the largest deal and has waited the longest, so I suggest starting there.",
    ok: ["Prepare 4 follow-up emails for your review?", "Approve", "4 drafts are ready. Nothing was sent."],
  },
  {
    model: "Zia", tab: "Overdue invoices", tabText: "See which customers are late and prepare reminders", icon: "late", app: ["books.svg", "Zoho Books", "Read the overdue invoices"],
    q: "Which customers have overdue invoices over $5,000?",
    a: "3 customers are late. Together they owe $41,750.",
    part: tbl(["Customer", "Amount", "Days late"], [["Byblos Foods", "$18,200", "34"], ["Olaya Office Supply", "$14,300", "21"], ["Marina Clinics", "$9,250", "12"]]),
    end: "Byblos Foods is the most urgent. It has the largest amount and the longest delay.",
    ok: ["Prepare 3 reminder emails for your review?", "Approve", "3 drafts are ready. Nothing was sent."],
  },
  {
    model: "Zia", tab: "Inventory", tabText: "See what is running out and prepare purchase orders", icon: "dash", app: ["inventory.svg", "Zoho Inventory", "Read the stock and the reorder levels"],
    q: "Which items are running out?",
    a: "4 items are below their reorder level, and 2 of them can run out this week.",
    part: tbl(["Item", "In stock", "Reorder level", "Days left"], [["Office chair", "6", "20", "2"], ["Desk lamp", "14", "40", "5"], ["Filing cabinet", "9", "15", "11"], ["Meeting table", "3", "5", "14"]]),
    end: "Order the office chairs first. The stock is enough for only 2 days.",
    ok: ["Prepare 2 purchase orders for your review?", "Approve", "2 draft purchase orders are ready. Nothing was sent."],
  },
  {
    model: "Zia", tab: "Projects", tabText: "See which tasks are late and who works on them", icon: "dash", app: ["projects.svg", "Zoho Projects", "Read the open tasks and their due dates"],
    q: "Which project tasks are overdue?",
    a: "3 tasks are overdue, in 2 projects.",
    part: tbl(["Task", "Project", "Owner", "Days late"], [["Approve the floor plan", "Harbor Clinics", "Maya Khoury", "6"], ["Install the lighting", "Harbor Clinics", "Ali Mansour", "4"], ["Deliver the furniture", "Olaya Office Supply", "Rami Daher", "3"]]),
    end: "Start with the floor plan. The lighting cannot be installed before it is approved.",
    ok: ["Send a reminder to the 3 task owners?", "Approve", "3 reminders sent from Zoho Projects"],
  },
  {
    model: "Zia", tab: "Customer support", tabText: "Summarise support requests and prepare the replies", icon: "support", app: ["desk.svg", "Zoho Desk", "Read the urgent tickets from today"],
    q: "Summarise today's urgent support tickets.",
    a: "There are 5 urgent tickets. 3 are delivery delays from the same warehouse, and 2 are password questions.",
    part: tbl(["Ticket", "Subject", "Status"], [["#5521", "Delivery delay", "Assigned"], ["#5524", "Delivery delay", "Assigned"], ["#5527", "Delivery delay", "Assigned"], ["#5530", "Password reset", "Reply ready"], ["#5533", "Password reset", "Reply ready"]]),
    end: "The warehouse team is already working on the 3 delays.",
    ok: ["Send the 2 prepared replies?", "Approve", "2 replies sent from Zoho Desk"],
  },
  {
    model: "Claude", tab: "Compare two months", tabText: "How sales changed from November to December", icon: "compare", app: ["crm.svg", "Zoho CRM", "Read the deals won in November and December"],
    q: "How were our sales in December compared with November?",
    a: "December was stronger than November. Revenue went up by 12.4%, and the team won 6 more deals.",
    part: tbl(["Sales", "November", "December", "Change"], [["Revenue", "$366,500", "$412,000", up("+12.4%")], ["Deals won", "32", "38", up("+18.8%")], ["Win rate", "28%", "32%", up("+4 pts")], ["Average deal", "$11,453", "$10,842", down("-5.3%")]]),
    end: "The growth came from more deals, not from bigger ones. The average deal was 5.3% smaller, so I suggest checking the discounts given in December.",
  },
  {
    model: "Claude", tab: "Revenue by month", tabText: "A chart of the last six months", icon: "trend", app: ["crm.svg", "Zoho CRM", "Read the deals won from July to December"],
    q: "Show our revenue for the last six months as a chart.",
    a: "Here is your revenue from July to December, in thousands of dollars.",
    part: `<div class="ch-chart">${MONTHS.map(([m, v]) => `<span style="--h:${Math.round((v / 412) * 100)}%"><b>$${v}K</b><i></i><small>${m}</small></span>`).join("")}</div>`,
    end: "The total is about $1.95 million. December was the best month, and September was the only month lower than the one before it.",
  },
  {
    model: "Claude", tab: "Top salespeople", tabText: "Who brought the most revenue this month", icon: "top", app: ["crm.svg", "Zoho CRM", "Read the deals won in December by owner"],
    q: "Which salesperson brought the most revenue in December?",
    a: "Karim Saad, with $142,000 from 14 deals. That is 34% of the revenue for the month.",
    part: tbl(["Salesperson", "Deals", "Revenue", "Average deal"], [["Karim Saad", "14", "$142,000", "$10,143"], ["Lara Haddad", "11", "$108,000", "$9,818"], ["Omar Fares", "8", "$94,000", "$11,750"], ["Nour Aoun", "5", "$68,000", "$13,600"]]),
    end: "Nour Aoun won only 5 deals, but her average deal is the highest on the team.",
  },
  {
    model: "ChatGPT", tab: "Revenue and target", tabText: "Where the month stands today", icon: "target", app: ["crm.svg", "Zoho CRM", "Read the December deals and the monthly target"],
    q: "What is our revenue this month, and did we reach the target?",
    a: "Yes. Revenue is $412,000, which is 103% of the $400,000 target.",
    part: `<div class="ch-goal"><u><i></i></u><small><span>$0</span><span>Target $400,000</span></small></div>` + tbl(["Product line", "Revenue", "Share"], [["Office furniture", "$186,000", "45%"], ["Lighting", "$124,000", "30%"], ["Accessories", "$102,000", "25%"]]),
    end: "Office furniture brought almost half of the revenue. You are $12,000 above the target.",
  },
  {
    model: "ChatGPT", tab: "Deals closing soon", tabText: "Which open deals to follow this week", icon: "soon", app: ["crm.svg", "Zoho CRM", "Read the open deals with a closing date this week"],
    q: "Which open deals can close this week?",
    a: "4 deals can close this week. Together they are worth $146,500.",
    part: tbl(["Deal", "Amount", "Stage", "Chance"], [["Harbor Clinics", "$52,000", "Negotiation", "80%"], ["Northline Foods", "$41,500", "Proposal", "60%"], ["Olaya Office Supply", "$33,000", "Negotiation", "75%"], ["Marina Clinics", "$20,000", "Proposal", "50%"]]),
    end: "Start with Harbor Clinics. It is the largest deal and the closest to signing.",
    ok: ["Create 4 follow-up tasks in Zoho CRM?", "Approve", "4 tasks created in Zoho CRM"],
  },
  {
    model: "ChatGPT", tab: "Best customers", tabText: "Who bought the most this year", icon: "best", app: ["books.svg", "Zoho Books", "Read the paid invoices for this year"],
    q: "Who are our five best customers this year?",
    a: "These five customers paid the most this year.",
    part: tbl(["Customer", "Paid this year", "Invoices"], [["Cedar Logistics", "$214,000", "18"], ["Harbor Clinics", "$188,000", "12"], ["Olaya Office Supply", "$156,000", "21"], ["Marina Clinics", "$131,000", "9"], ["Byblos Foods", "$97,000", "14"]]),
    end: "Byblos Foods is on the list, but it also has an overdue invoice of $18,200. A call this week would help.",
  },
];
const TAB_LOGO = { "Dashboards and apps": "zia.svg", "Sales follow-up": "crm.svg", "Overdue invoices": "books.svg", "Inventory": "inventory.svg", "Projects": "projects.svg", "Customer support": "desk.svg" };
const ALL = SCENARIOS.concat(ASSISTANTS);

// The ring of colour cards. Every agent opens its own page; WhatsApp jumps to
// its chat example under the ring. .svg = a logo, anything else = ICON.
// [logo, label, name, text, link, colour, has an example]
const AGENTS = [
  ["whatsapp", "WhatsApp", "WhatsApp Agent", "Replies to your customers automatically, in Arabic or English, at any hour.", "#whatsapp-agent", "#15803D", 1],
  ["crm.svg", "CRM", "CRM Agent", "Ranks new leads, assigns each one to the right salesperson and reminds them to follow up.", "/ai-apps/crm-ai-agent", "#E11D48", 1],
  ["books.svg", "Accounting", "Accounting Agent", "Matches payments with invoices and prepares reminders for late customers.", "/ai-apps/accounting-ai-agent", "#059669", 1],
  ["people.svg", "HR", "HR Agent", "Answers staff questions about leave and company policies, and prepares requests for HR to approve.", "/ai-apps/hr-ai-agent", "#C2620A", 1],
  ["web", "Website", "Website Chatbot", "Answers the visitors of your website from your own data, day and night.", "/ai-apps/ai-chatbot-development", "#0369A1"],
  ["voice", "Phone", "Voice Agent", "Answers simple calls and passes the other calls to your team.", "/ai-apps/ai-voice-agents", "#0F766E"],
  ["doc", "Documents", "Document Agent", "Reads invoices and contracts, and fills in the fields for your team to check.", "/ai-apps/ai-document-processing", "#A16207"],
  ["plus", "Custom", "Your Own Agent", "Tell us the task, and we design the agent for it.", "/ai-apps/ai-agent-development", "#14294D"],
  ["flow", "Back office", "Back-Office Agent", "Does the repeated office work between your systems.", "/ai-apps/ai-business-automation", "#C2410C"],
  ["book", "Knowledge", "Knowledge Agent", "Finds the answers in your company documents and shows where they come from.", "/ai-apps/ai-knowledge-base-development", "#2563EB"],
  ["desk.svg", "Support", "Customer Service Agent", "Sorts the support requests and prepares the replies for approval.", "/ai-apps/ai-customer-service-automation", "#15803D"],
  ["follow", "Sales", "Sales Follow-up Agent", "Prepares follow-ups and quotes, so no deal is forgotten.", "/ai-apps/ai-sales-automation", "#BE185D"],
  ["inventory.svg", "ERP", "ERP Agent", "Checks stock and orders, alerts you to shortages and prepares purchase orders for approval.", "/ai-apps/erp-ai-agent", "#4F46E5", 1],
];
const ring = () => `
        <div class="rg" data-ring>
          <div class="rg-view" role="group" aria-label="AI agents"><ul class="rg-track">
            ${AGENTS.map(([ic, tag, name, text, href, col, ex]) => `<li class="rg-item"><a class="rg-card" href="${href}" style="--ac:${col}" draggable="false">
              <span class="rg-art" aria-hidden="true"><span class="rg-tag">${SPARK} ${tag}</span><span class="rg-ic">${ic === "whatsapp" ? '<img src="/images/integration-logos/whatsapp.svg" alt="" width="36" height="36" loading="lazy" decoding="async" draggable="false">' : /svg$/.test(ic) ? `<img src="${L(ic)}" alt="" width="36" height="36" loading="lazy" decoding="async" draggable="false">` : ico(ic, 34)}</span></span>
              <span class="rg-body"><b>${name}</b><span>${text}</span><em>${ex ? "See an example →" : "Learn more →"}</em></span>
            </a></li>`).join("")}
          </ul></div>
          <div class="rg-nav" hidden><button type="button" data-ring-go="-1" aria-label="Previous agent">${vi('<path d="M15 5l-7 7 7 7"/>', 20)}</button><button type="button" data-ring-stop aria-label="Stop the movement"><i></i></button><button type="button" data-ring-go="1" aria-label="Next agent">${vi('<path d="M9 5l7 7-7 7"/>', 20)}</button></div>
        </div>`;

// WhatsApp examples: "c" is the customer, "a" the AI agent, "s" what was saved in Zoho.
const WA = [
  ["Order status", [["c", "Hello, where is my order 5521?", "22:14"], ["a", "Hello Rana. Your order left the warehouse today. It will arrive tomorrow between 10:00 and 13:00.", "22:14"], ["c", "Can I change the address?", "22:15"], ["a", "Yes. Please send me the new address, and our delivery team will confirm it in the morning.", "22:15"], ["s", "Chat saved in Zoho CRM, and a task created for the delivery team"]]],
  ["Appointment", [["c", "I want to book a visit on Thursday.", "19:40"], ["a", "We have two free times on Thursday: 11:00 and 16:30. Which one suits you?", "19:40"], ["c", "16:30 please", "19:41"], ["a", "Your visit is booked for Thursday at 16:30. We will send you a reminder one day before.", "19:41"], ["s", "Appointment added to Zoho Bookings"]]],
  ["New customer", [["c", "Do you sell office chairs? I need 20.", "21:05"], ["a", "Yes, we have three models. Can I have your name and your company name?", "21:05"], ["c", "Maya, from Cedar Logistics", "21:06"], ["a", "Thank you, Maya. Our sales team has your request and will contact you in the morning.", "21:06"], ["s", "New lead created in Zoho CRM, assigned to Karim Saad"]]],
];
const waCard = () => `
        <div class="wag" id="whatsapp-agent" data-wa>
          <div class="wa-text">
            <span class="wa-logo"><img src="/images/integration-logos/whatsapp.svg" alt="" width="34" height="34" loading="lazy" decoding="async"></span>
            <h4>WhatsApp AI agent with auto reply</h4>
            <p>Your customers can write at any hour. The agent replies in Arabic or English, using your own data.</p>
            <ul>${["Replies automatically, also after working hours", "Answers questions about products, orders and appointments", "Saves the chat and creates the lead in Zoho CRM", "Passes the chat to your team when a person is needed"].map((t) => `<li>${vi(VI.check, 13)}${t}</li>`).join("")}</ul>
            <div class="wa-act"><a href="/contact-us" class="btn btn-primary" data-open-contact data-contact-mode="demo">Request a demo</a><a href="/integrations/whatsapp-zoho-integration" class="wa-link">How it works with Zoho</a></div>
          </div>
          <div class="wa-demo">
            <div class="wa-pick" role="group" aria-label="WhatsApp examples">${WA.map(([n], i) => `<button type="button" class="${i ? "" : "on"}" aria-pressed="${i ? "false" : "true"}" data-wa-pick="${i}">${n}</button>`).join("")}</div>
            <div class="wa-phone">
              <div class="wa-top"><span class="wa-ava">CT</span><div><b>Cedar Trading</b><small>AI assistant, replies automatically</small></div></div>
              ${WA.map(([, m], i) => `<div class="wa-chat" data-wa-chat="${i}"${i ? " hidden" : ""}>${m.map(([k, t, h], n) => `<p class="wa-${k}" style="--n:${n}">${k === "s" ? vi(VI.check, 12) : ""}<span>${t}</span>${h ? `<time>${h}</time>` : ""}</p>`).join("")}</div>`).join("")}
            </div>
            <small class="wa-note">Example with sample data.</small>
          </div>
        </div>`;



// Original CSP4TECH assistant character (our own design, not a copy of any
// brand's mascot): a rounded screen-head robot with a CSP4TECH star on its
// chest. CSS makes it float, blink and wave; main.js makes its eyes follow
// the pointer and changes its speech bubble with each demo example.
const BOT = `
        <div class="aix-bot" aria-hidden="true">
          <div class="aix-bot-say"><span data-aix-say>AI Support</span></div>
          <svg class="aix-bot-svg" viewBox="0 0 200 230" width="200" height="230">
            <defs>
              <linearGradient id="botBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6ECF4"/></linearGradient>
              <linearGradient id="botPlate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8FAFD"/><stop offset="1" stop-color="#EEF2F8"/></linearGradient>
              <linearGradient id="botScreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1E3A8A"/><stop offset="1" stop-color="#0B1736"/></linearGradient>
              <radialGradient id="botGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#14B8A6" stop-opacity=".45"/><stop offset="1" stop-color="#14B8A6" stop-opacity="0"/></radialGradient>
            </defs>
            <ellipse class="aix-bot-shadow" cx="100" cy="220" rx="42" ry="7" fill="#0F2A52" opacity=".12"/>
            <g class="aix-bot-float">
              <ellipse cx="100" cy="198" rx="32" ry="9" fill="url(#botGlow)"/>
              <!-- arms: simple round hands on both sides -->
              <g class="aix-bot-arm-l">
                <path d="M68 132 q-16 8 -20 28" fill="none" stroke="#CBD5E1" stroke-width="9" stroke-linecap="round"/>
                <circle cx="47" cy="162" r="8.5" fill="#fff" stroke="#CBD5E1" stroke-width="3"/>
              </g>
              <g class="aix-bot-arm-r">
                <path d="M132 132 q26 -4 36 -34" fill="none" stroke="#CBD5E1" stroke-width="9" stroke-linecap="round"/>
                <circle class="aix-bot-hand" cx="170" cy="92" r="8.5" fill="#fff" stroke="#CBD5E1" stroke-width="3"/>
              </g>
              <!-- body with chest panel -->
              <rect x="64" y="114" width="72" height="72" rx="26" fill="url(#botBody)" stroke="#D6DFEA" stroke-width="1.5"/>
              <rect x="76" y="126" width="48" height="44" rx="16" fill="url(#botPlate)" stroke="#E2E8F0" stroke-width="1.2"/>
              <g transform="translate(100 148) scale(.82)">
                <g stroke-width="4.2" stroke-linecap="round">
                  <line x1="0" y1="-15" x2="0" y2="-6" stroke="#00A896"/><line x1="10.6" y1="-10.6" x2="4.2" y2="-4.2" stroke="#F26522"/>
                  <line x1="15" y1="0" x2="6" y2="0" stroke="#C8203A"/><line x1="10.6" y1="10.6" x2="4.2" y2="4.2" stroke="#C8203A"/>
                  <line x1="0" y1="15" x2="0" y2="6" stroke="#6A3580"/><line x1="-10.6" y1="10.6" x2="-4.2" y2="4.2" stroke="#2F6390"/>
                  <line x1="-15" y1="0" x2="-6" y2="0" stroke="#00A896"/><line x1="-10.6" y1="-10.6" x2="-4.2" y2="-4.2" stroke="#00A896"/>
                </g>
              </g>
              <circle cx="94" cy="177" r="2" fill="#14B8A6"/><circle cx="100" cy="177" r="2" fill="#CBD5E1"/><circle cx="106" cy="177" r="2" fill="#CBD5E1"/>
              <!-- neck -->
              <rect x="90" y="104" width="20" height="12" rx="4" fill="#CBD5E1"/>
              <!-- antenna -->
              <line x1="100" y1="30" x2="100" y2="16" stroke="#CBD5E1" stroke-width="3.5" stroke-linecap="round"/>
              <circle cx="100" cy="12" r="7" fill="none" stroke="#14B8A6" stroke-opacity=".3" stroke-width="2"/>
              <circle class="aix-bot-light" cx="100" cy="12" r="4.5" fill="#14B8A6"/>
              <!-- ear pods -->
              <circle cx="43" cy="68" r="9" fill="#E2E8F0" stroke="#D6DFEA" stroke-width="1.5"/><circle cx="43" cy="68" r="3" fill="#14B8A6"/>
              <circle cx="157" cy="68" r="9" fill="#E2E8F0" stroke="#D6DFEA" stroke-width="1.5"/><circle cx="157" cy="68" r="3" fill="#14B8A6"/>
              <!-- head and visor -->
              <rect x="46" y="30" width="108" height="76" rx="28" fill="url(#botBody)" stroke="#D6DFEA" stroke-width="1.5"/>
              <rect x="56" y="41" width="88" height="54" rx="20" fill="url(#botScreen)"/>
              <path d="M66 50 q14 -5 34 -4" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="4" stroke-linecap="round"/>
              <g class="aix-bot-eyes">
                <rect class="aix-bot-eye" x="80" y="58" width="10" height="18" rx="5" fill="#5EEAD4"/>
                <rect class="aix-bot-eye" x="110" y="58" width="10" height="18" rx="5" fill="#5EEAD4"/>
              </g>
              <path class="aix-bot-smile" d="M93 84 q7 4 14 0" fill="none" stroke="#5EEAD4" stroke-width="2.6" stroke-linecap="round"/>
            </g>
          </svg>
        </div>`;

// Vibe-style builder (inspired by Zoho CRM Vibe, our own design). A realistic
// CRM app frame: the request is typed on the Vibe page, the app is built in a
// split view, then published as a new tab. Played by its own timeline in
// assets/main.js (stages st-type, st-build, st-done, st-pub on the frame).
const vi = (d, s = 15) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const VI = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  report: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  pie: '<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
  lead: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  contact: '<circle cx="12" cy="9" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  deal: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2"/>',
  fc: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  dash: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21h4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
};
const spark = (n) => `<svg viewBox="0 0 40 16" preserveAspectRatio="none" aria-hidden="true"><polyline points="${n}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
function vibeConversation(s, i) {
  const reps = [["KS", "Karim Saad", 14, "$142K", 100, "#14294D"], ["LH", "Lara Haddad", 11, "$108K", 76, "#007A71"], ["OF", "Omar Fares", 8, "$94K", 66, "#B4602E"], ["NA", "Nour Aoun", 5, "$68K", 48, "#4B6B8A"]];
  return `
          <div class="aix-conv aix-vibe" data-aix-conv="${i}" data-aix-say-text="${s.say.replace(/"/g, "&quot;")}" data-aix-model-name="${s.model}" data-vb-q="${s.q.replace(/"/g, "&quot;")}"${i ? " hidden" : ""}>
            <div class="vb-app">
              <aside class="vb-side">
                <div class="vb-brand"><img src="/images/logos/crm.svg" alt="" width="20" height="20" loading="lazy"><b>Zoho CRM</b></div>
                <span class="vb-nav">${vi(VI.home)}<span>Home</span></span>
                <span class="vb-nav">${vi(VI.report)}<span>Reports</span></span>
                <span class="vb-nav">${vi(VI.pie)}<span>Analytics</span></span>
                <span class="vb-nav is-on">${SPARK}<span>Vibe</span></span>
                <span class="vb-nav vb-new">${vi(VI.dash)}<span>Sales Performance</span><em>New</em></span>
                <small class="vb-sec">SALES</small>
                <span class="vb-nav">${vi(VI.lead)}<span>Leads</span></span>
                <span class="vb-nav">${vi(VI.contact)}<span>Contacts</span></span>
                <span class="vb-nav">${vi(VI.deal)}<span>Deals</span></span>
                <span class="vb-nav">${vi(VI.fc)}<span>Forecasts</span></span>
              </aside>
              <div class="vb-main">
                <div class="vb-top">
                  <b class="vb-title"><span class="t1">Vibe</span><span class="t2">Sales Performance</span></b>
                  <span class="vb-search">${vi(VI.search, 13)}Search records</span>
                  <span class="vb-ic">${vi(VI.bell, 15)}</span>
                  <span class="vb-me">SK</span>
                </div>
                <div class="vb-canvas">
                  <!-- stage 1: greeting and prompt -->
                  <div class="vb-hello">
                    <span class="vb-orb">${SPARK}</span>
                    <h4>Good afternoon, <span>Sami</span></h4>
                    <p>What would you like to build today?</p>
                    <div class="vb-prompt"><span data-vb-typed></span><i class="vb-caret"></i><span class="vb-send">${vi('<path d="M12 19V5M5 12l7-7 7 7"/>', 14)}</span></div>
                    <div class="vb-sugg"><span>${vi(VI.dash, 13)}Pipeline tracker</span><span>${vi(VI.report, 13)}Commission calculator</span><span>${vi(VI.deal, 13)}Inventory tracker</span></div>
                  </div>
                  <!-- stage 2+: build view -->
                  <div class="vb-build">
                    <div class="vb-chat">
                      <p class="vb-ask">${s.q}</p>
                      <div class="vb-steps">
                        <b>${SPARK} Building Sales Performance</b>
                        <span>${vi(VI.check, 11)}Read Deals, Users and Products fields</span>
                        <span>${vi(VI.check, 11)}Planned KPIs, a revenue trend and a leaderboard</span>
                        <span>${vi(VI.check, 11)}Built the layout and connected live data</span>
                      </div>
                      <p class="vb-done">Sales Performance is ready. Only field names were shared with the AI.</p>
                      <div class="vb-edit-ask"><p>Change the headline to "Best December on record."</p><span>${vi('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8 8"/>', 12)}snip-selection.png</span></div>
                      <p class="vb-think"><i></i>Thinking…</p>
                      <p class="vb-edit-done">The headline now reads: <b>"Best December on record."</b></p>
                      <div class="vb-input">Use @ to add context, / for quick prompts</div>
                    </div>
                    <div class="vb-preview">
                      <div class="vb-ph">
                        <span class="vb-ph-t">${SPARK}<b>Sales Performance</b>${vi('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', 13)}</span>
                        <span class="vb-ph-a">
                          <i>${vi('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>', 13)}</i>
                          <i class="vb-snip">${vi('<path d="M4 4l7 17 2-7 7-2z"/>', 13)}</i>
                          <i>${vi('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>', 13)}</i>
                          <em class="vb-cancel">Cancel</em>
                          <span class="vb-pub"><span class="p1">Publish</span><span class="p2">Published</span></span>
                        </span>
                      </div>
                      <div class="vb-skel"><i></i><i></i><i></i><i></i><i class="w2"></i><i class="w2"></i></div>
                      <div class="vb-dash">
                        <div class="vb-hero">
                          <div>
                            <small class="vb-kick">CEDAR TRADING · SALES TEAM</small>
                            <h5 class="vb-hl"><span class="h1a">December is our strongest month this year.</span><span class="h1b">Best December on record.</span></h5>
                            <p>Revenue, pipeline and the deals worth acting on this week.</p>
                          </div>
                          <span class="vb-status"><i></i>Monthly target <b>103%</b></span>
                        </div>
                        <div class="vb-kpis">
                          ${[
                            ['<path d="M12 3v18M17 7H9.5a2.5 2.5 0 0 0 0 5h5a2.5 2.5 0 0 1 0 5H7"/>', "Revenue", "$412K", "12.4%", "up", "vs. November", "#14294D"],
                            ['<path d="M20 6 9 17l-5-5"/>', "Deals won", "38", "18.8%", "up", "6 more than Nov", "#007A71"],
                            ['<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>', "Win rate", "32%", "4 pts", "up", "of closed deals", "#4B6B8A"],
                            ['<path d="M3 7h18l-2 12H5z"/><path d="M8 7V5h8v2"/>', "Open pipeline", "$1.24M", "3.1%", "down", "64 open deals", "#B4602E"],
                          ].map(([ic, l, v, c, dir, note, col]) => `<div class="vb-kpi"><div class="vb-kt"><span class="vb-ki" style="--c:${col}">${vi(ic, 13)}</span><em class="${dir}">${dir === "up" ? "&#8599;" : "&#8600;"} ${c}</em></div><small>${l}</small><b>${v}</b><span class="vb-kn">${note}</span></div>`).join("")}
                        </div>
                        <div class="vb-row">
                          <div class="vb-card vb-perf" data-vb-perf>
                            <div class="vb-ch"><b>Monthly results</b><span class="vb-seg"><button type="button" class="on" data-vb-seg="rev">Revenue</button><button type="button" data-vb-seg="deals">Deals</button></span></div>
                            <div class="vbx-plot">
                              <div class="vbx-y rev"><span>$450K</span><span>$300K</span><span>$150K</span><span>$0</span></div>
                              <div class="vbx-y deals"><span>45</span><span>30</span><span>15</span><span>0</span></div>
                              <div class="vbx-bars">${MONTHS.map(([m, v, n]) => `<span style="--r:${(v / 450).toFixed(3)};--d:${(n / 45).toFixed(3)}"><i><b class="rev">$${v}K</b><b class="deals">${n}</b></i><small>${m}</small></span>`).join("")}</div>
                            </div>
                          </div>
                          <div class="vb-card vb-lead">
                            <div class="vb-ch"><b>Top salespeople</b><span class="vb-chip">December</span></div>
                            ${reps.map(([ini, n, deals, rev, pct, col]) => `<div class="vb-rep"><span class="vb-av" style="background:${col}">${ini}</span><div><b>${n}</b><u><i style="--w:${pct}%"></i></u></div><small>${deals} deals</small><strong>${rev}</strong></div>`).join("")}
                          </div>
                        </div>
                        <div class="vb-card vbx-deals">
                          <div class="vb-ch"><b>Deals closing this week</b><span class="vb-chip">4 deals · $146,500</span></div>
                          ${tbl(["Deal", "Stage", "Owner", "Amount"], [["Harbor Clinics", '<em class="st a">Negotiation</em>', "Karim Saad", "$52,000"], ["Northline Foods", '<em class="st b">Proposal</em>', "Lara Haddad", "$41,500"], ["Olaya Office Supply", '<em class="st a">Negotiation</em>', "Omar Fares", "$33,000"], ["Marina Clinics", '<em class="st b">Proposal</em>', "Nour Aoun", "$20,000"]])}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="vb-toast">${vi(VI.check, 13)}<span><b>Published.</b> "Sales Performance" is now a tab in Zoho CRM for the Sales team.</span></div>
                </div>
              </div>
            </div>
          </div>`;
}

// A chat window with Zia, Claude or ChatGPT connected to Zoho (sample data).
function chatConversation(s, i) {
  const mates = ASSISTANTS.filter((x) => x.model === s.model);
  return `
          <div class="aix-conv aix-chat ch-${s.model.toLowerCase()}" data-aix-conv="${i}" data-aix-say-text="AI Support" data-aix-model-name="${s.model}" hidden>
            <aside class="ch-side" aria-hidden="true">
              <b class="ch-brand">${mlogo(s.model, 20)}${s.model}</b>
              <span class="ch-new">${vi('<path d="M12 5v14M5 12h14"/>', 14)}New chat</span>
              <small>Recent chats</small>
              ${mates.map((x) => `<span class="ch-rec${x === s ? " is-on" : ""}">${x.tab}</span>`).join("")}
              <small class="ch-conn">${s.model === "Zia" ? "Works inside your Zoho apps" : "Connected through Zoho MCP"}</small>
              ${[["crm.svg", "Zoho CRM"], ["books.svg", "Zoho Books"], ...(s.model === "Zia" ? [["inventory.svg", "Zoho Inventory"], ["projects.svg", "Zoho Projects"], ["desk.svg", "Zoho Desk"]] : [])].map(([f, n]) => `<span class="ch-app"><img src="${L(f)}" alt="" width="18" height="18" loading="lazy" decoding="async">${n}<i></i></span>`).join("")}
            </aside>
            <div class="ch-main">
              <div class="ch-scroll">
                <div class="ch-hello" aria-hidden="true">${mlogo(s.model, 40, "ch-big")}<b>Ask about your business</b></div>
                <div class="ch-user"><p>${s.q}</p></div>
                <div class="ch-tool"><img src="${L(s.app[0])}" alt="" width="18" height="18" loading="lazy" decoding="async"><b>${s.app[1]}</b><span>${s.app[2]}</span><i class="ch-spin" aria-hidden="true">${vi(VI.check, 11)}</i></div>
                <div class="ch-ans">
                  <span class="ch-ava" aria-hidden="true">${mlogo(s.model, 20)}</span>
                  <div>
                    <p data-ch-text>${s.a}</p>
                    <div class="ch-part">${s.part}</div>
                    <p data-ch-text>${s.end}</p>
                    ${s.ok ? `<div class="ch-ok"><span class="q">${s.ok[0]}</span><button type="button" data-ch-ok>${s.ok[1]}</button><span class="done">${vi(VI.check, 13)}${s.ok[2]}</span></div>` : ""}
                  </div>
                </div>
              </div>
              <div class="ch-input" aria-hidden="true"><span class="ch-field"><span class="ch-ph">Ask a question</span><span data-ch-typed></span></span><span class="ch-send">${vi('<path d="M12 19V5M5 12l7-7 7 7"/>', 16)}</span></div>
            </div>
          </div>`;
}

module.exports = function aiSection() {
  return `
  <section class="aix" id="zia-ai">
    <div class="aix-glow aix-glow-a" aria-hidden="true"></div>
    <div class="aix-glow aix-glow-b" aria-hidden="true"></div>
    <div class="container">
      <div class="section-head aix-head">
        <span class="aix-kicker">${SPARK} AI built into your system</span>
        <h2>AI agents that work <span class="aix-grad">with your team</span></h2>
        <p>Ask a question and get the answer from your own business data. AI agents prepare the routine work, and your team reviews and approves it.</p>
      </div>

      <div class="aix-stage" data-aix>
        <div class="aix-tabs" role="tablist" aria-label="AI examples">
          ${ALL.map(
            (s, i) => `<button type="button" class="aix-tab${i ? "" : " is-active"}" role="tab" aria-selected="${i ? "false" : "true"}" data-aix-tab="${i}" data-aix-group="${s.model}"${s.model === "Zia" ? "" : " hidden"}>
            <span class="aix-tab-ico${s.model === "Zia" ? " is-logo" : ""}">${s.model === "Zia" ? `<img src="${L(TAB_LOGO[s.tab])}" alt="" width="26" height="26" loading="lazy" decoding="async">` : ico(s.icon)}</span>
            <span class="aix-tab-txt"><b>${s.tab}</b><small>${s.tabText}</small></span>
            <span class="aix-tab-bar" aria-hidden="true"><i></i></span>
          </button>`
          ).join("")}
          ${BOT}
        </div>

        <div class="aix-win">
          <div class="aix-bar">
            <span class="aix-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="aix-title">${SPARK} Ask AI</span>
            <span class="aix-models" role="group" aria-label="Choose an AI assistant">
              ${["Zia", "Claude", "ChatGPT"].map((m, i) => `<button type="button" class="aix-model${i ? "" : " is-on"}" aria-pressed="${i ? "false" : "true"}" data-aix-model="${m}">${mlogo(m, 18)}${m}</button>`).join("")}
            </span>
          </div>
          <div class="aix-body">
            <div class="aix-empty" aria-hidden="true">
              <span class="aix-orb"><i></i><i></i></span>
              <b>Ask our AI anything</b>
            </div>
            ${ALL.map((s, i) => (s.app ? chatConversation(s, i) : vibeConversation(s, i))).join("")}
          </div>
          <div class="aix-input" aria-hidden="true">
            <span class="aix-field"><span data-aix-typed></span><i class="aix-caret"></i></span>
            <span class="aix-send"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg></span>
          </div>
          <p class="aix-note">Example with sample data. Each user sees only what their role allows.</p>
        </div>
      </div>

      <div class="aix-agents">
        <div class="aix-agents-head">
          <h3>AI agents we can build for you</h3>
          <p>Each agent works with your own records and follows your rules. You decide what it does alone and what needs your approval.</p>
        </div>
        ${ring()}
        ${waCard()}
      </div>

      <div class="aix-mcp">
        <div class="aix-mcp-text">
          <div class="aix-mcp-logos" aria-hidden="true">${mlogo("Zia", 26, "aix-mcp-logo")}${mlogo("Claude", 26, "aix-mcp-logo")}${mlogo("ChatGPT", 26, "aix-mcp-logo")}</div>
          <h3>Works with Zia, Claude and ChatGPT</h3>
          <p>If your team already uses Claude or ChatGPT, we connect it to your Zoho apps through Zoho MCP. Each user sees and changes only what their permissions allow.</p>
        </div>
        <div class="aix-flow" aria-label="Claude, ChatGPT and other MCP apps connect through Zoho MCP to your Zoho apps">
          <div class="aix-flow-col">
            <span class="aix-chip">${mlogo("Claude", 18)}Claude</span><span class="aix-chip">${mlogo("ChatGPT", 18)}ChatGPT</span><span class="aix-chip aix-chip-soft">Other MCP apps</span>
          </div>
          <span class="aix-flow-line" aria-hidden="true"><i></i></span>
          <div class="aix-flow-hub"><span class="aix-mcp-mark"><img src="/images/integration-logos/zoho-mcp.png" alt="Zoho MCP logo" width="42" height="27" loading="lazy" decoding="async"></span><b>Zoho MCP</b><small>Checks permissions first</small></div>
          <span class="aix-flow-line" aria-hidden="true"><i></i></span>
          <div class="aix-flow-col aix-flow-apps">
            ${["crm.svg", "books.svg", "desk.svg", "people.svg"].map((l) => `<img src="${L(l)}" alt="" width="26" height="26" loading="lazy" decoding="async">`).join("")}
          </div>
        </div>
      </div>

      <div class="aix-cta">
        <a href="/ai-apps/ai-agent-development" class="btn btn-primary">Build an AI agent for your business</a>
        <a href="/contact-us" class="btn btn-outline-brand" data-open-contact data-contact-mode="demo">Request a demo</a>
      </div>
    </div>
  </section>`;
};
