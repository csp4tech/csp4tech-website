// Assembles the /industries/ section: the dashboard records generated from the
// design canvas (industryDashboards.js) plus the hand-written copy for each
// industry and business type (industryContent/*.js). The build fails loudly if
// a page is missing copy, so a half-written page can never ship.
const FAQ_INDUSTRIES = require("./faqIndustries"); // questions per business type
const low = (t) => t.toLowerCase().replace(/\b(ac|hr|pr|mep|cctv|tv)\b/g, (m) => m.toUpperCase()).replace(/\bngos\b/g, "NGOs").replace(/^it /, "IT ").replace("airbnb", "Airbnb");
const fs = require("fs");
const path = require("path");
const dashboards = require("./industryDashboards");

const ORDER = [
  "healthcare", "beauty", "fitness", "retail", "food-hospitality", "construction", "real-estate",
  "logistics", "manufacturing", "automotive", "professional-services", "technology", "finance",
  "education", "travel", "media", "field-services", "agriculture", "non-profit",
];

const dir = path.join(__dirname, "industryContent");
const industryCopy = {};
const businessCopy = {};
let hubCopy = null;
const industryExtra = {};
const industryKw = {};
const businessKw = {};
fs.readdirSync(dir)
  .filter((f) => f.endsWith(".js"))
  .sort()
  .forEach((f) => {
    const c = require(path.join(dir, f));
    Object.assign(industryCopy, c.industries || {});
    Object.assign(businessCopy, c.businesses || {});
    if (c.hub) hubCopy = c.hub;
    if (c.extra) Object.assign(industryExtra, c.extra);
    if (c.kwIndustries) Object.assign(industryKw, c.kwIndustries);
    if (c.kwBusinesses) Object.assign(businessKw, c.kwBusinesses);
  });

const IND_FIELDS = ["name", "short", "cardText", "h1", "lead", "answerHeading", "answer", "needsHeading", "needs", "local", "faqs", "ctaNoun", "apps", "solutions", "metaTitle", "metaDescription"];
const BIZ_FIELDS = ["term", "single", "intro", "why", "pains", "auto", "faq"];

function need(obj, fields, where) {
  fields.forEach((k) => {
    if (obj[k] == null || (Array.isArray(obj[k]) && !obj[k].length)) throw new Error(`industries: ${where} is missing "${k}"`);
  });
}

function fitTitle(options) {
  return options.find((t) => t.length <= 60) || options[options.length - 1];
}

// First option that fits in ~158 characters, so Google shows it whole.
function fitDescription(tagline, single, kpis) {
  const a = /^[aeiou]/i.test(single) ? "An" : "A";
  const three = list(kpis.slice(0, 3));
  const two = list(kpis.slice(0, 2));
  const options = [
    `${tagline} ${a} ${single} dashboard inside Zoho CRM: ${three} on live data. Built by CSP4TECH, Zoho Authorized Partner.`,
    `${tagline} ${a} ${single} dashboard inside Zoho CRM: ${three}, live. By CSP4TECH, Zoho Authorized Partner.`,
    `${tagline} ${a} ${single} dashboard in Zoho CRM: ${two}, live. Set up by CSP4TECH, Zoho Authorized Partner.`,
    `${tagline} ${a} ${single} dashboard in Zoho CRM, on your live data. Set up by CSP4TECH in Lebanon and KSA.`,
    `${tagline} ${a} ${single} dashboard in Zoho CRM, set up by CSP4TECH.`,
  ];
  return options.find((o) => o.length <= 158) || options[options.length - 1];
}

function list(arr) {
  return arr.length > 1 ? `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}` : arr[0];
}

const industries = ORDER.map((slug) => {
  const copy = industryCopy[slug];
  if (!copy) {
    if (process.env.IND_PARTIAL) return null;
    throw new Error(`industries: no copy for industry "${slug}"`);
  }
  need(copy, IND_FIELDS, slug);
  const extra = industryExtra[slug] || {};
  const kw = industryKw[slug] || {};
  const merged = {
    ...copy,
    ...extra,
    ...(kw.metaTitle ? { metaTitle: kw.metaTitle } : {}),
    ...(kw.h1 ? { h1: kw.h1 } : {}),
    faqs: [...copy.faqs, ...(extra.faqs || []), ...(kw.faqs || [])],
  };
  const businesses = dashboards
    .filter((d) => d.industry === slug)
    .map((d) => {
      const c = businessCopy[d.code] && { ...businessCopy[d.code], ...(businessKw[d.code] || {}) };
      if (!c) throw new Error(`industries: no copy for ${d.code} ${d.name}`);
      need(c, BIZ_FIELDS, `${d.code} ${d.name}`);
      const kpiNames = d.kpis.map((k) => k.label.toLowerCase());
      const modules = d.groups.flatMap((g) => g.items.map((i) => i.name.toLowerCase()));
      const faqs = [
        c.faq,
        {
          q: `What does the ${low(d.name)} dashboard show?`,
          a: `The top row tracks ${list(kpiNames)}. Below it are ${d.chartTitle.toLowerCase()} and ${d.listTitle.toLowerCase()}, and the menu on the left holds ${list(modules.slice(0, 8))}${modules.length > 8 ? " and more" : ""}. Every number is a live Zoho CRM report, and we change any of them to match how you work.`,
        },
        ...(c.faq2 ? [c.faq2] : []),
        ...(c.moreFaqs || []),
        ...(FAQ_INDUSTRIES[`/industries/${slug}/${d.slug}`] || []),
      ];
      const term = c.term;
      return {
        ...d,
        ...c,
        apps: c.apps || copy.apps,
        h1: c.h1 || `${term}, built inside Zoho CRM`,
        faqs,
        metaTitle: fitTitle([`${term} in Lebanon | Zoho CRM | CSP4TECH`, `${term} in Lebanon | CSP4TECH`, `${term} | Zoho CRM | CSP4TECH`, `${term} | CSP4TECH`]),
        metaDescription: c.metaDescription || fitDescription(d.tagline, c.single, kpiNames),
      };
    });
  if (!businesses.length) throw new Error(`industries: no dashboards for "${slug}"`);
  return { slug, ...merged, accent: copy.accent || businesses[0].accent, businesses };
}).filter(Boolean);

// Copy written for a business code that no dashboard uses is a typo somewhere.
const known = new Set(dashboards.map((d) => d.code));
[...Object.keys(businessCopy), ...Object.keys(businessKw)].forEach((k) => {
  if (!known.has(k)) throw new Error(`industries: copy for unknown business code ${k}`);
});
if (!hubCopy) throw new Error("industries: no hub copy (export `hub` from an industryContent file)");

module.exports = industries;
module.exports.hub = hubCopy;
