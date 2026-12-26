// /ecosystem, opened from the top menu: what we connect to the business system in the middle.
// Logos name the tools only; no partnership is claimed. Every card leads to
// the page that explains that connection, so nothing here is an empty promise.
const I = (f) => `integration-logos/${f}.svg`;
const P = (f) => `platform-logos/${f}.svg`;
const LEFT = [
  ["Customer messages", "Every chat is saved on the customer's record.", "/integrations/whatsapp-zoho-integration", [["WhatsApp", I("whatsapp")], ["Instagram", I("instagram")], ["Facebook", I("facebook")]]],
  ["Online shop", "Orders and stock stay the same in both places.", "/integrations/shopify-zoho-integration", [["Shopify", P("shopify")], ["WooCommerce", I("woocommerce")]]],
  ["Payments", "Card payments are matched to the right invoice.", "/integrations/payment-gateway-zoho-integration", [["Stripe", I("stripe")]], "and local gateways"],
];
const RIGHT = [
  ["Office tools", "Email, calendar and files next to your work.", "/integrations/google-workspace-microsoft-365-zoho", [["Google Workspace", I("google-workspace")], ["Microsoft 365", P("microsoft")], ["Slack", I("slack")]]],
  ["AI assistants", "Ask questions and get work done in plain language.", "/ai-apps/", [["Claude", I("claude")], ["ChatGPT", I("openai")]]],
  ["Other systems", "Your current software, connected through its API.", "/integrations/zoho-api-integration", [["SAP", I("sap")], ["Zapier", I("zapier")]], "and custom APIs"],
];
const HUB = [
  ["Zoho", "zoho-logo.png", "CRM, accounting, stock and HR", "/zoho-products/"],
  ["Odoo", P("odoo"), "Sales, stock and manufacturing", "/odoo/"],
  ["Microsoft", P("microsoft"), "Dynamics 365 Business Central", "/solutions/microsoft-dynamics-365-services"],
];

const card = ([t, p, href, logos, more]) => `
        <a class="eco-card" href="${href}">
          <span class="eco-logos">${logos.map(([n, f]) => `<img src="/images/${f}" alt="${n}" height="26" loading="lazy" decoding="async">`).join("")}${more ? `<small>${more}</small>` : ""}</span>
          <h2>${t}</h2>
          <p>${p}</p>
        </a>`;
// Three curves between the cards and the middle; the moving dash is CSS.
const wires = (toRight) => {
  const d = [16.7, 50, 83.3].map((y) => (toRight ? `M0 ${y}C55 ${y} 45 50 100 50` : `M0 50C55 50 45 ${y} 100 ${y}`));
  return `<svg class="eco-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${d.map((x) => `<path d="${x}"/>`).join("")}${d.map((x, i) => `<path class="eco-flow" pathLength="100" style="animation-delay:-${i * 0.9}s" d="${x}"/>`).join("")}</svg>`;
};

module.exports = () => `
  <section class="cl-hero">
    <div class="container">
      <p class="breadcrumb"><a href="/">Home</a><span>/</span>Ecosystem</p>
      <h1>One connected ecosystem</h1>
      <p class="lead">We connect the tools you already use to one business system, on Zoho, Odoo or Microsoft Dynamics 365.</p>
    </div>
  </section>
  <section class="eco tight-top">
    <div class="container">
      <div class="eco-map">
        <div class="eco-col">${LEFT.map(card).join("")}</div>
        ${wires(true)}
        <div class="eco-hub">
          <img class="eco-mark" src="/images/logo-mark.png" alt="" width="40" height="44" loading="lazy">
          <h2>Your business system</h2>
          <p>Set up and supported by CSP4TECH</p>
          <ul>${HUB.map(([n, f, t, h]) => `<li><a href="${h}"><span><img src="/images/${f}" alt="${n}" loading="lazy" decoding="async"></span><small>${t}</small></a></li>`).join("")}</ul>
        </div>
        ${wires(false)}
        <div class="eco-col">${RIGHT.map(card).join("")}</div>
      </div>
      <p class="center-link eco-all"><a href="/integrations/">See all connections</a></p>
    </div>
  </section>
  <section><div class="container"><div class="cta-band"><h2>Which tools do you use today?</h2><p>Send us the list and we will tell you what can be connected, and how.</p><a href="/contact-us" class="btn btn-accent" data-open-contact>Book a free consultation</a></div></div></section>`;
