/* ============================================================
   abc-fix.js — ABC page sound + animation fix
   - Plays recorded voice clips from the "audio" folder instead of
     Chrome's built-in voice (which can hang on Mac and go silent).
   - Animates the picture, big letter and button on every tap.
   Load it LAST on abc.html (after script.js and fun.js).
   ============================================================ */
(function () {
  const AUDIO_FOLDER = "audio/";

  function muted() {
    try { return localStorage.getItem("muted") === "yes"; } catch (e) { return false; }
  }

  /* ---------- 1. Recorded voice clips ---------- */
  const player = new Audio();
  player.preload = "auto";

  // Turn what the page wants to say into the matching clip file name.
  function clipFor(text) {
    let m;
    if ((m = /^([A-Z])\. \1 is for /.exec(text))) return m[1].toLowerCase();           // "B. B is for Butterfly"
    if ((m = /^Can you find the letter ([A-Z])/.exec(text))) return "find-" + m[1].toLowerCase();
    if ((m = /^That's ([A-Z])\. Try again/.exec(text))) return "wrong-" + m[1].toLowerCase();
    if (/^Yes! Great job/.test(text)) return "yes";
    return null;
  }

  // Backup: Chrome's own voice, for anything without a clip.
  function speakWithBrowser(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.resume();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.85;
    u.pitch = 1.3;
    window._abcUtterance = u;
    setTimeout(() => speechSynthesis.speak(u), 80);
  }

  window.say = function (text) {
    if (muted()) return;
    const clip = clipFor(text);
    if (!clip) return window.sayRecorded ? window.sayRecorded(text) : speakWithBrowser(text);
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    player.pause();
    player.src = AUDIO_FOLDER + clip + ".mp3";
    player.currentTime = 0;
    player.play().catch(() => (window.sayRecorded ? window.sayRecorded(text) : speakWithBrowser(text)));
  };

  /* ---------- 2. Animation styles ---------- */
  const css = document.createElement("style");
  css.textContent = `
    @keyframes abc-pic-bounce {
      0%   { transform: scale(.2) rotate(-25deg); opacity: 0; }
      45%  { transform: scale(1.35) rotate(10deg); opacity: 1; }
      65%  { transform: scale(.9) rotate(-6deg); }
      80%  { transform: scale(1.1) rotate(3deg) translateY(-10px); }
      100% { transform: scale(1) rotate(0) translateY(0); }
    }
    @keyframes abc-letter-pop {
      0%   { transform: scale(.5); opacity: 0; }
      60%  { transform: scale(1.2); opacity: 1; }
      100% { transform: scale(1); }
    }
    @keyframes abc-btn-squish {
      0% { transform: scale(1); } 40% { transform: scale(.85); } 100% { transform: scale(1); }
    }
    #big-pic.abc-anim    { display: inline-block; animation: abc-pic-bounce .9s cubic-bezier(.3,1.4,.5,1) both; }
    #big-letter.abc-anim { display: inline-block; animation: abc-letter-pop .5s ease-out both; }
    #big-word.abc-anim   { animation: abc-letter-pop .6s ease-out .1s both; }
    #abc-grid .letter.abc-anim { animation: abc-btn-squish .3s ease-out; }
  `;
  document.head.appendChild(css);

  function replay(el) {
    if (!el) return;
    el.classList.remove("abc-anim");
    void el.offsetWidth; // restarts the animation
    el.classList.add("abc-anim");
  }

  /* ---------- 3. Hook up the letter buttons ---------- */
  function hook() {
    const grid = document.getElementById("abc-grid");
    if (!grid) return;
    grid.addEventListener("click", e => {
      const btn = e.target.closest(".letter");
      if (!btn) return;
      replay(btn);
      replay(document.getElementById("big-pic"));
      replay(document.getElementById("big-letter"));
      replay(document.getElementById("big-word"));
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hook);
  else hook();
})();
