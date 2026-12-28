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
    // The axis scale is read from the digits in chartTip, so labels with
    // digits (D6, W6) are left out of the tip.
    chartTip: /\d/.test(c.x[c.x.length - 1]) ? `Latest · ${last}` : `${c.x[c.x.length - 1]} · ${last}`,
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
  "/lebanon": {
    app: "Zoho One", logo: "/images/logos/one.png", accent: "#1D4ED8", label: "MANAGEMENT VIEW", company: "Byblos Foods SAL",
    newButton: "+ Report", headline: "Sales, stock and cash on one screen.", sub: "Beirut, Tripoli and Zahle branches, in US dollars.",
    groups: [["SALES", [["Leads", "38"], ["Quotes", "14"], ["Orders", "27"]]], ["FINANCE", [["Invoices", "112"], ["Payments", "64"], ["VAT return"]]], ["OPERATIONS", [["Stock"], ["Employees", "46"]]]],
    kpis: [["Sales this month", "$184,200", "3 branches"], ["Collected", "$151,600", "USD and LBP"], ["VAT to declare", "$20,262", "11% on sales"], ["Overdue", "$12,900", "9 invoices"]],
    chart: { title: "Monthly sales (thousand USD)", x: M, main: ["This year", "#1D4ED8", [128, 136, 149, 158, 171, 184]], comp: ["Last year", [112, 118, 121, 134, 140, 152]] },
    list: { title: "Payments received today", count: "4", rows: [["C", "Cedar Trading SAL", "INV-2061 · paid in USD", "$1,110", "green"], ["R", "Raouche Market", "INV-2058 · paid in LBP", "LBP 45.6M", "blue"], ["B", "Bekaa Fresh SARL", "INV-2049 · part payment", "$600", "amber"], ["N", "North Star Stores", "INV-2044 · paid in USD", "$2,350", "green"]] },
    minis: [["STOCK", "Items running low", "7", "#B45309"], ["LEAVE", "Requests waiting", "3", "#1D4ED8"], ["QUOTES", "Waiting for a reply", "14", "#047857"]],
  },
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
    app: "Zoho Analytics", logo: "/images/logos/analytics.svg", accent: "#1E3A8A", label: "REPORTING", company: "Blue Coast Distribution",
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
  "/solutions/crm-software-lebanon": {
    app: "Zoho CRM", logo: "/images/logos/crm.svg", accent: "#1E3A8A", label: "SALES", company: "Ashrafieh Motors",
    newButton: "+ New Deal", headline: "Every lead followed up, every deal visible.", sub: "Leads from WhatsApp, the website and calls, assigned and followed up to the close.",
    groups: [["SALES", [["Leads", "64"], ["Deals", "38"], ["Contacts"], ["Accounts"]]], ["ACTIVITIES", [["Tasks", "12"], ["Calls"], ["Meetings", "5"]]], ["INSIGHTS", [["Forecast"], ["Reports"]]]],
    kpis: [["New leads", "64", "This week"], ["Pipeline", "$1.24M", "38 open deals"], ["Won this month", "$186K", "14 deals"], ["Win rate", "32%", "+4 pts"], ["Overdue tasks", "6", "Across 3 reps"]],
    chart: { title: "Deals won per month ($K)", x: M, main: ["Won", "#1E3A8A", [118, 132, 127, 151, 164, 186]], comp: ["Target", [130, 135, 140, 145, 150, 160]] },
    list: { title: "Pipeline by stage", progress: [["Qualified", "$420K", 100, "#1E3A8A"], ["Test drive", "$310K", 74, "#2563EB"], ["Negotiation", "$290K", 69, "#7C3AED"], ["Financing", "$220K", 52, "#059669"]] },
    minis: [["WHATSAPP", "Leads today", "19", "#059669"], ["TOP REP", "This month", "Karim S.", "#1E3A8A"], ["NO FOLLOW-UP", "Over 48h", "3", "#C2410C"]],
  },
  "/solutions/client-portals": {
    app: "Client Portal", logo: "/images/logos/creator.svg", accent: "#0F766E", label: "PORTAL", company: "Verdun Accounting Group",
    newButton: "+ Invite Client", headline: "Clients find their documents without calling you.", sub: "A branded portal where clients see invoices, requests, documents and status.",
    groups: [["CLIENTS", [["Active", "214"], ["Invited", "12"]]], ["REQUESTS", [["Open", "17"], ["Answered"]]], ["SHARED", [["Documents"], ["Invoices"], ["Statements"]]]],
    kpis: [["Active clients", "214", "Logged in this month"], ["Open requests", "17", "Avg reply 3h"], ["Documents shared", "1,860", "This year"], ["Invoices paid online", "61%", "Via portal"]],
    chart: { title: "Client logins per month", x: M, main: ["Logins", "#0F766E", [420, 480, 530, 610, 690, 740]], comp: ["Requests", [140, 150, 160, 158, 170, 176]] },
    list: { title: "Recent client activity", rows: [["F", "Fakhoury Trading", "Downloaded Q3 VAT return", "Viewed", "blue"], ["N", "Nahas Clinic", "Uploaded 14 receipts", "New upload", "green"], ["B", "Bitar & Sons", "Asked about payroll", "Open request", "amber"], ["S", "Sabbagh Retail", "Paid invoice INV-772", "Paid", "green"]] },
    minis: [["UPLOADS", "This week", "96", "#0F766E"], ["SATISFACTION", "Client rating", "4.8", "#047857"], ["OVERDUE", "Requests > 24h", "2", "#C2410C"]],
  },
  "/solutions/accounting-erp-software": {
    app: "Zoho Books", logo: "/images/logos/books.svg", accent: "#047857", label: "ACCOUNTING", company: "Cedars Trading SAL",
    newButton: "+ New Invoice", headline: "Books that are up to date every day.", sub: "Invoices, bills, banks and VAT in US dollars and Lebanese pounds.",
    groups: [["SALES", [["Invoices", "86"], ["Payments received"], ["Credit notes"]]], ["PURCHASES", [["Bills", "41"], ["Payments made"]]], ["ACCOUNTANT", [["Banking", "3"], ["Journals"], ["VAT return"]]]],
    kpis: [["Cash in bank", "$148,200", "3 accounts"], ["Receivables", "$92,600", "31 days avg"], ["Payables", "$54,300", "Next 30 days"], ["Net profit", "$38,900", "This quarter"], ["VAT due", "$6,410", "This period"]],
    chart: { title: "Income vs expenses per month ($K)", x: M, main: ["Income", "#047857", [84, 91, 88, 97, 104, 112]], comp: ["Expenses", [70, 74, 73, 78, 82, 86]] },
    list: { title: "Receivables aging", progress: [["Current", "$51,200", 55, "#047857"], ["1–30 days", "$24,800", 27, "#2563EB"], ["31–60 days", "$11,300", 12, "#F59E0B"], ["Over 60 days", "$5,300", 6, "#DC2626"]] },
    minis: [["BANK FEEDS", "To reconcile", "18", "#2563EB"], ["LBP RATE", "Recorded today", "89,500", "#047857"], ["OVERDUE", "Invoices", "9", "#C2410C"]],
  },
  "/solutions/pos-system-lebanon": {
    app: "Zoho POS", logo: "/images/logos/pos.svg", accent: "#C2410C", label: "POINT OF SALE", company: "Kaak & Co. Bakeries",
    newButton: "+ New Sale", headline: "Every till, every branch, one set of numbers.", sub: "Sales from each register flow into stock and Zoho Books by the end of the day.",
    groups: [["SALES", [["Today", "412"], ["Returns", "3"], ["Shifts"]]], ["STORES", [["Hamra"], ["Jounieh"], ["Zahle"]]], ["ITEMS", [["Products"], ["Low stock", "7"]]]],
    kpis: [["Sales today", "$6,840", "412 receipts"], ["Avg basket", "$16.60", "+$1.10"], ["Card payments", "46%", "Rest in cash"], ["Low-stock items", "7", "2 branches"]],
    chart: { title: "Sales per day this week ($)", x: W, main: ["Sales", "#C2410C", [5200, 5600, 5900, 6100, 7400, 6840]], comp: ["Last week", [4900, 5300, 5500, 5800, 6900, 6400]] },
    list: { title: "Sales by branch", donut: [["Hamra", "$2,760", 40, "#C2410C"], ["Jounieh", "$2,190", 32, "#2563EB"], ["Zahle", "$1,230", 18, "#059669"], ["Online", "$660", 10, "#7C3AED"]] },
    minis: [["TOP ITEM", "Today", "Sesame kaak", "#C2410C"], ["CASH DRAWER", "Variance", "$0", "#047857"], ["RETURNS", "Today", "3", "#B45309"]],
  },
  "/solutions/zatca-e-invoicing": {
    app: "Zoho Books KSA", logo: "/images/logos/books.svg", accent: "#15803D", label: "E-INVOICING", company: "Riyadh Office Supplies",
    newButton: "+ New Tax Invoice", headline: "Every invoice cleared or reported to ZATCA.", sub: "Compliant Arabic and English tax invoices with QR codes, sent to ZATCA automatically.",
    groups: [["INVOICES", [["Standard", "184"], ["Simplified", "960"], ["Credit notes"]]], ["ZATCA", [["Cleared"], ["Reported"], ["Rejected", "1"]]], ["VAT", [["VAT return"], ["Settings"]]]],
    kpis: [["Invoices this month", "1,144", "Standard + simplified"], ["Accepted", "99.9%", "By ZATCA"], ["VAT collected", "SAR 86,300", "15% VAT"], ["Rejected", "1", "Fixed and resent"]],
    chart: { title: "Invoices sent to ZATCA per month", x: M, main: ["Accepted", "#15803D", [820, 870, 910, 980, 1060, 1143]], comp: ["Last year", [700, 740, 760, 800, 850, 900]] },
    list: { title: "Latest submissions", rows: [["S", "INV-24118 · Standard", "Cleared · 10:14", "Cleared", "green"], ["P", "POS-88231 · Simplified", "Reported · 10:12", "Reported", "green"], ["S", "INV-24117 · Standard", "Missing buyer VAT no.", "Rejected", "red"], ["C", "CN-0412 · Credit note", "Cleared · 09:58", "Cleared", "green"]] },
    minis: [["DEVICES", "Onboarded", "4", "#15803D"], ["ARABIC", "Bilingual templates", "Yes", "#2563EB"], ["WARNINGS", "This week", "2", "#B45309"]],
  },
  "/solutions/erp-software-saudi-arabia": {
    app: "Zoho One ERP", logo: "/images/logos/one.png", accent: "#166534", label: "ERP", company: "Najd Building Supplies",
    newButton: "+ Sales Order", headline: "Sales, stock, accounts and payroll in one system.", sub: "Set up in riyals with 15% VAT, ZATCA e-invoicing and GOSI payroll.",
    groups: [["SALES", [["Quotes"], ["Sales orders", "52"], ["Invoices"]]], ["OPERATIONS", [["Inventory"], ["Purchase orders", "19"], ["Warehouses", "3"]]], ["FINANCE & HR", [["Accounts"], ["ZATCA"], ["Payroll"]]]],
    kpis: [["Sales this month", "SAR 1.84M", "+6.4% vs Nov"], ["Stock value", "SAR 2.31M", "3 warehouses"], ["Receivables", "SAR 716K", "38 customers"], ["VAT due", "SAR 92K", "This period"]],
    chart: { title: "Sales vs purchases per month (SAR K)", x: M, main: ["Sales", "#166534", [1490, 1560, 1610, 1680, 1730, 1840]], comp: ["Purchases", [1020, 1080, 1110, 1150, 1190, 1240]] },
    list: { title: "Orders in progress", rows: [["O", "SO-4120 · Olaya Office Supply", "Tiles · SAR 42,600", "Picking", "blue"], ["J", "SO-4118 · Jeddah Contracting", "Cement · SAR 88,000", "Awaiting stock", "amber"], ["D", "SO-4115 · Dammam Projects", "Steel bars · SAR 126,500", "Delivered", "green"], ["R", "SO-4112 · Riyadh Homes", "Mixed · SAR 31,900", "Invoiced", "purple"]] },
    minis: [["ZATCA", "Invoices cleared", "412", "#166534"], ["GOSI", "This month", "SAR 38K", "#1E3A8A"], ["LOW STOCK", "Items", "21", "#C2410C"]],
  },
  "/solutions/erp-software-uae": {
    app: "Zoho One ERP", logo: "/images/logos/one.png", accent: "#0F766E", label: "ERP", company: "Al Noor Trading LLC",
    newButton: "+ Sales Order", headline: "Two companies, one system, one group report.", sub: "Set up in dirhams with 5% VAT, corporate tax records and WPS payroll.",
    groups: [["COMPANIES", [["Mainland"], ["Free zone"], ["Group report"]]], ["OPERATIONS", [["Sales orders", "44"], ["Inventory"], ["Purchase orders", "15"]]], ["FINANCE & HR", [["VAT 201"], ["Corporate tax"], ["Payroll"]]]],
    kpis: [["Sales this month", "AED 1.26M", "+5.9% vs Nov"], ["Stock value", "AED 1.74M", "2 warehouses"], ["Receivables", "AED 493K", "31 customers"], ["VAT due", "AED 21K", "This period"]],
    chart: { title: "Sales vs purchases per month (AED K)", x: M, main: ["Sales", "#0F766E", [1010, 1060, 1090, 1140, 1190, 1260]], comp: ["Purchases", [690, 720, 745, 770, 800, 840]] },
    list: { title: "Sales by company", donut: [["Mainland LLC", "AED 780K", 62, "#0F766E"], ["Free zone FZCO", "AED 350K", 28, "#2563EB"], ["Online store", "AED 130K", 10, "#F59E0B"]] },
    minis: [["E-INVOICING", "Customers ready", "94%", "#0F766E"], ["WPS FILE", "December", "Ready", "#047857"], ["LOW STOCK", "Items", "14", "#C2410C"]],
  },
  "/solutions/erp-software-qatar": {
    app: "Zoho One ERP", logo: "/images/logos/one.png", accent: "#7F1D3F", label: "ERP", company: "Al Dafna Contracting",
    newButton: "+ New Project", headline: "Every project, its cost and its cash.", sub: "Set up in riyals with progress billing, site stores and WPS payroll.",
    groups: [["PROJECTS", [["Tenders", "9"], ["Active projects", "14"], ["Progress bills"]]], ["OPERATIONS", [["Purchase orders", "23"], ["Site stores", "4"], ["Subcontractors"]]], ["FINANCE & HR", [["Accounts"], ["Retention"], ["Payroll"]]]],
    kpis: [["Billed this month", "QAR 2.12M", "+4.8% vs Nov"], ["Project margin", "17.4%", "14 projects"], ["Retention held", "QAR 640K", "By 9 clients"], ["Receivables", "QAR 1.35M", "22 invoices"]],
    chart: { title: "Billed vs cost per month (QAR K)", x: M, main: ["Billed", "#7F1D3F", [1720, 1810, 1870, 1940, 2020, 2120]], comp: ["Cost", [1440, 1500, 1560, 1610, 1670, 1750]] },
    list: { title: "Projects in progress", rows: [["L", "Lusail Offices fit-out", "72% billed · QAR 1.9M", "On budget", "green"], ["W", "Al Wakra Warehouse", "Steel order late 4 days", "At risk", "amber"], ["D", "Doha Clinic MEP", "Variation 3 awaiting client", "Waiting", "blue"], ["R", "Al Rayyan Villas", "Final certificate signed", "Invoiced", "purple"]] },
    minis: [["WPS FILE", "December", "Ready", "#047857"], ["APPROVALS", "Waiting", "6", "#B45309"], ["QID RENEWALS", "Next 30 days", "5", "#7F1D3F"]],
  },
  "/solutions/erp-software-bahrain": {
    app: "Zoho One ERP", logo: "/images/logos/one.png", accent: "#B91C1C", label: "ERP", company: "Seef Trading Co.",
    newButton: "+ Sales Order", headline: "One small team, one complete system.", sub: "Set up in dinars to three decimals with 10% VAT and WPS payroll.",
    groups: [["SALES", [["Quotes", "18"], ["Sales orders", "27"], ["Invoices"]]], ["OPERATIONS", [["Inventory"], ["Purchase orders", "8"], ["Warehouses", "2"]]], ["FINANCE & HR", [["VAT return"], ["Accounts"], ["Payroll"]]]],
    kpis: [["Sales this month", "BHD 84,250.500", "+3.9% vs Nov"], ["Stock value", "BHD 126,400", "2 warehouses"], ["Receivables", "BHD 38,120", "24 customers"], ["VAT due", "BHD 3,815.250", "This period"]],
    chart: { title: "Sales vs purchases per month (BHD K)", x: M, main: ["Sales", "#B91C1C", [70, 73, 76, 78, 81, 84]], comp: ["Purchases", [47, 49, 50, 52, 54, 55]] },
    list: { title: "Orders in progress", rows: [["M", "SO-1184 · Manama Hotel", "Kitchen supplies · BHD 2,140.750", "Picking", "blue"], ["R", "SO-1181 · Riffa Stores", "Mixed · BHD 960.500", "Delivered", "green"], ["H", "SO-1179 · Hidd Workshop", "Tools · BHD 1,385.000", "Awaiting stock", "amber"], ["S", "SO-1176 · Sitra Foods", "Packaging · BHD 720.250", "Invoiced", "purple"]] },
    minis: [["WAGE FILE", "December", "Ready", "#047857"], ["VAT RETURN", "Q4 2026", "Draft", "#B45309"], ["LOW STOCK", "Items", "9", "#C2410C"]],
  },
  "/solutions/erp-software-kuwait": {
    app: "Zoho One ERP", logo: "/images/logos/one.png", accent: "#0E7490", label: "ERP", company: "Shuwaikh Home Stores",
    newButton: "+ Stock Transfer", headline: "Every branch, the warehouse and the accounts together.", sub: "Set up in dinars to three decimals, with POS, transfers and landed cost.",
    groups: [["BRANCHES", [["Sales by branch"], ["Transfers", "11"], ["POS"]]], ["STOCK", [["Items", "6,420"], ["Shipments", "3"], ["Counts"]]], ["FINANCE & HR", [["Accounts"], ["Receivables"], ["Payroll"]]]],
    kpis: [["Sales this month", "KWD 148,320", "+5.2% vs Nov"], ["Stock value", "KWD 312,700", "5 locations"], ["Gross margin", "31.6%", "All branches"], ["Transfers open", "11", "2 late"]],
    chart: { title: "Sales per month (KWD K)", x: M, main: ["This year", "#0E7490", [121, 126, 130, 137, 141, 148]], comp: ["Last year", [108, 112, 115, 121, 126, 133]] },
    list: { title: "Sales by branch", donut: [["Shuwaikh", "KWD 59,300", 40, "#0E7490"], ["Salmiya", "KWD 44,500", 30, "#2563EB"], ["Fahaheel", "KWD 29,700", 20, "#F59E0B"], ["Online", "KWD 14,800", 10, "#7C3AED"]] },
    minis: [["LOW STOCK", "Items", "26", "#C2410C"], ["SHIPMENT", "Arrives", "4 Jan", "#0E7490"], ["WAGE FILE", "December", "Ready", "#047857"]],
  },
  "/solutions/erp-software-iraq": {
    app: "Zoho One ERP", logo: "/images/logos/one.png", accent: "#166534", label: "ERP", company: "Dijla Distribution",
    newButton: "+ Sales Order", headline: "Stock, sales and cash in dinars and dollars.", sub: "Branches in three cities, with the real rate saved on each transaction.",
    groups: [["SALES", [["Sales orders", "63"], ["Collections", "21"], ["Customers"]]], ["OPERATIONS", [["Inventory"], ["Shipments", "4"], ["Warehouses", "3"]]], ["FINANCE & HR", [["IQD accounts"], ["USD accounts"], ["Employees"]]]],
    kpis: [["Sales this month", "$412K", "IQD and USD"], ["Stock value", "$685K", "3 cities"], ["Cash collected", "IQD 318M", "This month"], ["Receivables", "$174K", "46 customers"]],
    chart: { title: "Sales vs purchases per month ($K)", x: M, main: ["Sales", "#166534", [338, 351, 360, 379, 394, 412]], comp: ["Purchases", [241, 250, 262, 270, 281, 290]] },
    list: { title: "Sales by branch", donut: [["Baghdad", "$206K", 50, "#166534"], ["Erbil", "$124K", 30, "#2563EB"], ["Basra", "$82K", 20, "#F59E0B"]] },
    minis: [["EXCHANGE", "Difference", "-$1,240", "#B45309"], ["SHIPMENTS", "On the way", "4", "#2563EB"], ["LOW STOCK", "Items", "17", "#C2410C"]],
  },
  "/solutions/facility-maintenance-management-software": {
    app: "Zoho FSM", logo: "/images/logos/fsm.svg", accent: "#0F766E", label: "MAINTENANCE", company: "Marina Towers Services",
    newButton: "+ Work Order", headline: "Planned visits done, urgent jobs answered.", sub: "Assets, maintenance plans, work orders and technicians in one place.",
    groups: [["WORK", [["Work orders", "38"], ["Planned visits", "52"], ["Requests", "7"]]], ["ASSETS", [["Buildings", "6"], ["Equipment", "418"], ["Spare parts"]]], ["CLIENTS", [["Contracts", "11"], ["Reports"], ["Invoices"]]]],
    kpis: [["Open work orders", "38", "5 urgent"], ["Planned visits done", "91%", "This month"], ["Average response", "1h 50m", "Target 2h"], ["Maintenance cost", "AED 74,300", "This month"]],
    chart: { title: "Jobs closed per month", x: M, main: ["Planned", "#0F766E", [140, 148, 155, 163, 170, 182]], comp: ["Breakdowns", [74, 70, 66, 61, 55, 49]] },
    list: { title: "Jobs today", rows: [["C", "Chiller 2 · Tower A", "Quarterly service · Samir", "In progress", "blue"], ["L", "Lift 4 · Tower B", "Stopped between floors", "Urgent", "red"], ["P", "Water pump · Tower C", "Waiting for a seal kit", "Parts", "amber"], ["F", "Fire pump test · Tower A", "Signed by site manager", "Done", "green"]] },
    minis: [["LATE VISITS", "This week", "3", "#C2410C"], ["TECHNICIANS", "On site", "9", "#0F766E"], ["CONTRACTS", "Renew in 30 days", "2", "#B45309"]],
  },
  "/solutions/crm-software-saudi-arabia": {
    app: "Zoho CRM", logo: "/images/logos/crm.svg", accent: "#B91C1C", label: "CRM", company: "Riyadh Office Supplies",
    newButton: "+ Lead", headline: "Every lead, chat and quote on one record.", sub: "WhatsApp, visits and quotes in riyals, in Arabic and English.",
    groups: [["SALES", [["Leads", "63"], ["Deals", "37"], ["Quotes", "18"]]], ["CHANNELS", [["WhatsApp", "24"], ["Website"], ["Calls"]]], ["TEAM", [["Visits", "11"], ["Targets"], ["Branches", "3"]]]],
    kpis: [["Open pipeline", "SAR 3.2M", "37 deals"], ["Won this month", "SAR 864K", "+7.2% vs Nov"], ["Win rate", "34%", "Last 90 days"], ["First reply", "18 min", "Average"]],
    chart: { title: "Deals won per month (SAR K)", x: M, main: ["Won", "#B91C1C", [640, 685, 702, 748, 806, 864]], comp: ["Target", [650, 680, 710, 740, 780, 820]] },
    list: { title: "Today's follow-ups", rows: [["F", "Faisal Contracting", "WhatsApp · asked for a quote", "New", "blue"], ["M", "Makkah Clinics", "Quote SAR 64,000 sent", "Waiting", "amber"], ["S", "Sharqiya Schools", "Visit at 13:00, Dammam", "Visit", "purple"], ["N", "Noor Retail", "Quote accepted", "Won", "green"]] },
    minis: [["WHATSAPP", "Open chats", "24", "#047857"], ["VISITS", "This week", "46", "#1E3A8A"], ["LATE", "Follow-ups", "5", "#C2410C"]],
  },
  "/solutions/crm-software-uae": {
    app: "Zoho CRM", logo: "/images/logos/crm.svg", accent: "#1D4ED8", label: "LEADS", company: "Marina Properties LLC",
    newButton: "+ Lead", headline: "Leads from every channel in one list.", sub: "Website, WhatsApp, Instagram and calls, assigned and followed up.",
    groups: [["LEADS", [["New", "29"], ["Assigned", "71"], ["Late", "4"]]], ["DEALS", [["Viewings", "16"], ["Offers", "9"], ["Contracts"]]], ["REPORTS", [["Channels"], ["Forecast"], ["Team"]]]],
    kpis: [["New leads", "318", "This month"], ["First reply", "9 min", "Average"], ["Viewings booked", "84", "+12 vs Nov"], ["Forecast", "AED 2.7M", "Closing this month"]],
    chart: { title: "Leads per month", x: M, main: ["Leads", "#1D4ED8", [231, 246, 259, 277, 296, 318]], comp: ["Qualified", [118, 126, 137, 145, 158, 171]] },
    list: { title: "Leads by channel", donut: [["WhatsApp", "134", 42, "#059669"], ["Website", "92", 29, "#1D4ED8"], ["Instagram", "57", 18, "#C026D3"], ["Calls", "35", 11, "#F59E0B"]] },
    minis: [["ASSIGNED", "Within 5 min", "91%", "#1D4ED8"], ["OFFERS", "Open", "9", "#7C3AED"], ["LATE", "Follow-ups", "4", "#C2410C"]],
  },
  "/solutions/erp-solutions-lebanon": {
    app: "Zoho One ERP", logo: "/images/logos/one.png", accent: "#1E3A8A", label: "ERP", company: "Cedar Trading SARL",
    newButton: "+ Sales Order", headline: "Sales, stock, accounts and HR in one system.", sub: "Zoho One set up for USD and LBP, 11% VAT and the Lebanese chart of accounts.",
    groups: [["SALES", [["Quotes"], ["Sales orders", "36"], ["Invoices"]]], ["OPERATIONS", [["Inventory"], ["Purchase orders", "12"], ["Warehouses", "2"]]], ["FINANCE & HR", [["Accounts"], ["VAT 11%"], ["Employees"]]]],
    kpis: [["Sales this month", "$412K", "+8.1% vs Nov"], ["Stock value", "$528K", "2 warehouses"], ["Receivables", "$186K", "USD and LBP"], ["Gross margin", "26.4%", "+1.2 pts"], ["Cash", "$164K", "All banks"]],
    chart: { title: "Sales vs purchases per month ($K)", x: M, main: ["Sales", "#1E3A8A", [338, 352, 361, 374, 381, 412]], comp: ["Purchases", [241, 256, 249, 268, 274, 291]] },
    list: { title: "Orders in progress", rows: [["S", "SO-2214 · Saad Supermarkets", "Mixed goods · $12,400", "Picking", "blue"], ["N", "SO-2213 · Nehme Stores", "Detergents · $4,900", "Awaiting stock", "amber"], ["F", "SO-2210 · Farah Hotels", "Linen · $8,300", "Delivered", "green"], ["R", "SO-2208 · Rizk Pharmacies", "Personal care · $6,100", "Invoiced", "purple"]] },
    minis: [["VAT DUE", "This quarter", "$31.8K", "#1E3A8A"], ["LBP RECEIPTS", "This month", "214", "#047857"], ["LOW STOCK", "Items", "17", "#C2410C"]],
  },
  "/solutions/erp-implementation-companies-lebanon": {
    app: "Zoho Projects", logo: "/images/logos/projects.svg", accent: "#0F766E", label: "IMPLEMENTATION", company: "Cedar Trading SARL",
    newButton: "+ Task", headline: "An ERP project you can follow week by week.", sub: "Requirements, setup, migration, training and go-live, tracked in one plan.",
    groups: [["PROJECT", [["Plan"], ["Tasks", "64"], ["Milestones", "5"]]], ["SIGN-OFFS", [["Requirements"], ["Data checks"], ["UAT"]]], ["TEAM", [["Client"], ["CSP4TECH"]]]],
    kpis: [["Project progress", "62%", "Week 7 of 11"], ["Tasks done", "40 / 64", "On plan"], ["Records migrated", "18,420", "Checked"], ["Users trained", "22", "Arabic and English"]],
    chart: { title: "Tasks completed per week", x: ["W2", "W3", "W4", "W5", "W6", "W7"], main: ["Done", "#0F766E", [4, 6, 7, 6, 8, 9]], comp: ["Planned", [5, 6, 6, 7, 7, 8]] },
    list: { title: "Milestones", progress: [["Requirements signed off", "Done", 100, "#047857"], ["Setup and configuration", "90%", 90, "#0F766E"], ["Data migration", "70%", 70, "#2563EB"], ["Training and go-live", "15%", 15, "#F59E0B"]] },
    minis: [["OPEN ISSUES", "To resolve", "5", "#C2410C"], ["SIGN-OFFS", "Received", "3 of 5", "#0F766E"], ["GO-LIVE", "Planned", "Week 11", "#1E3A8A"]],
  },
  "/solutions/erp-software-for-smes-lebanon": {
    app: "Zoho One", logo: "/images/logos/one.png", accent: "#1D4ED8", label: "OWNER VIEW", company: "Zein Home & Kitchen",
    newButton: "+ Invoice", headline: "The whole business on one screen.", sub: "Sales, cash, receivables and stock for a 20-person company.",
    groups: [["TODAY", [["Sales"], ["Payments in", "9"], ["Orders", "14"]]], ["MONEY", [["Banks"], ["Receivables"], ["Expenses"]]], ["STOCK", [["Items", "640"], ["To reorder", "11"]]]],
    kpis: [["Sales this month", "$68,400", "+6.3% vs Nov"], ["Cash", "$41,200", "Bank and cash"], ["Customers owing", "$23,900", "12 overdue"], ["Items to reorder", "11", "Below minimum"]],
    chart: { title: "Sales per month ($K)", x: M, main: ["Sales", "#1D4ED8", [52, 55, 57, 61, 64, 68]], comp: ["Expenses", [41, 43, 42, 45, 46, 48]] },
    list: { title: "Sales by channel", donut: [["Showroom", "$31K", 46, "#1D4ED8"], ["Wholesale", "$24K", 35, "#059669"], ["Online", "$13K", 19, "#F59E0B"]] },
    minis: [["INVOICES", "This month", "286", "#1D4ED8"], ["LATE PAYERS", "Over 30 days", "12", "#C2410C"], ["TEAM", "Users", "20", "#047857"]],
  },
  "/solutions/crm-erp-implementation-lebanon": {
    app: "Zoho CRM + Books", logo: "/images/logos/crm.svg", accent: "#B91C1C", label: "SALES TO CASH", company: "Phoenix Industrial Supplies",
    newButton: "+ Quote", headline: "From first call to final payment, in one flow.", sub: "Zoho CRM, Books and Inventory sharing customers, items and orders.",
    groups: [["CRM", [["Leads", "48"], ["Deals", "31"], ["Quotes"]]], ["ERP", [["Sales orders", "22"], ["Invoices"], ["Stock"]]], ["CASH", [["Payments"], ["Overdue", "9"]]]],
    kpis: [["Pipeline", "$684K", "31 open deals"], ["Quotes won", "38%", "Last 90 days"], ["Orders this month", "$246K", "22 orders"], ["Overdue", "$54K", "9 customers"]],
    chart: { title: "Won deals vs invoiced per month ($K)", x: M, main: ["Invoiced", "#B91C1C", [182, 196, 204, 211, 229, 246]], comp: ["Won", [190, 201, 199, 224, 236, 258]] },
    list: { title: "Deal to payment", rows: [["K", "Karam Construction", "Quote Q-881 · $38,000", "Order", "blue"], ["T", "Tannous Factory", "SO-1402 · $21,600", "Invoiced", "purple"], ["B", "Bou Khalil Group", "INV-7720 · $9,400", "Paid", "green"], ["A", "Aoun Trading", "INV-7695 · $12,300", "Overdue", "amber"]] },
    minis: [["NEW LEADS", "This week", "48", "#B91C1C"], ["AVG DAYS", "Quote to order", "9", "#1E3A8A"], ["DSO", "Days to pay", "41", "#C2410C"]],
  },
  "/solutions/zoho-one-implementation-lebanon": {
    app: "Zoho One", logo: "/images/logos/one.png", accent: "#7C3AED", label: "ZOHO ONE", company: "Byblos Group",
    newButton: "+ App", headline: "Every department on one platform, rolled out in order.", sub: "Phase one in use, phase two being configured.",
    groups: [["PHASE 1", [["CRM"], ["Books"], ["Inventory"]]], ["PHASE 2", [["People"], ["Desk"], ["Projects"]]], ["ADMIN", [["Users", "84"], ["Departments", "7"]]]],
    kpis: [["Users", "84", "7 departments"], ["Apps in use", "9", "Of 45+"], ["Weekly active", "91%", "Of users"], ["Automations", "36", "Across apps"]],
    chart: { title: "Weekly active users", x: ["W1", "W2", "W3", "W4", "W5", "W6"], main: ["Active", "#7C3AED", [41, 52, 63, 70, 74, 77]], comp: ["Licensed", [84, 84, 84, 84, 84, 84]] },
    list: { title: "Apps by department", progress: [["Sales · CRM", "100%", 100, "#7C3AED"], ["Finance · Books", "100%", 100, "#047857"], ["Warehouse · Inventory", "85%", 85, "#2563EB"], ["HR · People", "40%", 40, "#F59E0B"]] },
    minis: [["TICKETS", "Open in Desk", "23", "#7C3AED"], ["APPROVALS", "Pending", "8", "#B45309"], ["SIGN-INS", "Today", "79", "#047857"]],
  },
  "/solutions/zoho-erp": {
    app: "Zoho ERP", logo: "/images/logos/books.svg", accent: "#1E3A8A", label: "ERP", company: "Phoenix Building Materials",
    newButton: "+ Sales Order", headline: "Sales, stock, purchasing and finance in one system.", sub: "Zoho CRM, Inventory, Books and People working as one ERP.",
    groups: [["SALES", [["Quotes"], ["Sales orders", "42"], ["Invoices"]]], ["OPERATIONS", [["Inventory"], ["Purchase orders", "18"], ["Warehouses", "3"]]], ["FINANCE & HR", [["Accounts"], ["Employees"]]]],
    kpis: [["Orders this month", "312", "$486K"], ["Stock value", "$742K", "3 warehouses"], ["Open POs", "18", "$96K"], ["Gross margin", "24.8%", "+0.9 pts"], ["Cash", "$214K", "All banks"]],
    chart: { title: "Sales vs purchases per month ($K)", x: M, main: ["Sales", "#1E3A8A", [392, 418, 404, 441, 463, 486]], comp: ["Purchases", [288, 301, 296, 322, 330, 349]] },
    list: { title: "Orders in progress", rows: [["A", "SO-3312 · Abi Nader Contracting", "Cement 40t · $9,800", "Picking", "blue"], ["M", "SO-3311 · Mansour Projects", "Steel bars · $21,400", "Awaiting stock", "amber"], ["H", "SO-3309 · Haddad Homes", "Tiles · $6,200", "Delivered", "green"], ["K", "SO-3307 · Khalil Group", "Mixed · $14,900", "Invoiced", "purple"]] },
    minis: [["DELIVERIES", "Today", "17", "#1E3A8A"], ["STOCK TURNS", "Per year", "6.2", "#047857"], ["CREDIT HOLD", "Customers", "4", "#C2410C"]],
  },
  "/solutions/inventory-management-software": {
    app: "Zoho Inventory", logo: "/images/logos/inventory.svg", accent: "#0369A1", label: "INVENTORY", company: "Beirut Home Supplies",
    newButton: "+ New Item", headline: "Know what you have, where, and what to reorder.", sub: "Stock across warehouses and branches, with reorder points and barcodes.",
    groups: [["ITEMS", [["All items", "2,840"], ["Low stock", "23"], ["Batches"]]], ["MOVEMENTS", [["Transfers", "6"], ["Adjustments"], ["Receives"]]], ["WAREHOUSES", [["Main, Dora"], ["Showroom"], ["Tripoli"]]]],
    kpis: [["Stock value", "$318K", "3 warehouses"], ["Items to reorder", "23", "Below reorder point"], ["Shipped today", "84", "Orders"], ["Stock accuracy", "98.6%", "Last count"]],
    chart: { title: "Units shipped per month", x: M, main: ["Shipped", "#0369A1", [6200, 6800, 6500, 7400, 7900, 8600]], comp: ["Received", [6000, 7100, 6300, 7600, 7700, 8900]] },
    list: { title: "Stock by warehouse", donut: [["Main, Dora", "$186K", 58, "#0369A1"], ["Showroom", "$72K", 23, "#059669"], ["Tripoli", "$60K", 19, "#F59E0B"]] },
    minis: [["DEAD STOCK", "No sale 90 days", "41", "#B45309"], ["TRANSFERS", "In transit", "6", "#0369A1"], ["OUT OF STOCK", "Items", "4", "#C2410C"]],
  },
  "/solutions/manufacturing-erp-software": {
    app: "Manufacturing", logo: "/images/logos/inventory.svg", accent: "#7C2D12", label: "PRODUCTION", company: "Chouf Food Industries",
    newButton: "+ Work Order", headline: "From raw material to finished goods, tracked.", sub: "Bills of materials, work orders, batches and costs, linked to stock and sales.",
    groups: [["PRODUCTION", [["Work orders", "14"], ["Bills of materials"], ["Batches"]]], ["MATERIALS", [["Raw materials"], ["Shortages", "3"]]], ["QUALITY", [["Checks"], ["Rejects", "2"]]]],
    kpis: [["Work orders open", "14", "6 due today"], ["Output this week", "38,400", "Units"], ["Scrap rate", "1.8%", "Target 2%"], ["Material shortages", "3", "Blocking 2 orders"], ["Unit cost", "$0.62", "Jars 500g"]],
    chart: { title: "Units produced per day this week", x: W, main: ["Produced", "#7C2D12", [6100, 6400, 6600, 6300, 7000, 5900]], comp: ["Planned", [6300, 6300, 6500, 6500, 6800, 6000]] },
    list: { title: "Work orders today", progress: [["WO-118 · Labneh 500g", "82%", 82, "#7C2D12"], ["WO-119 · Hummus 1kg", "60%", 60, "#2563EB"], ["WO-120 · Tahini 250g", "35%", 35, "#059669"], ["WO-121 · Jam 400g", "10%", 10, "#F59E0B"]] },
    minis: [["BATCHES", "Traced today", "22", "#7C2D12"], ["MACHINE UPTIME", "This week", "94%", "#047857"], ["QC REJECTS", "Today", "2", "#C2410C"]],
  },
  "/solutions/payroll-software-lebanon": {
    app: "Payroll Lebanon", logo: "/images/logos/payroll.svg", accent: "#6D28D9", label: "HR & PAYROLL", company: "Mount Lebanon Hospitality",
    newButton: "Run Payroll", headline: "Salaries, NSSF and income tax, calculated right.", sub: "Lebanese payroll on Zoho Creator, fed by attendance and leave from Zoho People.",
    groups: [["PEOPLE", [["Employees", "126"], ["Leave requests", "8"], ["Attendance"]]], ["PAYROLL", [["Pay runs"], ["Payslips"], ["Loans & advances"]]], ["REPORTS", [["NSSF"], ["Income tax"]]]],
    kpis: [["Employees", "126", "3 branches"], ["Gross payroll", "$148,600", "December"], ["NSSF due", "$21,900", "Employer share"], ["Overtime", "412 h", "From attendance"]],
    chart: { title: "Gross payroll per month ($K)", x: M, main: ["Gross", "#6D28D9", [131, 134, 136, 139, 142, 148]], comp: ["Budget", [135, 135, 138, 140, 142, 145]] },
    list: { title: "December pay run", progress: [["Attendance imported", "Done", 100, "#047857"], ["Leave & overtime", "Done", 100, "#047857"], ["Manager review", "3 of 4", 75, "#6D28D9"], ["Payslips sent", "Waiting", 0, "#94A3B8"]] },
    minis: [["LEAVE", "On leave today", "6", "#6D28D9"], ["LATE", "Arrivals this week", "11", "#B45309"], ["END OF SERVICE", "Accrued", "$412K", "#2563EB"]],
  },
  "/solutions/biometric-attendance-software": {
    app: "Zoho People", logo: "/images/logos/people.svg", accent: "#0E7490", label: "ATTENDANCE", company: "Bekaa Packaging",
    newButton: "Sync devices", headline: "Every punch counted, every shift checked.", sub: "Fingerprint and face readers feeding attendance, shifts and overtime in Zoho People.",
    groups: [["TODAY", [["Present", "182"], ["Late", "9"], ["Absent", "6"]]], ["SHIFTS", [["Morning"], ["Evening"], ["Night"]]], ["DEVICES", [["Gate A"], ["Gate B"], ["Warehouse"]]]],
    kpis: [["Present now", "182", "Of 197"], ["Late arrivals", "9", "Avg 12 min"], ["Missing punches", "4", "Correction requested"], ["Overtime", "64 h", "This week"]],
    chart: { title: "On-time arrivals this week (%)", x: W, main: ["On time", "#0E7490", [93, 95, 94, 96, 92, 95]], comp: ["Target", [95, 95, 95, 95, 95, 95]] },
    list: { title: "Exceptions today", rows: [["H", "Hassan Ali", "No check-out yesterday", "Missing punch", "amber"], ["R", "Rima Saab", "Late 25 min · Morning shift", "Late", "red"], ["J", "Joe Karam", "Night shift · 2h overtime", "Overtime", "purple"], ["M", "Mona Daher", "Annual leave approved", "On leave", "blue"]] },
    minis: [["DEVICES", "Online", "3 of 3", "#047857"], ["LAST SYNC", "Gate A", "2 min ago", "#0E7490"], ["ABSENT", "No leave", "2", "#C2410C"]],
  },
  "/solutions/visitor-management-system": {
    app: "Visitor Desk", logo: "/images/logos/creator.svg", accent: "#4338CA", label: "RECEPTION", company: "Downtown Business Tower",
    newButton: "+ Pre-register", headline: "Know who is in the building, right now.", sub: "Visitors pre-registered, signed in on a tablet, hosts notified, every visit logged.",
    groups: [["TODAY", [["Expected", "38"], ["On site", "14"], ["Signed out"]]], ["VISITORS", [["Log"], ["Contractors"], ["Watch list"]]], ["SITES", [["Tower A"], ["Tower B"]]]],
    kpis: [["Visitors today", "52", "38 pre-registered"], ["On site now", "14", "Across 2 towers"], ["Avg wait", "3 min", "Sign-in to host"], ["NDAs signed", "11", "Today"]],
    chart: { title: "Visitors per day this week", x: W, main: ["Visitors", "#4338CA", [61, 58, 66, 70, 64, 18]], comp: ["Last week", [55, 57, 60, 62, 59, 15]] },
    list: { title: "Arriving now", rows: [["D", "Dina Ghanem", "Meeting · Legal, 5th floor", "Host notified", "blue"], ["E", "Electrician · VoltCo", "Contractor · Plant room", "Safety form signed", "green"], ["A", "Ahmad Itani", "Interview · HR", "Waiting", "amber"], ["C", "Courier · Aramex", "Delivery · Reception", "Signed out", "grey"]] },
    minis: [["CONTRACTORS", "On site", "4", "#4338CA"], ["RETURNING", "Visitors today", "19", "#047857"], ["WATCH LIST", "Flags", "0", "#C2410C"]],
  },
  "/services/zoho-migration": {
    app: "Data Migration", logo: "/images/logos/crm.svg", accent: "#0F766E", label: "MIGRATION", company: "Tyre Medical Distributors",
    newButton: "Run test load", headline: "Your old data moved, checked and clean.", sub: "Customers, items, open invoices and history moved from Excel or your old system into Zoho.",
    groups: [["SOURCES", [["Old ERP export"], ["Excel sheets", "7"], ["Email contacts"]]], ["LOADS", [["Test load"], ["Final load"]]], ["CHECKS", [["Duplicates", "212"], ["Totals match"]]]],
    kpis: [["Records moved", "48,620", "Of 48,900"], ["Duplicates merged", "212", "Customers"], ["Totals matched", "100%", "Opening balances"], ["Errors to fix", "6", "Missing VAT no."]],
    chart: { title: "Records loaded per day", x: ["D1", "D2", "D3", "D4", "D5", "D6"], main: ["Loaded", "#0F766E", [3200, 8400, 12600, 9800, 11400, 3220]], comp: ["Planned", [4000, 8000, 11000, 10000, 11000, 4800]] },
    list: { title: "Migration progress", progress: [["Customers & contacts", "100%", 100, "#047857"], ["Items & prices", "100%", 100, "#047857"], ["Open invoices", "92%", 92, "#0F766E"], ["Deal history", "64%", 64, "#2563EB"]] },
    minis: [["CUT-OFF", "Date agreed", "31 Dec", "#0F766E"], ["SIGN-OFF", "Checks passed", "14 of 15", "#047857"], ["ERRORS", "To fix", "6", "#C2410C"]],
  },
  "/ai-apps/mobile-app-development": {
    app: "Field Sales App", logo: "/images/logos/creator.svg", accent: "#BE185D", label: "MOBILE APP", company: "Nour Pharma",
    newButton: "Publish update", headline: "Your team's app, connected to Zoho.", sub: "A custom mobile app for reps: visits, orders and stock, synced with Zoho CRM and Inventory.",
    groups: [["APP", [["Users", "46"], ["Screens"], ["Releases"]]], ["ACTIVITY", [["Visits today", "128"], ["Orders", "41"]]], ["DEVICES", [["Android"], ["iPhone"]]]],
    kpis: [["Active users", "46", "Of 48 reps"], ["Visits logged", "128", "Today"], ["Orders from app", "41", "$18,300"], ["App rating", "4.7", "Internal survey"]],
    chart: { title: "Orders placed in the app per month", x: M, main: ["Orders", "#BE185D", [420, 510, 590, 680, 760, 840]], comp: ["Phone & paper", [380, 300, 240, 180, 130, 90]] },
    list: { title: "Rep activity today", rows: [["S", "Sami K. · Beirut", "9 visits · 4 orders", "On route", "blue"], ["L", "Layla H. · Saida", "7 visits · 3 orders", "On route", "blue"], ["T", "Tony A. · Zahle", "11 visits · 6 orders", "Done", "green"], ["N", "Nada F. · Tripoli", "Offline 2h · will sync", "Offline", "amber"]] },
    minis: [["OFFLINE SYNC", "Records today", "312", "#BE185D"], ["VERSION", "Live", "2.4", "#2563EB"], ["CRASHES", "This week", "0", "#047857"]],
  },
  "/solutions/zoho-books-lebanon": {
    app: "Zoho Books Lebanon", logo: "/images/logos/books.svg", accent: "#1E3A8A", label: "ACCOUNTING · LEBANON", company: "Byblos Foods SAL",
    newButton: "+ New Invoice", headline: "Dollars, pounds and 11% VAT in one set of books.", sub: "Invoices in USD, payments in both currencies, and the VAT return ready each quarter.",
    groups: [["SALES", [["Invoices", "128"], ["Payments USD"], ["Payments LBP", "64"]]], ["PURCHASES", [["Bills", "57"], ["Expenses"]]], ["TAX", [["VAT return"], ["Chart of accounts"], ["Exchange rates"]]]],
    kpis: [["Cash in USD", "$84,300", "2 accounts"], ["Cash in LBP", "LBP 1.9B", "= $21,230"], ["Receivables", "$61,750", "28 days avg"], ["VAT due Q4", "$7,480", "Due 31 Jan"], ["Exchange gain", "$312", "This quarter"]],
    chart: { title: "Money received per month ($K)", x: M, main: ["In US dollars", "#1E3A8A", [42, 46, 44, 51, 54, 58]], comp: ["In Lebanese pounds", [12, 13, 15, 14, 16, 17]] },
    list: { title: "Latest payments", rows: [["C", "INV-2061 · Cedar Trading", "$600 + LBP 45,645,000", "Paid", "green"], ["M", "INV-2058 · Marina Clinics", "$1,850", "Paid", "green"], ["R", "INV-2055 · Rawda Group", "$2,400 of $4,000", "Part paid", "amber"], ["Z", "INV-2049 · Zeina Stores", "$930, 12 days late", "Overdue", "red"]] },
    minis: [["RATE TODAY", "LBP per USD", "89,500", "#1E3A8A"], ["BANK MATCH", "To check", "11", "#2563EB"], ["CHART", "Ministry of Finance", "Loaded", "#047857"]],
  },
  "/solutions/zoho-books-uae": {
    app: "Zoho Books UAE", logo: "/images/logos/books.svg", accent: "#047857", label: "ACCOUNTING · UAE", company: "Al Noor Trading LLC",
    newButton: "File VAT 201", headline: "VAT, corporate tax and e-invoicing from one set of books.", sub: "5% VAT returns filed to EmaraTax, corporate tax reports, AED and multi-currency.",
    groups: [["SALES", [["Tax invoices", "214"], ["Credit notes"], ["E-invoices"]]], ["PURCHASES", [["Bills", "96"], ["Reverse charge"]]], ["TAX", [["VAT 201"], ["Corporate tax"], ["TRN check", "3"]]]],
    kpis: [["VAT due Q4", "AED 48,260", "Due 28 Jan"], ["Output VAT", "AED 71,900", "214 invoices"], ["Input VAT", "AED 23,640", "96 bills"], ["Revenue YTD", "AED 6.4M", "Above SBR limit"], ["Missing TRNs", "3", "Customers"]],
    chart: { title: "Output vs input VAT per month (AED K)", x: M, main: ["Output VAT", "#047857", [21.4, 23.8, 22.1, 24.6, 23.2, 24.1]], comp: ["Input VAT", [7.2, 8.6, 7.9, 8.1, 7.4, 8.1]] },
    list: { title: "VAT returns", rows: [["Q", "Q4 2026 · Oct–Dec", "AED 48,260 payable", "Ready to file", "amber"], ["Q", "Q3 2026 · Jul–Sep", "Filed to EmaraTax", "Filed", "green"], ["Q", "Q2 2026 · Apr–Jun", "Filed to EmaraTax", "Filed", "green"], ["C", "Corporate tax FY2026", "Return due 30 Sep 2027", "In progress", "blue"]] },
    minis: [["E-INVOICING", "Go-live", "1 Jul 2027", "#047857"], ["ENTITIES", "Mainland + free zone", "2", "#2563EB"], ["REVERSE CHARGE", "Imports this quarter", "11", "#B45309"]],
  },
  "/solutions/uae-corporate-tax-software": {
    app: "Zoho Books UAE", logo: "/images/logos/books.svg", accent: "#1E3A8A", label: "CORPORATE TAX", company: "Gulf Horizon Group",
    newButton: "Export CT report", headline: "Corporate tax figures your accountant can trust.", sub: "Accounting profit, listed adjustments and revenue per entity, per tax period.",
    groups: [["ENTITIES", [["Mainland LLC"], ["Free zone FZE"], ["Group view"]]], ["CORPORATE TAX", [["Adjustments", "6"], ["Reports"], ["Deadlines"]]], ["RECORDS", [["Documents"], ["Audit trail"]]]],
    kpis: [["Accounting profit", "AED 1.84M", "FY2026, group"], ["Adjustments", "AED 126K", "6 items to review"], ["Taxable income est.", "AED 1.97M", "Before reliefs"], ["Revenue, FZE", "AED 2.6M", "Below AED 3M"]],
    chart: { title: "Cumulative profit FY2026 (AED K)", x: M, main: ["Profit", "#1E3A8A", [920, 1080, 1260, 1450, 1630, 1840]], comp: ["Last year", [780, 900, 1030, 1170, 1300, 1450]] },
    list: { title: "Adjustments to review", progress: [["Entertainment (50% rule)", "AED 54K", 43, "#1E3A8A"], ["Related-party fees", "AED 38K", 30, "#2563EB"], ["Fines and penalties", "AED 21K", 17, "#B45309"], ["Donations", "AED 13K", 10, "#7C3AED"]] },
    minis: [["RETURN DUE", "FY2026", "30 Sep 2027", "#1E3A8A"], ["SBR TEST", "Free zone entity", "Eligible?", "#047857"], ["DOCUMENTS", "Missing", "4", "#C2410C"]],
  },
  "/solutions/uae-e-invoicing": {
    app: "Zoho Books · E-invoicing", logo: "/images/logos/books.svg", accent: "#0369A1", label: "E-INVOICING · UAE", company: "Marina Supplies LLC",
    newButton: "Send e-invoice", headline: "Ready for e-invoicing before the deadline.", sub: "Data checked, service provider connected, invoices exchanged on Peppol.",
    groups: [["E-INVOICES", [["Sent", "128"], ["Received", "64"], ["Rejected", "2"]]], ["READINESS", [["Customers"], ["Suppliers"], ["Items"]]], ["SETUP", [["Service provider"], ["Go-live plan"]]]],
    kpis: [["Customers ready", "96%", "8 missing TRN"], ["Suppliers ready", "91%", "14 to complete"], ["Test e-invoices", "128", "126 accepted"], ["Go-live", "1 Jul 2027", "Provider by 31 Mar"]],
    chart: { title: "Data readiness per week (%)", x: W, main: ["Customers ready", "#0369A1", [62, 71, 79, 86, 92, 96]], comp: ["Suppliers ready", [55, 63, 70, 78, 86, 91]] },
    list: { title: "Go-live checklist", progress: [["Phase and scope confirmed", "Done", 100, "#047857"], ["Customer & supplier data", "94%", 94, "#0369A1"], ["Service provider connected", "Done", 100, "#047857"], ["Testing & training", "60%", 60, "#2563EB"]] },
    minis: [["REJECTED", "Test invoices", "2", "#C2410C"], ["RECEIVED", "Matched to bills", "61 of 64", "#0369A1"], ["NETWORK", "Peppol", "Connected", "#047857"]],
  },
  "/solutions/payroll-software-uae": {
    app: "Zoho Payroll UAE", logo: "/images/logos/payroll.svg", accent: "#6D28D9", label: "PAYROLL · UAE", company: "Desert Bloom Hospitality",
    newButton: "Run Payroll", headline: "WPS, gratuity and pensions, right every month.", sub: "Salary files for WPS, gratuity accrued each pay run, journals to Zoho Books.",
    groups: [["PEOPLE", [["Employees", "184"], ["Leave", "12"], ["Attendance"]]], ["PAYROLL", [["Pay runs"], ["WPS files"], ["Gratuity"]]], ["COMPLIANCE", [["GPSSA"], ["Reports"]]]],
    kpis: [["Employees", "184", "3 emirates"], ["Net payroll", "AED 1.21M", "December"], ["Gratuity liability", "AED 2.86M", "Accrued"], ["GPSSA due", "AED 18,400", "9 UAE nationals"]],
    chart: { title: "Gross payroll per month (AED K)", x: M, main: ["Gross", "#6D28D9", [1310, 1325, 1338, 1352, 1360, 1384]], comp: ["Budget", [1320, 1320, 1340, 1340, 1360, 1360]] },
    list: { title: "December pay run", progress: [["Attendance & leave", "Done", 100, "#047857"], ["Approvals", "Done", 100, "#047857"], ["WPS file (SIF)", "Generated", 90, "#6D28D9"], ["Salaries paid", "Waiting", 0, "#94A3B8"]] },
    minis: [["WPS", "Last file", "Accepted", "#047857"], ["LEAVERS", "This month", "3", "#B45309"], ["JOURNALS", "Posted to Books", "Yes", "#2563EB"]],
  },
  "/solutions/zoho-books-saudi-arabia": {
    app: "Zoho Books KSA", logo: "/images/logos/books.svg", accent: "#15803D", label: "ACCOUNTING · KSA", company: "Najd Building Supplies",
    newButton: "+ Tax Invoice", headline: "VAT, ZATCA and Zakat figures from one system.", sub: "15% VAT, Phase 2 e-invoicing with Fatoora, Arabic invoices, SAR accounts.",
    groups: [["SALES", [["Standard invoices", "312"], ["Simplified", "1,480"], ["Credit notes"]]], ["ZATCA", [["Cleared"], ["Reported"], ["Rejected", "1"]]], ["TAX", [["VAT return"], ["Zakat items"]]]],
    kpis: [["VAT due Q4", "SAR 142,600", "Due 31 Jan"], ["Cleared by ZATCA", "99.9%", "Standard invoices"], ["Revenue YTD", "SAR 11.8M", "Quarterly VAT"], ["Zakat due date", "30 Apr 2027", "120 days after FY end"]],
    chart: { title: "Sales per month (SAR K)", x: M, main: ["Sales", "#15803D", [880, 940, 910, 1020, 1080, 1140]], comp: ["Last year", [760, 800, 820, 870, 910, 950]] },
    list: { title: "Latest ZATCA submissions", rows: [["S", "INV-6612 · Standard", "Cleared · 11:02", "Cleared", "green"], ["P", "POS-22918 · Simplified", "Reported · 11:01", "Reported", "green"], ["S", "INV-6611 · Standard", "Buyer address missing", "Rejected", "red"], ["C", "CN-0221 · Credit note", "Cleared · 10:40", "Cleared", "green"]] },
    minis: [["DATA", "Hosted in", "Saudi DC", "#15803D"], ["ARABIC", "Bilingual invoices", "Yes", "#2563EB"], ["WAVE 25", "Integration by", "1 Feb 2027", "#B45309"]],
  },
  "/solutions/payroll-software-saudi-arabia": {
    app: "Zoho Payroll KSA", logo: "/images/logos/payroll.svg", accent: "#0F766E", label: "PAYROLL · KSA", company: "Qassim Food Company",
    newButton: "Run Payroll", headline: "GOSI, Mudad and end of service, calculated right.", sub: "Old and new GOSI systems, WPS wage files for Mudad, iqama reminders.",
    groups: [["PEOPLE", [["Employees", "236"], ["Saudi", "74"], ["Expat", "162"]]], ["PAYROLL", [["Pay runs"], ["Mudad files"], ["End of service"]]], ["DOCUMENTS", [["Iqamas due", "9"], ["Contracts"]]]],
    kpis: [["Employees", "236", "74 Saudi · 162 expat"], ["Net payroll", "SAR 1.46M", "December"], ["GOSI due", "SAR 96,800", "Employee + employer"], ["EOSB liability", "SAR 3.9M", "Accrued"]],
    chart: { title: "GOSI contributions per month (SAR K)", x: M, main: ["Total GOSI", "#0F766E", [88, 89, 91, 95, 96, 97]], comp: ["Employer share", [56, 57, 58, 61, 61, 62]] },
    list: { title: "GOSI by system", donut: [["Saudi · old system", "SAR 58,200", 60, "#0F766E"], ["Saudi · new system", "SAR 22,400", 23, "#2563EB"], ["Expat · hazards 2%", "SAR 16,200", 17, "#F59E0B"]] },
    minis: [["SAUDIZATION", "Ratio", "31%", "#0F766E"], ["MUDAD", "Wage file", "Uploaded", "#047857"], ["IQAMAS", "Expiring 60 days", "9", "#C2410C"]],
  },
};

