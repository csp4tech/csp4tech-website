// Module page dashboards (Dec 2026). One realistic screen per module page,
// drawn with the same dashboard design as the industry pages
// (templates/industryPages.js -> dashboard()). Keyed by page path. Every
// company name and figure is invented and the caption says so.
//
// Compact spec per page:
//   app, logo, accent, label, company, headline, sub, newButton,
//   groups: [[groupLabel, [[item, count?], ...]], ...]
//   kpis: [[label, value, note], ...]            (4 or 5)
//   chart: { title, x: [...], main: [name, color, values], comp?: [name, values], unit? }
//   list: { title, count?, rows?: [[initial, name, meta, status, tone]], donut?: [[name, value, pct, color]], progress?: [[name, value, pct, color]] }
//   minis: [[label, metric, value, color], ...]   (3)

const TONES = {
  green: ["#047857", "#ECFDF5"],
  amber: ["#B45309", "#FFFBEB"],
  red: ["#B91C1C", "#FEF2F2"],
  blue: ["#1D4ED8", "#EFF6FF"],
  grey: ["#334155", "#F1F5F9"],
  purple: ["#6D28D9", "#F5F3FF"],
};
const AV = ["#2563EB", "#059669", "#D97706", "#7C3AED", "#DB2777", "#0891B2"];

function chartSvg(c) {
  const all = [...c.main[2], ...(c.comp ? c.comp[1] : [])];
  const max = Math.max(...all) / 0.8; // top value sits at 80% height
  const n = c.main[2].length;
  const xs = (i) => Math.round((i * 520) / (n - 1));
  const ys = (v) => Math.round(200 - (v / max) * 200);
  const pts = (vals) => vals.map((v, i) => `${xs(i)},${ys(v)}`).join(" ");
  const grid = [50, 100, 150].map((y) => `<line stroke="#E2E8F0" stroke-width="1" x1="0" x2="520" y1="${y}" y2="${y}"></line>`).join("");
  const area = `<path d="M0,200 L${c.main[2].map((v, i) => `${xs(i)},${ys(v)}`).join(" L")} L520,200 Z" fill="${c.main[1]}" fill-opacity="0.16"></path>`;
  const comp = c.comp
    ? `<polyline fill="none" points="${pts(c.comp[1])}" stroke="#94A3B8" stroke-dasharray="7 6" stroke-width="2.5" vector-effect="non-scaling-stroke"></polyline>`
    : "";
  const main = `<polyline fill="none" points="${pts(c.main[2])}" stroke="${c.main[1]}" stroke-linejoin="round" stroke-width="3" vector-effect="non-scaling-stroke"></polyline>`;
  return `<svg aria-label="${c.title} trend chart" preserveAspectRatio="none" role="img" viewBox="0 0 520 200">${grid}${area}${comp}${main}</svg>`;
}

function donutSvg(rows, title) {
  let off = 25;
  const parts = rows
    .map(([, , pct, color]) => {
      const s = `<circle cx="21" cy="21" fill="none" r="15.9" stroke="${color}" stroke-dasharray="${pct} ${100 - pct}" stroke-dashoffset="${off.toFixed(1)}" stroke-width="6"></circle>`;
      off -= pct;
      return s;
    })
    .join("");
  return `<svg aria-label="${title} breakdown" role="img" viewBox="0 0 42 42"><circle cx="21" cy="21" fill="none" r="15.9" stroke="#F1F5F9" stroke-width="6"></circle>${parts}</svg>`;
}

