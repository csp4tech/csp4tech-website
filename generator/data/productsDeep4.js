// Extra depth for Zoho product pages, part 3: apps, workplace and platform.
// Same rules as productsDeep2.js.
const L = {
  creator: { href: "/zoho-products/creator", label: "Zoho Creator custom apps" },
  custom: { href: "/services/zoho-customization", label: "Zoho customization" },
  auto: { href: "/services/zoho-automation", label: "Zoho automation services" },
  integ: { href: "/services/zoho-integration", label: "Zoho integration services" },
  api: { href: "/integrations/zoho-api-integration", label: "Custom API integrations" },
  gws: { href: "/integrations/google-workspace-microsoft-365-zoho", label: "Google Workspace and Microsoft 365 with Zoho" },
  migr: { href: "/services/zoho-migration", label: "Moving your data into Zoho" },
  workplace: { href: "/zoho-products/workplace", label: "Zoho Workplace" },
  crm: { href: "/zoho-products/crm", label: "Zoho CRM: the full guide" },
  people: { href: "/zoho-products/people", label: "Zoho People" },
  books: { href: "/zoho-products/books", label: "Zoho Books" },
  portals: { href: "/solutions/client-portals", label: "Client portals on Zoho" },
  ai: { href: "/ai-apps/ai-agent-development", label: "AI agent development" },
  customSw: { href: "/ai-apps/custom-software-development", label: "Custom software development" },
  contracts: { href: "/zoho-products/contracts", label: "Zoho Contracts" },
  campaigns: { href: "/zoho-products/campaigns", label: "Zoho Campaigns" },
  social: { href: "/zoho-products/social", label: "Zoho Social" },
  contracting: { href: "/solutions/contracting-management-erp", label: "Zoho for contracting companies" },
  started: { href: "/get-started", label: "Start a free Zoho trial" },
  consult: { href: "/services/zoho-consulting", label: "Zoho consulting" },
  one: { href: "/zoho-products/one", label: "Zoho One: every app under one licence" },
};

