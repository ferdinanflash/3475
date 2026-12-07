/* STATE 3475 — Opening Animation
   Single full animation on each page load; duration adapts for reduced motion.
   Overlay only: does not alter the original page layout.
*/
(function () {
  "use strict";

  const STYLE_ID = "state-3475-opening-style";
  const OVERLAY_ID = "state-3475-opening";
  const START_FLAG = "__state3475OpeningStarted";
  if (window[START_FLAG]) return;
  window[START_FLAG] = true;

  function addStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${OVERLAY_ID}{
        position:fixed; inset:0; z-index:2147483647;
        display:flex; align-items:center; justify-content:center;
        overflow:hidden; background:#070707;
        opacity:1; visibility:visible;
        transition:opacity .8s ease, visibility .8s ease;
      }
      #${OVERLAY_ID}.is-hidden{opacity:0;visibility:hidden;pointer-events:none}
      #${OVERLAY_ID} .s3475-glow{
        position:absolute;width:260px;height:260px;border-radius:50%;
        background:radial-gradient(circle,rgba(255,164,45,.28) 0%,rgba(255,102,0,.12) 32%,transparent 70%);
        filter:blur(10px);animation:s3475Pulse 1.7s ease-in-out infinite;
      }
      #${OVERLAY_ID} .s3475-ring{
        position:absolute;width:170px;height:170px;border-radius:50%;
        border:1px solid rgba(255,170,60,.5);
        box-shadow:0 0 30px rgba(255,125,20,.22),inset 0 0 25px rgba(255,125,20,.08);
        animation:s3475Ring 2.2s cubic-bezier(.2,.7,.2,1) forwards;
      }
      #${OVERLAY_ID} .s3475-content{
        position:relative;text-align:center;color:#fff;
        font-family:Arial,Helvetica,sans-serif;
        animation:s3475Content 1.65s cubic-bezier(.2,.75,.2,1) both;
      }
      #${OVERLAY_ID} .s3475-number{
        margin:0; font-size:clamp(64px,16vw,150px); line-height:.85;
        font-weight:900; letter-spacing:.06em;
        color:#fff;
        text-shadow:0 0 7px #fff,0 0 22px rgba(255,174,64,.95),0 0 55px rgba(255,91,0,.75);
      }
      #${OVERLAY_ID} .s3475-title{
        margin-top:18px;font-size:clamp(20px,4vw,38px);
        font-weight:800;letter-spacing:.34em;
        text-indent:.34em;color:#f6f6f6;
        text-shadow:0 0 16px rgba(255,145,40,.65);
      }
      #${OVERLAY_ID} .s3475-holiday{display:none;margin-top:12px;color:#e7cf99;font-size:clamp(10px,2vw,14px);font-weight:700;letter-spacing:.24em;text-shadow:0 0 14px rgba(193,52,65,.5)}
      body.christmas-theme #${OVERLAY_ID} .s3475-holiday{display:block}
      #${OVERLAY_ID} .s3475-line{
        width:0;height:2px;margin:20px auto 0;
        background:linear-gradient(90deg,transparent,#ff9b32,transparent);
        box-shadow:0 0 12px rgba(255,130,20,.8);
        animation:s3475Line 1.35s .35s ease forwards;
      }
      #${OVERLAY_ID} .s3475-particles{position:absolute;inset:0;pointer-events:none}
      #${OVERLAY_ID} .s3475-particle{
        position:absolute;width:3px;height:3px;border-radius:50%;
        background:#ffb24a;box-shadow:0 0 8px #ff7a00;
        animation:s3475Particle 1.8s ease-out forwards;
      }
      @keyframes s3475Pulse{50%{transform:scale(1.18);opacity:.8}}
      @keyframes s3475Ring{0%{transform:scale(.25);opacity:0}35%{opacity:1}100%{transform:scale(1.45);opacity:0}}
      @keyframes s3475Content{0%{opacity:0;transform:scale(.72) translateY(10px);filter:blur(7px)}45%{opacity:1;filter:blur(0)}100%{transform:scale(1);opacity:1}}
      @keyframes s3475Line{to{width:min(360px,58vw)}}
      @keyframes s3475Particle{0%{transform:translate(0,0) scale(.4);opacity:0}20%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(0);opacity:0}}
      @media (prefers-reduced-motion:reduce){
        #${OVERLAY_ID} .s3475-content,#${OVERLAY_ID} .s3475-glow,#${OVERLAY_ID} .s3475-ring,#${OVERLAY_ID} .s3475-line{animation:none}
        #${OVERLAY_ID} .s3475-number,#${OVERLAY_ID} .s3475-title{opacity:1}
      }
    `;
    document.head.appendChild(style);
  }

  function createOverlay(duration) {
    // Remove any stale/duplicate intro overlay left by an older cached script.
    document.querySelectorAll(`[id="${OVERLAY_ID}"]`).forEach(node => node.remove());

    const overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    overlay.setAttribute("aria-label", "STATE 3475");
    overlay.innerHTML = `
      <div class="s3475-glow"></div>
      <div class="s3475-ring"></div>
      <div class="s3475-particles"></div>
      <div class="s3475-content">
        <div class="s3475-number">3475</div>
        <div class="s3475-title">STATE 3475</div>\n        <div class="s3475-holiday">✦ &nbsp; MERRY CHRISTMAS &nbsp; ✦</div>
        <div class="s3475-line"></div>
      </div>
    `;

    const particles = overlay.querySelector(".s3475-particles");
    for (let i = 0; i < 28; i++) {
      const p = document.createElement("span");
      p.className = "s3475-particle";
      p.style.left = (45 + Math.random() * 10) + "%";
      p.style.top = (45 + Math.random() * 10) + "%";
      p.style.setProperty("--dx", ((Math.random() - .5) * 70) + "vw");
      p.style.setProperty("--dy", ((Math.random() - .5) * 70) + "vh");
      p.style.animationDelay = (Math.random() * .55) + "s";
      particles.appendChild(p);
    }

    document.body.appendChild(overlay);

    // One intro per page load. Keep the full branded sequence long enough to be seen.
    window.setTimeout(function () {
      overlay.classList.add("is-hidden");
      window.setTimeout(function () {
        overlay.remove();
      }, 850);
    }, duration);
  }

  function start() {
    addStyle();
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Show once per tab session. A refresh/re-render must never replay the intro.
    try {
      if (sessionStorage.getItem('state3475OpeningSeen') === '1') return;
      sessionStorage.setItem('state3475OpeningSeen', '1');
    } catch (e) {
      // The in-memory singleton still prevents duplicate executions in this document.
    }
    createOverlay(reduceMotion ? 900 : 5600);
  }

  // Start synchronously as soon as body exists, before the rest of the UI paints.
  if (document.body) {
    start();
  } else {
    document.addEventListener("DOMContentLoaded", start, {once:true});
  }
})();
