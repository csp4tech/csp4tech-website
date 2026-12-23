// Extra depth for the thinner module pages (Dec 2026): how the app is used
// day to day, what changes for the business, regional notes and more FAQs.
// Keyed by Zoho product slug (products.js) or integration slug
// (integrationPages.js). Facts only: no client numbers, no CSP4TECH prices.

module.exports = {
  desk: {
    flowHeading: "How a support request moves through Zoho Desk",
    flow: [
      { t: "It arrives", d: "A customer emails, sends a WhatsApp message, calls or fills the web form. Each one becomes a ticket with the customer's history attached." },
      { t: "It is assigned", d: "Rules send the ticket to the right department and agent by product, language, branch or workload, with a due time based on your SLA." },
      { t: "It is answered", d: "The agent replies from one screen, using saved replies and knowledge base articles. Escalation rules alert a manager before the SLA is missed." },
      { t: "It is closed and rated", d: "The customer gets a short satisfaction survey. Ratings and response times feed the reports managers check every week." },
    ],
    gains: [
      { t: "No request depends on memory", d: "Every message has an owner and a due time, so nothing sits unread in a personal inbox or a WhatsApp group." },
      { t: "Customers stop repeating themselves", d: "Agents see previous tickets, orders and deals from Zoho CRM before they reply." },
      { t: "Managers see the real workload", d: "Open, overdue and escalated tickets per agent and channel, live, rather than a guess at the weekly meeting." },
      { t: "Common questions answer themselves", d: "A help centre in Arabic and English, and Zia suggesting articles, take the repeat questions off the team." },
    ],
    regional: [
      { t: "Lebanon", d: "WhatsApp is usually the busiest channel, so we set it up first, with clear hand-over between branches." },
      { t: "Saudi Arabia and the Gulf", d: "Arabic help centre, business hours per country and SLAs that respect the local weekend." },
      { t: "Several brands", d: "One Desk account can run separate departments and help centres for each brand or company." },
    ],
    faqs: [
      { q: "Can Zoho Desk handle complaints by phone as well as email?", a: "Yes. With a telephony integration, calls create or update tickets, and the caller's record opens when the phone rings." },
      { q: "Can customers follow their tickets online?", a: "Yes. The help centre lets customers log in, see their tickets and reply, in Arabic or English." },
      { q: "How is Zoho Desk different from the cases module in Zoho CRM?", a: "CRM cases are fine for a few requests. Zoho Desk adds SLAs, channels, a help centre, agent workloads and satisfaction ratings, which matter once support is a real team." },
    ],
  },
  campaigns: {
    flowHeading: "How a campaign runs in Zoho Campaigns",
    flow: [
      { t: "Pick the audience", d: "Lists and segments come straight from Zoho CRM, for example customers who bought in the last 6 months in Beirut." },
      { t: "Build the email", d: "Drag-and-drop templates in your brand colours, written in Arabic or English, with the contact's name and details merged in." },
      { t: "Send or automate", d: "Send once, schedule, test two subject lines, or run a series that reacts to opens, clicks and sign-ups." },
      { t: "Measure and follow up", d: "Opens, clicks and unsubscribes per campaign; interested contacts go back to Zoho CRM as leads or tasks for sales." },
    ],
    gains: [
      { t: "One clean list", d: "No more exporting Excel sheets to an outside tool. The CRM is the list, and unsubscribes sync back." },
      { t: "Sales knows who is interested", d: "Contacts who click a campaign show up in CRM with the activity, ready for a call." },
      { t: "Automated nurturing", d: "Welcome, reminder and re-engagement series run on their own once they are set up." },
      { t: "Better delivery", d: "Authenticated sending domains and bounce handling keep your emails out of spam folders." },
    ],
    regional: [
      { t: "Lebanon", d: "Bilingual campaigns, and lists split by language so each contact gets the right version." },
      { t: "Gulf", d: "Send times set per country, and Arabic subject lines that display correctly on phones." },
      { t: "Consent", d: "Sign-up forms with double opt-in where needed, and a clear unsubscribe link on every email." },
    ],
    faqs: [
      { q: "Can Zoho Campaigns send SMS too?", a: "Yes, through SMS credits and supported providers, alongside email." },
      { q: "Do we need Zoho CRM to use Zoho Campaigns?", a: "No, but most of the value comes from the sync: segments built on CRM data and campaign activity flowing back to sales." },
      { q: "What is the difference with Zoho Marketing Automation?", a: "Zoho Campaigns is email and SMS marketing. Marketing Automation adds lead scoring, web tracking and multi-channel journeys for larger marketing teams." },
    ],
  },
  salesiq: {
    flowHeading: "How a website visitor becomes a lead with Zoho SalesIQ",
    flow: [
      { t: "The visitor arrives", d: "SalesIQ shows who is on the site, which pages they view and whether they visited before." },
      { t: "A chat starts", d: "The visitor clicks the chat, or a trigger opens it on a pricing page. After hours a chatbot takes over." },
      { t: "Details are captured", d: "Name, phone and the question are saved. The chat and the visit history go to Zoho CRM as a lead or contact." },
      { t: "Sales follows up", d: "The lead is assigned to the right person, who sees the full chat before calling back." },
    ],
    gains: [
      { t: "Faster first answer", d: "Visitors get a reply while they are still on the page, instead of a form that is answered tomorrow." },
      { t: "Leads with context", d: "Every lead arrives with the chat and the pages viewed, so the first call is not a cold one." },
      { t: "Cover after hours", d: "A codeless chatbot answers common questions and books call-backs at night and on weekends." },
      { t: "One inbox for messages", d: "SalesIQ can bring website chat and messaging apps such as WhatsApp into one place for the team." },
    ],
    regional: [
      { t: "Lebanon", d: "Chat in Arabic or English, with the visitor's language detected and routed to the right agent." },
      { t: "Gulf", d: "Working hours per country so the right team answers, and the bot covers the rest." },
      { t: "Mobile visitors", d: "Most visitors in the region browse on a phone, so the chat window is tested on mobile first." },
    ],
    faqs: [
      { q: "Does the chat slow down our website?", a: "The widget loads separately from the page, so the effect on speed is small. We check page speed before and after." },
      { q: "Can the chatbot hand over to a person?", a: "Yes. When the bot cannot answer, it passes the chat to an available agent or takes contact details for a call-back." },
      { q: "Can we see chat history in Zoho CRM?", a: "Yes. Chats are attached to the lead or contact, so anyone in sales can read them." },
    ],
  },
  sign: {
    flowHeading: "How a document gets signed with Zoho Sign",
    flow: [
      { t: "Prepare", d: "Start from a template, such as a lease or a sales contract, or send the quote straight from Zoho CRM with the details filled in." },
      { t: "Send", d: "Add signers in order, choose where each one signs, and send by email. Reminders go out automatically." },
      { t: "Sign", d: "Signers open the link on a phone or computer and sign in a few clicks, with no account needed." },
      { t: "Store", d: "The signed copy and a full audit trail are saved, and attached back to the deal or contact in Zoho CRM." },
    ],
    gains: [
      { t: "Days become hours", d: "No printing, scanning or couriers between offices and countries." },
      { t: "Everyone sees the status", d: "Sent, viewed, signed or declined, for every document, without phone calls." },
      { t: "Fewer errors", d: "Templates fill names, amounts and dates from CRM, so contracts match what was agreed." },
      { t: "A record you can prove", d: "Each signature has a timestamp and audit trail stored with the document." },
    ],
    regional: [
      { t: "Lebanon", d: "Electronic signatures are recognised under Lebanon's electronic transactions law (Law 81 of 2018)." },
      { t: "UAE and Saudi Arabia", d: "Both have electronic transactions laws that recognise e-signatures for most business documents." },
      { t: "Check the exceptions", d: "Some documents, such as property deeds or notarised papers, still need wet ink. Your lawyer confirms which ones." },
    ],
    faqs: [
      { q: "Is an electronic signature legally valid?", a: "For most commercial documents in Lebanon, the UAE and Saudi Arabia, yes. Certain documents still need a handwritten or notarised signature, so check with your lawyer. We do not give legal advice." },
      { q: "Do signers need a Zoho account?", a: "No. They receive a link by email and sign in their browser." },
      { q: "Can documents be signed in Arabic?", a: "Yes. The document can be in Arabic or English; Zoho Sign places the signature fields wherever you choose." },
    ],
  },
  expense: {
    flowHeading: "How an expense moves through Zoho Expense",
    flow: [
      { t: "Snap the receipt", d: "The employee photographs the receipt in the app. Zoho Expense reads the amount, date and merchant." },
      { t: "Check the policy", d: "Limits per category, per trip or per role are checked automatically, and anything over is flagged." },
      { t: "Approve", d: "The report goes to the manager, then finance if needed. Approvers can do it from their phone." },
      { t: "Reimburse and record", d: "Approved expenses are reimbursed and posted to Zoho Books against the right accounts and projects." },
    ],
    gains: [
      { t: "No more envelopes of receipts", d: "Receipts are captured the day they are spent, not found at month end." },
      { t: "Rules applied every time", d: "Policy checks happen before approval, not after the money is spent." },
      { t: "Faster month-end close", d: "Expenses arrive in Zoho Books already categorised, with the receipt attached." },
      { t: "Spending you can see", d: "Spend by employee, department, project and category, live." },
    ],
    regional: [
      { t: "Lebanon", d: "Expenses in US dollars or Lebanese pounds, converted at the rate you set, with receipts kept for the auditor." },
      { t: "Gulf", d: "VAT captured on receipts where it applies, for staff travelling between countries." },
      { t: "Advances", d: "Cash advances to staff tracked and settled against their expense reports." },
    ],
    faqs: [
      { q: "Can employees submit expenses offline?", a: "Yes. The mobile app captures receipts offline and uploads them when the phone reconnects." },
      { q: "Does Zoho Expense work with Zoho Books?", a: "Yes. Approved expenses and reimbursements post to Zoho Books automatically." },
      { q: "Can we track mileage?", a: "Yes. Staff log trips by distance or GPS, and the rate per km is applied automatically." },
    ],
  },
  projects: {
    flowHeading: "How a project runs in Zoho Projects",
    flow: [
      { t: "Plan", d: "Create the project from a template with its milestones, task lists and owners, and see the timeline on a Gantt chart." },
      { t: "Assign", d: "Tasks go to people with due dates and dependencies, so the next task starts when the previous one finishes." },
      { t: "Track", d: "The team logs hours and updates progress. Issues and client questions are recorded in the same project." },
      { t: "Bill and review", d: "Timesheets can be invoiced in Zoho Books, and reports show budget, hours and progress per project." },
    ],
    gains: [
      { t: "One view of all projects", d: "Status, overdue tasks and workload across every project, without chasing updates." },
      { t: "Deadlines that hold", d: "Dependencies and reminders show early when a task is slipping." },
      { t: "Hours that become invoices", d: "Billable time flows to invoicing, so work done is work billed." },
      { t: "Clients kept informed", d: "Client users can see the progress you choose to share, which cuts status calls." },
    ],
    regional: [
      { t: "Lebanon", d: "Common in contracting, fit-out, agencies and consultancies managing several clients at once." },
      { t: "Gulf", d: "Teams split across countries working on the same project, with hours tracked per country." },
      { t: "Arabic and English", d: "Task names and client updates can be in either language." },
    ],
    faqs: [
      { q: "Can Zoho Projects show a Gantt chart?", a: "Yes. Gantt charts show tasks, dependencies and milestones, and you can move dates by dragging." },
      { q: "Can we invoice from timesheets?", a: "Yes. Approved timesheets can be pushed to Zoho Books and invoiced to the client." },
      { q: "Can clients log in?", a: "Yes. You can add client users with limited access to the projects and tasks you choose." },
    ],
  },
  recruit: {
    flowHeading: "How hiring works in Zoho Recruit",
    flow: [
      { t: "Open the job", d: "Create the job opening with its requirements and publish it to your careers page and job boards." },
      { t: "Collect candidates", d: "Applications and CVs arrive in one place. CVs are read and turned into candidate records automatically." },
      { t: "Screen and interview", d: "Shortlist, schedule interviews with hiring managers and collect their feedback in the candidate record." },
      { t: "Offer and hand over", d: "Send the offer letter, and once it is accepted, pass the new hire to Zoho People for onboarding." },
    ],
    gains: [
      { t: "No CVs lost in inboxes", d: "Every applicant is in one database you can search again for the next role." },
      { t: "Faster decisions", d: "Hiring managers see candidates and give feedback in the system instead of email threads." },
      { t: "A better candidate experience", d: "Automatic acknowledgements, interview invites and status updates." },
      { t: "Hiring you can measure", d: "Time to hire, source of hire and pipeline per job opening." },
    ],
    regional: [
      { t: "Lebanon", d: "Large volumes of applications per role; screening questions and filters save the HR team days." },
      { t: "Saudi Arabia and the Gulf", d: "Fields for nationality and visa status where your hiring rules need them, set up with your HR team." },
      { t: "Agencies", d: "A staffing edition for recruitment agencies, with clients and placements." },
    ],
    faqs: [
      { q: "Can Zoho Recruit publish to LinkedIn and job boards?", a: "Yes, to many job boards and your own careers page. Which boards are available depends on the country and your plan." },
      { q: "Does it work with Zoho People?", a: "Yes. Hired candidates can be moved to Zoho People to start onboarding." },
      { q: "Can hiring managers use it without training?", a: "Mostly. They only need to review candidates and leave feedback, which takes a short session." },
    ],
  },
  fsm: {
    flowHeading: "How a job runs in Zoho FSM",
    flow: [
      { t: "Request", d: "A customer calls, emails or books online. The request becomes a work order with the customer's site and equipment." },
      { t: "Schedule", d: "The dispatcher sees technicians on a calendar and map, and assigns the job by skill, location and availability." },
      { t: "Do the job", d: "The technician gets the job on the mobile app, works even offline, records parts used and collects the customer's signature." },
      { t: "Invoice", d: "The service report goes to the customer, and the invoice is created, with Zoho Books keeping the accounts." },
    ],
    gains: [
      { t: "Fewer wasted trips", d: "Jobs are planned by area and skill, and technicians arrive with the right parts." },
      { t: "Proof of every visit", d: "Photos, notes and signatures are saved on the work order." },
      { t: "Faster billing", d: "Jobs are invoiced the same day instead of from paper job cards at month end." },
      { t: "Maintenance that happens", d: "Contract visits are scheduled automatically so they are not forgotten." },
    ],
    regional: [
      { t: "Lebanon", d: "Common for AC, elevator, solar, security and appliance service companies with teams on the road." },
      { t: "Gulf", d: "Larger technician teams across cities, with dispatch from one office." },
      { t: "Weak signal", d: "The technician app works offline and syncs when the phone reconnects." },
    ],
    faqs: [
      { q: "Does the technician app work without internet?", a: "Yes. Technicians can view and update jobs offline; changes sync when they are back online." },
      { q: "Can Zoho FSM connect to Zoho CRM and Books?", a: "Yes. Customers come from CRM, and estimates and invoices connect to Zoho Books." },
      { q: "Can we manage maintenance contracts?", a: "Yes. Maintenance plans create the visits automatically for each customer asset." },
    ],
  },
  analytics: {
    flowHeading: "How Zoho Analytics turns data into a daily dashboard",
    flow: [
      { t: "Connect", d: "Zoho CRM, Books, Inventory and other apps connect directly; Excel files and databases can be added too." },
      { t: "Combine", d: "Data from different apps is joined, so sales, stock and cash can sit in the same report." },
      { t: "Build", d: "We build the dashboards each role needs: management, sales, finance and operations." },
      { t: "Share", d: "Dashboards refresh automatically and can be emailed on a schedule or opened on the mobile app." },
    ],
    gains: [
      { t: "One version of the truth", d: "Everyone reads the same numbers, instead of separate Excel sheets." },
      { t: "No more manual reports", d: "Reports that took a day each month update by themselves." },
      { t: "Questions answered fast", d: "Ask Zia lets managers type a question and get a chart back." },
      { t: "Problems spotted early", d: "Alerts when a number crosses a line, such as margin below target or stock running out." },
    ],
    regional: [
      { t: "Lebanon", d: "Reports in US dollars and Lebanese pounds side by side, using the rates stored in Zoho Books." },
      { t: "Groups in several countries", d: "One dashboard across Lebanese, Saudi and UAE companies, each in its own currency and a group total." },
      { t: "Owners on the move", d: "The management dashboard is designed to read well on a phone." },
    ],
    faqs: [
      { q: "Can Zoho Analytics combine CRM and Books data?", a: "Yes. That is one of its main uses: for example, deals from CRM next to invoices and payments from Books." },
      { q: "How often does the data refresh?", a: "It depends on the source and plan; Zoho apps usually sync several times a day, and some in near real time." },
      { q: "Can we use our existing Excel reports?", a: "Yes. We rebuild them as live reports, and you can still upload Excel files where a source has no connector." },
    ],
  },

  // Integration pages
  "telephony-zoho-integration": {
    regional: [
      { t: "Lebanon", d: "We work with your existing cloud phone or VoIP provider where it has a Zoho connector or an API." },
      { t: "Gulf", d: "Call centres across countries logging every call in the same Zoho CRM." },
      { t: "Recordings", d: "Recording rules follow your provider's settings and the privacy rules in each country." },
    ],
    faqs: [
      { q: "Do you supply the phone system?", a: "No. We connect the phone system you use, or one you choose with your provider, to Zoho." },
      { q: "Can calls also create tickets in Zoho Desk?", a: "Yes. Support calls can create or update tickets in Zoho Desk instead of CRM records." },
    ],
  },
  "zoho-api-integration": {
    regional: [
      { t: "SAP Business One", d: "Common in Lebanon and the Gulf: customers, items, prices, orders and invoices kept in step with Zoho CRM." },
      { t: "Local systems", d: "Lebanese accounting, POS and HR systems connected through their API or scheduled files." },
      { t: "Monitoring", d: "A sync log and alerts, so a failed record is fixed the same day." },
    ],
    faqs: [
      { q: "Which SAP versions can you connect?", a: "SAP Business One through its Service Layer API is the most common. Other SAP products are assessed case by case." },
      { q: "Who owns the integration after it is built?", a: "You do. It runs in your Zoho account, and we document how it works." },
    ],
  },
  "payment-gateway-zoho-integration": {
    regional: [
      { t: "Lebanon", d: "Local card acceptance depends on your bank and gateway; we check what your provider supports before starting." },
      { t: "UAE and Saudi Arabia", d: "Gateways such as Stripe are available for many companies, with payments recorded in Zoho Books." },
      { t: "Recurring payments", d: "Subscriptions and instalments charged automatically where the gateway allows it." },
    ],
    faqs: [
      { q: "Which gateways work with Zoho Books?", a: "Zoho Books supports several gateways directly, such as Stripe and PayPal; others can be connected through their API. Availability depends on your country." },
      { q: "Are card details stored in Zoho?", a: "No. Card details stay with the payment gateway; Zoho records only the payment." },
    ],
  },
  "shopify-zoho-integration": {
    regional: [
      { t: "Lebanon", d: "Cash on delivery orders tracked until the courier pays you, alongside card payments." },
      { t: "Gulf", d: "Stores selling in several currencies, with stock shared between the website and shops." },
      { t: "Stock in one place", d: "Zoho Inventory holds the stock, so the website never sells what you do not have." },
    ],
    faqs: [
      { q: "Do orders from Shopify create invoices automatically?", a: "Yes. Orders can create sales orders and invoices in Zoho Inventory and Books." },
      { q: "Does it work with WooCommerce too?", a: "Yes. WooCommerce and other platforms can be connected in a similar way." },
    ],
  },
};
