// Small animations. Everything here is decorative: if this file fails to load,
// or the visitor prefers reduced motion, the page shows normally without it.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  root.classList.add("motion"); // set before first paint so content doesn't flash

  var COLORS = ["#b4593c", "#6f7f5e", "#d29a6a"];

  document.addEventListener("DOMContentLoaded", function () {
    blobs();
    squiggles();
    reveals();
    tilt();
    sparkles();
  });

  // 1. Soft watercolor blobs drifting behind the page, nudged by the pointer.
  function blobs() {
    var layer = document.createElement("div");
    layer.className = "blobs";
    layer.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 3; i++) {
      var b = document.createElement("span");
      layer.appendChild(b);
    }
    document.body.prepend(layer);

    var tx = 0,
      ty = 0,
      x = 0,
      y = 0;
    window.addEventListener("pointermove", function (e) {
      tx = (e.clientX / window.innerWidth - 0.5) * 30;
      ty = (e.clientY / window.innerHeight - 0.5) * 30;
    });
    (function frame() {
      x += (tx - x) * 0.04;
      y += (ty - y) * 0.04;
      layer.style.transform = "translate(" + x.toFixed(2) + "px," + y.toFixed(2) + "px)";
      requestAnimationFrame(frame);
    })();
  }

  // 2. The squiggle underline draws itself in, like a pen stroke.
  function squiggles() {
    document.querySelectorAll(".squiggle").forEach(function (el) {
      var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 120 10");
      svg.setAttribute("preserveAspectRatio", "none");
      svg.setAttribute("aria-hidden", "true");
      svg.classList.add("squiggle-svg");
      var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M2 6 Q 15 1 30 5 T 60 5 T 90 5 T 118 4");
      path.setAttribute("pathLength", "1");
      svg.appendChild(path);
      el.appendChild(svg);
    });
  }

  // 3. Elements fade and rise into place as they scroll into view, with a stagger.
  function reveals() {
    var groups = [
      ".hero > *",
      ".post-header > *, .ornament",
      ".page-header > *",
      ".about-grid > *",
      ".facts > li",
      ".gallery > .card",
      ".more",
      ".section-title",
      ".cards > .card",
      ".posts > li",
      ".about > p",
      ".prose > *",
    ];
    groups.forEach(function (sel) {
      var items = document.querySelectorAll(sel);
      items.forEach(function (el, i) {
        el.classList.add("reveal");
        el.style.setProperty("--d", Math.min(i, 8) * 80 + "ms");
      });
    });

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("in");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      io.observe(el);
    });
  }

  // 4. Cards tilt gently toward the pointer, like a card held in your hand.
  function tilt() {
    if (!window.matchMedia("(hover: hover)").matches) return;
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", (px * 7).toFixed(2) + "deg");
        card.style.setProperty("--rx", (-py * 7).toFixed(2) + "deg");
        card.style.setProperty("--gx", ((px + 0.5) * 100).toFixed(1) + "%");
        card.style.setProperty("--gy", ((py + 0.5) * 100).toFixed(1) + "%");
      });
      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  // 5. A little burst of ✦ stars wherever you click.
  function sparkles() {
    document.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      var n = 7;
      for (var i = 0; i < n; i++) {
        var s = document.createElement("span");
        s.className = "spark";
        s.textContent = i % 3 === 0 ? "✦" : "•";
        s.setAttribute("aria-hidden", "true");
        var angle = (Math.PI * 2 * i) / n + Math.random() * 0.6;
        var dist = 28 + Math.random() * 26;
        s.style.left = e.clientX + "px";
        s.style.top = e.clientY + "px";
        s.style.color = COLORS[i % COLORS.length];
        s.style.setProperty("--dx", Math.cos(angle) * dist + "px");
        s.style.setProperty("--dy", Math.sin(angle) * dist + "px");
        s.style.setProperty("--rot", (Math.random() * 180 - 90).toFixed(0) + "deg");
        document.body.appendChild(s);
        s.addEventListener("animationend", function () {
          this.remove();
        });
      }
    });
  }
})();
