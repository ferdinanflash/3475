/* State 3475 opening animation — same single-timeout lifecycle as Reservation. */
(function () {
  'use strict';
  function initOpening() {
    var intro = document.getElementById('svs-opening');
    if (!intro) {
      document.body.classList.add('intro-complete');
      document.dispatchEvent(new CustomEvent('state3475-intro-complete'));
      return;
    }
    window.setTimeout(function () {
      intro.classList.add('is-finished');
      intro.style.opacity = '0';
      intro.style.visibility = 'hidden';
      intro.style.pointerEvents = 'none';
      document.body.classList.add('intro-complete');
      document.dispatchEvent(new CustomEvent('state3475-intro-complete'));
    }, 2500);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOpening, { once: true });
  } else {
    initOpening();
  }
})();
