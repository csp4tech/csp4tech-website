// "Our Service Sector" — industry-specific configurations of our Zoho work.
// Recreated (with updated original copy) from a section that existed on the
// old csp4tech.com.in site but wasn't part of the initial rebuild scope.
// Colors are the closest match to the icon backgrounds in the reference
// recording of the old site; icon keys map to the inline SVGs in
// templates/industries.js. Photos are free-license stock photos (Pexels),
// one per industry, stored in generator/assets/industries/.
module.exports = [
  {
    slug: "real-estate",
    // Deep link from the homepage/services industry tabs to the full
    // write-up in generator/data/solutions.js. Omit where no page exists.
    solutionSlug: "real-estate-erp",
    name: "Real Estate",
    icon: "home",
    color: "#6738EA",
    description: "Property listings, leads, and tenant management in one CRM.",
    detail:
      "Every listing, buyer and viewing tracked in one place, from the first call to the signed contract. Zoho CRM keeps your agents focused on closing deals, not chasing paperwork.",
    // Modules shown in the panel's CRM diagram. These are the modules we'd
    // actually configure for this sector - a sketch of the setup, not a
    // screenshot of a live system, and no record data is ever shown.
    // Optional `screenshot` (filename in generator/assets/industries/) takes
    // the diagram's place when a real exported screenshot is available.
    modules: ["Leads", "Properties", "Viewings", "Contracts", "Owners"],
    benefits: [
      "Listing & inventory management",
      "Lead & viewing scheduling",
      "Tenant & lease tracking",
      "Commission & broker payouts",
    ],
  },
  {
    slug: "logistics",
    // Deep link from the homepage/services industry tabs to the full
    // write-up in generator/data/solutions.js. Omit where no page exists.
    solutionSlug: "distribution-erp-software",
    name: "Logistics",
    icon: "truck",
    color: "#22B04C",
    description: "Fleet & order tracking, delivery status, and route optimization.",
    detail:
      "Dispatch, tracking and billing update automatically as each shipment moves. We connect Zoho CRM, Inventory and Creator to replace disconnected spreadsheets and the delays they cause.",
    // Modules shown in the panel's CRM diagram. These are the modules we'd
    // actually configure for this sector - a sketch of the setup, not a
    // screenshot of a live system, and no record data is ever shown.
    // Optional `screenshot` (filename in generator/assets/industries/) takes
    // the diagram's place when a real exported screenshot is available.
    modules: ["Orders", "Shipments", "Fleet", "Routes", "Drivers"],
    benefits: [
      "Shipment tracking",
      "Warehouse & inventory",
      "Driver app & POD",
      "Billing & reconciliation",
    ],
  },
  {
    slug: "travel-agencies",
    name: "Travel Agencies",
    icon: "send",
    color: "#E0324B",
    description: "Manage itineraries, bookings, and CRM in one place.",
    detail:
      "Quotes, supplier rates, bookings and invoices managed in one system across the full trip lifecycle. Nothing is missed between the first enquiry and the final payment, even in peak season.",
    // Modules shown in the panel's CRM diagram. These are the modules we'd
    // actually configure for this sector - a sketch of the setup, not a
    // screenshot of a live system, and no record data is ever shown.
    // Optional `screenshot` (filename in generator/assets/industries/) takes
    // the diagram's place when a real exported screenshot is available.
    modules: ["Enquiries", "Itineraries", "Bookings", "Suppliers", "Invoices"],
    benefits: [
      "Package builder & quotes",
      "Supplier contracts & rates",
      "Voucher & invoice automation",
      "Customer portal",
    ],
  },
  {
    slug: "finance",
    // Deep link from the homepage/services industry tabs to the full
    // write-up in generator/data/solutions.js. Omit where no page exists.
    solutionSlug: "accounting-erp-software",
    name: "Finance",
    icon: "database",
    color: "#EA9E16",
    description: "Accounting, approvals, audits, and analytics built for scale.",
    detail:
      "Approvals, reconciliations and reporting configured around your real approval chain. Zoho Books and Analytics give your finance team full audit trails from day one and more time for planning.",
    // Modules shown in the panel's CRM diagram. These are the modules we'd
    // actually configure for this sector - a sketch of the setup, not a
    // screenshot of a live system, and no record data is ever shown.
    // Optional `screenshot` (filename in generator/assets/industries/) takes
    // the diagram's place when a real exported screenshot is available.
    modules: ["Clients", "Invoices", "Approvals", "Audit Trail", "Reports"],
    benefits: [
      "General ledger & reporting",
      "Approvals & audit trails",
      "E-invoicing & payments",
      "Budgeting & analytics",
    ],
  },
  {
    slug: "healthcare",
    // Deep link from the homepage/services industry tabs to the full
    // write-up in generator/data/solutions.js. Omit where no page exists.
    solutionSlug: "healthcare-erp-solution",
    name: "Healthcare",
    icon: "cross",
    color: "#8C4DEE",
    description: "For clinics & hospitals with patient-first workflows.",
    detail:
      "Front desk, doctors and billing teams work from one up-to-date patient record. Appointments, records and invoicing move quickly, with the access controls healthcare requires.",
    // Modules shown in the panel's CRM diagram. These are the modules we'd
    // actually configure for this sector - a sketch of the setup, not a
    // screenshot of a live system, and no record data is ever shown.
    // Optional `screenshot` (filename in generator/assets/industries/) takes
    // the diagram's place when a real exported screenshot is available.
    modules: ["Patients", "Appointments", "Treatments", "Invoices", "Follow-ups"],
    benefits: [
      "Patient CRM & appointments",
      "Inventory & pharmacy",
      "Insurance claims & billing",
      "Compliance logs",
    ],
  },
  {
    slug: "projects-services",
    name: "Projects/Services",
    icon: "layers",
    color: "#5B4FE0",
    description: "Perfect for agencies and consulting teams.",
    detail:
      "Project plans, timesheets and support tickets feed a single dashboard. Zoho Projects and Desk keep utilisation visible and billing on time for agencies and consulting teams.",
    // Modules shown in the panel's CRM diagram. These are the modules we'd
    // actually configure for this sector - a sketch of the setup, not a
    // screenshot of a live system, and no record data is ever shown.
    // Optional `screenshot` (filename in generator/assets/industries/) takes
    // the diagram's place when a real exported screenshot is available.
    modules: ["Clients", "Projects", "Milestones", "Timesheets", "Invoices"],
    benefits: [
      "Project planning & Gantt",
      "Helpdesk & SLAs",
      "Timesheets & billing",
      "Resource utilization",
    ],
  },
  {
    slug: "manufacturing",
    // Deep link from the homepage/services industry tabs to the full
    // write-up in generator/data/solutions.js. Omit where no page exists.
    solutionSlug: "manufacturing-erp-software",
    name: "Manufacturing",
    icon: "factory",
    color: "#4B5563",
    description: "Production, inventory, and quality in one flow.",
    detail:
      "Production planning, inventory and quality control in one connected system. What is on the shop floor always matches what is in the system, reducing costly errors and recalls.",
    // Modules shown in the panel's CRM diagram. These are the modules we'd
    // actually configure for this sector - a sketch of the setup, not a
    // screenshot of a live system, and no record data is ever shown.
    // Optional `screenshot` (filename in generator/assets/industries/) takes
    // the diagram's place when a real exported screenshot is available.
    modules: ["Work Orders", "Production", "Inventory", "Quality Checks", "Suppliers"],
    benefits: [
      "BOM & work orders",
      "Production planning",
      "QC & traceability",
      "Inventory & procurement",
    ],
  },
];
