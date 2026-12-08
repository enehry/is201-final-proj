/* ==========================================================================
   Responsive Navigation Controller: IS 201 AI Content Moderation Ethics Simulator
   Progressive enhancement for mobile drawer navigation (<= 860px)
   ========================================================================== */

(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primaryNav");
  if (!header || !toggle || !nav) return;

  header.classList.add("nav-enhanced");

  function setOpen(open) {
    header.classList.toggle("is-nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    var label = toggle.querySelector(".nav-toggle-label");
    if (label) {
      label.textContent = open ? "Close" : "Menu";
    }
  }

  toggle.addEventListener("click", function () {
    var next = !header.classList.contains("is-nav-open");
    setOpen(next);
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setOpen(false);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && header.classList.contains("is-nav-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", function (e) {
    if (header.classList.contains("is-nav-open") && !header.contains(e.target)) {
      setOpen(false);
    }
  });

  var mq = window.matchMedia ? window.matchMedia("(min-width: 861px)") : null;
  if (mq) {
    var handleMq = function (ev) {
      if (ev.matches) setOpen(false);
    };
    if (mq.addEventListener) {
      mq.addEventListener("change", handleMq);
    } else if (mq.addListener) {
      mq.addListener(handleMq);
    }
  }
})();
