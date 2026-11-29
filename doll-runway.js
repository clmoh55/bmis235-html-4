/* ===========================================================
   doll-runway.js
   1) Doll dress-up: skin, hair style + color, outfit + color,
      shoes, accessories, glow, places, "Surprise me!"
   2) "Nia's Fashion Show": "Show off my outfit!" opens a runway.
      Arrow keys walk (up = back toward the curtain, down = toward
      the cameras), Space strikes a pose, Esc leaves.
      The audience cheers in recorded voices (audio/runway-*.mp3).
   Loaded after script.js, fun.js, voice.js (uses chime, boop,
   sparkleAt, celebrate, rain, addStars, isMuted, tone).
   =========================================================== */

/* ---------------- 1) Doll dress-up ---------------- */
(function setupDollDressUp() {
  const box = document.getElementById("doll-box");
  if (!box) return;
  const stage = document.getElementById("doll-stage");
  const svg = box.querySelector("svg");
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const fill = (sel, color) => box.querySelectorAll(sel).forEach(el => el.setAttribute("fill", color));
  const values = attr => [...document.querySelectorAll("[data-" + attr + "]")].map(b => b.dataset[attr]);

  function setSkin(c) {
    fill(".skin", c);
    box.querySelectorAll(".skin-line").forEach(el => el.setAttribute("stroke", c));
  }
  function choose(groupClass, attr, style) {
    box.querySelectorAll("." + groupClass).forEach(g => g.classList.toggle("hidden", g.dataset.style !== style));
    document.querySelectorAll("[data-" + attr + "]").forEach(b => b.classList.toggle("on", b.dataset[attr] === style));
  }
  function setAccessory(btn, on) {
    document.getElementById(btn.dataset.doll).classList.toggle("hidden", !on);
    btn.classList.toggle("on", on);
  }

  document.querySelectorAll("[data-skin]").forEach(b => b.addEventListener("click", () => { setSkin(b.dataset.skin); boop(); }));
  document.querySelectorAll("[data-haircolor]").forEach(b => b.addEventListener("click", () => { fill(".hair", b.dataset.haircolor); boop(); }));
  document.querySelectorAll("[data-dresscolor]").forEach(b => b.addEventListener("click", () => { fill(".fabric", b.dataset.dresscolor); chime(); }));
  document.querySelectorAll("[data-shoe]").forEach(b => b.addEventListener("click", () => { fill(".shoe", b.dataset.shoe); boop(); }));
  document.querySelectorAll("[data-hair]").forEach(b => b.addEventListener("click", () => { choose("hair-style", "hair", b.dataset.hair); chime(); }));
  document.querySelectorAll("[data-dress]").forEach(b => b.addEventListener("click", () => { choose("dress-style", "dress", b.dataset.dress); chime(); }));
  document.querySelectorAll("[data-dollbg]").forEach(b => b.addEventListener("click", () => { stage.style.background = b.dataset.dollbg; boop(); }));
  document.querySelectorAll("[data-doll]").forEach(b => b.addEventListener("click", () => {
    const on = !b.classList.contains("on");
    setAccessory(b, on);
    if (on) {
      chime();
      document.getElementById(b.dataset.doll).animate(
        [{ scale: 0 }, { scale: 1.3 }, { scale: 1 }], { duration: 400 });
    } else boop();
  }));
  const glowBtn = document.getElementById("doll-glow");
  glowBtn.addEventListener("click", () => {
    const on = !glowBtn.classList.contains("on");
    glowBtn.classList.toggle("on", on);
    svg.classList.toggle("glow", on);
    if (on) chime(); else boop();
  });

  document.getElementById("doll-surprise").addEventListener("click", () => {
    choose("hair-style", "hair", pick(values("hair")));
    choose("dress-style", "dress", pick(values("dress")));
    fill(".hair", pick(values("haircolor")));
    fill(".fabric", pick(values("dresscolor")));
    fill(".shoe", pick(values("shoe")));
    stage.style.background = pick(values("dollbg"));
    const accButtons = [...document.querySelectorAll("[data-doll]")];
    accButtons.forEach(b => setAccessory(b, false));
    accButtons.sort(() => Math.random() - 0.5).slice(0, 2 + Math.floor(Math.random() * 3)).forEach(b => setAccessory(b, true));
    const glow = Math.random() < 0.4;
    glowBtn.classList.toggle("on", glow);
    svg.classList.toggle("glow", glow);
    chime();
    const r = stage.getBoundingClientRect();
    sparkleAt(r.left + r.width / 2, r.top + r.height / 2);
  });

  document.getElementById("doll-show-off").addEventListener("click", () => openFashionShow());
})();

