// Search update, 28 December 2026. Made after comparing the owner's keyword
// sheet (1,399 keywords) with the finished pages.
// DESCS: search descriptions that were cut off in Google (over 160 characters).
// FAQS: questions people search for that no page answered yet.
const DESCS = {
  "/contact-us": "Contact CSP4TECH for a free ERP and CRM consultation. Offices in Beirut, Riyadh and Noida, serving the whole MENA region. We reply within one business day.",
  "/terms": "The terms for using the CSP4TECH website: what the content covers, the limits of the information published here, and how these terms may change.",
  "/privacy-policy": "What CSP4TECH collects through this website, how contact details are used, how long they are kept, and how to ask for your information to be removed.",
  "/solutions": "ERP, CRM and HR software for manufacturing, retail, distribution, real estate, contracting, healthcare and NGOs in Lebanon, set up for VAT, USD and LBP.",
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
