// Search update, 28 December 2026. Made after comparing the owner's keyword
// sheet (1,399 keywords) with the finished pages.
// DESCS: search descriptions that were cut off in Google (over 160 characters).
// FAQS: questions people search for that no page answered yet.
const DESCS = {
  "/markets/saudi-arabia": "Zoho Authorized Partner serving Saudi Arabia from Riyadh. CRM, ERP, Zoho Books, ZATCA e-invoicing, implementation and training in Arabic and English.",
  "/services/zoho-customization": "Zoho CRM customization services: custom modules, workflows, access rules, Deluge automation and Creator apps tailored to your business processes.",
  "/services/zoho-migration": "Move to Zoho CRM from Salesforce, HubSpot or Excel. Plan data mapping, duplicate resolution, trial imports, reconciliation and the final cutover.",
  "/services/zoho-consulting": "Zoho consulting services for MENA businesses: choose CRM, Zoho One or ERP, plan integrations and compare implementation scope before investing.",
  "/services/zoho-implementation": "Zoho implementation services across MENA: discovery, CRM and ERP configuration, migration, UAT and training by a Zoho Authorized Partner.",
  "/solutions/ai-productivity-software": "AI CRM in Lebanon with Zoho CRM and Zia: lead scoring, customer summaries and sales insights, configured for your Zoho edition and team.",
  "/platforms/microsoft": "Microsoft Dynamics 365 implementation in Lebanon, Saudi Arabia and the UAE: Business Central ERP, Dynamics 365 Sales, Power Apps, Power Automate and Power BI.",
  "/contact-us": "Contact CSP4TECH for a free ERP and CRM consultation. Offices in Beirut, Riyadh and Noida, serving the whole MENA region. We reply within one business day.",
  "/terms": "The terms for using the CSP4TECH website: what the content covers, the limits of the information published here, and how these terms may change.",
  "/privacy-policy": "What CSP4TECH collects through this website, how contact details are used, how long they are kept, and how to ask for your information to be removed.",
  "/solutions": "ERP and CRM solutions for companies in Lebanon, Saudi Arabia, UAE, Iraq and MENA, with industry-specific accounting, inventory and HR implementation.",
  "/solutions/zoho-one-implementation-lebanon": "Zoho One implementation in Lebanon by a Zoho Authorized Partner in Beirut: the right apps, in the right order, set up for USD, LBP, VAT and Arabic.",
  "/solutions/erp-software-for-smes-lebanon": "ERP software for small and medium businesses in Lebanon: Zoho One with USD and LBP, 11% VAT and Arabic. Start with one department and grow from there.",
  "/solutions/erp-implementation-companies-lebanon": "How to choose an ERP implementation company in Lebanon: types of partners, how to check their status, the questions to ask and the warning signs.",
  "/blog": "Zoho, ERP and CRM guides for Lebanon, the Gulf and North Africa: Zoho One, Books, ZATCA and UAE e-invoicing, VAT and accounting in two currencies.",
  "/blog/zoho-tables-in-zoho-one-guide": "Zoho Tables sits between a spreadsheet and a database and is now part of Zoho One. What it does, practical uses, and when to use Creator instead.",
  "/blog/best-crm-software-lebanon-middle-east": "Zoho CRM, Salesforce, Dynamics 365, HubSpot and Odoo compared for Lebanon and the Middle East: Arabic, WhatsApp, local data centres, currencies and cost.",
  "/blog/top-business-software-lebanon": "The main software Lebanese companies use for CRM, accounting, HR, customer support and email, what to check for Lebanon, and why we put Zoho first.",
  "/blog/zoho-expense-business-travel-middle-east": "Zoho Expense now combines travel booking, expenses and corporate cards with AI. What is new, what is available in the region today, and how to set it up.",
  "/blog/whats-new-in-zoho-2026": "AI agents, Zoho Tables, the new Zoho Expense, Cliq 7.0, Zoho MCP and UAE data centres: the Zoho updates of 2026 that matter for companies in the region.",
  "/blog/zoho-vs-odoo": "Zoho vs Odoo compared: hosting, Arabic, ZATCA and Egypt e-invoicing, manufacturing, customisation and total cost, from a team that implements both.",
  "/blog/why-service-companies-choose-zoho-nucleus-research": "Nucleus Research found 38% lower customisation costs and 18% better client onboarding among service firms on Zoho. What that means for your company.",
  "/blog/best-hr-payroll-software-lebanon-middle-east": "Zoho People and Zoho Payroll compared with other HR platforms, and what each country needs: Lebanese NSSF, Saudi GOSI, UAE WPS and gratuity.",
  "/blog/why-restaurants-catering-companies-need-erp-zoho": "Food cost, stock that expires, events and staff shifts: why spreadsheets fail restaurants and caterers, and how one ERP connects kitchen, sales and accounts.",
  "/blog/zoho-vs-microsoft-dynamics-365": "Zoho One and Zoho CRM compared with Microsoft Dynamics 365: setup, Arabic, local data centres, ZATCA, cost of ownership, and who each one suits.",
  "/blog/zoho-crm-vs-hubspot-beirut-team": "Zoho CRM vs HubSpot compared: ease of use, marketing, Arabic, WhatsApp, local data, accounting and cost as you grow, and when each is the right choice.",
  "/blog/what-is-zoho-one-guide-lebanon-gulf": "What Zoho One includes, how it differs from single Zoho apps, when it is worth it, and how companies in Lebanon, Saudi Arabia and the UAE roll it out.",
  "/lebanon/zoho-partner-baabda": "Zoho CRM, Books and People for contractors, clinics and offices in Baabda and Mount Lebanon: VAT, USD and LBP, with on-site support from Beirut.",
  "/lebanon/zoho-partner-zahle": "Zoho Books, Inventory and Creator for farms, wineries and food producers in Zahle and the Bekaa: season costing, VAT, USD and LBP, with on-site days.",
  "/lebanon/zoho-partner-byblos": "Zoho CRM, Books and Bookings for hotels, shops and offices in Byblos (Jbeil): VAT, USD and LBP, with on-site days from our Beirut office.",
  "/compare/zoho-people-vs-bamboohr": "Zoho People, BambooHR and Gusto compared on pricing and features: self-service, payroll and onboarding, and which HR software suits which business.",
  "/ai-apps": "AI agents, chatbots, document processing and automation built inside Zoho, plus custom software, mobile, web and e-commerce development.",
  "/ai-apps/hr-ai-agent": "HR AI agent for Zoho People: answers staff questions on leave, attendance and policies in Arabic or English and prepares requests for HR to approve.",
  "/ai-apps/erp-ai-agent": "ERP AI agent for Zoho: checks stock every morning, warns you before a shortage and drafts purchase orders for your approval. See a worked example.",
  "/ai-apps/crm-ai-agent": "CRM AI agent for Zoho CRM: scores each new lead, assigns it to the right salesperson, creates the follow-up and drafts the first email. See an example.",
  // Product, case study and country descriptions, 28 December 2026 (second round).
  "/markets/qatar": "ERP software and CRM systems for companies in Qatar: Zoho set up remotely in Arabic and English, with accounts in riyals and WPS payroll.",
  "/solutions/zatca-e-invoicing": "Set up ZATCA e-invoicing in Zoho Books: Phase 2, Fatoora connection, QR codes and Arabic invoices, by a Zoho Authorized Partner with a Riyadh office.",
  "/zoho-products/crm": "Zoho CRM set up by an Authorized Partner: leads, WhatsApp chats, quotes and follow-ups in one place, in Arabic and English, with training for your team.",
  "/zoho-products/books": "Zoho Books set up for VAT and more than one currency: invoices, bills, bank matching and reports, with migration from your old accounting software.",
  "/zoho-products/one": "Zoho One brings CRM, accounting, HR, stock and support under one login. See which apps to start with and how we set them up for companies in MENA.",
  "/zoho-products/people": "Zoho People for employee files, leave, attendance and reviews, set up in Arabic and English and connected to your payroll. By a Zoho Authorized Partner.",
  "/zoho-products/payroll": "Zoho Payroll for Saudi Arabia, the UAE and the Gulf: WPS files, end-of-service and social security. In Lebanon we build payroll another way.",
  "/zoho-products/inventory": "Zoho Inventory for stock, orders and warehouses: branches, reorder points, barcodes and online shops, connected to Zoho Books. Setup and training included.",
  "/zoho-products/creator": "Build custom business applications and low-code ERP workflows on Zoho Creator. Connect CRM, finance, approvals and mobile forms with CSP4TECH.",
  "/zoho-products/analytics": "Zoho Analytics dashboards for sales, stock, money and staff: data from Zoho, Excel and other systems in one report your managers open every week.",
  "/zoho-products/desk": "Zoho Desk turns emails, WhatsApp messages and calls into tickets with an owner and a deadline. Set up in Arabic and English, with training for your team.",
  "/case-studies": "Real projects by CSP4TECH: payments, lighting imports, real estate, services, taxi and online retail companies in Lebanon, Iraq, Morocco and Syria.",
  "/case-studies/areeba": "How areeba automated merchant onboarding in Zoho CRM for acquiring and issuing, in Lebanon and Iraq: the problem, what we built and what changed.",
  "/case-studies/atelier33": "How a lighting importer prices large quotations from the real landed cost of each item, by shipping route and incoterm, inside Zoho CRM.",
  "/case-studies/kapitano": "How an online shop in Syria connected its website to Zoho CRM, so customers and orders reach the sales and service team in one place.",
  "/zoho-products/bigin": "Zoho Bigin is a simple CRM for small teams in Lebanon leaving Excel: contacts, deals, WhatsApp and a phone app. We set it up and train your team.",
  "/zoho-products/peopleplus": "Zoho People Plus brings hiring, employee files, leave, shifts, training and expenses into one HR system. Setup and training in Arabic or English.",
  "/zoho-products/qntrl": "Qntrl turns purchases, contracts and internal requests into clear steps with an owner, a deadline and a full record. Set up by CSP4TECH in Lebanon.",
  "/zoho-products/workerly": "Zoho Workerly helps staffing offices manage temporary workers, placements, timesheets and invoices in one place. Setup and training in Lebanon.",
  "/zoho-products/campaigns": "Zoho Campaigns sends email campaigns to the customers in your CRM, and shows who opened, clicked and bought. Setup and training in Arabic or English.",
  "/zoho-products/workplace": "Zoho Workplace gives your team email, files, documents, chat and meetings in one package. We move your current email and train your team in Lebanon.",
  "/zoho-products/fsm": "Zoho FSM for installation and maintenance teams: work orders, technician schedules, a phone app, service reports and invoices. Setup in Lebanon.",
  "/zoho-products/expense": "Zoho Expense lets staff photograph receipts and send claims for approval, then passes them to your accounts. Company rules set up by CSP4TECH.",
  "/zoho-products/directory": "Zoho Directory gives each employee one secure login for all apps, and lets you stop access the same day someone leaves. Setup in Lebanon.",
  "/zoho-products/learn": "Zoho Learn keeps company guides, training courses and tests in one place, so new employees learn faster. Set up in Arabic or English in Lebanon.",
  "/zoho-products/assist": "Zoho Assist lets your support team see and fix a computer from a distance, safely and with permission. Setup and training for teams in Lebanon.",
  "/zoho-products/forms": "Zoho Forms builds online forms for orders, requests and surveys, and sends each answer to Zoho CRM or your team. Setup in Arabic or English.",
  "/zoho-products/notebook": "Zoho Notebook keeps notes, lists, photos and files together on the phone and computer, for one person or a whole team. Help from CSP4TECH in Lebanon.",
  "/zoho-products/projects": "Zoho Projects shows tasks, deadlines, working hours and budget for every project, and prepares the hours to invoice. Setup and training in Lebanon.",
  "/zoho-products/flow": "Zoho Flow connects your apps so data moves by itself: a new order, form or message starts the next step without copying. Set up in Lebanon.",
  "/zoho-products/marketingplus": "Zoho Marketing Plus joins email campaigns, social media, surveys and webinars in one place, with one report for your marketing team in Lebanon.",
  "/zoho-products/cliq": "Zoho Cliq is team chat for work: channels, calls, files and alerts from your other Zoho apps, on the phone and computer. Setup in Lebanon.",
  "/zoho-products/crmplus": "Zoho CRM Plus puts sales, customer support, campaigns and reports in one system, so every team sees the same customer. Setup and training in Lebanon.",
  "/zoho-products/sign": "Zoho Sign lets customers and staff sign contracts, offers and forms online, with reminders and a full record of who signed and when. Setup in Lebanon.",
  "/zoho-products/catalyst": "Zoho Catalyst is a cloud platform for developers who build apps and functions that work with Zoho. CSP4TECH plans and builds them with your team.",
  "/zoho-products/workdrive": "Zoho WorkDrive keeps company files in shared team folders, with clear access rights and older versions. We move your files and train your team.",
  "/zoho-products/bookings": "Zoho Bookings lets customers choose a free time online, sends reminders and fills your team calendar. For clinics, salons and offices in Lebanon.",
  "/zoho-products/commerce": "Zoho Commerce is an online store connected to your stock and accounts, with products, orders and payments in one place. Setup in Lebanon.",
  "/zoho-products/shifts": "Zoho Shifts plans who works, when and where, and shares the schedule on the phone. For shops, restaurants and clinics in Lebanon. Setup included.",
  "/zoho-products/lens": "Zoho Lens lets your technician see the problem through the customer's phone camera and guide the repair from a distance. Setup in Lebanon.",
  "/zoho-products/apptics": "Zoho Apptics shows how people use your mobile app, where it crashes and which screens they leave. Set up for app teams in Lebanon.",
  "/zoho-products/pos": "Zoho POS connects the cashier with stock and accounts, for shops in Lebanon and the Gulf. See where it is available and how we set it up.",
  "/zoho-products/checkout": "Zoho Checkout creates simple payment pages for one-time or repeated payments, without a full online store. See what works in Lebanon.",
  "/zoho-products/serviceplus": "Zoho Service Plus joins support tickets, remote help and field visits, so each customer problem has one history. Setup and training in Lebanon.",
  "/zoho-products/mail": "Zoho Mail gives your company email on its own domain, without ads, on phone and computer. We move your old email without losing messages.",
  "/zoho-products/dataprep": "Zoho DataPrep cleans messy data before it reaches your reports: duplicates, empty fields and different formats. Set up by CSP4TECH in Lebanon.",
  "/zoho-products/billing": "Zoho Billing sends repeated invoices, follows renewals and reminds customers who have not paid. For subscriptions and yearly contracts in Lebanon.",
  "/zoho-products/zeptomail": "ZeptoMail sends the automatic emails of your website and apps, such as invoices, codes and confirmations, so they reach the inbox. Setup in Lebanon.",
  "/zoho-products/financeplus": "Zoho Finance Plus joins accounting, invoices, stock and expenses in one package, so your finance team works on the same numbers. Setup in Lebanon.",
  "/zoho-products/recruit": "Zoho Recruit follows every candidate from application to job offer, for company HR teams and recruitment offices in Lebanon. Setup and training.",
  "/zoho-products/practice": "Zoho Practice helps accounting firms manage clients, tasks, deadlines and documents in one place, and work with clients on Zoho Books.",
  "/zoho-products/analyticsplus": "Zoho Analytics Plus joins data preparation, reports, dashboards and presentations, with AI help to ask questions in plain words. Setup in Lebanon.",
  "/zoho-products/meeting": "Zoho Meeting runs online meetings and webinars from the browser, with recording and invitations. Set up with your calendar and Zoho CRM.",
  "/zoho-products/social": "Zoho Social plans posts, answers comments and shows results for Facebook, Instagram, LinkedIn and more in one place. Setup in Lebanon.",
  "/zoho-products/contracts": "Zoho Contracts helps you write, approve, sign and renew contracts, with alerts before each important date. Set up by CSP4TECH in Lebanon.",
  "/zoho-products/salesiq": "Zoho SalesIQ adds live chat and chatbots to your website, in Arabic and English, and sends each new contact to Zoho CRM. Setup in Lebanon.",
  "/zoho-products/invoice": "Zoho Invoice makes quotes and invoices for freelancers and small companies, and reminds customers who have not paid. Help in Arabic or English.",
  "/case-studies/allo-taxi": "How Allo Taxi manages its customers, company accounts and customer service in one place on Zoho CRM Plus: the problem, what we built and what changed.",
  "/case-studies/class-a-properties": "How Class A Properties follows every enquiry and deal in Zoho CRM, from the first message to closing: the problem, what we built and what changed.",
  "/case-studies/avais-real-estate": "How Avais Real Estate Group moved sales, finance and its team to Zoho One, so leads, deals, invoices and people are managed in one system.",
};

