// Homepage hero, December 2026 redesign: white background, one clear
// statement, two buttons, and a full "business system" dashboard underneath,
// so a visitor understands in the first seconds that CSP4TECH builds systems.
// Layout inspired by Zoho One's homepage; all artwork is our own HTML/CSS
// with official Zoho app logos. Every figure in the dashboard is SAMPLE DATA
// and is labelled as such under it. Company names in it are invented.
const L = (n) => `/images/logos/${n}`;



// ---- Interactive demo dashboard: five views switched by the tabs (and by the
// sidebar apps). The switching lives in assets/main.js ([data-hd]); without
// JavaScript the Overview stays visible. ALL FIGURES ARE SAMPLE DATA.
const ic = (f, s = 16) => `<img src="${L(f)}" alt="" width="${s}" height="${s}" loading="lazy">`;
const spark = (arr, tone) => {
  if (!arr) return "";
  const max = Math.max(...arr), min = Math.min(...arr), r = max - min || 1;
  const pts = arr.map((v, i) => `${(i * 100) / (arr.length - 1)},${28 - ((v - min) / r) * 24}`).join(" ");
  return `<svg class="hd-spark ${tone || ""}" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}"/></svg>`;
};
const SP = { up: [4, 6, 5, 7, 8, 7, 9, 11], flat: [6, 5, 7, 6, 6, 7, 6, 7], down: [9, 8, 8, 7, 6, 6, 5, 4], warn: [3, 4, 4, 6, 5, 7, 8, 8] };
const kpi = (icon, value, label, foot, tone, sp) => `
        <div class="hd-kpi">
          <div class="hd-kpi-top">${ic(icon, 18)}<span>${label}</span></div>
          <strong data-count>${value}</strong>
          <span class="hd-foot ${tone || ""}">${foot}</span>
          ${spark(SP[sp || (tone === "up" ? "up" : tone === "warn" ? "warn" : "flat")], tone)}
        </div>`;
const card = (icon, title, inner, cls = "", pill = "", more = "View all") => `
          <div class="hd-card ${cls}">
            <div class="hd-h">${ic(icon)}${title}${pill ? `<span class="hd-pill">${pill}</span>` : ""}<span class="hd-more">${more ? `<a tabindex="-1">${more}</a>` : ""}<i aria-hidden="true">⋯</i></span></div>
            ${inner}
          </div>`;
