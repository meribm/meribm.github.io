/* =====================================================================
   A Little Journal — main.js
   Vanilla JavaScript only, zero libraries. Every init is guard-claused.
   ===================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile navigation ---------- */
  function initMobileNav() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("navPrimary");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }
    function open() {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
    }

    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) close();
      else open();
    });

    // Close when a link is tapped (mobile) or Escape pressed.
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 860px)").matches) close();
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        close();
        toggle.focus();
      }
    });
  }

  /* ---------- Sticky-header hairline on scroll ---------- */
  function initHeaderShadow() {
    var header = document.getElementById("siteHeader");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Contact form validation ---------- */
  function initContactForm() {
    var form = document.getElementById("contactForm");
    if (!form) return;
    var name = document.getElementById("contactName");
    var email = document.getElementById("contactEmail");
    var message = document.getElementById("contactMessage");
    var msg = document.getElementById("contactMsg");
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function clearError() {
      if (msg && msg.classList.contains("err")) {
        msg.textContent = "";
        msg.className = "form-msg";
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!name || !email || !message || !msg) return;

      var nameVal = name.value.trim();
      var emailVal = email.value.trim();
      var messageVal = message.value.trim();

      if (!nameVal) {
        msg.textContent = "Please tell me your name.";
        msg.className = "form-msg err";
        name.focus();
        return;
      }
      if (!re.test(emailVal)) {
        msg.textContent = "Please enter a valid email address.";
        msg.className = "form-msg err";
        email.focus();
        return;
      }
      if (!messageVal) {
        msg.textContent = "Please write a little message.";
        msg.className = "form-msg err";
        message.focus();
        return;
      }

      msg.innerHTML = '<span class="form-thanks" aria-hidden="true">' +
        '<svg class="thanks-heart" viewBox="0 0 32 30" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M16 27C7 20 3 15 3 10.5 3 6.5 6 4 9.5 4 12 4 14.5 5.5 16 8c1.5-2.5 4-4 6.5-4C26 4 29 6.5 29 10.5 29 15 25 20 16 27Z" fill="#C58B98" stroke="#A96F7E"></path>' +
        '</svg>' +
        '<span class="thanks-text">Thank you!</span>' +
        '</span><span class="visually-hidden">Thank you.</span>';
      msg.className = "form-msg ok";
      form.reset();
    });

    [name, email, message].forEach(function (field) {
      field && field.addEventListener("input", clearError);
    });
  }

  /* ---------- Back-to-top floating button ---------- */
  function initBackToTop() {
    var btn = document.getElementById("toTop");
    if (!btn) return;
    var onScroll = function () {
      var show = window.scrollY > 640;
      btn.classList.toggle("show", show);
      if (show) btn.removeAttribute("hidden");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Boot ---------- */
  function boot() {
    initMobileNav();
    initHeaderShadow();
    initReveal();
    initContactForm();
    initBackToTop();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
