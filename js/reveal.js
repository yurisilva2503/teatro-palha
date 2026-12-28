(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if (!nodes.length || reduce || !("IntersectionObserver" in window)) return;

  function show(node) {
    node.classList.remove("translate-y-6", "opacity-0");
    node.classList.add("translate-y-0", "opacity-100");
  }

  nodes.forEach(function (node) {
    node.classList.add("translate-y-6", "opacity-0", "transition", "duration-700", "ease-out");
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      show(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });

  nodes.forEach(function (node) { observer.observe(node); });

  window.setTimeout(function () {
    nodes.forEach(function (node) {
      var box = node.getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) show(node);
    });
  }, 900);
})();