// Country pages: the ERP screen of the country where there is one, otherwise a
// sample in the local currency from data/countryPages.js.
["saudi-arabia", "uae", "qatar", "kuwait", "bahrain", "iraq"].forEach((c) => { SPECS[`/markets/${c}`] = SPECS[`/solutions/erp-software-${c}`]; });
Object.entries(require("./countryPages")).forEach(([slug, c]) => {
  if (!c.dash) return;
  const [company, cur, sub, buyers, k, vat] = c.dash;
  const n = (v) => Math.round(v * k).toLocaleString("en-US");
  SPECS[`/markets/${slug}`] = {
    ...SPECS["/lebanon"], company, sub, accent: "#0F766E",
    groups: [["SALES", [["Leads", "38"], ["Quotes", "14"], ["Orders", "27"]]], ["FINANCE", [["Invoices", "112"], ["Payments", "64"], ["Reports"]]], ["OPERATIONS", [["Stock"], ["Employees", "46"]]]],
    kpis: [["Sales this month", `${cur} ${n(684)}K`, "3 branches"], ["Collected", `${cur} ${n(553)}K`, "This month"], vat ? [slug === "jordan" ? "Tax to declare" : "VAT to declare", `${cur} ${n(684 * parseInt(vat) / 100)}K`, vat] : ["Stock value", `${cur} ${n(910)}K`, "3 warehouses"], ["Overdue", `${cur} ${n(48)}K`, "9 invoices"]],
    chart: { title: `Monthly sales (${cur} K)`, x: M, main: ["This year", "#0F766E", [476, 505, 553, 587, 635, 684].map((v) => Math.round(v * k))], comp: ["Last year", [416, 438, 449, 498, 520, 565].map((v) => Math.round(v * k))] },
    list: { title: "Payments received today", count: "4", rows: buyers.map((b, i) => [b[0], b, `INV-10${48 - i * 3} · ${i === 2 ? "part payment" : "paid"}`, `${cur} ${n([4100, 2800, 1500, 5200][i])}`, ["green", "blue", "amber", "green"][i]]) },
  };
});

module.exports = Object.fromEntries(Object.entries(SPECS).map(([path, s]) => [path, build(s)]));
