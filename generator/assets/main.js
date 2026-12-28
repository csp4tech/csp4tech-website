// Arabic pages load js/ar.js first, which replaces this with a translator.
window.CSPL = window.CSPL || function (s) { return s; };
// Zero-dependency site JS: mobile nav toggle + basic contact form UX feedback.
document.addEventListener("DOMContentLoaded", function () {
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
  }

  // ---------- Hero lead capture (step 1 of 2) ----------
  // The hero form carries the first name and email over to the contact page
  // in sessionStorage, not in the URL. A query string would put a real name
  // and email into the address bar, the browser history, the referrer sent
  // to any third party and the server logs, for no benefit.
  var LEAD_KEY = "csp4tech:lead";
  var heroLead = document.querySelector("[data-hero-lead]");
  if (heroLead) {
    heroLead.addEventListener("submit", function (e) {
      var status = heroLead.querySelector("[data-hero-lead-status]");
      var fnField = heroLead.querySelector("#heroFirstName");
      var emField = heroLead.querySelector("#heroEmail");
      var firstName = fnField ? fnField.value.trim() : "";
      var email = emField ? emField.value.trim() : "";
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      if (fnField) fnField.setAttribute("aria-invalid", firstName ? "false" : "true");
      if (emField) emField.setAttribute("aria-invalid", emailOk ? "false" : "true");

      if (!firstName || !emailOk) {
        e.preventDefault();
        if (status) {
          status.textContent = !firstName
            ? "Please add your first name so we know who we are replying to."
            : "That email address does not look right \u2014 please check it.";
        }
        var focusTarget = !firstName ? fnField : emField;
        if (focusTarget) focusTarget.focus();
        return;
      }

      if (status) status.textContent = "";
      try {
        window.sessionStorage.setItem(
          LEAD_KEY,
          JSON.stringify({ firstName: firstName, email: email })
        );
      } catch (err) {
        // Private browsing or blocked storage. The form still submits; the
        // contact page simply starts empty rather than prefilled.
      }
      // Navigate explicitly rather than letting the GET form submit. A GET
      // submission with no named fields still appends a bare "?" to the URL,
      // which is an ugly second address for the same page. Without
      // JavaScript the form submits normally and that stray "?" is harmless.
      e.preventDefault();
      window.location.assign(heroLead.getAttribute("action") || "/contact-us");
    });
  }

  // Two of these can exist: the one on the contact page, and the one inside
  // the dialog that every other page carries. Identical behaviour, so the
  // same setup runs over whichever are present.
  document.querySelectorAll("[data-contact-form]").forEach(function (form) {
    // Arriving from the hero's step 1: prefill, then clear the handover so a
    // later visit to this page does not resurrect somebody else's details on
    // a shared machine. Only the contact page's own form consumes it - the
    // dialog's fields have different ids, so it must not swallow the handover
    // on its way past.
    try {
      var handover = form.querySelector("#firstName") ? window.sessionStorage.getItem(LEAD_KEY) : null;
      if (handover) {
        window.sessionStorage.removeItem(LEAD_KEY);
        var lead = JSON.parse(handover);
        var preFirst = form.querySelector("#firstName");
        var preEmail = form.querySelector("#workEmail");
        if (preFirst && lead.firstName) preFirst.value = lead.firstName;
        if (preEmail && lead.email) preEmail.value = lead.email;
        var nextField = form.querySelector("#lastName");
        if (nextField) nextField.focus({ preventScroll: true });
      }
    } catch (err) {
      // Unreadable or malformed storage: fall through to an empty form.
    }

    // Basic spam protection: a honeypot field real visitors never see or
    // fill (bots that auto-fill every field will), plus a minimum time
    // between page load and submit (bots tend to submit almost instantly).
    // Neither is foolproof, but both stop the bulk of automated spam with
    // no friction for real visitors and no CAPTCHA to load.
    var loadedAtField = form.querySelector("[data-form-loaded-at]");
    if (loadedAtField) loadedAtField.value = String(Date.now());
    var MIN_SUBMIT_MS = 2500;

    form.addEventListener("submit", function (e) {
      var status = form.querySelector("[data-form-status]");
      var honeypot = form.querySelector("#website");
      var loadedAt = loadedAtField ? parseInt(loadedAtField.value, 10) : 0;
      var submittedTooFast = loadedAt && Date.now() - loadedAt < MIN_SUBMIT_MS;

      if ((honeypot && honeypot.value.trim()) || submittedTooFast) {
        // Likely a bot. Show the same success message as a real submission
        // (so scripts don't learn to detect and route around this check)
        // but don't actually send anything.
        e.preventDefault();
        if (status) {
          status.textContent = CSPL("Thanks — we've received your message and will reply within one business day.");
          status.style.color = "#059669";
        }
        form.reset();
        if (loadedAtField) loadedAtField.value = String(Date.now());
        return;
      }

      var required = form.querySelectorAll("[required]");
      var valid = true;
      required.forEach(function (field) {
        if (!field.value.trim()) valid = false;
      });
      if (!valid) {
        e.preventDefault();
        if (status) {
          status.textContent = CSPL("Please fill in all required fields.");
          status.style.color = "#B91C1C";
        }
        return;
      }

      // Everything checks out. Hand it to /api/lead, which validates it again
      // server-side and forwards it to Zoho. Submitting by fetch rather than
      // navigating lets a rejection be shown in place - which matters for the
      // dialog, where a page change would throw away what was typed.
      if (status) {
        status.textContent = CSPL("Sending\u2026");
        status.style.color = "";
      }
      var submitBtn = form.querySelector("button[type=submit]");
      var restore = submitBtn ? submitBtn.textContent : "";

      // No fetch (very old browser): let the form post normally. The endpoint
      // answers those with a redirect, so it still works.
      if (!window.fetch || !window.FormData || !window.URLSearchParams) return;

      e.preventDefault();
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = CSPL("Sending\u2026"); }

      function fail(message) {
        if (status) {
          status.textContent = message;
          status.style.color = "#B91C1C";
        }
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = restore; }
      }

      // URL-encoded, NOT a bare FormData object. Passing FormData makes the
      // browser send multipart/form-data, which the serverless platform does
      // not parse into req.body - the function then sees no fields at all and
      // answers "fill in all required fields" on a form that was filled in.
      var encoded = new window.URLSearchParams();
      new window.FormData(form).forEach(function (value, key) {
        encoded.append(key, value);
      });

      window.fetch(form.getAttribute("action"), {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
        },
        body: encoded.toString()
      }).then(function (r) {
        return r.json().catch(function () { return { ok: r.ok }; });
      }).then(function (out) {
        if (out && out.ok) {
          // Enquiry sent: the pop-up never opens by itself again this visit.
          try { window.sessionStorage.setItem("csp4tech:contactAutoCount", "99"); } catch (err) {}
          // Which form and page it came from, never what was typed.
          if (window.posthog) window.posthog.capture(form.classList.contains("nl-form") ? "newsletter_signup" : "contact_form_submitted", {
            form: form.closest("[role=dialog]") ? "popup" : "page"
          }, { transport: "sendBeacon" });
          window.location.assign(CSPL("/thank-you"));
        } else {
          fail((out && out.error) || CSPL("We could not send that just now. Please email info@csp4tech.com."));
        }
      }).catch(function () {
        fail(CSPL("That did not send \u2014 check your connection and try again, or message us on WhatsApp."));
      });
    });
  });

  // ---------- Industries tabs ("Our Service Sector") ----------
  var industryBlock = document.querySelector("[data-industry-block]");
  if (industryBlock) {
    var industryTabs = industryBlock.querySelectorAll("[data-industry-tab]");
    industryTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activateIndustryTab(tab);
      });
      tab.addEventListener("keydown", function (e) {
        var list = Array.prototype.slice.call(industryTabs);
        var idx = list.indexOf(tab);
        var next = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") next = list[(idx + 1) % list.length];
        else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = list[(idx - 1 + list.length) % list.length];
        if (next) {
          e.preventDefault();
          next.focus();
          activateIndustryTab(next);
        }
      });
    });

    function activateIndustryTab(tab) {
      var slug = tab.getAttribute("data-industry-tab");
      industryTabs.forEach(function (t) {
        var isActive = t === tab;
        t.classList.toggle("is-active", isActive);
        t.setAttribute("aria-selected", isActive ? "true" : "false");
        t.setAttribute("tabindex", isActive ? "0" : "-1");
      });
      industryBlock.querySelectorAll(".industry-panel").forEach(function (panel) {
        panel.toggleAttribute("hidden", panel.id !== "industry-panel-" + slug);
      });
    }
  }

  // ---------- Scroll-reveal ----------
  // Fade/slide common content blocks in as they enter the viewport. Applied
  // entirely from JS (not baked into the server-rendered HTML) so anyone
  // without JS, and any crawler that doesn't run it, still gets the full
  // page content visible immediately — this is purely additive polish.
  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealTargets = document.querySelectorAll(
      ".section-head, .card, .blog-card, .stat-grid > div, .faq details, .trusted-marquee, .related-products, .office-card, .form-card, .contact-info-list .item, .industry-block"
    );
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach(function (el, i) {
      el.classList.add("reveal");
      // Small stagger within a row of siblings (cards in the same grid)
      // reads as intentional rather than everything popping in at once.
      el.style.transitionDelay = (i % 3) * 60 + "ms";
      revealObserver.observe(el);
    });
  }

  // ---------- Counting-up stats ----------
  if (!reduceMotion && "IntersectionObserver" in window) {
    var statEls = document.querySelectorAll(".stat-num");
    var statObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          statObserver.unobserve(entry.target);
          var el = entry.target;
          var match = el.textContent.match(/^(\D*)(\d+)(.*)$/);
          if (!match) return; // no digits found (shouldn't happen) — leave as-is
          var prefix = match[1], target = parseInt(match[2], 10), suffix = match[3];
          var duration = 1200;
          var start = null;
          function step(ts) {
            if (start === null) start = ts;
            var progress = Math.min((ts - start) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            var current = Math.floor(eased * target);
            el.textContent = prefix + current + suffix;
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = prefix + target + suffix; // exact final text
            }
          }
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.4 }
    );
    statEls.forEach(function (el) { statObserver.observe(el); });
  }

  // ---------- Header scroll shadow + back-to-top button ----------
  // A single passive, rAF-throttled scroll listener drives both — cheap
  // (just a scrollY read plus two classList toggles) and never runs more
  // than once per animation frame, so it can't cause scroll jank.
  var header = document.querySelector(".site-header");
  var backToTop = document.querySelector(".back-to-top");
  if (header || backToTop) {
    var scrollTicking = false;
    var updateOnScroll = function () {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 40);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 600);
      scrollTicking = false;
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!scrollTicking) {
          scrollTicking = true;
          requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );
    updateOnScroll();
  }
  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  // ---------- Contact dialog ----------
  // Opens on click anywhere, and ON DESKTOP ONLY by itself: first after 60
  // seconds or on exit intent, then again at most every 2 minutes after it
  // was closed, up to 3 times a visit. Never opens by itself on a phone: Google's guidance is about
  // dialogs that obscure the content someone came to read, and on a small
  // screen any dialog does. A click is the visitor asking for it, which that
  // guidance explicitly allows.
  (function contactDialog() {
    var overlay = document.querySelector("[data-contact-modal]");
    if (!overlay) return;                       // contact and thank-you pages
    var panel = overlay.querySelector(".cm-panel");
    var AUTO_KEY = "csp4tech:contactAutoCount";
    var CLOSED_KEY = "csp4tech:contactClosedAt";
    // Owner's choice (Dec 2026, usability review): at most twice per visit.
    // First opening 20 s after arrival (or on exit intent), a second one no
    // sooner than 3 minutes after it is closed. Stops for the visit once the
    // form is sent (the submit handler sets the counter to 99). Desktop only:
    // a pop-up that covers the page on phones is penalised by Google for
    // mobile search ("intrusive interstitials").
    var MAX_AUTO = 2;
    var COOLDOWN = 3 * 60 * 1000;   // quiet time after a close
    var FIRST_DELAY = 20 * 1000;
    var autoTimer = null;
    var lastFocus = null;

    // "Desktop" = wide enough that the dialog does not swallow the page, and
    // a real pointer, so a touch laptop is treated as touch.
    function isDesktop() {
      return window.matchMedia &&
        window.matchMedia("(min-width: 861px) and (hover: hover)").matches;
    }
    function isOpen() { return !overlay.hasAttribute("hidden"); }

    function focusable() {
      return Array.prototype.filter.call(
        panel.querySelectorAll('a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'),
        function (el) { return !el.disabled && el.offsetParent !== null; }
      );
    }

    // The header "Request a Demo" button opens the same CRM-connected form
    // with "Book a demo" preselected and demo/quote wording.
    var cmTitle = panel.querySelector("#cmTitle");
    var cmLead = panel.querySelector("#cmLead");
    var DEFAULT_TITLE = cmTitle ? cmTitle.textContent : "";
    var DEFAULT_LEAD = cmLead ? cmLead.textContent : "";
    function setMode(mode) {
      var demo = mode === "demo";
      if (cmTitle) cmTitle.textContent = demo ? CSPL("Request a demo or quote") : DEFAULT_TITLE;
      if (cmLead) cmLead.textContent = demo
        ? CSPL("Fill in your details and we will arrange a live demo on your use case, or send you a tailored quote, within one business day.")
        : DEFAULT_LEAD;
      var pick = panel.querySelector('input[name="Request Type"][value="' + (demo ? "Demo" : "Consultation") + '"]');
      if (pick) pick.checked = true;
    }

    function open(mode) {
      if (isOpen()) return;
      setMode(mode);
      lastFocus = document.activeElement;
      overlay.removeAttribute("hidden");
      // Stop the page behind from scrolling under the dialog.
      document.body.style.overflow = "hidden";
      var first = panel.querySelector("#cmFirstName");
      if (first) first.focus({ preventScroll: true });
    }

    function close() {
      if (!isOpen()) return;
      overlay.setAttribute("hidden", "");
      document.body.style.overflow = "";
      try { window.sessionStorage.setItem(CLOSED_KEY, String(Date.now())); } catch (err) {}
      scheduleAuto(COOLDOWN);
      // Put the keyboard back where it was, or the visitor is dropped at the
      // top of the document with no idea where they are.
      if (lastFocus && typeof lastFocus.focus === "function") {
        lastFocus.focus({ preventScroll: true });
      }
      lastFocus = null;
    }

    function autoOpen() {
      if (isOpen() || !isDesktop()) return;
      try {
        var count = parseInt(window.sessionStorage.getItem(AUTO_KEY) || "0", 10);
        if (count >= MAX_AUTO) return;
        var closedAt = parseInt(window.sessionStorage.getItem(CLOSED_KEY) || "0", 10);
        if (closedAt && Date.now() - closedAt < COOLDOWN) return;
        window.sessionStorage.setItem(AUTO_KEY, String(count + 1));
      } catch (err) {
        return;   // storage blocked: do not risk showing it on every page
      }
      open();
    }

    // (Re)arm the timer. Survives page changes: a visitor who closed it on one
    // page waits out the rest of the cooldown on the next, not a fresh one.
    function scheduleAuto(delay) {
      if (!isDesktop()) return;
      if (autoTimer) window.clearTimeout(autoTimer);
      autoTimer = window.setTimeout(autoOpen, delay);
    }

    // Any element marked up as a trigger. These stay real links to
    // /contact-us, so with no JavaScript they still go somewhere useful.
    document.addEventListener("click", function (e) {
      var trigger = e.target.closest ? e.target.closest("[data-open-contact]") : null;
      if (trigger) {
        e.preventDefault();
        open(trigger.getAttribute("data-contact-mode") || "");
        return;
      }
      if (e.target.closest && e.target.closest("[data-close-contact]")) {
        e.preventDefault();
        close();
      }
    });

    // Click the backdrop, not the panel.
    overlay.addEventListener("mousedown", function (e) {
      if (e.target === overlay) close();
    });

    document.addEventListener("keydown", function (e) {
      if (!isOpen()) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key !== "Tab") return;
      // Keep Tab inside the dialog while it is open.
      var items = focusable();
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    if (isDesktop()) {
      var lastClosed = 0;
      try { lastClosed = parseInt(window.sessionStorage.getItem(CLOSED_KEY) || "0", 10); } catch (err) {}
      var wait = lastClosed ? Math.max(COOLDOWN - (Date.now() - lastClosed), 1000) : FIRST_DELAY;
      scheduleAuto(wait);
      // Exit intent: pointer leaves through the top of the window.
      document.addEventListener("mouseout", function (e) {
        if (e.relatedTarget === null && e.clientY <= 0) autoOpen();
      });
    }
  })();

  // Solutions menu: pointing at Zoho, Odoo or Microsoft shows its apps. On a
  // touch screen the first tap shows them and the second opens the page.
  (function () {
    var box = document.querySelector("[data-systems]");
    if (!box) return;
    var tabs = Array.prototype.slice.call(box.querySelectorAll("[data-system]")), t;
    function show(tab) {
      tabs.forEach(function (x) { x.classList.toggle("is-on", x === tab); });
      box.querySelectorAll("[data-pane]").forEach(function (p) { p.hidden = p.getAttribute("data-pane") !== tab.getAttribute("data-system"); });
    }
    tabs.forEach(function (tab) {
      tab.addEventListener("pointerenter", function (e) { if (e.pointerType !== "mouse") return; clearTimeout(t); t = setTimeout(function () { show(tab); }, 110); });
      tab.addEventListener("pointerleave", function () { clearTimeout(t); });
      tab.addEventListener("focus", function () { if (tab.matches(":focus-visible")) show(tab); });
      tab.addEventListener("click", function (e) { if (!tab.classList.contains("is-on")) { e.preventDefault(); show(tab); } });
    });
  })();

  // ---------- Desktop menus: click to open, forgiving hover ----------
  // Before: menus opened only on hover and closed the instant the pointer
  // crossed the gap; clicking the name left the page. Now:
  //  - clicking a menu name opens (or closes) its panel instead of leaving;
  //    every panel has its own "Browse all / See all" link for the index page
  //  - hovering still opens it, and it stays open 350 ms after the pointer
  //    leaves, so a slightly wobbly path to the panel doesn't close it
  //  - a menu opened by click stays open until you click outside, press
  //    Esc, or open another one
  (function () {
    var items = Array.prototype.slice.call(document.querySelectorAll(".primary-nav .nav-item.has-mega"));
    if (!items.length) return;
    var pinned = null;
    function canHover() { return window.matchMedia && window.matchMedia("(hover: hover)").matches; }
    function setOpen(item, open) {
      item.classList.toggle("is-open", open);
      var link = item.querySelector(".nav-link");
      if (link) link.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open && pinned === item) pinned = null;
    }
    function closeAll(except) {
      items.forEach(function (it) {
        if (it === except) return;
        clearTimeout(it._t);
        setOpen(it, false);
        // A clicked menu name keeps focus; drop it so that menu can't
        // linger open next to the new one.
        if (it.contains(document.activeElement) && document.activeElement.blur) document.activeElement.blur();
      });
    }
    items.forEach(function (item) {
      var link = item.querySelector(".nav-link");
      if (link) link.setAttribute("aria-expanded", "false");
      item.addEventListener("mouseenter", function () {
        if (!canHover()) return;
        clearTimeout(item._t);
        // Moving onto another menu name switches menus straight away.
        var other = items.some(function (it) { return it !== item && it.classList.contains("is-open"); });
        item._t = setTimeout(function () {
          closeAll(item);
          pinned = null;
          setOpen(item, true);
        }, other ? 0 : 90);
      });
      item.addEventListener("mouseleave", function () {
        if (!canHover()) return;
        clearTimeout(item._t);
        if (pinned === item) return;            // opened by click: stay
        item._t = setTimeout(function () { setOpen(item, false); }, 350);
      });
      if (link) link.addEventListener("click", function (e) {
        e.preventDefault();
        clearTimeout(item._t);
        var willOpen = pinned !== item;
        closeAll(item);
        setOpen(item, willOpen);
        pinned = willOpen ? item : null;
      });
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".primary-nav .nav-item.has-mega")) closeAll(null);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var open = items.filter(function (it) { return it.classList.contains("is-open"); })[0];
        closeAll(null);
        if (open && open.contains(document.activeElement)) {
          var l = open.querySelector(".nav-link"); if (l) l.focus();
        }
      }
    });
    // A link inside a panel was followed: close straight away so the menu
    // isn't left hanging during the page change.
    items.forEach(function (item) {
      var panel = item.querySelector(".mega-menu");
      if (panel) panel.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest("a")) closeAll(null);
      });
    });
  })();

  // ---------- CRM demo video ----------
  // A looping Zoho CRM demo in its own section below the hero. Its poster is
  // painted straight away; the ~300KB video itself is only fetched AFTER the
  // load event, so it never competes with the hero image or the stylesheet
  // for bandwidth during first paint. Anyone who prefers reduced motion keeps
  // the poster and the file is never downloaded at all.
  (function demoVideo() {
    var v = document.querySelector(".hv-video");
    if (!v || !v.dataset.src) return;
    if (reduceMotion) return;                  // poster stays, nothing fetched
    // Small phones get the poster only: at roughly 340px wide the CRM detail
    // is unreadable, so the file would be ~380KB of mobile data buying
    // nothing. The threshold used to be 860px, matching the old hero layout;
    // now the video runs full-width in its own section it is legible well
    // below that, so it only drops out under 700px. Checked once at load, not
    // on resize: someone who narrows a desktop window keeps the video they
    // already have, which is the cheap outcome.
    if (window.matchMedia && window.matchMedia("(max-width: 700px)").matches) return;
    // Respect an explicit data-saver request where the browser exposes one.
    var conn = navigator.connection;
    if (conn && conn.saveData) return;

    function start() {
      // Two encodes, chosen at runtime rather than with <source> elements so
      // nothing is fetched until we decide to start. Most browsers take the
      // H.264 MP4; Chromium builds without proprietary codecs (common on
      // Linux) fall back to VP9, which they do support.
      var canH264 = v.canPlayType('video/mp4; codecs="avc1.42E01E"');
      v.src = (!canH264 && v.dataset.srcWebm) ? v.dataset.srcWebm : v.dataset.src;
      // play() rejects on some browsers/power-saving modes. That is fine:
      // the poster is already showing, so there is nothing to clean up.
      var p = v.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    }

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
  })();
});

