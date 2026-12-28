// One page per integration, under /integrations/. Plain language, and honest
// about limits: we name a provider only to say Zoho can connect to it, never
// to suggest a partnership. Where a connection depends on the other side
// offering an API, the page says so.
module.exports = [
  {
    slug: "whatsapp-zoho-integration",
    name: "WhatsApp",
    logo: "/images/integration-logos/whatsapp.svg",
    kicker: "WhatsApp",
    title: "WhatsApp and Zoho CRM integration",
    metaTitle: "WhatsApp Zoho CRM Integration in Lebanon | CSP4TECH",
    metaDescription: "Connect WhatsApp Business to Zoho CRM: every chat on the customer record, reminders and confirmations sent automatically, and leads captured from WhatsApp.",
    intro: [
      "In Lebanon and the Gulf, customers answer WhatsApp before they open an email. Most teams already sell and serve on WhatsApp, just from personal phones, with nothing saved anywhere the company can see.",
      "We connect the WhatsApp Business Platform to Zoho, so every conversation lands on the right customer, new chats become leads, and the reminders and confirmations your team sends by hand go out by themselves.",
    ],
    answerQ: "Can WhatsApp connect to Zoho CRM?",
    answer: "Yes. Zoho CRM, Zoho Desk and Zoho SalesIQ connect to the WhatsApp Business Platform. Chats are saved on the contact or lead, staff reply from inside Zoho, and automated messages use templates approved by Meta.",
    syncs: [
      { t: "Chats on the customer record", d: "Every message, in and out, is saved on the lead, contact or deal, so anyone picking up the account sees the full conversation." },
      { t: "New chats become leads", d: "A message from an unknown number creates a lead with the source marked as WhatsApp, assigned to the right person." },
      { t: "Automatic messages", d: "Booking reminders, order confirmations, payment reminders and 'ready to collect' messages are sent from workflows, using approved templates." },
      { t: "Shared team inbox", d: "One company number answered by several people, with chats assigned and nothing left unanswered when someone is off." },
      { t: "Campaigns to opted-in customers", d: "Offers and announcements to customers who agreed to receive them, with replies landing back in Zoho." },
    ],
    steps: [
      { t: "Business number and Meta account", d: "We help you set up or move a number to the WhatsApp Business Platform and verify your business with Meta." },
      { t: "Connect Zoho", d: "We connect the number to Zoho CRM, Desk or SalesIQ, depending on whether the chats are sales, support or both." },
      { t: "Templates", d: "We write the message templates for reminders and confirmations in Arabic and English, and submit them to Meta for approval." },
      { t: "Workflows and routing", d: "We decide which events send which message, and who gets each new chat." },
    ],
    useCases: ["healthcare", "beauty", "retail", "food-hospitality", "real-estate", "field-services"],
    apps: ["crm", "desk", "salesiq", "marketingplus"],
    limits: [
      "A number used on the normal WhatsApp Business app has to move to the WhatsApp Business Platform. Chat history on the phone does not come with it.",
      "Messages that start a conversation must use a template Meta has approved. Free text works only within 24 hours of the customer's last message.",
      "Meta charges per message, on top of Zoho. The price depends on the country, and since October 2026 replies are charged too. We explain the cost before you start.",
    ],
    faqs: [
      { q: "Can several staff use the same WhatsApp number?", a: "Yes. Once the number is on the WhatsApp Business Platform and connected to Zoho, several users can answer from Zoho, with chats assigned to each person." },
      { q: "Can we keep our current WhatsApp number?", a: "Usually yes. The number moves from the WhatsApp Business app to the Business Platform. The old chat history on the phone does not transfer, so we plan the switch for a quiet day." },
      { q: "Can we send messages in Arabic?", a: "Yes. Templates can be written in Arabic, English or both, and each customer can get messages in their own language." },
      { q: "Can WhatsApp leads from ads go into Zoho?", a: "Yes. Click-to-WhatsApp ads start a chat, and the chat creates a lead in Zoho with the source recorded, so you can see which ads bring real customers." },
      { q: "Is this the same as the WhatsApp Business app on a phone?", a: "No. The app works on one or a few phones and does not connect to other systems. The Business Platform is built for companies and is what Zoho connects to." },
    ],
  },
  {
    slug: "pos-zoho-integration",
    name: "POS systems",
    mark: "POS",
    kicker: "POS",
    title: "POS integration with Zoho Books, Inventory and CRM",
    metaTitle: "POS Integration with Zoho Books & Inventory | CSP4TECH",
    metaDescription: "Connect your point-of-sale system to Zoho: sales into Zoho Books, stock into Zoho Inventory and customers into Zoho CRM, without retyping receipts every night.",
    intro: [
      "Restaurants, cafés, shops and pharmacies sell through a POS, then someone retypes the day's totals into the accounts and counts stock by hand. The POS knows what sold; the accounts and the stock find out days later.",
      "We connect the POS to Zoho, so sales reach Zoho Books, stock moves in Zoho Inventory, and repeat customers are recognised in Zoho CRM. You keep the POS your cashiers know.",
    ],
    answerQ: "Can our POS send sales to Zoho?",
    answer: "Most modern POS systems can, through an API, a built-in connector or a daily export. We check what your POS offers, then send either every sale or a daily summary into Zoho Books and Inventory, and customers into Zoho CRM.",
    syncs: [
      { t: "Sales into the accounts", d: "Daily sales, payment methods, VAT and discounts posted to Zoho Books, per branch." },
      { t: "Stock that moves with sales", d: "Items sold reduce stock in Zoho Inventory, so reorder points and purchase orders work from real numbers." },
      { t: "Customers and loyalty", d: "Customers identified by phone number at the till are created or updated in Zoho CRM, with their purchases." },
      { t: "Products and prices", d: "Products and prices kept in one place and sent to the POS, where the POS allows it." },
      { t: "Cash and card reconciliation", d: "Cash, card and other payments per shift matched against what reached the bank." },
    ],
    steps: [
      { t: "Check the POS", d: "We look at what your POS can share: an API, a ready connector or a scheduled export." },
      { t: "Decide the detail", d: "Every receipt, or one summary per day and branch. Summaries are often enough for accounts; loyalty needs receipts." },
      { t: "Map items and accounts", d: "POS items, taxes and payment types are matched to Zoho items and accounts." },
      { t: "Build and reconcile", d: "We build the connection and run it side by side with your current process until the totals match." },
    ],
    useCases: ["food-hospitality", "retail", "beauty", "automotive"],
    apps: ["books", "inventory", "crm", "analytics"],
    limits: [
      "If a POS has no API and no export, the only option is a manual upload. We tell you that on the first call.",
      "Each POS is different, so the connection is built for yours. There is no single button that covers every system.",
    ],
    faqs: [
      { q: "Do we have to change our POS?", a: "No. In most cases we connect the POS you already use. We only suggest a change if your POS cannot share any data at all." },
      { q: "Can several branches feed one Zoho account?", a: "Yes. Each branch's sales are posted separately, so you see branches side by side and the group total." },
      { q: "Does stock update in real time?", a: "It depends on the POS. With an API it can be near real time; with exports it updates on the schedule the export runs, usually daily." },
      { q: "Will VAT be correct in Zoho Books?", a: "Yes, once tax codes are mapped. We check the VAT totals against the POS reports before going live." },
      { q: "Can we track loyalty points in Zoho?", a: "Yes, if the POS shares sales per customer. Points or visits are then counted on the customer record in Zoho CRM." },
    ],
  },
  {
    slug: "shopify-zoho-integration",
    name: "Shopify",
    logo: "/images/platform-logos/shopify.svg",
    kicker: "Shopify",
    title: "Shopify and Zoho integration",
    metaTitle: "Shopify Zoho Integration: CRM, Inventory & Books | CSP4TECH",
    metaDescription: "Connect Shopify to Zoho Inventory, Books and CRM: orders, stock, customers and invoices in one place, for online stores selling in Lebanon and the region.",
    intro: [
      "Online stores run on Shopify, but stock, wholesale orders, cash on delivery and accounts usually live somewhere else, kept in step by hand.",
      "We connect Shopify to Zoho so orders and customers flow in, stock stays the same in both places, and the accounts are built from the orders rather than retyped.",
    ],
    answerQ: "Does Zoho work with Shopify?",
    answer: "Yes. Zoho Inventory connects to Shopify natively for products, stock and orders, and Zoho CRM can receive Shopify customers and orders. Invoices and payments then flow into Zoho Books.",
    syncs: [
      { t: "Orders", d: "Shopify orders arrive in Zoho Inventory for packing and shipping, and in Zoho CRM on the customer." },
      { t: "Stock in both places", d: "Stock sold in the shop, on Shopify or to wholesale customers stays the same everywhere." },
      { t: "Customers", d: "Shopify customers become contacts in Zoho CRM, with their order history for follow-ups and campaigns." },
      { t: "Accounts", d: "Sales, refunds and payouts post to Zoho Books, including cash on delivery collected by couriers." },
      { t: "Abandoned carts and follow-ups", d: "Shoppers who did not finish an order can be followed up from Zoho, by email or WhatsApp." },
    ],
    steps: [
      { t: "Review the store", d: "Products, variants, warehouses and how you ship and collect payment today." },
      { t: "Connect Inventory", d: "We connect Shopify to Zoho Inventory and decide which side is the master for products and stock." },
      { t: "Add CRM and Books", d: "Customers and orders into Zoho CRM, money into Zoho Books." },
      { t: "Test real orders", d: "We run test and real orders through the whole flow before switching off any manual work." },
    ],
    useCases: ["retail", "beauty", "food-hospitality", "education"],
    apps: ["inventory", "books", "crm", "commerce"],
    limits: [
      "Very custom Shopify apps or checkout changes may need extra work to carry their data across.",
      "Products should be set up in one place only. Editing them in both Shopify and Zoho causes conflicts.",
    ],
    faqs: [
      { q: "Should we move from Shopify to Zoho Commerce?", a: "Not necessarily. If Shopify works for you, keep it and connect it. Zoho Commerce makes sense mainly for new stores or very simple catalogues." },
      { q: "Can we sell in a shop and on Shopify from the same stock?", a: "Yes. Zoho Inventory holds the stock, and both the shop and Shopify sell from it." },
      { q: "How is cash on delivery handled?", a: "Orders are marked unpaid until the courier hands over the cash, then the payment is recorded in Zoho Books against each order." },
      { q: "Can wholesale and online orders use different prices?", a: "Yes. Wholesale customers get their own price list in Zoho, while Shopify keeps the online prices." },
      { q: "Do you also build Shopify stores?", a: "Yes. We build and connect Shopify stores as part of our e-commerce work." },
    ],
  },
  {
    slug: "payment-gateway-zoho-integration",
    name: "Payment gateways",
    mark: "Pay",
    kicker: "Payments",
    title: "Online payments in Zoho: payment links and gateways",
    metaTitle: "Payment Gateway Integration with Zoho Books | CSP4TECH",
    metaDescription: "Let customers pay Zoho invoices online: payment links, card payments and automatic reconciliation in Zoho Books, using gateways available in your country.",
    intro: [
      "An invoice that can be paid with one tap gets paid faster than one that waits for a bank transfer. Yet many businesses still send PDFs and chase payments by phone.",
      "We connect a payment gateway to Zoho Books, Billing or Checkout, so every invoice carries a pay-now link, and payments are recorded and matched automatically.",
    ],
    answerQ: "Can customers pay Zoho invoices online?",
    answer: "Yes. Zoho Books, Zoho Billing and Zoho Checkout connect to several payment gateways, depending on your country. Customers pay from the invoice link and the payment is recorded against the invoice. For local gateways without a ready connector, we connect through their API where they offer one.",
    syncs: [
      { t: "Pay-now links on invoices", d: "Every invoice and reminder carries a link to pay by card." },
      { t: "Automatic recording", d: "Payments are recorded against the right invoice, so nobody types them in." },
      { t: "Deposits and installments", d: "Deposits, installment plans and recurring payments for memberships or subscriptions." },
      { t: "Payment pages", d: "Simple payment pages for events, courses or donations, built with Zoho Checkout." },
      { t: "Reconciliation", d: "Gateway payouts matched to the payments they contain in Zoho Books." },
    ],
    steps: [
      { t: "Pick the gateway", d: "We check which gateways are available for a business registered in your country and which Zoho connects to." },
      { t: "Merchant account", d: "You open the merchant account with the gateway or your bank; we help with what Zoho needs from it." },
      { t: "Connect and test", d: "We connect the gateway, run test payments and check how payouts are recorded." },
      { t: "Turn it on", d: "Pay-now links go on invoices, reminders and payment pages." },
    ],
    useCases: ["education", "fitness", "professional-services", "technology", "non-profit"],
    apps: ["books", "billing", "checkout", "crm"],
    limits: [
      "Gateway availability depends on where your business is registered. Some international gateways do not accept businesses in Lebanon.",
      "The gateway charges its own fees. We do not set or receive them.",
    ],
    faqs: [
      { q: "Which gateways can we use in Lebanon?", a: "It changes over time and depends on your bank and company registration. We check the current options with you before choosing." },
      { q: "Can customers pay in installments?", a: "Yes. Installment plans can be set up as scheduled invoices, each with its own payment link." },
      { q: "Can we take deposits for bookings?", a: "Yes. A deposit invoice or payment link is sent when the booking is made, and the balance is invoiced later." },
      { q: "Is card data stored in Zoho?", a: "No. Card details are entered on the gateway's secure page. Zoho receives only the payment result." },
      { q: "Can donations be paid online?", a: "Yes. A Zoho Checkout page takes one-time or recurring donations and sends a receipt automatically." },
    ],
  },
  {
    slug: "google-workspace-microsoft-365-zoho",
    name: "Google Workspace & Microsoft 365",
    mark: "G+M",
    kicker: "Google & Microsoft",
    title: "Zoho with Google Workspace and Microsoft 365",
    metaTitle: "Zoho CRM with Gmail, Outlook & Microsoft 365 | CSP4TECH",
    metaDescription: "Use Zoho CRM from Gmail and Outlook: emails on the customer record, calendars in sync, files from Google Drive or OneDrive, and Microsoft Teams notifications.",
    intro: [
      "Most teams live in Gmail or Outlook all day. If the CRM sits in another tab, emails never reach it and the customer history stays in someone's inbox.",
      "We connect Zoho CRM to Google Workspace or Microsoft 365, so emails, meetings and files land on the customer record without anyone copying them.",
    ],
    answerQ: "Does Zoho CRM work with Gmail and Outlook?",
    answer: "Yes. Zoho CRM has add-ins for Gmail and Outlook, syncs with Google and Microsoft calendars and contacts, and links files from Google Drive or OneDrive. Microsoft Teams can receive CRM notifications.",
    syncs: [
      { t: "Email on the record", d: "Emails with customers are saved on the lead, contact or deal, sent from Gmail or Outlook." },
      { t: "CRM inside the inbox", d: "See the customer's deals and tasks next to their email, and create leads without leaving the inbox." },
      { t: "Calendars and meetings", d: "Meetings booked in Zoho appear in Google or Outlook calendars, and the other way round." },
      { t: "Files", d: "Proposals and contracts in Google Drive or OneDrive linked to the deal." },
      { t: "Teams notifications", d: "Deal won, big lead arrived or ticket escalated, posted to a Teams channel." },
    ],
    steps: [
      { t: "Choose what syncs", d: "Emails, calendars, contacts and files: we agree what should flow and in which direction." },
      { t: "Install add-ins", d: "We install the Gmail or Outlook add-in for the users who need it." },
      { t: "Privacy rules", d: "We set which emails are shared with the team and which stay private." },
      { t: "Train the team", d: "A short session on using Zoho from the inbox." },
    ],
    useCases: ["professional-services", "real-estate", "technology", "finance"],
    apps: ["crm", "mail", "workplace", "bookings"],
    limits: [
      "Some sync options depend on your Google or Microsoft plan and admin settings.",
      "Personal emails should be kept out of the CRM. We set filters so they are.",
    ],
    faqs: [
      { q: "Do we have to switch to Zoho Mail?", a: "No. Zoho CRM works with Gmail and Outlook. Zoho Mail is an option if you want everything in Zoho, not a requirement." },
      { q: "Can other staff read my emails?", a: "Only the emails you choose to share. Email sharing can be set per user, so private emails stay private." },
      { q: "Do calendars sync both ways?", a: "Yes. Meetings created in Zoho CRM appear in your Google or Outlook calendar, and the other way round." },
      { q: "Can we attach Google Drive files to deals?", a: "Yes. Files can be linked from Google Drive or OneDrive to records in Zoho CRM." },
      { q: "Does it work with Microsoft Teams?", a: "Yes. Zoho CRM can send notifications to Teams channels, and Zoho apps can be opened from inside Teams. The Microsoft 365 integration and Outlook integration cover email, calendar, OneDrive and Teams." },
    ],
  },
  {
    slug: "telephony-zoho-integration",
    name: "Phone systems",
    mark: "Tel",
    kicker: "Telephony",
    title: "Phone system and call centre integration with Zoho CRM",
    metaTitle: "Phone System & VoIP Integration with Zoho CRM | CSP4TECH",
    metaDescription: "Connect your phone system to Zoho CRM: click to call, the caller's record on screen when the phone rings, and every call logged, with recordings where allowed.",
    intro: [
      "Sales and support teams spend the day on the phone, but the CRM rarely knows. Calls are not logged, missed calls are not returned, and nobody knows who the caller is until they explain again.",
      "We connect your phone system to Zoho CRM, so the caller's record opens when the phone rings, calls are logged automatically and missed calls become tasks.",
    ],
    answerQ: "Can Zoho CRM connect to our phone system?",
    answer: "Often, yes. Zoho CRM's PhoneBridge connects to many cloud phone and VoIP providers, and others can be connected through their API. Calls are logged on the record, staff can click to call, and the caller's details appear when the phone rings.",
    syncs: [
      { t: "Caller pop-up", d: "When the phone rings, the caller's record opens in Zoho CRM, with open deals and tickets." },
      { t: "Click to call", d: "Staff call a lead or customer with one click from Zoho." },
      { t: "Calls logged", d: "Every call is saved with its time, duration and outcome, plus the recording where your system and the law allow." },
      { t: "Missed calls", d: "Missed calls become call-back tasks for the right person." },
      { t: "Call reports", d: "Calls per agent, answer rates and call outcomes on the dashboard." },
    ],
    steps: [
      { t: "Check your phone system", d: "We check whether your provider is supported by PhoneBridge or offers an API." },
      { t: "Map users and lines", d: "Each extension is linked to a Zoho user, and lines to teams." },
      { t: "Set call rules", d: "What gets logged, what happens on missed calls and which calls are recorded." },
      { t: "Train the team", d: "Short sessions on calling and logging from Zoho." },
    ],
    useCases: ["real-estate", "automotive", "finance", "technology", "field-services"],
    apps: ["crm", "desk", "analytics"],
    limits: [
      "Older on-premise phone systems may not have any way to connect. In that case we suggest a cloud phone provider or a simple manual call log.",
      "Recording calls has legal rules that differ by country. Recording is your decision, and we only switch it on where you have confirmed it is allowed.",
    ],
    faqs: [
      { q: "Which phone providers work with Zoho CRM?", a: "Zoho CRM's PhoneBridge supports many cloud and VoIP providers. We check yours on the discovery call; if it is not supported directly, we look at its API." },
      { q: "Can we see who is calling before we answer?", a: "Yes. The caller's record pops up in Zoho CRM as the phone rings, if their number is in the CRM." },
      { q: "Are call recordings saved in Zoho?", a: "Where your phone system records calls, the recording can be linked to the call in Zoho CRM." },
      { q: "Can missed calls be followed up automatically?", a: "Yes. A missed call creates a call-back task for the right person." },
      { q: "Does it work with Zoho Desk for support lines?", a: "Yes. Zoho Desk also connects to telephony, so support calls become tickets." },
    ],
  },
  {
    slug: "zoho-api-integration",
    name: "Custom API",
    mark: "API",
    kicker: "Custom API",
    title: "Custom API integration with Zoho",
    metaTitle: "Zoho API Integration & Custom Connectors | CSP4TECH",
    metaDescription: "Connect Zoho to the systems it has no ready connector for: core systems, local apps, banks, portals and in-house software, through APIs, webhooks and Zoho Flow.",
    intro: [
      "Every business has one system nobody can replace: an industry tool, a bank portal, an in-house app or an old database. If Zoho cannot talk to it, staff become the integration, copying data by hand.",
      "We connect Zoho to those systems through their APIs, so data moves on its own, with checks, logs and alerts when something fails.",
    ],
    answerQ: "Can Zoho connect to systems without a ready connector?",
    answer: "Yes, if the other system offers an API, webhooks, a database we can read or at least scheduled files. Zoho provides APIs, webhooks, Deluge functions, Zoho Flow and Zoho Catalyst, so we pick the simplest option that is reliable.",
    syncs: [
      { t: "Two-way sync", d: "Records created or changed in either system kept the same, with a clear rule for which side wins." },
      { t: "Event triggers", d: "Something happens in one system, such as a deal won or an order shipped, and the other system reacts." },
      { t: "Scheduled imports", d: "Files from systems without an API picked up and imported on schedule." },
      { t: "Error alerts", d: "Failed syncs logged and reported to a named person, not silently lost." },
      { t: "Documented", d: "Every integration comes with a short document describing what moves, when and how." },
    ],
    steps: [
      { t: "Map the data", d: "Which records move, in which direction, how often and who owns them." },
      { t: "Check the other side", d: "We review the other system's API or files and test access." },
      { t: "Build", d: "With Zoho Flow for simple cases, Deluge or Catalyst for complex ones." },
      { t: "Monitor", d: "Logs and alerts so problems are seen the day they happen." },
    ],
    useCases: ["finance", "manufacturing", "logistics", "healthcare", "technology"],
    apps: ["crm", "creator", "catalyst", "analytics"],
    limits: [
      "A system with no API, no database access and no export cannot be connected reliably. We will say so rather than build something fragile.",
      "Some vendors charge for API access, or limit how many calls you can make. We check this before building.",
    ],
    faqs: [
      { q: "What is Zoho Flow?", a: "Zoho Flow is Zoho's tool for connecting apps without heavy coding. It suits simple, common connections. More complex ones are built with Deluge or Zoho Catalyst." },
      { q: "What if the other system has no API?", a: "If it can export files on a schedule, we import those. If it cannot share data at all, we tell you plainly that it cannot be connected." },
      { q: "Who maintains the integration after go-live?", a: "We can, or your own team can, using the documentation we hand over. We agree this before we build." },
      { q: "Can you connect Zoho to our core banking or hospital system?", a: "Often yes, if the vendor provides an API or database access. The vendor's rules and your IT team's approval come first." },
      { q: "Will an integration slow down Zoho?", a: "No, when built properly. We use limits, queues and schedules so integrations run in the background." },
    ],
  },
];