const bars = (rows) => rows.map(([name, n, w, c]) => `<div class="hd-stage" title="${String(name).replace(/<[^>]+>/g, "").replace(/[A-Z]{2}(?=[A-Z][a-z])/, "")}: ${n}"><span>${name}</span><div class="hd-bar"><i style="--w:${w}%;background:${c}"></i></div><b>${n}</b></div>`).join("");
const cols = (rows, axis = ["100", "50", "0"], fmt = (h) => h) => `<div class="hd-colwrap"><div class="hd-axis">${axis.map((a) => `<span>${a}</span>`).join("")}</div><div class="hd-chart">${rows.map(([m, h, now]) => `<div class="hd-col"><i style="--h:${h}%" class="${now ? "now" : ""}" data-tip="${fmt(h, m)}"></i><span>${m}</span></div>`).join("")}</div></div>`;
const table = (head, rows) => `<table class="hd-table">${head ? `<tr class="hd-th">${head.map((h) => `<td>${h}</td>`).join("")}</tr>` : ""}${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
const tag = (t, c) => `<em class="${c}">${t}</em>`;
const AV = { "Rana H.": "#0F5E57", "Karim S.": "#B86B35", "Maya A.": "#3F8A82", "Omar F.": "#5B6B8C", "Ali K.": "#2F7D5B", "Joe M.": "#94531F", "Nour T.": "#6B5B8C", "Fadi R.": "#3F6B8A", "Lina M.": "#8A3F5B", "Ahmed K.": "#0F5E57", "Sara B.": "#B86B35" };
const av = (n) => `<span class="hd-av" style="background:${AV[n] || "#64748B"}" title="${n}">${n.split(" ").map((x) => x[0]).join("").replace(".", "")}</span>`;
const who = (n) => `<span class="hd-who">${av(n)}${n}</span>`;
const bar = (title, chips) => `<div class="hd-bar-top"><b>${title}</b>${chips.map((c) => `<span class="hd-chip">${c} <i aria-hidden="true">▾</i></span>`).join("")}<span class="hd-upd"><i></i>Updated just now</span></div>`;
const donut = (parts) => {
  let acc = 0;
  const stops = parts.map(([, v, c]) => { const a = acc; acc += v; return `${c} ${a}% ${acc}%`; }).join(",");
  return `<div class="hd-donut-wrap"><div class="hd-donut" style="background:conic-gradient(${stops})"><span></span></div><ul class="hd-legend">${parts.map(([n, v, c]) => `<li><i style="background:${c}"></i>${n}<b>${v}%</b></li>`).join("")}</ul></div>`;
};
const line = (a, b) => {
  const M = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const pts = (arr) => arr.map((v, i) => `${(i * 100) / (arr.length - 1)},${100 - v}`).join(" ");
  const dots = (arr, cls, label) => arr.map((v, i) => `<i class="hd-pt ${cls}" style="left:${(i * 100) / (arr.length - 1)}%;top:${100 - v}%" data-tip="${M[i]} · ${label}: $${Math.round(v * 2.6)}K"></i>`).join("");
  return `<div class="hd-line"><div class="hd-axis hd-axis-l"><span>$260K</span><span>$130K</span><span>$0</span></div><div class="hd-plot"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts(a)} 100,100 0,100" class="area"/><polyline points="${pts(a)}" class="in"/><polyline points="${pts(b)}" class="out"/></svg>${dots(a, "in", "In")}${dots(b, "out", "Out")}</div><div class="hd-line-x"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div><div class="hd-legend-row"><span><i class="in"></i>Money in</span><span><i class="out"></i>Money out</span></div></div>`;
};
const tiles = (rows) => `<div class="hd-tiles">${rows.map(([n, l, c]) => `<div style="--t:${c}"><b>${n}</b><span>${l}</span></div>`).join("")}</div>`;
const T = { teal: "#0F5E57", teal2: "#3F8A82", sand: "#C9A27E", copper: "#B86B35", green: "#2F7D5B", slate: "#94A3B8" };

