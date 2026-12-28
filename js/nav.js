(function () {
  var header = document.querySelector("[data-header]");
  var drawer = document.getElementById("menu-drawer");
  if (drawer) {
    document.querySelectorAll(".drawer-side a").forEach(function (link) {
      link.addEventListener("click", function () { drawer.checked = false; });
    });
  }
  if (header && document.body.classList.contains("home")) {
    var onScroll = function () {
      header.classList.toggle("bg-black", window.scrollY > 24);
      header.classList.toggle("bg-transparent", window.scrollY <= 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();