// Extra questions from the December 2026 keyword study.
const extra = {
  "shopify-zoho-integration": [
    { q: "Does Zoho integrate with Amazon too?", a: "Zoho Inventory offers an Amazon integration in supported marketplaces, so orders and stock sync like Shopify. We check your marketplace region first." },
  ],
  "google-workspace-microsoft-365-zoho": [
    { q: "Can Zoho CRM connect to Google Ads?", a: "Yes. Zoho CRM's Google Ads integration shows which campaigns and keywords bring leads and deals, not just clicks." },
    { q: "Can we migrate email from Google Workspace to Zoho Mail?", a: "Yes, if you want everything in Zoho. Mailboxes and folders can be migrated to Zoho Mail. Many companies keep Gmail or Outlook and connect them instead." },
  ],
  "telephony-zoho-integration": [
    { q: "Can Zoho CRM use Twilio for calls and SMS?", a: "Yes. Twilio connects to Zoho CRM for calls and SMS, through Zoho's telephony and SMS integrations." },
  ],
  "zoho-api-integration": [
    { q: "Can Zoho connect to Slack, Zapier or Make?", a: "Yes. Zoho CRM has a Slack integration, and Zoho apps are available on Zapier and Make for quick connections. For anything business-critical we prefer Zoho Flow or a direct API integration we can monitor." },
    { q: "Can Zoho CRM integrate with SAP?", a: "Yes, where SAP exposes an API, such as the Service Layer in SAP Business One. We scope which records sync in each direction first." },
  ],
  "payment-gateway-zoho-integration": [
    { q: "Do you handle Zoho payment gateway integration in Saudi Arabia?", a: "Yes. We connect Saudi payment gateways, including ones that accept mada cards, to Zoho invoices where the gateway supports it." },
  ],
};
module.exports.forEach((i) => {
  if (extra[i.slug]) i.faqs = [...i.faqs, ...extra[i.slug]];
});

// More FAQs for the integration pages (Dec 2026, data/moduleContent.js).
{
  const mc = require("./moduleContent");
  module.exports.forEach((i) => {
    if (mc[i.slug] && mc[i.slug].faqs) i.faqs = [...i.faqs, ...mc[i.slug].faqs];
  });
}
