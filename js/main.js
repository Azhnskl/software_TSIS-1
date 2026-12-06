/**
 * main.js — language switching, mobile menu, scroll reveal, email reveal.
 * All dynamic text is written with textContent (never innerHTML).
 */
(function () {
  "use strict";

  var STORAGE_KEY = "portfolio_lang";
  var LANGS = ["en", "ru", "kk"];
  var content = window.PORTFOLIO_CONTENT || {};
  var root = document.documentElement;

  /* ---------- Storage helpers (safe if storage is blocked) ---------- */
  function readLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return LANGS.indexOf(saved) > -1 ? saved : "en";
    } catch (e) { return "en"; }
  }
  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }

  /* ---------- Localization ---------- */
  function t(lang, key) {
    var dict = content[lang] || {};
    if (dict[key] != null) return dict[key];
    return (content.en && content.en[key] != null) ? content.en[key] : null;
  }

  function applyLang(lang) {
    root.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(lang, el.getAttribute("data-i18n"));
      if (value != null) el.textContent = value;
    });
    // Attribute translations: data-i18n-aria="key" -> aria-label, data-i18n-alt="key" -> alt
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var value = t(lang, el.getAttribute("data-i18n-aria"));
      if (value != null) el.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var value = t(lang, el.getAttribute("data-i18n-alt"));
      if (value != null) el.setAttribute("alt", value);
    });

    var title = t(lang, "meta.title");
    if (title) document.title = title;

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1) lang = "en";
    saveLang(lang);
    applyLang(lang);
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang")); });
  });

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById("menu-toggle");
  var menu = document.getElementById("site-menu");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- Click-to-reveal email (kept out of static markup) ---------- */
  var revealBtn = document.getElementById("email-reveal");
  var emailOut = document.getElementById("email-out");
  var emailLink = document.getElementById("email-link");
  if (revealBtn) {
    revealBtn.addEventListener("click", function () {
      var address = ["a_zhunuskul", "kbtu.kz"].join("@");
      emailLink.textContent = address;
      emailLink.setAttribute("href", "mailto:" + address);
      emailOut.hidden = false;
      revealBtn.hidden = true;
      emailLink.focus();
    });
  }

  /* ---------- Footer year + init ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  root.classList.add("js");
  applyLang(readLang());
})();
