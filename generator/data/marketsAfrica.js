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
      "Egypt is the largest market in the Arab world, and most of its companies run in Arabic first. We work with Egyptian businesses remotely from Beirut, in Arabic or English, on the same clock for most of the year. There is no CSP4TECH office or entity in Egypt, and every engagement is delivered remotely.",
      "The requirement that shapes almost every Egyptian finance project is electronic invoicing. Business invoices go through the Egyptian Tax Authority's platform, and sales to consumers are being brought into the e-receipt system in stages. So the accounting setup is not a back-office detail: it decides whether your invoices are valid at all. We plan that first, then build sales, operations and HR around it."
    ],
    local: [
      { title: "E-invoicing is part of the setup, not an add-on", text: "B2B and government invoices are submitted to the Egyptian Tax Authority platform with a digital signature, and each item needs its approved code. Zoho Books is connected to the ETA platform through a certified connector, and we map your items, customers and tax types before the first live invoice." },
      { title: "E-receipts for retail and consumer sales", text: "Businesses selling to the public are being added to the ETA e-receipt system in groups. If your company is on the list, the point of sale has to report each receipt. We check where you stand and design the sales flow so it can report correctly from day one." },
      { title: "Arabic first, English alongside", text: "Interfaces, invoice templates and training are delivered in Arabic with full right-to-left layout, or in English, per user. Mixed teams, with Arabic in operations and English in management, are normal." },
      { title: "EGP and foreign currency", text: "Books are set up with EGP as the base currency, with USD or EUR added for import, export and foreign clients, so exchange differences are tracked instead of hidden in spreadsheets." }
    ],
    zoho: "Egyptian builds usually start with Zoho Books connected to ETA e-invoicing and Zoho CRM for the sales team, then add Zoho Inventory for trading and distribution companies and Zoho People for HR records and attendance. Zoho Analytics brings sales, collections and stock into one view for management. There is no Zoho data centre in Egypt, so the hosting region is chosen deliberately at sign-up and recorded.",
    software: "Alongside Zoho we build portals, mobile apps and integrations. In Egypt that often means connecting Zoho to a local payment gateway, a distributor portal for dealers across the governorates, or a WhatsApp channel linked to the CRM, since that is where many Egyptian customers prefer to talk.",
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
      "We work with Moroccan businesses remotely from Beirut. CSP4TECH has no office, staff or entity in Morocco, and we say that first so nobody is surprised later. Morocco works a Saturday-Sunday week like Europe, and its clock runs one to two hours behind Beirut depending on the season, so most of the working day is shared.",
      "The real question in Morocco is language. Business there runs in Arabic and French, and we deliver in Arabic and English, not French. That works well when your team is comfortable in Arabic or English, and it needs planning when French is the working language. We build the system so French labels and templates can be added with your team, and we agree that step before the project starts."
    ],
    local: [
      { title: "Language, planned honestly", text: "We configure and train in Arabic or English. If your documents, invoice templates or users work in French, we prepare the structure and your team or a translator fills the French text, with time for it in the plan." },
      { title: "Tax and invoicing taken from your advisor", text: "Morocco is moving its invoicing and tax reporting towards electronic systems. We configure Zoho Books around the rules your accountant confirms at project start, and we keep the setup ready to adapt as electronic invoicing requirements are introduced." },
      { title: "MAD as the base currency", text: "Books are set up with the dirham as the base currency, with EUR and USD added for export, import and European clients, which are common for Moroccan companies." },
      { title: "A European-style week", text: "The Saturday-Sunday weekend matches Europe, so calendars, leave rules and service hours follow that week rather than the Gulf one." }
    ],
    zoho: "Moroccan projects usually start with Zoho CRM for sales and Zoho Books for invoicing and accounting, then add Zoho Desk for customer service teams and Zoho Inventory for distribution. Zoho Analytics gives management one view of sales and cash. The hosting region is chosen deliberately at sign-up, since there is no Zoho data centre in Morocco.",
    software: "We also build web portals, mobile apps and integrations, for example connecting Zoho to a Moroccan payment provider, building a dealer or partner portal, or adding AI that summarises incoming requests for a team to approve.",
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
      "We work with Tunisian companies remotely from Beirut, with no office, staff or entity in Tunisia. Tunisia's clock runs one to two hours behind Beirut depending on the season, so most of the working day overlaps, and its Saturday-Sunday week matches Europe, where many Tunisian businesses sell.",
      "Tunisia already has a national electronic invoicing platform, and its use is expanding. That makes the invoicing setup the first thing we look at in a finance project. We also plan language early: Tunisian business runs in Arabic and French, and we deliver in Arabic and English."
    ],
    local: [
      { title: "Electronic invoicing planned from the start", text: "Tunisia runs a national electronic invoicing platform, and the scope of who must use it has been widening. We confirm with your accountant whether it applies to you and design the invoicing flow and any integration it needs before go-live." },
      { title: "Export-oriented businesses", text: "Many Tunisian companies sell to Europe. We set up TND as the base currency with EUR and USD for export clients, so receivables and exchange differences are clear." },
      { title: "Arabic and English delivery, French with your team", text: "We configure and train in Arabic or English. French labels, templates and documents are prepared with your team or a translator." },
      { title: "Mostly the same working day", text: "With one or two hours between Tunis and Beirut, same-day calls and quick decisions are normal, which keeps a remote project moving." }
    ],
    zoho: "Tunisian projects usually combine Zoho CRM for sales and Zoho Books for invoicing and accounting, with Zoho Projects for service and engineering firms and Zoho People for HR records. The hosting region is chosen at sign-up, since there is no Zoho data centre in Tunisia.",
    software: "We build portals, integrations and mobile apps alongside Zoho, for example a client portal for an export business, a connection between Zoho and a local bank or payment provider, or reporting built for a board.",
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
      "We work with Algerian businesses remotely from Beirut. CSP4TECH has no office, staff or entity in Algeria. Algiers runs one to two hours behind Beirut depending on the season, and rests on Friday and Saturday, so calendars and service hours are configured for that week.",
      "Algerian companies often come to us with the same starting point: sales, stock and invoices kept in separate spreadsheets or an old desktop system, and management unable to see one set of numbers. We start there, in Arabic or English, and plan any French-language content with your team."
    ],
    local: [
      { title: "Moving off desktop software and spreadsheets", text: "Many Algerian businesses still run on local desktop accounting and Excel. We plan the data migration, the parallel run and the handover so nothing is lost when you move to Zoho." },
      { title: "DZD and foreign currency", text: "Books are set up with the dinar as the base currency, with EUR and USD for imports, which matter to many Algerian traders and distributors." },
      { title: "Arabic interfaces, French with your team", text: "We configure and train in Arabic with right-to-left layouts, or in English. French labels and documents are prepared with your team or a translator." },
      { title: "Tax rules from your accountant", text: "We configure invoices, tax treatment and reports as your accountant confirms them at project start, rather than guessing at local rules." }
    ],
    zoho: "Algerian builds typically start with Zoho CRM and Zoho Books, add Zoho Inventory for trading and distribution, and Zoho Analytics for a single management view. There is no Zoho data centre in Algeria, so the hosting region is chosen deliberately at sign-up.",
    software: "We also build custom portals, mobile apps for field sales and delivery teams, and integrations between Zoho and the systems you already use.",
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
      "We work with Libyan businesses remotely from Beirut, in Arabic or English, at most an hour apart. CSP4TECH has no office, staff or entity in Libya, and all work is delivered remotely.",
      "Libyan companies we speak to usually need one reliable system for sales, stock and money in a market where the dinar and the dollar are both part of daily business. Cloud software also removes the dependence on a single office server, which matters when teams work from several cities."
    ],
    local: [
      { title: "Dinar and dollar side by side", text: "Books are set up with LYD as the base currency and USD for imports and dollar-priced deals, with the rate you use recorded on each transaction so reports stay consistent." },
      { title: "Cloud instead of an office server", text: "Zoho runs in the cloud, so teams in different cities work in the same system, and your data does not depend on one machine in one office." },
      { title: "Arabic first", text: "Interfaces, templates and training are delivered in Arabic with right-to-left layouts, or in English, per user." },
      { title: "Close to Beirut time", text: "Tripoli and Beirut are on the same time in winter and an hour apart in summer, so remote workshops and support happen in normal working hours. We configure the Friday-Saturday weekend." }
    ],
    zoho: "Libyan projects usually start with Zoho CRM and Zoho Books, adding Zoho Inventory for trading and distribution and Zoho Analytics for management reporting. The hosting region is chosen deliberately at sign-up.",
    software: "We also build portals, mobile apps and integrations, such as a dealer portal, a field sales app or a connection between Zoho and the systems your suppliers use.",
    zohoApps: ["crm", "books", "inventory", "analytics", "people"],
    faqs: [
      { q: "Are you based in Libya?", a: "No. CSP4TECH has offices in Beirut Digital District, Riyadh and Noida, and Libyan clients are served remotely. There is no CSP4TECH entity or local team in Libya." },
      { q: "Can Zoho Books handle LYD and USD together?", a: "Yes. LYD is set as the base currency, USD is added as a foreign currency, and each transaction records the rate used, so profit, receivables and stock values stay consistent." },
      { q: "What if our internet connection is unreliable?", a: "Zoho's mobile apps keep working with weak connections for many tasks and sync when the connection returns. We plan the setup around how and where your teams actually work." },
      { q: "Can teams in different Libyan cities use the same system?", a: "Yes. Zoho runs in the cloud, so branches in Tripoli, Benghazi or elsewhere work in one system with their own roles and permissions, and management sees all branches together." }
    ]
  }
];
