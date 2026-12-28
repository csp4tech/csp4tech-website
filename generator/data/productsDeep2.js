// Extra depth for the remaining Zoho product pages (Dec 2026 SEO audit:
// 48 of 53 product pages were ~200 words). Same shape as productsDeep.js.
// Rules kept: no prices, no fixed post-go-live support period, training in
// Arabic or English only, availability hedged where Zoho limits a product by
// country (Payroll, POS, Practice), facts consistent with the rest of the site.
const L = {
  consult: { href: "/services/zoho-consulting", label: "Zoho consulting: choosing the right apps" },
  impl: { href: "/services/zoho-implementation", label: "How a Zoho implementation runs" },
  migr: { href: "/services/zoho-migration", label: "Moving your data into Zoho" },
  integ: { href: "/services/zoho-integration", label: "Zoho integration services" },
  train: { href: "/services/zoho-training", label: "Zoho training in Arabic or English" },
  custom: { href: "/services/zoho-customization", label: "Zoho customization" },
  auto: { href: "/services/zoho-automation", label: "Zoho automation services" },
  wa: { href: "/integrations/whatsapp-zoho-integration", label: "WhatsApp and Zoho integration" },
  crm: { href: "/zoho-products/crm", label: "Zoho CRM: the full guide" },
  books: { href: "/zoho-products/books", label: "Zoho Books" },
  booksLb: { href: "/solutions/zoho-books-lebanon", label: "Zoho Books in Lebanon: USD, LBP and 11% VAT" },
  one: { href: "/zoho-products/one", label: "Zoho One: every app under one licence" },
  suites: { href: "/zoho-suites", label: "Zoho One vs CRM Plus and the other suites" },
  pay: { href: "/integrations/payment-gateway-zoho-integration", label: "Payment gateways and Zoho" },
  pos: { href: "/integrations/pos-zoho-integration", label: "POS integration with Zoho" },
  shop: { href: "/integrations/shopify-zoho-integration", label: "Shopify and WooCommerce with Zoho" },
  hr: { href: "/solutions/human-resource-software", label: "HR software for growing companies" },
  payLb: { href: "/solutions/payroll-software-lebanon", label: "Payroll software for Lebanon" },
  bio: { href: "/solutions/biometric-attendance-software", label: "Biometric attendance with Zoho People" },
  erp: { href: "/solutions/zoho-erp", label: "Zoho as an ERP" },
  ai: { href: "/ai-apps/", label: "AI agents and apps on Zoho" },
  api: { href: "/integrations/zoho-api-integration", label: "Custom API integrations" },
  gws: { href: "/integrations/google-workspace-microsoft-365-zoho", label: "Google Workspace and Microsoft 365 with Zoho" },
  arabic: { href: "/solutions/zoho-in-arabic", label: "Zoho in Arabic" },
  smb: { href: "/solutions/crm-for-small-business", label: "CRM for small businesses" },
  inv: { href: "/solutions/inventory-management-software", label: "Inventory management software" },
  retail: { href: "/solutions/retail-erp-solution", label: "Retail ERP on Zoho" },
  dist: { href: "/solutions/distribution-erp-software", label: "Distribution ERP on Zoho" },
  zatca: { href: "/solutions/zatca-e-invoicing", label: "ZATCA e-invoicing for Saudi entities" },
  portals: { href: "/solutions/client-portals", label: "Client portals on Zoho" },
  deskCmp: { href: "/compare/zoho-desk-vs-zendesk", label: "Zoho Desk vs Zendesk" },
  peopleCmp: { href: "/compare/zoho-people-vs-bamboohr", label: "Zoho People vs BambooHR" },
  started: { href: "/get-started", label: "Start a free Zoho trial" },
  support: { href: "/services/zoho-support", label: "Zoho support after go-live" },
  industries: { href: "/industries/", label: "Zoho CRM dashboards by industry" },
};

