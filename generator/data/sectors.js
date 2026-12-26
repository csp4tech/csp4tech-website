// The main sectors shown in the menu, on the homepage and on /industries/.
// Every one of the 19 detailed industry pages belongs to exactly one sector,
// so none of them is left without a link. The 165 business-type pages are
// linked from their own industry page only.
module.exports = [
  { id: "retail", name: "Retail and E-commerce", icon: "retail", text: "Shops, showrooms and online stores: sales, stock and customers together.", pages: ["retail"] },
  { id: "trading", name: "Trading, Distribution and Logistics", icon: "logistics", text: "Importers, distributors, warehouses and fleets: orders, stock and delivery.", pages: ["logistics", "automotive"] },
  { id: "manufacturing", name: "Manufacturing", icon: "manufacturing", text: "Factories and workshops: materials, production, cost and delivery dates.", pages: ["manufacturing", "agriculture"] },
  { id: "construction-real-estate", name: "Construction and Real Estate", icon: "construction", text: "Contractors, developers and agencies: projects, units, payments and site work.", pages: ["construction", "real-estate", "field-services"] },
  { id: "healthcare", name: "Healthcare", icon: "healthcare", text: "Clinics, laboratories and pharmacies: appointments, follow-ups and stock.", pages: ["healthcare", "beauty", "fitness"] },
  { id: "food-hospitality", name: "Food and Hospitality", icon: "food-hospitality", text: "Restaurants, caterers, hotels and food producers: orders, events and supply.", pages: ["food-hospitality", "travel"] },
  { id: "professional-services", name: "Professional Services", icon: "professional-services", text: "Accountants, law firms, agencies and consultants: clients, time and invoices.", pages: ["professional-services", "technology", "finance", "media"] },
  { id: "education-non-profit", name: "Education and Non-profit", icon: "education", text: "Schools, training centres and NGOs: enrolment, fees, donors and reports.", pages: ["education", "non-profit"] },
].map((s) => ({
  ...s,
  // One clear page: go straight there. Two equal ones (construction and real
  // estate, education and non-profit): go to the sector on /industries/.
  href: ["construction-real-estate", "education-non-profit"].includes(s.id) ? `/industries/#${s.id}` : `/industries/${s.pages[0]}`,
}));
