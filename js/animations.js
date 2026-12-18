/* ==========================================================================
   jQuery Animations
   - Smooth slideToggle on project detail panels (resume.html)
   - Expand / Collapse All project details (resume.html)
   - Subtle staggered section reveal on page load
   All animations respect prefers-reduced-motion and degrade cleanly.
   ========================================================================== */

(function () {
  if (typeof window.jQuery === "undefined") {
    return;
  }

  var $ = window.jQuery;
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  $(function () {
    // 1. Subtle staggered reveal on sections (skipped when reduced motion is enabled)
    if (!prefersReducedMotion) {
      var $sections = $(".reveal-section");
      if ($sections.length > 0) {
        $("body").addClass("js-reveal-ready");
        $sections.each(function (index) {
          var $section = $(this);
          window.setTimeout(function () {
            $section.addClass("is-visible");
          }, index * 80);
        });
      }
    }

    // 2. Individual project detail toggle (resume.html)
    $(".toggle-details").on("click", function () {
      var $button = $(this);
      var $panel = $button.closest(".project-entry").find(".details-panel");
      var isExpanded = $button.attr("aria-expanded") === "true";

      $button.attr("aria-expanded", String(!isExpanded));
      $button.text(isExpanded ? "Show details" : "Hide details");

      if (prefersReducedMotion) {
        $panel.toggle(!isExpanded);
      } else {
        $panel.stop(true, true).slideToggle(200);
      }
    });

    // 3. Expand / Collapse All project details button (resume.html)
    $("#toggle-all-details").on("click", function () {
      var $masterBtn = $(this);
      var shouldCollapse = $masterBtn.attr("aria-expanded") === "true";
      var $panels = $(".project-entry .details-panel");
      var $itemButtons = $(".project-entry .toggle-details");

      $masterBtn.attr("aria-expanded", String(!shouldCollapse));
      $masterBtn.text(shouldCollapse ? "Expand Details" : "Collapse Details");

      $itemButtons.attr("aria-expanded", String(!shouldCollapse));
      $itemButtons.text(shouldCollapse ? "Show details" : "Hide details");

      if (prefersReducedMotion) {
        $panels.toggle(!shouldCollapse);
      } else if (shouldCollapse) {
        $panels.stop(true, true).slideUp(200);
      } else {
        $panels.stop(true, true).slideDown(200);
      }
    });
  });
})();
