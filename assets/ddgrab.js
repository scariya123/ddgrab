(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- scroll reveal + staggered children ---------- */
  var targets = document.querySelectorAll("[data-reveal]");
  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    Array.prototype.forEach.call(group.querySelectorAll("[data-reveal]"), function (el, i) {
      el.style.transitionDelay = Math.min(i * 70, 490) + "ms";
    });
  });

  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add("in"); });
  }

  /* ---------- header: glass on scroll + hero parallax ---------- */
  var hdr = document.getElementById("hdr");
  var heroImg = document.getElementById("heroImg");
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset;
    hdr.classList.toggle("scrolled", y > 12);
    if (heroImg && !reduced && y < window.innerHeight * 1.2) {
      heroImg.style.transform = "translate3d(0," + (y * 0.16) + "px,0)";
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var mnav = document.getElementById("mnav"),
      scrim = document.getElementById("scrim"),
      mopen = document.getElementById("mopen"),
      mclose = document.getElementById("mclose");

  function setMenu(open) {
    mnav.classList.toggle("open", open);
    mnav.inert = !open;
    scrim.style.opacity = open ? "1" : "0";
    scrim.style.pointerEvents = open ? "auto" : "none";
    mopen.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) { mclose.focus(); } else { mopen.focus(); }
  }
  mopen.addEventListener("click", function () { setMenu(true); });
  mclose.addEventListener("click", function () { setMenu(false); });
  scrim.addEventListener("click", function () { setMenu(false); });
  mnav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });


  /* ---------- accordions (filters, FAQ, spec groups) ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".js-acc");
    if (!b) return;
    b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") === "true" ? "false" : "true");
  });

  /* ---------- wishlist / compare toggles ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest(".js-wish, .js-comp");
    if (!t) return;
    e.preventDefault();
    t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") === "true" ? "false" : "true");
  });

  /* ---------- quick view ---------- */
  var qv = document.getElementById("qv"), lastFocus = null;

  function openQV(card) {
    var d = card.dataset;
    document.getElementById("qv-img").src = d.img;
    document.getElementById("qv-img").alt = d.name;
    document.getElementById("qv-cat").textContent = d.cat;
    document.getElementById("qv-name").textContent = d.name;
    document.getElementById("qv-desc").textContent = d.desc;
    document.getElementById("qv-rating").textContent = d.rating;
    document.getElementById("qv-count").textContent = "(" + d.count + ")";
    document.getElementById("qv-price").innerHTML = d.price;
    document.getElementById("qv-was").innerHTML = d.was || "";
    lastFocus = document.activeElement;
    qv.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("qv-close").focus();
  }
  function closeQV() {
    qv.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".js-qv");
    if (b) { e.preventDefault(); openQV(b.closest("[data-name]")); return; }
    if (e.target.closest("#qv-close") || e.target.id === "qv-backdrop") closeQV();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!qv.hidden) closeQV();
    else if (mnav.classList.contains("open")) setMenu(false);
  });

  /* keep tab focus inside the open dialog */
  qv.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var f = qv.querySelectorAll("a[href], button, input");
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
})();