const VIEWS = {
  overview: () => `${bar("Overview", ["This month", "All entities"])}
        <div class="hd-kpis">
          <div class="hd-kpi hd-date"><span>Today</span><strong>22</strong><span class="hd-foot">December</span></div>
          ${kpi("crm.svg", "$184,300", "Sales this month", "▲ 12% vs last month", "up")}
          ${kpi("books.svg", "27", "Invoices due", "$41,900 · 4 overdue", "warn")}
          ${kpi("inventory.svg", "6", "Low-stock items", "2 purchase orders sent")}
          ${kpi("desk.svg", "14", "Open tickets", "3 from WhatsApp")}
          ${kpi("people.svg", "46/50", "Staff in today", "2 on leave")}
        </div>
        <div class="hd-grid">
          ${card("crm.svg", "Sales pipeline", bars([["New leads", 42, 100, T.teal], ["Qualified", 28, 67, T.teal2], ["Proposal sent", 16, 38, T.sand], ["Negotiation", 9, 22, T.copper], ["Won", 7, 17, T.green]]))}
          ${card("books.svg", "Revenue, last 6 months", cols([["Jul", 52], ["Aug", 61], ["Sep", 58], ["Oct", 70], ["Nov", 76], ["Dec", 88, 1]], ["$200K", "$100K", "$0"], (h, m) => `${m}: $${Math.round(h * 2.09)}K`), "", "USD · LBP")}
          ${card("projects.svg", "Today", `
            <div class="hd-ev"><b>10:00</b><span>Demo · Cedar Trading SAL<small>Zoho One walkthrough</small></span></div>
            <div class="hd-ev"><b>12:30</b><span>Go-live check · Byblos Foods<small>Books + Inventory</small></span></div>
            <div class="hd-ev"><b>15:00</b><span>Payroll review · HR<small>NSSF · end of month</small></span></div>`, "hd-agenda")}
          ${card("books.svg", "Recent invoices", table(null, [["INV-2041", "Cedar Trading SAL", "$4,200", tag("Paid", "ok")], ["INV-2042", "Byblos Foods", "LBP 165,000,000", tag("Due", "due")], ["INV-2043", "Olaya Office Supply", "SAR 9,600", tag("Overdue", "late")], ["INV-2044", "Marina Clinics", "AED 7,350", tag("Paid", "ok")]]), "hd-wide hd-inv")}
          ${card("desk.svg", "Support", `
            <div class="hd-tk"><span class="ch wa">WhatsApp</span>Delivery date for order #5521<small>2 min ago</small></div>
            <div class="hd-tk"><span class="ch em">Email</span>VAT invoice copy request<small>18 min ago</small></div>
            <div class="hd-tk"><span class="ch ph">Phone</span>Login help for new user<small>1 h ago</small></div>`, "hd-support")}
        </div>`,
  sales: () => `${bar("Sales", ["This month", "All reps", "All pipelines"])}
        <div class="hd-kpis hd-kpis5">
          ${kpi("crm.svg", "$612,400", "Open pipeline", "102 open deals")}
          ${kpi("crm.svg", "$98,400", "Won this month", "7 deals · ▲ 18%", "up")}
          ${kpi("analytics.svg", "31%", "Win rate", "Last 90 days")}
          ${kpi("crm.svg", "$14,060", "Average deal", "▲ $1,200 vs Q3", "up")}
          ${kpi("salesiq.svg", "42", "New leads", "18 from WhatsApp")}
        </div>
        <div class="hd-grid">
          ${card("crm.svg", "Pipeline value by stage", bars([["Qualified", "$238K", 100, T.teal], ["Proposal sent", "$174K", 73, T.teal2], ["Negotiation", "$121K", 51, T.sand], ["Contract sent", "$79K", 33, T.copper]]))}
          ${card("analytics.svg", "Sales by rep vs target", bars([[who("Rana H."), "112%", 100, T.green], [who("Karim S."), "94%", 84, T.teal], [who("Maya A."), "81%", 72, T.teal2], [who("Omar F."), "67%", 60, T.sand]]))}
          ${card("salesiq.svg", "Lead sources", donut([["WhatsApp", 38, T.teal], ["Website", 27, T.teal2], ["Referral", 20, T.sand], ["Events", 15, T.copper]]))}
          ${card("crm.svg", "Top open deals", table(["Deal", "Company", "Owner", "Stage", "Value"], [["Zoho One rollout", "Cedar Trading SAL", av("Rana H."), tag("Negotiation", "due"), "$48,000"], ["CRM + WhatsApp", "Marina Clinics", av("Karim S."), tag("Proposal", "info"), "$22,500"], ["Books + Inventory", "Byblos Foods", av("Maya A."), tag("Contract", "ok"), "$18,900"], ["HR & payroll", "Olaya Office Supply", av("Omar F."), tag("Qualified", "info"), "$15,200"]]), "hd-wide")}
          ${card("crm.svg", "Next follow-ups", `
            <div class="hd-ev"><b>Today</b><span>Call · Cedar Trading SAL<small>Discuss payment terms</small></span></div>
            <div class="hd-ev"><b>Tue</b><span>Demo · Marina Clinics<small>WhatsApp in CRM</small></span></div>
            <div class="hd-ev"><b>Thu</b><span>Send contract · Byblos Foods<small>Zoho Sign</small></span></div>`)}
        </div>`,
  finance: () => `${bar("Finance", ["This month", "Base currency: USD"])}
        <div class="hd-kpis hd-kpis5">
          ${kpi("books.svg", "$184,300", "Revenue this month", "▲ 12% vs last month", "up")}
          ${kpi("books.svg", "$142,400", "Collected", "77% of invoiced")}
          ${kpi("books.svg", "$96,700", "Receivables", "$21,300 over 60 days", "warn")}
          ${kpi("books.svg", "$48,200", "Payables", "11 bills due this week")}
          ${kpi("books.svg", "$18,240", "VAT due this quarter", "Filing in 23 days")}
        </div>
        <div class="hd-grid">
          ${card("books.svg", "Cash flow, last 6 months", line([38, 46, 41, 58, 63, 74], [30, 33, 37, 35, 42, 45]), "hd-wide", "USD")}
          ${card("books.svg", "Receivables ageing", bars([["Current", "$48.2K", 100, T.green], ["1–30 days", "$19.6K", 41, T.teal2], ["31–60 days", "$7.6K", 16, T.sand], ["61–90 days", "$12.1K", 25, T.copper], ["Over 90", "$9.2K", 19, "#9B4A3A"]]))}
          ${card("books.svg", "Bank and cash", table(["Account", "Currency", "Balance"], [["Main bank account", "USD", "$213,540"], ["Local bank account", "LBP", "LBP 1.9B"], ["Riyadh account", "SAR", "SAR 86,200"], ["Cash box", "USD", "$4,310"]]), "hd-wide")}
          ${card("books.svg", "Expenses by category", donut([["Salaries", 54, T.teal], ["Rent & utilities", 18, T.teal2], ["Software", 11, T.sand], ["Other", 17, T.slate]]))}
        </div>`,
  operations: () => `${bar("Operations", ["Today", "All warehouses"])}
        <div class="hd-kpis hd-kpis5">
          ${kpi("inventory.svg", "$428,900", "Stock value", "3 warehouses")}
          ${kpi("inventory.svg", "6", "Low-stock items", "2 purchase orders sent", "warn")}
          ${kpi("inventory.svg", "4", "Open purchase orders", "$36,200")}
          ${kpi("inventory.svg", "23", "Orders to ship", "15 due today")}
          ${kpi("analytics.svg", "96%", "On-time delivery", "▲ 3% vs last month", "up")}
        </div>
        <div class="hd-grid">
          ${card("inventory.svg", "Order fulfilment", tiles([["53", "To be packed", "#E6F1EF"], ["23", "To be shipped", "#F6EFE7"], ["15", "To be delivered", "#EAF2EC"], ["9", "To be invoiced", "#EEF0F3"]]), "hd-wide")}
          ${card("inventory.svg", "Stock by warehouse", bars([["Beirut", "$241K", 100, T.teal], ["Dbayeh showroom", "$97K", 40, T.teal2], ["Riyadh", "$91K", 38, T.sand]]))}
          ${card("inventory.svg", "Low stock", table(["Item", "In stock", "Reorder at", ""], [["Wireless router AX3000", "8", "20", tag("Order sent", "info")], ["Thermal paper rolls", "35", "100", tag("Low", "due")], ["LED panel 60x60", "12", "40", tag("Order sent", "info")], ["Office chair, mesh", "3", "10", tag("Critical", "late")]]), "hd-wide")}
          ${card("creator.svg", "Field service today", `
            <div class="hd-ev"><b>09:00</b><span>Installation · Dbayeh<small>${who("Ali K.")}</small></span></div>
            <div class="hd-ev"><b>11:30</b><span>Maintenance · Hamra<small>${who("Joe M.")}</small></span></div>
            <div class="hd-ev"><b>14:00</b><span>Site survey · Jounieh<small>${who("Ali K.")}</small></span></div>`)}
        </div>`,
  team: () => `${bar("Team", ["This week", "All departments"])}
        <div class="hd-kpis hd-kpis5">
          ${kpi("people.svg", "50", "Employees", "3 entities")}
          ${kpi("people.svg", "46", "In today", "92% attendance", "up")}
          ${kpi("people.svg", "2", "On leave", "1 sick, 1 annual")}
          ${kpi("people.svg", "5", "HR requests", "2 awaiting approval")}
          ${kpi("projects.svg", "38", "Open tasks", "6 due today")}
        </div>
        <div class="hd-grid">
          ${card("people.svg", "Attendance this week", cols([["Mon", 94], ["Tue", 96], ["Wed", 90], ["Thu", 92, 1], ["Fri", 0]], ["100%", "50%", "0%"], (h, m) => (h ? `${m}: ${h}% present` : `${m}: upcoming`)))}
          ${card("projects.svg", "Tasks by person", bars([[who("Rana H."), "9/12", 75, T.teal], [who("Karim S."), "7/8", 88, T.green], [who("Maya A."), "5/10", 50, T.sand], [who("Omar F."), "3/8", 38, T.copper]]))}
          ${card("people.svg", "Who's off", `
            <div class="hd-ev"><b>Today</b><span>${who("Nour T.")}<small>Annual leave · back Mon</small></span></div>
            <div class="hd-ev"><b>Today</b><span>${who("Fadi R.")}<small>Sick leave</small></span></div>
            <div class="hd-ev"><b>Fri</b><span>${who("Lina M.")}<small>Half day</small></span></div>`)}
          ${card("people.svg", "Upcoming renewals", table(["Employee", "Document", "Expires", ""], [[who("Ahmed K."), "Iqama", "14 Jan", tag("Soon", "due")], [who("Sara B."), "Work permit", "2 Feb", tag("Planned", "info")], [who("Joe M."), "Contract", "28 Feb", tag("Planned", "info")]]), "hd-wide")}
          ${card("people.svg", "Payroll", `
            <div class="hd-ev"><b>Status</b><span>December payroll<small>Ready for approval · 50 employees</small></span></div>
            <div class="hd-ev"><b>NSSF</b><span>Contributions calculated<small>Lebanon entity</small></span></div>`)}
        </div>`,
  // App views opened from the sidebar only (no top tab). SAMPLE DATA.
  support: () => `${bar("Desk · Support", ["Today", "All channels"])}
        <div class="hd-kpis hd-kpis5">
          ${kpi("desk.svg", "14", "Open tickets", "3 from WhatsApp")}
          ${kpi("desk.svg", "1h 12m", "First response", "Target 2h", "up")}
          ${kpi("desk.svg", "94%", "SLA met", "▲ 3% this month", "up")}
          ${kpi("desk.svg", "4.7/5", "Satisfaction", "212 ratings", "up")}
          ${kpi("desk.svg", "2", "Overdue", "Escalated to manager", "warn")}
        </div>
        <div class="hd-grid">
          ${card("desk.svg", "Tickets per day", cols([["Mon", 72], ["Tue", 84], ["Wed", 78], ["Thu", 90], ["Fri", 64, 1]], ["40", "20", "0"], (h, m) => `${m}: ${Math.round(h * 0.42)} tickets`))}
          ${card("desk.svg", "Tickets by channel", donut([["WhatsApp", 41, T.teal], ["Email", 29, T.teal2], ["Phone", 18, T.sand], ["Web form", 12, T.copper]]))}
          ${card("desk.svg", "Agent workload", bars([[who("Maya A."), "6 open", 100, T.teal], [who("Omar F."), "4 open", 67, T.teal2], [who("Lina M."), "3 open", 50, T.sand], [who("Sara B."), "1 open", 17, T.green]]))}
          ${card("desk.svg", "Open tickets", table(["Ticket", "Subject", "Channel", "Agent", "Status"], [["#5521", "Delivery date for order", tag("WhatsApp", "ok"), av("Maya A."), tag("Due in 1h", "due")], ["#5524", "Wrong item received", tag("Email", "info"), av("Omar F."), tag("Overdue", "late")], ["#5530", "VAT invoice copy", tag("Email", "info"), av("Lina M."), tag("Waiting", "info")], ["#5533", "Login help for new user", tag("Phone", "due"), av("Sara B."), tag("Solved", "ok")]]), "hd-wide")}
          ${card("desk.svg", "Help centre", `
            <div class="hd-ev"><b>340</b><span>Article views this week<small>Arabic and English</small></span></div>
            <div class="hd-ev"><b>28</b><span>Tickets avoided<small>Answered by articles and Zia</small></span></div>`)}
        </div>`,
  projects: () => `${bar("Projects", ["This month", "All clients"])}
        <div class="hd-kpis hd-kpis5">
          ${kpi("projects.svg", "8", "Active projects", "2 due this month")}
          ${kpi("projects.svg", "126", "Tasks done", "▲ 14% vs last month", "up")}
          ${kpi("projects.svg", "9", "Overdue tasks", "Across 3 projects", "warn")}
          ${kpi("projects.svg", "1,480", "Hours logged", "92% billable")}
          ${kpi("projects.svg", "3", "Milestones this week", "1 waiting for client")}
        </div>
        <div class="hd-grid">
          ${card("projects.svg", "Project progress", bars([["Cedar · Zoho One", "82%", 82, T.green], ["Byblos · Books", "64%", 64, T.teal], ["Marina · CRM", "45%", 45, T.teal2], ["HR · Payroll app", "21%", 21, T.sand]]))}
          ${card("projects.svg", "Tasks by status", tiles([["38", "Open", "#E6F1EF"], ["14", "In review", "#F6EFE7"], ["9", "Overdue", "#F7E9E6"], ["126", "Done this month", "#EAF2EC"]]))}
          ${card("projects.svg", "Hours logged per week", cols([["W1", 78], ["W2", 86], ["W3", 81], ["W4", 92, 1]], ["400h", "200h", "0"], (h, m) => `${m}: ${Math.round(h * 4)} hours`))}
          ${card("projects.svg", "Tasks due soon", table(["Task", "Project", "Owner", "Due"], [["Data migration sign-off", "Cedar", av("Rana H."), tag("Today", "late")], ["Train finance team", "Byblos", av("Karim S."), tag("Tue", "due")], ["WhatsApp templates", "Marina", av("Maya A."), tag("Thu", "info")], ["Payslip layout", "HR team", av("Omar F."), tag("Fri", "info")]]), "hd-wide")}
          ${card("projects.svg", "Milestones", `
            <div class="hd-ev"><b>Mon</b><span>Go-live · Cedar Trading SAL<small>Zoho One</small></span></div>
            <div class="hd-ev"><b>Wed</b><span>UAT sign-off · Byblos Foods<small>Waiting for client</small></span></div>
            <div class="hd-ev"><b>Fri</b><span>Design approval · Marina Clinics<small>CRM layouts</small></span></div>`)}
        </div>`,
  analytics: () => `${bar("Analytics · Management", ["This year", "All entities"])}
        <div class="hd-kpis hd-kpis5">
          ${kpi("analytics.svg", "$1.94M", "Revenue this year", "▲ 18% vs last year", "up")}
          ${kpi("analytics.svg", "28.4%", "Gross margin", "▲ 1.2 pts", "up")}
          ${kpi("analytics.svg", "31 days", "Average collection", "Target 30 days")}
          ${kpi("analytics.svg", "312", "Active customers", "▲ 24 this quarter", "up")}
          ${kpi("analytics.svg", "3", "Alerts", "Margin below 20%", "warn")}
        </div>
        <div class="hd-grid">
          ${card("analytics.svg", "Revenue by month", cols([["Jul", 58], ["Aug", 64], ["Sep", 60], ["Oct", 72], ["Nov", 78], ["Dec", 88, 1]], ["$400K", "$200K", "$0"], (h, m) => `${m}: $${Math.round(h * 4)}K`), "hd-wide", "USD")}
          ${card("analytics.svg", "Revenue by country", donut([["Lebanon", 52, T.teal], ["Saudi Arabia", 27, T.teal2], ["UAE", 14, T.sand], ["Other", 7, T.copper]]))}
          ${card("analytics.svg", "Margin by product line", bars([["Support plans", "41%", 100, T.green], ["Software licences", "34%", 83, T.teal], ["Implementation", "29%", 71, T.teal2], ["Hardware", "14%", 34, T.sand]]))}
          ${card("analytics.svg", "Top customers this year", table(["Customer", "Country", "Revenue", "Trend"], [["Cedar Trading SAL", "Lebanon", "$212,400", tag("▲ 22%", "ok")], ["Olaya Office Supply", "Saudi Arabia", "$148,900", tag("▲ 9%", "ok")], ["Marina Clinics", "UAE", "$96,300", tag("▼ 4%", "due")], ["Byblos Foods", "Lebanon", "$88,700", tag("▲ 15%", "ok")]]), "hd-wide")}
        </div>`,
  apps: () => `${bar("Creator · Custom apps", ["This month", "All apps"])}
        <div class="hd-kpis hd-kpis5">
          ${kpi("creator.svg", "4", "Custom apps", "Built for your workflows")}
          ${kpi("creator.svg", "2,184", "Records this month", "▲ 16% vs last month", "up")}
          ${kpi("creator.svg", "9,620", "Automations run", "Saved about 120 hours", "up")}
          ${kpi("creator.svg", "5", "Approvals waiting", "2 over 24 hours", "warn")}
          ${kpi("creator.svg", "18", "Mobile users", "Field and warehouse")}
        </div>
        <div class="hd-grid">
          ${card("creator.svg", "Your apps", table(["App", "Users", "Records", "Status"], [["Field Service", "12", "846", tag("Live", "ok")], ["Purchase Requests", "24", "512", tag("Live", "ok")], ["Visitor Desk", "4", "640", tag("Live", "ok")], ["Lebanese Payroll", "3", "186", tag("Testing", "info")]]), "hd-wide")}
          ${card("creator.svg", "Automations this week", cols([["Mon", 70], ["Tue", 82], ["Wed", 76], ["Thu", 91], ["Fri", 64, 1]], ["3K", "1.5K", "0"], (h, m) => `${m}: ${Math.round(h * 26)} runs`))}
          ${card("creator.svg", "Approvals waiting", `
            <div class="hd-ev"><b>PR-118</b><span>Laptops for sales team<small>${who("Karim S.")} · $6,400</small></span></div>
            <div class="hd-ev"><b>PR-121</b><span>Warehouse shelving<small>${who("Ali K.")} · $2,150</small></span></div>
            <div class="hd-ev"><b>LV-44</b><span>Annual leave, 5 days<small>${who("Nour T.")}</small></span></div>`)}
          ${card("creator.svg", "Field service today", `
            <div class="hd-ev"><b>09:00</b><span>Installation · Dbayeh<small>${who("Ali K.")}</small></span></div>
            <div class="hd-ev"><b>11:30</b><span>Maintenance · Hamra<small>${who("Joe M.")}</small></span></div>
            <div class="hd-ev"><b>14:00</b><span>Site survey · Jounieh<small>${who("Ali K.")}</small></span></div>`)}
        </div>`,
};
const APP_VIEWS = [["support", "Desk"], ["projects", "Projects"], ["analytics", "Analytics"], ["apps", "Creator"]];

