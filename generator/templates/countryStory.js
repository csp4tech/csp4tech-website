// Country pages: "where do you start" and one order in four screens.
// Content: data/countryStories.js. The tabs are radio buttons and CSS, so they
// work without a script. Every amount is calculated here, so the quote, the
// invoice, the accounts and the payment always agree.
const S = require("../data/countryStories");
const config = require("../data/config");
const wa = (t) => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(t)}`;
const TICK = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;

// The same guide also opens the e-invoicing page of the country.
const PAGES = { "/solutions/zatca-e-invoicing": ["saudi-arabia", ["ZATCA and ERP in Saudi Arabia, with an example", "/markets/saudi-arabia"]], "/solutions/uae-e-invoicing": ["uae", ["Zoho in the UAE, with an example", "/markets/uae"]] };
const start = (slug, more) => {
  const s = S[slug], go = more || s.more;
  return `
  <section class="ost-start" id="start">
    <div class="container">
      <div class="section-head"><h2>${s.title}</h2><p>${s.lead}</p></div>
      <table class="ost-table">
        <thead><tr><th>Your company</th><th>What applies today</th><th>What to do first</th></tr></thead>
        <tbody>${s.start.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td data-l><b>${b}</b></td><td>${c}</td></tr>`).join("")}</tbody>
      </table>
      <p class="ost-note">Checked on 2 January 2027. Confirm your own case with your accountant.</p>
      <div class="ost-cta"><a class="btn btn-primary" href="${wa(s.wa)}" target="_blank" rel="noopener">Ask us on WhatsApp</a><a href="${go[1]}">${go[0]} &rarr;</a></div>
    </div>
  </section>`;
};

const screen = (logo, app, tabs, on, co, body) => `<div class="ost-app" role="group" aria-label="Sample screen of ${app}">
            <div class="ost-bar"><span class="ost-logo"><img src="/images/logos/${logo}" alt="" width="20" height="20" loading="lazy" decoding="async"></span><b>${app}</b><span class="ost-nav">${tabs.map((t, i) => `<i${i === on ? ' class="is-on"' : ""}>${t}</i>`).join("")}</span><em>${co}</em></div>
            <div class="ost-body">${body}</div>
          </div>`;