const CHOOSE = { q: "How do we choose the right CRM for our company?", a: "Start with how you sell, count the people who will use it every day, and ask every vendor the same questions. Our <a href=\"/blog/how-to-choose-a-crm\">guide to choosing a CRM</a> lists what to compare and the mistakes to avoid." };

const FAQS = {
  "/integrations/whatsapp-zoho-integration": [
    { q: "Can we have one inbox for WhatsApp, Instagram and Facebook?", a: "Yes. Zoho Desk brings WhatsApp, Instagram and Facebook Messenger chats into one omnichannel inbox, and each chat can be assigned to a person on your team. We connect it to Zoho CRM, so sales and support see the same customer." },
  ],
  "/solutions/client-portals": [
    { q: "Can you build a B2B ordering portal for our customers?", a: "Yes. In a B2B portal, each customer signs in, sees their own prices, places orders and follows invoices and deliveries. The orders arrive in your system without typing them again." },
    { q: "Can suppliers have a vendor portal?", a: "Yes. In a vendor portal, suppliers receive purchase orders, confirm quantities and dates, upload invoices and see what has been paid." },
    { q: "Do you build school and ticketing portals too?", a: "Yes. In a school portal, parents see fees, attendance and announcements. In a ticketing portal, customers or staff open a request and follow it until it is closed." },
  ],
  "/solutions/distribution-erp-software": [
    { q: "Does it include a field sales app for van sales?", a: "Yes. The sales rep opens the day's route on a phone, takes the order, issues the invoice from the van's stock and records the payment. The office sees it in the system." },
    { q: "How does cash van management work?", a: "Each van is a small warehouse with its own stock and cash. At the end of the day, the system compares what was loaded, sold, returned and collected, so any difference is clear." },
  ],
  "/services/zoho-support": [
    { q: "Do you offer annual support contracts (AMC)?", a: "Yes. We can agree a yearly support contract for your Zoho system. It lists what is covered, who you contact and how changes are requested, and it is written before it starts." },
  ],
  "/solutions/zoho-pricing-lebanon": [
    { q: "Do we get a better Zoho price through a partner?", a: "Zoho sets the licence prices, so do not expect a big difference. A partner saves you money in another way: the right edition, no unused licences and a setup that does not have to be repeated. If Zoho has an offer that applies to you, we tell you." },
  ],
  "/solutions/crm-software-saudi-arabia": [
    CHOOSE,
  ],
  "/solutions/crm-software-uae": [
    CHOOSE,
  ],
  "/solutions/crm-software-lebanon": [
    CHOOSE,
    { q: "How much does a CRM cost in Lebanon?", a: "There are two parts: the licence, paid per user, and the setup, which depends on your data, your channels and the size of your team. Our guide to <a href=\"/solutions/zoho-pricing-lebanon\">Zoho pricing in Lebanon</a> explains the licence side, and we give you a clear offer for the setup after a free consultation." },
    { q: "Do you offer CRM consulting and training in Lebanon?", a: "Yes. Our CRM consultants work from Beirut and visit companies across Lebanon. They study how you sell, set up the CRM and train your team in Arabic or English, on your own data." },
    { q: "Is it a sales management software too?", a: "Yes. Managers see targets, open deals, follow-ups and results for each salesperson, and the system reminds the team about every quotation that needs an answer." },
  ],
  "/zoho-products/creator": [
    { q: "Can Zoho Creator work as asset tracking software?", a: "Yes. We build an asset management app that shows each item, where it is, who has it, its warranty and its next maintenance. Your team can scan a barcode or QR code from a phone." },
    { q: "Can you build an admin dashboard for our team?", a: "Yes. We build dashboards and internal tools that show each manager the numbers and approvals they need, with permissions for every role." },
  ],
  "/zoho-products/pos": [
    { q: "Does Zoho POS work in Lebanon?", a: "Zoho decides in which countries it sells Zoho POS, so we check for your company first. If it is not offered in Lebanon, we connect another POS system to Zoho Books and Zoho Inventory, and your sales and stock stay in one place." },
  ],
  "/solutions/microsoft-dynamics-365-services": [
    { q: "What is the difference between Business Central, Dynamics 365 CE and F&O?", a: "Business Central is the ERP for small and medium companies. Dynamics 365 CE (Customer Engagement) is the CRM side: sales and customer service. F&O (Finance and Operations) is the ERP for large groups. Our experience is mainly with Business Central and the CRM side." },
  ],
  "/ai-apps/it-staff-augmentation": [
    { q: "Do you offer IT outsourcing in Lebanon?", a: "Yes, for business systems. We can run your ERP, CRM, integrations and custom apps for you, so you do not need a full team in-house. We do not provide network, hardware or helpdesk services for computers." },
  ],
  "/markets/saudi-arabia": [
    { q: "Are you a Zoho reseller in Saudi Arabia?", a: "Yes. We are a Zoho Authorized Partner with an office in Riyadh. We supply Zoho licences and also do the consulting, setup, training and support, so one company is responsible for the whole project." },
  ],
  "/markets/uae": [
    { q: "Can we work with a Zoho consultant in the UAE?", a: "Yes. A Zoho consultant from our team studies how you work, recommends the apps and sets them up with you online. Visits to Dubai, Abu Dhabi or Sharjah can be arranged." },
  ],
  "/industries/retail": [
    { q: "Which shops can use this retail management software?", a: "Fashion and footwear shops, jewellery and watch shops, furniture showrooms, electronics shops, bookshops, supermarkets and online stores. Each type has its own sample screen on this page." },
  ],
  "/industries/healthcare": [
    { q: "Is it a CRM for doctors and hospitals?", a: "Yes. Doctors see their appointments and patient follow-ups, reception manages bookings and calls, and the hospital's management sees the numbers. Medical records stay in your medical system." },
  ],
  "/industries/logistics": [
    { q: "Can Zoho work as an ERP for freight forwarding and cold storage?", a: "Yes, for the business side: quotations, sea and air shipments, documents, storage contracts, costs, invoices and collections. Temperature devices and customs systems stay as they are, and we connect them when they allow it." },
  ],
};

// Adds the questions to the page data. Stops the build if a page is missing
// or the question is already there, so nothing is lost silently.
function addFaqs(lists) {
  for (const [path, faqs] of Object.entries(FAQS)) {
    const list = lists(path);
    if (!Array.isArray(list)) throw new Error(`seoUpdate: no questions list for ${path}`);
    for (const f of faqs) {
      if (list.some((x) => x.q === f.q)) throw new Error(`seoUpdate: question already on ${path}: ${f.q}`);
      list.push(f);
    }
  }
}

module.exports = { DESCS, addFaqs };
