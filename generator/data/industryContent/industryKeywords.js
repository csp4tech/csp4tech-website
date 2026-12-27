// Search-phrase tuning from the December 2026 keyword study. Merged on top of
// the industry and business copy (see industryHub.js): titles and H1s now use
// the phrases people search, such as "real estate CRM", and each page answers
// the matching question in plain words. One extra FAQ per page at most, so the
// pages read naturally.
module.exports = {
  kwIndustries: {
    healthcare: {
      metaTitle: "Healthcare CRM: Zoho CRM for Clinics & Hospitals | CSP4TECH",
      h1: "Healthcare CRM: Zoho CRM for clinics, hospitals and healthcare businesses",
      faqs: [{ q: "Is Zoho CRM a good CRM for healthcare?", a: "Yes, for the patient-facing and admin side: bookings, reminders, follow-ups, claims and feedback. As a CRM for healthcare it works next to your medical record system, not instead of it. Zoho for health and wellness businesses, such as clinics and wellness centres, usually adds Zoho Bookings and Zoho Books." }],
    },
    automotive: {
      metaTitle: "Automotive CRM | Zoho CRM for Dealers & Garages | CSP4TECH",
      h1: "Automotive CRM: Zoho CRM for car dealers, garages and fleets",
      faqs: [{ q: "What does Zoho CRM for automotive businesses include?", a: "Vehicles as records with VIN or plate, leads and test drives, job cards, parts, service reminders and, for fleets, costs per vehicle. Each automotive business type below has its own dashboard." }],
    },
    "real-estate": {
      metaTitle: "Real Estate CRM | Zoho CRM for Real Estate | CSP4TECH",
      h1: "Real estate CRM: Zoho CRM for agencies, developers and property managers",
      faqs: [
        { q: "What is the best real estate CRM?", a: "One that answers portal and WhatsApp leads fast, keeps one live list of units or listings, and tracks payments. Zoho CRM for real estate does all three, and Zoho for property management adds leases, rent and maintenance. We set it up for agencies in Lebanon, Saudi Arabia and the UAE." },
        { q: "Can Property Finder or Bayut leads go into Zoho CRM?", a: "Usually yes. Portal leads can reach Zoho CRM through the portal's lead emails, its API where it offers one, or a connector. We check what your portal accounts provide and set up the route that is reliable." },
      ],
    },
    finance: {
      metaTitle: "Zoho CRM for Banks & Insurance Companies | CSP4TECH",
      h1: "Zoho CRM for banks, insurance companies and financial firms",
      faqs: [{ q: "Is Zoho CRM suitable for insurance companies and agents?", a: "Yes. As a CRM for insurance companies and insurance agents it tracks quotes, policies, renewals, claims and brokers. Zoho for banks, investment funds and health insurers follows the same pattern: leads, onboarding, reviews and cases next to the core system." }],
    },
    construction: {
      metaTitle: "Construction CRM | Zoho CRM for Contractors | CSP4TECH",
      h1: "Construction CRM: Zoho CRM for contractors, architects and engineering firms",
      faqs: [{ q: "Is there a Zoho CRM for construction companies?", a: "Yes. Zoho CRM for construction handles leads, site surveys, quotes, projects, site reports and service contracts. With Zoho Books and Creator it becomes a light Zoho ERP for construction: BOQs, subcontractors, progress billing and retention." }],
    },
    education: {
      metaTitle: "Zoho CRM for Education | Schools & Training | CSP4TECH",
      h1: "Zoho CRM for education: schools, universities and training centres",
      faqs: [{ q: "How do education institutions use Zoho CRM?", a: "Zoho CRM for education runs admissions as a pipeline, keeps students and parents linked, and sends fee and attendance messages. Universities add recruitment events and alumni; training centres add courses and certificates." }],
    },
    logistics: {
      metaTitle: "Logistics CRM | Zoho CRM for Logistics & Trade | CSP4TECH",
      h1: "Logistics CRM: Zoho CRM for logistics, distribution and trading companies",
      faqs: [{ q: "Can Zoho work as a freight forwarding or logistics ERP?", a: "For many forwarders, couriers and distributors, yes. Zoho CRM for logistics handles quotes, bookings and customers; Zoho Inventory and Books handle stock, shipments and invoices; Creator adds sea freight files, documents and costs per shipment." }],
    },
    retail: {
      metaTitle: "Retail & E-commerce CRM | Zoho CRM for Retail | CSP4TECH",
      h1: "Retail and e-commerce CRM: Zoho CRM for shops, showrooms and online stores",
      faqs: [{ q: "Is Zoho CRM good for retail and e-commerce?", a: "Yes. As a CRM for retail businesses and e-commerce websites it keeps customers, purchases, loyalty and follow-ups in one place, and connects to Shopify, your POS and Zoho Inventory. Zoho for e-commerce and Shopify stores is one of our most common setups." }],
    },
    manufacturing: {
      metaTitle: "Zoho CRM for Manufacturing | Factories & Plants | CSP4TECH",
      h1: "Zoho CRM for manufacturing: factories and industrial companies",
      faqs: [{ q: "What does Zoho CRM for manufacturing cover?", a: "Customers, distributors, quotes and orders in Zoho CRM, with Inventory and Creator for materials, work orders, batches and quality. It suits industrial companies, chemical producers and other plants of small and mid size." }],
    },
    travel: {
      metaTitle: "Travel Agency CRM | Zoho CRM for Travel | CSP4TECH",
      h1: "Travel agency CRM: Zoho CRM for travel agencies and tour operators",
      faqs: [{ q: "What is the best CRM for a travel agency?", a: "One that builds quotes fast, keeps traveller and passport details, and reminds you about payments and time limits. Zoho CRM does this, and with Zoho Books it covers much of what agencies look for in a travel and tourism ERP." }],
    },
    media: {
      faqs: [{ q: "Which CRM suits creative and digital marketing agencies?", a: "Zoho CRM with Projects or Creator: briefs, retainers, approvals and hours in one place. Digital and social media agencies are covered on our professional services page too." }],
    },
    fitness: {
      metaTitle: "Gym CRM | Zoho CRM for Gyms, Studios & Clubs | CSP4TECH",
      h1: "Gym CRM: Zoho CRM for gyms, studios and sports clubs",
      faqs: [{ q: "What should a CRM for a gym do?", a: "Track members, check-ins, renewals and trial passes, and warn you when members stop coming. A gym CRM on Zoho does that, with class booking through Zoho Bookings." }],
    },
    "non-profit": {
      metaTitle: "NGO CRM | Zoho CRM for NGOs & Non-Profits | CSP4TECH",
      h1: "NGO CRM: Zoho CRM for NGOs, charities and public organisations",
      faqs: [{ q: "Is Zoho CRM a good CRM for NGOs and non-profit organisations?", a: "Yes. It keeps beneficiaries, donors, grants and volunteers together, and makes donor reports much faster. Zoho for government entities and municipalities uses the same tools for citizen requests and permits." }],
    },
    "food-hospitality": {
      metaTitle: "Hospitality CRM | Zoho for Restaurants & Hotels | CSP4TECH",
      h1: "Hospitality CRM: Zoho CRM for restaurants, hotels and food businesses",
      faqs: [{ q: "Can Zoho be a CRM and ERP for the hospitality industry?", a: "Yes, for most restaurants, cafés, caterers and hotels: guests, reservations, events and corporate accounts in Zoho CRM, with Inventory and Books for stock, suppliers and accounts. Food trading companies use the same setup with distributors and price lists." }],
    },
    "professional-services": {
      h1: "Zoho CRM for accounting firms, law firms, consultants and agencies",
      faqs: [{ q: "Is Zoho good for lawyers, consultants and service businesses?", a: "Yes. Zoho for lawyers covers matters, hearings and time; Zoho for consultants covers projects, hours and margin; Zoho for accounting firms and bookkeeping adds Zoho Practice and Books. Recruitment agencies usually add Zoho Recruit." }],
    },
    "field-services": {
      metaTitle: "Field Service Software on Zoho | CSP4TECH",
      h1: "Field service software on Zoho for home and field service companies",
      faqs: [{ q: "Which Zoho app is best for field service?", a: "Zoho FSM is Zoho's field service app; many companies also run field service on Zoho CRM or Creator. We pick based on your jobs, contracts and team size." }],
    },
    agriculture: {
      faqs: [{ q: "Can Zoho handle agro-processing?", a: "Yes, for small and mid-sized processors: produce in, batches, packing and sales out, using Zoho Inventory and Creator. It works as a light agro processing ERP." }],
    },
  },
  kwBusinesses: {
    "HW-01": { faq2: { q: "Can this become an AI-powered hospital management system?", a: "The CRM side can use Zia AI for predictions, summaries and alerts for patients, doctors and admin. Clinical systems stay in your hospital information system; we connect where it helps." } },
    "HW-02": { faq2: { q: "Is this a CRM for medical clinics and doctors?", a: "Yes. It is a CRM for medical clinics: patients, appointments, follow-ups and claims. Doctors see their own patients and schedule." } },
    "HW-03": { faq2: { q: "Is this a CRM for dentists?", a: "Yes. It is a dental clinic CRM: recalls, treatment plans, lab cases and installments, built in Zoho CRM for dentists." } },
    "HW-14": { faq2: { q: "Is this a CRM for nutritionists?", a: "Yes. It is a CRM for nutritionists and dietitians: clients, check-ins, meal plans and renewals." } },
    "FS-01": { faq2: { q: "Is this a gym CRM?", a: "Yes. It is a CRM for gyms: members, check-ins, renewals and trial passes." } },
    "RT-01": { h1: "CRM for e-commerce websites and online stores, built inside Zoho CRM", metaDescription: "CRM for e-commerce and online businesses: orders, abandoned carts, repeat buyers and cash on delivery on one Zoho CRM screen. Works with Shopify.", moreFaqs: [
      { q: "What does a CRM for e-commerce do that the store platform does not?", a: "The store records the order. The CRM records the customer: every order, message, return and follow-up across the website, WhatsApp and Instagram, so you know who to contact and what to offer next." },
      { q: "Can it connect to Shopify?", a: "Yes. Orders and customers from Shopify can flow into Zoho CRM, with stock in Zoho Inventory and invoices in Zoho Books. See <a href=\"/platforms/shopify\">Shopify and Zoho</a>." },
    ], faq2: { q: "Is this a CRM for an online business?", a: "Yes. It is a CRM for online businesses and e-commerce websites: orders, carts, repeat buyers and cash on delivery." } },
    "RT-02": { faq2: { q: "Is this a CRM for a fashion business?", a: "Yes. It is a CRM for fashion businesses: customers, sizes, collections and loyalty, with stock in Zoho Inventory." } },
    "RT-04": { faq2: { q: "Is this a CRM for jewellery shops?", a: "Yes. It is a CRM for jewellery businesses: VIP clients, custom orders, repairs and gold stock." } },
    "BP-07": { faq2: { q: "Can this work as a perfume and oud ERP?", a: "For most perfume and oud shops, yes: sales, fragrances, testers and branches in Zoho CRM and Inventory, with accounts in Zoho Books." } },
    "CD-15": { faq2: { q: "Is this a CRM for solar businesses?", a: "Yes. It is a CRM for solar business owners and installers: leads, site surveys, quotes, installations and service tickets." } },
    "TT-01": { faq2: { q: "Is this a CRM for travel agencies?", a: "Yes. It is a CRM for travel agencies: inquiries, quotes, bookings, visas and payments." } },
    "TT-06": { faq2: { q: "Can Zoho be used for event management?", a: "Yes. Zoho for event management covers inquiries, budgets, suppliers and timelines, and Zoho Backstage adds registrations and tickets for public events." } },
    "PS-06": { faq2: { q: "Is this a CRM for digital marketing agencies?", a: "Yes. It is a CRM for digital marketing agencies: clients, retainers, content approvals, ad leads and reports." } },
    "PS-04": { faq2: { q: "Is Zoho good for recruitment agencies?", a: "Yes. Zoho for recruitment agencies combines Zoho Recruit for candidates and jobs with Zoho CRM for clients." } },
    "PS-02": { faq2: { q: "Is Zoho good for lawyers?", a: "Yes. Zoho for lawyers covers matters, hearings, deadlines, time and retainers in Zoho CRM and Books." } },
    "PS-03": { faq2: { q: "Is Zoho good for consultants?", a: "Yes. Zoho for consultants covers proposals, projects, hours, expenses and invoices." } },
    "PS-01": { faq2: { q: "Is Zoho good for accounting firms and bookkeeping?", a: "Yes. Zoho for accounting firms combines Zoho Practice for client work with Zoho Books for bookkeeping." } },
    "PS-10": { h1: "CRM for insurance agents and brokers, built inside Zoho CRM", metaDescription: "CRM for insurance agents and brokers in Lebanon and the Gulf: quotes, policies, renewals, claims and commissions on one Zoho CRM screen.", moreFaqs: [
      { q: "Can one client have policies with several insurers?", a: "Yes. Each policy is its own record linked to the client and the insurer, so motor, medical and property cover from different companies show on one client page." },
    ], faq2: { q: "Is this a CRM for insurance agents?", a: "Yes. It is a CRM for insurance agents and brokers: quotes, policies, renewals, claims and commissions." } },
    "FI-06": { h1: "CRM for insurance companies, built inside Zoho CRM", metaDescription: "CRM for insurance companies in Lebanon and the Gulf: policies, claims, renewals and agents on one Zoho CRM screen, next to your core insurance system.", moreFaqs: [
      { q: "Does a CRM for an insurance company replace the core policy system?", a: "No. Policy administration, underwriting and claims payment stay in your core system. The CRM handles the relationship side: leads, quotes, renewals, agents, service requests and claim follow-up, and the two can be connected." },
      { q: "Do you also set up a CRM for insurance brokers and agents?", a: "Yes. Brokers work across several insurers and live on renewals and commissions, so they have their own setup. See <a href=\"/industries/professional-services/insurance-brokers\">CRM for insurance agents and brokers</a>." },
    ], faq2: { q: "Is this a CRM for insurance companies?", a: "Yes. It is a CRM for insurance companies, including health insurance: policies, claims, brokers and renewals." } },
    "FI-01": { faq2: { q: "Is Zoho used by banks?", a: "Zoho for banks covers the relationship side: leads, onboarding, KYC reviews and cases, next to the core banking system." } },
    "FI-05": { faq2: { q: "Is Zoho suitable for investment funds?", a: "Yes, for client relationships, prospects, meetings, reviews and reporting, alongside your portfolio system." } },
    "FH-07": { faq2: { q: "Is this a CRM for the hotel industry?", a: "Yes. It is a CRM for hotels: guests, preferences, corporate accounts, requests and feedback, next to your property system." } },
    "FH-10": { faq2: { q: "Can this work as a food trading ERP?", a: "Yes, for food producers and traders: orders, distributors, batches and quality in Zoho, with accounts in Zoho Books." } },
    "AU-08": { faq2: { q: "Is this a fleet management system?", a: "Yes. It is fleet management software on Zoho: vehicles, drivers, trips, maintenance and costs, working as a light fleet management ERP." } },
    "LW-05": { faq2: { q: "Is this a freight forwarding ERP?", a: "For many forwarders, yes: quotes, bookings, sea, air and road shipments, documents and costs in one Zoho setup." } },
    "LW-09": { faq2: { q: "Is this an ERP for cold storage?", a: "Yes. It works as an ERP for cold storage: rooms, pallets, temperatures, movements and storage billing." } },
    "LW-07": { faq2: { q: "Is Zoho good for courier and logistics companies?", a: "Yes. Zoho for courier and logistics companies tracks parcels, drivers, cash on delivery and merchant payouts." } },
    "RE-04": { faq2: { q: "Is this facility management software?", a: "Yes. It is facility management software on Zoho: sites, assets, work orders, planned maintenance and SLAs. For the UAE and the Gulf, see <a href=\"/solutions/facility-maintenance-management-software\">facility and maintenance management software</a>." } },
    "RE-05": { faq2: { q: "Is Zoho good for coworking spaces?", a: "Yes. Zoho for coworking spaces covers members, desks, meeting room bookings, tours and invoices." } },
    "NP-05": { faq2: { q: "Is Zoho used by government entities?", a: "Zoho for government entities such as municipalities covers citizen requests, permits, inspections and projects." } },
    "MI-05": { faq2: { q: "Is this a chemical manufacturing ERP?", a: "For small and mid-sized producers, yes: batches, formulas, quality tests, safety data sheets and distributors in Zoho." } },
    "AG-01": { faq2: { q: "Can this handle agro processing?", a: "Yes. Harvests can feed packing and processing batches in Zoho Inventory, so it works as a light agro processing ERP." } },
    "MI-01": { faq2: { q: "Is Zoho suitable for industrial companies?", a: "Yes, for small and mid-sized industrial companies: orders, work orders, machines, materials and quality in one Zoho setup. Heavy industries such as oil and gas or ready-mix concrete usually need specialised systems alongside." } },
  },
};
