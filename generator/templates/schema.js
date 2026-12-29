const config = require("../data/config");

// Convert "Mon–Sat, 9:00 AM – 6:00 PM (Beirut)" into schema.org's "Mo-Sa 09:00-18:00" shape.
// Kept as a plain constant here (rather than parsed) so it stays obviously correct/edit-able.
const OPENING_HOURS = "Mo-Sa 09:00-18:00";
const FULL_ADDRESS = `${config.siteName}, ${config.address.lebanon}`;
// One stable entity for the company across its service, article and website markup.
const ORGANIZATION_ID = `${config.domain}/#organization`;

function ld(obj) {
  return `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;
}

function organizationSchema() {
  return ld({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORGANIZATION_ID,
    name: config.siteName,
    url: config.domain,
    logo: `${config.domain}/images/logo-mark.png`,
    image: `${config.domain}/images/og-banner.jpg`,
    description:
      "CSP4TECH is a Zoho Authorized Partner serving the Middle East and North Africa, providing Zoho CRM, Books, People, and full-suite implementation, migration, and support for small, medium and large companies across the region. Our team also has hands-on implementation experience with Odoo, Microsoft (Dynamics 365, Power Platform, Microsoft 365), Oracle (NetSuite, Fusion/EBS), Salesforce, and Shopify.",
    telephone: `+${config.phone.href}`,
    email: config.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: config.address.street,
      addressLocality: config.address.locality,
      addressRegion: config.address.region,
      addressCountry: config.address.country,
    },
    areaServed: config.regions.schema,
    location: [
      {
        "@type": "Place",
        name: `${config.siteName} Beirut (head office)`,
        address: {
          "@type": "PostalAddress",
          streetAddress: config.address.street,
          addressLocality: config.address.locality,
          addressRegion: config.address.region,
          addressCountry: config.address.country,
        },
      },
      {
        "@type": "Place",
        name: `${config.siteName} Riyadh`,
        address: {
          "@type": "PostalAddress",
          streetAddress: config.riyadh.street,
          addressLocality: config.riyadh.locality,
          postalCode: config.riyadh.postalCode,
          addressCountry: config.riyadh.country,
        },
      },
      {
        "@type": "Place",
        name: `${config.siteName} Noida`,
        address: {
          "@type": "PostalAddress",
          streetAddress: config.noida.street,
          addressLocality: config.noida.locality,
          addressRegion: config.noida.region,
          postalCode: config.noida.postalCode,
          addressCountry: config.noida.country,
        },
      },
    ],
    geo: { "@type": "GeoCoordinates", latitude: config.geo.lat, longitude: config.geo.lng },
    foundingDate: String(config.stats.founded),
    knowsLanguage: ["en", "ar"],
    openingHours: OPENING_HOURS,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${config.geo.lat},${config.geo.lng}`,
    sameAs: Object.values(config.social),
    // Zoho's own public award listing, already linked in the site's footer.
    // This is evidence about the company, not a social-profile identity URL.
    award: "Zoho Emerging Partner - Lebanon (Zoho Partner Awards 2024)",
    subjectOf: {
      "@type": "WebPage",
      name: "Zoho Partner Awards",
      url: "https://www.zoho.com/partners/awards.html",
      publisher: { "@type": "Organization", name: "Zoho", url: "https://www.zoho.com/" },
    },
  });
}

function breadcrumbSchema(items) {
  // items: [{ name, url }] in order, url may be relative (starts with "/")
  return ld({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${config.domain}${item.url}`,
    })),
  });
}

// The founder as a named, credentialed author (E-E-A-T): Google and AI
// assistants weigh content by who wrote it, not only by which company.
function founderPerson() {
  return {
    "@type": "Person",
    "@id": `${config.domain}/about#mohamad-zeib`,
    name: "Mohamad Zeib",
    jobTitle: "Founder and Managing Director",
    image: `${config.domain}/images/team/mohamad-zeib.jpg`,
    url: `${config.domain}/about`,
    sameAs: [config.founderLinkedin],
    worksFor: { "@type": "Organization", "@id": ORGANIZATION_ID, name: config.siteName, url: config.domain },
    knowsAbout: ["Zoho CRM", "Zoho Books", "Zoho One", "Zoho Creator", "ERP implementation", "CRM implementation", "Business process automation", "Odoo", "Microsoft Dynamics 365 Business Central"],
  };
}

function personSchema() {
  return ld({ "@context": "https://schema.org", ...founderPerson() });
}

function articleSchema({ title, excerpt, date, path, image }) {
  return ld({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: excerpt,
    datePublished: date,
    dateModified: date,
    image: `${config.domain}${image || "/images/og-banner.jpg"}`,
    author: founderPerson(),
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: config.siteName,
      logo: { "@type": "ImageObject", url: `${config.domain}/images/logo-mark.png` },
    },
    mainEntityOfPage: `${config.domain}${path}`,
  });
}

