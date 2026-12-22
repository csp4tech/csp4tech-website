// Newsletter sign-up box for the blog. Posts to /api/lead like the contact
// form (same spam checks), marked "Newsletter" so the CRM lead's description
// starts with "Newsletter sign-up". Company and Description are filled with
// fixed values because the Zoho web form expects them.
module.exports = function newsletter(source) {
  return `
  <section class="nl-sec">
    <div class="container">
      <div class="nl-box">
        <div class="nl-text">
          <span class="kicker">Newsletter</span>
          <h2>Get our Zoho guides in your inbox</h2>
          <p>One short email a month: new guides, Zoho updates that matter in Lebanon, the Gulf and North Africa, and e-invoicing deadlines. No spam, unsubscribe anytime.</p>
        </div>
        <form class="nl-form" data-contact-form novalidate action="/api/lead" method="POST" accept-charset="UTF-8">
          <input type="text" name="aG9uZXlwb3Q" value="" style="display:none;" tabindex="-1" autocomplete="off" aria-hidden="true">
          <div class="visually-hidden" aria-hidden="true"><label for="nlWebsite">Leave this field blank</label><input type="text" id="nlWebsite" name="website" tabindex="-1" autocomplete="off"></div>
          <input type="hidden" name="t" data-form-loaded-at value="">
          <input type="hidden" name="Request Type" value="Newsletter">
          <input type="hidden" name="Company" value="Newsletter subscriber">
          <input type="hidden" name="Description" value="Newsletter sign-up from ${source}">
          <div class="form-grid-2">
            <div class="form-row"><label for="nlFirst-${source}">First name *</label><input id="nlFirst-${source}" name="First Name" type="text" autocomplete="given-name" required></div>
            <div class="form-row"><label for="nlLast-${source}">Last name *</label><input id="nlLast-${source}" name="Last Name" type="text" autocomplete="family-name" required></div>
          </div>
          <div class="form-grid-2">
            <div class="form-row"><label for="nlEmail-${source}">Email *</label><input id="nlEmail-${source}" name="Email" type="email" autocomplete="email" required></div>
            <div class="form-row"><label for="nlPhone-${source}">WhatsApp number *</label><input id="nlPhone-${source}" name="Phone" type="tel" autocomplete="tel" required placeholder="+961 ..."></div>
          </div>
          <button type="submit" class="btn btn-primary">Subscribe</button>
          <p data-form-status class="cm-status"></p>
        </form>
      </div>
    </div>
  </section>`;
};
