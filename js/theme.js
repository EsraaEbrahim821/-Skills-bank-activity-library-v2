/**
 * Theme toggle behaviour, shared by index.html and activity.html.
 * The initial theme (system preference or saved choice) is applied by a
 * small inline script in <head> before paint, to avoid a flash of the
 * wrong theme. This file only wires up the visible toggle button.
 */
(function () {
  "use strict";

  function initThemeToggle() {
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;

    function currentTheme() {
      return document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    }

    function updateLabel() {
      const theme = currentTheme();
      const next = theme === "dark" ? "light" : "dark";
      toggle.setAttribute("aria-label", "Switch to " + next + " mode");
      toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }

    toggle.addEventListener("click", function () {
      const next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem("skillsbank-theme", next);
      } catch (err) {
        /* localStorage unavailable — theme still applies for this session */
      }
      updateLabel();
    });

    updateLabel();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initThemeToggle);
  } else {
    initThemeToggle();
  }
})();
