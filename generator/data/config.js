// Single source of truth for company details — fixes the audit findings:
// - one consistent set of stats (was 2016/4000+/2000+ on home vs 2018/150+/135+ on about)
// - one correct contact email everywhere (was a stray mailto to a third-party "shyphan.com" domain)
// - one consistent set of business hours (was Mon-Fri 9-18 in one place, Mon-Sat 9-6 in another)
// - canonical domain is csp4tech.com (no .in)
module.exports = {
  siteName: "CSP4TECH",
  domain: "https://www.csp4tech.com",
  tagline: "Zoho Authorized Partner — headquartered in Beirut, working across the region and beyond",

  // Where CSP4TECH actually works. Named regions beat a vague "worldwide":
  // they are specific, credible, and people search for them. Only add a
  // region here when there is real client work behind it — this feeds the
  // visible copy AND the schema.org areaServed, so an invented region would
  // be a claim to search engines as well as to readers.
  regions: {
    hq: "Beirut, Lebanon",
    // One-line form for body copy.
    line: "Lebanon, the Gulf, Iraq and North Africa",
    // Shorter form, for places where the full line does not fit.
    short: "Lebanon, the Gulf and North Africa",
    // schema.org areaServed. Region-level rather than a long country list,
    // so it stays accurate as client work shifts around within a region.
    schema: ["Lebanon", "Gulf Cooperation Council", "Iraq", "North Africa", "Worldwide"],
  },
  email: "info@csp4tech.com",
  phone: { display: "+961 78 744 789", href: "96178744789" },
  whatsapp: "96178744789",
  hours: "Mon–Sat, 9:00 AM – 6:00 PM (Beirut)",
  languages: "Arabic, English",
  // NAP (name, address, phone) — the three things local search cross-checks
  // between the site, the Google Business Profile and every directory listing.
  // They must match CHARACTER FOR CHARACTER everywhere, so every template and
  // every schema block reads them from here. Never retype an address inline.
  address: {
    street: "Beirut Digital District, Building 1499, Floor 1, Nassif Yazigi Street, Bachoura",
    locality: "Beirut",
    region: "Beirut Governorate",
    country: "LB",
    // The one-line form used in visible copy and in directory listings.
    lebanon: "Beirut Digital District, Building 1499, Floor 1, Nassif Yazigi Street, Bachoura, Beirut, Lebanon",
  },
  // Second office, in Riyadh. Same rule as above: the one-line form is the
  // owner's own wording and must match the Business Profile and directories
  // character for character.
  riyadh: {
    street: "7235 Asma Bint Malik, 2492, Al Olaya",
    locality: "Riyadh",
    postalCode: "12244",
    country: "SA",
    line: "7235, Asma Bint Malik, 2492, Al Olaya, 12244, Riyadh, KSA",
  },
  // Third office, in Noida (India). One-line form is the owner's wording.
  noida: {
    street: "2nd Floor, A-139, Sector 63",
    locality: "Noida",
    region: "Uttar Pradesh",
    postalCode: "201309",
    country: "IN",
    line: "2nd Floor, A-139, Sector 63, Noida 201309, Uttar Pradesh, India",
  },
  // How the three offices are named in running text.
  officesLine: "Beirut (head office), Riyadh and Noida",
  // The founder's personal profile (used on the About page and in his Person
  // schema); the company page is social.linkedin below.
  founderLinkedin: "https://www.linkedin.com/in/mohamad-zeib-23052621a",
  social: {
    linkedin: "https://www.linkedin.com/company/csp4tech/",
    facebook: "https://www.facebook.com/share/19cuA5S8ZB/",
    instagram: "https://www.instagram.com/csp4tech",
  },
  stats: {
    founded: 2018,
    yearsExperience: "8+ Years",
    projectsDelivered: "150+",
    businessesServed: "150+",
    industriesServed: "12+",
    zohoAppsImplemented: "55+",
    certifiedExperts: "100%",
  },
  // Real client logos for the "trusted by" strip. Add more objects here as
  // logos are approved — the marquee and structured data both read this list.
  trustedByClients: [
    { name: "areeba", file: "areeba.png" },
    { name: "Allo Taxi", file: "allo-taxi.png" },
    { name: "Wood & Gas", file: "wood-and-gas.png" },
    { name: "Atelier Trente Trois", file: "atelier-trente-trois.png" },
    { name: "Ohana Development", file: "ohana-development.png" },
    { name: "Morocco Welcome", file: "morocco-welcome.png" },
    { name: "Ajialouna", file: "ajialouna.png" },
    { name: "Kapitano", file: "kapitano.png" },
    // Projects delivered together with a delivery partner.
    { name: "Prestige Regency Car Wash", file: "prestige-regency.png" },
    { name: "VIP Car Rental", file: "vip-car-rental.png" },
    { name: "Bupa CareConnect", file: "bupa-careconnect.png" },
    { name: "MSN Laboratories", file: "msn-labs.png" },
    { name: "Council of Health Insurance", file: "chi.png" },
    { name: "Mazaya Smart Systems", file: "mazaya-smart-systems.png" },
    { name: "Nebras Alkhaleej", file: "nebras-alkhaleej.png" },
    { name: "Laban Key", file: "laban-key.png" },
    { name: "House Technologies", file: "house.png" },
    { name: "Al Khozama Investment", file: "alkhozama.png" },
    { name: "COLO", file: "colo.png" },
    { name: "Femi9", file: "femi9.png" },
    { name: "Core Vision Investments", file: "core-vision.png" },
    { name: "Al Qadah Al Muttahidah", file: "al-qadah-al-muttahidah.png" },
    { name: "Avais Real Estate Group", file: "avais-real-estate.png" },
    { name: "Billion Carbon", file: "billion-carbon.png" },
    { name: "Supply Bridge", file: "supply-bridge.png" },
    { name: "Atheer Connectivity", file: "atheer-connectivity.png" },
    { name: "Esyasoft", file: "esyasoft.png" },
    { name: "Longtharai International", file: "longtharai.png" },
    { name: "Shura Links", file: "shura-links.png" },
    { name: "TechStrike", file: "techstrike.png" },
    { name: "RapidRun Courier", file: "rapidrun-courier.png" },
    { name: "Parcel", file: "parcel.png" },
    { name: "Zetta Technologies", file: "zetta-technologies.png" },
    { name: "Vetic", file: "vetic.png" },
    { name: "Raseen Hospitality Academy", file: "raseen-hospitality-academy.png" },
    { name: "RFly Innovations", file: "rfly-innovations.png" },
    { name: "Purity Tech", file: "purity-tech.png" },
    { name: "SQRFT Infratech", file: "sqrft.png" },
    { name: "TheSupplier", file: "the-supplier.png" },
    { name: "Mutagen", file: "mutagen.png" },
    { name: "Cosmos Gourmet", file: "cosmos.png" },
    { name: "Creative Pujaari", file: "creative-pujaari.png" },
    { name: "Techies Technologies", file: "techies-technologies.png" },
    { name: "Sitaf", file: "sitaf.png" },
    { name: "Grey Lines", file: "grey-lines.png" },
    { name: "Vision Industries", file: "vision-industries.png" },
    { name: "The Face Company", file: "the-face-company.png" },
    { name: "Tagus", file: "tagus.png" },
    { name: "Rand Baghdad", file: "rand-baghdad.png" },
    { name: "Dahlawi Construction", file: "dahlawi-contracting.png" },
    { name: "Land of Exotics", file: "land-of-exotics.png" },
    { name: "UNBOX", file: "unbox.png" },
    { name: "DevisersTech Arabia", file: "deviserstech.png" },
    { name: "Bilafya", file: "bilafya.png" },
    { name: "Mina Excellence", file: "mina-excellence.png" },
    { name: "iQ Group", file: "iq-group.svg" },
  ],
  // The handful of client logos shown in the contact pop-up (file names from
  // trustedByClients above). Keep it to about nine so the panel stays short.
  contactModalClients: [
    // Owner's selection, Dec 2026.
    "areeba.png", "allo-taxi.png", "ohana-development.png",
    "atelier-trente-trois.png", "ajialouna.png", "avais-real-estate.png",
    "kapitano.png", "morocco-welcome.png", "rand-baghdad.png",
  ],
  // Geographic pin for the LocalBusiness schema. These are district-level
  // The owner's exact pin, dropped in Google Maps on 22 Dec 2026. The Google
  // Business Profile pin must be set to the same point.
  geo: { lat: 33.8916032, lng: 35.5056761 }, // owner's dropped pin at BDD Building 1499 (plus code VGR4+J7V)

  // Verification and analytics. Every value here is intentionally EMPTY: the
  // build emits nothing at all for a blank value, so the site never ships a
  // fake or placeholder tag. Fill one in and it appears on every page.
  //
  //   googleSiteVerification - the content="..." value Google Search Console
  //     gives you under "HTML tag" verification (not the whole tag).
  //   bingSiteVerification   - the same from Bing Webmaster Tools.
  //   plausibleDomain        - e.g. "csp4tech.com". Privacy-friendly, no
  //     cookie banner needed, so it is the lower-friction option.
  //   googleTagId            - e.g. "G-XXXXXXXXXX" for GA4.
  //
  // IMPORTANT: vercel.json sets `script-src 'self'`, which BLOCKS any
  // third-party analytics script. Before turning on Plausible or GA4, add the
  // provider's host to script-src (and connect-src) in vercel.json, or the
  // script will be refused by the browser and you will see no data.
  seo: {
    googleSiteVerification: "",
    bingSiteVerification: "",
    plausibleDomain: "",
    // CHANGING THIS BREAKS ANALYTICS SILENTLY. The Google tag needs an
    // inline <script>, and vercel.json allows that one script by the SHA-256
    // hash of its exact text rather than by opening script-src to all inline
    // script. The id is part of that text, so a new id means a new hash.
    // To change it: set the id, run the build, then take the inline snippet
    // out of dist/index.html, sha256 it, base64 it, and replace the
    // 'sha256-...' entry in vercel.json's script-src. If the two ever
    // disagree the browser refuses the tag and no data is collected, with
    // nothing visibly wrong on the page.
    googleTagId: "G-DG8BV28P2Z",
    // PostHog, alongside Google Analytics. The token is the public project
    // token ("phc_..."), never a personal key ("phx_..."). Leave it empty and
    // nothing loads. host: https://us.i.posthog.com or https://eu.i.posthog.com,
    // matching the region the PostHog account was created in.
    posthog: { token: "phc_xJSeS5iFvGL4ikSKrLmCZhT4AyKDNrj8km9LBNeedmdv", host: "https://us.i.posthog.com" },
  },

  nav: {
    productCategories: [
      "Sales & CRM", "Finance & Operations", "HR & Payroll",
      "Service & Support", "Analytics & Data", "Apps & Workplace", "All-in-One Suite",
    ],
  },
};
