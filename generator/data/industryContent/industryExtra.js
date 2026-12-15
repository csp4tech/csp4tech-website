// Extra depth for each /industries/<industry> page: a before/after table,
// where Zia AI helps, the integration pages that matter, and three more FAQs.
// Merged into the industry copy by generator/data/industryHub.js.
module.exports = {
  extra: {
    healthcare: {
      beforeAfter: [
        ["Appointments in a paper diary and on WhatsApp", "One online calendar per doctor, room and branch"],
        ["Reception calls everyone the day before", "Automatic WhatsApp or SMS reminders with confirm and reschedule"],
        ["Claims chased when someone remembers", "Every claim with a status, an age and an owner"],
        ["Follow-ups depend on the doctor's memory", "Follow-ups and recalls created as dated tasks"],
        ["Patient feedback arrives as public reviews", "A rating message after each visit, low scores to the manager first"],
      ],
      ai: [
        { t: "No-show prediction", d: "Zia can flag appointments that look likely to be missed, so reception confirms those first." },
        { t: "Reply drafts", d: "Zia drafts replies to common patient questions for staff to check and send." },
        { t: "Questions in plain language", d: "Managers ask 'visits per doctor last month' and get the answer from the data." },
      ],
      integrations: ["whatsapp-zoho-integration", "payment-gateway-zoho-integration", "telephony-zoho-integration", "zoho-api-integration"],
      faqs: [
        { q: "Can lab or imaging systems send results to Zoho?", a: "Where the system offers an API or export, yes. Results-ready messages can then go to patients automatically." },
        { q: "Can we take deposits for procedures?", a: "Yes. A deposit request with a payment link can be sent when the procedure is booked, where a gateway is available." },
        { q: "Can doctors see their schedule on a phone?", a: "Yes. Doctors see their appointments and patient details in the Zoho mobile apps." },
      ],
    },
    beauty: {
      beforeAfter: [
        ["Bookings in a notebook and Instagram DMs", "Online booking per stylist, plus WhatsApp bookings in the same diary"],
        ["Package sessions counted on a card", "Sessions left counted automatically on the client record"],
        ["No idea who stopped coming", "Clients overdue for a visit listed for a friendly message"],
        ["Commission worked out in Excel", "Commission per stylist from services and products sold"],
        ["Gift card balances guessed", "Each gift card with a code and live balance"],
      ],
      ai: [
        { t: "Best time to rebook", d: "Zia can suggest when each regular is likely to come back, based on their visits." },
        { t: "Message drafts", d: "Birthday, win-back and offer messages drafted for staff to approve." },
        { t: "Quick answers", d: "Owners ask 'top stylist this month' and get the answer straight away." },
      ],
      integrations: ["whatsapp-zoho-integration", "pos-zoho-integration", "payment-gateway-zoho-integration", "shopify-zoho-integration"],
      faqs: [
        { q: "Can clients choose their stylist online?", a: "Yes. The booking page can show each stylist's free times, or let the salon assign one." },
        { q: "Can we sell products online too?", a: "Yes. An online store on Zoho Commerce or Shopify shares stock with the salon counter." },
        { q: "Can the owner see all branches from a phone?", a: "Yes. Bookings, sales and staff for every branch are visible in the Zoho apps." },
      ],
    },
    fitness: {
      beforeAfter: [
        ["Renewals when the member walks up to the desk", "Reminders before every plan ends, with a renewal link"],
        ["Nobody notices members who stop coming", "Members with no check-in flagged for a call"],
        ["Class spots handled by text message", "Online class booking with limits and waitlists"],
        ["Trial passes never followed up", "Every trial a lead with a next-day follow-up"],
        ["Payments chased in person", "Overdue payments reminded automatically"],
      ],
      ai: [
        { t: "Churn warning", d: "Zia can score members by how likely they are to leave, based on check-ins and payments." },
        { t: "Trial follow-up drafts", d: "Personal follow-up messages drafted for each trial visitor." },
        { t: "Plain-language reports", d: "Ask 'how many members joined in March' and get the number." },
      ],
      integrations: ["whatsapp-zoho-integration", "payment-gateway-zoho-integration", "zoho-api-integration"],
      faqs: [
        { q: "Can members pay online?", a: "Yes. Renewal reminders can carry a payment link where a gateway is available." },
        { q: "Can coaches see their class lists?", a: "Yes. Coaches see who booked each class on their phones." },
        { q: "Can we run challenges and events?", a: "Yes. Events have registrations, payments and reminders like any booking." },
      ],
    },
    retail: {
      beforeAfter: [
        ["Stock counted once a year, never trusted", "Stock per branch updated with every sale and transfer"],
        ["Online and shop sales in separate reports", "One sales view across shop, online store and WhatsApp"],
        ["Customers are receipts, not people", "Purchase history, sizes and warranties on each customer"],
        ["Reorders placed from memory", "Reorder points that raise purchase orders"],
        ["Takings totalled from till rolls", "Daily close per branch and payment method"],
      ],
      ai: [
        { t: "Demand hints", d: "Zia can highlight items selling faster or slower than usual, before you run out or overstock." },
        { t: "Product descriptions", d: "Drafts of product descriptions for your online store, for staff to edit." },
        { t: "Ask the data", d: "'Best-selling items in Hamra this week' answered from your records." },
      ],
      integrations: ["pos-zoho-integration", "shopify-zoho-integration", "whatsapp-zoho-integration", "payment-gateway-zoho-integration"],
      faqs: [
        { q: "Can we print barcodes?", a: "Yes. Barcode labels can be printed from Zoho Inventory for items that do not have one." },
        { q: "Can customers reserve items online for pickup?", a: "Yes. Click-and-collect orders reserve stock in the chosen branch." },
        { q: "Can we track warranties per customer?", a: "Yes. Items sold with serial numbers keep their warranty dates on the customer record." },
      ],
    },
    "food-hospitality": {
      beforeAfter: [
        ["Reservations on paper, Instagram and phone", "One reservation list with confirmations and no-show tracking"],
        ["Regular guests treated like strangers", "Guest preferences and occasions on every booking"],
        ["Catering quotes rebuilt each time", "Menus and prices stored, quotes built in minutes"],
        ["Stock checked at closing time", "Ingredients counted against sales, reorder lists every morning"],
        ["Bad reviews are the first warning", "Feedback after each visit, low scores to the manager first"],
      ],
      ai: [
        { t: "Covers forecast", d: "Zia can point out busy days based on past bookings, to help with staff and prep." },
        { t: "Review replies", d: "Drafted replies to guest feedback, for a manager to approve." },
        { t: "Quick answers", d: "'Average ticket per branch last week' answered in seconds." },
      ],
      integrations: ["pos-zoho-integration", "whatsapp-zoho-integration", "payment-gateway-zoho-integration", "zoho-api-integration"],
      faqs: [
        { q: "Can we connect delivery apps?", a: "Where the app offers an export or API, orders can be brought into Zoho. Otherwise daily totals are imported." },
        { q: "Can corporate clients have accounts?", a: "Yes. Companies get accounts with their own prices, invoices and credit terms." },
        { q: "Can we manage several brands?", a: "Yes. Each brand can be tracked separately for sales and costs, from the same kitchen." },
      ],
    },
    construction: {
      beforeAfter: [
        ["Site reports as WhatsApp photos", "Daily reports with photos attached to the project"],
        ["Change orders agreed verbally", "Change orders recorded and added to the next invoice"],
        ["Quotes sent and forgotten", "Every quote with a value, stage and follow-up date"],
        ["Maintenance visits missed", "Contract visits scheduled for the whole year"],
        ["Project status known at the monthly meeting", "Budget, progress and payments per project, live"],
      ],
      ai: [
        { t: "Report summaries", d: "Zia can summarise a week of site reports into a short update for management." },
        { t: "Document reading", d: "Supplier invoices and delivery notes scanned and read into Zoho." },
        { t: "Risk flags", d: "Projects with costs rising faster than progress highlighted early." },
      ],
      integrations: ["zoho-api-integration", "google-workspace-microsoft-365-zoho", "whatsapp-zoho-integration", "telephony-zoho-integration"],
      faqs: [
        { q: "Can clients sign off on stages online?", a: "Yes. Approvals can be requested by email or link, and the sign-off is saved on the project." },
        { q: "Can we attach drawings to projects?", a: "Yes. Drawings and documents are attached or linked from Google Drive or OneDrive." },
        { q: "Can we track retention per subcontractor?", a: "Yes. Retention held and released is tracked per subcontractor and project." },
      ],
    },
    "real-estate": {
      beforeAfter: [
        ["Every agent keeps a private list", "One shared lead list, assigned automatically"],
        ["Portal leads wait for hours", "Instant first reply and a follow-up task"],
        ["Unit availability in a shared Excel", "Units with live status: available, reserved, sold"],
        ["Installments chased by phone", "Reminders before every due date"],
        ["Owners ask for updates nobody has", "Owner reports on viewings and feedback"],
      ],
      ai: [
        { t: "Lead scoring", d: "Zia can rank leads by how likely they are to buy, so agents call the best ones first." },
        { t: "Listing descriptions", d: "Drafts of property descriptions in English and Arabic for agents to edit." },
        { t: "Call and email summaries", d: "Long conversations summarised on the lead record." },
      ],
      integrations: ["whatsapp-zoho-integration", "telephony-zoho-integration", "google-workspace-microsoft-365-zoho", "payment-gateway-zoho-integration"],
      faqs: [
        { q: "Can we show listings on our website from Zoho?", a: "Yes, through a website integration, so the website always shows current availability." },
        { q: "Can we record viewing feedback?", a: "Yes. Agents log feedback after each viewing, and owners can receive it." },
        { q: "Can buyers sign contracts digitally?", a: "Yes, with Zoho Sign, where digital signatures are acceptable for the document." },
      ],
    },
    logistics: {
      beforeAfter: [
        ["Orders on paper at the end of the day", "Orders taken on the phone, seen by the warehouse at once"],
        ["Stock per warehouse uncertain", "Stock per warehouse, bin and van, always current"],
        ["Shipment status in email threads", "Every shipment with stages, documents and dates"],
        ["COD counted by hand at night", "Cash per driver reconciled in minutes"],
        ["Credit extended blindly", "Credit limits checked before orders ship"],
      ],
      ai: [
        { t: "Late shipment alerts", d: "Zia can flag shipments drifting off their usual timing." },
        { t: "Document reading", d: "Invoices, packing lists and bills of lading scanned into records." },
        { t: "Ask the data", d: "'Overdue collections by route' answered in plain language." },
      ],
      integrations: ["zoho-api-integration", "whatsapp-zoho-integration", "shopify-zoho-integration", "telephony-zoho-integration"],
      faqs: [
        { q: "Can customers track their shipments?", a: "Yes. Status messages at each milestone, or a simple tracking portal." },
        { q: "Can we use barcode scanners in the warehouse?", a: "Yes. Zoho Inventory supports barcode scanning for receiving, picking and counting." },
        { q: "Can we bill storage by pallet?", a: "Yes. Storage days per pallet and client feed monthly invoices." },
      ],
    },
    manufacturing: {
      beforeAfter: [
        ["Job cards on paper", "Digital work orders on tablets"],
        ["Shortages found mid-run", "Material shortages listed before production starts"],
        ["Unit cost estimated", "Real cost per batch from material, labour and overhead"],
        ["Machine stops reported verbally", "Downtime logged by machine and cause"],
        ["Sales guesses delivery dates", "Order status and planned dates visible to sales"],
      ],
      ai: [
        { t: "Anomaly alerts", d: "Zia can flag unusual scrap or downtime compared with normal levels." },
        { t: "Report summaries", d: "Shift reports summarised for management each morning." },
        { t: "Ask the data", d: "'Output per line last week' answered without building a report." },
      ],
      integrations: ["zoho-api-integration", "shopify-zoho-integration", "whatsapp-zoho-integration"],
      faqs: [
        { q: "Can we track raw material lots?", a: "Yes. Lots are tracked from receipt into each batch and out to customers." },
        { q: "Can quality checks block shipping?", a: "Yes. A failed check puts the batch on hold until it is released." },
        { q: "Can distributors order online?", a: "Yes. A distributor portal or form sends orders straight into Zoho." },
      ],
    },
    automotive: {
      beforeAfter: [
        ["Leads from ads answered late", "Instant reply and a test-drive booking link"],
        ["Job cards on paper", "Digital job cards with estimates and approvals"],
        ["Service reminders never sent", "Reminders by date or mileage"],
        ["Parts stock unclear", "Parts by car model with reorder points"],
        ["Fleet costs mixed together", "Cost per vehicle and per kilometre"],
      ],
      ai: [
        { t: "Lead scoring", d: "Zia can rank leads by how likely they are to buy." },
        { t: "Estimate explanations", d: "Plain-language explanations of repair estimates drafted for customers." },
        { t: "Ask the data", d: "'Cars older than 90 days in stock' answered at once." },
      ],
      integrations: ["whatsapp-zoho-integration", "telephony-zoho-integration", "payment-gateway-zoho-integration", "zoho-api-integration"],
      faqs: [
        { q: "Can customers book service online?", a: "Yes. They choose a service and time, and the job is prepared in advance." },
        { q: "Can we send photos of the repair to customers?", a: "Yes. Photos taken by mechanics can be shared by WhatsApp with the estimate." },
        { q: "Can we track loan applications with banks?", a: "Yes. Loan requests are a stage of the deal, with bank and status." },
      ],
    },
    "professional-services": {
      beforeAfter: [
        ["Deadlines in a spreadsheet", "Deadlines with owners and reminders"],
        ["Hours reconstructed at month end", "Time logged daily against clients and matters"],
        ["Documents chased by phone", "Automatic reminders for missing documents"],
        ["Proposals sent and forgotten", "Every proposal tracked to a decision"],
        ["Retainers run out unnoticed", "Retainer balances with low-balance alerts"],
      ],
      ai: [
        { t: "Document summaries", d: "Zia can summarise long client documents and emails on the record." },
        { t: "Email drafts", d: "Client updates and reminders drafted for review." },
        { t: "Ask the data", d: "'Unbilled hours per client' answered straight away." },
      ],
      integrations: ["google-workspace-microsoft-365-zoho", "payment-gateway-zoho-integration", "telephony-zoho-integration", "zoho-api-integration"],
      faqs: [
        { q: "Can clients upload documents securely?", a: "Yes. Through a secure form or client portal, attached to the right file." },
        { q: "Can we bill fixed fees and hourly together?", a: "Yes. Fixed fees, hourly work and retainers can be invoiced from the same system." },
        { q: "Can partners see firm-wide numbers?", a: "Yes. Partners see hours, billing and collections across the firm." },
      ],
    },
    technology: {
      beforeAfter: [
        ["MRR in a finance spreadsheet", "MRR and churn from real subscriptions"],
        ["Tickets by email and WhatsApp", "Tickets with SLA timers in one help desk"],
        ["Client assets in Excel", "Devices, licences and domains per client with renewal dates"],
        ["Renewals at the last minute", "Renewal alerts months ahead"],
        ["Support history hidden from sales", "Tickets visible on the account before every call"],
      ],
      ai: [
        { t: "Ticket answers", d: "Zia can suggest replies from your knowledge base for agents to send." },
        { t: "Churn signals", d: "Accounts with falling usage or rising tickets flagged." },
        { t: "Ask the data", d: "'Tickets breaching SLA this week' answered instantly." },
      ],
      integrations: ["payment-gateway-zoho-integration", "telephony-zoho-integration", "google-workspace-microsoft-365-zoho", "zoho-api-integration"],
      faqs: [
        { q: "Can customers see their tickets online?", a: "Yes. Zoho Desk gives customers a portal for their tickets and articles." },
        { q: "Can usage data from our product reach the CRM?", a: "Yes, through your product's API, so sales sees how each account uses it." },
        { q: "Can we manage partners and resellers?", a: "Yes. Partners, their deals and commissions can be tracked in Zoho CRM." },
      ],
    },
    finance: {
      beforeAfter: [
        ["Leads from branches never tracked", "Leads routed to branches and relationship managers"],
        ["KYC refreshes from spreadsheets", "Review tasks created before each due date"],
        ["Complaints handled differently per branch", "One case process with SLAs"],
        ["Client notes in personal files", "Meetings and notes on the client record"],
        ["Reports built by hand", "Dashboards per branch and product"],
      ],
      ai: [
        { t: "Case summaries", d: "Zia can summarise long complaint threads for the reviewer." },
        { t: "Next best action", d: "Suggestions for which clients to contact about which product." },
        { t: "Ask the data", d: "'Cases past SLA by branch' answered in plain language." },
      ],
      integrations: ["zoho-api-integration", "telephony-zoho-integration", "google-workspace-microsoft-365-zoho"],
      faqs: [
        { q: "Can it connect to our core system?", a: "Where the core system offers an API or database access, approved by your IT team, yes." },
        { q: "Is there an audit trail?", a: "Yes. Zoho keeps an audit log of changes, and access is controlled by role." },
        { q: "Can customers submit requests online?", a: "Yes. Secure forms create cases routed to the right team." },
      ],
    },
    education: {
      beforeAfter: [
        ["Applications in email and WhatsApp", "One admissions pipeline from inquiry to enrolment"],
        ["Fee reminders sent late", "Automatic reminders before every installment"],
        ["Sibling discounts worked out by hand", "Discounts applied automatically per family"],
        ["Parents miss announcements", "Messages to a class, grade or all families"],
        ["Certificates made one by one", "Certificates generated from templates"],
      ],
      ai: [
        { t: "Inquiry replies", d: "Zia can draft answers to common parent questions for the admissions team." },
        { t: "At-risk students", d: "Students with falling attendance highlighted early." },
        { t: "Ask the data", d: "'Unpaid fees by grade' answered in seconds." },
      ],
      integrations: ["whatsapp-zoho-integration", "payment-gateway-zoho-integration", "google-workspace-microsoft-365-zoho"],
      faqs: [
        { q: "Can parents see invoices and pay online?", a: "Yes. Through a parent portal or payment links on invoices, where a gateway is available." },
        { q: "Can we manage school buses?", a: "Yes. Routes and students per route can be tracked, with messages to parents." },
        { q: "Can training centres sell courses online?", a: "Yes. Course registration and payment pages can be built with Zoho." },
      ],
    },
    travel: {
      beforeAfter: [
        ["Quotes built by hand for every inquiry", "Packages and rates stored, quotes in minutes"],
        ["Passport details in folders", "Traveller profiles with document expiry reminders"],
        ["Supplier payments missed", "Payment deadlines with reminders"],
        ["Ticket time limits expire", "Time limits flagged before they lapse"],
        ["Past travellers forgotten", "Contacted before their usual travel season"],
      ],
      ai: [
        { t: "Itinerary drafts", d: "Zia can draft itinerary descriptions from the booking details." },
        { t: "Reply drafts", d: "Answers to common traveller questions, ready for staff to send." },
        { t: "Ask the data", d: "'Top destinations this summer' answered instantly." },
      ],
      integrations: ["whatsapp-zoho-integration", "payment-gateway-zoho-integration", "telephony-zoho-integration", "zoho-api-integration"],
      faqs: [
        { q: "Can we manage group trips?", a: "Yes. Groups have their travellers, rooms, seats and payments in one record." },
        { q: "Can travellers fill in their details online?", a: "Yes. A form collects passport and travel details securely." },
        { q: "Can we see margin per booking?", a: "Yes. Selling price and supplier costs per booking show the margin." },
      ],
    },
    media: {
      beforeAfter: [
        ["Briefs by WhatsApp voice notes", "Brief forms that create the project"],
        ["Unlimited revision rounds", "Rounds counted, extras flagged for billing"],
        ["Equipment double booked", "Equipment booked per shoot day"],
        ["Deposits chased", "Deposit invoices sent at booking"],
        ["Delivery dates slip quietly", "Deadlines with reminders to the team"],
      ],
      ai: [
        { t: "Brief summaries", d: "Zia can turn a long brief or email thread into a short task list." },
        { t: "Proposal drafts", d: "First drafts of proposals from your templates." },
        { t: "Ask the data", d: "'Hours over budget by client' answered in plain language." },
      ],
      integrations: ["google-workspace-microsoft-365-zoho", "payment-gateway-zoho-integration", "whatsapp-zoho-integration"],
      faqs: [
        { q: "Can clients approve work in one click?", a: "Yes. Approval links record the client's decision on the project." },
        { q: "Can we share galleries or files?", a: "Yes. Links to galleries or Google Drive folders are kept on the project." },
        { q: "Can freelancers log their time?", a: "Yes. Freelancers can log hours against projects with limited access." },
      ],
    },
    "field-services": {
      beforeAfter: [
        ["Requests by phone, lost on paper", "Every request a job with a deadline"],
        ["Technicians call the office for addresses", "Jobs, addresses and notes on their phones"],
        ["Contract visits forgotten", "Visits scheduled for the whole contract"],
        ["Cash collected, never reconciled", "Cash per technician checked daily"],
        ["Customers call to ask where the team is", "'On the way' messages sent automatically"],
      ],
      ai: [
        { t: "Job notes summaries", d: "Zia can summarise a site's job history for the next technician." },
        { t: "Repeat fault alerts", d: "Sites with repeated calls for the same issue flagged." },
        { t: "Ask the data", d: "'Jobs late today' answered from the field data." },
      ],
      integrations: ["whatsapp-zoho-integration", "telephony-zoho-integration", "payment-gateway-zoho-integration", "zoho-api-integration"],
      faqs: [
        { q: "Can customers sign on the technician's phone?", a: "Yes. Customer signatures can be captured when the job is closed." },
        { q: "Can we track spare parts in vans?", a: "Yes. Each van can be a stock location with its parts." },
        { q: "Can we send invoices on site?", a: "Yes. The invoice can be created and sent when the job is completed." },
      ],
    },
    agriculture: {
      beforeAfter: [
        ["Field work on paper", "Tasks and inputs logged on phones"],
        ["Costs known as one yearly total", "Cost per plot, crop or flock"],
        ["Prices agreed by phone", "Orders and prices recorded per buyer"],
        ["Vaccinations missed", "Schedules with reminders per flock"],
        ["Farmer credit in a notebook", "Credit and collections per farmer and season"],
      ],
      ai: [
        { t: "Unusual readings", d: "Zia can flag mortality or yield figures well outside the normal range." },
        { t: "Report summaries", d: "Weekly field reports summarised for the owner." },
        { t: "Ask the data", d: "'Cost per kilo by plot' answered in plain language." },
      ],
      integrations: ["whatsapp-zoho-integration", "zoho-api-integration"],
      faqs: [
        { q: "Can buyers order by WhatsApp?", a: "Yes. WhatsApp orders are logged in Zoho and confirmed back to the buyer." },
        { q: "Can we track cold room stock?", a: "Yes. Cold rooms are stock locations with capacity and movements." },
        { q: "Can several farms be managed together?", a: "Yes. Each farm is tracked separately and in total." },
      ],
    },
    "non-profit": {
      beforeAfter: [
        ["Beneficiary lists in Excel", "Beneficiaries registered on phones with duplicate checks"],
        ["Donor reports take weeks", "Reports per grant from the records"],
        ["Receipts sent late", "Receipts and thank-yous sent automatically"],
        ["Volunteers coordinated by phone", "Volunteer rosters and reminders"],
        ["Requests lost", "Requests as cases with owners and deadlines"],
      ],
      ai: [
        { t: "Report drafts", d: "Zia can draft narrative sections of donor reports from activity data." },
        { t: "Case summaries", d: "Long case histories summarised for the next staff member." },
        { t: "Ask the data", d: "'Beneficiaries reached per area this quarter' answered instantly." },
      ],
      integrations: ["payment-gateway-zoho-integration", "whatsapp-zoho-integration", "zoho-api-integration"],
      faqs: [
        { q: "Can donors set up monthly giving?", a: "Yes. Recurring donations through a payment page, with receipts each time." },
        { q: "Can field data work offline?", a: "Yes. Mobile forms save data offline and sync when back online." },
        { q: "Can we report in donors' own formats?", a: "Yes. Report layouts are built per donor from the same data." },
      ],
    },
  },
};