function serviceSchema(product, basePath, area) {
  // basePath defaults to the Zoho product pages for backward compatibility;
  // pass "/platforms/" for the non-Zoho platform pages.
  const base = basePath || "/zoho-products/";
  return ld({
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `${product.name} Implementation & Support`,
    name: `${product.name} Implementation`,
    description: product.description,
    provider: { "@type": "Organization", "@id": ORGANIZATION_ID, name: config.siteName, url: config.domain },
    areaServed: area || config.regions.schema,
    url: `${config.domain}${base}${product.slug}`,
  });
}

// For /services/<service>: the service itself, named plainly, with the
// provider's identity attached so the page and the organization agree.
function offeredServiceSchema(entry) {
  return ld({
    "@context": "https://schema.org",
    "@type": "Service",
    name: entry.kicker === "Audit and Repair" ? "Zoho Audit and Repair" : `Zoho ${entry.kicker}`,
    serviceType: entry.kicker === "Audit and Repair" ? "Zoho audit and repair" : `Zoho ${entry.kicker.toLowerCase()}`,
    description: entry.metaDescription,
    url: `${config.domain}/services/${entry.slug}`,
    provider: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: config.siteName,
      url: config.domain,
      telephone: `+${config.phone.href}`,
      email: config.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: config.address.street,
        addressLocality: config.address.locality,
        addressCountry: config.address.country,
      },
    },
    areaServed: config.regions.schema,
    availableLanguage: ["en", "ar"],
    category: "Zoho consulting and implementation",
  });
}

// For /industries/<industry> and /industries/<industry>/<business>: a Zoho CRM
// setup service aimed at one audience. Named after what the page offers,
// not after a Zoho product, so it does not read as "X Implementation".
function industryServiceSchema({ name, description, path, audience }) {
  return ld({
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: "Zoho CRM dashboard and implementation",
    description,
    url: `${config.domain}${path}`,
    audience: audience ? { "@type": "BusinessAudience", name: audience } : undefined,
    provider: { "@type": "Organization", "@id": ORGANIZATION_ID, name: config.siteName, url: config.domain },
    areaServed: config.regions.schema,
    availableLanguage: ["en", "ar"],
  });
}

function faqSchema(qaPairs) {
  return ld({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qaPairs.map((qa) => ({
      "@type": "Question",
      name: qa.q,
      acceptedAnswer: { "@type": "Answer", text: qa.a },
    })),
  });
}

// Identifies the site itself (distinct from the organization behind it) and
// ties it to the publisher. No SearchAction: that tells Google there is a
// site-search endpoint it can surface, and this site has none — declaring one
// that does not exist is worse than declaring nothing.
function websiteSchema() {
  return ld({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: config.siteName,
    url: config.domain,
    inLanguage: "en",
    publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: config.siteName, url: config.domain },
  });
}

// For index/hub pages: states that the page IS a list, and what is on it, in
// the order shown. Lets Google treat the hub as a collection rather than
// guessing from the markup.
function itemListSchema(items, { name } = {}) {
  return ld({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: name || undefined,
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: it.url.startsWith("http") ? it.url : `${config.domain}${it.url}`,
    })),
  });
}

module.exports = {
  organizationSchema,
  breadcrumbSchema,
  articleSchema,
  personSchema,
  serviceSchema,
  offeredServiceSchema,
  industryServiceSchema,
  faqSchema,
  websiteSchema,
  itemListSchema,
};

