// North Africa market pages, added December 2026 so the site matches the
// countries listed on CSP4TECH's Zoho Partner profile. Same accuracy rules as
// data/markets.js: no office, staff or entity claimed in these countries, no
// claimed local clients, no tax percentages or e-invoicing deadlines (regimes
// are described qualitatively and confirmed with the client's own advisor),
// and an honest note on French, which CSP4TECH does not deliver in.
module.exports = [
  {
    slug: "egypt",
    country: "Egypt",
    kicker: "Egypt",
    title: "Zoho Partner for Egypt, Delivered Remotely in Arabic and English",
    metaTitle: "Zoho Partner in Egypt | ERP Software & CRM System",
    metaDescription:
      "ERP software and CRM systems for businesses in Egypt: Zoho CRM, Books with ETA e-invoicing, EGP accounting and HR, set up remotely in Arabic and English.",
    facts: { dataCentre: "No in-country region — chosen at sign-up", currency: "EGP", week: "Friday–Saturday weekend", languages: "Arabic, English" },
    intro: [
      "We set up Zoho for companies in Cairo, Alexandria and across Egypt. Electronic invoicing is planned first, and sales, stock, accounts and staff are connected to it.",
      "We manage your project in Egypt online from Beirut, during your working day, in Arabic or English. Visits can be arranged."
    ],
    local: [
      { title: "Electronic invoicing", text: "Zoho Books is connected to the Egyptian Tax Authority through a certified connector. We prepare your item codes and test your invoices before you start." },
      { title: "Electronic receipts for shops", text: "If your company must send electronic receipts, we prepare the point of sale for them. Your tax advisor confirms the date." },
      { title: "Egyptian pounds and foreign currencies", text: "Accounts in Egyptian pounds, with dollars and euros for imports, exports and foreign clients." },
      { title: "Arabic for every team", text: "Screens, invoices and training in Arabic, with English for the users who prefer it." }
    ],
    zoho: "We recommend starting with Zoho Books with electronic invoicing and Zoho CRM for sales, then adding Zoho Inventory for stock and Zoho People for staff. Zoho has no data centre in Egypt, so we choose the region of your account with you at the start.",
    software: "We build distributor portals, mobile apps and connections to payment gateways. WhatsApp can be connected to your CRM, so each conversation stays with the customer's record.",
    zohoApps: ["books", "crm", "inventory", "people", "analytics"],
    faqs: [
      { q: "Do you have an office in Egypt?", a: "No. Our offices are in Beirut, Riyadh and Noida. We offer our services in Egypt online, and visits to Cairo can be arranged." },
      { q: "Can Zoho Books send Egyptian electronic invoices?", a: "Yes, through a certified connector to the Egyptian Tax Authority. We test it with your own invoice types before you start." },
      { q: "What do we need for electronic invoicing in Egypt?", a: "You need your registration with the Tax Authority, an electronic signature and a code for each item. We help you prepare the item codes." },
      { q: "Do you prepare electronic receipts for shops?", a: "Yes. We prepare the point of sale to send receipts if your company is included. Your tax advisor confirms this." },
      { q: "Can the system work fully in Arabic?", a: "Yes. Screens, invoices and training are in Arabic, and any user can choose English." },
      { q: "Can WhatsApp be connected to the CRM?", a: "Yes. Messages are saved with the customer's record, so any salesperson can continue the conversation." }
    ]
  },
  {
    slug: "morocco",
    country: "Morocco",
    kicker: "Morocco",
    title: "Zoho Implementation for Businesses in Morocco",
    metaTitle: "Zoho Partner in Morocco | ERP Software & CRM System",
    metaDescription:
      "ERP software and CRM systems for companies in Morocco: Zoho set up remotely in Arabic and English, with MAD accounting and a clear plan for French content.",
    facts: { dataCentre: "No in-country region — chosen at sign-up", currency: "MAD", week: "Saturday–Sunday weekend", languages: "Arabic, English (French handled with your team)" },
    intro: [
      "We set up Zoho for companies in Morocco. Customers, documents, invoices and accounts work together in one system, in Moroccan dirhams and foreign currencies.",
      "We manage projects in Morocco online from Beirut. Setup and training are in Arabic or English. If your team works in French, we prepare the system so French labels and templates can be added with you."
    ],
    local: [
      { title: "Dirhams and foreign currencies", text: "Accounts in dirhams, with euros and dollars for exports, imports and clients abroad." },
      { title: "Tax and invoicing", text: "We set up Zoho Books with the rules your accountant confirms, and we keep it ready for electronic invoicing." },
      { title: "Languages", text: "Arabic and English from us, and French texts added together with your team." },
      { title: "The Moroccan working week", text: "Leave and service hours follow the Saturday and Sunday weekend, the same as your European clients." }
    ],
    zoho: "Most companies start with Zoho CRM for sales and Zoho Books for invoices and accounts, then add Zoho Desk for customer service and Zoho Inventory for stock. Zoho has no data centre in Morocco, so we choose the region of your account with you at the start.",
    software: "We build web portals and mobile apps, and we connect Zoho to payment providers in Morocco. AI can summarise new requests for your team to approve.",
    zohoApps: ["crm", "books", "desk", "inventory", "analytics"],
    faqs: [
      { q: "Do you have an office in Morocco?", a: "No. Our offices are in Beirut, Riyadh and Noida. We work with companies in Morocco online." },
      { q: "Can our team use the system in French?", a: "Yes, Zoho has French screens. Our setup and training are in Arabic or English, and your team or a translator prepares the French texts for your documents." },
      { q: "Is electronic invoicing required in Morocco?", a: "Morocco is introducing it in stages. Your accountant confirms the date for your company, and we keep your customer and invoice details complete and ready." },
      { q: "Can we invoice in dirhams and euros?", a: "Yes. Your accounts are in dirhams, and you can invoice in euros or dollars with the exchange rate saved." },
      { q: "Is the time difference a problem?", a: "No. Morocco and Beirut share most of the working day, so meetings and support are easy to plan." },
      { q: "Have you worked with a company in Morocco?", a: "Yes. Morocco Welcome manages its customers, documents and invoices in one system. You can read its story on this website." }
    ]
  },
  {
    slug: "tunisia",
    country: "Tunisia",
    kicker: "Tunisia",
    title: "Zoho Implementation for Businesses in Tunisia",
    metaTitle: "Zoho Partner in Tunisia | ERP Software & CRM System",
    metaDescription:
      "ERP software and CRM systems for companies in Tunisia: Zoho set up remotely in Arabic and English, with TND accounting and e-invoicing planning.",
    facts: { dataCentre: "No in-country region — chosen at sign-up", currency: "TND", week: "Saturday–Sunday weekend", languages: "Arabic, English (French handled with your team)" },
    intro: [
      "We set up Zoho for companies in Tunis and across Tunisia, including companies that export. Sales, invoices, projects and accounts work in one system, in dinars and euros.",
      "We manage your project in Tunisia online from Beirut. Setup and training are in Arabic or English. If your team works in French, we prepare the system so French texts can be added with you."
    ],
    local: [
      { title: "Electronic invoicing in Tunisia", text: "Tunisia has a national electronic invoicing platform. Your accountant confirms if it applies to you, and we plan the connection before you start." },
      { title: "Export companies", text: "Accounts in Tunisian dinars, with euros and dollars for clients abroad and clear exchange differences." },
      { title: "Languages in Tunisia", text: "Arabic and English from us, and French labels and templates prepared together with your team." },
      { title: "The Tunisian working week", text: "Leave and service hours follow the Saturday and Sunday weekend, the same as your clients in Europe." }
    ],
    zoho: "We recommend starting with Zoho CRM for sales and Zoho Books for invoices and accounts, then adding Zoho Projects for service companies and Zoho People for staff. Zoho has no data centre in Tunisia, so we choose the region of your account with you at the start.",
    software: "We build client portals for export companies, mobile apps, and connections between Zoho and your bank or payment provider.",
    zohoApps: ["crm", "books", "projects", "people", "analytics"],
    faqs: [
      { q: "Do you have an office in Tunisia?", a: "No. Our offices are in Beirut, Riyadh and Noida. We offer our services in Tunisia online." },
      { q: "Is electronic invoicing required in Tunisia?", a: "It is required for more companies each year, and the 2026 finance law added services. Your accountant confirms if your company is included." },
      { q: "Can Zoho connect to El Fatoora?", a: "We study the connection for your company before the project starts, and we test it with your own invoices." },
      { q: "Can we invoice clients in Europe in euros?", a: "Yes. Your accounts stay in Tunisian dinars, and the exchange difference is calculated when you are paid." },
      { q: "Do you work in French?", a: "We work in Arabic and English. French texts for your documents are prepared with your team or a translator." },
      { q: "How do online projects work?", a: "We meet by video, set up the system step by step, and you test each part before we continue." }
    ]
  },
  {
    slug: "algeria",
    country: "Algeria",
    kicker: "Algeria",
    title: "Zoho Implementation for Businesses in Algeria",
    metaTitle: "Zoho Partner in Algeria | ERP Software & CRM System",
    metaDescription:
      "ERP software and CRM systems for businesses in Algeria: Zoho set up remotely in Arabic and English, with DZD accounting and Arabic interfaces.",
    facts: { dataCentre: "No in-country region — chosen at sign-up", currency: "DZD", week: "Friday–Saturday weekend", languages: "Arabic, English (French handled with your team)" },
    intro: [
      "We set up Zoho for companies in Algiers, Oran and across Algeria. If your sales, stock and invoices are in separate files today, we bring them into one system.",
      "We manage your project in Algeria online from Beirut. Setup and training are in Arabic or English, and French texts can be added with your team."
    ],
    local: [
      { title: "Moving from older software", text: "We bring your customers, items and balances from Excel or your current program, and compare the figures before you change." },
      { title: "Algerian dinars and imports", text: "Accounts in dinars, with euros and dollars for purchases from abroad." },
      { title: "Tax rules in Algeria", text: "Your accountant confirms the rules, and we set up invoices and reports to follow them." },
      { title: "The Algerian working week", text: "Leave, timesheets and service hours follow the Friday and Saturday weekend." }
    ],
    zoho: "We recommend starting with Zoho CRM and Zoho Books, then adding Zoho Inventory for stock and Zoho Analytics for management reports. Zoho has no data centre in Algeria, so we choose the region of your account with you at the start.",
    software: "We build mobile apps for sales and delivery teams, client portals, and connections between Zoho and the systems you already use.",
    zohoApps: ["crm", "books", "inventory", "analytics", "creator"],
    faqs: [
      { q: "Do you have an office in Algeria?", a: "No. Our offices are in Beirut, Riyadh and Noida. We offer our services in Algeria online." },
      { q: "Can you move our data from Excel or an old program?", a: "Yes. We move your customers, items, open invoices and balances, and you compare the figures before you change to the new system." },
      { q: "Will our work stop during the change?", a: "No. The old and new systems work together for an agreed period, until your figures match." },
      { q: "Can we buy in euros and sell in Algerian dinars?", a: "Yes. Import costs are added to each item, so you see the real cost in dinars." },
      { q: "Which languages do you use for training in Algeria?", a: "Arabic or English. French labels and documents can be added with your team or a translator." },
      { q: "Can sales teams use the system on their phones?", a: "Yes. They can see customers, prices and stock, and enter orders during the visit." }
    ]
  },
  {
    slug: "libya",
    country: "Libya",
    kicker: "Libya",
    title: "Zoho Implementation for Businesses in Libya",
    metaTitle: "Zoho Partner in Libya | ERP Software & CRM System",
    metaDescription:
      "ERP software and CRM systems for businesses in Libya: Zoho set up remotely in Arabic and English, with LYD and USD accounting and Arabic interfaces.",
    facts: { dataCentre: "No in-country region — chosen at sign-up", currency: "LYD (USD often alongside)", week: "Friday–Saturday weekend", languages: "Arabic, English" },
    intro: [
      "We set up Zoho for companies in Tripoli, Benghazi, Misrata and across Libya. Sales, stock and accounts work in one system, in dinars and dollars, for all your branches.",
      "We manage your project in Libya online from Beirut, during your working day, in Arabic or English."
    ],
    local: [
      { title: "Libyan dinars and dollars", text: "Accounts in dinars and imports in dollars, with the exchange rate saved on each transaction." },
      { title: "One system for all cities", text: "Zoho works online, so your branches do not depend on a server in one office." },
      { title: "Arabic screens and training", text: "Screens, documents and training in Arabic, with English for the users who prefer it." },
      { title: "The Libyan working week", text: "Leave, timesheets and service hours follow the Friday and Saturday weekend." }
    ],
    zoho: "We recommend starting with Zoho CRM and Zoho Books, then adding Zoho Inventory for stock and Zoho Analytics for management reports. We choose the region of your account with you at the start.",
    software: "We build dealer portals, mobile apps for field sales, and connections between Zoho and your suppliers' systems.",
    zohoApps: ["crm", "books", "inventory", "analytics", "people"],
    faqs: [
      { q: "Do you have an office in Libya?", a: "No. Our offices are in Beirut, Riyadh and Noida. We offer our services in Libya online, in Arabic or English." },
      { q: "Can Zoho Books use Libyan dinars and dollars together?", a: "Yes. Your accounts are in dinars, dollars are added as a second currency, and you choose the exchange rate for each transaction." },
      { q: "What happens if the internet is weak?", a: "Some Zoho mobile apps can save work and send it when the connection returns. We check your main daily tasks before we choose the apps." },
      { q: "Can teams in Tripoli, Benghazi and Misrata share one system?", a: "Yes. Each branch has its own users and stock, and management sees all branches together." },
      { q: "Can we follow goods that are still on the way?", a: "Yes. Supplier orders show the expected date, and import costs are added to each item when the goods arrive." },
      { q: "Do we need our own server?", a: "No. Zoho works online, so there is no server to buy or maintain in your office." }
    ]
  }
];