const TABS = [["overview", "Overview"], ["sales", "Sales"], ["finance", "Finance"], ["operations", "Operations"], ["team", "Team"]];
const SIDEBAR = [
  ["crm.svg", "CRM", "sales"], ["books.svg", "Books", "finance"], ["inventory.svg", "Inventory", "operations"], ["people.svg", "People", "team"],
  ["desk.svg", "Desk", "support"], ["projects.svg", "Projects", "projects"], ["analytics.svg", "Analytics", "analytics"], ["creator.svg", "Creator", "apps"],
];

function dashboard() {
  return `
  <div class="hd" data-hd aria-label="Interactive example of a CSP4TECH business system dashboard, with sample data">
    <div class="hd-top">
      <span class="hd-dots"><i></i><i></i><i></i></span>
      <span class="hd-title">Business Hub</span>
      <div class="hd-tabs" role="tablist" aria-label="Dashboard views">
        ${TABS.map(([k, n], i) => `<button type="button" role="tab" data-hd-tab="${k}" aria-selected="${i === 0}" aria-controls="hd-${k}" id="hdt-${k}">${n}</button>`).join("")}
      </div>
      <span class="hd-search" aria-hidden="true">Search records…<kbd>/</kbd></span>
      <span class="hd-bell" aria-hidden="true"><i></i></span>
      <span class="hd-user" aria-hidden="true">CS</span>
    </div>
    <div class="hd-body">
      <nav class="hd-side" aria-label="Apps">
        ${SIDEBAR.map(([f, n, go], i) => `<button type="button" data-hd-go="${go}" class="${i === 0 ? "" : ""}"><img src="${L(f)}" alt="" width="22" height="22" loading="lazy"><small>${n}</small></button>`).join("")}
      </nav>
      <div class="hd-main">
        ${TABS.map(([k], i) => `<div class="hd-panel" role="tabpanel" id="hd-${k}" aria-labelledby="hdt-${k}" data-hd-panel="${k}"${i ? " hidden" : ""}>${VIEWS[k]()}</div>`).join("")}
        ${APP_VIEWS.map(([k, n]) => `<div class="hd-panel" role="region" aria-label="${n} view" data-hd-panel="${k}" hidden>${VIEWS[k]()}</div>`).join("")}
      </div>
    </div>
  </div>`;
}

