// The WhatsApp AI agent: the chat example (also used on the homepage) and the
// extra blocks of /ai-apps/whatsapp-ai-agent. WhatsApp facts checked on
// 28 December 2026 (WhatsApp Business Messaging Policy, Meta pricing pages):
// replies are free text for 24 hours after the customer's last message,
// a way to reach a person is required, and since 1 October 2026 Meta charges
// per message for replies too.
const svg = (d, s = 13) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const vi = svg, VI = { check: '<path d="M20 6 9 17l-5-5"/>' };

// "c" is the customer, "a" the AI agent, "p" a person of the team, "s" what was saved in Zoho.
const WA = [
  ["Order status", [["c", "Hello, where is my order 5521?", "22:14"], ["a", "Hello Rana. Your order left the warehouse today. It will arrive tomorrow between 10:00 and 13:00.", "22:14"], ["c", "Can I change the address?", "22:15"], ["a", "Yes. Please send me the new address, and our delivery team will confirm it in the morning.", "22:15"], ["s", "Chat saved in Zoho CRM, and a task created for the delivery team"]]],
  ["Appointment", [["c", "I want to book a visit on Thursday.", "19:40"], ["a", "We have two free times on Thursday: 11:00 and 16:30. Which one suits you?", "19:40"], ["c", "16:30 please", "19:41"], ["a", "Your visit is booked for Thursday at 16:30. We will send you a reminder one day before.", "19:41"], ["s", "Appointment added to Zoho Bookings"]]],
  ["New customer", [["c", "Do you sell office chairs? I need 20.", "21:05"], ["a", "Yes, we have three models. Can I have your name and your company name?", "21:05"], ["c", "Maya, from Cedar Logistics", "21:06"], ["a", "Thank you, Maya. Our sales team has your request and will contact you in the morning.", "21:06"], ["s", "New lead created in Zoho CRM, assigned to Karim Saad"]]],
  ["A person takes over", [["c", "My order arrived with two broken lamps.", "11:20"], ["a", "I am sorry about that, Ali. I am passing your message to our support team now.", "11:20"], ["s", "Chat passed to Sara, with the order and the full conversation"], ["p", "Hello Ali, this is Sara. We will send you two new lamps tomorrow. Can you send me a photo of the broken ones?", "11:26"]]],
];

// The voice example: one voice message from a client and one from the agent, in
// English and in Gulf Arabic (the owner's request). The four recordings (assets/audio) are made by AI
// (Supertonic 3, OpenRAIL-M licence, which allows business use and asks that
// the listener is told); data/voices.json holds their length and sound bars.
const VOICES = require("../data/voices.json");
const SAY = {
  en: ["Hello. I need a quotation for 10 printers. How much is one printer?", "Hello, and thank you for your message. One printer is $240, so 10 printers are $2,400. Would you like me to send you the quotation here?", "Yes, please.", "Quotation.pdf", "10 printers, $2,400"],
  ar: ["السلام عليكم. أبغى تسعيرة لعشر طابعات. بكم الطابعة؟", "وعليكم السلام، حياك الله. الطابعة بتسعمية ريال، يعني العشر بتسعة آلاف ريال. تبغاني أرسل لك عرض السعر هنا؟", "إيه، الله يسعدك.", "عرض السعر.pdf", "10 طابعات، 9,000 ريال"],
};
const voice = (key, who, lang, text, time, n) => `<p class="wa-${who} wa-v" style="--n:${n}"><button type="button" data-voice="/audio/${key}-${lang}.mp3" aria-pressed="false" aria-label="${who === "c" ? "Play the voice message of the client" : "Play the voice reply of the AI agent"}"><svg class="v-play" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg><svg class="v-stop" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4.2v14H6zM13.8 5H18v14h-4.2z"/></svg></button><span class="wa-bars" aria-hidden="true">${VOICES[`${key}-${lang}`][1].map((h) => `<i style="height:${h}%"></i>`).join("")}</span><small>0:${String(VOICES[`${key}-${lang}`][0]).padStart(2, "0")}</small><span class="wa-say" lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">${text}</span><time>${time}</time></p>`;
const voiceChat = () => `<div class="wa-chat" data-wa-chat="0">
                <div class="wa-lang" role="group" aria-label="Language of the voices"><button type="button" class="on" aria-pressed="true" data-wa-lang="en" lang="en">English</button><button type="button" aria-pressed="false" data-wa-lang="ar" lang="ar">العربية</button></div>
                ${["en", "ar"].map((l) => `<div class="wa-tongue" data-wa-tongue="${l}"${l === "en" ? "" : " hidden"}>${voice("client", "c", l, SAY[l][0], "19:40", 0)}${voice("agent", "a", l, SAY[l][1], "19:40", 1)}<p class="wa-c" style="--n:2"><span lang="${l}" dir="${l === "ar" ? "rtl" : "ltr"}">${SAY[l][2]}</span><time>19:41</time></p><p class="wa-a wa-file" style="--n:3"><i aria-hidden="true">PDF</i><span lang="${l}" dir="${l === "ar" ? "rtl" : "ltr"}"><b>${SAY[l][3]}</b><small>${SAY[l][4]}</small></span><time>19:41</time></p><p class="wa-s" style="--n:4">${vi(VI.check, 12)}<span>Quotation saved in Zoho Books and Zoho CRM</span></p></div>`).join("")}
              </div>`;

