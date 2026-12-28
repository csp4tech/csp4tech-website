// The example phone call on /ai-apps/ai-voice-agents, in English and Gulf
// Arabic. Invented company. The voices are made by AI (Supertonic 3, OpenRAIL-M
// licence) and the page says so. data/callCues.json holds the length of each
// recording and the second at which each sentence starts.
// "a" is the AI agent, "c" is the caller.
const CUES = require("../data/callCues.json");
const icon = (d, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const PHONE = '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>';

const CALL = {
  en: {
    co: "Cedar Cooling", when: "Incoming call, 21:40", play: "Listen to the call", stop: "Stop", agent: "AI agent", caller: "Client",
    say: [["a", "Hello, this is the AI assistant of Cedar Cooling. How can I help you?"], ["c", "Hello. My air conditioner is not working. I need someone to come and check it."], ["a", "I am sorry to hear that. A technician is free tomorrow at 10 in the morning. Does this time suit you?"], ["c", "Yes, 10 is good."], ["a", "Your visit is booked for tomorrow at 10 in the morning. You will receive a confirmation on WhatsApp. Thank you for calling."]],
    after: "What your team finds after the call",
    saved: [["bookings.png", "Zoho Bookings", "Technician visit, tomorrow at 10:00"], ["desk.svg", "Zoho Desk", "New ticket: air conditioner not working"], ["crm.svg", "Zoho CRM", "The full text of the call, on the record of the client"]],
  },
  ar: {
    co: "سيدار للتكييف", when: "مكالمة واردة، 21:40", play: "استمع إلى المكالمة", stop: "إيقاف", agent: "وكيل الذكاء الاصطناعي", caller: "العميل",
    say: [["a", "السلام عليكم، معك مساعد الذكاء الاصطناعي من سيدار للتكييف. كيف أساعدك؟"], ["c", "وعليكم السلام. المكيف عندي خربان، وأبغى أحد يجي يشوفه."], ["a", "ولا يهمك. عندنا فني فاضي بكرة الساعة عشر الصبح. يناسبك؟"], ["c", "إي نعم، يناسبني."], ["a", "تمام، حجزت لك بكرة الساعة عشر الصبح. بتوصلك رسالة تأكيد على الواتساب. شكراً لاتصالك."]],
    after: "ما يجده فريقك بعد المكالمة",
    saved: [["bookings.png", "Zoho Bookings", "زيارة فني، غداً الساعة 10:00"], ["desk.svg", "Zoho Desk", "طلب دعم جديد: المكيف لا يعمل"], ["crm.svg", "Zoho CRM", "نص المكالمة كاملاً، في سجل العميل"]],
  },
};

const pane = (l) => {
  const c = CALL[l], q = CUES[l];
  return `<!--keep--><div class="vc-pane" data-call-pane="${l}" lang="${l}" dir="${l === "ar" ? "rtl" : "ltr"}"${l === "en" ? "" : " hidden"}>
            <div class="vc-phone">
              <span class="vc-ring">${icon(PHONE, 30)}</span>
              <strong>${c.co}</strong>
              <span class="vc-when">${c.when}</span>
              <button type="button" class="vc-play" data-call="/audio/call-${l}.mp3" data-at="${q.at.join(",")}" data-stop="${c.stop}"><svg class="v-play" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg><svg class="v-stop" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg><span>${c.play}</span></button>
              <span class="vc-line" aria-hidden="true"><i></i></span>
              <span class="vc-time" dir="ltr"><span>0:00</span> / 0:${String(q.len).padStart(2, "0")}</span>
            </div>
            <ol class="vc-say">${c.say.map(([w, t]) => `<li class="vc-${w}"><small>${w === "a" ? c.agent : c.caller}</small><p>${t}</p></li>`).join("")}</ol>
            <div class="vc-after"><h3>${c.after}</h3><ul>${c.saved.map(([g, n, t]) => `<li><img src="/images/logos/${g}" alt="" width="30" height="30"><div><strong>${n}</strong><span>${t}</span></div></li>`).join("")}</ul></div>
          </div><!--/keep-->`;
};

module.exports = () => `
    <div class="container">
      <div class="section-head"><h2>Listen to the agent answer a call</h2><p>A client calls after working hours. The agent answers, books the visit and saves everything for your team.</p></div>
      <div class="vc" data-vc>
        <div class="wa-lang" role="group" aria-label="Language of the voices"><button type="button" class="on" aria-pressed="true" data-call-lang="en" lang="en">English</button><button type="button" aria-pressed="false" data-call-lang="ar" lang="ar">العربية</button></div>
        ${pane("en")}${pane("ar")}
        <p class="vc-note">Example with sample data. AI made both voices. On a real call, the caller can ask for a person at any time.</p>
      </div>
    </div>`;
