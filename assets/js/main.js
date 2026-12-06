/* Language switching, mobile menu and reveal animations. No external dependencies. */
(function () {
  "use strict";
  var SUPPORTED = ["kk", "ru", "en"];
  var STORAGE_KEY = "site-lang";
  var dict = window.I18N || {};

  function safeGet() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function safeSet(v) {
    try { localStorage.setItem(STORAGE_KEY, v); } catch (e) { /* storage blocked: ignore */ }
  }

  // Priority: ?lang= in URL -> saved choice -> browser language -> Kazakh
  function detectLang() {
    var param = new URLSearchParams(window.location.search).get("lang");
    if (SUPPORTED.indexOf(param) !== -1) return param;
    var saved = safeGet();
    if (SUPPORTED.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (SUPPORTED.indexOf(nav) !== -1) return nav;
    return "kk";
  }

  function applyLang(lang) {
    var strings = dict[lang];
    if (!strings) return; // missing dictionary: keep static English text
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = strings[el.getAttribute("data-i18n")];
      if (typeof value === "string") el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var parts = el.getAttribute("data-i18n-attr").split(":");
      var value = strings[parts[1]];
      if (typeof value === "string") el.setAttribute(parts[0], value);
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });
    // Keep the language in internal links so shared URLs open in the same language
    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (/^(https?:|mailto:|#)/.test(href)) return;
      var hashIdx = href.indexOf("#");
      var hash = hashIdx >= 0 ? href.slice(hashIdx) : "";
      var path = (hashIdx >= 0 ? href.slice(0, hashIdx) : href).split("?")[0];
      a.setAttribute("href", path + "?lang=" + lang + hash);
    });
    safeSet(lang);
  }

  function initLangButtons() {
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        applyLang(lang);
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        history.replaceState(null, "", url);
      });
    });
  }

  function initMenu() {
    var btn = document.querySelector(".menu-btn");
    var nav = document.getElementById("site-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("shown"); });
      return;
    }
    document.documentElement.classList.add("js-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("shown");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  applyLang(detectLang());
  initLangButtons();
  initMenu();
  initReveal();
})();
