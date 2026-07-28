/* Product detail behaviour: gallery, zoom, lightbox, sticky-tab scrollspy,
   variants, quantity, delivery, EMI, bundle and review filtering. */
(function () {
  "use strict";

  var money = function (n) { return "₹" + Number(n).toLocaleString("en-IN"); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- gallery ---------------- */
  var stage = document.getElementById("stage");
  var stageImg = document.getElementById("stage-img");
  var thumbs = [].slice.call(document.querySelectorAll(".js-thumb"));

  thumbs.forEach(function (t) {
    t.addEventListener("click", function () {
      thumbs.forEach(function (o) { o.setAttribute("aria-current", "false"); });
      t.setAttribute("aria-current", "true");
      stageImg.src = t.dataset.full;
      stageImg.alt = t.dataset.alt;
    });
  });

  /* hover zoom follows the pointer */
  stage.addEventListener("mousemove", function (e) {
    if (reduced) return;
    var r = stage.getBoundingClientRect();
    stageImg.style.transformOrigin =
      ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%";
  });
  stage.addEventListener("mouseenter", function () { if (!reduced) stage.classList.add("zoomed"); });
  stage.addEventListener("mouseleave", function () { stage.classList.remove("zoomed"); });

  /* ---------------- lightbox ---------------- */
  var lb = document.getElementById("lb");
  var lbImg = document.getElementById("lb-img");
  var lastFocus = null;

  function openLb() {
    lbImg.src = stageImg.src;
    lbImg.alt = stageImg.alt;
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lb-close").focus();
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  ["lb-open", "lb-open2"].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener("click", openLb);
  });
  document.getElementById("lb-close").addEventListener("click", closeLb);
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });

  function step(dir) {
    var i = thumbs.findIndex(function (t) { return t.getAttribute("aria-current") === "true"; });
    thumbs[(i + dir + thumbs.length) % thumbs.length].click();
    lbImg.src = stageImg.src;
    lbImg.alt = stageImg.alt;
  }
  document.getElementById("lb-prev").addEventListener("click", function () { step(-1); });
  document.getElementById("lb-next").addEventListener("click", function () { step(1); });

  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------------- variants ---------------- */
  function pickGroup(sel, onPick) {
    var els = [].slice.call(document.querySelectorAll(sel));
    els.forEach(function (el) {
      el.addEventListener("click", function () {
        els.forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
        el.setAttribute("aria-pressed", "true");
        if (onPick) onPick(el);
      });
    });
  }
  /* ---------------- price, quantity, EMI ---------------- */
  var unit = 32500, qty = 1;
  var qtyEl = document.getElementById("qty");
  var totalEl = document.getElementById("total");
  var emiEl = document.getElementById("emi");
  var tenure = document.getElementById("tenure");

  function render() {
    qtyEl.textContent = qty;
    totalEl.textContent = money(unit * qty);
    emiEl.textContent = money(Math.round(unit * qty / Number(tenure.value)));
  }
  document.getElementById("q-plus").addEventListener("click", function () { if (qty < 9) { qty++; render(); } });
  document.getElementById("q-minus").addEventListener("click", function () { if (qty > 1) { qty--; render(); } });
  tenure.addEventListener("change", render);
  render();

  pickGroup(".js-swatch", function (el) { document.getElementById("colour-out").textContent = el.dataset.label; });
  pickGroup(".js-mat", function (el) { document.getElementById("mat-out").textContent = el.dataset.label; });
  pickGroup(".js-model", function (el) { unit = Number(el.dataset.price); render(); });

  /* ---------------- delivery checker ---------------- */
  var pin = document.getElementById("pin");
  var pinOut = document.getElementById("pin-out");
  document.getElementById("pin-check").addEventListener("click", function () {
    var v = (pin.value || "").trim();
    var msg;
    if (!/^\d{6}$/.test(v)) {
      msg = "Enter a six-digit pincode to see delivery dates.";
    } else {
      var days = 2 + (Number(v.slice(-1)) % 3);
      var d = new Date();
      d.setDate(d.getDate() + days);
      msg = "Free delivery to " + v + " by " +
        d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }) + ".";
    }
    pinOut.querySelector("span").textContent = msg;
  });

  /* ---------------- bundle ---------------- */
  var bundles = [].slice.call(document.querySelectorAll(".js-bundle"));
  var bTotal = document.getElementById("bundle-total");
  var bSave = document.getElementById("bundle-save");
  function bundle() {
    var sum = bundles.reduce(function (a, b) { return a + (b.checked ? Number(b.dataset.price) : 0); }, 0);
    var save = bundles.filter(function (b) { return b.checked; }).length >= 2 ? 2400 : 0;
    bTotal.textContent = money(Math.max(sum - save, 0));
    bSave.textContent = money(save);
  }
  bundles.forEach(function (b) { b.addEventListener("change", bundle); });
  bundle();

  /* ---------------- review filtering ---------------- */
  var revs = [].slice.call(document.querySelectorAll("#revlist [data-star]"));
  var revNone = document.getElementById("rev-none");
  document.querySelectorAll(".js-rev").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".js-rev").forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      var s = b.dataset.star, n = 0;
      revs.forEach(function (r) {
        var ok = s === "all" || r.dataset.star === s;
        r.hidden = !ok;
        if (ok) n++;
      });
      revNone.hidden = n !== 0;
    });
  });

  /* ---------------- sticky tab scrollspy ---------------- */
  var tabs = [].slice.call(document.querySelectorAll(".ptab"));
  var sections = tabs.map(function (t) { return document.querySelector(t.getAttribute("href")); });

  function spy() {
    var line = window.innerHeight * 0.32;
    var active = 0;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top <= line) active = i;
    });
    tabs.forEach(function (t, i) { t.classList.toggle("active", i === active); });
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(function () { spy(); ticking = false; }); ticking = true; }
  }, { passive: true });
  spy();

  /* ---------------- recently-viewed rail ---------------- */
  var rail = document.getElementById("rv");
  function nudge(dir) {
    rail.scrollBy({ left: dir * (rail.clientWidth * 0.8), behavior: reduced ? "auto" : "smooth" });
  }
  document.getElementById("rv-prev").addEventListener("click", function () { nudge(-1); });
  document.getElementById("rv-next").addEventListener("click", function () { nudge(1); });
})();
