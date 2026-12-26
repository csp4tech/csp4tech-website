// /locations: the offices and the countries served, moved out of the footer.
const config = require("../data/config");
const FLAGS = require("../data/flags");
const SECTIONS = require("../data/sections");
const markets = SECTIONS.find((s) => s.key === "markets").entries;
const cities = SECTIONS.find((s) => s.key === "lebanon").entries;
const wa = (t) => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(t)}`;

// Only the Beirut card shows a phone number (owner's instruction, Dec 2026).
const OFFICES = [
  { flag: "lb", place: "Beirut, Lebanon", tag: "Head office", line: config.address.lebanon, phone: true, map: `${config.geo.lat},${config.geo.lng}` },
  { flag: "sa", place: "Riyadh, Saudi Arabia", tag: "Gulf office", line: config.riyadh.line, map: encodeURIComponent(config.riyadh.line) },
  { flag: "in", place: "Noida, India", tag: "India office", line: config.noida.line, map: encodeURIComponent(config.noida.line) },
  { flag: "ae", place: "United Arab Emirates", tag: "We work here", line: "Setup, training and support for companies across the UAE.", href: "/markets/uae" },
];
const FLAG_OF = { lebanon: "lb", "saudi-arabia": "sa", uae: "ae", qatar: "qa", kuwait: "kw", bahrain: "bh", oman: "om", iraq: "iq", jordan: "jo", egypt: "eg", morocco: "ma", tunisia: "tn", algeria: "dz", libya: "ly", india: "in" };
const region = markets.filter((m) => FLAG_OF[m.slug]);
const other = markets.filter((m) => !FLAG_OF[m.slug]);

module.exports = function locations() {
  return `
  <section class="cl-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span>Locations</p>
      <h1>Our offices and the countries we serve</h1>
      <p class="lead">Our head office is in Beirut, with offices in Riyadh and Noida, and we work with companies across the UAE. We work in Arabic and English, ${config.hours.replace(" (Beirut)", ", Beirut time")}.</p>
    </div>
  </section>

  <section class="tight-top">
    <div class="container">
      <div class="loc-grid">
        ${OFFICES.map((o) => `
        <div class="loc-card">
          <div class="loc-top">${FLAGS[o.flag]}<div><h2>${o.place}</h2><span>${o.tag}</span></div></div>
          <p>${o.line}</p>
          ${o.phone ? `<a href="tel:+${config.phone.href}">${config.phone.display}</a>` : ""}
          <a href="mailto:${config.email}">${config.email}</a>
          <div class="loc-actions">
            <a class="btn btn-primary btn-sm" href="${wa(`Hello CSP4TECH, I'd like to talk to your team in ${o.place}.`)}" target="_blank" rel="noopener">WhatsApp</a>
            ${o.map ? `<a class="btn btn-ghost btn-sm" href="https://www.google.com/maps/search/?api=1&amp;query=${o.map}" target="_blank" rel="noopener">Directions</a>` : `<a class="btn btn-ghost btn-sm" href="${o.href}">Country page</a>`}
          </div>
        </div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section-alt">
    <div class="container">
      <div class="section-head"><h2>Countries we serve</h2><p>Each page explains the currency, tax rules, working week and data centre for that country.</p></div>
      <div class="loc-list">
        ${region.map((m) => `<a href="/markets/${m.slug}">${FLAGS[FLAG_OF[m.slug]]}${m.country}</a>`).join("")}
        <span>${FLAGS.ng}Nigeria</span><span>${FLAGS.sy}Syria</span>
      </div>
      <p class="loc-more">We also work with companies in ${other.map((m) => `<a href="/markets/${m.slug}">${m.country}</a>`).join(", ")}. <a href="/markets/">See all countries</a></p>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head"><h2>Across Lebanon</h2><p>Our Lebanon office is in Beirut Digital District. We serve the other cities from there.</p></div>
      <div class="loc-list">${cities.map((c) => `<a href="/lebanon/${c.slug}">${c.country}</a>`).join("")}</div>
    </div>
  </section>`;
};