const waDemo = (count) => {
  const list = WA.slice(0, count);
  return `<div class="wa-demo">
            <div class="wa-pick" role="group" aria-label="WhatsApp examples">${["Voice message", ...list.map(([n]) => n)].map((n, i) => `<button type="button" class="${i ? "" : "on"}" aria-pressed="${i ? "false" : "true"}" data-wa-pick="${i}">${n}</button>`).join("")}</div>
            <div class="wa-phone">
              <div class="wa-top"><span class="wa-ava">CT</span><div><b>Cedar Trading</b><small>AI assistant, replies automatically</small></div></div>
              ${voiceChat()}
              ${list.map(([, m], i) => `<div class="wa-chat" data-wa-chat="${i + 1}" hidden>${m.map(([k, t, h], n) => `<p class="wa-${k}" style="--n:${n}">${k === "s" ? vi(VI.check, 12) : ""}<span>${t}</span>${h ? `<time>${h}</time>` : ""}</p>`).join("")}</div>`).join("")}
            </div>
            <small class="wa-note">Example with sample data. AI made both voices.</small>
          </div>`;
};

const blocks = () => [
  `
    <div class="container">
      <div class="wag" data-wa>
        <div class="wa-text">
          <span class="wa-logo"><img src="/images/integration-logos/whatsapp.svg" alt="" width="34" height="34"></span>
          <h2>See how it replies</h2>
          <p>Choose an example. The same thing happens in every chat:</p>
          <ul>${["It reads the message, or listens to the voice message, and understands the question.", "It looks for the answer in your own data.", "It replies in the language of the customer.", "It saves the chat and creates the lead, the task or the appointment in Zoho."].map((t) => `<li>${svg(VI.check)}${t}</li>`).join("")}</ul>
        </div>
        ${waDemo(4)}
      </div>
    </div>`,
  `
    <div class="container">
      <div class="section-head"><h2>What the agent does, and what your team does</h2><p>You choose the limits before the agent starts, and you can change them later.</p></div>
      <div class="wa-split">
        <div class="card"><h3>The agent replies alone</h3><ul>${["Working hours, address and branches", "Products, and prices from your price list", "The status of an order", "Free times and bookings", "The first questions to a new customer"].map((t) => `<li>${svg(VI.check)}${t}</li>`).join("")}</ul></div>
        <div class="card"><h3>The agent passes the chat to your team</h3><ul>${["Complaints and angry customers", "Special prices and discounts", "Refunds and payment problems", "Any question it cannot answer from your data", "Every time the customer asks for a person"].map((t) => `<li>${svg('<circle cx="9" cy="8" r="4"/><path d="M2.5 21a6.5 6.5 0 0 1 13 0M17 11h5M19.500 8.500 22 11l-2.500 2.500"/>'.replace(/500/g, "5"), 15)}${t}</li>`).join("")}</ul></div>
      </div>
    </div>`,
];

const rules = () => `
    <div class="container">
      <div class="section-head"><h2>WhatsApp's rules, in simple words</h2><p>Every company that uses WhatsApp for business follows these rules. We set up the agent to respect them.</p></div>
      <div class="grid grid-3 grid-3-fixed">
        ${[
          ["24 hours to reply freely", "When a customer writes, the agent can answer freely for 24 hours. Each new message from the customer starts the 24 hours again."],
          ["Templates for the first message", "If your company writes first, for example with a reminder or an offer, the message must use a template that Meta approved."],
          ["The customer must agree", "You can write only to people who agreed to receive your messages, and they can stop them at any time."],
          ["A person must be available", "Automatic replies are allowed, but the customer must have a clear way to reach a person."],
          ["Meta charges per message", "The price depends on the country and the type of message. Since October 2026, replies are charged too. We explain the cost before you start."],
          ["The number moves to the Business Platform", "A number on the normal WhatsApp Business app usually has to move. The old chats on the phone may not move with it, so we check this first."],
        ].map(([t, d]) => `<div class="card"><h3>${t}</h3><p>${d}</p></div>`).join("")}
      </div>
    </div>`;

module.exports = { waDemo, blocks, rules };
