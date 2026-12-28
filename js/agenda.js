(function () {
  var root = document.querySelector("[data-agenda]");
  if (!root || !window.PalhaAgenda) return;

  var events = PalhaAgenda.events || [];
  var projectUrl = PalhaAgenda.projectUrl || "tecendo-sonhos.html";
  var logo = PalhaAgenda.logo || "";
  var months = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  var monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  var pin = '<svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0" aria-hidden="true"><path fill="currentColor" d="M12 2C8.1 2 5 5.1 5 9c0 5.3 7 13 7 13s7-7.7 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';

  var list = root.querySelector("[data-agenda-list]");
  var count = root.querySelector("[data-agenda-count]");
  var empty = root.querySelector("[data-agenda-empty]");
  var q = root.querySelector("[data-agenda-q]");
  var month = root.querySelector("[data-agenda-month]");
  var city = root.querySelector("[data-agenda-city]");
  var order = root.querySelector("[data-agenda-order]");
  var toggle = root.querySelector("[data-filters-toggle]");
  var panel = root.querySelector("[data-filters-panel]");
  var badge = root.querySelector("[data-filters-badge]");
  var phone = window.matchMedia("(max-width: 520px)");

  function parse(value) {
    var p = String(value || "").split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function today() {
    var n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
  }
  function status(value) {
    var t = today();
    var e = parse(value).getTime();
    if (e === t) return ["badge-warning", "Hoje"];
    if (e > t) return ["badge-success", "Em breve"];
    return ["badge-ghost", "Realizado"];
  }
  function plain(text) {
    return String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }
  function monthKey(value) {
    var d = parse(value);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  }
  function fillMonths() {
    var seen = {};
    var keys = events.map(function (item) { return monthKey(item.date); }).filter(function (key) {
      if (!key || seen[key]) return false;
      seen[key] = true;
      return true;
    }).sort();
    month.innerHTML = '<option value="">Todos</option>' + keys.map(function (key) {
      var parts = key.split("-");
      return '<option value="' + key + '">' + monthNames[+parts[1] - 1] + " " + parts[0] + "</option>";
    }).join("");
  }
  function fillCities() {
    var seen = {};
    var cities = events.map(function (item) { return item.city; }).filter(function (name) {
      if (!name || seen[name]) return false;
      seen[name] = true;
      return true;
    }).sort();
    city.innerHTML = '<option value="">Todas</option>' + cities.map(function (name) {
      return '<option value="' + name + '">' + name + "</option>";
    }).join("");
  }
  function mapsUrl(item) {
    var query = item.maps || ((item.title || "") + ", " + (item.place || "") + ", " + (item.city || "") + ", Pará, Brasil");
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }
  function escapeHtml(text) {
    return String(text || "").replace(/[&<>"']/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
    });
  }
  function card(item) {
    var d = parse(item.date);
    var s = status(item.date);
    var ofProject = item.project === "tecendo";
    var projectChip = ofProject ? '<a class="badge badge-lg h-auto whitespace-normal border-0 bg-orange py-1 text-dark" href="' + projectUrl + '">Projeto Tecendo Sonhos</a>' : "";
    var recordUrl = (PalhaAgenda.records && PalhaAgenda.records[item.title]) || "";
    var recordsChip = s[1] === "Realizado" && recordUrl ? '<a class="badge badge-lg h-auto whitespace-normal border-0 bg-dark py-1 text-paper" href="' + recordUrl + '">Veja os registros</a>' : "";
    var audience = item.audience ? '<span class="badge badge-lg badge-outline h-auto whitespace-normal border-dark py-1 text-dark">' + escapeHtml(item.audience) + "</span>" : "";
    var logoHtml = ofProject && logo
      ? '<a class="order-2 w-24 shrink-0 md:order-3 md:w-44" href="' + projectUrl + '" title="Conheça o Projeto Tecendo Sonhos"><img src="' + logo + '" alt="Logo do Projeto Tecendo Sonhos" class="h-auto w-full"></a>'
      : "";
    var statusClass = s[1] === "Realizado" ? "badge-ghost" : s[0];
    return '<article class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-4 border-b border-orange/30 py-6 md:flex md:gap-6' + (s[1] === "Realizado" ? " opacity-60" : "") + '">' +
      '<div class="order-1 flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full bg-dark text-paper md:h-36 md:w-36">' +
      '<span class="text-4xl font-extrabold leading-none md:text-6xl">' + d.getDate() + '</span><span class="text-sm font-extrabold uppercase md:text-xl">' + months[d.getMonth()] + "</span></div>" +
      logoHtml +
      '<div class="order-3 col-span-2 min-w-0 md:order-2 md:flex-1">' +
      '<div class="mb-2 flex flex-wrap items-center gap-2 text-sm text-muted"><span>' + d.getDate() + "/" + String(d.getMonth() + 1).padStart(2, "0") + "/" + d.getFullYear() + (item.time ? " · " + escapeHtml(item.time) : "") + '</span><span class="badge ' + statusClass + ' uppercase">' + s[1] + "</span></div>" +
      '<h3 class="text-2xl font-semibold uppercase leading-tight text-muted md:text-3xl">' + escapeHtml(item.title) + "</h3>" +
      '<a class="mt-2 inline-flex items-center gap-1 text-sm font-medium text-muted underline-offset-2 hover:underline" href="' + mapsUrl(item) + '" target="_blank" rel="noopener noreferrer">' + pin + "<span>" + escapeHtml(item.place) + " · " + escapeHtml(item.city) + "</span></a>" +
      '<div class="mt-3 flex flex-wrap gap-2">' + projectChip + recordsChip + audience + "</div></div></article>";
  }
  function render() {
    var term = plain(q.value.trim());
    var items = events.filter(function (item) {
      var hay = plain((item.title || "") + " " + (item.place || "") + " " + (item.city || ""));
      if (term && hay.indexOf(term) === -1) return false;
      if (month.value && monthKey(item.date) !== month.value) return false;
      if (city.value && item.city !== city.value) return false;
      return true;
    });
    items.sort(function (a, b) {
      var diff = parse(a.date) - parse(b.date);
      return order.value === "desc" ? -diff : diff;
    });
    list.innerHTML = items.map(card).join("");
    empty.hidden = !!items.length;
    count.innerHTML = items.length
      ? "Resultados <strong>1 - " + items.length + "</strong> de <strong>" + items.length + "</strong>"
      : "Nenhum resultado";
    updateBadge();
  }
  function updateBadge() {
    if (!badge) return;
    var n = (q.value.trim() ? 1 : 0) + (month.value ? 1 : 0) + (city.value ? 1 : 0);
    badge.textContent = String(n);
    badge.hidden = !n;
  }
  function setOpen(open) {
    if (!phone.matches) {
      panel.classList.remove("hidden");
      return;
    }
    panel.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  [q, month, city, order].forEach(function (field) {
    field.addEventListener("input", render);
    field.addEventListener("change", render);
  });
  root.querySelector("[data-agenda-apply]").addEventListener("click", function () {
    render();
    if (phone.matches) setOpen(false);
  });
  toggle.addEventListener("click", function () { setOpen(panel.classList.contains("hidden")); });
  root.querySelector("[data-agenda-clear]").addEventListener("click", function () {
    q.value = ""; month.value = ""; city.value = ""; order.value = "asc"; render();
  });
  if (phone.addEventListener) {
    phone.addEventListener("change", function () { setOpen(!phone.matches); });
  }
  fillMonths();
  fillCities();
  setOpen(!phone.matches);
  render();
})();