// Contact-click tracking for Google Analytics / Google Ads and PostHog.
// Most enquiries in Lebanon arrive by WhatsApp or a phone call, not the
// form, so a tap on any WhatsApp or phone link is sent to GA4 as its own
// event ("whatsapp_click" / "phone_click"). Those events are marked as key
// events in GA4 and imported into Google Ads as leads. Uses one listener on
// the document, so links added later (pop-ups, footer) are covered too.
// Lives here, not inline, because the site's security policy only allows the
// inline Google tag by its exact hash.
(function () {
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var name = null;
    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) name = "whatsapp_click";
    else if (/^tel:/i.test(href)) name = "phone_click";
    // Free Zoho trials started through CSP4TECH's partner sign-up links,
    // and opens of the "Request a Demo" form (the submit itself is the
    // existing generate_lead event on /thank-you).
    else if (/store\.zoho\.com\/ResellerCustomerSignUp/i.test(href)) name = "trial_signup_click";
    else if (a.getAttribute("data-contact-mode") === "demo") name = "demo_request_open";
    // Email clicks go to PostHog only; Google Analytics keeps its own list.
    var isEmail = /^mailto:/i.test(href);
    if (!name && !isEmail) return;
    var text = (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
    if (name && typeof window.gtag === "function") window.gtag("event", name, {
      link_url: href,
      link_text: text,
      page_path: location.pathname,
      transport_type: "beacon"
    });
    // window.posthog exists only on the live site (see assets/posthog.js).
    if (window.posthog) window.posthog.capture(name || "email_click", {
      link_url: href,
      link_text: text
    }, { transport: "sendBeacon" });
  }, true);
})();

