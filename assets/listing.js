/* Product listing behaviour: accordions, live filtering, sorting, chips, empty state.
   Filtering is real — the empty state is reachable by narrowing the filters. */
(function () {
  "use strict";

  var grid   = document.getElementById("grid");
  var cards  = [].slice.call(grid.querySelectorAll(".pcard"));
  var empty  = document.getElementById("empty");
  var pager  = document.getElementById("pager");
  var shown  = document.getElementById("shown");
  var chips  = document.getElementById("chips");
  var chipbar= document.getElementById("chipbar");
  var price  = document.getElementById("price");
  var priceOut = document.getElementById("price-out");
  var order  = cards.map(function (c) { return c; });   // original "recommended" order

  /* accordions are handled by the shared script in ddgrab.js */

  /* ---------------- filter state ---------------- */
  function activeFilters() {
    var f = { cat: [], brand: [], disc: [], rate: [], colour: [], toggles: [] };
    document.querySelectorAll(".js-f:checked").forEach(function (i) {
      var k = i.dataset.k;
      if (k === "cat" || k === "brand" || k === "disc" || k === "rate") f[k].push(i.dataset.v);
      else f.toggles.push({ k: k, label: i.dataset.label });
    });
    document.querySelectorAll(".js-colour[aria-pressed='true']").forEach(function (b) {
      f.colour.push(b.dataset.label.toLowerCase());
    });
    return f;
  }

  function money(n) { return "₹" + Number(n).toLocaleString("en-IN"); }

  function apply() {
    var f = activeFilters();
    var max = Number(price.value);
    var visible = 0;

    cards.forEach(function (c) {
      var d = c.dataset;
      var ok = true;
      if (f.cat.length   && f.cat.indexOf(d.ckey) === -1) ok = false;
      if (f.brand.length && f.brand.indexOf(d.brand) === -1) ok = false;
      if (f.disc.length  && Number(d.disc) < Math.min.apply(null, f.disc.map(Number))) ok = false;
      if (f.rate.length  && Number(d.rate) < Math.min.apply(null, f.rate.map(Number))) ok = false;
      if (f.colour.length) {
        var cols = d.colours.split(",");
        if (!f.colour.some(function (x) { return cols.indexOf(x) > -1; })) ok = false;
      }
      if (Number(d.value) > max) ok = false;

      c.hidden = !ok;
      if (ok) visible++;
    });

    shown.textContent = visible;
    empty.hidden = visible !== 0;
    grid.hidden = visible === 0;
    pager.hidden = visible === 0;
    renderChips(f, max);
  }

  /* ---------------- chips ---------------- */
  function renderChips(f, max) {
    chips.innerHTML = "";
    var items = [];

    document.querySelectorAll(".js-f:checked").forEach(function (i) {
      items.push({ label: i.dataset.label, clear: function () { i.checked = false; } });
    });
    document.querySelectorAll(".js-colour[aria-pressed='true']").forEach(function (b) {
      items.push({ label: b.dataset.label, clear: function () { b.setAttribute("aria-pressed", "false"); } });
    });
    if (max < Number(price.max)) {
      items.push({ label: "Under " + money(max), clear: function () { price.value = price.max; priceOut.textContent = money(price.max); } });
    }

    items.forEach(function (it) {
      var el = document.createElement("span");
      el.className = "chip";
      el.innerHTML = '<span></span><button type="button" aria-label="Remove filter">' +
        '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><use href="#i-close"/></svg></button>';
      el.firstChild.textContent = it.label;
      el.querySelector("button").addEventListener("click", function () { it.clear(); apply(); });
      chips.appendChild(el);
    });

    chipbar.hidden = items.length === 0;
  }

  /* ---------------- inputs ---------------- */
  document.querySelectorAll(".js-f").forEach(function (i) { i.addEventListener("change", apply); });
  document.querySelectorAll(".js-colour").forEach(function (b) {
    b.addEventListener("click", function () {
      b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
      apply();
    });
  });
  price.addEventListener("input", function () { priceOut.textContent = money(price.value); apply(); });

  function clearAll() {
    document.querySelectorAll(".js-f").forEach(function (i) { i.checked = false; });
    document.querySelectorAll(".js-colour").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
    price.value = price.max;
    priceOut.textContent = money(price.max);
    apply();
  }
  document.getElementById("clear-all").addEventListener("click", clearAll);
  document.querySelectorAll(".js-clear").forEach(function (b) { b.addEventListener("click", clearAll); });

  /* ---------------- sort ---------------- */
  var sortBtn = document.getElementById("sort-btn");
  var sortMenu = document.getElementById("sort-menu");
  var sortLabel = document.getElementById("sort-label");

  function openSort(open) {
    sortMenu.hidden = !open;
    sortBtn.setAttribute("aria-expanded", String(open));
  }
  sortBtn.addEventListener("click", function (e) { e.stopPropagation(); openSort(sortMenu.hidden); });
  document.addEventListener("click", function () { openSort(false); });
  sortMenu.addEventListener("click", function (e) { e.stopPropagation(); });

  function choose(li) {
    sortMenu.querySelectorAll("[role=option]").forEach(function (o) { o.setAttribute("aria-selected", "false"); });
    li.setAttribute("aria-selected", "true");
    sortLabel.textContent = li.textContent.trim();
    sortBy(li.dataset.sort);
    openSort(false);
    sortBtn.focus();
  }
  sortMenu.querySelectorAll("[role=option]").forEach(function (li) {
    li.addEventListener("click", function () { choose(li); });
    li.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(li); }
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !sortMenu.hidden) { openSort(false); sortBtn.focus(); }
  });

  function sortBy(mode) {
    var list = order.slice();
    if (mode === "asc")          list.sort(function (a, b) { return a.dataset.value - b.dataset.value; });
    else if (mode === "desc")    list.sort(function (a, b) { return b.dataset.value - a.dataset.value; });
    else if (mode === "rated")   list.sort(function (a, b) { return b.dataset.rate - a.dataset.rate; });
    else if (mode === "bestselling") list.sort(function (a, b) { return b.dataset.sold - a.dataset.sold; });
    else if (mode === "newest" || mode === "arrivals") list.reverse();
    list.forEach(function (c) { grid.appendChild(c); });
  }

  /* ---------------- view toggle ---------------- */
  var vg = document.getElementById("v-grid"), vl = document.getElementById("v-list");
  function setView(list) {
    grid.classList.toggle("list-view", list);
    vg.setAttribute("aria-pressed", String(!list));
    vl.setAttribute("aria-pressed", String(list));
    [[vg, !list], [vl, list]].forEach(function (p) {
      p[0].classList.toggle("bg-ink", p[1]);
      p[0].classList.toggle("text-white", p[1]);
      p[0].classList.toggle("text-ink-soft", !p[1]);
    });
  }
  vg.addEventListener("click", function () { setView(false); });
  vl.addEventListener("click", function () { setView(true); });

  /* ---------------- mobile filter drawer ---------------- */
  var filters = document.getElementById("filters");
  var fopen = document.getElementById("fopen");
  var fclose = document.getElementById("fclose");
  function drawer(open) {
    filters.classList.toggle("filters-open", open);
    filters.classList.toggle("hidden", !open);
    fopen.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) fclose.focus(); else fopen.focus();
  }
  fopen.addEventListener("click", function () { drawer(true); });
  fclose.addEventListener("click", function () { drawer(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && filters.classList.contains("filters-open")) drawer(false);
  });

  apply();
})();
