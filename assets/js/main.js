// AB Automobiles - site interactions
(function () {
  var PHONE = "918917789115";

  // Sticky header shadow
  var header = document.querySelector(".header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
  }

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Counters
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var done = false;
    var run = function () {
      if (done) return; done = true;
      var start = null;
      var step = function (t) {
        if (!start) start = t;
        var p = Math.min((t - start) / 1600, 1);
        el.innerHTML = Math.floor(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN") + "<em>" + suffix + "</em>";
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en, obs) {
        if (en[0].isIntersecting) { run(); obs.disconnect(); }
      }).observe(el);
    } else { run(); }
  });

  // Services page: highlight active pill while scrolling
  var pills = document.querySelectorAll(".svc-nav a");
  if (pills.length && "IntersectionObserver" in window) {
    var map = {};
    pills.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          pills.forEach(function (a) { a.classList.remove("active"); });
          var a = map[e.target.id];
          if (a) { a.classList.add("active"); a.scrollIntoView({ block: "nearest", inline: "center" }); }
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".svc-detail[id]").forEach(function (s) { so.observe(s); });
  }

  // Gallery filter + lightbox
  var filterBtns = document.querySelectorAll(".filters button");
  filterBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      filterBtns.forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      var f = b.getAttribute("data-filter");
      document.querySelectorAll(".g-item").forEach(function (g) {
        g.classList.toggle("hide", f !== "all" && g.getAttribute("data-cat") !== f);
      });
    });
  });
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img");
    document.querySelectorAll(".g-item").forEach(function (g) {
      g.addEventListener("click", function () {
        var img = g.querySelector("img");
        lbImg.src = img.src; lbImg.alt = img.alt;
        lb.classList.add("open");
      });
    });
    var close = function () { lb.classList.remove("open"); };
    lb.addEventListener("click", function (e) { if (e.target !== lbImg) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  // Booking form -> WhatsApp message (no backend needed)
  var form = document.getElementById("booking-form");
  if (form) {
    var params = new URLSearchParams(location.search);
    var pre = params.get("service");
    if (pre && form.service) {
      Array.prototype.forEach.call(form.service.options, function (o) { if (o.value === pre) o.selected = true; });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var msg = "Hello AB Automobiles, I want to book a service.%0A%0A" +
        "*Name:* " + encodeURIComponent(d.get("name") || "") + "%0A" +
        "*Phone:* " + encodeURIComponent(d.get("phone") || "") + "%0A" +
        "*Car:* " + encodeURIComponent(d.get("car") || "") + "%0A" +
        "*Service:* " + encodeURIComponent(d.get("service") || "") + "%0A" +
        "*Preferred date:* " + encodeURIComponent(d.get("date") || "") + "%0A" +
        "*Details:* " + encodeURIComponent(d.get("message") || "");
      window.open("https://wa.me/" + PHONE + "?text=" + msg, "_blank");
    });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