// Footer open/closed pill, worked out on the Beirut clock so it is right for
// visitors in any time zone. Hours: Mon–Sat 9:00–18:00 (config.hours). The
// pill already shows the plain hours line, so if this fails nothing breaks.
(function () {
  var el = document.querySelector("[data-open-status]");
  if (!el || !window.Intl) return;
  try {
    var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Beirut", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    var get = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : ""; };
    var day = get("weekday"), mins = parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10);
    var workday = day !== "Sun";
    if (workday && mins >= 540 && mins < 1080) {
      el.textContent = CSPL("Open now in Beirut · we reply today");
      el.classList.add("is-open");
    } else {
      var next = (!workday || (day === "Sat" && mins >= 1080)) ? "Monday" : (mins < 540 ? "today" : "tomorrow");
      el.textContent = CSPL("Closed now · opens " + next + " at 9:00 AM (Beirut) · WhatsApp anytime");
    }
  } catch (e) {}
})();

// ---------- About page: animated journey timeline ----------
// Each milestone slides in as it reaches the viewport, and the line between
// them "draws" as the visitor scrolls. Added from JS only, so without JS (or
// with reduced motion) the timeline is simply shown in full.
(function () {
  var tl = document.querySelector(".about-timeline");
  if (!tl) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  var bar = tl.querySelector(".about-tl-progress");
  tl.classList.add("tl-anim");
  var items = tl.querySelectorAll("li");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.35, rootMargin: "0px 0px -60px 0px" });
  items.forEach(function (li) { io.observe(li); });
  var ticking = false;
  function draw() {
    ticking = false;
    if (!bar) return;
    var r = tl.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    var p = (vh * 0.7 - r.top) / r.height;
    p = Math.max(0, Math.min(1, p));
    bar.style.transform = "scaleY(" + p.toFixed(3) + ")";
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });
  window.addEventListener("resize", draw);
  draw();
})();

