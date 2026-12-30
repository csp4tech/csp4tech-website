// Extra content of the country pages (28 Dec 2026), used by
// templates/countryPage.js together with data/markets.js and marketsAfrica.js.
// The tax and payroll table and the short answers come from marketRules.js,
// the cards by type of company from marketsMore.js. `isNew` = no clients there yet (owner): write "we offer",
// never "we work with companies in". No office outside Beirut, Riyadh, Noida.
//   mid: the short middle column for each `local` point of the country, in order.
//   inv: seller, customer, currency, decimals, tax rate (0 = no VAT).
module.exports = {
  "saudi-arabia": {
    cities: ["Riyadh", "Jeddah", "Dammam", "Al Khobar", "Makkah", "Madinah"],
    points: ["Zoho Authorized Partner, certified ISO 27001 and ISO 9001", "Office in Al Olaya, Riyadh", "15% VAT and ZATCA e-invoicing", "System and training in Arabic and English"],
    acc: "zoho-books-saudi-arabia",
    rules: [
      ["Payroll", "GOSI, and wage files for Mudad", "The Saudi edition of Zoho Payroll calculates GOSI under the old and the new system, prepares the wage file and calculates end-of-service benefits."],
      ["Where your data is kept", "Riyadh and Jeddah", "Zoho has data centres in Riyadh and Jeddah. We create your account in the Saudi region from the start, because it is difficult to move later."],
      ["Working week", "Friday and Saturday weekend", "Leave, shifts and customer service hours follow the Friday and Saturday weekend."],
    ],
    work: {
      crm: ["Leads, WhatsApp chats and quotes in riyals, in Arabic and English.", "/solutions/crm-software-saudi-arabia"],
      books: ["15% VAT, SAR, Arabic invoices and books ready for Zakat or income tax.", "/solutions/zoho-books-saudi-arabia"],
      one: ["Sales, stock, accounts and payroll in one system, ready for ZATCA.", "/solutions/erp-software-saudi-arabia"],
      people: ["GOSI old and new systems, Mudad WPS files and end-of-service benefits.", "/solutions/payroll-software-saudi-arabia"],
      invoicing: ["books.svg", "ZATCA e-invoicing", "Phase 2 integration with Fatoora, including Wave 25 (turnover above SAR 187,500).", "/solutions/zatca-e-invoicing"],
    },
    example: {
      title: "GOSI, calculated for each employee",
      text: ["Saudi Arabia has two GOSI systems side by side. The right one depends on the date the employee was first registered, so payroll must know it for each person.", "We enter the nationality and the registration date of every employee once. The system then uses the right rate each month and posts the salaries to your accounts."],
      links: [["Payroll software in Saudi Arabia", "/solutions/payroll-software-saudi-arabia"], ["ZATCA guide", "/blog/zatca-e-invoicing-zoho-books-saudi-arabia"]],
      head: "GOSI on one salary", sub: "Basic salary and housing: SAR 10,000", badge: "SAR",
      cols: ["Employee", "Employee pays", "Company pays"],
      rows: [["Saudi, registered before 3 July 2024", "975", "1,175"], ["Saudi, registered on or after 3 July 2024", "1,075", "1,275"], ["Employee who is not Saudi", "0", "200"]],
      note: "Example with the rates in force since 1 July 2026. Check GOSI for the rates on your payroll date.",
    },
  },
  uae: {
    cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah"],
    points: ["Zoho Authorized Partner, certified ISO 27001 and ISO 9001", "Clients include Avais Real Estate Group and Ohana Development", "5% VAT, corporate tax and WPS payroll", "Mainland and free zone companies in one group report", "System and training in Arabic and English"],
    acc: "zoho-books-uae",
    rules: [
      ["Payroll", "WPS salary file", "The UAE edition of Zoho Payroll prepares the WPS file and calculates end-of-service pay."],
      ["Where your data is kept", "Dubai and Abu Dhabi", "Zoho has data centres in Dubai and Abu Dhabi. If your policy or your clients require it, we create your account there from the start."],
      ["Mainland and free zone companies", "Separate accounts, one group", "Separate accounts for each licence, transactions between your companies, and one report for the group."],
      ["Working week", "Saturday and Sunday weekend", "Leave and service hours follow the Saturday and Sunday weekend. If you also have staff in other Gulf countries, each team keeps its own calendar."],
    ],
    work: {
      crm: ["Leads from every channel, follow-ups and quotes in dirhams.", "/solutions/crm-software-uae"],
      books: ["5% VAT, VAT returns filed to EmaraTax and corporate tax reports.", "/solutions/zoho-books-uae"],
      one: ["Sales, stock, accounts and HR with VAT, corporate tax and WPS payroll.", "/solutions/erp-software-uae"],
      people: ["WPS salary files, gratuity and pensions for nationals.", "/solutions/payroll-software-uae"],
      invoicing: ["books.svg", "UAE e-invoicing", "Live from 1 January 2027 (AED 50M+) and 1 July 2027 for everyone else.", "/solutions/uae-e-invoicing"],
    },
    example: {
      title: "Corporate tax, from the same accounts",
      text: ["The sales and costs you record for VAT are the same figures your corporate tax return needs. When they are clean all year, the return is a check and not a new project.", "We set up the accounts so that taxable income, exempt income and costs between your own companies stay separate. Your tax agent reviews and files the return."],
      links: [["UAE corporate tax", "/solutions/uae-corporate-tax-software"], ["UAE e-invoicing", "/solutions/uae-e-invoicing"]],
      head: "Corporate tax on one year", sub: "Taxable income: AED 1,000,000", badge: "AED",
      cols: ["Part of the income", "Rate", "Tax"],
      rows: [["First AED 375,000", "0%", "0"], ["Next AED 625,000", "9%", "56,250"]],
      total: ["Corporate tax", "", "56,250"],
      note: "Example without reliefs. Companies that qualify for Small Business Relief can pay less. Your tax agent confirms your own case.",
    },
  },
  qatar: {
    isNew: 1, cities: ["Doha", "Al Rayyan", "Al Wakrah", "Lusail"], payroll: 1, erp: "/solutions/erp-software-qatar",
    points: ["Project invoices, retention and purchasing in riyals", "System and training in Arabic and English", "We have implemented Zoho since 2018"],
    mid: ["Invoices by approved progress", "QAR and foreign currencies", "Friday and Saturday weekend", "No Zoho data centre in the country"],
    inv: ["Al Dafna Contracting", "Lusail Projects WLL", "QAR", 2, 0],
  },
  kuwait: {
    cities: ["Kuwait City", "Hawalli", "Shuwaikh", "Al Ahmadi"], payroll: 1, erp: "/solutions/erp-software-kuwait",
    points: ["Kuwaiti dinars to three decimals", "Branches and warehouses in one system", "System and training in Arabic and English"],
    mid: ["KWD, three decimals", "Stock and profit by branch", "Shipping and customs in the item cost", "No Zoho data centre in the country"],
    inv: ["Shuwaikh Home Stores", "Salmiya Trading Co.", "KWD", 3, 0],
  },
  bahrain: {
    isNew: 1, cities: ["Manama", "Muharraq", "Riffa", "Seef"], payroll: 1, erp: "/solutions/erp-software-bahrain",
    points: ["Bahraini dinars to three decimals, with 10% VAT", "System and training in Arabic and English", "We have implemented Zoho since 2018"],
    mid: ["BHD, 10% VAT", "One trained administrator", "Two currencies, one report", "Friday and Saturday weekend"],
    inv: ["Seef Trading Co.", "Manama Office Supply", "BHD", 3, 10],
  },
  oman: {
    isNew: 1, cities: ["Muscat", "Sohar", "Salalah", "Nizwa"],
    points: ["Ready for Fawtara e-invoicing in 2027", "Omani rials to three decimals, with 5% VAT", "System and training in Arabic and English"],
    mid: ["Mobile, also without a signal", "OMR, three decimals", "Friday and Saturday weekend", "No Zoho data centre in the country"],
    inv: ["Muscat Equipment LLC", "Sohar Industrial Services", "OMR", 3, 5],
    dash: ["Muscat Equipment LLC", "OMR", "Muscat, Sohar and Salalah branches, in Omani rials.", ["Sohar Industrial Services", "Salalah Foods", "Nizwa Trading", "Al Khuwair Stores"], 0.1, "5% on sales"],
  },
  iraq: {
    cities: ["Baghdad", "Erbil", "Basra", "Najaf"], erp: "/solutions/erp-software-iraq",
    points: ["Iraqi dinars and US dollars in one system", "Branches in several cities, one view for management", "Zoho Authorized Partner, since 2018"],
    mid: ["IQD and USD", "Sales, stock and cash by branch", "Arabic, English, and Kurdish for your documents", "Friday and Saturday weekend"],
    inv: ["Dijla Distribution", "Erbil Market", "IQD", 0, 0],
  },
  syria: {
    cities: ["Damascus", "Aleppo", "Homs", "Latakia"],
    points: ["Your plan and your data prepared now", "Syrian pounds and US dollars", "Work and training in Arabic"],
    mid: ["SYP and USD", "Customers, items and balances", "Arabic first, English too", "Friday and Saturday weekend"],
  },
  jordan: {
    isNew: 1, cities: ["Amman", "Irbid", "Zarqa", "Aqaba"],
    points: ["16% sales tax and JoFotara e-invoicing", "Projects, working hours and invoices together", "System and training in Arabic and English"],
    mid: ["JOD and foreign currencies", "Sale, project, hours, invoice", "Your accountant confirms", "Friday and Saturday weekend"],
    inv: ["Rainbow Street Studio", "Aqaba Logistics", "JOD", 3, 16],
    dash: ["Rainbow Street Studio", "JOD", "Offices in Amman, Irbid and Aqaba, in Jordanian dinars.", ["Aqaba Logistics", "Irbid Medical Supplies", "Zarqa Industries", "Abdali Stores"], 0.1, "16% on sales"],
  },
  egypt: {
    isNew: 1, cities: ["Cairo", "Giza", "Alexandria", "Port Said"],
    points: ["Electronic invoices for the Egyptian Tax Authority", "Egyptian pounds, dollars and euros", "System and training in Arabic and English"],
    mid: ["Required, with a code for each item", "For retail shops in the system", "EGP, USD and EUR", "Arabic first, English too"],
    inv: ["Nile Home Supplies", "Alexandria Hotels Co.", "EGP", 2, 14],
    dash: ["Nile Home Supplies", "EGP", "Cairo, Giza and Alexandria branches, in Egyptian pounds.", ["Alexandria Hotels Co.", "Giza Furniture", "Delta Stores", "Port Said Imports"], 10, "14% on sales"],
  },
  morocco: {
    cities: ["Casablanca", "Rabat", "Marrakech", "Tangier"],
    points: ["Dirhams, euros and dollars in one system", "French screens, with setup in Arabic or English", "Zoho Authorized Partner, since 2018"],
    mid: ["MAD, EUR and USD", "Introduced in stages", "Arabic, English, and French for your documents", "Saturday and Sunday weekend"],
    inv: ["Atlas Interiors SARL", "Tangier Export Co.", "MAD", 2, 20],
    dash: ["Atlas Interiors SARL", "MAD", "Casablanca, Rabat and Tangier branches, in Moroccan dirhams.", ["Tangier Export Co.", "Rabat Stores", "Marrakech Hotels", "Agadir Foods"], 2, "20% on sales"],
  },
  tunisia: {
    isNew: 1, cities: ["Tunis", "Sfax", "Sousse", "Bizerte"],
    points: ["Tunisian dinars, euros and dollars", "Planned for El Fatoora e-invoicing", "Setup and training in Arabic or English"],
    mid: ["El Fatoora platform", "TND, EUR and USD", "Arabic, English, and French for your documents", "Saturday and Sunday weekend"],
    inv: ["Carthage Textiles", "Sfax Trading", "TND", 3, 19],
    dash: ["Carthage Textiles", "TND", "Tunis, Sfax and Sousse branches, in Tunisian dinars.", ["Sfax Trading", "Sousse Hotels", "Bizerte Marine", "Medina Stores"], 0.6, "19% on sales"],
  },
  algeria: {
    isNew: 1, cities: ["Algiers", "Oran", "Constantine", "Annaba"],
    points: ["Your data moved from Excel or older software", "Algerian dinars, euros and dollars", "Setup and training in Arabic or English"],
    mid: ["Customers, items and balances", "DZD, EUR and USD", "Your accountant confirms", "Friday and Saturday weekend"],
    inv: ["Oran Building Supplies", "Constantine Projects", "DZD", 2, 19],
    dash: ["Oran Building Supplies", "DZD", "Algiers, Oran and Constantine branches, in Algerian dinars.", ["Constantine Projects", "Annaba Steel", "Algiers Homes", "Casbah Stores"], 25, "19% on sales"],
  },
  libya: {
    isNew: 1, cities: ["Tripoli", "Benghazi", "Misrata", "Zawiya"],
    points: ["Libyan dinars and US dollars in one system", "One online system for all your cities", "System and training in Arabic and English"],
    mid: ["LYD and USD", "Online, no server to buy", "Arabic first, English too", "Friday and Saturday weekend"],
    inv: ["Sahara Trading Co.", "Benghazi Stores", "LYD", 3, 0],
    dash: ["Sahara Trading Co.", "LYD", "Tripoli, Benghazi and Misrata branches, in Libyan dinars.", ["Benghazi Stores", "Misrata Steel", "Zawiya Foods", "Green Square Market"], 0.8, ""],
  },
};
// Nigeria, Kenya, Ghana: we work there in English, so `english: 1`.
Object.assign(module.exports, require("./marketsEnglishAfrica").pages);
