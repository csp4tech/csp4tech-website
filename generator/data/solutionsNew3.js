// Module pages added Dec 2026 so every module in the homepage
// "Every department, one connected system" section has its own page.
// Same shape as solutionsNew1/2. No prices (site rule).
module.exports = [
  {
    slug: "purchase-management-software",
    kicker: "Purchase Management",
    title: "Purchase Management Software on Zoho Books and Zoho Inventory",
    metaTitle: "Purchase Management Software | Zoho Purchasing | CSP4TECH",
    metaDescription: "Purchase requests, approvals, purchase orders, goods received and supplier bills in Zoho Books and Zoho Inventory, set up by a Zoho Authorized Partner.",
    intro: [
      "In many companies, buying still runs on phone calls and WhatsApp messages. Someone asks for materials, the manager agrees verbally, the supplier delivers, and finance finds the bill weeks later with no purchase order to check it against.",
      "We set up purchasing in Zoho Books and Zoho Inventory so every purchase follows the same path: a request, an approval, a purchase order sent to the supplier, goods received against it, and a bill matched to what was ordered and received. Owners see what is committed before the money leaves.",
    ],
    problems: [
      "Purchases are agreed on the phone, so there is no record of who approved what, or at which price.",
      "Bills arrive that do not match what was ordered or delivered, and nobody can check quickly.",
      "Stock runs out because reorders depend on someone noticing the shelf is empty.",
      "Supplier prices creep up and nobody compares them with the last order.",
    ],
    included: [
      { title: "Purchase requests and approvals", text: "Staff request what they need; approval rules send it to the right manager by amount, department or branch. Where your Zoho edition has no request step, we add a simple request form in Zoho Creator." },
      { title: "Purchase orders to suppliers", text: "Approved requests become purchase orders in Zoho Books, sent to the supplier by email in your layout, in Arabic or English, in the supplier's currency." },
      { title: "Goods received", text: "The warehouse records what actually arrived against each purchase order in Zoho Inventory, including partial deliveries and returns to supplier." },
      { title: "Bills matched to orders", text: "Supplier bills are created from the purchase order, so quantities and prices are checked against what was ordered and received before payment." },
      { title: "Reorder levels and supplier history", text: "Reorder points per item suggest what to buy, and the purchase history shows each supplier's prices and delivery record." },
    ],
    zohoApps: ["books", "inventory", "creator", "analytics"],
    faqs: [
      { q: "Can purchase orders need more than one approval?", a: "Yes. Approval rules can require several levels, for example the department head and then finance above a set amount. Multi-level approvals depend on your Zoho Books edition, which we confirm during scoping." },
      { q: "Can we buy from foreign suppliers in other currencies?", a: "Yes. Purchase orders and bills can be in the supplier's currency, with the exchange rate recorded on each transaction." },
      { q: "Can landed costs like shipping and customs be added?", a: "Yes. Zoho Inventory and Zoho Books can spread landed costs over the items received, so stock is valued at its real cost." },
    ],
    answerQ: "Can Zoho handle purchasing from request to payment?",
    answer: "Yes. Zoho Books handles purchase orders, bills and supplier payments, and Zoho Inventory handles goods received and reorder levels. With approval rules, and a request form where needed, the full path from request to payment runs in one system.",
    bestFor: "Companies that buy materials or stock regularly, such as manufacturers, distributors, contractors and restaurants, and want every purchase approved and checked.",
    measures: [
      { t: "Committed spend", d: "Open purchase orders not yet billed, per supplier and department." },
      { t: "Approvals waiting", d: "Requests and orders waiting for a decision, and for how long." },
      { t: "Supplier performance", d: "On-time deliveries, partial deliveries and price changes per supplier." },
      { t: "Bills due", d: "Supplier payments due in the coming days, for cash planning." },
    ],
    steps: [
      { t: "Map how you buy", d: "Who can request, who approves, and the limits per department and branch." },
      { t: "Suppliers and items", d: "Supplier list, item catalogue, units and last purchase prices loaded." },
      { t: "Approvals and templates", d: "Approval rules and purchase order templates in Arabic and English." },
      { t: "Receiving and bills", d: "Goods received in the warehouse and bills matched to orders." },
      { t: "Train and go live", d: "Short training for requesters, approvers, the warehouse and finance." },
    ],
    markets: [
      { t: "Lebanon", d: "Purchases in US dollars or Lebanese pounds, with 11% VAT on supplier bills where it applies." },
      { t: "Saudi Arabia and the UAE", d: "Separate organisations with 15% or 5% VAT, and suppliers across the Gulf." },
      { t: "Importers", d: "Foreign suppliers, landed costs and customs fees spread over the goods received." },
    ],
    notFit: [
      "Formal tenders with sealed bids and public procurement rules usually need a dedicated procurement system.",
    ],
    integrations: ["zoho-api-integration"],
  },
  {
    slug: "fleet-management-software",
    kicker: "Fleet & GPS",
    title: "Fleet Management Software on Zoho, with GPS Tracking Data",
    metaTitle: "Fleet Management Software with GPS | Zoho Creator | CSP4TECH",
    metaDescription: "Vehicles, drivers, trips, fuel and maintenance on Zoho Creator, connected to your GPS tracking platform. Built by CSP4TECH, a Zoho Authorized Partner in Beirut.",
    intro: [
      "Fleet information is often spread across a GPS tracking website, a fuel notebook, a garage's invoices and an Excel sheet of insurance dates. Each tells part of the story, and none of them warns you before a service or a renewal is missed.",
      "We build the fleet system on Zoho Creator around how your vehicles actually work: each vehicle and driver has a record, trips and fuel are logged, maintenance and renewals are scheduled, and data from your GPS tracking platform is brought in so kilometres, locations and alerts sit next to the costs.",
    ],
    problems: [
      "Services and oil changes are missed because nobody tracks kilometres against the schedule.",
      "Insurance, registration and inspection dates are kept in a sheet nobody checks.",
      "Fuel spending rises and there is no way to compare it with the kilometres driven.",
      "The GPS platform shows where vehicles are, but not what each vehicle costs.",
    ],
    included: [
      { title: "Vehicles and drivers", text: "A record for every vehicle with its documents, assigned driver, odometer and history, and for every driver with licence details and expiry dates." },
      { title: "Trips and deliveries", text: "Trips planned and logged with driver, route, customer and status. Drivers update them from the Zoho Creator mobile app." },
      { title: "Fuel and costs", text: "Fuel fills, tolls and repairs recorded per vehicle, with cost per kilometre and fuel use per 100 km calculated automatically." },
      { title: "Maintenance and renewals", text: "Service schedules by kilometres or date, and reminders before insurance, registration and inspections expire." },
      { title: "GPS data from your tracker", text: "Kilometres, locations and alerts such as speeding or idling pulled from your GPS tracking platform's API, where it offers one." },
    ],
    zohoApps: ["creator", "analytics", "crm", "books"],
    faqs: [
      { q: "Do you sell GPS trackers?", a: "No. We do not sell or install tracking devices. We connect the system to the GPS platform you already use, or one you choose with your supplier, provided it shares data through an API or exports." },
      { q: "Will our GPS platform connect?", a: "Most tracking platforms offer an API or scheduled exports. We check yours before we commit, and tell you plainly if it cannot share data." },
      { q: "Can drivers use it on their phones?", a: "Yes. Drivers use the Zoho Creator mobile app to see trips, log fuel with a photo of the receipt and report problems." },
    ],
    answerQ: "Can Zoho be used for fleet management?",
    answer: "Yes. We build fleet management on Zoho Creator: vehicles, drivers, trips, fuel, maintenance and renewals, with dashboards in Zoho Analytics. Live location and kilometres come from your GPS tracking platform through its API.",
    bestFor: "Distribution, logistics, contracting, rental and service companies running from a handful to a few hundred vehicles.",
    measures: [
      { t: "Cost per kilometre", d: "Fuel, repairs and running costs per vehicle against kilometres driven." },
      { t: "Fuel use", d: "Litres per 100 km per vehicle and driver, with unusual fills flagged." },
      { t: "Service due", d: "Vehicles due for service or renewals in the coming days." },
      { t: "Vehicle use", d: "Days on the road and idle time per vehicle." },
    ],
    steps: [
      { t: "Map the fleet", d: "Vehicles, drivers, documents and how trips are planned today." },
      { t: "Build the app", d: "Vehicle, driver, trip, fuel and maintenance screens on Zoho Creator." },
      { t: "Connect GPS", d: "Kilometres and alerts pulled from your tracking platform's API." },
      { t: "Dashboards and reminders", d: "Fleet dashboard and alerts before services and renewals." },
      { t: "Train drivers and office", d: "Short sessions in Arabic or English for drivers and the fleet team." },
    ],
    markets: [
      { t: "Lebanon", d: "Costs in US dollars and Lebanese pounds, and fuel prices that change often." },
      { t: "Gulf", d: "Larger fleets across cities, with documents and renewals per country." },
      { t: "Mixed fleets", d: "Trucks, vans, cars and equipment in the same system, each with its own schedule." },
    ],
    notFit: [
      "We do not supply tracking hardware, and live map tracking itself stays in your GPS platform.",
    ],
    integrations: ["zoho-api-integration"],
  },
];