// The connected-systems diagram on the right: the CSP4TECH mark at the
// centre (one system), the apps around it, and coloured "data" dots flowing
// along each line into the centre. Colours come from the CSP4TECH logo rays.
// All motion is CSS and stops for visitors who ask for reduced motion.
const NODES = [
  ["crm.svg", "CRM", 50, 8, "#2F6390"], ["books.svg", "Accounting", 86, 26, "#00A896"], ["inventory.svg", "Inventory", 92, 64, "#F26522"],
  ["desk.svg", "Support", 64, 92, "#00A896"], ["people.svg", "HR", 30, 92, "#6A3580"], ["projects.svg", "Projects", 8, 64, "#C8203A"],
  ["analytics.svg", "Analytics", 14, 26, "#F26522"],
];

// Countries with their own page, Gulf first, then the Levant and Africa.
const FLAGS = require("../data/flags");
const WHERE = [
  ["sa", "saudi-arabia", "Saudi Arabia"], ["ae", "uae", "United Arab Emirates"], ["qa", "qatar", "Qatar"], ["kw", "kuwait", "Kuwait"],
  ["bh", "bahrain", "Bahrain"], ["om", "oman", "Oman"], ["iq", "iraq", "Iraq"], ["jo", "jordan", "Jordan"], ["lb", "lebanon", "Lebanon"],
  ["eg", "egypt", "Egypt"], ["ma", "morocco", "Morocco"], ["tn", "tunisia", "Tunisia"], ["dz", "algeria", "Algeria"], ["ly", "libya", "Libya"],
];

