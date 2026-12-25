// Lightweight interactive enhancements compatible with MkDocs Material instant navigation
(function () {
  var typerTimer = null;

  function initRoleTyper() {
    var target = document.getElementById("ys-typed-role");
    if (!target) return;

    if (typerTimer) {
      clearTimeout(typerTimer);
      typerTimer = null;
    }

    var roles = [
      "DevOps Engineer",
      "Cloud Enthusiast",
      "Infrastructure Automator",
      "Kubernetes & Docker Builder",
      "AI / RAG Explorer"
    ];

    var prefersReduced = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      target.textContent = roles[0];
      return;
    }

    var roleIndex = 0;
    var charIndex = roles[0].length;
    var deleting = true;

    function tick() {
      var current = roles[roleIndex];

      if (deleting) {
        charIndex--;
        target.textContent = current.substring(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          typerTimer = setTimeout(tick, 320);
          return;
        }
        typerTimer = setTimeout(tick, 38);
      } else {
        charIndex++;
        target.textContent = current.substring(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          typerTimer = setTimeout(tick, 2000);
          return;
        }
        typerTimer = setTimeout(tick, 68);
      }
    }

    target.textContent = roles[0];
    typerTimer = setTimeout(tick, 1800);
  }

  function initScrollReveal() {
    var items = document.querySelectorAll(".ys-reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    document.documentElement.classList.add("js-reveal-ready");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  function boot() {
    initRoleTyper();
    initScrollReveal();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(boot);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