// ---------- Zoho CRM page sub-menu ----------
(function () {
  var nav = document.querySelector(".czs");
  if (!nav) return;
  var items = [].slice.call(nav.querySelectorAll(".czs-item"));
  var hoverable = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var timer;
  function closeAll(except) {
    items.forEach(function (it) {
      if (it !== except) { it.classList.remove("is-open"); it.querySelector(".czs-link").setAttribute("aria-expanded", "false"); }
    });
  }
  function open(it) { closeAll(it); nav.style.setProperty("--czs-bottom", Math.round(nav.getBoundingClientRect().bottom + 6) + "px"); it.classList.add("is-open"); it.querySelector(".czs-link").setAttribute("aria-expanded", "true"); }
  items.forEach(function (it) {
    var btn = it.querySelector(".czs-link");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (it.classList.contains("is-open")) closeAll(); else open(it);
    });
    if (hoverable) {
      it.addEventListener("mouseenter", function () { clearTimeout(timer); open(it); });
      it.addEventListener("mouseleave", function () { timer = setTimeout(function () { closeAll(); }, 250); });
    }
    it.querySelectorAll(".czs-panel a").forEach(function (a) { a.addEventListener("click", function () { closeAll(); }); });
  });
  document.addEventListener("click", function (e) { if (!nav.contains(e.target)) closeAll(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
})();

// ---------- Vibe page industry tabs ----------
(function () {
  var tabs = [].slice.call(document.querySelectorAll(".vb-tab"));
  if (!tabs.length) return;
  var panels = [].slice.call(document.querySelectorAll(".vb-panel"));
  function show(i, focus) {
    tabs.forEach(function (t, j) { var on = j === i; t.classList.toggle("is-active", on); t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1; });
    panels.forEach(function (p, j) { p.classList.toggle("is-active", j === i); });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { show(i); });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); show((i + 1) % tabs.length, true); }
      if (e.key === "ArrowLeft") { e.preventDefault(); show((i - 1 + tabs.length) % tabs.length, true); }
    });
  });
})();

// Vibe demo video: respect reduced motion (keep the poster, no playback).
(function () {
  var v = document.querySelector(".vb-video-el");
  if (!v) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.removeAttribute("autoplay"); v.pause(); }
})();

// Get Started page: department filter + search over the Zoho app cards.
(function () {
  var search = document.querySelector("[data-gs-search]");
  var btns = document.querySelectorAll("[data-gs-filter]");
  if (!search && !btns.length) return;
  var apps = document.querySelectorAll(".gs-app");
  var sections = document.querySelectorAll("[data-gs-section]");
  // Arabic visitors search by what an app does ("المحاسبة"), with or without "ال".
  function arabicHit(a, q) {
    if (document.documentElement.dir !== "rtl") return false;
    var sec = a.closest("[data-gs-section]");
    return ((sec ? sec.firstElementChild.textContent + " " : "") + a.querySelector("p").textContent).indexOf(q.replace(/^ال/, "")) !== -1;
  }
  var empty = document.querySelector("[data-gs-empty]");
  var current = "all";
  function apply() {
    var q = (search && search.value || "").trim().toLowerCase();
    var shown = 0;
    apps.forEach(function (a) {
      var ok = (current === "all" || a.getAttribute("data-gs-group") === current) &&
        (!q || a.getAttribute("data-gs-name").indexOf(q) !== -1 || arabicHit(a, q));
      a.hidden = !ok;
      if (ok) shown++;
    });
    sections.forEach(function (s) {
      s.hidden = !s.querySelector(".gs-app:not([hidden])");
    });
    if (empty) empty.hidden = shown > 0;
  }
  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      current = b.getAttribute("data-gs-filter");
      btns.forEach(function (x) {
        x.classList.toggle("is-active", x === b);
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      apply();
    });
  });
  if (search) search.addEventListener("input", apply);
})();

