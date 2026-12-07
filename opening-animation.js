/* State 3475 intro: one start point, one dismissal timer, one overlay. */
(function () {
  'use strict';
  var initialized = false;

  function initOpening() {
    if (initialized) return;
    initialized = true;

    var intro = document.getElementById('svs-opening');
    if (!intro) {
      document.body.classList.add('intro-complete');
      document.dispatchEvent(new CustomEvent('state3475-intro-complete'));
      return;
    }

    // Start all entrance effects together after the document has been parsed.
    document.body.classList.add('intro-started');

    // Keep the intro readable; JS alone owns its lifetime and dismissal.
    window.setTimeout(function () {
      intro.classList.add('is-finished');
      document.body.classList.remove('intro-started');
      document.body.classList.add('intro-complete');
      document.dispatchEvent(new CustomEvent('state3475-intro-complete'));
    }, 3500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOpening, { once: true });
  } else {
    initOpening();
  }
})();
