const config = require("../data/config");

module.exports = function contact() {
  return `
  <section class="hero" style="padding-bottom:40px;">
    <div class="container hero-inner has-media">
      <div class="hero-text">
        <span class="eyebrow">Contact CSP4TECH</span>
        <h1>Let's talk about your Zoho setup</h1>
        <p class="lead">Free initial consultation. Typical reply time: one business day.</p>
      </div>
      <div class="hero-media">
        <img src="/images/illustrations/contact.svg" alt="Illustration of a person sending a message" width="960" height="462" loading="eager">
      </div>
    </div>
  </section>

  <section style="padding-top:0;">
    <div class="container two-col" style="align-items:flex-start;">
      <div class="form-card">
        <h2 style="font-size:1.3rem;">Send us a message</h2>
        <p style="font-size:.9rem;">Tell us briefly about your idea, timeline, or goals — a real person reads every message.</p>
        <!-- Posts to our own endpoint, which checks the submission and then
             forwards it to Zoho with the form tokens held server-side. Those
             tokens used to sit here in the page source, which is how spam
             bots scraped them and posted to Zoho directly, bypassing every
             check on this page. There is nothing left here to scrape. -->
        <form data-contact-form novalidate action="/api/lead" method="POST" accept-charset="UTF-8">
          <!-- Two honeypots, both checked on the server now, not in the browser. -->
          <input type="text" name="aG9uZXlwb3Q" value="" style="display:none;" tabindex="-1" autocomplete="off" aria-hidden="true">
          <div class="visually-hidden" aria-hidden="true">
            <label for="website">Leave this field blank</label>
            <input type="text" id="website" name="website" tabindex="-1" autocomplete="off">
          </div>
          <!-- Page-load time, so the server can reject a submission that
               arrived faster than a person could type. -->
          <input type="hidden" name="t" data-form-loaded-at value="">
          <!-- Field NAMES match the Zoho CRM Leads web form exactly; Zoho keys
               on the field label, so "First Name" with the space is correct and
               must not be tidied up. The ids stay readable for the CSS and JS. -->
          <div class="form-grid-2">
            <div class="form-row"><label for="firstName">First name *</label><input id="firstName" name="First Name" type="text" autocomplete="given-name" required></div>
            <div class="form-row"><label for="lastName">Last name *</label><input id="lastName" name="Last Name" type="text" autocomplete="family-name" required></div>
          </div>
          <div class="form-grid-2">
            <div class="form-row"><label for="workEmail">Work email *</label><input id="workEmail" name="Email" type="email" autocomplete="email" required></div>
            <div class="form-row"><label for="mobile">Phone (with country code) *</label><input id="mobile" name="Phone" type="tel" autocomplete="tel" required></div>
          </div>
          <div class="form-row">
            <label for="company">Company name *</label>
            <input id="company" name="Company" type="text" autocomplete="organization" required>
          </div>
          <!-- One question, not two. There is no CRM field for "what are you
               interested in", so asking it separately meant folding the answer
               into Description anyway. The placeholder carries the prompts the
               old dropdown used to offer, and whatever the visitor writes goes
               straight into the Lead's Description. -->
          <div class="form-row">
            <label for="message">What are you interested in, and what are you trying to solve? *</label>
            <textarea id="message" name="Description" rows="5" required
              placeholder="Which Zoho apps you have in mind - CRM, Books, People, Zoho One, a custom Creator app, or not sure yet - and the problem you want solved."></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Send message</button>
          <p data-form-status style="font-size:.85rem;margin-top:10px;min-height:1.2em;"></p>
        </form>
      </div>

      <div>
        <div class="contact-info-list">
          <div class="item"><div class="ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg></div><div><h3>Email</h3><p><a href="mailto:${config.email}">${config.email}</a></p></div></div>
          <div class="item"><div class="ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div><div><h3>Phone / WhatsApp</h3><p><a href="tel:+${config.phone.href}">${config.phone.display}</a></p></div></div>
          <div class="item"><div class="ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div><div><h3>Hours</h3><p>${config.hours}</p></div></div>
          <div class="item"><div class="ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></div><div><h3>Languages</h3><p>${config.languages}</p></div></div>
        </div>

        <div style="margin-top:28px;">
          <div class="office-card">
            <h3>Beirut, Lebanon — Head Office</h3>
            <p style="font-size:.9rem;">${config.address.lebanon}</p>
            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${config.siteName}, ${config.address.lebanon}`)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm" style="margin-top:12px;">Get Directions</a>
          </div>
          <div class="office-card" style="margin-top:16px;">
            <h3>Riyadh, Saudi Arabia</h3>
            <p style="font-size:.9rem;">${config.riyadh.line}</p>
            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${config.siteName}, ${config.riyadh.line}`)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm" style="margin-top:12px;">Get Directions</a>
          </div>
          <div class="office-card" style="margin-top:16px;">
            <h3>Noida, India</h3>
            <p style="font-size:.9rem;">${config.noida.line}</p>
            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${config.siteName}, ${config.noida.line}`)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm" style="margin-top:12px;">Get Directions</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
};