/* ---------------- 2) Nia's Fashion Show ---------------- */
const RUNWAY_LINES = {
  "runway-beautiful-1": "Nia, you are SO beautiful! 💖",
  "runway-beautiful-2": "Nia, you look beautiful! 😍",
  "runway-beautiful-3": "Wow, Nia is so beautiful!",
  "runway-pretty-1": "Nia is so pretty! 💕",
  "runway-pretty-2": "You're so pretty, Nia!",
  "runway-gorgeous": "Gorgeous! Absolutely gorgeous! ✨",
  "runway-outfit": "What a beautiful outfit, Nia! 👗",
  "runway-work-it": "Work it, Nia! 🔥",
  "runway-twirl": "Twirl, Nia, twirl! 💃",
  "runway-star": "Nia is a fashion star! ⭐",
  "runway-love": "We love you, Nia! 💜",
  "runway-princess": "She looks like a princess! 👑",
  "runway-stunning": "Nia, you are stunning! 🌟"
};
// "beautiful" and "pretty" come up the most
const RUNWAY_TALK = ["runway-beautiful-1", "runway-beautiful-2", "runway-beautiful-3", "runway-pretty-1",
  "runway-pretty-2", "runway-beautiful-1", "runway-pretty-1", "runway-gorgeous", "runway-outfit",
  "runway-work-it", "runway-twirl", "runway-star", "runway-love", "runway-princess", "runway-stunning"];
const RUNWAY_POSE_LINES = [["runway-pose-1", "Strike a pose! 📸"], ["runway-pose-2", "Beautiful pose! 💖"],
  ["runway-pose-3", "Fabulous! ✨"], ["runway-pose-4", "Ooh, so pretty! 😍"]];
const RUNWAY_FANS = ["👧", "👦", "👩", "👨", "🧒", "👵", "👴", "👱‍♀️", "🧑", "👸", "🤴", "🧚", "👩‍🦰", "🧑‍🦱", "👩‍🦱", "🐶", "🐰", "🐱"];
const RUNWAY_SIGNS = ["NIA ❤️", "SO PRETTY!", "BEAUTIFUL!", "FASHION STAR", "WE ❤️ NIA", "👑 NIA 👑", "WOW!"];
const RUNWAY_THROWS = ["🌹", "💖", "🌸", "💐", "✨", "💕"];

