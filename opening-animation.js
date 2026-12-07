/* STATE 3475 — single-owner opening animation.
   Static overlay markup is in index.html (same reliable pattern as reservation).
   This script only animates and dismisses that one overlay; it never creates a second intro.
*/
(function () {
  "use strict";
  const OVERLAY_ID = "state-3475-opening";
  const START_FLAG = "__state3475OpeningStarted";
  if (window[START_FLAG]) return;
  window[START_FLAG] = true;

  function initOpening() {
    const overlay = document.getElementById(OVERLAY_ID);
    if (!overlay) {
      document.body.classList.add("intro-complete");
      document.dispatchEvent(new CustomEvent("state3475-intro-complete"));
      return;
    }

    // Remove any duplicate left by an older cached build; keep the canonical static node.
    document.querySelectorAll("#" + OVERLAY_ID).forEach((node, index) => {
      if (index > 0) node.remove();
    });

    const particles = overlay.querySelector(".s3475-particles");
    if (particles && !particles.childElementCount) {
      const reduceMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduceMotion) {
        for (let i = 0; i < 28; i++) {
          const particle = document.createElement("span");
          particle.className = "s3475-particle";
          particle.style.left = (45 + Math.random() * 10) + "%";
          particle.style.top = (45 + Math.random() * 10) + "%";
          particle.style.setProperty("--dx", ((Math.random() - .5) * 70) + "vw");
          particle.style.setProperty("--dy", ((Math.random() - .5) * 70) + "vh");
          particle.style.animationDelay = (Math.random() * .55) + "s";
          particles.appendChild(particle);
        }
      }
    }

    const reduceMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Slightly slower and more readable than the previous intro, without holding the page too long.
    window.setTimeout(function () {
      overlay.classList.add("is-hidden");
      document.body.classList.add("intro-complete");
      document.dispatchEvent(new CustomEvent("state3475-intro-complete"));
      window.setTimeout(() => overlay.remove(), 800);
    }, reduceMotion ? 650 : 3600);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initOpening, { once: true });
  } else {
    initOpening();
  }
})();