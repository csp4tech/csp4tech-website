// Extra depth for Zoho product pages, part 2: HR, service and analytics apps.
// Same rules as productsDeep2.js.
const L = {
  hr: { href: "/solutions/human-resource-software", label: "HR software for growing companies" },
  hrErp: { href: "/solutions/hr-software-erp", label: "HR and ERP on Zoho" },
  payLb: { href: "/solutions/payroll-software-lebanon", label: "Payroll software for Lebanon" },
  bio: { href: "/solutions/biometric-attendance-software", label: "Biometric attendance with Zoho People" },
  peopleCmp: { href: "/compare/zoho-people-vs-bamboohr", label: "Zoho People vs BambooHR" },
  people: { href: "/zoho-products/people", label: "Zoho People" },
  deskCmp: { href: "/compare/zoho-desk-vs-zendesk", label: "Zoho Desk vs Zendesk" },
  desk: { href: "/zoho-products/desk", label: "Zoho Desk" },
  crm: { href: "/zoho-products/crm", label: "Zoho CRM: the full guide" },
  wa: { href: "/integrations/whatsapp-zoho-integration", label: "WhatsApp and Zoho integration" },
  tel: { href: "/integrations/telephony-zoho-integration", label: "Telephony and call centre with Zoho" },
  aiCs: { href: "/ai-apps/ai-customer-service-automation", label: "AI customer service automation" },
  aiKb: { href: "/ai-apps/ai-knowledge-base-development", label: "AI knowledge bases" },
  suites: { href: "/zoho-suites", label: "Zoho One vs CRM Plus and the other suites" },
  creator: { href: "/zoho-products/creator", label: "Zoho Creator custom apps" },
  auto: { href: "/services/zoho-automation", label: "Zoho automation services" },
  integ: { href: "/services/zoho-integration", label: "Zoho integration services" },
  api: { href: "/integrations/zoho-api-integration", label: "Custom API integrations" },
  analytics: { href: "/zoho-products/analytics", label: "Zoho Analytics" },
  industries: { href: "/industries/", label: "Zoho CRM dashboards by industry" },
  books: { href: "/zoho-products/books", label: "Zoho Books" },
  contracting: { href: "/solutions/contracting-management-erp", label: "Zoho for contracting companies" },
  mobile: { href: "/ai-apps/mobile-app-development", label: "Mobile app development" },
  started: { href: "/get-started", label: "Start a free Zoho trial" },
  consult: { href: "/services/zoho-consulting", label: "Zoho consulting" },
  train: { href: "/services/zoho-training", label: "Zoho training in Arabic or English" },
};

