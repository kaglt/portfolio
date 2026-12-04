/* =========================================================
   Портфолио — Ескин И.Д.
   gallery.js: лайтбокс фотогалереи.
   Работает только с теми <figure class="g-item">, у которых есть
   атрибут data-full="путь-к-полному-изображению".
   Заглушки без data-full остаются статичными.
   ========================================================= */
(function () {
  "use strict";

  var items = Array.prototype.slice.call(
    document.querySelectorAll(".g-item[data-full]")
  );
  if (!items.length) return;

  items.forEach(function (el) {
    el.classList.add("is-zoomable");
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
  });

  /* --- Разметка лайтбокса создаётся один раз --- */
  var box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Просмотр фотографии");
  box.innerHTML =
    '<button class="lb-btn lb-close" type="button" aria-label="Закрыть">&#10005;</button>' +
    '<button class="lb-btn lb-prev" type="button" aria-label="Предыдущая">&#8249;</button>' +
    '<button class="lb-btn lb-next" type="button" aria-label="Следующая">&#8250;</button>' +
    '<div class="lb-figure">' +
    '  <img class="lb-img" alt="">' +
    '  <p class="lb-cap"></p>' +
    '  <p class="lb-count"></p>' +
    "</div>";

  var img = box.querySelector(".lb-img");
  var cap = box.querySelector(".lb-cap");
  var counter = box.querySelector(".lb-count");
  var btnPrev = box.querySelector(".lb-prev");
  var btnNext = box.querySelector(".lb-next");
  var btnClose = box.querySelector(".lb-close");

  var index = 0;
  var lastFocus = null;

  function captionOf(el) {
    var data = el.getAttribute("data-caption");
    if (data) return data;
    var fc = el.querySelector(".g-cap");
    return fc ? fc.textContent.trim() : "";
  }

  function show(i) {
    index = (i + items.length) % items.length;
    var el = items[index];
    var src = el.getAttribute("data-full");
    var text = captionOf(el);

    img.src = src;
    img.alt = text || "Фотография";
    cap.textContent = text;
    cap.style.display = text ? "" : "none";
    counter.textContent = (index + 1) + " / " + items.length;

    var multiple = items.length > 1;
    btnPrev.style.display = multiple ? "" : "none";
    btnNext.style.display = multiple ? "" : "none";
  }

  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.classList.add("open");
    document.body.style.overflow = "hidden";
    btnClose.focus();
  }

  function close() {
    box.classList.remove("open");
    document.body.style.overflow = "";
    img.removeAttribute("src");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function step(delta) {
    if (items.length < 2) return;
    show(index + delta);
  }

  items.forEach(function (el, i) {
    el.addEventListener("click", function () { open(i); });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(i);
      }
    });
  });

  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", function () { step(-1); });
  btnNext.addEventListener("click", function () { step(1); });

  box.addEventListener("click", function (e) {
    if (e.target === box) close();
  });

  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  });

  document.body.appendChild(box);
})();