const story = (slug, name) => {
  const s = S[slug], dec = s.dec === undefined ? 2 : s.dec;
  const round = (v) => Math.round(v * 1000) / 1000;
  const f = (v) => `${s.cur} ${v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}`;
  const net = round(s.lines.reduce((t, l) => t + l[1] * l[2], 0));
  const taxes = s.tax.map(([n, r]) => [n, r, round((net * r) / 100)]);
  const gross = round(net + taxes.reduce((t, x) => t + x[2], 0));
  const held = s.ret ? round((net * s.ret) / 100) : 0, total = round(gross - held);
  const kv = (rows) => `<dl class="ost-kv">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  const lines = `<table class="ost-lines"><thead><tr><th>Item</th><th>Quantity</th><th>Price</th><th>Amount</th></tr></thead><tbody>${s.lines.map(([n, q, p]) => `<tr><td>${n}</td><td>${q}</td><td>${f(p)}</td><td>${f(round(q * p))}</td></tr>`).join("")}</tbody></table>`;
  const sums = (hold) => `<table class="ost-sum"><tbody>${taxes.length || hold ? `<tr><td>${taxes.length ? "Net" : "Work done"}</td><td>${f(net)}</td></tr>` : ""}${taxes.map(([n, r, v]) => `<tr><td>${n} ${r}%</td><td>${f(v)}</td></tr>`).join("")}${hold ? `<tr><td>Retention ${s.ret}%</td><td>-${f(held)}</td></tr>` : ""}<tr class="is-total"><td>${hold ? "To pay now" : "Total"}</td><td>${f(hold ? total : gross)}</td></tr></tbody></table>`;
  const states = (list, on) => `<ol class="ost-states">${list.map((t, i) => `<li${i <= on ? ' class="is-done"' : ""}><span>${i <= on ? TICK : ""}</span>${t}</li>`).join("")}</ol>`;
  const post = [["Customer account", total, 0], ...(held ? [["Retention to collect", held, 0]] : []), [s.project ? "Project income" : "Sales", 0, net], ...taxes.map(([n, , v]) => [`${n} to declare`, 0, v])];
  const owe = [["1 to 30 days", 2.1], ["31 to 60 days", 0.9], ["More than 60 days", 0.4]].map(([t, k]) => [t, Math.round((total * k) / 10) * 10, k]);
  const stock = s.stock.map(([n, have, use, min]) => ({ n, have, use, min, left: have - use, low: have - use < min }));
  const low = stock.find((x) => x.low);

  const steps = [
    {
      tab: "Quote", h: "The customer asks for a price",
      p: s.tax.length ? "The message arrives on WhatsApp. The salesperson prepares the quote in Zoho CRM, with the right prices and tax, and sends it from the same page." : "The message arrives on WhatsApp. The salesperson prepares the quote in Zoho CRM, with the right prices, and sends it from the same page.",
      before: "Prices in an Excel file, and messages on one person's phone.", now: "The message, the quote and the next step are on one page.",
      screen: screen("crm.svg", "Zoho CRM", ["Leads", "Deals", "Quotes", "Customers"], 1, s.co, `
              <div class="ost-head"><div><small>Deal</small><strong>${s.cust}</strong></div><div><small>Value</small><strong>${f(gross)}</strong></div></div>
              ${states(["New enquiry", "Quote sent", "Won"], 2)}
              <div class="ost-two"><div><h4>Quote QT-2081</h4>${lines}${sums(0)}</div>
              <ul class="ost-feed"><li><i class="is-wa"></i><div><b>WhatsApp message received</b><small>Today, 09:12</small></div></li><li><i></i><div><b>Quote sent</b><small>Today, 09:40</small></div></li><li><i class="is-ok"></i><div><b>Quote accepted</b><small>Today, 11:05</small></div></li><li><i class="is-next"></i><div><b>Next step: invoice</b><small>Ready for accounting</small></div></li></ul></div>`),
    },
    {
      tab: "Invoice", h: "The quote becomes an invoice", p: s.invoice,
      before: "The accountant types the quote again as an invoice.", now: "One click creates the invoice, and the accounts are updated.",
      screen: screen("books.svg", "Zoho Books", ["Overview", "Invoices", "Expenses", "Reports"], 1, s.co, `
              <div class="ost-head"><div><small>Invoice INV-3017</small><strong>${s.cust}</strong></div><div><small>${held ? "To pay now" : "Total"}</small><strong>${f(total)}</strong></div></div>
              ${states(s.track, 2)}
              <div class="ost-two"><div><h4>Invoice lines</h4>${lines}${sums(held)}</div>
              <div class="ost-side"><h4>Posted to the accounts</h4><table class="ost-post"><thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead><tbody>${post.map(([a, d, c]) => `<tr><td>${a}</td><td>${d ? f(d) : ""}</td><td>${c ? f(c) : ""}</td></tr>`).join("")}</tbody></table></div></div>`),
    },
    {
      tab: s.project ? "Site stock" : "Stock", h: s.project ? "The materials go to the site" : "The goods leave the warehouse",
      p: s.project ? "The materials are taken from the store and charged to the project, so you know its real cost. One item is now low, and its purchase order is ready to approve." : "The delivery note is ready and the stock is updated. One item is now low, and its purchase order is ready to approve.",
      before: "You learn that an item is finished when somebody asks for it.", now: "You see what is left, and what to order.",
      screen: screen("inventory.svg", "Zoho Inventory", ["Items", "Deliveries", "Purchase orders"], 0, s.co, `
              <div class="ost-head"><div><small>${s.project ? "For the project" : "Delivery for"}</small><strong>${s.cust}</strong></div><div><small>Status</small><strong class="ost-ok">${s.project ? "On site" : "Delivered"}</strong></div></div>
              <table class="ost-lines ost-stock"><thead><tr><th>Item</th><th>Was in stock</th><th>${s.project ? "Used" : "Delivered"}</th><th>Left</th></tr></thead><tbody>${stock.map((x) => `<tr><td>${x.n}<span class="ost-meter"><i class="${x.low ? "is-low" : ""}" style="width:${Math.round((x.left / x.have) * 100)}%"></i></span></td><td>${x.have.toLocaleString("en-US")}</td><td>${x.use}</td><td><b>${x.left.toLocaleString("en-US")}</b></td></tr>`).join("")}</tbody></table>
              <div class="ost-alert"><div><b>${low.n}</b><span>Only ${low.left} left. Your minimum is ${low.min}.</span></div><em>Purchase order ready to approve</em></div>`),
    },
    {
      tab: "Payment", h: "The customer pays",
      p: "The payment arrives by bank transfer. Zoho Books matches it with the invoice, and the customer's balance goes back to zero.",
      before: "Somebody compares the bank statement with a list by hand.", now: "You see who paid, and who still has to pay.",
      screen: screen("books.svg", "Zoho Books", ["Overview", "Invoices", "Payments", "Bank"], 2, s.co, `
              <div class="ost-head"><div><small>Payment received</small><strong>${s.cust}</strong></div><div><small>Bank transfer</small><strong class="ost-ok">${f(total)}</strong></div></div>
              <div class="ost-two ost-even"><div><h4>Customer account</h4>${kv([["Invoice INV-3017", f(total)], ["Payment received", `-${f(total)}`], ["Balance to pay", f(0)], ...(held ? [["Retention, at the end of the project", f(held)]] : [])])}</div>
              <div class="ost-side"><h4>Other customers still to pay</h4><div class="ost-bars">${owe.map(([t, v, k]) => `<div><span>${t}</span><b>${s.cur} ${v.toLocaleString("en-US")}</b><i><u style="width:${Math.round((k / 2.1) * 100)}%"></u></i></div>`).join("")}</div></div></div>`),
    },
  ];
  return `
  <section class="ost-story" id="example">
    <div class="container">
      <div class="section-head"><h2>One order in ${name}, from quote to payment</h2><p>${s.project ? "Follow one project invoice and see the screen that each person uses. The details are typed once." : "Follow one order and see the screen that each person uses. The details are typed once."}</p></div>
      <div class="ost">
        ${steps.map((x, i) => `<input type="radio" name="country-story" id="ost-${i + 1}"${i ? "" : " checked"}>`).join("")}
        <div class="ost-tabs">${steps.map((x, i) => `<label for="ost-${i + 1}"><span>${i + 1}</span>${x.tab}</label>`).join("")}</div>
        <div class="ost-panels">${steps.map((x) => `
          <div class="ost-panel"><div class="ost-text"><h3>${x.h}</h3><p>${x.p}</p><dl><div><dt>Before</dt><dd>${x.before}</dd></div><div class="is-now"><dt>Now</dt><dd>${x.now}</dd></div></dl></div>
          ${x.screen}</div>`).join("")}
        </div>
      </div>
      <p class="ost-note">Sample screens. The companies, items and amounts are invented.</p>
    </div>
  </section>`;
};
module.exports = { has: (slug) => !!S[slug], start, story, forPage: (path) => (PAGES[path] ? start(...PAGES[path]) : "") };
