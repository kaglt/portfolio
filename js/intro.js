/* =========================================================
   Экран входа — boot-анимация в стиле YoRHa (NieR:Automata).
   Показывается один раз за сессию, пропускается кликом/клавишей.
   ========================================================= */
(function () {
  "use strict";

  var intro = document.getElementById("intro");
  if (!intro) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var shown = false;
  try { shown = sessionStorage.getItem("introShown") === "1"; } catch (e) {}

  if (reduced || shown) {
    intro.parentNode.removeChild(intro);
    return;
  }

  try { sessionStorage.setItem("introShown", "1"); } catch (e) {}

  document.body.classList.add("intro-active");
  intro.setAttribute("aria-hidden", "false");

  var done = false;
  var timer;

  function finish() {
    if (done) return;
    done = true;
    window.clearTimeout(timer);
    document.body.classList.remove("intro-active");
    intro.classList.add("is-done");
    intro.setAttribute("aria-hidden", "true");
    window.setTimeout(function () {
      if (intro.parentNode) intro.parentNode.removeChild(intro);
    }, 900);
  }

  intro.addEventListener("click", finish);
  intro.addEventListener("touchstart", finish, { passive: true });
  window.addEventListener("keydown", finish);
  window.addEventListener("wheel", finish, { passive: true });

  /* длительность = прогресс-бар (2.3 s) + пауза */
  timer = window.setTimeout(finish, 2500);
})();
