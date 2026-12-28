// Pages that Google already shows on page 1 or 2 (Search Console, 8 Nov to
// 26 Dec 2026), made stronger on 28 December 2026: Zoho AI in CRM, AI
// consulting, Oman and Saudi Arabia. Replaces or adds fields on the entries
// in data/solutions.js, aiApps.js and markets.js. Arabic: data/ar/near.txt.
// All example figures are invented and the pages say so. No CSP4TECH prices.
const NOTE = "Sample data. The company and every figure are invented.";

const ENTRIES = {
  "/solutions/ai-productivity-software": {
    title: "AI CRM in Lebanon: Zoho CRM with Zia, Set Up for Your Team",
    intro: [
      "An AI CRM reads your customer records and prepares the next step for your team. In Zoho CRM, this assistant is called Zia. We set it up for companies in Lebanon, connect it to your real data and train your team to use it.",
      "Many companies already pay for these features and have never opened them. We start with what your Zoho plan includes, correct the data that the AI reads, then show each team the few things that save them time.",
    ],
    problems: [
      "The AI features came with your Zoho plan, but nobody switched them on.",
      "Empty fields and duplicate customers make the predictions wrong.",
      "Your team copies customer details into public chat tools, because nobody showed them what is inside the CRM.",
      "Salespeople read a long customer history five minutes before the meeting.",
    ],
    answerQ: "What is an AI CRM?",
    answer: "It is a CRM that helps your team act on customer records. It scores new leads, summarises the history of a customer, drafts emails and warns you when a deal goes quiet. In Zoho CRM this work is done by Zia. The features you get depend on your Zoho edition.",
    bestFor: "Companies in Lebanon that use Zoho CRM, or want a CRM with AI in it, and need customer data to stay inside their own system.",
    h: {
      example: "AI in Zoho CRM: five minutes before the meeting",
      exampleLead: "One customer, from the reminder to the email. The salesperson reads and decides, and the AI prepares.",
      problems: "Why AI in the CRM often stays unused",
      included: "What we set up in your CRM",
      measures: "How you see that it helps",
      steps: "How we add AI to your CRM, step by step",
      markets: "AI in the CRM for Lebanon and the region",
      notFit: "When AI in the CRM is not the next step",
      faq: "Questions about AI in the CRM",
    },
    example: {
      ac: "#E11D48", logo: "crm.svg", app: "Zoho CRM", agent: "AI assistant", company: "Cedar Office Systems",
      trigger: { when: "Meeting today at 11:00", title: "Customer: Beit Al Funoun", rows: [["Contact", "Maya Khoury"], ["Deal", "Furniture for the new branch"], ["Value", "USD 18,400"], ["Last contact", "23 days ago"]] },
      steps: [
        "Read 14 emails, 6 WhatsApp messages and 3 call notes on the customer record.",
        "Found the open question: the customer asked for delivery in two parts.",
        "Saw one support ticket that is still open, about a damaged chair.",
        "Marked the deal as at risk, because there was no contact for 23 days.",
        "Prepared a summary and a draft email for the salesperson.",
      ],
      output: {
        kind: "message", title: "Summary and draft email", note: "Waiting for Karim",
        chips: [["Deal", "At risk"], ["Open question", "Delivery"], ["Ticket", "1 open"]],
        body: "Dear Maya, thank you for your patience. We can deliver the reception and the two offices first, and the meeting room two weeks later. The replacement chair will come with the first delivery. Shall we confirm the dates today at 11:00? Karim",
        actions: ["Send", "Edit"],
      },
      result: "Karim read the summary in one minute, changed one date and sent the email before the meeting.",
    },
    faqsFirst: [
      { q: "Which CRM with AI do you set up in Lebanon?", a: "Zoho CRM with Zia is our main choice, because the CRM works in Arabic and English, connects to WhatsApp and handles dollars and Lebanese pounds. We also have experience with other systems, and we tell you if one of them fits you better." },
      { q: "Do we need to buy a separate AI tool?", a: "Usually not. We first check which AI features your Zoho plan already includes. If something important is missing, we can add an <a href=\"/ai-apps/crm-ai-agent\">AI agent for Zoho CRM</a> or connect an <a href=\"/ai-apps/ai-crm-integration\">AI service to your CRM</a>." },
    ],
  },

  "/ai-apps/ai-consulting": {
    title: "AI Consulting in Lebanon: Where AI Helps, and Where It Does Not",
    where: "Beirut and all of Lebanon on site, and online for companies in Saudi Arabia, the UAE and the region",
    intro: [
      "We help companies in Beirut and across Lebanon decide where AI is worth using. We look at your daily work and your data. Then we tell you what to build, what to buy and what to leave alone.",
      "When AI fits, the work is usually simple and very useful: sorting requests, reading documents and preparing replies that a person checks. You know what it will cost each month before anything is built.",
    ],
    problems: [
      "Management asks for an AI plan, but nobody can name the problem it should solve.",
      "You paid for an AI tool, and nobody in the team opens it.",
      "Your data is in Excel files, WhatsApp chats and emails, so the AI has nothing clear to read.",
      "Every supplier shows an impressive demo, and you cannot see what would change in your daily work.",
    ],
    answerQ: "What does an AI consultant do for your company?",
    answer: "An AI consultant finds the tasks where AI saves real time, checks if your data is ready, and gives you a clear order of work. With us, you get a written list of ideas with the value, the effort and our advice for each one, including the ideas you should not build.",
    bestFor: "Companies in Lebanon that want to use AI and do not know where to start, or tried a tool that nobody uses.",
    h: {
      problems: "Why companies ask us for AI advice",
      included: "What our AI consulting includes",
      apps: "The Zoho apps we often use for AI",
      steps: "How AI consulting works with us",
      notFit: "When you do not need an AI consultant",
      faq: "Questions about AI consulting in Lebanon",
    },
    panel: {
      title: "What you receive: a clear list, not a presentation",
      text: ["Each idea gets a value, an effort and a decision. You see what to start with, and why the other ideas should wait.", "The first idea is always small enough to test with one team, on your own data."],
      links: [["AI for business tasks", "/ai-apps/ai-business-automation"], ["AI agents", "/ai-apps/ai-agent-development"]],
      head: "AI ideas for a trading company", sub: "Beirut, 40 employees", badge: "Sample report",
      cols: ["Idea", "Value", "Effort", "Our advice"],
      rows: [["Read supplier invoices into the accounts", "High", "Medium", "Build first"], ["Answer common questions on WhatsApp", "High", "Medium", "Build second"], ["Score new leads in the CRM", "Medium", "Low", "Already in Zoho"], ["Predict sales for next year", "Low", "High", "Wait for more data"], ["Write contracts without a person", "Low", "High", "Do not build"]],
      note: NOTE,
    },
    marketsKicker: "By department", marketsHeading: "Where AI helps companies in Lebanon today",
    marketsLead: "These tasks have clear rules and repeat every day, so they are a good place to start.",
    markets: [
      { t: "Sales", d: "Lead scores, customer summaries and draft emails <a href=\"/solutions/ai-productivity-software\">inside the CRM</a>." },
      { t: "Accounting", d: "Supplier invoices read into the accounts, and <a href=\"/ai-apps/accounting-ai-agent\">payments matched to invoices</a> for your accountant to check." },
      { t: "Customer service", d: "Common questions answered on <a href=\"/ai-apps/whatsapp-ai-agent\">WhatsApp in Arabic and English</a>, and difficult ones passed to your team." },
      { t: "Human resources", d: "Staff questions about leave and company rules answered <a href=\"/ai-apps/hr-ai-agent\">from your own policies</a>." },
      { t: "Stock and purchasing", d: "Low stock found early and <a href=\"/ai-apps/erp-ai-agent\">purchase orders prepared</a> for approval." },
      { t: "Documents", d: "Dates, amounts and names taken from <a href=\"/ai-apps/ai-document-processing\">contracts and invoices</a>, with a person checking the result." },
    ],
    steps: [
      { t: "First meeting", d: "A free talk, online or at our office in Beirut Digital District, about what you want to improve." },
      { t: "Your daily work", d: "We sit with the people who do the work and note the steps they repeat." },
      { t: "Your data", d: "We check what you have, where it is kept and how clean it is." },
      { t: "The list", d: "You get each idea with its value, its effort and our advice, in writing." },
      { t: "One small test", d: "We test the first idea with one team before you decide on more." },
    ],
    notFit: [
      "If your sales, stock or accounts are still on paper, put them in one system first. AI needs clear data to read.",
      "If you only want help writing texts, a normal AI chat subscription is enough. You do not need a project.",
    ],
    faqsFirst: [
      { q: "Do you offer AI consulting in Beirut in person?", a: "Yes. Our head office is in Beirut Digital District. We meet you there or at your company, and we also work on site in other parts of Lebanon." },
      { q: "How much does AI consulting cost?", a: "The first meeting is free. After it, you receive a written scope and price, based on the number of departments and tasks we study. You decide before any paid work starts." },
      { q: "Which AI tools do you work with?", a: "We start with Zia, the AI inside Zoho. When the task needs more, we compare AI services by language, monthly cost and where your data is processed. The choice is yours." },
      { q: "Does AI work well in Arabic and Lebanese dialect?", a: "Written Arabic works well for many tasks. Lebanese dialect and voice are harder, and results change from one tool to another. We test with your own messages before you pay for a full project." },
      { q: "Can you also build what you recommend?", a: "Yes. Our team builds AI agents, chatbots and document reading, and connects them to Zoho and other systems. You can also take our list and work with another company." },
    ],
  },

  "/markets/oman": {
    services: {
      title: "Zoho services for companies in Oman",
      lead: "One team for the licences, the setup and the support, in Arabic and English.",
      items: [
        ["Zoho licences in Oman", "New licences, extra users and renewals through a Zoho Authorized Partner. The account stays in your company's name.", "/services/zoho-licenses"],
        ["Implementation", "We study your work, set up the apps, test them with your data and start with your team.", "/services/zoho-implementation"],
        ["Data migration", "Customers, items, balances and history moved from Excel or your old system, and checked with you.", "/services/zoho-migration"],
        ["Customization", "Forms, approvals and documents that follow your own steps, in Arabic and English.", "/services/zoho-customization"],
        ["Training", "Short online sessions for each role, on your own system.", "/services/zoho-training"],
        ["Support after the start", "Questions answered, faults fixed and changes made by the team that built your system.", "/services/zoho-support"],
      ],
    },
    example: {
      title: "Is your company ready for Fawtara?",
      text: ["An electronic invoice can be refused when the customer or tax details are wrong. So the work starts with your data, months before your date.", "We check your records in Zoho Books, give you the list to correct and test your invoices with your team."],
      links: [["How we move and clean your data", "/services/zoho-migration"], ["Zoho Books", "/zoho-products/books"]],
      head: "Fawtara readiness check", sub: "Muscat Equipment LLC", badge: "71 to correct",
      cols: ["Records", "Ready", "To correct"],
      rows: [["Customers with a correct VAT number", "412", "34"], ["Items with the right VAT code", "1,280", "32"], ["Suppliers with full details", "96", "5"], ["Invoice designs in Arabic and English", "3", "0"]],
      total: ["Total to correct before your date", "", "71"],
      note: NOTE,
    },
    faqsFirst: [
      { q: "Can we buy or renew Zoho licences in Oman through you?", a: "Yes. As a Zoho Authorized Partner, we handle new licences, extra users and renewals together with the setup. The account stays in your company's name." },
      { q: "Can we move our current Zoho account to you as our partner?", a: "Yes. You keep the same account, users and data. We review your setup first, then we agree with you on what to improve." },
    ],
  },

  "/markets/saudi-arabia": {
    services: {
      title: "Zoho implementation in Riyadh and across Saudi Arabia",
      lead: "From the first meeting to daily support, with one team in Riyadh and Beirut.",
      items: [
        ["Zoho CRM implementation", "Your sales steps, WhatsApp, quotes in riyals and reports, set up and tested with your salespeople.", "/solutions/zoho-crm-implementation"],
        ["Customization", "Arabic and English forms, approvals, documents and small apps that follow the way you work.", "/services/zoho-customization"],
        ["Training", "Sessions for each role on your own system, in Arabic or English, online or in person by arrangement.", "/services/zoho-training"],
        ["Data migration", "Customers, items and balances moved from your old system and checked before you start.", "/services/zoho-migration"],
        ["Repair of an existing setup", "If your Zoho does not work well, we review it and correct it in order of importance.", "/services/zoho-audit"],
        ["Licences and support", "New licences, renewals and yearly support from the same team that knows your system.", "/services/zoho-support"],
      ],
    },
    faqsFirst: [
      { q: "How does a Zoho implementation in Riyadh work?", a: "We start with a meeting at our office in Al Olaya or online. You approve a plan with dates, then we set up the apps, move your data, train your team and stay with you after the start." },
      { q: "Can you customize our existing Zoho system in Riyadh?", a: "Yes. We review what you have, then add the fields, approvals, Arabic documents or apps you need. You do not have to start again from zero." },
      { q: "Do you offer Zoho training in Riyadh?", a: "Yes, in Arabic or English, on your own system. Training is online or in person by arrangement, with separate sessions for sales, accounts, HR and administrators." },
      { q: "Do you also work with companies in Bahrain?", a: "Yes. If you have companies in both countries, each one keeps its own accounts, currency and VAT, and management sees one report. Read more about <a href=\"/markets/bahrain\">Zoho in Bahrain</a>." },
    ],
  },
};

// find(path) returns the entry object; called once from build.js.
function apply(find) {
  for (const [path, x] of Object.entries(ENTRIES)) {
    const e = find(path);
    if (!e) throw new Error("nearPageOne: no page " + path);
    const { faqsFirst, ...rest } = x;
    Object.assign(e, rest);
    if (faqsFirst) e.faqs.unshift(...faqsFirst);
  }
}
module.exports = { apply };