module.exports = {
  // ---------------- Sales & CRM ----------------
  bigin: {
    heading: "Zoho Bigin for small teams leaving Excel and WhatsApp notes",
    paragraphs: [
      "Bigin is Zoho's CRM for small businesses that need a pipeline, not a project. If your sales live in an Excel sheet, a notebook and a few WhatsApp chats, Bigin gives every deal a place, a stage and a next step, without the setup and training a full CRM needs.",
      "We set up your pipelines to match how you actually sell, import your existing contacts, connect email and WhatsApp, and train the team in one short session in Arabic or English. When you outgrow it, your data moves to Zoho CRM without starting again.",
    ],
    points: ["Pipelines that match your real sales steps", "Contacts imported from Excel or your phone", "Email and WhatsApp linked to each deal", "Simple reminders so no lead is forgotten", "A clear path to Zoho CRM when you grow"],
    links: [L.smb, L.crm, L.wa, L.started],
    faqs: [
      { q: "What is the difference between Bigin and Zoho CRM?", a: "Bigin is a simpler pipeline CRM for small teams. Zoho CRM adds deeper automation, custom modules, territories, forecasting and advanced reporting. Many companies start on Bigin and move to Zoho CRM later." },
      { q: "Can Bigin work with WhatsApp?", a: "Yes. WhatsApp conversations can be linked to contacts and deals so the history stays with the company, not on one salesperson's phone." },
      { q: "How fast can we start using Bigin?", a: "Bigin is designed for quick setup. With pipelines and data ready, a small team can usually be working in it within days." },
    ],
  },
  crmplus: {
    heading: "Zoho CRM Plus: sales, marketing and support on one customer record",
    paragraphs: [
      "CRM Plus bundles Zoho CRM with marketing, live chat, help desk, social media, surveys and analytics. The point is one customer record that every customer-facing team sees: sales knows about open support tickets, support sees the deal history, and marketing sees who actually bought.",
      "We roll it out in stages, usually sales first, then support and marketing, connecting each team to the same data as we go. You get pipelines, ticket rules, campaign lists and shared dashboards set up for your business, plus training per team in Arabic or English.",
    ],
    points: ["Zoho CRM, Desk, SalesIQ, Campaigns, Social and Analytics together", "One timeline of every customer interaction", "Handoffs between sales and support without retyping", "Shared dashboards for management", "A staged rollout so each team adopts it properly"],
    links: [L.crm, L.suites, L.one, L.impl],
    faqs: [
      { q: "Should we choose CRM Plus or Zoho One?", a: "CRM Plus covers customer-facing teams: sales, marketing and support. Zoho One also covers finance, HR and operations. If only customer-facing teams need a system now, CRM Plus is often the better fit." },
      { q: "Can we start with sales only?", a: "Yes. We often start with the sales pipeline and add support and marketing once the team is comfortable." },
      { q: "Does CRM Plus support Arabic?", a: "The Zoho apps in CRM Plus support Arabic for the interface and customer communication, and we train your team in Arabic or English." },
    ],
  },
  bookings: {
    heading: "Zoho Bookings for clinics, consultants and service businesses",
    paragraphs: [
      "Every appointment arranged by phone or WhatsApp costs staff time and invites no-shows. Zoho Bookings gives customers a booking page with your real availability, sends confirmations and reminders automatically, and syncs with your team's Google or Outlook calendars.",
      "We set up services, staff, working hours and booking rules for your business, add the booking page to your website, and connect bookings to Zoho CRM so every appointment is tied to the customer's history.",
    ],
    points: ["Booking pages for each service and staff member", "Working hours and buffer times set per person", "Automatic confirmations and reminders", "Calendar sync with Google and Outlook", "Bookings logged in Zoho CRM"],
    links: [L.crm, { href: "/solutions/healthcare-erp-solution", label: "Zoho for clinics and healthcare" }, L.wa, L.started],
    faqs: [
      { q: "Can customers book from our website?", a: "Yes. The booking page can be embedded on your website or shared as a link on WhatsApp, Instagram or email." },
      { q: "Do reminders reduce no-shows?", a: "Automatic reminders before the appointment are one of the most effective ways to reduce no-shows, and they remove the manual calls your staff make today." },
      { q: "Can Bookings handle several branches?", a: "Yes. Services, staff and hours can be set per location, so each branch shows its own availability." },
    ],
  },
  salesiq: {
    heading: "Zoho SalesIQ: turn website visitors into conversations",
    paragraphs: [
      "Most visitors leave a website without contacting anyone. SalesIQ adds live chat and a chatbot to your site, shows which pages a visitor is reading, and scores how interested they are, so your team talks to the right people at the right moment.",
      "We set up the chat widget in your brand, a bot that answers common questions and collects details outside working hours, routing rules for your team, and the link to Zoho CRM so every chat becomes a lead or is added to an existing customer.",
    ],
    points: ["Live chat in Arabic and English", "A chatbot for after-hours questions", "Visitor tracking and lead scoring", "Chats saved as leads in Zoho CRM", "Routing to the right person or department"],
    links: [L.crm, L.ai, L.wa, L.started],
    faqs: [
      { q: "Can SalesIQ answer visitors when we are closed?", a: "Yes. A chatbot can answer frequent questions and collect contact details, so your team follows up the next working day." },
      { q: "Does SalesIQ connect to Zoho CRM?", a: "Yes. Chats create or update leads and contacts in Zoho CRM, with the visitor's pages and conversation attached." },
      { q: "Can SalesIQ handle WhatsApp too?", a: "SalesIQ can bring messaging channels into the same inbox. We check which channels fit your setup during the consultation." },
    ],
  },
  contracts: {
    heading: "Zoho Contracts: one place for every contract and renewal",
    paragraphs: [
      "Contracts spread across email threads and shared folders mean missed renewals and nobody sure which version was signed. Zoho Contracts keeps templates, clause libraries, approvals, signatures and expiry dates in one system.",
      "We set up your contract types and templates, approval steps by value or department, e-signature, and alerts before renewals and expiries. Contracts can be created from Zoho CRM deals, so sales and legal work from the same record.",
    ],
    points: ["Templates and approved clause libraries", "Approval workflows by contract type or value", "Built-in e-signature", "Renewal and expiry alerts", "Contracts linked to CRM deals and customers"],
    links: [{ href: "/zoho-products/sign", label: "Zoho Sign for digital signatures" }, L.crm, { href: "/solutions/real-estate-erp", label: "Zoho for real estate" }, L.auto],
    faqs: [
      { q: "Can we use our existing contract templates?", a: "Yes. We load your current templates and clauses into Zoho Contracts so the team keeps using wording your lawyers already approved." },
      { q: "Will we be reminded before a contract expires?", a: "Yes. Renewal and expiry alerts go to the contract owner ahead of the dates you choose." },
      { q: "Can contracts be signed electronically?", a: "Yes. Zoho Contracts includes e-signature, and every signature is recorded in an audit trail." },
    ],
  },
  forms: {
    heading: "Zoho Forms: data collected once, straight into your systems",
    paragraphs: [
      "Paper forms and generic online forms create retyping: someone copies the answers into a spreadsheet or CRM. Zoho Forms sends each submission straight into Zoho CRM, Books, People or Creator, with conditional logic so people only see the questions that apply to them.",
      "We build your lead, registration, application and inspection forms, set up approvals where needed, and connect them to the right Zoho app. Field teams can fill forms offline on mobile and sync when they are back online.",
    ],
    points: ["Lead, booking, application and survey forms", "Conditional logic and validation", "Submissions sent straight into Zoho apps", "Approvals and email notifications", "Offline forms for field teams"],
    links: [L.crm, { href: "/zoho-products/creator", label: "Zoho Creator custom apps" }, L.auto, L.started],
    faqs: [
      { q: "Can Zoho Forms create leads in Zoho CRM?", a: "Yes. Each submission can create or update a lead, contact or deal in Zoho CRM, with no copying by hand." },
      { q: "Can forms work without internet?", a: "Yes. The mobile app lets field staff fill in forms offline and submits them when the connection returns." },
      { q: "Can forms be in Arabic?", a: "Yes. Forms can be built in Arabic, English or both." },
    ],
  },
  campaigns: {
    heading: "Zoho Campaigns: email marketing that knows your customers",
    paragraphs: [
      "Generic email tools send the same message to everyone. Zoho Campaigns uses your Zoho CRM data, so you can email customers by what they bought, where they are in the pipeline, or how long since they last ordered, and see who opened, clicked and replied.",
      "We set up your sender domain properly for deliverability, sync lists and segments from Zoho CRM, build branded templates, and create automated journeys such as welcome series, follow-ups after a quote and win-back emails.",
    ],
    points: ["Lists and segments synced from Zoho CRM", "Branded templates in Arabic and English", "Automated journeys and follow-ups", "Sender domain set up for deliverability", "Open, click and bounce reports in the CRM"],
    links: [L.crm, { href: "/zoho-products/marketingplus", label: "Zoho Marketing Plus" }, L.auto, L.started],
    faqs: [
      { q: "Will our emails land in spam?", a: "Deliverability depends heavily on correct domain authentication (SPF, DKIM, DMARC) and clean lists. We set both up before the first campaign." },
      { q: "Can we email customers based on CRM data?", a: "Yes. Segments come from Zoho CRM fields, deals and activities, and engagement is written back to each contact." },
      { q: "Can campaigns run automatically?", a: "Yes. Journeys send the next email based on what each person did, such as opening, clicking or buying." },
    ],
  },
  social: {
    heading: "Zoho Social: plan, publish and reply from one place",
    paragraphs: [
      "Managing Facebook, Instagram, LinkedIn and X from separate apps means missed comments and no clear picture of what works. Zoho Social puts the publishing calendar, approvals, comments and mentions, and engagement reports in one place for the whole team.",
      "We connect your brand accounts, set up approval steps for posts, and link Zoho Social to Zoho CRM so a person who asks about prices in a comment can become a lead with one click.",
    ],
    points: ["One calendar for all your brand accounts", "Post approvals before publishing", "Comments and mentions in one inbox", "Leads created in Zoho CRM from social conversations", "Engagement reports by channel and post"],
    links: [L.crm, { href: "/zoho-products/campaigns", label: "Zoho Campaigns" }, { href: "/zoho-products/marketingplus", label: "Zoho Marketing Plus" }, L.started],
    faqs: [
      { q: "Which networks does Zoho Social support?", a: "The main business networks, including Facebook, Instagram, LinkedIn and X. We confirm the current list for your accounts during setup." },
      { q: "Can a manager approve posts before they go out?", a: "Yes. Posts can require approval, so drafts from the team are checked before publishing." },
      { q: "Can social comments become CRM leads?", a: "Yes. With Zoho CRM connected, a conversation can be turned into a lead or attached to an existing contact." },
    ],
  },

  // ---------------- Finance & Operations ----------------
  billing: {
    heading: "Zoho Billing for subscriptions and recurring invoices",
    paragraphs: [
      "If you charge customers monthly or yearly, for software, maintenance, memberships or rentals, chasing each invoice by hand does not scale. Zoho Billing creates recurring invoices, collects card payments automatically where a gateway is available, retries failed payments and reports recurring revenue.",
      "We set up your plans and add-ons, invoice templates, payment reminders and gateway, a self-service portal for customers, and the sync to Zoho Books so revenue and VAT land in your accounts correctly.",
    ],
    points: ["Plans, add-ons and recurring invoices", "Automatic payment collection and retries", "Customer self-service portal", "Revenue and churn reports", "Sync to Zoho Books with VAT"],
    links: [L.books, L.pay, L.booksLb, L.zatca],
    faqs: [
      { q: "Do we need Zoho Billing if we already use Zoho Books?", a: "Zoho Books can send recurring invoices. Zoho Billing adds subscription plans, automatic collection, dunning and subscription reports, which matter once recurring revenue is a big part of the business." },
      { q: "Which payment gateways work with Zoho Billing?", a: "It depends on your country and bank. We check which gateways can be used for your entity before setup." },
      { q: "Can customers manage their own subscriptions?", a: "Yes. The customer portal lets them see invoices, update payment details and change plans if you allow it." },
    ],
  },
  expense: {
    heading: "Zoho Expense: no more envelopes of receipts at month end",
    paragraphs: [
      "Paper receipts get lost and expense reports arrive late. With Zoho Expense, staff photograph receipts on their phone, the app reads the amount and date, and reports go through approval before they reach finance.",
      "We set up expense categories, policies and limits, approval steps by department or amount, multi-currency for travel, and the sync to Zoho Books so approved expenses post to the right accounts without retyping.",
    ],
    points: ["Receipt scanning on mobile", "Policies, limits and approval steps", "USD, LBP and foreign currencies", "Mileage and per-diem claims", "Approved expenses synced to Zoho Books"],
    links: [L.books, L.booksLb, { href: "/zoho-products/financeplus", label: "Zoho Finance Plus" }, L.started],
    faqs: [
      { q: "Can staff claim expenses in different currencies?", a: "Yes. Expenses can be recorded in the currency paid and converted for reporting." },
      { q: "Does Zoho Expense post to Zoho Books?", a: "Yes. Approved reports sync to Zoho Books against the right expense accounts." },
      { q: "Can managers approve from their phone?", a: "Yes. Approvals can be done in the mobile app." },
    ],
  },
  checkout: {
    heading: "Zoho Checkout: payment pages without a developer",
    paragraphs: [
      "Not every business needs a full online store. Zoho Checkout creates simple payment pages for deposits, event tickets, donations, courses or recurring fees, which you can share as a link on WhatsApp, email or social media.",
      "We create your payment pages, connect a supported gateway, and sync payments to Zoho Books so each one is recorded with the right customer and tax.",
    ],
    points: ["Payment pages for one-off or recurring payments", "Shareable links for WhatsApp and email", "Supported payment gateways", "Instant payment notifications", "Payments recorded in Zoho Books"],
    links: [L.pay, L.books, { href: "/zoho-products/billing", label: "Zoho Billing" }, L.started],
    faqs: [
      { q: "Do we need a website to use Zoho Checkout?", a: "No. Payment pages are hosted by Zoho and can be shared as links." },
      { q: "Which gateways can we use?", a: "Gateway availability depends on your country and bank. We confirm the options for your entity first." },
      { q: "Is Checkout the same as an online store?", a: "No. Checkout is for collecting payments. For a catalogue, cart and orders, Zoho Commerce is the better fit." },
    ],
  },
  commerce: {
    heading: "Zoho Commerce: an online store connected to stock and accounts",
    paragraphs: [
      "Many online stores run separately from the stock list and the accounts, so orders are re-entered and stock is wrong. Zoho Commerce is an online store built on Zoho Inventory and Zoho Books, so an order updates stock, creates the invoice and records the payment in one flow.",
      "We set up your catalogue, categories, delivery zones and payment options, design the storefront in your brand, and connect it to Inventory and Books. If you already sell on Shopify or WooCommerce, we can connect those to Zoho instead.",
    ],
    points: ["Branded storefront with your catalogue", "Stock updated with every order", "Invoices and payments recorded in Zoho Books", "Delivery zones and shipping rules", "Arabic and English product content"],
    links: [L.shop, L.inv, L.retail, L.pay],
    faqs: [
      { q: "Should we use Zoho Commerce or Shopify?", a: "If you want the store, stock and accounts in one Zoho system, Zoho Commerce is simpler. If you already run Shopify or WooCommerce, we can connect it to Zoho Inventory and Books instead." },
      { q: "Can the store be in Arabic?", a: "Yes. Product content and pages can be in Arabic, English or both." },
      { q: "Does stock update automatically?", a: "Yes. Orders reduce stock in Zoho Inventory, so the store and warehouse show the same numbers." },
    ],
  },
  inventory: {
    heading: "Zoho Inventory: one accurate view of stock across warehouses",
    paragraphs: [
      "When the stock list never matches the shelf, reorders become guesses and sales promise items you do not have. Zoho Inventory tracks stock by warehouse, item, batch and serial number, and updates with every purchase, sale and transfer.",
      "We set up your items and units, warehouses, reorder points, purchase and sales flows, and the links to Zoho Books, your POS and your online channels. Opening stock is imported and checked with you before go-live.",
    ],
    points: ["Multi-warehouse stock and transfers", "Batch, expiry and serial tracking", "Reorder points and purchase orders", "Sales orders, packing and shipping", "Synced with Zoho Books, POS and online stores"],
    links: [L.inv, L.dist, L.pos, L.shop],
    faqs: [
      { q: "Can Zoho Inventory track expiry dates?", a: "Yes. Batch tracking records expiry dates, which matters for food, pharma and cosmetics." },
      { q: "Does Zoho Inventory work with Zoho Books?", a: "Yes. Purchases, sales and stock values flow into Zoho Books, so accounting and stock agree." },
      { q: "Can we import our current stock list?", a: "Yes. We import items and opening quantities from Excel or your current system and check totals with you." },
    ],
  },
  practice: {
    heading: "Zoho Practice for accounting firms",
    paragraphs: [
      "Accounting firms manage many clients, deadlines and document requests at the same time. Zoho Practice organises client engagements, recurring tasks, deadlines and a client portal for exchanging documents, built to work alongside Zoho Books.",
      "Availability depends on country, so we first check whether Zoho Practice fits your firm's location. Where it does, we set up your clients, services, recurring work and portal; where it does not, we build the same workflow with Zoho Projects or Zoho Creator.",
    ],
    points: ["Client and engagement tracking", "Recurring tasks and deadlines", "Client portal for documents", "Team workload and capacity", "Works alongside Zoho Books client files"],
    links: [L.books, { href: "/zoho-products/projects", label: "Zoho Projects" }, { href: "/zoho-products/creator", label: "Zoho Creator custom apps" }, L.consult],
    faqs: [
      { q: "Is Zoho Practice available in our country?", a: "Zoho limits some products by country. We check availability for your firm first and suggest an alternative if needed." },
      { q: "Can clients upload documents themselves?", a: "Yes. The client portal lets them share documents and see requests from your team." },
      { q: "Does it replace our accounting software?", a: "No. Practice manages the firm's work. Clients' bookkeeping stays in Zoho Books or the system they use." },
    ],
  },
  financeplus: {
    heading: "Zoho Finance Plus: the whole finance back office in one suite",
    paragraphs: [
      "Finance Plus combines Zoho Books, Billing, Expense, Inventory, Checkout and related apps under one licence. For companies whose accounting, stock, subscriptions and staff expenses each live in a different tool, it brings them onto one set of numbers.",
      "We implement it in stages, usually Books first, then Inventory and Expense, with your chart of accounts, VAT, currencies and opening balances set up correctly from the start.",
    ],
    points: ["Books, Inventory, Billing and Expense together", "One chart of accounts and one set of reports", "VAT and multi-currency set up from day one", "Single admin console and users", "Staged rollout per department"],
    links: [L.booksLb, L.suites, L.erp, L.zatca],
    faqs: [
      { q: "When is Finance Plus better than Zoho Books alone?", a: "When you also need inventory, subscriptions or staff expenses. Finance Plus covers them under one licence and keeps the numbers connected." },
      { q: "Can it handle several companies?", a: "Yes. Each company has its own organisation with its own currency and tax rules." },
      { q: "Do you migrate our current accounting data?", a: "Yes. We migrate customers, suppliers, items and balances at an agreed cut-off date and check totals with you." },
    ],
  },
  invoice: {
    heading: "Zoho Invoice for freelancers and small service businesses",
    paragraphs: [
      "Zoho Invoice handles quotes, invoices, payment reminders and time billing for freelancers and very small businesses. It is a good start when you need professional invoices but not full accounting yet.",
      "We set up branded templates in Arabic and English, your services and tax, and reminders for unpaid invoices. When you need full accounting, moving to Zoho Books keeps your customers and history.",
    ],
    points: ["Quotes and invoices with your brand", "Automatic payment reminders", "Time and expense billing", "Customer portal", "A clear path to Zoho Books"],
    links: [L.books, L.booksLb, L.pay, L.started],
    faqs: [
      { q: "What is the difference between Zoho Invoice and Zoho Books?", a: "Zoho Invoice handles invoicing. Zoho Books is full accounting: bank reconciliation, chart of accounts, VAT reports and purchases." },
      { q: "Can invoices be bilingual?", a: "Yes. Templates can show Arabic and English." },
      { q: "Can we move to Zoho Books later?", a: "Yes. Customers and history can move to Zoho Books when you need full accounting." },
    ],
  },
  pos: {
    heading: "Zoho POS for shops that want the till, stock and accounts in sync",
    paragraphs: [
      "When the till and the stock list never agree, reorders become guesses. Zoho POS records counter sales and updates Zoho Inventory and Zoho Books, so every sale moves stock, VAT and takings into the same system.",
      "Zoho POS is available in a limited list of countries. Where it is available and fits your shop, we set it up; where it is not, we connect the POS you prefer to Zoho Inventory and Books instead.",
    ],
    points: ["Counter billing and receipts", "Stock updated in Zoho Inventory", "Sales and VAT posted to Zoho Books", "Customer and loyalty records", "Alternative POS connections where needed"],
    links: [{ href: "/solutions/pos-system-lebanon", label: "POS systems for Lebanon" }, L.pos, L.inv, L.retail],
    faqs: [
      { q: "Is Zoho POS available in Lebanon?", a: "Zoho limits POS by country. We check current availability for your entity; if it is not available, we connect another POS to Zoho." },
      { q: "Does every sale update stock?", a: "Yes. Sales reduce stock in Zoho Inventory and post to Zoho Books." },
      { q: "Can we use our existing POS?", a: "Often yes. We connect existing POS systems to Zoho through integrations." },
    ],
  },
};
