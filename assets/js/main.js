/* Midland Physiotherapy — shared demo JS
   Mobile nav toggle + scroll reveal (with already-in-viewport check). */

(function () {
  "use strict";

  /* Mobile nav toggle */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Scroll reveal.
     Standing rule (AGENTS.md §4): before observing, check each element's
     getBoundingClientRect() and immediately mark anything already in the
     viewport as visible — IntersectionObserver alone leaves above-the-fold
     content invisible on first paint. */
  var reveals = Array.prototype.slice.call(
    document.querySelectorAll("[data-reveal]")
  );
  if (!reveals.length) return;

  var reduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
  );

  var vh = window.innerHeight || document.documentElement.clientHeight;
  reveals.forEach(function (el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < vh && rect.bottom > 0) {
      el.classList.add("is-visible"); /* already on screen at load */
    } else {
      observer.observe(el);
    }
  });
})();