function build(s) {
  const c = s.chart;
  const last = c.main[2][c.main[2].length - 1];
  return {
    name: s.app,
    logo: s.logo,
    accent: s.accent,
    sideFirst: s.sideFirst || "Dashboard",
    groups: s.groups.map(([label, items]) => ({ label, items: items.map(([name, count]) => ({ name, count: count || null })) })),
    label: s.label,
    company: s.company,
    newButton: s.newButton,
    headline: s.headline,
    sub: s.sub,
    kpis: s.kpis.map(([label, value, note]) => ({ label, value, note })),
    chartTitle: c.title,
    legend: [{ name: c.main[0], color: c.main[1] }, ...(c.comp ? [{ name: c.comp[0], color: "#94A3B8" }] : [])],
    chartTip: `${c.x[c.x.length - 1]} · ${last}`,
    xLabels: c.x,
    chartSvg: chartSvg(c),
    listTitle: s.list.title,
    listCount: s.list.count || "",
    rows: (s.list.rows || []).map(([initial, name, meta, status, tone], i) => ({
      initial, name, meta, status,
      avatarBg: AV[i % AV.length],
      statusFg: (TONES[tone] || TONES.grey)[0],
      statusBg: (TONES[tone] || TONES.grey)[1],
    })),
    donutRows: (s.list.donut || []).map(([name, value, , color]) => ({ name, value, color })),
    donutSvg: s.list.donut ? donutSvg(s.list.donut, s.list.title) : null,
    progress: (s.list.progress || []).map(([name, value, pct, color]) => ({ name, value, pct, color })),
    minis: s.minis.map(([label, metric, value, color]) => ({ label, metric, value, color })),
  };
}