// ---------- Homepage demo dashboard: switch views by tab or sidebar app ----------
(function () {
  document.querySelectorAll("[data-hd]").forEach(function (hd) {
    var tabs = hd.querySelectorAll("[data-hd-tab]");
    var panels = hd.querySelectorAll("[data-hd-panel]");
    var apps = hd.querySelectorAll("[data-hd-go]");
    function show(key, fromApp) {
      tabs.forEach(function (t) { t.setAttribute("aria-selected", String(t.getAttribute("data-hd-tab") === key)); });
      panels.forEach(function (p) { p.hidden = p.getAttribute("data-hd-panel") !== key; });
      apps.forEach(function (a) { a.classList.toggle("on", a === fromApp); });
      if (!fromApp) {
        var first = key === "overview" ? null : hd.querySelector('[data-hd-go="' + key + '"]');
        apps.forEach(function (a) { a.classList.toggle("on", a === first); });
      }
    }
    tabs.forEach(function (t) {
      t.addEventListener("click", function () { show(t.getAttribute("data-hd-tab")); });
      t.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        var list = Array.prototype.slice.call(tabs);
        var i = list.indexOf(t) + (e.key === "ArrowRight" ? 1 : -1);
        var next = list[(i + list.length) % list.length];
        next.focus(); show(next.getAttribute("data-hd-tab"));
      });
    });
    apps.forEach(function (a) { a.addEventListener("click", function () { show(a.getAttribute("data-hd-go"), a); countUp(); }); });
    tabs.forEach(function (t) { t.addEventListener("click", countUp); });

    // Numbers count up and bars grow the first time each view is seen.
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function countUp() {
      if (reduce) return;
      var panel = hd.querySelector("[data-hd-panel]:not([hidden])");
      if (!panel || panel.getAttribute("data-counted")) return;
      panel.setAttribute("data-counted", "1");
      panel.querySelectorAll("[data-count]").forEach(function (el) {
        var text = el.textContent;
        var m = text.match(/[\d,.]+/);
        if (!m) return;
        var target = parseFloat(m[0].replace(/,/g, ""));
        var decimals = (m[0].split(".")[1] || "").length;
        var start = null;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min(1, (ts - start) / 900);
          var v = target * (1 - Math.pow(1 - p, 3));
          var shown = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-US");
          el.textContent = text.replace(m[0], shown);
          if (p < 1) window.requestAnimationFrame(step); else el.textContent = text;
        }
        window.requestAnimationFrame(step);
      });
    }
    if (!reduce && "IntersectionObserver" in window) {
      hd.classList.add("is-pre");
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          io.disconnect();
          window.requestAnimationFrame(function () { hd.classList.remove("is-pre"); countUp(); });
        }
      }, { threshold: 0.25 });
      io.observe(hd);
    }
    show("overview");
  });

  // ---------- Keep floating buttons off forms on phones ----------
  // The WhatsApp bubble and back-to-top arrow sat on top of "Send message".
  // While a form's send button is on screen, they step aside (CSS applies on small screens).
  (function () {
    if (!("IntersectionObserver" in window)) return;
    var forms = document.querySelectorAll("form button[type=submit], form input[type=submit]");
    if (!forms.length) return;
    var onScreen = [];
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var k = onScreen.indexOf(en.target);
        if (en.isIntersecting && k < 0) onScreen.push(en.target);
        if (!en.isIntersecting && k >= 0) onScreen.splice(k, 1);
      });
      document.body.classList.toggle("form-in-view", onScreen.length > 0);
    }, { rootMargin: "0px 0px 40px 0px" });
    Array.prototype.forEach.call(forms, function (f) { io.observe(f); });
  })();

  // ---------- Footer page lists: open on a computer, folded on a phone ----------
  if (window.matchMedia("(max-width: 860px)").matches) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-foot-more] details"), function (d) { d.open = false; });
  }

  // ---------- Shorter pages on phones ----------
  // Usability review (Dec 2026): the footer was ~9 screens on a phone and some
  // card grids ran for several screens. On small screens only, footer
  // sections fold into tap-to-open headings and long grids show the first
  // few cards with a "Show all" button. Everything stays in the HTML, so
  // search engines and screen readers still get the full content.
  (function () {
    var mq = window.matchMedia("(max-width: 700px)");
    if (!mq.matches) return;

    // 1. Footer accordions
    var heads = document.querySelectorAll(".site-footer .footer-col-title");
    Array.prototype.forEach.call(heads, function (h, idx) {
      var box = h.closest(".footer-offices") || h.parentElement;
      if (!box || box.classList.contains("m-acc")) return;
      box.classList.add("m-acc");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "m-acc-btn";
      btn.setAttribute("aria-expanded", "false");
      var id = "macc-" + idx;
      btn.setAttribute("aria-controls", id);
      box.id = box.id || id;
      btn.innerHTML = h.innerHTML + '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
      h.innerHTML = "";
      h.appendChild(btn);
      btn.addEventListener("click", function () {
        var open = box.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });

    // 2. Long grids: first few cards, then "Show all"
    var rules = [
      [".czn-grid", 3], [".od-grid", 4], [".crm-points", 3], [".zia-features", 2],
      ["main .grid", 4]
    ];
    var done = [];
    rules.forEach(function (r) {
      Array.prototype.forEach.call(document.querySelectorAll(r[0]), function (g) {
        if (done.indexOf(g) >= 0 || g.closest(".site-footer, form, [data-hd]")) return;
        done.push(g);
        var items = Array.prototype.filter.call(g.children, function (c) { return c.offsetParent !== null || getComputedStyle(c).display !== "none"; });
        var keep = r[1];
        if (items.length <= keep + 1) return;
        items.slice(keep).forEach(function (c) { c.classList.add("m-extra"); });
        g.classList.add("m-clipped");
        var more = document.createElement("button");
        more.type = "button";
        more.className = "btn btn-outline-brand m-more";
        var label = CSPL("Show all") + " " + items.length;
        more.textContent = label;
        more.setAttribute("aria-expanded", "false");
        more.addEventListener("click", function () {
          var open = g.classList.toggle("is-expanded");
          more.textContent = open ? CSPL("Show less") : label;
          more.setAttribute("aria-expanded", open ? "true" : "false");
          if (!open) g.scrollIntoView({ block: "start" });
        });
        g.insertAdjacentElement("afterend", more);
      });
    });
  })();

  // ---------- Light / dark mode switch ----------
  // theme.js (in the page head) has already applied light, or dark if the
  // visitor chose it; this wires up the sun/moon button.
  (function () {
    var root = document.documentElement;
    var btns = document.querySelectorAll("[data-theme-toggle]");
    function label() {
      var dark = root.getAttribute("data-theme") === "dark";
      var t = dark ? CSPL("Switch to light mode") : CSPL("Switch to dark mode");
      Array.prototype.forEach.call(btns, function (b) { b.setAttribute("aria-label", t); b.setAttribute("title", t); b.setAttribute("aria-pressed", dark ? "true" : "false"); });
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", dark ? "#0E141B" : "#ffffff");
    }
    function set(t, save) {
      root.setAttribute("data-theme", t);
      if (save) { try { localStorage.setItem("csp-theme", t); } catch (e) {} }
      label();
    }
    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener("click", function () {
        set(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
      });
    });
    // Light is the default; the device setting is not followed (owner's choice).
    label();
  })();

  // ---------- Homepage AI demo ("Ask AI" window) ----------
  // Plays each conversation like a short video: the question is typed, the
  // AI "thinks", the answer and its rows appear, then the next example. The
  // tabs jump to an example; a bar on the active tab shows its progress.
  // Pauses off screen; reduced-motion visitors see finished answers.
  (function () {
    var stage = document.querySelector("[data-aix]");
    if (!stage) return;
    var tabs = stage.querySelectorAll("[data-aix-tab]");
    var convs = stage.querySelectorAll("[data-aix-conv]");
    var models = stage.querySelectorAll("[data-aix-model]");
    var typed = stage.querySelector("[data-aix-typed]");
    var MODELS = ["Zia", "Claude", "ChatGPT"];
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var timers = [], current = 0, visible = false;
    // Until the visitor chooses something, the window tours the Zia examples
    // and one example each from Claude and ChatGPT.
    var touched = false, over = false, done = -1;
    var groupOf = function (k) { return tabs[k].getAttribute("data-aix-group"); };
    var firstOf = function (g) { for (var k = 0; k < tabs.length; k++) if (groupOf(k) === g) return k; return 0; };
    var TOUR = [];
    each(tabs, function (t, k) { if (groupOf(k) === "Zia" || k === firstOf(groupOf(k))) TOUR.push(k); });
    function next(i) {
      done = i;
      if (touched || !visible) return;
      if (over) { later(function () { next(i); }, 1500); return; }
      play(TOUR[(TOUR.indexOf(i) + 1) % TOUR.length]);
    }

    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function stop() { timers.forEach(clearTimeout); timers = []; }
    function each(list, fn) { Array.prototype.forEach.call(list, fn); }

    function select(i) {
      each(tabs, function (t, k) {
        var on = k === i;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
        var bar = t.querySelector(".aix-tab-bar i");
        if (bar) { bar.style.transition = "none"; bar.style.width = "0"; }
      });
      var mname = convs[i].getAttribute("data-aix-model-name") || MODELS[i];
      each(models, function (m) { var on = m.getAttribute("data-aix-model") === mname; m.classList.toggle("is-on", on); m.setAttribute("aria-pressed", on ? "true" : "false"); });
      each(tabs, function (t) { t.hidden = t.getAttribute("data-aix-group") !== mname; });
      each(convs, function (c, k) { c.hidden = k !== i; });
    }
    function parts(c) {
      return { user: c.querySelector(".aix-user"), dots: c.querySelector(".aix-typing"), ai: c.querySelector(".aix-ai"), rows: c.querySelectorAll(".aix-rows li"), act: c.querySelector(".aix-act") };
    }
    var VB_STAGES = ["st-type", "st-build", "st-done", "st-edit", "st-pub"];
    function vibeStage(c, n) {
      VB_STAGES.forEach(function (st, k) { c.classList.toggle(st, k < n); });
    }
    function finished(i) {
      select(i);
      stage.classList.toggle("is-chat", convs[i].classList.contains("aix-chat"));
      if (convs[i].classList.contains("aix-chat")) { stage.classList.remove("is-vibe"); stage.classList.add("is-chatting"); chatReset(convs[i]); chatStep(convs[i], 6); return; }
      stage.classList.toggle("is-vibe", convs[i].classList.contains("aix-vibe"));
      if (convs[i].classList.contains("aix-vibe")) {
        stage.classList.add("is-chatting", "is-vibe");
        var vt = convs[i].querySelector("[data-vb-typed]");
        if (vt) vt.textContent = convs[i].getAttribute("data-vb-q");
        vibeStage(convs[i], 5);
        if (say) say.textContent = convs[i].getAttribute("data-aix-say-text") || "";
        return;
      }
      if (say) say.textContent = convs[i].getAttribute("data-aix-say-text") || "";
      stage.classList.add("is-chatting");
      var p = parts(convs[i]);
      [p.user, p.ai, p.act].forEach(function (el) { el.classList.add("is-in"); });
      each(p.rows, function (r) { r.classList.add("is-in"); });
      p.dots.classList.remove("is-on");
      typed.textContent = "";
    }
    var say = stage.querySelector("[data-aix-say]");
    function speak(i) {
      if (!say) return;
      var text = convs[i].getAttribute("data-aix-say-text") || "";
      var bubble = say.parentNode;
      bubble.classList.add("is-swap");
      setTimeout(function () { say.textContent = text; bubble.classList.remove("is-swap"); }, 250);
    }
    // The character's eyes follow the pointer while it is over the section.
    var eyes = stage.querySelector(".aix-bot-eyes"), botSvg = stage.querySelector(".aix-bot-svg");
    if (eyes && botSvg && !reduce) {
      stage.closest("section").addEventListener("mousemove", function (e) {
        var r = botSvg.getBoundingClientRect();
        var cx = r.left + r.width / 2, cy = r.top + r.height * 0.3;
        var dx = e.clientX - cx, dy = e.clientY - cy, d = Math.sqrt(dx * dx + dy * dy) || 1;
        eyes.style.transform = "translate(" + (dx / d * 7).toFixed(1) + "px," + (dy / d * 4).toFixed(1) + "px)";
      });
      stage.closest("section").addEventListener("mouseleave", function () { eyes.style.transform = ""; });
    }
    // Claude and ChatGPT chats: the question is typed and sent, the Zoho app is
    // read, then the answer is written word by word.
    var CH = ["ch-sent", "ch-read", "ch-write", "ch-show", "ch-more", "ch-end"];
    function chatStep(c, n) { CH.forEach(function (k, x) { c.classList.toggle(k, x < n); }); }
    function chatReset(c) {
      each(c.querySelectorAll("[data-ch-text]"), function (p) { if (!p._full) p._full = p.textContent; p.textContent = p._full; });
      var t = c.querySelector("[data-ch-typed]"); if (t) t.textContent = "";
      var ok = c.querySelector(".ch-ok"); if (ok) ok.classList.remove("is-done");
      c.classList.remove("has-text");
    }
    function playChat(i, c) {
      chatReset(c); chatStep(c, 0);
      stage.classList.add("is-chatting");
      var box = c.querySelector(".ch-scroll"), field = c.querySelector("[data-ch-typed]");
      var texts = c.querySelectorAll("[data-ch-text]");
      each(texts, function (p) { p.textContent = ""; });
      var follow = function () { box.scrollTop = box.scrollHeight; };
      box.scrollTop = 0;
      var q = c.querySelector(".ch-user p").textContent.trim(), T = 34, t = 700, at = {};
      later(function () { c.classList.add("has-text"); }, t);
      for (var k = 1; k <= q.length; k++) (function (n) { later(function () { field.textContent = q.slice(0, n); }, t + n * T); })(k);
      t += q.length * T + 400;
      later(function () { field.textContent = ""; c.classList.remove("has-text"); chatStep(c, 1); }, t);
      t += 1900;
      later(function () { chatStep(c, 2); }, t);
      t += 500;
      function write(p) {
        var words = p._full.split(" ");
        words.forEach(function (w, n) { later(function () { p.textContent = words.slice(0, n + 1).join(" "); follow(); }, t + n * 55); });
        t += words.length * 55 + 250;
      }
      later(function () { chatStep(c, 3); }, t);
      write(texts[0]);
      later(function () { chatStep(c, 4); follow(); }, t);
      t += 900;
      later(function () { chatStep(c, 5); }, t);
      write(texts[1]);
      later(function () { chatStep(c, 6); follow(); }, t);
      var total = t + 5200;
      var bar = tabs[i].querySelector(".aix-tab-bar i");
      if (bar) { void bar.offsetWidth; bar.style.transition = "width " + total + "ms linear"; bar.style.width = "100%"; }
      later(function () { next(i); }, total);
    }
    function play(i) {
      stop();
      done = -1;
      current = i;
      speak(i);
      select(i);
      stage.classList.remove("is-chatting");
      var c = convs[i];
      stage.classList.toggle("is-vibe", c.classList.contains("aix-vibe"));
      stage.classList.toggle("is-chat", c.classList.contains("aix-chat"));
      if (c.classList.contains("aix-chat")) { playChat(i, c); return; }
      if (c.classList.contains("aix-vibe")) { playVibe(i, c); return; }
      var p = parts(c);
      [p.user, p.ai, p.act].forEach(function (el) { el.classList.remove("is-in"); });
      each(p.rows, function (r) { r.classList.remove("is-in"); });
      p.dots.classList.remove("is-on");
      typed.textContent = "";
      var q = (p.user.querySelector("p") || p.user).textContent.trim();
      var T = 40, t = 700;
      var total = t + q.length * T + 350 + 1200 + p.rows.length * 230 + 450 + 3600 + (c.querySelector('.aix-dash') ? 2400 : 0) + (c.classList.contains('aix-vibe') ? 1500 : 0);
      var bar = tabs[i].querySelector(".aix-tab-bar i");
      if (bar) { void bar.offsetWidth; bar.style.transition = "width " + total + "ms linear"; bar.style.width = "100%"; }
      for (var k = 1; k <= q.length; k++) {
        (function (n) { later(function () { typed.textContent = q.slice(0, n); }, t + n * T); })(k);
      }
      t += q.length * T + 350;
      later(function () { typed.textContent = ""; stage.classList.add("is-chatting"); p.user.classList.add("is-in"); p.dots.classList.add("is-on"); }, t);
      var isVibe = c.classList.contains("aix-vibe");
      t += isVibe ? 2700 : 1200;
      later(function () { p.dots.classList.remove("is-on"); p.ai.classList.add("is-in"); }, t);
      each(p.rows, function (r, n) { later(function () { r.classList.add("is-in"); }, t + 250 + n * 230); });
      t += 250 + p.rows.length * 230 + 200;
      later(function () { p.act.classList.add("is-in"); }, t);
      later(function () { next(i); }, total);
    }

    // Vibe builder: type on the Vibe page, build in a split view, show the
    // app, then publish it as a new CRM tab.
    function playVibe(i, c) {
      var vt = c.querySelector("[data-vb-typed]");
      var q = c.getAttribute("data-vb-q") || "";
      vibeStage(c, 1);
      stage.classList.add("is-chatting");
      if (vt) vt.textContent = "";
      var T = 38, t = 700;
      for (var k = 1; k <= q.length; k++) {
        (function (n) { later(function () { if (vt) vt.textContent = q.slice(0, n); }, t + n * T); })(k);
      }
      t += q.length * T + 500;
      later(function () { vibeStage(c, 2); }, t);
      t += 2600;
      later(function () { vibeStage(c, 3); }, t);
      t += 3400;
      later(function () { vibeStage(c, 4); }, t);
      t += 3000;
      later(function () { vibeStage(c, 5); }, t);
      var total = t + 4200;
      var bar = tabs[i].querySelector(".aix-tab-bar i");
      if (bar) { void bar.offsetWidth; bar.style.transition = "width " + total + "ms linear"; bar.style.width = "100%"; }
      later(function () { next(i); }, total);
    }

    each(tabs, function (t, k) {
      t.addEventListener("click", function () { touched = true; if (reduce) finished(k); else play(k); });
    });
    each(models, function (m) {
      m.addEventListener("click", function () { touched = true; var k = firstOf(m.getAttribute("data-aix-model")); if (reduce) finished(k); else play(k); });
    });
    stage.addEventListener("mouseenter", function () { over = true; });
    stage.addEventListener("mouseleave", function () { over = false; });
    stage.addEventListener("click", function (e) {
      var seg = e.target.closest("[data-vb-seg]"), ok = e.target.closest("[data-ch-ok]");
      if (seg) {
        touched = true;
        seg.closest("[data-vb-perf]").classList.toggle("is-deals", seg.getAttribute("data-vb-seg") === "deals");
        each(seg.parentNode.children, function (b) { b.classList.toggle("on", b === seg); });
      }
      if (ok) { touched = true; ok.parentNode.classList.add("is-done"); }
    });

    if (reduce || !("IntersectionObserver" in window)) { finished(0); return; }
    new IntersectionObserver(function (entries) {
      var was = visible;
      visible = entries[0].isIntersecting;
      if (visible && !was && !(touched && done === current)) play(current);
      if (!visible && was) stop();
    }, { threshold: 0.25 }).observe(stage);
  })();
})();