module.exports = function homeHero(config) {
  const trust = [
    `<b>${config.stats.projectsDelivered}</b> projects delivered`,
    `Implementing since <b>${config.stats.founded}</b>`,
    `<b>ISO 9001</b> &amp; <b>ISO 27001</b> certified`,
  ];
  return `
  <section class="hx">
    <div class="container hx-top">
      <div class="hx-text">
        <p class="hx-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z"/></svg>Zoho Authorized Partner</p>
        <h1><span class="hx-kick">Zoho Partner for the MENA Region &amp; Africa</span> The ERP and operating system <span class="hx-h1-accent">for your whole business</span></h1>
        <p class="hx-lead">One connected system for sales, accounting, stock, HR and customer service, set up for companies across the Middle East and Africa, in Arabic or English.</p>
        <div class="hx-actions">
          <a href="/get-started" class="btn hx-btn-main">Start free trial</a>
          <a href="/contact-us" class="hx-second" data-open-contact data-contact-mode="demo">Request a demo</a>
        </div>
        <ul class="hx-facts">${trust.map((t) => `<li>${t}</li>`).join("")}</ul>
        <div class="hx-where">
          <p>Countries we serve</p>
          <ul>${WHERE.map(([k, slug, n]) => `<li><a href="/markets/${slug}" title="${n}" aria-label="${n}">${FLAGS[k]}</a></li>`).join("")}</ul>
          <a class="hx-all" href="/markets/">See all countries</a>
        </div>
      </div>
      <div class="hx-art" aria-hidden="true">
        <span class="hx-orbit hx-orbit-1"></span>
        <span class="hx-orbit hx-orbit-2"></span>
        <svg class="hx-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
          ${NODES.map(([, , x, y]) => `<line class="hx-l" x1="${x}" y1="${y}" x2="50" y2="50"/>`).join("")}
          ${NODES.map(([, , x, y, c], i) => `<line class="hx-flow" x1="${x}" y1="${y}" x2="50" y2="50" style="stroke:${c};animation-delay:-${(i * 0.45).toFixed(2)}s"/>`).join("")}
        </svg>
        <div class="hx-hub">
          <span class="hx-pulse"></span><span class="hx-pulse hx-pulse-2"></span>
          <span class="hx-ring"></span>
          <img src="/images/logo-mark.png" alt="" width="56" height="62">
          <b>Your business<br>operating system</b>
        </div>
        ${NODES.map(([f, n, x, y, c], i) => `<span class="hx-node" style="left:${x}%;top:${y}%;--c:${c};--d:-${(i * 0.8).toFixed(1)}s"><img src="${L(f)}" alt="" width="30" height="30"><small>${n}</small></span>`).join("")}
      </div>
    </div>
    <div class="hx-band">
      <div class="container">
        ${dashboard()}
        <p class="hx-note">Interactive example with sample data: choose a tab to see each department. <button type="button" data-hd-pause hidden>Pause the live numbers</button></p>
      </div>
    </div>
  </section>`;
};