const M = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const W = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const SPECS = {
  "/zoho-products/desk": {
    app: "Zoho Desk", logo: "/images/logos/desk.svg", accent: "#0E9F6E", label: "SUPPORT", company: "Cedar Appliances",
    newButton: "+ New Ticket", headline: "Every request answered, nothing lost.", sub: "Tickets from email, WhatsApp, phone and the web, with SLAs and owners.",
    groups: [["TICKETS", [["Open", "48"], ["On hold", "9"], ["Overdue", "3"], ["Closed"]]], ["CHANNELS", [["Email"], ["WhatsApp", "12"], ["Phone"], ["Web form"]]], ["HELP", [["Knowledge base"], ["Reports"]]]],
    kpis: [["Open tickets", "48", "12 new today"], ["First reply", "1h 12m", "Target 2h"], ["SLA met", "94%", "This month"], ["Satisfaction", "4.7", "212 ratings"]],
    chart: { title: "Tickets received vs solved this week", x: W, main: ["Solved", "#0E9F6E", [52, 61, 58, 66, 71, 38]], comp: ["Received", [58, 64, 60, 63, 69, 41]] },
    list: { title: "Needs attention", count: "5", rows: [["R", "Rana Khoury", "Fridge not cooling · WhatsApp", "Overdue", "red"], ["M", "Marc Haddad", "Warranty claim · Email", "Due 2h", "amber"], ["S", "Sara Aoun", "Installation visit · Phone", "Assigned", "blue"], ["J", "Jad Saliba", "Invoice copy · Web", "Waiting", "grey"]] },
    minis: [["WHATSAPP", "Chats today", "27", "#0E9F6E"], ["KNOWLEDGE", "Articles viewed", "340", "#2563EB"], ["ESCALATED", "To managers", "4", "#C2410C"]],
  },
  "/zoho-products/campaigns": {
    app: "Zoho Campaigns", logo: "/images/logos/campaigns.svg", accent: "#D97706", label: "MARKETING", company: "Byblos Living",
    newButton: "+ New Campaign", headline: "Campaigns that reach the right list.", sub: "Email and SMS campaigns built from Zoho CRM segments, with opens and clicks tracked.",
    groups: [["CAMPAIGNS", [["Sent", "38"], ["Scheduled", "3"], ["Drafts", "5"]]], ["AUDIENCE", [["Mailing lists", "14"], ["Segments"], ["Sign-up forms"]]], ["AUTOMATION", [["Workflows", "6"], ["Reports"]]]],
    kpis: [["Contacts", "18,420", "Synced from CRM"], ["Open rate", "31%", "Avg last 10"], ["Click rate", "4.8%", "Avg last 10"], ["Leads created", "126", "This month"]],
    chart: { title: "Opens and clicks per month", x: M, main: ["Opens", "#D97706", [3900, 4400, 4100, 5200, 5800, 6100]], comp: ["Clicks", [520, 610, 580, 760, 840, 910]] },
    list: { title: "Recent campaigns", rows: [["W", "Winter collection launch", "Sent to 6,240 · 34% opened", "Sent", "green"], ["S", "Showroom open day", "Sent to 2,180 · 29% opened", "Sent", "green"], ["R", "Re-engagement series", "3 emails · automated", "Running", "blue"], ["N", "New year offer", "Scheduled 28 Dec", "Scheduled", "amber"]] },
    minis: [["BOUNCES", "Hard bounces", "0.6%", "#047857"], ["UNSUBSCRIBES", "This month", "38", "#C2410C"], ["SMS", "Messages sent", "1,250", "#2563EB"]],
  },
  "/zoho-products/salesiq": {
    app: "Zoho SalesIQ", logo: "/images/logos/salesiq.svg", accent: "#2563EB", label: "LIVE CHAT", company: "Phoenicia Travel",
    newButton: "+ Start Chat", headline: "Talk to visitors while they are on your site.", sub: "Live chat, a chatbot after hours, and every chat saved as a lead in Zoho CRM.",
    groups: [["CONVERSATIONS", [["Live now", "4"], ["Waiting", "2"], ["Missed", "1"], ["All chats"]]], ["VISITORS", [["On site now", "37"], ["Returning"]]], ["BOTS", [["Zobot"], ["Answer bot"]]]],
    kpis: [["Chats today", "64", "18 by chatbot"], ["Avg response", "42s", "Target 60s"], ["Leads captured", "21", "Sent to CRM"], ["Rating", "4.8", "This week"]],
    chart: { title: "Chats per day this week", x: W, main: ["Chats", "#2563EB", [48, 55, 61, 58, 70, 64]], comp: ["Last week", [41, 50, 52, 55, 60, 57]] },
    list: { title: "Live conversations", count: "4", rows: [["L", "Lara · Beirut", "Asking about Istanbul packages", "Live", "green"], ["V", "Visitor from Dubai", "Viewing visa page · 3 min", "Waiting", "amber"], ["K", "Karim · Tripoli", "Group booking for 12", "Live", "green"], ["B", "Chatbot", "Answering baggage question", "Bot", "purple"]] },
    minis: [["AFTER HOURS", "Bot chats", "18", "#7C3AED"], ["PAGES", "Most viewed", "Offers", "#2563EB"], ["MISSED", "Chats today", "1", "#C2410C"]],
  },
  "/zoho-products/sign": {
    app: "Zoho Sign", logo: "/images/logos/sign.svg", accent: "#DC2626", label: "E-SIGNATURE", company: "Hamra Properties",
    newButton: "+ Send for Signature", headline: "Contracts signed in minutes, not days.", sub: "Send, track and store signed documents, linked to the deal in Zoho CRM.",
    groups: [["DOCUMENTS", [["Waiting for others", "7"], ["Completed", "142"], ["Drafts", "3"], ["Expired"]]], ["TEMPLATES", [["Lease agreement"], ["Sales contract"], ["NDA"]]], ["SETTINGS", [["Signers"], ["Audit trail"]]]],
    kpis: [["Sent this month", "38", "Via CRM and email"], ["Signed", "31", "82% completed"], ["Avg time to sign", "5h", "Was 3 days on paper"], ["Pending", "7", "2 due today"]],
    chart: { title: "Documents signed per month", x: M, main: ["Signed", "#DC2626", [18, 22, 21, 27, 29, 31]], comp: ["Sent", [21, 25, 24, 30, 33, 38]] },
    list: { title: "Waiting for signature", count: "7", rows: [["N", "Lease · Apt 4B, Achrafieh", "Nadine Fares · viewed today", "Viewed", "blue"], ["G", "Sales contract · Unit 12", "Georges Matar · sent 2 days ago", "Reminder sent", "amber"], ["T", "Agency NDA", "Tamer Holdings · 2 of 3 signed", "In progress", "purple"], ["E", "Renewal · Shop 3", "Elie Nassar · signed", "Completed", "green"]] },
    minis: [["REMINDERS", "Sent automatically", "12", "#2563EB"], ["TEMPLATES", "In use", "9", "#7C3AED"], ["DECLINED", "This month", "1", "#C2410C"]],
  },
  "/zoho-products/expense": {
    app: "Zoho Expense", logo: "/images/logos/expense.png", accent: "#059669", label: "EXPENSES", company: "Litani Engineering",
    newButton: "+ New Report", headline: "Receipts in, approvals out, books updated.", sub: "Staff snap receipts, managers approve, and Zoho Books gets the entries.",
    groups: [["EXPENSES", [["Unreported", "14"], ["Reports", "22"], ["Advances", "3"]]], ["APPROVALS", [["Waiting", "6"], ["Approved"], ["Rejected"]]], ["TRAVEL", [["Trips", "2"], ["Policies"]]]],
    kpis: [["Spent this month", "$18,240", "Across 3 sites"], ["Waiting approval", "6", "$2,940 total"], ["Reimbursed", "$12,600", "This month"], ["Policy flags", "4", "Over limit"]],
    chart: { title: "Expenses per month ($)", x: M, main: ["Approved", "#059669", [12400, 14100, 13200, 15800, 16900, 18240]], comp: ["Budget", [15000, 15000, 15000, 16000, 16000, 16000]] },
    list: { title: "Spend by category", donut: [["Fuel & transport", "$6,200", 34, "#059669"], ["Site materials", "$4,900", 27, "#2563EB"], ["Meals", "$2,600", 14, "#F59E0B"], ["Travel", "$4,540", 25, "#7C3AED"]] },
    minis: [["RECEIPTS", "Scanned by app", "212", "#059669"], ["MILEAGE", "km claimed", "4,380", "#2563EB"], ["OVER POLICY", "Flagged", "4", "#C2410C"]],
  },
  "/zoho-products/projects": {
    app: "Zoho Projects", logo: "/images/logos/projects.svg", accent: "#7C3AED", label: "PROJECTS", company: "Mar Elias Fit-out",
    newButton: "+ New Task", headline: "Every project, task and deadline on one screen.", sub: "Milestones, tasks, timesheets and budgets for each project and client.",
    groups: [["PROJECTS", [["Active", "8"], ["On hold", "1"], ["Completed"]]], ["WORK", [["My tasks", "14"], ["Milestones"], ["Timesheets"], ["Issues", "5"]]], ["PLANNING", [["Gantt"], ["Resources"]]]],
    kpis: [["Active projects", "8", "2 due this month"], ["Tasks done", "126", "This month"], ["Overdue tasks", "9", "Across 3 projects"], ["Hours logged", "1,480", "92% billable"]],
    chart: { title: "Tasks completed per week", x: ["W1", "W2", "W3", "W4", "W5", "W6"], main: ["Completed", "#7C3AED", [24, 31, 28, 36, 33, 41]], comp: ["Planned", [28, 30, 32, 34, 35, 38]] },
    list: { title: "Project progress", progress: [["Clinic fit-out, Jounieh", "82%", 82, "#7C3AED"], ["Office, Downtown", "64%", 64, "#2563EB"], ["Restaurant, Mar Mikhael", "45%", 45, "#059669"], ["Villa, Broummana", "21%", 21, "#F59E0B"]] },
    minis: [["MILESTONES", "Due this week", "3", "#7C3AED"], ["BUDGET", "Used on average", "58%", "#2563EB"], ["ISSUES", "Open", "5", "#C2410C"]],
  },
  "/zoho-products/recruit": {
    app: "Zoho Recruit", logo: "/images/logos/recruit.png", accent: "#0891B2", label: "RECRUITMENT", company: "Gulf Retail Group",
    newButton: "+ New Job Opening", headline: "From job post to signed offer.", sub: "Job openings, candidates, interviews and offers in one hiring pipeline.",
    groups: [["HIRING", [["Job openings", "12"], ["Candidates", "486"], ["Interviews", "9"], ["Offers", "3"]]], ["SOURCES", [["Career site"], ["LinkedIn"], ["Referrals"]]], ["TEAM", [["Hiring managers"], ["Reports"]]]],
    kpis: [["Open roles", "12", "4 in Riyadh"], ["New applicants", "84", "This week"], ["Interviews", "9", "Scheduled this week"], ["Time to hire", "24 days", "Was 38"]],
    chart: { title: "Applications per month", x: M, main: ["Applications", "#0891B2", [180, 210, 240, 260, 310, 340]], comp: ["Shortlisted", [40, 46, 52, 55, 66, 71]] },
    list: { title: "Candidate pipeline", progress: [["Applied", "340", 100, "#0891B2"], ["Screened", "128", 38, "#2563EB"], ["Interviewed", "41", 12, "#7C3AED"], ["Offered", "6", 2, "#059669"]] },
    minis: [["REFERRALS", "Hires this year", "11", "#059669"], ["OFFERS", "Accepted", "83%", "#0891B2"], ["NO-SHOWS", "Interviews", "2", "#C2410C"]],
  },
  "/zoho-products/fsm": {
    app: "Zoho FSM", logo: "/images/logos/fsm.svg", accent: "#EA580C", label: "FIELD SERVICE", company: "CoolAir Services",
    newButton: "+ New Work Order", headline: "Every technician, every visit, on time.", sub: "Work orders, scheduling, technician app, parts and invoices after the job.",
    groups: [["WORK", [["Requests", "11"], ["Work orders", "34"], ["Appointments"], ["Service reports"]]], ["DISPATCH", [["Dispatch console"], ["Technicians", "14"]]], ["ASSETS", [["Customer assets"], ["Maintenance plans"]]]],
    kpis: [["Jobs today", "34", "14 technicians"], ["Completed", "21", "62% of today"], ["First-time fix", "88%", "This month"], ["Invoiced", "$7,850", "Today"]],
    chart: { title: "Jobs completed this week", x: W, main: ["Completed", "#EA580C", [28, 31, 33, 30, 36, 21]], comp: ["Scheduled", [30, 33, 34, 33, 38, 34]] },
    list: { title: "Today's jobs", count: "34", rows: [["A", "Ali · AC maintenance", "Verdun · 10:00", "On site", "blue"], ["H", "Hadi · Repair, chiller", "Dbayeh · 11:30", "Travelling", "amber"], ["Z", "Ziad · Installation", "Zalka · 09:00", "Completed", "green"], ["F", "Fadi · Inspection", "Baabda · 14:00", "Scheduled", "grey"]] },
    minis: [["PARTS", "Used today", "46", "#EA580C"], ["CONTRACTS", "Visits due", "18", "#2563EB"], ["RATING", "Customer", "4.8", "#047857"]],
  },
  "/zoho-products/analytics": {
    app: "Zoho Analytics", logo: "/images/logos/analytics.svg", accent: "#1E3A8A", label: "REPORTING", company: "Levant Distribution",
    newButton: "+ New Report", headline: "One dashboard for sales, stock and cash.", sub: "Data from Zoho CRM, Books and Inventory combined, refreshed automatically.",
    groups: [["DASHBOARDS", [["Management"], ["Sales"], ["Finance"], ["Inventory"]]], ["DATA", [["Zoho CRM"], ["Zoho Books"], ["Zoho Inventory"], ["Excel uploads"]]], ["SHARE", [["Scheduled emails", "6"], ["Ask Zia"]]]],
    kpis: [["Revenue", "$412K", "This quarter"], ["Gross margin", "28.4%", "+1.2 pts"], ["Receivables", "$96K", "31 days avg"], ["Stock value", "$238K", "4 warehouses"]],
    chart: { title: "Revenue vs target per month ($K)", x: M, main: ["Revenue", "#1E3A8A", [118, 126, 121, 134, 139, 142]], comp: ["Target", [120, 122, 125, 128, 132, 136]] },
    list: { title: "Revenue by region", donut: [["Beirut", "$168K", 41, "#1E3A8A"], ["Mount Lebanon", "$104K", 25, "#2563EB"], ["North", "$78K", 19, "#0891B2"], ["South & Bekaa", "$62K", 15, "#F59E0B"]] },
    minis: [["TOP PRODUCT", "This month", "Olive oil 1L", "#1E3A8A"], ["DATA SYNC", "Last refresh", "07:00", "#059669"], ["ALERTS", "Margin below 20%", "3", "#C2410C"]],
  },
  "/integrations/telephony-zoho-integration": {
    app: "Zoho CRM · Calls", logo: "/images/logos/crm.svg", accent: "#2563EB", label: "TELEPHONY", company: "Metn Insurance Brokers",
    newButton: "+ Call", headline: "Every call logged, every caller recognised.", sub: "Click to call, the caller's record on screen, and missed calls turned into tasks.",
    groups: [["CALLS", [["Today", "96"], ["Missed", "4"], ["Recordings"], ["Call logs"]]], ["CRM", [["Leads"], ["Contacts"], ["Deals"]]], ["TEAM", [["Agents", "8"], ["Reports"]]]],
    kpis: [["Calls today", "96", "61 incoming"], ["Answered", "92%", "4 missed"], ["Avg call", "3m 40s", "Talk time"], ["Calls returned", "100%", "Within 1 hour"]],
    chart: { title: "Calls per day this week", x: W, main: ["Answered", "#2563EB", [82, 88, 91, 86, 94, 52]], comp: ["Missed", [8, 6, 5, 7, 4, 3]] },
    list: { title: "Recent calls", rows: [["N", "Nour Hamdan", "Incoming · car policy renewal · 4m", "Logged", "green"], ["W", "Walid Sfeir", "Missed · 10:42", "Call-back task", "amber"], ["C", "Claire Rizk", "Outgoing · quote follow-up · 6m", "Logged", "green"], ["U", "Unknown number", "Incoming · new lead created", "New lead", "blue"]] },
    minis: [["CLICK TO CALL", "Calls from CRM", "35", "#2563EB"], ["NEW LEADS", "From calls", "7", "#059669"], ["RECORDINGS", "Saved today", "88", "#7C3AED"]],
  },
  "/integrations/zoho-api-integration": {
    app: "Zoho CRM · SAP B1", logo: "/images/logos/crm.svg", accent: "#0F766E", label: "INTEGRATION", company: "Medline Supplies",
    newButton: "Run sync", headline: "CRM and SAP, kept in step automatically.", sub: "Customers, items, prices, orders and invoices moving between Zoho CRM and SAP Business One.",
    groups: [["SYNC", [["Customers"], ["Items & prices"], ["Sales orders", "12"], ["Invoices"]]], ["MONITOR", [["Sync log"], ["Errors", "1"]]], ["SETTINGS", [["Field mapping"], ["Schedule"]]]],
    kpis: [["Records synced", "1,284", "Today"], ["Orders to SAP", "46", "This week"], ["Success rate", "99.9%", "Last 30 days"], ["Last sync", "4 min ago", "Every 15 min"]],
    chart: { title: "Records synced per day", x: W, main: ["Synced", "#0F766E", [1120, 1240, 1190, 1310, 1284, 610]], comp: ["Last week", [980, 1060, 1100, 1150, 1200, 540]] },
    list: { title: "Sync log", rows: [["O", "Sales order SO-2291", "CRM → SAP · 09:42", "Success", "green"], ["I", "Invoice INV-8812", "SAP → CRM · 09:40", "Success", "green"], ["C", "Customer: Al Amal Pharmacy", "CRM → SAP · 09:31", "Fixed & resent", "amber"], ["P", "Price list Q1", "SAP → CRM · 08:00", "Success", "green"]] },
    minis: [["ITEMS", "In sync", "3,412", "#0F766E"], ["CUSTOMERS", "In sync", "862", "#2563EB"], ["ERRORS", "Need review", "1", "#C2410C"]],
  },
  "/integrations/payment-gateway-zoho-integration": {
    app: "Zoho Books · Payments", logo: "/images/logos/books.svg", accent: "#4F46E5", label: "PAYMENTS", company: "Saida Learning Centre",
    newButton: "+ Payment Link", headline: "Invoices paid online, recorded automatically.", sub: "Pay-now links on invoices, card payments matched to the right invoice in Zoho Books.",
    groups: [["SALES", [["Invoices", "64"], ["Payment links"], ["Recurring"]]], ["PAYMENTS", [["Received", "41"], ["Pending", "6"], ["Refunds"]]], ["GATEWAYS", [["Stripe"], ["Local bank"]]]],
    kpis: [["Collected online", "$24,600", "This month"], ["Paid by link", "68%", "Of invoices"], ["Avg days to pay", "4", "Was 19"], ["Unpaid", "$5,200", "6 invoices"]],
    chart: { title: "Online payments per month ($)", x: M, main: ["Online", "#4F46E5", [9800, 12400, 14900, 17600, 21300, 24600]], comp: ["Bank transfer & cash", [16200, 14800, 13600, 12100, 10400, 9300]] },
    list: { title: "Latest payments", rows: [["M", "Maya Kanaan", "INV-1182 · card", "Paid", "green"], ["Y", "Youssef Daher", "INV-1179 · link opened", "Pending", "amber"], ["R", "Rita Moussa", "Monthly plan · auto-charge", "Paid", "green"], ["A", "Adel Chami", "INV-1174 · refund", "Refunded", "grey"]] },
    minis: [["AUTO-MATCHED", "Payments", "100%", "#047857"], ["RECURRING", "Active plans", "38", "#4F46E5"], ["FAILED", "Card attempts", "2", "#C2410C"]],
  },
  "/integrations/shopify-zoho-integration": {
    app: "Shopify · Zoho", logo: "/images/logos/inventory.svg", accent: "#16A34A", label: "E-COMMERCE", company: "Zaatar & Co.",
    newButton: "Sync now", headline: "Online orders, stock and invoices in one flow.", sub: "Shopify orders go to Zoho Inventory and Books; stock updates back to the store.",
    groups: [["STORE", [["Orders", "38"], ["Products"], ["Customers"]]], ["ZOHO", [["Sales orders"], ["Stock"], ["Invoices"]]], ["SYNC", [["Log"], ["Settings"]]]],
    kpis: [["Orders today", "38", "Shopify store"], ["Revenue today", "$2,940", "Avg $77"], ["Low-stock items", "5", "Reorder suggested"], ["Synced", "100%", "No errors"]],
    chart: { title: "Online orders per day this week", x: W, main: ["Orders", "#16A34A", [31, 36, 34, 42, 47, 38]], comp: ["Last week", [27, 30, 33, 35, 40, 34]] },
    list: { title: "Recent orders", rows: [["#", "Order #4821", "3 items · Beirut", "Invoiced", "green"], ["#", "Order #4820", "1 item · Dubai", "Packing", "blue"], ["#", "Order #4819", "5 items · Jounieh", "Shipped", "green"], ["#", "Order #4818", "2 items · Riyadh", "Paid", "purple"]] },
    minis: [["BEST SELLER", "This week", "Zaatar 500g", "#16A34A"], ["RETURNS", "This month", "3", "#C2410C"], ["CUSTOMERS", "New this week", "62", "#2563EB"]],
  },
  "/solutions/purchase-management-software": {
    app: "Zoho Purchasing", logo: "/images/logos/books.svg", accent: "#B45309", label: "PURCHASING", company: "Bekaa Food Industries",
    newButton: "+ Purchase Order", headline: "Every purchase approved, received and paid.", sub: "Requests, approvals, purchase orders, receipts and supplier bills in Zoho Books and Inventory.",
    groups: [["PURCHASES", [["Requests", "7"], ["Purchase orders", "23"], ["Receipts"], ["Bills"]]], ["SUPPLIERS", [["Vendors", "86"], ["Price lists"]]], ["APPROVALS", [["Waiting", "4"], ["Rules"]]]],
    kpis: [["Open POs", "23", "$84,300"], ["Waiting approval", "4", "$12,900"], ["Received this week", "11", "2 partial"], ["Bills due", "$31,200", "Next 14 days"]],
    chart: { title: "Purchases per month ($K)", x: M, main: ["Ordered", "#B45309", [62, 71, 68, 79, 84, 88]], comp: ["Budget", [70, 70, 72, 75, 78, 80]] },
    list: { title: "Purchase orders", rows: [["P", "PO-0412 · Packaging", "Liban Pack · $8,400", "Approved", "green"], ["S", "PO-0413 · Sugar 20t", "Agro Trade · $14,200", "Waiting approval", "amber"], ["G", "PO-0409 · Glass jars", "Mediterranean Glass", "Partly received", "blue"], ["L", "PO-0405 · Labels", "Print House · $1,950", "Billed", "purple"]] },
    minis: [["TOP SUPPLIER", "This quarter", "Agro Trade", "#B45309"], ["ON TIME", "Deliveries", "91%", "#047857"], ["PRICE ALERTS", "Above last price", "3", "#C2410C"]],
  },
  "/solutions/fleet-management-software": {
    app: "Fleet Manager", logo: "/images/logos/creator.svg", accent: "#0369A1", label: "FLEET", company: "Mountain Logistics",
    newButton: "+ New Trip", headline: "Every vehicle, driver and trip in one place.", sub: "Vehicles, drivers, trips, fuel and maintenance on Zoho Creator, with GPS data from your tracker.",
    groups: [["FLEET", [["Vehicles", "42"], ["Drivers", "48"], ["Trips today", "31"]]], ["COSTS", [["Fuel logs"], ["Maintenance", "5"], ["Insurance"]]], ["GPS", [["Live map"], ["Alerts", "3"]]]],
    kpis: [["On the road", "31", "Of 42 vehicles"], ["Km this week", "18,460", "Tracked by GPS"], ["Fuel cost", "$6,920", "This week"], ["Service due", "5", "Next 7 days"]],
    chart: { title: "Km driven per day this week", x: W, main: ["Km", "#0369A1", [2900, 3150, 3080, 3320, 3410, 2600]], comp: ["Last week", [2700, 2950, 3000, 3100, 3200, 2400]] },
    list: { title: "Vehicles needing attention", rows: [["T", "Truck LB-2231", "Oil change due · 120 km left", "Due soon", "amber"], ["V", "Van LB-1187", "Speeding alert · Jounieh highway", "Alert", "red"], ["P", "Pickup LB-3010", "Insurance renews 5 Jan", "Reminder", "blue"], ["T", "Truck LB-2240", "Back from service", "Ready", "green"]] },
    minis: [["FUEL", "L per 100 km", "14.2", "#0369A1"], ["IDLE TIME", "Today", "3h 10m", "#B45309"], ["ON TIME", "Deliveries", "94%", "#047857"]],
  },
};

module.exports = Object.fromEntries(Object.entries(SPECS).map(([path, s]) => [path, build(s)]));
