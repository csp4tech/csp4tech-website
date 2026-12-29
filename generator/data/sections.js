const solutions = require("./solutions");
const aiApps = require("./aiApps");
const markets = require("./markets");
const lebanon = require("./lebanon");
const services = require("./services");

// The two shyphan-parity hubs. Both data sets share one shape, so one pair of
// templates renders both; this is the only place their copy and URLs live.
const SECTIONS = [
  {
    key: "services",
    entries: services,
    base: "/services/",
    label: "Services",
    navLabel: "Services",
    navCta: "What we are actually hired to do, stage by stage.",
    indexTitle: "Zoho Services | Implementation to Support | CSP4TECH",
    indexDescription:
      "Zoho implementation, consulting, migration, customization, integration, automation, training, support and licenses from a Zoho Authorized Partner in Beirut.",
    indexH1: "Zoho services, from the first conversation to long after go-live",
    indexLead:
      "We do not just switch software on. Each service below has its own page with the plan we follow, stage by stage, what you have at the end, and the places where we will tell you not to bother.",
    problemsHeading: "The things that usually bring people to us",
    relatedKicker: "More services",
    relatedHeading: "The other things we do",
    groups: [
      {
        heading: "Before you buy",
        blurb: "The two services that decide whether a project is the right shape before any money is spent.",
        slugs: ["zoho-consulting", "zoho-licenses"],
      },
      {
        heading: "Getting it built",
        blurb: "The project itself: setting Zoho up, moving your data in, and building the parts standard Zoho does not cover.",
        slugs: ["zoho-implementation", "zoho-migration", "zoho-customization", "zoho-integration", "zoho-automation"],
      },
      {
        heading: "Making it stick",
        blurb: "What keeps a system used and trusted a year later, including rescuing one that is not.",
        slugs: ["zoho-training", "zoho-support", "zoho-audit"],
      },
    ],
  },
  {
    key: "solutions",
    entries: solutions,
    base: "/solutions/",
    label: "Solutions",
    navLabel: "Solutions",
    navCta: "Industry setups and the capabilities most businesses need.",
    indexTitle: "ERP in Lebanon | ERP Systems by Industry | CSP4TECH",
    indexDescription:
      "ERP in Lebanon for manufacturing, retail, distribution, real estate, contracting, healthcare, education and NGOs: Zoho set up for VAT, LBP/USD and Arabic or English.",
    indexH1: "ERP in Lebanon, Built Around How Your Industry Works",
    indexLead:
      "Every industry has its own paperwork, its own exceptions and its own way of pricing work. These pages describe what we configure for each one, what it costs you in effort, and where we would tell you not to bother.",
    problemsHeading: "The things that usually bring people to us",
    relatedKicker: "More solutions",
    relatedHeading: "Other industries and capabilities we set up",
    groups: [
      {
        heading: "ERP and Zoho in Lebanon",
        blurb: "Choosing an ERP and an implementation partner in Lebanon: ERP for SMEs, CRM and ERP together, and Zoho One, set up for USD/LBP, VAT and Arabic.",
        slugs: [
          "erp-solutions-lebanon",
          "erp-implementation-companies-lebanon",
          "erp-software-for-smes-lebanon",
          "crm-erp-implementation-lebanon",
          "zoho-one-implementation-lebanon",
        ],
      },
      {
        heading: "By industry",
        blurb: "Sector-specific setups, including the parts of the process that no standard product models.",
        slugs: [
          "manufacturing-erp-software",
          "future-factory",
          "retail-erp-solution",
          "distribution-erp-software",
          "real-estate-erp",
          "contracting-management-erp",
          "healthcare-erp-solution",
          "education-erp-software",
          "agriculture-erp-solution",
          "erp-solution-non-profit",
        ],
      },
      {
        heading: "By function",
        blurb: "The capabilities most businesses need regardless of sector, plus the two platforms outside Zoho we work on.",
        slugs: [
          "crm-software-lebanon",
          "custom-crm-development",
          "accounting-erp-software",
          "payroll-software-lebanon",
          "inventory-management-software",
          "hr-software-erp",
          "human-resource-software",
          "biometric-attendance-software",
          "visitor-management-system",
          "purchase-management-software",
          "fleet-management-software",
          "facility-maintenance-management-software",
          "zatca-e-invoicing",
          "ai-productivity-software",
          "microsoft-dynamics-365-services",
        ],
      },
      {
        heading: "The Gulf and Iraq",
        blurb: "ERP, CRM, accounting, e-invoicing and payroll set up for the rules of each country.",
        slugs: [
          "erp-software-saudi-arabia",
          "crm-software-saudi-arabia",
          "erp-software-uae",
          "crm-software-uae",
          "erp-software-qatar",
          "erp-software-kuwait",
          "erp-software-bahrain",
          "erp-software-iraq",
          "zoho-books-uae",
          "uae-corporate-tax-software",
          "uae-e-invoicing",
          "payroll-software-uae",
          "zoho-books-saudi-arabia",
          "zatca-e-invoicing",
          "payroll-software-saudi-arabia",
        ],
      },
      {
        heading: "Popular in Lebanon and the Gulf",
        blurb: "The questions we are asked most: Zoho Books in Lebanon, POS, pricing, small business CRM, ERP, portals and Arabic.",
        slugs: [
          "zoho-crm-implementation",
          "zoho-books-lebanon",
          "pos-system-lebanon",
          "zoho-pricing-lebanon",
          "crm-for-small-business",
          "zoho-erp",
          "client-portals",
          "zoho-in-arabic",
        ],
      },
    ],
  },
  {
    key: "aiApps",
    entries: aiApps,
    base: "/ai-apps/",
    label: "AI & Apps",
    navLabel: "AI & Apps",
    navCta: "Narrow, reviewable AI \u2014 and software built only when it is needed.",
    indexTitle: "AI Services & App Development | Lebanon | CSP4TECH",
    indexDescription:
      "AI agents, chatbots, document processing and automation built inside Zoho, plus custom software, mobile, web and e-commerce development. Honest about the limits.",
    indexH1: "AI and Software We Would Actually Recommend Building",
    indexLead:
      "AI is useful on narrow, repeatable work and unreliable everywhere else. These pages set out what we build, where a person stays in the loop, and the cases where we would tell you to configure what you already own instead.",
    problemsHeading: "The things that usually bring people to us",
    relatedKicker: "More services",
    relatedHeading: "Other AI and development work we do",
    groups: [
      {
        heading: "Ready-made AI agents",
        blurb: "Five agents we set up with Zoho, each shown with an example. The WhatsApp agent replies by itself inside the limits you choose. The others wait for a person before anything reaches a customer or moves money.",
        slugs: ["whatsapp-ai-agent", "erp-ai-agent", "crm-ai-agent", "accounting-ai-agent", "hr-ai-agent"],
      },
      {
        heading: "AI services",
        blurb: "Narrow, reviewable AI inside the systems your team already opens every day.",
        slugs: [
          "ai-consulting",
          "ai-agent-development",
          "ai-chatbot-development",
          "ai-business-automation",
          "ai-document-processing",
          "ai-voice-agents",
          "ai-knowledge-base-development",
          "ai-crm-integration",
          "ai-sales-automation",
          "ai-customer-service-automation",
        ],
      },
      {
        heading: "Apps and development",
        blurb: "Software built when a configured product genuinely cannot do the job \u2014 and honest advice about when it can.",
        slugs: [
          "ai-app-development",
          "custom-software-development",
          "custom-software-vs-off-the-shelf-software",
          "web-app-development",
          "mobile-app-development",
          "ecommerce-website",
          "it-staff-augmentation",
        ],
      },
    ],
  },
  {
    key: "lebanon",
    entries: lebanon,
    base: "/lebanon/",
    label: "Lebanon",
    navLabel: "Lebanon",
    navCta: "Our home market. Our Lebanon office is in Beirut — and real on-site work across the country.",
    indexTitle: "Zoho Partner in Lebanon | Zoho Authorized Partner | CSP4TECH",
    indexDescription:
      "Zoho Authorized Partner in Beirut since 2018. Zoho CRM, Books, HR and ERP set up for VAT, dollars and pounds, in Arabic and English, on site across Lebanon.",
    indexH1: "Zoho Partner in Lebanon",
    problemsHeading: "The things that usually bring people to us",
    relatedKicker: "Elsewhere in Lebanon",
    relatedHeading: "Other cities and districts we work in",
    groups: [
      {
        heading: "Beirut and Mount Lebanon",
        blurb: "The capital and the districts around it, where on-site work is a short drive rather than a planned trip.",
        slugs: ["zoho-partner-beirut", "zoho-partner-baabda", "zoho-partner-jounieh", "zoho-partner-byblos"],
      },
      {
        heading: "North, South and the Bekaa",
        blurb: "The rest of the country, served with scheduled on-site days from Beirut — no branch offices, and we say so.",
        slugs: ["zoho-partner-tripoli", "zoho-partner-sidon", "zoho-partner-zahle", "zoho-partner-tyre"],
      },
    ],
  },
  {
    key: "markets",
    entries: markets,
    base: "/markets/",
    label: "Where We Work",
    navLabel: "Where We Work",
    navCta: "ERP, CRM and AI solutions for companies across the Middle East and North Africa.",
    indexTitle: "Where We Work | Zoho Partner Across 23 Markets",
    indexDescription:
      "Zoho partner for the Middle East, the Gulf and North Africa: ERP, CRM and AI solutions set up for the currency, tax rules and language of your country.",
    indexH1: "ERP and CRM Solutions Across the Middle East and North Africa",
    indexLead:
      "We set up ERP, CRM and AI solutions for companies across the Middle East, North Africa and beyond. Choose your country to see its currency, tax rules, languages and data location.",
    problemsHeading: "The things that usually bring people to us",
    relatedKicker: "Other markets",
    relatedHeading: "Other countries",
    groups: [
      {
        heading: "Middle East",
        blurb: "Systems in Arabic and English, set up for the currency, tax and invoicing rules of each country.",
        slugs: ["lebanon", "saudi-arabia", "uae", "qatar", "kuwait", "bahrain", "oman", "iraq", "syria", "jordan"],
      },
      {
        heading: "North Africa",
        blurb: "Sales, invoices, stock and accounts in one system, with the currency and invoicing rules of each country.",
        slugs: ["egypt", "morocco", "tunisia", "algeria", "libya"],
      },
      {
        heading: "English-speaking Africa",
        blurb: "Online projects in English, with the currency, tax and payroll rules of each country.",
        slugs: ["nigeria", "kenya", "ghana", "south-africa"],
      },
      {
        heading: "Europe, Asia-Pacific and the Americas",
        blurb: "We also offer our services online to companies outside the region.",
        slugs: ["turkiye", "georgia", "hungary", "uk", "india", "singapore", "australia", "usa"],
      },
    ],
  },
];

module.exports = SECTIONS;
