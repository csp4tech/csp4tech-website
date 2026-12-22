// /faq — the questions buyers actually ask before choosing a Zoho partner.
// Rules: no prices, no fixed post-go-live support period, training in Arabic
// or English only, Zoho Authorized Partner is the only partner claim, and
// timelines are given as typical ranges that depend on scope.
const config = require("../data/config");

const GROUPS = [
  {
    id: "start",
    title: "Getting started",
    faqs: [
      { q: "How much does a Zoho implementation cost?", a: "It depends on the apps, the number of users, the data to migrate and the integrations. We do not publish fixed prices, because two projects with the same name can be very different in size. After a free consultation we send a written scope with a fixed fee, so you know the full cost before you commit. Zoho licences are paid separately to Zoho, and our <a href=\"/solutions/zoho-pricing-lebanon\">Zoho pricing guide</a> explains how they work." },
      { q: "How long does a Zoho implementation take?", a: "A single app for a small team, such as Zoho CRM or Zoho Books, usually takes two to four weeks. Several connected apps across sales, finance and operations usually take six to twelve weeks. The biggest factors are how clean your current data is and how quickly decisions are made on your side." },
      { q: "Is the first consultation really free?", a: "Yes. We use it to understand how your business works, tell you which Zoho apps fit and which you can skip, and decide together whether a project is worth doing. There is no obligation to continue." },
      { q: "Should we buy Zoho One or individual apps?", a: "If you will use three or more Zoho apps across several teams, Zoho One is usually better value and keeps everything in one account. If you only need one app for one department, for example CRM for sales, a single app is simpler and cheaper. We recommend the option that fits, not the biggest one." },
      { q: "Can we try Zoho before we decide?", a: "Yes. You can start a free trial of Zoho One or any Zoho app from our <a href=\"/get-started\">Get Started page</a>. Your trial is linked to CSP4TECH as your partner, so we can help you set it up while you test it." },
    ],
  },
  {
    id: "compare",
    title: "Zoho compared with other systems",
    faqs: [
      { q: "Zoho or Odoo: which is better for our company?", a: "Zoho suits companies that want a cloud system that is quick to roll out and easy for staff to use, with strong CRM, accounting and HR apps. Odoo suits companies with complex manufacturing or very specific processes that need deep customisation. We implement both, so we can recommend honestly. Read our full <a href=\"/blog/zoho-vs-odoo\">Zoho vs Odoo comparison</a>." },
      { q: "Is Zoho CRM as good as Salesforce or HubSpot?", a: "For most small and mid-sized businesses in the region, Zoho CRM does what they need at a much lower total cost, and it connects natively to Zoho Books, Desk and the other Zoho apps. Very large companies with complex global sales operations sometimes prefer Salesforce. We help you compare against your real requirements." },
      { q: "Can we move from Excel, QuickBooks or another system?", a: "Yes. We export, clean and import your customers, items, open invoices and balances, then run both systems side by side for an agreed period before you switch over, so nothing is lost." },
    ],
  },
  {
    id: "local",
    title: "Lebanon and the region",
    faqs: [
      { q: "Does Zoho work for Lebanese companies with LBP and USD?", a: "Yes. Zoho Books handles both currencies, records the exchange rate on each transaction and calculates exchange differences automatically. We also set up Lebanese VAT invoices and, where needed, the Lebanese Ministry of Finance chart of accounts." },
      { q: "Does Zoho work in Arabic?", a: "Yes, with full right-to-left layouts, Arabic invoice templates and Arabic interfaces set per user. Teams can mix Arabic and English users in the same system." },
      { q: "In which languages do you train our team?", a: "Arabic or English. Training is delivered in live sessions, on site in Lebanon or by video call elsewhere, using your own data so your team learns on the system they will actually use." },
      { q: "Can Zoho handle Saudi ZATCA, UAE and Egyptian e-invoicing?", a: "Zoho Books is a ZATCA-approved Phase 2 solution in Saudi Arabia and is FTA-accredited in the UAE. In Egypt it connects to the ETA platform through a certified connector. Our guides explain each one: <a href=\"/blog/zatca-e-invoicing-zoho-books-saudi-arabia\">Saudi ZATCA</a>, <a href=\"/blog/uae-vat-corporate-tax-e-invoicing-zoho-books\">UAE VAT, corporate tax and e-invoicing</a> and <a href=\"/blog/egypt-e-invoicing-e-receipt-zoho-books\">Egypt e-invoicing</a>." },
      { q: "Can WhatsApp be connected to Zoho CRM?", a: "Yes. WhatsApp conversations can be linked to leads and contacts in Zoho CRM, so your sales team sees every message next to the deal and nothing stays on one person's phone." },
      { q: "Which countries do you work in?", a: "Our head office is in Beirut, with offices in Riyadh and Noida. We work with clients across the Middle East and North Africa and beyond. See <a href=\"/markets\">all the countries we serve</a>." },
    ],
  },
  {
    id: "us",
    title: "Working with CSP4TECH",
    faqs: [
      { q: "Is CSP4TECH an official Zoho partner?", a: "Yes. CSP4TECH is a Zoho Authorized Partner, listed in Zoho's partner directory, and has been implementing Zoho since 2018 with more than 150 projects delivered." },
      { q: "Where is your office?", a: `Our head office is at ${config.address.lebanon}. You are welcome to visit by appointment.` },
      { q: "Do you also sell Zoho licences?", a: "Yes. We can handle your Zoho licences and renewals together with the implementation, so you have one partner for both." },
      { q: "What happens after go-live?", a: "We agree the support that fits you in the proposal, whether that is help for the first weeks, a monthly support arrangement or changes requested as your business grows. Your system stays yours, and you are never locked in." },
      { q: "Can you connect Zoho to our other systems?", a: "Yes. We build integrations between Zoho and other software through their APIs, for example ERP systems such as SAP Business One, point-of-sale systems, payment gateways, websites and e-commerce stores." },
      { q: "How do we pay?", a: "By bank transfer or in cash. We do not accept cheques. Payment terms are set out in the proposal." },
    ],
  },
];

