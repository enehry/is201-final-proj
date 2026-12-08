/* ==========================================================================
   Theme Controller: IS 201 AI Content Moderation Ethics Simulator
   Light / VS Code Dark+ theme switcher with localStorage persistence
   Loaded in <head> so data-theme applies synchronously before first paint
   ========================================================================== */

(function () {
  var STORAGE_KEY = "is201-theme";
  var root = document.documentElement;

  function getSavedTheme() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {
      /* Ignore storage access restrictions */
    }
    return null;
  }

  function getPreferredTheme() {
    var saved = getSavedTheme();
    if (saved) return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function syncToggleButtons(theme) {
    var isDark = theme === "dark";
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.title = isDark ? "Switch to light mode" : "Switch to VS Code dark mode";
      var label = btn.querySelector(".theme-toggle-label");
      if (label) {
        label.textContent = isDark ? "Light" : "Dark";
      }
    });
  }

  function applyTheme(theme, persist) {
    var normalized = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", normalized);
    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, normalized);
      } catch (e) {
        /* Ignore storage access restrictions */
      }
    }
    syncToggleButtons(normalized);
  }

  // Apply synchronously before first paint to prevent theme flash
  applyTheme(getPreferredTheme(), false);

  function bindControls() {
    syncToggleButtons(root.getAttribute("data-theme") || getPreferredTheme());

    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
        applyTheme(current === "dark" ? "light" : "dark", true);
      });
    });

    if (window.matchMedia) {
      var colorMq = window.matchMedia("(prefers-color-scheme: dark)");
      var handleSystemChange = function (ev) {
        if (getSavedTheme()) return;
        applyTheme(ev.matches ? "dark" : "light", false);
      };
      if (colorMq.addEventListener) {
        colorMq.addEventListener("change", handleSystemChange);
      } else if (colorMq.addListener) {
        colorMq.addListener(handleSystemChange);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindControls);
  } else {
    bindControls();
  }
})();
