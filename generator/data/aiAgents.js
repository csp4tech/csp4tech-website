// Four agent pages (Dec 2026), one per card on the homepage AI section:
// ERP, CRM, Accounting and HR. Each has a worked `example`: a realistic run
// of the agent on SAMPLE data (company names and figures are invented and
// the page says so). Anything that reaches a customer, a supplier or money
// waits for a person to approve it. No CSP4TECH prices.
module.exports = [
  // ------------------------------------------------------------------ ERP
  {
    slug: "erp-ai-agent",
    kicker: "ERP Agent",
    title: "ERP AI Agent: Stock Watched Every Morning, Purchase Orders Drafted for You",
    metaTitle: "ERP AI Agent for Zoho | Stock Alerts & Draft Purchase Orders",
    metaDescription: "An AI agent inside your Zoho ERP that checks stock every morning, spots shortages before they happen and drafts purchase orders for your approval. Worked example inside.",
    intro: [
      "Most stock-outs are visible days before they happen: sales are running faster than usual, a supplier is slow, and nobody had time to look. An ERP agent looks every morning, across every item and warehouse, and tells you what needs ordering before the shelf is empty.",
      "We build the ERP agent inside Zoho Inventory and Zoho Books, using Zia Agents or a custom AI connected through the Zoho API. It reads your real stock, sales and supplier data, explains what it found, and drafts the purchase order. A person approves it before anything is sent.",
    ],
    problems: [
      "Items run out because nobody checked the reorder report this week.",
      "Purchase orders are typed by hand from an Excel sheet and the last supplier email.",
      "Reorder points were set once, years ago, and no longer match how fast things sell.",
      "Slow-moving stock ties up cash while fast movers are short.",
    ],
    included: [
      { title: "Daily stock check", text: "Every morning the agent reviews stock on hand, stock reserved for open orders and incoming purchases, per item and per warehouse." },
      { title: "Days of cover, not just minimums", text: "It works out how many days each item will last at the current sales rate and compares that with the supplier's lead time." },
      { title: "Draft purchase orders", text: "Shortages are grouped by supplier into draft purchase orders with the last price paid and the quantity it suggests, with the reasoning shown." },
      { title: "You approve, it sends", text: "The purchasing manager approves, edits or rejects each draft. Only approved orders are emailed to suppliers from Zoho Inventory." },
      { title: "Slow stock flagged", text: "Items with no sales for 90 days are listed weekly, so you can stop reordering them or plan a promotion." },
      { title: "Summary in your inbox or Cliq", text: "A short morning summary: what is short, what was drafted and what needs your decision." },
    ],
    zohoApps: ["inventory", "books", "creator", "cliq", "analytics"],
    faqs: [
      { q: "What is an ERP AI agent?", a: "It is an AI assistant connected to your ERP data that carries out a defined task on its own, such as checking stock and drafting purchase orders, and hands the decision to a person before anything is sent." },
      { q: "Will the agent order stock without asking?", a: "No. It drafts purchase orders; a person approves them. You can choose to auto-approve small, routine orders later if you want, with a limit you set." },
      { q: "Does it work with our existing Zoho Inventory?", a: "Yes. The agent reads your existing items, warehouses, sales orders, purchase orders and suppliers. If reorder points or lead times are missing, we fill those in during setup." },
      { q: "Can it handle several warehouses and branches?", a: "Yes. It checks each warehouse separately and can suggest transfers between warehouses before suggesting a new purchase." },
    ],
    answerQ: "What does an ERP AI agent do?",
    answer: "It checks stock, sales and supplier lead times every day, finds items that will run out before new stock can arrive, and drafts purchase orders grouped by supplier, with its reasoning shown. A person approves each order before it is sent. We build it inside Zoho Inventory and Zoho Books.",
    bestFor: "Trading, distribution, retail and manufacturing companies with hundreds of items and more than one supplier.",
    steps: [
      { t: "Clean the basics", d: "Reorder points, lead times and preferred suppliers set for each item." },
      { t: "Agree the rules", d: "When to suggest an order, how much, and who approves." },
      { t: "Build and test", d: "The agent runs on your data in test mode while you compare its drafts with your own." },
      { t: "Go live with approval", d: "Drafts go to the purchasing manager every morning." },
      { t: "Review monthly", d: "We tune the rules from what was approved, edited or rejected." },
    ],
    notFit: [
      "If items, stock counts and suppliers are not kept in Zoho, the agent has nothing reliable to read. We fix the data first.",
    ],
    integrations: ["zoho-api-integration", "pos-zoho-integration"],
    example: {
      ac: "#4F46E5", logo: "inventory.svg", app: "Zoho Inventory", agent: "ERP Agent", company: "Cedar Trading SARL",
      trigger: { when: "Every morning at 7:00", title: "Daily stock check", rows: [["Items checked", "2,840"], ["Warehouses", "Dora, Tripoli"], ["Sales history used", "Last 90 days"], ["Open sales orders", "36"]] },
      steps: [
        "Checked stock on hand, reserved and incoming for every item in both warehouses.",
        "Worked out days of cover from the last 90 days of sales.",
        "Found 3 items that will run out before the supplier can deliver (lead time 10 days).",
        "Checked Tripoli: no spare stock to transfer.",
        "Grouped the 3 items into one draft purchase order to the preferred supplier, at the last price paid.",
      ],
      output: {
        kind: "table", title: "Draft PO-0412 · Al Nour Chemicals", note: "Waiting for approval",
        head: ["Item", "Days left", "Qty", "Amount"],
        rows: [["Detergent 3L", "3.7", "1,200", "$2,520"], ["Detergent 1L", "5.1", "800", "$680"], ["Softener 500ml", "6.0", "600", "$840"]],
        total: ["Total", "$4,040"],
        actions: ["Approve and send", "Edit"],
      },
      result: "The purchasing manager changed one quantity and approved at 8:14. The order was emailed to the supplier from Zoho Inventory.",
    },
  },

  // ------------------------------------------------------------------ CRM
  {
    slug: "crm-ai-agent",
    kicker: "CRM Agent",
    title: "CRM AI Agent: Every New Lead Scored, Assigned and Followed Up Within Minutes",
    metaTitle: "CRM AI Agent for Zoho CRM | Lead Scoring & Follow-up",
    metaDescription: "An AI agent in Zoho CRM that scores each new lead, assigns it to the right salesperson, creates the follow-up task and drafts the first email. Worked example inside.",
    intro: [
      "The first company to reply usually wins the deal. Yet most leads wait hours in a shared inbox before someone decides who should call them, and good leads get the same slow treatment as poor ones.",
      "The CRM agent works inside Zoho CRM. When a lead arrives from your website, WhatsApp, Facebook or a call, it reads the details, scores the lead against your own rules, assigns it to the right salesperson, creates the follow-up task and drafts a first reply. The salesperson reviews the draft and sends it.",
    ],
    problems: [
      "New leads sit unassigned until a manager has time to look.",
      "Every lead gets the same follow-up, whether it is a 200-person company or a student.",
      "Salespeople forget to follow up, and nobody notices until the lead goes cold.",
      "Lead notes are thin, so nobody knows why a lead was rated hot or cold.",
    ],
    included: [
      { title: "Lead scoring on your rules", text: "A score from 0 to 100 based on company size, role, sector, budget, timeline and source, with the reasons written on the lead." },
      { title: "Smart assignment", text: "Leads go to the right salesperson by territory, sector, product or workload, and to a manager when the score is high." },
      { title: "Follow-up tasks", text: "A call or email task with a due time, plus reminders if it is not done." },
      { title: "Drafted first reply", text: "A first email or WhatsApp message in your tone, in Arabic or English, for the salesperson to review and send." },
      { title: "Research summary", text: "A short note on the company from its website and public information, so the first call starts informed." },
      { title: "Stale lead alerts", text: "Leads with no activity for a set number of days are flagged to the owner and their manager." },
    ],
    zohoApps: ["crm", "salesiq", "campaigns", "cliq", "analytics"],
    faqs: [
      { q: "Does the CRM agent send emails to leads on its own?", a: "Not by default. It drafts the first reply and the salesperson sends it. You can allow automatic sending for simple acknowledgements if you choose." },
      { q: "How does it score leads?", a: "On rules we agree with you: company size, job role, sector, budget, timeline and source, each with a weight. The score and the reasons are written on the lead so anyone can check them." },
      { q: "Is this different from Zia in Zoho CRM?", a: "Zia gives predictions and suggestions inside Zoho CRM. The CRM agent goes further on a defined task: it scores, assigns, creates tasks and drafts replies, using your rules, and can use Zia where your edition includes it." },
      { q: "Can it handle WhatsApp leads?", a: "Yes, if WhatsApp Business is connected to Zoho CRM. See <a href=\"/integrations/whatsapp-zoho-integration\">WhatsApp and Zoho</a>." },
    ],
    answerQ: "What does a CRM AI agent do?",
    answer: "It handles each new lead in the first minutes: scores it against your rules, writes down why, assigns it to the right salesperson, creates the follow-up task and drafts a first reply in Arabic or English for the salesperson to send. It runs inside Zoho CRM.",
    bestFor: "Sales teams that get more leads than they can sort by hand, from a website, ads, WhatsApp or events.",
    steps: [
      { t: "Agree the scoring rules", d: "What makes a good lead for you, written down with weights." },
      { t: "Map assignment", d: "Territories, sectors, products and backup owners." },
      { t: "Set the tone", d: "Sample replies in your style, in Arabic and English." },
      { t: "Test on past leads", d: "Compare the agent's scores with what actually closed." },
      { t: "Go live", d: "New leads handled in minutes, reviewed weekly at first." },
    ],
    notFit: [
      "If you receive a handful of leads a week, simple assignment rules in Zoho CRM are enough; an agent adds little.",
    ],
    integrations: ["whatsapp-zoho-integration", "telephony-zoho-integration"],
    example: {
      ac: "#E11D48", logo: "crm.svg", app: "Zoho CRM", agent: "CRM Agent", company: "Phoenix Industrial Supplies",
      trigger: { when: "New lead at 10:42", title: "Website form", rows: [["Name", "Rami Haddad"], ["Role", "Operations Manager"], ["Company", "Haddad Logistics"], ["Message", "We need one system for sales, stock and invoicing this quarter."]] },
      steps: [
        "Read the form and the company website: logistics, about 45 staff, two branches.",
        "Scored the lead 82 out of 100: decision-maker role, right company size, timeline this quarter.",
        "Assigned it to Sami K. (logistics sector, Lebanon) and copied the sales manager.",
        "Created a call task due today at 2:00 p.m.",
        "Drafted a first reply in English for Sami to review.",
      ],
      output: {
        kind: "message", title: "Draft email to Rami Haddad", note: "Waiting for Sami",
        score: 82,
        body: "Hi Rami, thank you for reaching out. Running sales, stock and invoicing in one system is exactly what we set up for distribution companies. Would a 30-minute call tomorrow at 11:00 work to understand your two branches and what you use today? Best, Sami",
        actions: ["Send", "Edit"],
      },
      result: "Sami changed the time, sent the email at 10:51, and the call was booked for the next morning.",
    },
  },

  // ----------------------------------------------------------- Accounting
  {
    slug: "accounting-ai-agent",
    kicker: "Accounting Agent",
    title: "Accounting AI Agent: Payments Matched, Overdue Invoices Chased Politely",
    metaTitle: "Accounting AI Agent for Zoho Books | Matching & Reminders",
    metaDescription: "An AI agent in Zoho Books that matches bank payments to invoices, flags what it cannot match and drafts reminders for overdue customers. Worked example inside.",
    intro: [
      "Matching bank deposits to invoices and chasing late payers are two of the most repetitive jobs in accounting, and two of the easiest to postpone. Every day they wait, cash comes in later and the receivables report means less.",
      "The accounting agent works inside Zoho Books. It reads new bank transactions, matches them to open invoices by amount, reference and customer, explains every match, and sends anything uncertain to your accountant. For overdue invoices it drafts polite reminders, in Arabic or English, that your team approves before they are sent.",
    ],
    problems: [
      "Deposits sit unmatched in the bank feed for days.",
      "Customers pay several invoices in one transfer, and nobody knows which ones.",
      "Overdue invoices are chased only when cash is already tight.",
      "Reminders are written from scratch each time, in an inconsistent tone.",
    ],
    included: [
      { title: "Daily payment matching", text: "New bank transactions matched to open invoices by amount, reference and customer, including one transfer covering several invoices." },
      { title: "Clear exceptions", text: "Partial payments, unknown deposits and differences in exchange rate are listed for the accountant with the agent's best guess." },
      { title: "Overdue list every morning", text: "Invoices past due, grouped by customer and age, with the customer's payment history." },
      { title: "Drafted reminders", text: "A polite reminder for each overdue customer, firmer as the invoice gets older, in Arabic or English." },
      { title: "You approve, it sends", text: "Your team approves matches and reminders in one click. Nothing is posted or sent without approval." },
      { title: "USD and LBP", text: "Works with dollar and lira invoices and payments at the rate recorded in Zoho Books." },
    ],
    zohoApps: ["books", "crm", "cliq", "analytics"],
    faqs: [
      { q: "Will the agent post entries in our books on its own?", a: "No. It proposes matches and your accountant approves them. You can allow automatic matching later for exact matches only, if you choose." },
      { q: "Does it work with our bank?", a: "It works with the bank transactions in Zoho Books, whether they arrive through a bank feed or a statement import. Lebanese banks are usually imported by statement." },
      { q: "Can reminders go by WhatsApp?", a: "Yes, if WhatsApp Business is connected. Email is the default." },
      { q: "Is this tax or accounting advice?", a: "No. The agent prepares routine work for your accountant. Accounting decisions stay with your accountant." },
    ],
    answerQ: "What does an accounting AI agent do?",
    answer: "It matches new bank payments to open invoices in Zoho Books, explains each match, sends anything uncertain to your accountant, and drafts polite reminders for overdue customers in Arabic or English. Your team approves the matches and reminders before anything is posted or sent.",
    bestFor: "Finance teams that issue many invoices a month and spend hours matching payments and chasing late payers.",
    steps: [
      { t: "Check the books", d: "Bank accounts, customers and open invoices clean in Zoho Books." },
      { t: "Agree the rules", d: "What counts as a match, and when a reminder goes out." },
      { t: "Write the tone", d: "Reminder wording for each stage, in Arabic and English." },
      { t: "Test on last month", d: "Compare the agent's matches with what your accountant did." },
      { t: "Go live with approval", d: "Matches and reminders reviewed daily." },
    ],
    notFit: [
      "If payments mostly arrive in cash without references, matching needs a person; the agent can still handle reminders.",
    ],
    integrations: ["payment-gateway-zoho-integration", "whatsapp-zoho-integration"],
    example: {
      ac: "#059669", logo: "books.svg", app: "Zoho Books", agent: "Accounting Agent", company: "Cedar Trading SARL",
      trigger: { when: "Bank statement imported at 9:00", title: "14 new deposits", rows: [["Bank account", "USD current"], ["Deposits", "14"], ["Open invoices", "126"], ["Overdue invoices", "18"]] },
      steps: [
        "Matched 11 deposits to 13 invoices by amount, reference and customer.",
        "Flagged 2 partial payments, with the invoices they most likely belong to.",
        "Sent 1 deposit with no reference to the accountant.",
        "Found 5 customers with invoices more than 30 days overdue.",
        "Drafted a reminder for each, firmer for the oldest.",
      ],
      output: {
        kind: "message", title: "Draft reminder to Farah Hotels", note: "Waiting for approval",
        chips: [["INV-7695", "$12,300"], ["Overdue", "34 days"]],
        body: "Dear Farah Hotels team, we hope you are well. Our records show invoice INV-7695 for $12,300, due on 21 November, is still open. If it has already been paid, please send us the transfer reference. Otherwise, could you let us know the expected payment date? Thank you, Accounts, Cedar Trading",
        actions: ["Approve and send", "Edit"],
      },
      result: "The accountant approved the 11 matches in one click, sent 4 reminders and held 1 for a customer she had already called.",
    },
  },

  // ------------------------------------------------------------------- HR
  {
    slug: "hr-ai-agent",
    kicker: "HR Agent",
    title: "HR AI Agent: Staff Questions Answered, Requests Prepared for HR",
    metaTitle: "HR AI Agent for Zoho People | Leave, Policies & Requests",
    metaDescription: "An AI agent connected to Zoho People that answers staff questions on leave, attendance and policies, in Arabic or English, and prepares requests for HR to approve. Worked example inside.",
    intro: [
      "HR teams answer the same questions every week: how many leave days do I have, can I take Friday off, where is the expense policy, when is payday. Each one is small, but together they fill the day.",
      "The HR agent answers staff in Zoho Cliq, the employee portal or WhatsApp, in Arabic or English. It reads leave balances, attendance and the team calendar from Zoho People, quotes your own policies, and prepares requests such as leave or salary certificates for the right manager or HR to approve.",
    ],
    problems: [
      "HR answers the same leave and policy questions many times a week.",
      "Staff do not know their balance, so requests are rejected and resubmitted.",
      "Managers approve leave without seeing who else is off.",
      "Policies live in a PDF nobody opens.",
    ],
    included: [
      { title: "Answers from your data", text: "Leave balances, attendance, holidays and payslip dates read from Zoho People for the person asking, and nobody else." },
      { title: "Answers from your policies", text: "Questions on leave rules, expenses, working hours and benefits answered from your own policy documents, with the source quoted." },
      { title: "Requests prepared", text: "Leave requests, salary certificate requests and attendance corrections prepared in Zoho People for the manager or HR to approve." },
      { title: "Team calendar check", text: "Before preparing a leave request, the agent checks who else is off and the team's minimum cover." },
      { title: "Arabic and English", text: "Staff ask in either language and get the answer in the same language." },
      { title: "Hand-over to HR", text: "Anything sensitive, unclear or outside policy goes straight to a person in HR." },
    ],
    zohoApps: ["people", "cliq", "creator", "workdrive"],
    faqs: [
      { q: "Can employees see other people's data?", a: "No. The agent uses each employee's own Zoho People permissions, so a person only sees their own balance, attendance and payslip dates." },
      { q: "Does the agent approve leave?", a: "No. It prepares the request; the manager or HR approves it, as they do today." },
      { q: "Does it handle payroll questions in Lebanon?", a: "It can answer from your payroll calendar and policy. Lebanese payroll itself is built on Zoho Creator, because Zoho Payroll is not available in Lebanon; the agent can read it if connected." },
      { q: "Where do staff talk to it?", a: "In Zoho Cliq, the Zoho People employee portal, or WhatsApp if connected." },
    ],
    answerQ: "What does an HR AI agent do?",
    answer: "It answers employees' questions on leave, attendance and policies in Arabic or English, using their own data in Zoho People and your policy documents, and prepares requests such as leave for the manager or HR to approve. Sensitive or unclear questions go to a person.",
    bestFor: "Companies with 30 or more staff where HR spends hours a week on routine questions and requests.",
    steps: [
      { t: "Collect the policies", d: "Leave, attendance, expenses and benefits, in their current version." },
      { t: "Check Zoho People", d: "Balances, holidays and approval flows correct for each entity." },
      { t: "Decide the limits", d: "What the agent answers, and what always goes to HR." },
      { t: "Pilot with one team", d: "Real questions for two weeks, reviewed by HR." },
      { t: "Roll out", d: "Open to all staff in Cliq, the portal or WhatsApp." },
    ],
    notFit: [
      "Disciplinary, medical or salary negotiation questions always go to a person; the agent is not built to handle them.",
    ],
    integrations: ["whatsapp-zoho-integration", "google-workspace-microsoft-365-zoho"],
    example: {
      ac: "#D97706", logo: "people.svg", app: "Zoho People", agent: "HR Agent", company: "Mount Lebanon Hospitality",
      trigger: { when: "Message in Zoho Cliq at 11:05", title: "Maya, Sales team", rows: [["Question", "How many leave days do I have left? Can I take 12 to 14 January off?"], ["Language", "English"], ["Manager", "Karim S."]] },
      steps: [
        "Read Maya's annual leave balance in Zoho People: 9 days left.",
        "Checked the sales team calendar: one colleague is off on 13 January; team cover is still above the minimum.",
        "Checked the leave policy: 7 days' notice needed, which is met.",
        "Prepared a 3-day leave request for Karim to approve.",
        "Replied to Maya with her balance and the request status.",
      ],
      output: {
        kind: "message", title: "Reply to Maya in Cliq", note: "Request sent to Karim",
        chips: [["Balance", "9 days"], ["Request", "12–14 Jan · 3 days"]],
        body: "Hi Maya, you have 9 days of annual leave left. I've prepared a leave request for 12 to 14 January (3 days) and sent it to Karim for approval. One colleague is off on the 13th, but the team still has enough cover. You'll get a message as soon as Karim decides.",
        actions: ["View request"],
      },
      result: "Karim approved from his phone at 11:20. Maya's balance updated to 6 days and the team calendar showed her leave.",
    },
  },
];
