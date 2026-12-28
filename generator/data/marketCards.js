// "Our markets" block on the sector pages (28 Dec 2026): one card per country,
// with our presence, the local rules we set up and clients there.
// Only clients whose country is confirmed belong here. No client is shown for
// the UAE until the owner names one. No office in the UAE.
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
    note: "Our Beirut and Riyadh teams serve companies in the UAE.",
  },
  {
    flag: "iq", name: "Iraq", presence: "Projects in Iraq", href: "/markets/iraq", link: "CSP4TECH in Iraq",
    points: ["Dinars and dollars on each transaction", "Several branches and cities in one system", "Arabic screens and documents"],
    work: "Client in Iraq",
    clients: [["areeba Commerce Iraq", "areeba.png", "/case-studies/areeba"]],
  },
];