module.exports = {
  // ---------------- HR & Payroll ----------------
  people: {
    heading: "Zoho People: HR records, leave and attendance without paperwork",
    paragraphs: [
      "When leave requests arrive on WhatsApp and attendance sits in a spreadsheet, HR spends its time chasing paper. Zoho People gives every employee a self-service portal for leave, attendance, documents and requests, with approvals that follow your policies automatically.",
      "We set up your departments, leave types and balances, working weeks and holidays for each country, attendance rules and onboarding checklists, and can connect biometric devices. Payroll in Lebanon is built on top of People with Zoho Creator, because Zoho Payroll does not support Lebanon.",
    ],
    points: ["Employee profiles and documents", "Leave types, balances and approvals", "Attendance, shifts and biometric devices", "Onboarding and offboarding checklists", "Employee self-service on web and mobile"],
    links: [L.hr, L.bio, L.payLb, L.peopleCmp],
    faqs: [
      { q: "Can Zoho People handle Lebanese leave and working weeks?", a: "Yes. Leave types, holidays and working weeks are set per country, so Lebanon, Saudi Arabia and the UAE can each follow their own rules." },
      { q: "Does Zoho People connect to fingerprint devices?", a: "Many biometric devices can be connected so check-ins flow into attendance. We confirm your device model first." },
      { q: "Can Zoho People run payroll?", a: "Zoho People handles HR and attendance. Payroll is done in Zoho Payroll where it is supported, or with a custom payroll built on Zoho for countries like Lebanon." },
    ],
  },
  payroll: {
    heading: "Zoho Payroll: where it works, and what we do where it does not",
    paragraphs: [
      "Zoho Payroll calculates salaries, statutory deductions and payslips, and posts payroll journals to Zoho Books. It is built for a specific list of countries, so the first step is always checking whether your entity is covered.",
      "Where Zoho Payroll supports your country, we set up pay components, deductions, pay schedules and the Books sync. Where it does not, as in Lebanon, we build payroll on Zoho People and Zoho Creator with your own rules for salary, NSSF and allowances.",
    ],
    points: ["Availability checked for your country first", "Pay components, deductions and schedules", "Digital payslips for employees", "Payroll journals posted to Zoho Books", "Custom payroll on Zoho where Zoho Payroll is not available"],
    links: [L.payLb, L.people, L.creator, L.books],
    faqs: [
      { q: "Does Zoho Payroll support Lebanon?", a: "No. Zoho Payroll does not support Lebanon. For Lebanese companies we build payroll on Zoho People and Zoho Creator." },
      { q: "Which countries does Zoho Payroll support?", a: "Zoho publishes a specific list of supported countries, and it changes over time. We check the current list for your entity before recommending it." },
      { q: "Does payroll post to Zoho Books?", a: "Yes. Payroll journals are posted to Zoho Books so salary costs appear in your accounts." },
    ],
  },
  recruit: {
    heading: "Zoho Recruit: hiring pipelines that do not live in someone's inbox",
    paragraphs: [
      "CVs sent to personal inboxes and interview notes on paper make hiring slow and unfair. Zoho Recruit keeps every job, candidate, interview and evaluation in one pipeline, so hiring managers see the same picture as HR.",
      "We set up your job templates and hiring stages, a careers page for your website, interview scheduling and evaluation forms, and the handover to Zoho People so a hired candidate becomes an employee without retyping.",
    ],
    points: ["Job openings and a careers page", "Candidate pipeline by stage", "Interview scheduling and evaluation forms", "CV parsing and search", "Hired candidates moved to Zoho People"],
    links: [L.people, L.hr, L.peopleCmp, L.started],
    faqs: [
      { q: "Can candidates apply from our website?", a: "Yes. Zoho Recruit provides a careers page that can be embedded in your site." },
      { q: "Can hiring managers give feedback in Recruit?", a: "Yes. Interviewers fill in evaluation forms, and everyone sees the same candidate history." },
      { q: "Does it connect to Zoho People?", a: "Yes. When a candidate is hired, their details move to Zoho People for onboarding." },
    ],
  },
  shifts: {
    heading: "Zoho Shifts for teams that do not work nine to five",
    paragraphs: [
      "Restaurants, retail, clinics, security and call centres plan rotas in spreadsheets and fix gaps by phone. Zoho Shifts lets managers build schedules by dragging shifts, and lets staff see their schedule, swap shifts and request time off from their phone.",
      "We set up locations, positions and shift templates, rules for swaps and approvals, and alerts when a shift has no one covering it. Where you use Zoho People, attendance and leave stay consistent with the schedule.",
    ],
    points: ["Drag-and-drop shift scheduling", "Shift swaps and time-off requests", "Coverage gap alerts", "Schedules on staff phones", "Consistent with Zoho People attendance"],
    links: [L.people, L.hr, L.bio, L.started],
    faqs: [
      { q: "Can staff swap shifts themselves?", a: "Yes. Staff can request swaps, and managers approve them if you require approval." },
      { q: "Does Shifts work for several branches?", a: "Yes. Schedules are organised by location and position." },
      { q: "Do staff need a computer?", a: "No. Schedules and requests work in the mobile app." },
    ],
  },
  workerly: {
    heading: "Zoho Workerly for staffing and temp agencies",
    paragraphs: [
      "Staffing agencies match temporary workers to client jobs, track timesheets and invoice clients for hours worked. Zoho Workerly handles that whole cycle in one system instead of spreadsheets and phone calls.",
      "We set up your worker database and skills, client job requests, placement and timesheet approval, and invoicing through Zoho Books.",
    ],
    points: ["Temporary worker database with skills", "Client job requests and placements", "Digital timesheets and approvals", "Invoices based on hours worked", "Worker app for available shifts"],
    links: [L.books, L.hr, L.people, L.consult],
    faqs: [
      { q: "Who is Zoho Workerly for?", a: "Staffing and temp agencies that place workers with client companies and bill by the hour or shift." },
      { q: "Can clients approve timesheets?", a: "Yes. Timesheets can be approved before they are invoiced." },
      { q: "Does it create invoices?", a: "Yes. Approved hours can be invoiced, with accounting in Zoho Books." },
    ],
  },
  peopleplus: {
    heading: "Zoho People Plus: the full HR stack in one plan",
    paragraphs: [
      "People Plus combines Zoho People, Recruit, Shifts, Learn and related HR apps, with payroll where Zoho supports it. Instead of separate tools for hiring, HR records, scheduling and training, every stage of the employee lifecycle shares one employee record.",
      "We implement it in stages, usually HR records and leave first, then recruitment, shifts and training, with your country rules for each entity.",
    ],
    points: ["Recruitment, HR, shifts and learning together", "One employee record from hire to exit", "HR reports across the whole lifecycle", "Country rules per entity", "Staged rollout"],
    links: [L.people, L.hrErp, L.payLb, L.suites],
    faqs: [
      { q: "When is People Plus better than Zoho People alone?", a: "When you also need recruitment, shift scheduling or staff training. People Plus covers them under one plan." },
      { q: "Does People Plus include payroll for Lebanon?", a: "Zoho Payroll does not support Lebanon, so we build Lebanese payroll on Zoho alongside People Plus." },
      { q: "Can we roll it out gradually?", a: "Yes. We start with the HR basics and add the other apps in stages." },
    ],
  },
  learn: {
    heading: "Zoho Learn: a knowledge base and training for your staff",
    paragraphs: [
      "Procedures that live in people's heads leave with them. Zoho Learn gives your team a knowledge base for manuals and procedures, plus courses with quizzes for onboarding and compliance, with progress tracked per employee.",
      "We set up spaces for each department, import your existing manuals and documents, and build onboarding courses for new joiners, linked to Zoho People.",
    ],
    points: ["Manuals and procedures in one knowledge base", "Courses and quizzes", "Progress tracking per employee", "Onboarding paths for new joiners", "Linked to Zoho People"],
    links: [L.people, L.aiKb, L.hr, L.train],
    faqs: [
      { q: "Can we upload our existing documents?", a: "Yes. Existing manuals and procedures can be imported and organised by department." },
      { q: "Can we test staff after training?", a: "Yes. Courses can include quizzes, and results are tracked per employee." },
      { q: "Can content be in Arabic?", a: "Yes. Articles and courses can be written in Arabic, English or both." },
    ],
  },

  // ---------------- Service & Support ----------------
  desk: {
    heading: "Zoho Desk: every customer request tracked to a resolution",
    paragraphs: [
      "When complaints arrive by phone, email, WhatsApp and social media, some are always forgotten. Zoho Desk turns every request into a ticket with an owner, a due time and a history, so nothing depends on someone's memory.",
      "We set up your channels, departments, ticket rules and SLAs, escalation when a ticket is late, a knowledge base for common answers, and the link to Zoho CRM so support and sales see the same customer.",
    ],
    points: ["Email, phone, WhatsApp and social channels", "Assignment rules and SLAs", "Escalations for late tickets", "Knowledge base and help centre", "Satisfaction surveys and support reports"],
    links: [L.deskCmp, L.wa, L.tel, L.aiCs],
    faqs: [
      { q: "Can Zoho Desk receive WhatsApp messages?", a: "Yes. WhatsApp can be connected so messages become tickets alongside email and phone." },
      { q: "What is an SLA in Zoho Desk?", a: "A target time to respond and resolve each ticket. Desk warns and escalates when a ticket is close to missing it." },
      { q: "Is Zoho Desk a good alternative to Zendesk?", a: "For many companies, yes. See our comparison of Zoho Desk and Zendesk." },
    ],
  },
  assist: {
    heading: "Zoho Assist: remote support without the awkward setup",
    paragraphs: [
      "IT teams and software vendors lose time explaining over the phone what to click. Zoho Assist lets a technician view and control a customer's or employee's computer with permission, transfer files and record the session.",
      "We set up technicians and departments, unattended access for company computers, branding for customer sessions, and the link to Zoho Desk so remote sessions are started from tickets.",
    ],
    points: ["Remote screen control with permission", "Unattended access for company devices", "File transfer during sessions", "Session recording", "Sessions started from Zoho Desk tickets"],
    links: [L.desk, L.deskCmp, { href: "/zoho-products/serviceplus", label: "Zoho Service Plus" }, L.started],
    faqs: [
      { q: "Does the customer need to install software?", a: "The customer joins through a quick link. For company computers, unattended access can be set up in advance." },
      { q: "Can sessions be recorded?", a: "Yes. Sessions can be recorded for quality and training." },
      { q: "Does it connect to Zoho Desk?", a: "Yes. Technicians can start a remote session from a ticket." },
    ],
  },
  lens: {
    heading: "Zoho Lens: see the problem through the customer's camera",
    paragraphs: [
      "Some problems are physical: a machine, an installation, a device on site. Zoho Lens lets a technician see through the customer's phone camera and draw on the live video to guide them, which avoids many site visits.",
      "We set up technicians and branding, connect Lens to Zoho Desk tickets, and train your support team to run remote visual sessions.",
    ],
    points: ["Live video through the customer's phone camera", "Augmented-reality annotations", "No app install needed for the customer", "Session recording", "Linked to Zoho Desk tickets"],
    links: [L.desk, { href: "/zoho-products/fsm", label: "Zoho FSM for field service" }, L.contracting, L.started],
    faqs: [
      { q: "Does the customer need an app?", a: "No. The customer joins from a link in their phone browser." },
      { q: "When is Zoho Lens useful?", a: "For equipment, installations and on-site issues where seeing the problem saves a technician visit." },
      { q: "Can we record sessions?", a: "Yes. Sessions can be recorded for reference and training." },
    ],
  },
  qntrl: {
    heading: "Qntrl: turn ad-hoc approvals into tracked workflows",
    paragraphs: [
      "Purchase requests, leave exceptions, document approvals and onboarding steps often run on email and WhatsApp, with no one sure where a request is stuck. Qntrl turns each process into a visual workflow with roles, steps and time limits.",
      "We map your current process with you, build it in Qntrl with the right approvers at each step, and set up reports showing where requests wait longest.",
    ],
    points: ["Visual workflow builder", "Role-based routing for each step", "Time limits per step", "Audit trail of every decision", "Process reports showing bottlenecks"],
    links: [L.auto, L.creator, { href: "/services/zoho-customization", label: "Zoho customization" }, L.consult],
    faqs: [
      { q: "What kinds of processes fit Qntrl?", a: "Approval-heavy processes such as purchases, contracts, document reviews and internal requests." },
      { q: "Can we see where requests are stuck?", a: "Yes. Every request shows its current step and owner, and reports show where time is lost." },
      { q: "Is it different from Zoho Creator?", a: "Qntrl is focused on workflows. Zoho Creator is for full custom apps with their own data and screens." },
    ],
  },
  serviceplus: {
    heading: "Zoho Service Plus: help desk, remote support and field service together",
    paragraphs: [
      "Service Plus combines Zoho Desk, Assist, Lens and related service apps, so a customer issue can move from a ticket to a remote session to a field visit with one history.",
      "We set up the service flow end to end: channels and SLAs in Desk, remote and visual support, and reports that show response and resolution times across the whole service team.",
    ],
    points: ["Desk, Assist and Lens in one suite", "One history per customer issue", "Shared SLAs across teams", "Consolidated service reports", "Staged rollout"],
    links: [L.desk, L.deskCmp, L.suites, L.aiCs],
    faqs: [
      { q: "When is Service Plus better than Zoho Desk alone?", a: "When your team also supports customers remotely or with on-site visits, not just by email and phone." },
      { q: "Can we start with Desk only?", a: "Yes. We usually start with ticketing and add remote and visual support later." },
      { q: "Does it connect to Zoho CRM?", a: "Yes. Support history is visible on the customer record in Zoho CRM." },
    ],
  },
  fsm: {
    heading: "Zoho FSM for maintenance, installation and field service teams",
    paragraphs: [
      "Technicians with paper job cards and managers calling to ask where they are make field service slow and hard to bill. Zoho FSM schedules work orders, dispatches technicians, records the job on their phone, and turns completed jobs into invoices.",
      "We set up your service types, technicians and territories, service contracts and assets, the technician mobile app, and invoicing through Zoho Books.",
    ],
    points: ["Work orders, scheduling and dispatch", "Technician mobile app with job details", "Service contracts and customer assets", "Photos and signatures on site", "Completed jobs invoiced in Zoho Books"],
    links: [L.contracting, L.desk, L.books, L.mobile],
    faqs: [
      { q: "Can technicians use FSM offline?", a: "The mobile app is built for technicians on site. We set up which details they need on each job." },
      { q: "Can customers sign on completion?", a: "Yes. Technicians can capture photos and the customer's signature on the job." },
      { q: "Does FSM create invoices?", a: "Yes. Completed jobs can be invoiced, with accounting in Zoho Books." },
    ],
  },

  // ---------------- Analytics & Data ----------------
  analytics: {
    heading: "Zoho Analytics: one set of numbers from all your systems",
    paragraphs: [
      "Monthly reports built by hand in Excel are late and often disagree with each other. Zoho Analytics pulls data from Zoho CRM, Books, People, Desk and other systems, blends it, and keeps dashboards up to date automatically.",
      "We connect your data sources, model the data so figures match finance, and build dashboards for owners, sales, finance and operations, with scheduled reports sent by email.",
    ],
    points: ["Ready connectors for Zoho apps and other sources", "Data blended across departments", "Dashboards for each management level", "Scheduled report emails", "Ask Zia questions in plain language"],
    links: [L.industries, L.crm, L.books, L.integ],
    faqs: [
      { q: "Can Zoho Analytics combine CRM and accounting data?", a: "Yes. It can blend Zoho CRM, Books and other sources so sales and finance figures appear on one dashboard." },
      { q: "Can it read data from non-Zoho systems?", a: "Yes. It connects to databases, spreadsheets and many cloud apps. We check your sources first." },
      { q: "How do managers get reports?", a: "Through dashboards on web and mobile, and scheduled emails." },
    ],
  },
  analyticsplus: {
    heading: "Zoho Analytics Plus: analytics with AI-assisted insights",
    paragraphs: [
      "Analytics Plus adds AI features such as anomaly detection, forecasting and natural-language questions on top of standard dashboards, for teams that want the analysis surfaced for them rather than only charts.",
      "We help you decide whether Zoho Analytics or Analytics Plus fits your needs, connect your data sources, and build the dashboards and alerts your management team needs.",
    ],
    points: ["AI-assisted anomaly detection", "Forecasts and trend analysis", "Questions in plain language", "Advanced data modelling", "Help choosing the right analytics edition"],
    links: [L.analytics, { href: "/zoho-products/dataprep", label: "Zoho DataPrep" }, { href: "/ai-apps/ai-consulting", label: "AI consulting" }, L.consult],
    faqs: [
      { q: "Should we choose Zoho Analytics or Analytics Plus?", a: "Most companies start with Zoho Analytics. We look at your data sources, volume and reporting needs and advise which edition fits." },
      { q: "What does the AI do?", a: "It flags unusual changes in your figures, forecasts trends and answers plain-language questions about your data." },
      { q: "Can it use our existing databases?", a: "Yes. We connect your databases and other sources." },
    ],
  },
  dataprep: {
    heading: "Zoho DataPrep: clean data before it reaches your reports",
    paragraphs: [
      "Duplicate customers, mixed date formats and half-filled fields make every report and migration harder. Zoho DataPrep finds and fixes these issues with rules you can reuse, and can run on a schedule.",
      "We use DataPrep to clean data before migrating it into Zoho, and to prepare ongoing feeds into Zoho Analytics so dashboards stay reliable.",
    ],
    points: ["Duplicate detection and merging", "Format and value standardisation", "Reusable transformation rules", "Scheduled data pipelines", "Clean data for migrations and analytics"],
    links: [{ href: "/services/zoho-migration", label: "Moving your data into Zoho" }, L.analytics, L.integ, L.consult],
    faqs: [
      { q: "When do we need DataPrep?", a: "When data comes from several systems or spreadsheets and needs cleaning before reporting or migration." },
      { q: "Can it run automatically?", a: "Yes. Cleaning rules can run on a schedule as new data arrives." },
      { q: "Is it only for Zoho data?", a: "No. It works with data from files, databases and other cloud apps." },
    ],
  },
  apptics: {
    heading: "Zoho Apptics: understand how people use your app",
    paragraphs: [
      "If your company has a mobile or web app, you need to know where users drop off, what crashes and which features are used. Zoho Apptics tracks usage, crashes and performance with privacy controls.",
      "When we build mobile apps for clients, we can add Apptics so you see real usage from launch.",
    ],
    points: ["Usage and screen analytics", "Crash and performance reports", "Custom event tracking", "Push notification insights", "Privacy controls"],
    links: [L.mobile, { href: "/ai-apps/web-app-development", label: "Web app development" }, L.analytics, L.consult],
    faqs: [
      { q: "Which apps can Apptics track?", a: "Mobile and web apps that include the Apptics SDK." },
      { q: "Can you add it to an app you build for us?", a: "Yes. We can include it when we build your app." },
      { q: "Does it report crashes?", a: "Yes. Crash reports help developers find and fix problems quickly." },
    ],
  },
};
