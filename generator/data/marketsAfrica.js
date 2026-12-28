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
      "We manage projects in Egypt online from Beirut, during your working day, in Arabic or English. Visits can be arranged."
    ],
    local: [
      { title: "Electronic invoicing", text: "Zoho Books is connected to the Egyptian Tax Authority through a certified connector. We prepare your item codes and test your invoices before you start." },
      { title: "Electronic receipts for shops", text: "If your company must send electronic receipts, we prepare the point of sale for them. Your tax advisor confirms the date." },
      { title: "Egyptian pounds and foreign currencies", text: "Accounts in Egyptian pounds, with dollars and euros for imports, exports and foreign clients." },
      { title: "Arabic for every team", text: "Screens, invoices and training in Arabic, with English for the users who prefer it." }
    ],
    zoho: "Most companies start with Zoho Books with electronic invoicing and Zoho CRM for sales, then add Zoho Inventory for stock and Zoho People for staff. Zoho has no data centre in Egypt, so we choose the region of your account with you at the start.",
    software: "We build distributor portals, mobile apps and connections to payment gateways. WhatsApp can be connected to your CRM, so each conversation stays with the customer's record.",
    zohoApps: ["books", "crm", "inventory", "people", "analytics"],
    faqs: [
      { q: "Are you based in Egypt?", a: "No. CSP4TECH has offices in Beirut Digital District, Riyadh and Noida. Egyptian clients are served remotely from there, in Arabic or English. There is no CSP4TECH entity or local team in Egypt, and any travel to Cairo would be by arrangement." },
      { q: "Can Zoho Books issue Egyptian e-invoices?", a: "Yes, through a certified connector between Zoho Books and the Egyptian Tax Authority platform, which signs and submits invoices and writes back the validation reference. We test it with your real invoice types on the ETA pre-production portal before going live." },
      { q: "Do you handle the e-receipt system for shops?", a: "We design the sales and point-of-sale flow so receipts can be reported to the ETA where your business is required to. Whether and when your company falls under the e-receipt system is confirmed with your tax advisor, since the ETA adds taxpayers in groups." },
      { q: "Will the time difference be a problem?", a: "Very little. Cairo and Beirut keep the same clock for most of the year, so workshops and support happen in the same working day. We configure the Egyptian Friday-Saturday weekend in calendars, timesheets and service hours." }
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
      { q: "Are you based in Morocco?", a: "No. CSP4TECH has offices in Beirut Digital District, Riyadh and Noida, and Moroccan clients are served remotely. There is no CSP4TECH entity or local team in Morocco." },
      { q: "Can you deliver the system in French?", a: "Our working languages are Arabic and English. We do not write French or train in French. French field labels, templates and user guides are produced with your team or a translator you appoint, and we plan that step into the project." },
      { q: "What about the time difference?", a: "Morocco is one to two hours behind Beirut depending on the season. Most of the day overlaps, so live workshops, reviews and support fit comfortably in both working days." },
      { q: "Is Zoho Books ready for Moroccan electronic invoicing?", a: "We configure Zoho Books for your current invoicing and tax rules as your accountant confirms them, and we review the setup when new electronic invoicing requirements apply to you. Where a direct connection to a government platform is needed, we plan the integration as part of the project." }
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
      "We manage projects in Tunisia online from Beirut. Setup and training are in Arabic or English. If your team works in French, we prepare the system so French texts can be added with you."
    ],
    local: [
      { title: "Electronic invoicing in Tunisia", text: "Tunisia has a national electronic invoicing platform. Your accountant confirms if it applies to you, and we plan the connection before you start." },
      { title: "Export companies", text: "Accounts in Tunisian dinars, with euros and dollars for clients abroad and clear exchange differences." },
      { title: "Languages in Tunisia", text: "Arabic and English from us, and French labels and templates prepared together with your team." },
      { title: "The Tunisian working week", text: "Leave and service hours follow the Saturday and Sunday weekend, the same as your clients in Europe." }
    ],
    zoho: "Most companies start with Zoho CRM for sales and Zoho Books for invoices and accounts, then add Zoho Projects for service companies and Zoho People for staff. Zoho has no data centre in Tunisia, so we choose the region of your account with you at the start.",
    software: "We build client portals for export companies, mobile apps, and connections between Zoho and your bank or payment provider.",
    zohoApps: ["crm", "books", "projects", "people", "analytics"],
    faqs: [
      { q: "Are you based in Tunisia?", a: "No. CSP4TECH has offices in Beirut Digital District, Riyadh and Noida. Tunisian clients are served remotely, and there is no CSP4TECH entity or local team in Tunisia." },
      { q: "Can Zoho connect to Tunisia's e-invoicing platform?", a: "Where your business must use the national platform, we plan the connection between Zoho Books and the platform as part of the project and test it with your real invoices. Your accountant confirms whether and how it applies to you." },
      { q: "Can you work in French?", a: "We work in Arabic and English. French content is produced with your team or a translator, and we build that step into the plan." },
      { q: "How do remote projects work in practice?", a: "Workshops and training run over video calls during the shared working day, with a test environment you can use between sessions. With one or two hours between Tunis and Beirut, most of the day is shared." }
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
      "We manage projects in Algeria online from Beirut. Setup and training are in Arabic or English, and French texts can be added with your team."
    ],
    local: [
      { title: "Moving from older software", text: "We bring your customers, items and balances from Excel or your current program, and compare the figures before you change." },
      { title: "Algerian dinars and imports", text: "Accounts in dinars, with euros and dollars for purchases from abroad." },
      { title: "Tax rules in Algeria", text: "Your accountant confirms the rules, and we set up invoices and reports to follow them." },
      { title: "The Algerian working week", text: "Leave, timesheets and service hours follow the Friday and Saturday weekend." }
    ],
    zoho: "Most companies start with Zoho CRM and Zoho Books, then add Zoho Inventory for stock and Zoho Analytics for management reports. Zoho has no data centre in Algeria, so we choose the region of your account with you at the start.",
    software: "We build mobile apps for sales and delivery teams, client portals, and connections between Zoho and the systems you already use.",
    zohoApps: ["crm", "books", "inventory", "analytics", "creator"],
    faqs: [
      { q: "Are you based in Algeria?", a: "No. CSP4TECH has offices in Beirut Digital District, Riyadh and Noida. Algerian clients are served remotely, and there is no CSP4TECH entity or local team in Algeria." },
      { q: "Can you move our data from our current system?", a: "Yes. We export, clean and import customers, items, open invoices and balances, then run both systems side by side for an agreed period before switching over." },
      { q: "Do you work in French?", a: "We work in Arabic and English. French content is produced with your team or a translator, and we plan that step in advance." },
      { q: "Which weekend do you configure?", a: "The Algerian Friday-Saturday weekend, in leave calendars, timesheets and service hours, so balances and response times are calculated correctly." }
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
      "We manage projects in Libya online from Beirut, during your working day, in Arabic or English."
    ],
    local: [
      { title: "Libyan dinars and dollars", text: "Accounts in dinars and imports in dollars, with the exchange rate saved on each transaction." },
      { title: "One system for all cities", text: "Zoho works online, so your branches do not depend on a server in one office." },
      { title: "Arabic screens and training", text: "Screens, documents and training in Arabic, with English for the users who prefer it." },
      { title: "The Libyan working week", text: "Leave, timesheets and service hours follow the Friday and Saturday weekend." }
    ],
    zoho: "Most companies start with Zoho CRM and Zoho Books, then add Zoho Inventory for stock and Zoho Analytics for management reports. We choose the region of your account with you at the start.",
    software: "We build dealer portals, mobile apps for field sales, and connections between Zoho and your suppliers' systems.",
    zohoApps: ["crm", "books", "inventory", "analytics", "people"],
    faqs: [
      { q: "Are you based in Libya?", a: "No. CSP4TECH has offices in Beirut Digital District, Riyadh and Noida, and Libyan clients are served remotely. There is no CSP4TECH entity or local team in Libya." },
      { q: "Can Zoho Books handle LYD and USD together?", a: "Yes. LYD is set as the base currency, USD is added as a foreign currency, and each transaction records the rate used, so profit, receivables and stock values stay consistent." },
      { q: "What if our internet connection is unreliable?", a: "Zoho's mobile apps keep working with weak connections for many tasks and sync when the connection returns. We plan the setup around how and where your teams actually work." },
      { q: "Can teams in different Libyan cities use the same system?", a: "Yes. Zoho runs in the cloud, so branches in Tripoli, Benghazi or elsewhere work in one system with their own roles and permissions, and management sees all branches together." }
    ]
  }
];