// Rings on the homepage (AI agents, our solutions): the cards stand on the inside of a circle
// and turn slowly. It waits while the visitor points at it, and can be dragged.
// Without this script the cards are a normal row that scrolls sideways.
Array.prototype.forEach.call(document.querySelectorAll("[data-ring]"), function (box) {
  if (!("IntersectionObserver" in window)) return;
  var view = box.querySelector(".rg-view"), nav = box.querySelector(".rg-nav"), stopBtn = box.querySelector("[data-ring-stop]");
  var items = Array.prototype.slice.call(box.querySelectorAll(".rg-item")), n = items.length;
  var sign = document.documentElement.dir === "rtl" ? -1 : 1;
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pos = 0, target = null, over = false, seen = false, stopped = still, drag = null, last = 0, raf = 0, moved = false;
  // "front": seen from outside, as in the owner's photo (six cards, 28 degrees apart).
  var front = box.getAttribute("data-ring") === "front";
  var wide = 0, edge = 1.4;
  function drawFront() {
    var w = items[0].offsetWidth, step = 0.49, R = w * 1.11 / (2 * Math.tan(step / 2));
    // Past this angle a card would show its back: it fades out just before.
    if (w !== wide) { wide = w; edge = Math.acos(R / (R + (parseFloat(getComputedStyle(view).perspective) || 2500))) - 0.03; }
    for (var i = 0; i < n; i++) {
      var o = ((i - pos) % n + n) % n; if (o > n / 2) o -= n;
      var a = o * step, el = items[i], shown = Math.abs(a) < edge;
      el.style.visibility = shown ? "visible" : "hidden";
      if (!shown) continue;
      el.style.opacity = Math.min(1, (edge - Math.abs(a)) * 9).toFixed(2);
      el.style.transform = "translate3d(calc(-50% + " + (sign * R * Math.sin(a)).toFixed(1) + "px),0," + (-R * (1 - Math.cos(a))).toFixed(1) + "px) rotateY(" + (sign * a * 57.2958).toFixed(2) + "deg)";
      el.style.zIndex = Math.round(20 - Math.abs(o) * 2);
    }
  }
  function draw() {
    if (front) return drawFront();
    var w = items[0].offsetWidth, step = w < 280 ? 0.46 : 0.51, R = (w + (w < 280 ? 14 : 24)) / (2 * Math.tan(step / 2));
    for (var i = 0; i < n; i++) {
      var o = ((i - pos) % n + n) % n; if (o > n / 2) o -= n;
      var a = o * step, far = Math.abs(o), el = items[i];
      el.style.visibility = far > 3.3 ? "hidden" : "visible";
      if (far > 3.3) continue;
      el.style.opacity = Math.min(1, (3.3 - far) * 3).toFixed(2);
      el.style.transform = "translate3d(calc(-50% + " + (sign * R * Math.sin(a)).toFixed(1) + "px),0," + (R * (1 - Math.cos(a))).toFixed(1) + "px) rotateY(" + (-sign * a * 57.2958).toFixed(2) + "deg)";
      el.style.zIndex = Math.round(20 - far * 2);
    }
  }
  function tick(t) {
    var dt = Math.min(50, t - (last || t)); last = t;
    if (!drag) {
      if (target !== null) {
        var d = target - pos;
        if (Math.abs(d) < 0.004) { pos = target; target = null; } else pos += d * Math.min(1, dt * 0.009);
      } else if (!stopped && !over) pos += dt * 0.00022;
    }
    draw();
    raf = seen ? requestAnimationFrame(tick) : 0;
  }
  function go(k) { target = Math.round(target === null ? pos : target) + k; if (still) { pos = target; target = null; draw(); } }
  function halt(on) { stopped = on; stopBtn.classList.toggle("is-off", on); if (on && target === null) target = Math.round(pos); }
  box.classList.add("is-ring"); nav.hidden = false; if (still) stopBtn.hidden = true;
  Array.prototype.forEach.call(box.querySelectorAll("[data-ring-go]"), function (b) { b.addEventListener("click", function () { halt(true); go(+b.getAttribute("data-ring-go")); }); });
  stopBtn.addEventListener("click", function () { halt(!stopped); });
  view.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") over = true; });
  view.addEventListener("pointerleave", function () { over = false; });
  items.forEach(function (el, i) { el.addEventListener("focusin", function () { if (!el.querySelector(":focus-visible")) return; var o = ((i - pos) % n + n) % n; if (o > n / 2) o -= n; halt(true); target = Math.round(pos + o); view.scrollLeft = 0; }); });
  view.addEventListener("pointerdown", function (e) { if (e.button) return; drag = { x: e.clientX, p: pos }; moved = false; });
  window.addEventListener("pointermove", function (e) { if (!drag) return; var d = e.clientX - drag.x; if (Math.abs(d) > 6) moved = true; if (moved) pos = drag.p - sign * d / (items[0].offsetWidth + 26); });
  function drop() { if (!drag) return; drag = null; if (moved) target = Math.round(pos); }
  window.addEventListener("pointerup", drop); window.addEventListener("pointercancel", drop);
  view.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  window.addEventListener("resize", draw);
  draw();
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen && !raf) { last = 0; raf = requestAnimationFrame(tick); } }).observe(box);
});

