/* =========================================================
   Портфолио — Ескин И.Д.
   main.js: шапка, мобильное меню, активная навигация,
   появление блоков, переходы между страницами, печать резюме
   ========================================================= */
(function () {
  "use strict";

  var body = document.body;

  /* --- Год в подвале --- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* --- Шапка при прокрутке --- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* --- Мобильное меню --- */
  var burger = document.querySelector(".burger");
  var menu = document.querySelector(".mobile-menu");

  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    if (burger) burger.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (burger && menu) {
    burger.addEventListener("click", function (e) {
      e.preventDefault();
      setMenu(!body.classList.contains("menu-open"));
    });

    var closeBtn = menu.querySelector(".mm-close");
    if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });

    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });

    var mq = window.matchMedia("(min-width: 941px)");
    var onDesktop = function (e) { if (e.matches) setMenu(false); };
    if (mq.addEventListener) mq.addEventListener("change", onDesktop);
    else if (mq.addListener) mq.addListener(onDesktop);
  }

  /* --- Активный пункт навигации --- */
  var page = body.getAttribute("data-page");
  document.querySelectorAll("[data-nav]").forEach(function (a) {
    if (a.getAttribute("data-nav") === page) a.classList.add("is-active");
  });

  /* --- Появление блоков (и поочерёдное — в группах) --- */
  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    group.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.transitionDelay = (i * 80) + "ms";
    });
  });

  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* --- Плавные переходы между страницами --- */
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest("a") : null;
    if (!a) return;

    var href = a.getAttribute("href") || "";
    if (a.target === "_blank" || href.charAt(0) === "#" || /^(https?:|mailto:|tel:)/i.test(href)) return;

    if (/\.html($|[?#])/i.test(href)) {
      e.preventDefault();
      body.classList.add("page-leave");
      window.setTimeout(function () { window.location.href = href; }, 230);
    }
  });

  window.addEventListener("pageshow", function (e) {
    if (e.persisted) body.classList.remove("page-leave");
  });

  /* --- Кнопка «Скачать PDF» на странице резюме --- */
  var printBtn = document.getElementById("printResume");
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  /* --- Адрес опубликованного сайта (GitHub Pages) --- */
  document.querySelectorAll("[data-site-url]").forEach(function (el) {
    if (location.protocol !== "http:" && location.protocol !== "https:") return;
    var url = location.origin + location.pathname.replace(/[^/]*$/, "");
    if (el.tagName === "DD") {
      el.textContent = "";
      var a = document.createElement("a");
      a.href = url;
      a.textContent = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
      a.target = "_blank";
      a.rel = "noopener";
      el.appendChild(a);
    } else {
      el.textContent = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    }
  });
})();