function openFashionShow() {
  if (document.querySelector(".rw-world")) return;
  const muted = () => (typeof isMuted === "function" && isMuted());
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const timers = [], intervals = [];
  const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };

  /* ----- build the stage ----- */
  const world = document.createElement("div");
  world.className = "rw-world";
  world.innerHTML = `
    <div class="rw-curtain"></div>
    <div class="rw-marquee">✨ Nia's <span>Fashion</span> Show ✨</div>
    <div class="rw-runway"></div>
    <div class="rw-spot left"></div><div class="rw-spot right"></div>
    <div class="rw-white"></div>
    <div class="rw-score">📸 Poses: <b>0</b></div>
    <button class="rw-music" aria-label="Music on or off">🎵</button>
    <button class="rw-close" aria-label="Leave the show">✖</button>
    <div class="rw-hint">⬅️ ➡️ ⬆️ ⬇️ to walk · <kbd>Space</kbd> to pose · <kbd>Esc</kbd> to leave</div>
    <div class="rw-pad left-pad">
      <button class="gap"></button><button data-key="up" aria-label="Walk back">⬆️</button><button class="gap"></button>
      <button data-key="left" aria-label="Left">⬅️</button><button data-key="down" aria-label="Walk forward">⬇️</button><button data-key="right" aria-label="Right">➡️</button>
    </div>
    <div class="rw-pad right-pad"><button class="pose" data-key="pose" aria-label="Pose">💃 Pose!</button></div>`;
  document.body.appendChild(world);
  document.body.style.overflow = "hidden";
  if (document.activeElement) document.activeElement.blur();

  // runway shape: half-width (as a fraction of screen width) at a height fraction
  const RUN_TOP = 0.28;
  const halfWidth = yf => 0.11 + 0.25 * Math.max(0, (yf - RUN_TOP) / (1 - RUN_TOP));

  // audience on both sides, smaller toward the back
  const fans = [];
  const W0 = window.innerWidth;
  for (let r = 0; r < 6; r++) {
    const yf = 0.34 + r * 0.115;
    const size = 1.3 + r * 0.42;                       // rem
    const edge = 0.5 - halfWidth(yf) - 0.025;
    const regionPx = Math.max(0, edge - 0.01) * W0;
    const count = Math.max(1, Math.floor(regionPx / (size * 16 * 1.2)));
    for (const side of [-1, 1]) {
      for (let i = 0; i < count; i++) {
        const xf = 0.01 + (edge - 0.01) * ((i + 0.5) / count);
        const f = document.createElement("span");
        f.className = "rw-fan";
        f.textContent = pick(RUNWAY_FANS);
        f.style.fontSize = size + "rem";
        f.style.top = `calc(${yf * 100}% - ${size}rem)`;
        f.style.left = side < 0 ? `calc(${xf * 100}% - ${size / 2}rem)` : `calc(${(1 - xf) * 100}% - ${size / 2}rem)`;
        f.style.setProperty("--d", r * 10 + i);
        if ((r === 1 || r === 3) && i % 2 === 0) {
          const sign = document.createElement("span");
          sign.className = "rw-sign";
          sign.style.setProperty("--tilt", (Math.random() * 12 - 6) + "deg");
          sign.textContent = pick(RUNWAY_SIGNS);
          f.appendChild(sign);
        }
        world.appendChild(f);
        if (r <= 3) fans.push(f);
      }
    }
  }
  // photographers along the front
  const photogs = ["4%", "16%", "78%", "90%"].map((left, i) => {
    const p = document.createElement("span");
    p.className = "rw-photog";
    p.textContent = "📸";
    p.style.left = left;
    if (i >= 2) p.style.transform = "scaleX(-1)";
    world.appendChild(p);
    return p;
  });

  // her doll, copied from the dress-up stage
  const doll = document.createElement("div");
  doll.className = "rw-doll";
  doll.innerHTML = '<div class="inner"><div class="rw-shadow"></div></div>';
  const source = document.getElementById("doll-box");
  if (source) {
    const copy = source.cloneNode(true);
    copy.removeAttribute("id");
    copy.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
    copy.querySelectorAll(".accessory.hidden, .hidden").forEach(el => el.remove());
    doll.querySelector(".inner").appendChild(copy);
  } else {
    doll.querySelector(".inner").insertAdjacentHTML("beforeend", '<div style="font-size:12rem;text-align:center">💃</div>');
  }
  world.appendChild(doll);

  /* ----- sounds ----- */
  const voice = new Audio();
  let voiceBusy = false;
  function playClip(name, then) {
    if (muted()) { if (then) later(then, 1500); return; }
    voice.pause();
    voice.src = "audio/" + name + ".mp3";
    voiceBusy = true;
    voice.onended = () => { voiceBusy = false; if (then) then(); };
    voice.play().catch(() => { voiceBusy = false; if (then) then(); });
  }
  const cheerSound = new Audio("audio/show-cheer.mp3");
  cheerSound.volume = 0.55;
  const oohSound = new Audio("audio/runway-ooh.mp3");
  oohSound.volume = 0.6;
  function cheer(sound) {
    world.classList.remove("cheer"); void world.offsetWidth; world.classList.add("cheer");
    later(() => world.classList.remove("cheer"), 1400);
    if (!muted()) { const s = sound || cheerSound; s.currentTime = 0; s.play().catch(() => {}); }
  }
  function bubble(text) {
    const fan = pick(fans);
    const b = document.createElement("span");
    b.className = "rw-bubble";
    b.textContent = text;
    fan.appendChild(b);
    later(() => b.remove(), 3000);
  }
  let lastLine = "";
  function compliment() {
    let name;
    do { name = pick(RUNWAY_TALK); } while (name === lastLine);
    lastLine = name;
    bubble(RUNWAY_LINES[name]);
    playClip(name);
  }
  function talkLoop() {
    if (!voiceBusy) { compliment(); if (Math.random() < 0.5) later(() => cheer(), 250); }
    later(talkLoop, 5000 + Math.random() * 3000);
  }

  // runway beat: kick, hi-hat, bass (respects the sound button + 🎵)
  let musicOn = true, mctx = null, step = 0, noise = null;
  const BASS = [110, 0, 0, 131, 0, 0, 147, 0, 110, 0, 0, 131, 0, 165, 147, 0];
  function beat() {
    if (!musicOn || muted()) { step = (step + 1) % 16; return; }
    try {
      mctx = mctx || new (window.AudioContext || window.webkitAudioContext)();
      const t = mctx.currentTime + 0.02;
      if (step % 4 === 0) {                                   // kick
        const o = mctx.createOscillator(), g = mctx.createGain();
        o.frequency.setValueAtTime(140, t);
        o.frequency.exponentialRampToValueAtTime(45, t + 0.14);
        g.gain.setValueAtTime(0.22, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        o.connect(g).connect(mctx.destination); o.start(t); o.stop(t + 0.2);
      }
      if (step % 2 === 1) {                                   // hi-hat
        if (!noise) {
          noise = mctx.createBuffer(1, mctx.sampleRate * 0.05, mctx.sampleRate);
          const d = noise.getChannelData(0);
          for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        }
        const n = mctx.createBufferSource(), hp = mctx.createBiquadFilter(), g = mctx.createGain();
        n.buffer = noise; hp.type = "highpass"; hp.frequency.value = 7000;
        g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
        n.connect(hp).connect(g).connect(mctx.destination); n.start(t);
      }
      const f = BASS[step];
      if (f) {                                                // bass
        const o = mctx.createOscillator(), g = mctx.createGain();
        o.type = "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.09, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        o.connect(g).connect(mctx.destination); o.start(t); o.stop(t + 0.22);
      }
    } catch (e) { /* no music, that's ok */ }
    step = (step + 1) % 16;
  }
  intervals.push(setInterval(beat, 150));
  const musicBtn = world.querySelector(".rw-music");
  musicBtn.addEventListener("click", () => { musicOn = !musicOn; musicBtn.textContent = musicOn ? "🎵" : "🔕"; });

  /* ----- walking + posing ----- */
  const S = { z: 0, x: 0, keys: {}, running: true, last: performance.now(), intro: true,
              posing: false, poses: 0, starGiven: false, feetX: 0, feetY: 0, h: 0 };
  const scoreEl = world.querySelector(".rw-score");
  const white = world.querySelector(".rw-white");
  const spots = [...world.querySelectorAll(".rw-spot")];

  function bigWords(text) {
    const b = document.createElement("div");
    b.className = "rw-big";
    b.textContent = text;
    world.appendChild(b);
    later(() => b.remove(), 1200);
  }
  function flashes() {
    const n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      later(() => {
        const p = pick(photogs);
        p.classList.remove("snap"); void p.offsetWidth; p.classList.add("snap");
        const r = p.getBoundingClientRect();
        const f = document.createElement("div");
        f.className = "rw-flash";
        f.style.left = (r.left + r.width / 2) + "px";
        f.style.top = (r.top + r.height / 3) + "px";
        world.appendChild(f);
        setTimeout(() => f.remove(), 400);
        if (!muted() && typeof tone === "function") tone(1800 + Math.random() * 600, 0, 0.04, "square");
      }, i * 140);
    }
    white.classList.remove("go"); void white.offsetWidth; white.classList.add("go");
  }
  function pose() {
    if (S.posing) return;
    S.posing = true;
    S.intro = false;
    doll.classList.remove("pose"); void doll.offsetWidth; doll.classList.add("pose");
    later(() => { doll.classList.remove("pose"); S.posing = false; }, 900);
    flashes();
    S.poses++;
    scoreEl.querySelector("b").textContent = S.poses;
    scoreEl.classList.remove("bump"); void scoreEl.offsetWidth; scoreEl.classList.add("bump");
    if (typeof sparkleAt === "function") sparkleAt(S.feetX, S.feetY - S.h * 0.55);

    const atFront = S.z > 0.78;
    if (S.poses === 10 && !S.starGiven) {
      S.starGiven = true;
      bigWords("⭐ GOLD STAR! ⭐");
      if (typeof celebrate === "function") celebrate();
      cheer();
      playClip("runway-star-earned");
      if (typeof addStars === "function") addStars(1, "Fashion Show");
      return;
    }
    const [clip, words] = pick(RUNWAY_POSE_LINES);
    bigWords(atFront ? "💖 " + words.replace(/ \S+$/, "") + " 💖" : words);
    cheer(atFront ? cheerSound : oohSound);
    if (atFront && typeof rain === "function") rain(["🌹", "💖", "🌸", "✨", "💐"], 18);
    if (S.poses % 2 === 1) playClip(clip);
    else later(compliment, 300);                   // every other pose, the crowd says how pretty she is
  }
  function throwFlower() {
    if (!fans.length) return;
    const fan = pick(fans);
    const r = fan.getBoundingClientRect();
    const t = document.createElement("div");
    t.className = "rw-throw";
    t.textContent = pick(RUNWAY_THROWS);
    t.style.left = r.left + "px";
    t.style.top = r.top + "px";
    world.appendChild(t);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const tx = S.feetX + (Math.random() * 120 - 60) - r.left;
      const ty = S.feetY - Math.random() * 30 - r.top;
      t.style.transform = `translate(${tx}px, ${ty}px) rotate(${Math.random() * 360}deg)`;
      t.style.opacity = "0";
    }));
    setTimeout(() => t.remove(), 1400);
  }
  intervals.push(setInterval(throwFlower, 1800));

  const KEYMAP = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down",
                   a: "left", d: "right", w: "up", s: "down" };
  function onKeyDown(e) {
    if (e.key === "Escape") { e.preventDefault(); closeShow(); return; }
    if (e.code === "Space" || e.key === " ") { e.preventDefault(); if (!e.repeat) pose(); return; }
    const k = KEYMAP[e.key];
    if (k) { e.preventDefault(); S.keys[k] = true; S.intro = false; }
  }
  function onKeyUp(e) { const k = KEYMAP[e.key]; if (k) S.keys[k] = false; }
  window.addEventListener("keydown", onKeyDown, true);
  window.addEventListener("keyup", onKeyUp, true);

  world.querySelectorAll(".rw-pad button[data-key]").forEach(btn => {
    const key = btn.dataset.key;
    const down = e => {
      e.preventDefault();
      btn.classList.add("held");
      if (key === "pose") { pose(); return; }
      S.keys[key] = true; S.intro = false;
      try { btn.setPointerCapture(e.pointerId); } catch (err) {}
    };
    const up = () => { btn.classList.remove("held"); if (key !== "pose") S.keys[key] = false; };
    btn.addEventListener("pointerdown", down);
    btn.addEventListener("pointerup", up);
    btn.addEventListener("pointercancel", up);
    btn.addEventListener("lostpointercapture", up);
  });
  world.querySelector(".rw-close").addEventListener("click", closeShow);

  function loop(now) {
    if (!S.running) return;
    const dt = Math.min(2.5, (now - S.last) / 16.67);
    S.last = now;
    const k = S.keys;
    let moving = false;
    if (S.intro) {                                   // she walks out on her own at the start
      S.z += (0.6 - S.z) * 0.02 * dt;
      moving = S.z < 0.57;
      if (!moving) S.intro = false;
    }
    if (k.up)    { S.z -= 0.007 * dt; moving = true; }
    if (k.down)  { S.z += 0.007 * dt; moving = true; }
    if (k.left)  { S.x -= 0.025 * dt; moving = true; }
    if (k.right) { S.x += 0.025 * dt; moving = true; }
    S.z = Math.max(0, Math.min(1, S.z));
    S.x = Math.max(-1, Math.min(1, S.x));
    doll.classList.toggle("walking", moving && !S.posing);

    const W = window.innerWidth, H = window.innerHeight;
    const yf = 0.31 + 0.6 * S.z;                     // where her feet are (fraction of height)
    const scale = (H * 0.6 / 340) * (0.36 + 0.64 * S.z);
    S.feetY = H * yf;
    S.feetX = W * (0.5 + S.x * halfWidth(yf) * 0.55);
    S.h = 340 * scale;
    doll.style.transform = `translate(${S.feetX - 100}px, ${S.feetY - 340}px) scale(${scale})`;
    doll.style.zIndex = S.z > 0.75 ? 6 : 5;

    // spotlights follow her
    spots.forEach(sp => {
      const r = sp.getBoundingClientRect();
      const ox = sp.offsetLeft + sp.offsetWidth / 2, oy = sp.offsetTop;
      const ang = -Math.atan2(S.feetX - ox, S.feetY - S.h * 0.4 - oy) * 180 / Math.PI;
      sp.style.transform = `rotate(${ang}deg)`;
      sp.style.height = Math.hypot(S.feetX - ox, S.feetY - oy) * 1.1 + "px";
      void r;
    });
    requestAnimationFrame(loop);
  }

  function closeShow() {
    if (!S.running) return;
    S.running = false;
    timers.forEach(clearTimeout);
    intervals.forEach(clearInterval);
    window.removeEventListener("keydown", onKeyDown, true);
    window.removeEventListener("keyup", onKeyUp, true);
    voice.pause(); cheerSound.pause(); oohSound.pause();
    if (mctx) mctx.close().catch(() => {});
    world.remove();
    document.body.style.overflow = "";
    const btn = document.getElementById("doll-show-off");
    if (btn) btn.focus({ preventScroll: true });
  }

  /* ----- showtime! ----- */
  requestAnimationFrame(loop);
  cheer();
  bubble("Here comes Nia! 🎉");
  later(() => playClip("runway-welcome", () => {
    later(() => playClip("runway-help"), 300);
    later(talkLoop, 4500);
  }), 500);
  later(() => { const h = world.querySelector(".rw-hint"); if (h) h.style.opacity = "0"; }, 9000);
}