module.exports = {
  creator: {
    heading: "Zoho Creator: the app your business needs, without starting from scratch",
    paragraphs: [
      "Some processes do not fit any ready-made software: a specific approval chain, an inspection checklist, a customer portal, a payroll for a country Zoho Payroll does not cover. Zoho Creator is a low-code platform for building those apps, with forms, workflows, reports and mobile apps included.",
      "We design the app with you, build it in Creator, connect it to Zoho CRM, Books and People or to your other systems, and hand it over with training and documentation of how it works. Because it runs on Zoho, you avoid the hosting, security and maintenance of custom software.",
    ],
    points: ["Custom apps for processes no software covers", "Web and mobile apps from one build", "Workflows, approvals and scheduled jobs", "Customer and supplier portals", "Connected to other Zoho apps and your systems"],
    links: [L.custom, L.portals, L.customSw, L.api],
    faqs: [
      { q: "What can we build with Zoho Creator?", a: "Approval systems, inspection and audit apps, inventory or asset tracking, customer portals, payroll and HR tools, and many internal systems that would otherwise be spreadsheets." },
      { q: "Do we get a mobile app?", a: "Yes. Creator apps run on web, iOS and Android from the same build." },
      { q: "Can a Creator app connect to non-Zoho systems?", a: "Yes, through APIs and integrations." },
    ],
  },
  catalyst: {
    heading: "Zoho Catalyst: a backend for custom development on Zoho",
    paragraphs: [
      "When a project needs more than low-code, such as heavy integrations, custom APIs or AI processing, Catalyst gives developers serverless functions, a database, authentication and hosting inside the Zoho ecosystem.",
      "We use Catalyst for integrations and custom services that sit between Zoho and other systems, such as messaging hubs and middleware, without maintaining separate servers.",
    ],
    points: ["Serverless functions and APIs", "Built-in database, storage and authentication", "Scheduled jobs and event handlers", "AI and machine learning services", "Direct access to Zoho apps"],
    links: [L.api, L.integ, L.ai, L.customSw],
    faqs: [
      { q: "When do we need Catalyst instead of Creator?", a: "When the work is developer-heavy, such as custom APIs, large integrations or background processing. For business apps with forms and reports, Creator is usually enough." },
      { q: "Do we need our own servers?", a: "No. Catalyst is serverless and hosted by Zoho." },
      { q: "Can Catalyst connect Zoho to other systems?", a: "Yes. It is often used as middleware between Zoho and ERPs, banks or messaging platforms." },
    ],
  },
  mail: {
    heading: "Zoho Mail: business email on your own domain",
    paragraphs: [
      "Free email addresses and shared passwords do not look professional and are hard to control when staff leave. Zoho Mail gives every employee an address on your domain, with calendars, contacts, admin controls and no advertising.",
      "We set up your domain, users and groups, security policies, and migrate existing mailboxes from your current provider, so the switch happens without losing email history.",
    ],
    points: ["Email on your own domain", "Migration of existing mailboxes", "Shared calendars and contacts", "Admin, security and retention controls", "Mobile apps and Outlook access"],
    links: [L.migr, L.workplace, L.gws, L.consult],
    faqs: [
      { q: "Can you move our current emails to Zoho Mail?", a: "Yes. We migrate existing mailboxes so users keep their email history." },
      { q: "Can we keep using Outlook?", a: "Yes. Zoho Mail works with Outlook and mobile mail apps." },
      { q: "What happens when an employee leaves?", a: "Admins can disable the account and keep or transfer the mailbox." },
    ],
  },
  zeptomail: {
    heading: "ZeptoMail: transactional email that reaches the inbox",
    paragraphs: [
      "Order confirmations, password resets and invoices must arrive, and should not share a sending reputation with marketing email. ZeptoMail is Zoho's service for these transactional messages, with delivery tracking and bounce handling.",
      "We set up your sending domain, authentication records, templates, and connect ZeptoMail to your website, app or Zoho Creator and Catalyst projects.",
    ],
    points: ["High-deliverability transactional sending", "Domain authentication set up", "Templates and API", "Delivery, bounce and open tracking", "Separate from marketing email"],
    links: [L.api, { href: "/zoho-products/catalyst", label: "Zoho Catalyst" }, L.creator, L.consult],
    faqs: [
      { q: "What is transactional email?", a: "Messages triggered by an action, such as order confirmations, receipts, password resets and notifications." },
      { q: "Can we send marketing emails with ZeptoMail?", a: "No. ZeptoMail is for transactional email. Marketing goes through Zoho Campaigns." },
      { q: "Does it work with our website?", a: "Yes, through SMTP or the API." },
    ],
  },
  directory: {
    heading: "Zoho Directory: one secure login for your team",
    paragraphs: [
      "Every extra password is a security risk, and staff leaving with access to company apps is a bigger one. Zoho Directory manages users, single sign-on and multi-factor authentication across Zoho and other cloud apps.",
      "We set up users and groups, sign-in policies, multi-factor authentication and app access, so joining and leaving staff are handled in one place.",
    ],
    points: ["Single sign-on for Zoho and other apps", "Multi-factor authentication", "User provisioning and offboarding", "Access policies by group", "Sign-in activity reports"],
    links: [L.one, L.workplace, L.consult, L.started],
    faqs: [
      { q: "Can staff use one login for all apps?", a: "Yes. Single sign-on covers Zoho apps and many other cloud apps." },
      { q: "How do we remove access when someone leaves?", a: "Disabling the user in Directory removes access to connected apps." },
      { q: "Is multi-factor authentication included?", a: "Yes, and it can be required by policy." },
    ],
  },
  notebook: {
    heading: "Zoho Notebook: notes and checklists synced everywhere",
    paragraphs: [
      "Zoho Notebook keeps notes, checklists, audio, images and files in card-style notebooks that sync across phone, tablet and computer.",
      "It is free and simple to use, and for teams already on Zoho it is an easy place for personal notes alongside the business apps.",
    ],
    points: ["Notes, checklists, audio and images", "Sync across devices", "Organised in notebooks and cards", "Web clipper", "Free to use"],
    links: [L.workplace, L.one, L.started, L.consult],
    faqs: [
      { q: "Is Zoho Notebook free?", a: "Yes. Zoho Notebook is free to use for personal notes." },
      { q: "Does it sync across devices?", a: "Yes. Notes sync between phone, tablet and computer." },
      { q: "Is it for team collaboration?", a: "It is mainly for personal notes. For team documents, Zoho WorkDrive and Workplace are better." },
    ],
  },
  workplace: {
    heading: "Zoho Workplace: email, files, chat and meetings in one suite",
    paragraphs: [
      "Workplace brings Zoho Mail, WorkDrive, Writer, Sheet, Show, Cliq and Meeting together. For companies paying for several separate tools, it puts communication and documents in one suite with one admin console.",
      "We move your email and files, set up teams, folders and permissions, and train staff in Arabic or English so the switch from Google Workspace or Microsoft 365 is smooth.",
    ],
    points: ["Email, documents, spreadsheets and presentations", "Team chat and video meetings", "Shared drive with permissions", "Migration from Google Workspace or Microsoft 365", "One admin console"],
    links: [{ href: "/zoho-products/mail", label: "Zoho Mail" }, { href: "/zoho-products/workdrive", label: "Zoho WorkDrive" }, L.gws, L.migr],
    faqs: [
      { q: "Can we move from Google Workspace or Microsoft 365?", a: "Yes. We migrate email and files and set up the same teams and permissions." },
      { q: "Can Workplace files open Word and Excel documents?", a: "Yes. Zoho Writer and Sheet open and save common Office formats." },
      { q: "Is chat included?", a: "Yes. Zoho Cliq is part of Workplace." },
    ],
  },
  marketingplus: {
    heading: "Zoho Marketing Plus: the whole marketing team on one platform",
    paragraphs: [
      "Marketing Plus combines email campaigns, social media, marketing automation, surveys, webinars and analytics. Instead of separate tools that do not share data, campaigns, leads and results sit together and connect to Zoho CRM.",
      "We set up your brands, channels and approval flows, connect lead capture to Zoho CRM, and build reports that show which campaigns produce enquiries and sales.",
    ],
    points: ["Email, social, surveys and webinars together", "Marketing calendar and approvals", "Leads passed to Zoho CRM", "Campaign results tied to sales", "One marketing workspace"],
    links: [L.campaigns, L.social, L.crm, L.auto],
    faqs: [
      { q: "When is Marketing Plus better than Zoho Campaigns alone?", a: "When the team runs several channels, such as social, webinars and surveys as well as email, and wants them in one place." },
      { q: "Does it connect to Zoho CRM?", a: "Yes. Leads and engagement are shared with Zoho CRM." },
      { q: "Can we see which campaigns bring sales?", a: "Yes, when CRM deals are linked to campaigns." },
    ],
  },
  projects: {
    heading: "Zoho Projects: tasks, timesheets and client billing in one place",
    paragraphs: [
      "Projects run from WhatsApp groups and spreadsheets overrun without warning. Zoho Projects gives every project tasks, owners, milestones and Gantt charts, logs time against tasks, and tracks budgets so problems show early.",
      "We set up project templates for the work you repeat, task stages, timesheets and approvals, client portals where useful, and the link to Zoho Books so billable hours become invoices.",
    ],
    points: ["Tasks, milestones and Gantt charts", "Templates for repeat project types", "Timesheets and billable hours", "Budgets and project health reports", "Billable time invoiced in Zoho Books"],
    links: [L.contracting, L.books, { href: "/services/zoho-implementation", label: "How a Zoho implementation runs" }, L.started],
    faqs: [
      { q: "Can clients see project progress?", a: "Yes. Clients can be invited to see the tasks and documents you choose." },
      { q: "Can we bill clients for hours?", a: "Yes. Approved timesheets can be invoiced through Zoho Books." },
      { q: "Is Zoho Projects suitable for construction and contracting?", a: "Yes, often combined with Zoho Books and Inventory. See our contracting solution." },
    ],
  },
  sign: {
    heading: "Zoho Sign: contracts and offers signed in minutes",
    paragraphs: [
      "Printing, signing, scanning and emailing documents slows every deal and hire. Zoho Sign sends documents for signature by email or link, tracks who has signed, and keeps an audit trail of every step.",
      "We create templates for documents you send often, such as quotes, contracts, offer letters and NDAs, and connect Sign to Zoho CRM, Books and People so documents are sent from the record they belong to.",
    ],
    points: ["Documents sent for signature by link or email", "Templates for repeated documents", "Signing order for several signers", "Audit trail for every document", "Sent from Zoho CRM, Books and People"],
    links: [L.contracts, L.crm, L.people, L.started],
    faqs: [
      { q: "Can several people sign the same document?", a: "Yes, in a set order or all at once." },
      { q: "Can we send offer letters from Zoho People?", a: "Yes. Sign connects to People, CRM and Books." },
      { q: "Is there a record of who signed and when?", a: "Yes. Each document has an audit trail." },
    ],
  },
  workdrive: {
    heading: "Zoho WorkDrive: shared files with the right permissions",
    paragraphs: [
      "Company files scattered across laptops, USB drives and personal cloud accounts are hard to find and impossible to secure. WorkDrive gives each team shared folders with permissions, version history and desktop sync.",
      "We set up team folders and access by department, migrate your existing files, and link WorkDrive to Zoho CRM and other apps so documents sit with the customer or project they belong to.",
    ],
    points: ["Team folders with permissions", "Version history and recovery", "Desktop sync and mobile access", "Migration of existing files", "Files linked to Zoho CRM and other apps"],
    links: [L.workplace, L.migr, L.gws, L.started],
    faqs: [
      { q: "Can we control who sees each folder?", a: "Yes. Permissions are set per team folder and per person." },
      { q: "Can we recover an older version?", a: "Yes. WorkDrive keeps version history." },
      { q: "Can you move our files from Google Drive or OneDrive?", a: "Yes. We migrate existing files and folder structures." },
    ],
  },
  flow: {
    heading: "Zoho Flow: connect your apps and automate the gaps",
    paragraphs: [
      "Copying data between apps by hand wastes hours and causes mistakes. Zoho Flow connects Zoho with many other cloud apps, and runs workflows when something happens: a form is filled, a deal is won or a payment arrives.",
      "We design and build the flows with you, add error alerts so failures are noticed, and use custom code or Catalyst where a connector is not enough.",
    ],
    points: ["Ready connectors for many apps", "Triggers, conditions and actions", "Schedules and webhooks", "Run history and error alerts", "Custom logic where needed"],
    links: [L.auto, L.integ, L.api, { href: "/zoho-products/catalyst", label: "Zoho Catalyst" }],
    faqs: [
      { q: "What can Zoho Flow connect?", a: "Zoho apps and many popular cloud apps. We check your specific apps first." },
      { q: "What happens if a flow fails?", a: "Flow keeps a run history and can alert you, so failures are fixed quickly." },
      { q: "Do we need a developer?", a: "Most flows need no code. We add custom code only where needed." },
    ],
  },
  meeting: {
    heading: "Zoho Meeting: online meetings and webinars",
    paragraphs: [
      "Zoho Meeting runs video meetings and webinars in the browser, with recording, screen sharing and webinar registration.",
      "For teams on Zoho, meetings can be scheduled from Zoho CRM, and webinar registrants can be added to CRM as leads automatically.",
    ],
    points: ["Video meetings in the browser", "Webinars with registration pages", "Recording and screen sharing", "Scheduling from Zoho CRM", "Registrants added as CRM leads"],
    links: [L.workplace, L.crm, { href: "/zoho-products/marketingplus", label: "Zoho Marketing Plus" }, L.started],
    faqs: [
      { q: "Do participants need to install anything?", a: "No. Participants can join from the browser." },
      { q: "Can webinar registrants go into Zoho CRM?", a: "Yes. Registrations can create leads in Zoho CRM." },
      { q: "Can meetings be recorded?", a: "Yes." },
    ],
  },
  cliq: {
    heading: "Zoho Cliq: team chat connected to your business apps",
    paragraphs: [
      "Using personal WhatsApp groups for work mixes private and company conversations and leaves no record when staff leave. Zoho Cliq gives your team channels, direct messages and calls under company control.",
      "We set up channels by team and project, and connect Cliq to Zoho CRM, Desk and other apps so alerts such as new leads, urgent tickets or approvals arrive in the right channel.",
    ],
    points: ["Channels and direct messages", "Audio and video calls", "Alerts and bots from Zoho apps", "Company control of history and access", "Mobile and desktop apps"],
    links: [L.workplace, L.crm, L.auto, L.started],
    faqs: [
      { q: "Why use Cliq instead of WhatsApp groups?", a: "Company conversations stay under company control, separate from personal chats, and remain available when staff change." },
      { q: "Can Zoho apps post alerts in Cliq?", a: "Yes. CRM, Desk and other apps can send alerts to channels." },
      { q: "Is there a mobile app?", a: "Yes, for iOS and Android, plus desktop apps." },
    ],
  },
};
