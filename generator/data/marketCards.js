// "Our markets" block on the sector pages (28 Dec 2026): one card per country,
// with our presence, the local rules we set up and clients there.
// Only clients whose country is confirmed belong here (UAE and Kuwait clients
// named by the owner, 28 Dec 2026). No office in the UAE or Kuwait.
module.exports = [
  {
    flag: "lb", name: "Lebanon", presence: "Head office in Beirut", href: "/lebanon", link: "CSP4TECH in Lebanon",
    points: ["Prices in dollars, payments in dollars or pounds", "11% VAT and the Ministry of Finance chart of accounts", "Payroll and NSSF, built for Lebanese rules"],
    work: "Clients in Lebanon",
    clients: [["areeba", "areeba.png", "/case-studies/areeba"], ["Allo Taxi", "allo-taxi.png", "/case-studies/allo-taxi"], ["Atelier Trente Trois", "atelier-trente-trois.png", "/case-studies/atelier33"], ["Class A Properties", "class-a-properties.png", "/case-studies/class-a-properties"]],
  },
  {
    flag: "sa", name: "Saudi Arabia", presence: "Office in Riyadh", href: "/markets/saudi-arabia", link: "CSP4TECH in Saudi Arabia",
    points: ["ZATCA e-invoicing in Zoho Books", "15% VAT and accounts in riyals", "Arabic screens, invoices and training"],
    work: "Clients in Saudi Arabia",
    clients: [["Council of Health Insurance", "chi.png"], ["Al Khozama Investment", "alkhozama.png"]],
  },
  {
    flag: "ae", name: "United Arab Emirates", presence: "Active in the UAE", href: "/markets/uae", link: "CSP4TECH in the UAE",
    points: ["5% VAT and corporate tax records", "WPS salary file and end-of-service pay", "Mainland and free zone companies in one group view"],
    work: "Clients in the UAE",
    clients: [["Avais Real Estate Group", "avais-real-estate.png", "/case-studies/avais-real-estate"], ["Ohana Development", "ohana-development.png"]],
  },
  {
    flag: "kw", name: "Kuwait", presence: "Projects in Kuwait", href: "/markets/kuwait", link: "CSP4TECH in Kuwait",
    points: ["Accounts in dinars, to three decimals", "Stock across branches and warehouses", "Import costs included in the price of each item"],
    work: "Client in Kuwait",
    clients: [["Atelier Trente Trois", "atelier-trente-trois.png", "/case-studies/atelier33"]],
  },
  {
    flag: "iq", name: "Iraq", presence: "Projects in Iraq", href: "/markets/iraq", link: "CSP4TECH in Iraq",
    points: ["Dinars and dollars on each transaction", "Several branches and cities in one system", "Arabic screens and documents"],
    work: "Client in Iraq",
    clients: [["areeba Commerce Iraq", "areeba.png", "/case-studies/areeba"]],
  },
  {
    flag: "ma", name: "Morocco", presence: "Projects in Morocco", href: "/markets/morocco", link: "CSP4TECH in Morocco",
    points: ["Accounts and invoices in dirhams", "Customers, documents and invoices in one system", "Work with foreign currencies"],
    work: "Client in Morocco",
    clients: [["Morocco Welcome", "morocco-welcome.png", "/case-studies/morocco-welcome"]],
  },
];
