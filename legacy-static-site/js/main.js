/* Tattvam Urban Realty — site scripts (vanilla JS, no dependencies) */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Soft page-to-page fade (exit only — the incoming page
     always renders fully visible immediately, so LCP is never delayed
     waiting on a script or an animation frame) ---------- */
  window.addEventListener("pageshow", function () {
    /* restores opacity when a page is served from the back/forward cache
       after the user pressed Back from a page that had faded out */
    document.body.classList.remove("is-leaving");
  });
  if (!reduceMotion) {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;
      if (a.target === "_blank") return;
      if (/^(mailto:|tel:|https?:\/\/)/i.test(href)) return;
      a.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        document.body.classList.add("is-leaving");
        setTimeout(function () { window.location.href = href; }, 220);
      });
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky header shadow on scroll ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".mobile-menu");
  if (toggle && menu) {
    var closeMenu = function () {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    };
    var openMenu = function () {
      toggle.setAttribute("aria-expanded", "true");
      menu.classList.add("is-open");
      document.body.classList.add("menu-open");
    };
    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      if (expanded) { closeMenu(); } else { openMenu(); }
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenu(); toggle.focus(); }
    });
    var mql = window.matchMedia("(min-width: 1024px)");
    var handleMql = function () { if (mql.matches) closeMenu(); };
    if (mql.addEventListener) mql.addEventListener("change", handleMql);
  }

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      revealEls.forEach(function (el, i) {
        el.style.setProperty("--i", i % 6);
      });
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Analytics event helper (GA4 / GTM dataLayer) ---------- */
  window.dataLayer = window.dataLayer || [];
  function trackEvent(name, params) {
    window.dataLayer.push(Object.assign({ event: name }, params || {}));
  }
  window.ttTrackEvent = trackEvent;

  document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
    a.addEventListener("click", function () { trackEvent("call_click", { link_url: a.href }); });
  });
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (a) {
    a.addEventListener("click", function () { trackEvent("whatsapp_click", { link_url: a.href }); });
  });

  /* ---------- Contact form validation + thank-you state ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var summary = document.getElementById("form-summary-error");
    var summaryList = document.getElementById("form-summary-list");
    var thankYou = document.getElementById("thank-you");

    var fields = {
      name: { el: form.querySelector("#field-name"), required: true, label: "Full name" },
      phone: { el: form.querySelector("#field-phone"), required: true, label: "Phone number" },
      email: { el: form.querySelector("#field-email"), required: false, label: "Email address" },
      service: { el: form.querySelector("#field-service"), required: false, label: "Service" },
      message: { el: form.querySelector("#field-message"), required: false, label: "Message" }
    };

    function setError(key, message) {
      var wrap = fields[key].el.closest(".field-float");
      var errorEl = wrap.querySelector(".field-error");
      if (message) {
        wrap.classList.add("has-error");
        if (errorEl) errorEl.textContent = message;
      } else {
        wrap.classList.remove("has-error");
      }
    }

    function validatePhone(value) {
      var digits = value.replace(/[^0-9]/g, "");
      return digits.length >= 7;
    }
    function validateEmail(value) {
      if (!value) return true;
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function validate() {
      var errors = [];

      if (!fields.name.el.value.trim()) {
        setError("name", "Please enter your full name.");
        errors.push({ key: "name", message: "Enter your full name." });
      } else {
        setError("name", null);
      }

      var phoneVal = fields.phone.el.value.trim();
      if (!phoneVal) {
        setError("phone", "Please enter your phone number.");
        errors.push({ key: "phone", message: "Enter your phone number." });
      } else if (!validatePhone(phoneVal)) {
        setError("phone", "Please enter a valid phone number.");
        errors.push({ key: "phone", message: "Enter a valid phone number." });
      } else {
        setError("phone", null);
      }

      var emailVal = fields.email.el ? fields.email.el.value.trim() : "";
      if (emailVal && !validateEmail(emailVal)) {
        setError("email", "Please enter a valid email address.");
        errors.push({ key: "email", message: "Enter a valid email address." });
      } else {
        setError("email", null);
      }

      return errors;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var errors = validate();

      if (errors.length) {
        if (summary && summaryList) {
          summaryList.innerHTML = "";
          errors.forEach(function (err) {
            var li = document.createElement("li");
            var a = document.createElement("a");
            a.href = "#field-" + err.key;
            a.textContent = err.message;
            a.addEventListener("click", function (evt) {
              evt.preventDefault();
              fields[err.key].el.focus();
            });
            li.appendChild(a);
            summaryList.appendChild(li);
          });
          summary.classList.add("is-visible");
          summary.setAttribute("tabindex", "-1");
          summary.focus();
        }
        return;
      }

      if (summary) summary.classList.remove("is-visible");

      /* -----------------------------------------------------------
         TODO (client / developer): connect this submission to a
         webhook (n8n or Pabbly Connect) so enquiries are delivered
         to email, a Google Sheet, and/or a CRM. Example:

         fetch("https://YOUR-N8N-OR-PABBLY-WEBHOOK-URL", {
           method: "POST",
           headers: { "Content-Type": "application/json" },
           body: JSON.stringify({
             name: fields.name.el.value,
             phone: fields.phone.el.value,
             email: fields.email.el ? fields.email.el.value : "",
             service: fields.service.el ? fields.service.el.value : "",
             message: fields.message.el ? fields.message.el.value : ""
           })
         });

         Until this is connected, the form only shows a thank-you
         message locally and enquiries are NOT delivered anywhere.
         ----------------------------------------------------------- */

      trackEvent("form_submit", { form_id: "contact-form" });

      form.classList.add("is-hidden");
      if (thankYou) {
        thankYou.classList.add("is-visible");
        thankYou.setAttribute("tabindex", "-1");
        thankYou.focus();
      }
    });
  }

  /* ---------- Floating-label <select> needs a class since :placeholder-shown doesn't apply ---------- */
  document.querySelectorAll(".field-float select").forEach(function (sel) {
    var sync = function () { sel.classList.toggle("has-value", sel.value !== ""); };
    sync();
    sel.addEventListener("change", sync);
  });

  /* ---------- Back-to-top ---------- */
  var backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    var toggleBackToTop = function () {
      backToTop.classList.toggle("is-visible", window.scrollY > 500);
    };
    toggleBackToTop();
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- FAQ accordion (CSS grid-rows handles the height animation) ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var question = item.querySelector(".faq-question");
    if (!question) return;
    question.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");
      item.closest(".faq-list").querySelectorAll(".faq-item").forEach(function (other) {
        other.classList.remove("is-open");
        var q = other.querySelector(".faq-question");
        if (q) q.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        question.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- Enquiry modal (fade + scale, focus trap, ESC/backdrop close) ---------- */
  var modalOverlay = document.getElementById("enquiry-modal");
  if (modalOverlay) {
    var modalPanel = modalOverlay.querySelector(".modal-panel");
    var modalForm = document.getElementById("modal-enquiry-form");
    var modalThankYou = document.getElementById("modal-thank-you");
    var lastFocusedBeforeModal = null;

    var openModal = function () {
      lastFocusedBeforeModal = document.activeElement;
      modalOverlay.classList.add("is-open");
      document.body.classList.add("modal-open");
      var firstField = modalForm && modalForm.querySelector("input, select, textarea");
      if (firstField) firstField.focus();
      trackEvent("modal_open", { modal_id: "enquiry-modal" });
    };
    var closeModal = function () {
      modalOverlay.classList.remove("is-open");
      document.body.classList.remove("modal-open");
      if (lastFocusedBeforeModal) lastFocusedBeforeModal.focus();
    };

    document.querySelectorAll("[data-modal-open]").forEach(function (btn) {
      btn.addEventListener("click", openModal);
    });
    modalOverlay.querySelectorAll("[data-modal-close]").forEach(function (btn) {
      btn.addEventListener("click", closeModal);
    });
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !modalOverlay.classList.contains("is-open")) return;
      closeModal();
    });
    modalOverlay.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var focusable = modalPanel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])');
      if (!focusable.length) return;
      var first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    if (modalForm) {
      var mName = modalForm.querySelector("#modal-field-name");
      var mPhone = modalForm.querySelector("#modal-field-phone");

      modalForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = true;
        [{ el: mName, key: "name" }, { el: mPhone, key: "phone" }].forEach(function (f) {
          if (!f.el) return;
          var wrap = f.el.closest(".field-float");
          var value = f.el.value.trim();
          var valid = f.key === "phone" ? value.replace(/[^0-9]/g, "").length >= 7 : value.length > 0;
          wrap.classList.toggle("has-error", !valid);
          if (!valid) ok = false;
        });
        if (!ok) return;

        /* TODO (same as the main contact form): connect to an n8n / Pabbly
           Connect webhook. Until then this only shows a local thank-you. */
        trackEvent("form_submit", { form_id: "modal-enquiry-form" });

        modalForm.classList.add("is-hidden");
        if (modalThankYou) {
          modalThankYou.classList.add("is-visible");
          modalThankYou.setAttribute("tabindex", "-1");
          modalThankYou.focus();
        }
      });
    }
  }
})();
