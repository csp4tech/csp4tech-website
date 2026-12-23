// Homepage AI section (Dec 2026): "AI built into your system".
// A live demo window plays like a short video: a question is typed, the AI
// thinks, then answers from (sample) business data and an agent prepares the
// next step for a person to approve. Three scenarios rotate (Zia, Claude via
// Zoho MCP, ChatGPT via Zoho MCP). All conversations are in the HTML, so
// search engines and screen readers get the full content; assets/main.js
// plays them in turn and shows the final state for reduced-motion visitors.

const L = (n) => `/images/logos/${n}`;
// Assistant logos: Zoho's Zia, Anthropic's Claude and OpenAI's ChatGPT
// (official marks already used on the integrations pages).
const MODEL_LOGO = { Zia: "/images/logos/zia.svg", Claude: "/images/integration-logos/claude.svg", ChatGPT: "/images/integration-logos/openai.svg" };
const mlogo = (m, s = 16, cls = "aix-mlogo") => `<img class="${cls}" src="${MODEL_LOGO[m]}" alt="" width="${s}" height="${s}" loading="lazy" decoding="async">`;
const SPARK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 6.3L20.5 10.5l-6.3 2.2L12 19l-2.2-6.3L3.5 10.5l6.3-2.2z"/></svg>';
const ICON = {
  chart: '<path d="M3 20h18M6 16V10M11 16V6M16 16v-4M21 16V8"/>',
  invoice: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  support: '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19a4 4 0 0 1-4 3h-2"/>',
};
const ico = (k, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

const SCENARIOS = [
  {
    say: "Hi! Watch me find stalled deals.", tab: "Sales insight", tabText: "Find stalled deals and draft follow-ups", icon: "chart", model: "Zia",
    q: "Which deals in Negotiation haven't moved in 14 days?",
    a: "<b>4 deals</b> worth <b>$182,400</b> are stalled. The oldest has waited 23 days.",
    rows: [["Cedar Logistics", "$64,000", "23 days"], ["Harbor Clinics", "$48,500", "17 days"], ["Northline Foods", "$41,900", "15 days"], ["Byblos Foods", "$28,000", "14 days"]],
    action: ["Follow-up agent", "drafted 4 emails", "Review &amp; send"],
  },
  {
    say: "Now I'll chase overdue invoices.", tab: "Collect payments", tabText: "Spot overdue invoices and prepare reminders", icon: "invoice", model: "Claude",
    q: "Which customers have overdue invoices over $5,000?",
    a: "<b>3 customers</b> owe <b>$41,750</b> in total. Reminders are ready to send.",
    rows: [["Byblos Foods", "$18,200", "34 days"], ["Olaya Office Supply", "$14,300", "21 days"], ["Marina Clinics", "$9,250", "12 days"]],
    action: ["Payment agent", "prepared 3 reminders", "Approve &amp; send"],
  },
  {
    say: "Night shift? I answer tickets 24/7.", tab: "Support at 2 a.m.", tabText: "Summarise tickets and answer the routine ones", icon: "support", model: "ChatGPT",
    q: "Summarise today's urgent support tickets.",
    a: "<b>5 urgent tickets.</b> 3 are about delivery delays from one warehouse; 2 are routine and already answered.",
    rows: [["Delivery delay #5521", "Warehouse", "Assigned"], ["Delivery delay #5524", "Warehouse", "Assigned"], ["Password reset #5530", "Routine", "Answered"]],
    action: ["Support agent", "answered 2 routine tickets", "See replies"],
  },
];

const AGENTS = [
  ["crm.svg", "Lead Qualifier", "Scores new leads and routes them to the right salesperson in minutes."],
  ["books.svg", "Payment Follow-up", "Chases overdue invoices with polite reminders you approve first."],
  ["desk.svg", "Support Responder", "Answers routine tickets around the clock and hands the rest to your team."],
  ["mail.svg", "Email Responder", "Drafts replies in your tone for you to review and send."],
];


// Original CSP4TECH assistant character (our own design, not a copy of any
// brand's mascot): a rounded screen-head robot with a CSP4TECH star on its
// chest. CSS makes it float, blink and wave; main.js makes its eyes follow
// the pointer and changes its speech bubble with each demo example.
const BOT = `
        <div class="aix-bot" aria-hidden="true">
          <div class="aix-bot-say"><span data-aix-say>Hi! Watch me find stalled deals.</span></div>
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

function conversation(s, i) {
  return `
          <div class="aix-conv" data-aix-conv="${i}" data-aix-say-text="${s.say.replace(/"/g, "&quot;")}"${i ? " hidden" : ""}>
            <div class="aix-msg aix-user"><p>${s.q}</p></div>
            <div class="aix-typing" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="aix-msg aix-ai">
              <span class="aix-ava" aria-hidden="true">${mlogo(s.model, 18, "aix-ava-logo")}</span>
              <div class="aix-ans">
                <p>${s.a}</p>
                <ul class="aix-rows">${s.rows.map((r) => `<li><span>${r[0]}</span><span>${r[1]}</span><em>${r[2]}</em></li>`).join("")}</ul>
                <div class="aix-act"><span class="aix-act-dot" aria-hidden="true"></span><span><b>${s.action[0]}</b> ${s.action[1]}</span><span class="aix-act-btn">${s.action[2]}</span></div>
              </div>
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
        <h2>Hire AI agents that work <span class="aix-grad">inside your business</span></h2>
        <p>Every system we deliver comes with AI built in. Ask questions in plain language, let agents handle routine work, and connect Claude or ChatGPT to your own data through Zoho MCP, within each user's permissions.</p>
      </div>

      <div class="aix-stage" data-aix>
        <div class="aix-tabs" role="tablist" aria-label="AI examples">
          ${SCENARIOS.map(
            (s, i) => `<button type="button" class="aix-tab${i ? "" : " is-active"}" role="tab" aria-selected="${i ? "false" : "true"}" data-aix-tab="${i}">
            <span class="aix-tab-ico">${ico(s.icon)}</span>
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
            <span class="aix-models" aria-label="AI assistant">
              ${["Zia", "Claude", "ChatGPT"].map((m, i) => `<span class="aix-model${i ? "" : " is-on"}" data-aix-model="${m}">${mlogo(m, 15)}${m}</span>`).join("")}
            </span>
          </div>
          <div class="aix-body">
            <div class="aix-empty" aria-hidden="true">
              <span class="aix-orb"><i></i><i></i></span>
              <b>Ask our AI anything</b>
            </div>
            ${SCENARIOS.map(conversation).join("")}
          </div>
          <div class="aix-input" aria-hidden="true">
            <span class="aix-field"><span data-aix-typed></span><i class="aix-caret"></i></span>
            <span class="aix-send"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg></span>
          </div>
          <p class="aix-note">Demo with sample data &middot; reads only what each user's role allows</p>
        </div>
      </div>

      <div class="aix-agents">
        <div class="aix-agents-head">
          <h3>Ready-made AI agents, set up for your team</h3>
          <p>They work on your live records day and night. Anything that reaches a customer or moves money waits for a person to approve it.</p>
        </div>
        <div class="aix-agent-grid">
          ${AGENTS.map(
            ([logo, name, text], i) => `<article class="aix-agent">
            <div class="aix-agent-art aix-art-${i}" aria-hidden="true">
              <span class="aix-agent-ring"></span>
              <img src="${L(logo)}" alt="" width="40" height="40" loading="lazy" decoding="async">
              <span class="aix-agent-tag">${SPARK} AI agent</span>
            </div>
            <div class="aix-agent-body"><h4>${name}</h4><p>${text}</p></div>
          </article>`
          ).join("")}
        </div>
      </div>

      <div class="aix-mcp">
        <div class="aix-mcp-text">
          <div class="aix-mcp-logos" aria-hidden="true">${mlogo("Zia", 26, "aix-mcp-logo")}${mlogo("Claude", 26, "aix-mcp-logo")}${mlogo("ChatGPT", 26, "aix-mcp-logo")}</div>
          <h3>Works with Zia, Claude and ChatGPT</h3>
          <p>Zoho MCP lets the AI assistant your team already uses look things up and get work done in your Zoho apps, safely and only within each user's permissions.</p>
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
        <a href="/contact-us" class="btn btn-outline-brand" data-open-contact data-contact-mode="demo">See it with your data</a>
      </div>
    </div>
  </section>`;
};