const ALL = GROUPS.flatMap((g) => g.faqs);

module.exports = function faqPage() {
  return `
  <section class="hero" style="padding-bottom:40px;">
    <div class="container hero-inner">
      <div class="hero-text">
      <span class="eyebrow">FAQ</span>
      <h1>Questions buyers ask us about Zoho</h1>
      <p class="lead">Straight answers on cost, timelines, Arabic, e-invoicing and working with a Zoho partner. If your question is not here, ask us directly and we will answer within one business day.</p>
      <nav class="faq-jump" aria-label="FAQ sections">
        ${GROUPS.map((g) => `<a href="#${g.id}">${g.title}</a>`).join("")}
      </nav>
      </div>
    </div>
  </section>

  ${GROUPS.map((g, gi) => `
  <section id="${g.id}"${gi % 2 ? ' class="section-alt"' : ""}>
    <div class="container faq">
      <div class="section-head"><h2>${g.title}</h2></div>
      ${g.faqs.map((f, i) => `<details${gi === 0 && i === 0 ? " open" : ""}><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}
    </div>
  </section>`).join("")}

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Still have a question?</h2>
        <p>Tell us about your business and we will answer it in a free consultation, in Arabic or English.</p>
        <div class="hero-actions" style="margin-bottom:0;">
          <a href="/contact-us" class="btn btn-primary" data-open-contact>Ask us</a>
          <a href="/contact-us" class="btn btn-outline-brand" data-open-contact data-contact-mode="demo">Request a Demo</a>
        </div>
      </div>
    </div>
  </section>`;
};
// For the FAQPage schema: answers as plain text, without links.
module.exports.faqs = ALL.map((f) => ({ q: f.q, a: f.a.replace(/<[^>]+>/g, "") }));
