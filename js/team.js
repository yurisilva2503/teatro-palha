(function () {
  var root = document.querySelector("[data-team]");
  if (!root) return;
  var slides = Array.prototype.slice.call(root.querySelectorAll("[data-team-slide]"));
  if (!slides.length) return;
  var index = 0;
  var timer = null;
  var paused = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(next) {
    var y = window.scrollY;
    slides[index].classList.add("hidden");
    slides[index].setAttribute("aria-hidden", "true");
    index = (next + slides.length) % slides.length;
    slides[index].classList.remove("hidden");
    slides[index].setAttribute("aria-hidden", "false");
    window.scrollTo(0, y);
  }

  function play() {
    if (reduce || paused) return;
    stop();
    timer = window.setInterval(function () { show(index + 1); }, 6500);
  }
  function stop() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }

  root.querySelector("[data-team-prev]").addEventListener("click", function (event) {
    event.preventDefault();
    show(index - 1);
    play();
  });
  root.querySelector("[data-team-next]").addEventListener("click", function (event) {
    event.preventDefault();
    show(index + 1);
    play();
  });
  var toggle = root.querySelector("[data-team-toggle]");
  toggle.addEventListener("click", function (event) {
    event.preventDefault();
    paused = !paused;
    toggle.setAttribute("aria-pressed", paused ? "true" : "false");
    toggle.textContent = paused ? "Retomar" : "Pausar";
    if (paused) stop(); else play();
  });
  play();
})();