// WhatsApp AI example on the homepage: the messages appear one by one when the
// chat comes into view, and the buttons change the example.
(function () {
  var box = document.querySelector("[data-wa]");
  if (!box) return;
  var picked = false, picks = box.querySelectorAll("[data-wa-pick]"), chats = box.querySelectorAll("[data-wa-chat]");
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Voice messages: one plays at a time, and the reply of the agent follows the client.
  var sound = null, playing = null;
  function hush() {
    if (sound) { sound.onended = sound.ontimeupdate = null; sound.pause(); sound = null; }
    if (playing) { playing.setAttribute("aria-pressed", "false"); fill(playing, 0); playing = null; }
  }
  function fill(b, part) {
    var bars = b.parentNode.querySelectorAll(".wa-bars i");
    Array.prototype.forEach.call(bars, function (x, n) { x.classList.toggle("on", n < part * bars.length); });
  }
  function speak(b) {
    hush();
    var a = sound = new Audio(b.getAttribute("data-voice"));
    playing = b; b.setAttribute("aria-pressed", "true");
    a.ontimeupdate = function () { if (a.duration) fill(b, a.currentTime / a.duration); };
    a.onended = function () {
      var next = b.parentNode.nextElementSibling && b.parentNode.nextElementSibling.querySelector("[data-voice]");
      hush();
      if (next) speak(next);
    };
    var p = a.play();
    if (p && p.catch) p.catch(function () { if (sound === a) hush(); });
  }
  Array.prototype.forEach.call(box.querySelectorAll("[data-voice]"), function (b) { b.addEventListener("click", function () { picked = true; if (playing === b) hush(); else speak(b); }); });
  // The PDF in the chat opens the example quotation.
  Array.prototype.forEach.call(box.querySelectorAll("[data-quote]"), function (b) {
    var d = box.querySelector('[data-quote-doc="' + b.getAttribute("data-quote") + '"]');
    if (!d || !d.showModal) return;
    b.addEventListener("click", function () { picked = true; hush(); d.showModal(); d.scrollTop = 0; });
    d.addEventListener("click", function (e) { if (e.target === d || e.target.closest("[data-quote-close]")) d.close(); });
  });
  var langs = box.querySelectorAll("[data-wa-lang]");
  function tongue(l) {
    hush();
    Array.prototype.forEach.call(langs, function (b) { var on = b.getAttribute("data-wa-lang") === l; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
    Array.prototype.forEach.call(box.querySelectorAll("[data-wa-tongue]"), function (d) { d.hidden = d.getAttribute("data-wa-tongue") !== l; });
  }
  Array.prototype.forEach.call(langs, function (b) { b.addEventListener("click", function () { picked = true; tongue(b.getAttribute("data-wa-lang")); }); });
  if (document.documentElement.lang === "ar") tongue("ar");
  function show(k) {
    hush();
    Array.prototype.forEach.call(picks, function (b, n) { b.classList.toggle("on", n === k); b.setAttribute("aria-pressed", n === k ? "true" : "false"); });
    Array.prototype.forEach.call(chats, function (c, n) { c.classList.remove("is-play"); c.hidden = n !== k; });
    if (!still) { void chats[k].offsetWidth; chats[k].classList.add("is-play"); }
  }
  Array.prototype.forEach.call(picks, function (b, n) { b.addEventListener("click", function () { picked = true; show(n); }); });
  if (still || !("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); if (!picked) show(0); } }, { threshold: 0.5 });
  io.observe(box.querySelector(".wa-phone"));
})();

// Voice Agent page: the example phone call. The sentence being said is
// highlighted, and what was saved lights up when the call ends.
(function () {
  var box = document.querySelector("[data-vc]");
  if (!box) return;
  var sound = null, on = null;
  var each = function (l, f) { Array.prototype.forEach.call(l, f); };
  function paint(pane, now, part) {
    var b = pane.querySelector("[data-call]"), at = b.getAttribute("data-at").split(",").map(Number), k = -1;
    at.forEach(function (t, n) { if (now >= t - 0.05) k = n; });
    each(pane.querySelectorAll(".vc-say li"), function (li, n) { li.classList.toggle("is-now", n === k); });
    pane.querySelector(".vc-line i").style.width = part * 100 + "%";
    pane.querySelector(".vc-time span").textContent = "0:" + ("0" + Math.floor(now)).slice(-2);
  }
  function stop(done) {
    if (!on) return;
    var pane = on; on = null;
    if (sound) { sound.onended = sound.ontimeupdate = null; sound.pause(); sound = null; }
    var b = pane.querySelector("[data-call]");
    b.setAttribute("aria-pressed", "false");
    b.querySelector("span").textContent = b.getAttribute("data-label");
    pane.classList.remove("is-live"); pane.classList.toggle("is-done", !!done);
    paint(pane, 0, 0); each(pane.querySelectorAll(".is-now"), function (x) { x.classList.remove("is-now"); });
  }
  each(box.querySelectorAll("[data-call]"), function (b) {
    var pane = b.closest("[data-call-pane]");
    b.setAttribute("data-label", b.querySelector("span").textContent);
    b.addEventListener("click", function () {
      if (on === pane) return stop();
      stop();
      var a = sound = new Audio(b.getAttribute("data-call"));
      on = pane; pane.classList.add("is-live"); pane.classList.remove("is-done");
      b.setAttribute("aria-pressed", "true"); b.querySelector("span").textContent = b.getAttribute("data-stop");
      a.ontimeupdate = function () { if (a.duration) paint(pane, a.currentTime, a.currentTime / a.duration); };
      a.onended = function () { stop(true); };
      var p = a.play();
      if (p && p.catch) p.catch(function () { if (sound === a) stop(); });
    });
  });
  var langs = box.querySelectorAll("[data-call-lang]");
  function tongue(l) {
    stop();
    each(langs, function (b) { var y = b.getAttribute("data-call-lang") === l; b.classList.toggle("on", y); b.setAttribute("aria-pressed", y ? "true" : "false"); });
    each(box.querySelectorAll("[data-call-pane]"), function (d) { d.hidden = d.getAttribute("data-call-pane") !== l; });
  }
  each(langs, function (b) { b.addEventListener("click", function () { tongue(b.getAttribute("data-call-lang")); }); });
  if (document.documentElement.lang === "ar") tongue("ar");
})();

// Get Started picker: "See similar apps" filters the app list and scrolls to it.
(function () {
  document.querySelectorAll("[data-gs-jump]").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = document.querySelector('[data-gs-filter="' + b.getAttribute("data-gs-jump") + '"]');
      if (f) f.click();
      var target = document.getElementById("all-apps");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();

// Get Started: Zoho One app tiles. Hover, focus or tap a tile to show what the
// app does; tiles cycle slowly until the visitor touches one.
(function () {
  var box = document.querySelector("[data-one]");
  if (!box) return;
  var tiles = Array.prototype.slice.call(box.querySelectorAll("[data-one-app]"));
  var logo = box.querySelector("[data-one-logo]"), name = box.querySelector("[data-one-name]"),
      text = box.querySelector("[data-one-text]"), link = box.querySelector("[data-one-link]"),
      info = box.querySelector(".gs-one-info");
  var idx = 0, timer = null;
  function show(i) {
    idx = i;
    var t = tiles[i];
    tiles.forEach(function (x) { x.classList.toggle("is-on", x === t); x.setAttribute("aria-pressed", x === t ? "true" : "false"); });
    logo.src = t.getAttribute("data-logo");
    name.textContent = t.getAttribute("data-name");
    text.textContent = t.getAttribute("data-text");
    link.href = t.getAttribute("data-href");
    link.setAttribute("aria-label", CSPL("Learn more about") + " " + t.getAttribute("data-name"));
    info.classList.remove("is-swap"); void info.offsetWidth; info.classList.add("is-swap");
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  tiles.forEach(function (t, i) {
    t.addEventListener("mouseenter", function () { stop(); show(i); });
    t.addEventListener("focus", function () { stop(); show(i); });
    t.addEventListener("click", function () { stop(); show(i); });
  });
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && !timer && !box.dataset.touched) timer = setInterval(function () { show((idx + 1) % tiles.length); }, 2600);
        if (!e.isIntersecting) stop();
      });
    }, { threshold: 0.4 }).observe(box);
    box.addEventListener("pointerdown", function () { box.dataset.touched = "1"; stop(); });
    box.addEventListener("mouseenter", function () { box.dataset.touched = "1"; stop(); });
  }
})();
