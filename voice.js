/* ===========================================================
   voice.js — recorded voices for everything the site says
   Chrome's built-in speech hangs silently on Mac, so say("...")
   now plays a recorded clip:  audio/say/<slug>.mp3
   The slug is the words in lowercase with dashes, e.g.
   "Let's play!"  ->  audio/say/let-s-play.mp3
   Record new lines with:  python3 tools/make_voices.py
   If a clip is missing, it falls back to the browser voice and
   the console shows "[voice] missing clip: ..." so it's easy to spot.
   Load on every page right after fun.js.
   =========================================================== */
(function () {
  if (window.voiceReady) return;
  window.voiceReady = true;

  const player = new Audio();
  player.preload = "auto";
  const browserSay = typeof say === "function" ? say : function () {};   // fun.js version (respects mute)

  function slug(text) {             // must match slug() in tools/make_voices.py
    return String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80).replace(/-+$/, "");
  }

  function sayRecorded(text) {
    if (typeof isMuted === "function" && isMuted()) return;
    const s = slug(text);
    if (!s) return;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    player.pause();
    player.src = "audio/say/" + s + ".mp3";
    player.currentTime = 0;
    player.play().catch(err => {
      if (err && err.name === "NotAllowedError") return;   // page not tapped yet: stay quiet
      console.warn("[voice] missing clip:", JSON.stringify(text), "-> audio/say/" + s + ".mp3");
      browserSay(text);
    });
  }

  window.voiceSlug = slug;
  window.sayRecorded = sayRecorded;
  say = sayRecorded;               // every say("...") on the site now uses recordings
})();
