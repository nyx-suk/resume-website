/* ==========================================================================
   Vanilla JavaScript Interactions
   - Mobile navigation menu toggle (with Escape key support)
   - Print / Save as PDF button on resume.html
   - Footer copyright year
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile navigation toggle
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("primary-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.textContent = isOpen ? "Close" : "Menu";
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.textContent = "Menu";
        navToggle.focus();
      }
    });
  }

  // 2. Print / Save as PDF button on resume.html
  var printBtn = document.getElementById("print-resume-btn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  // 3. Keep footer year up to date
  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
