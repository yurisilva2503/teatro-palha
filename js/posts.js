(function () {
  var root = document.querySelector("[data-posts]");
  if (!root || !window.PalhaPosts) return;

  var limit = Number(root.getAttribute("data-posts-limit") || 0);
  var posts = PalhaPosts.slice().sort(function (a, b) {
    return String(b.date).localeCompare(String(a.date));
  });
  if (limit > 0) posts = posts.slice(0, limit);

  var months = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

  function formatDate(value) {
    var p = String(value || "").split("-");
    if (p.length !== 3) return value;
    return Number(p[2]) + " de " + months[Number(p[1]) - 1] + " de " + p[0];
  }

  function escapeHtml(text) {
    return String(text || "").replace(/[&<>"']/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
    });
  }

  root.innerHTML = posts.map(function (post, index) {
    var wide = index === 0 && !limit;
    return '<article class="grid items-center gap-6 border-b border-orange/30 py-8 ' + (wide ? "md:grid-cols-[1.15fr_0.85fr]" : "md:grid-cols-[minmax(0,1fr)_8rem]") + '">' +
      (wide ? '<a href="' + post.slug + '"><img src="' + post.image + '" alt="' + escapeHtml(post.alt) + '" class="aspect-[4/3] w-full rounded-2xl object-cover"></a>' : "") +
      '<div>' +
      '<h2 class="font-display text-3xl leading-none md:text-4xl"><a class="hover:underline" href="' + post.slug + '">' + escapeHtml(post.title) + "</a></h2>" +
      '<p class="mt-2 text-sm font-semibold text-muted">' + escapeHtml(formatDate(post.date)) + " · " + escapeHtml(post.place) + "</p>" +
      '<p class="mt-3 max-w-2xl">' + escapeHtml(post.excerpt) + "</p>" +
      '<a class="mt-4 inline-flex font-semibold underline underline-offset-4" href="' + post.slug + '">Ler o encontro</a>' +
      "</div>" +
      (!wide ? '<a href="' + post.slug + '" class="hidden md:block"><img src="' + post.image + '" alt="' + escapeHtml(post.alt) + '" class="aspect-square w-full rounded-2xl object-cover"></a>' : "") +
      "</article>";
  }).join("");
})();
