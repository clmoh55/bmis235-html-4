/* ===========================================================
   unicorn-show.js
   1) Extra dress-up options: horn + hoof colors, wings, glow,
      "Surprise me!" outfit.
   2) "Nia's Unicorn Show": tap "Show off my unicorn!" and her
      dressed-up unicorn flies around a rainbow stadium.
      Arrow keys move, Space bar flies, Esc leaves.
      A crowd cheers with recorded voices from the audio/ folder.
   Loaded after script.js and fun.js (uses tone, chime, boop,
   sparkleAt, celebrate, addStars, isMuted from those files).
   =========================================================== */

/* ---------------- 1) Dress-up extras ---------------- */
(function setupDressUpExtras() {
  const stage = document.getElementById("stage");
  if (!stage) return;
  const svg = stage.querySelector("svg");
  const paint = (selector, color) =>
    stage.querySelectorAll(selector).forEach(el => el.setAttribute("fill", color));
  const pick = list => list[Math.floor(Math.random() * list.length)];

  document.querySelectorAll("[data-horn]").forEach(s => s.addEventListener("click", () => {
    paint(".horn-part", s.dataset.horn); boop();
  }));
  document.querySelectorAll("[data-hoof]").forEach(s => s.addEventListener("click", () => {
    paint(".hoof-part", s.dataset.hoof); boop();
  }));

  const wingsBtn = document.getElementById("toggle-wings");
  const glowBtn = document.getElementById("toggle-glow");
  function setWings(on) {
    stage.querySelectorAll(".wings").forEach(g => g.classList.toggle("hidden", !on));
    wingsBtn.classList.toggle("on", on);
  }
  function setGlow(on) {
    svg.classList.toggle("glow", on);
    glowBtn.classList.toggle("on", on);
  }
  wingsBtn.addEventListener("click", () => {
    const on = !wingsBtn.classList.contains("on");
    setWings(on);
    if (on) chime(); else boop();
  });
  glowBtn.addEventListener("click", () => {
    const on = !glowBtn.classList.contains("on");
    setGlow(on);
    if (on) chime(); else boop();
  });

  // 🎲 Surprise me: a random outfit
  document.getElementById("surprise-me").addEventListener("click", () => {
    const values = attr => [...document.querySelectorAll("[data-" + attr + "]")].map(b => b.dataset[attr]);
    paint(".body-part", pick(values("body")));
    if (Math.random() < 0.35) {
      const rainbow = ["#ff6fb5", "#9b5de5", "#4cc9f0", "#ffd93d", "#e63946"];
      stage.querySelectorAll(".mane-part").forEach((el, i) => el.setAttribute("fill", rainbow[i % rainbow.length]));
    } else {
      paint(".mane-part", pick(values("mane")));
    }
    paint(".horn-part", pick(values("horn")));
    paint(".hoof-part", pick(values("hoof")));
    stage.style.background = pick(values("bg"));

    // turn every accessory off, then switch on 3 to 5 random ones
    const accButtons = [...document.querySelectorAll("[data-acc]")];
    accButtons.forEach(b => {
      document.getElementById(b.dataset.acc).classList.add("hidden");
      b.classList.remove("on");
    });
    const shuffled = accButtons.sort(() => Math.random() - 0.5);
    shuffled.slice(0, 3 + Math.floor(Math.random() * 3)).forEach(b => {
      document.getElementById(b.dataset.acc).classList.remove("hidden");
      b.classList.add("on");
    });
    setWings(Math.random() < 0.6);
    setGlow(Math.random() < 0.4);

    chime();
    const r = stage.getBoundingClientRect();
    sparkleAt(r.left + r.width / 2, r.top + r.height / 2);
  });
})();

/* ---------------- 2) Nia's Unicorn Show ---------------- */
const SHOW_LINES = {
  "show-beautiful-1": "Nia, your unicorn is SO beautiful! 💖",
  "show-beautiful-2": "Nia! Your unicorn is soooo beautiful!",
  "show-beautiful-3": "Wow Nia, your unicorn is so beautiful!",
  "show-go-nia": "Go Nia, go! 🎉",
  "show-fly": "Fly, unicorn, fly! 🦄",
  "show-sparkly": "Ooh, so sparkly! ✨",
  "show-pretty": "Prettiest unicorn EVER! 😍",
  "show-yay-nia": "Yaaay Nia! 🙌",
  "show-love": "We love your unicorn, Nia! 💕",
  "show-wow": "Wooow! Look at her fly!",
  "show-style": "What a stylish unicorn! 👑",
  "show-amazing": "Nia, you're amazing! 🌟"
};
// "beautiful" lines come up more often
const SHOW_TALK = ["show-beautiful-1", "show-beautiful-2", "show-beautiful-3", "show-beautiful-1",
  "show-go-nia", "show-fly", "show-sparkly", "show-pretty", "show-yay-nia", "show-love",
  "show-wow", "show-style", "show-amazing"];

const SHOW_FANS = ["👧", "👦", "👩", "👨", "🧒", "👵", "👴", "👱‍♀️", "🧑", "👸", "🤴", "🧚", "🐶", "🐰", "🐱", "🐻", "👩‍🦰", "🧑‍🦱"];
const SHOW_SIGNS = ["GO NIA!", "💖 NIA 💖", "#1 UNICORN", "SO PRETTY!", "WE ❤️ NIA", "🦄 WOW 🦄"];
const SHOW_TREATS = ["💖", "⭐", "🌟", "🍭", "🧁", "🦋", "💎", "🍓", "🎀", "🌸"];

// Twinkle Twinkle Little Star (public domain), played softly. 0 = short rest
const SHOW_SONG = [
  262, 262, 392, 392, 440, 440, 392, 0, 349, 349, 330, 330, 294, 294, 262, 0,
  392, 392, 349, 349, 330, 330, 294, 0, 392, 392, 349, 349, 330, 330, 294, 0
];

function openUnicornShow() {
  if (document.querySelector(".show-world")) return;
  const muted = () => (typeof isMuted === "function" && isMuted());
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const timers = [];
  const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };

  /* ----- build the world ----- */
  const world = document.createElement("div");
  world.className = "show-world";
  world.innerHTML = `
    <div class="show-sky-bg"></div>
    <div class="show-rainbow"></div>
    <div class="show-sun">☀️</div>
    <div class="show-title">🌟 Nia's <span>Unicorn</span> Show 🌟</div>
    <div class="show-score">💖 <b>0</b></div>
    <button class="show-music" aria-label="Music on or off">🎵</button>
    <button class="show-close" aria-label="Leave the show">✖</button>
    <div class="show-hint">⬅️ ➡️ ⬆️ ⬇️ arrows to move · <kbd>Space</kbd> to fly · <kbd>Esc</kbd> to leave</div>
    <div class="show-crowd"></div>
    <div class="show-pad left-pad">
      <button data-key="left" aria-label="Left">⬅️</button>
      <button data-key="right" aria-label="Right">➡️</button>
    </div>
    <div class="show-pad right-pad">
      <button data-key="down" aria-label="Down">⬇️</button>
      <button class="fly" data-key="fly" aria-label="Fly">✨ Fly!</button>
    </div>`;
  document.body.appendChild(world);
  document.body.style.overflow = "hidden";
  if (document.activeElement) document.activeElement.blur();

  // use the background she picked in dress-up, softly, over the sky
  const stage = document.getElementById("stage");
  const picked = stage && stage.style.background;
  if (picked && !/^(#ffffff|#fff|rgb\(255, 255, 255\)|white)$/i.test(picked.trim())) {
    world.querySelector(".show-sky-bg").style.background = picked;
  }

  // drifting clouds
  for (let i = 0; i < 4; i++) {
    const c = document.createElement("div");
    c.className = "show-cloud";
    c.textContent = "☁️";
    c.style.top = (8 + i * 12) + "vh";
    c.style.fontSize = (3.5 + Math.random() * 3) + "rem";
    c.style.animationDuration = (28 + Math.random() * 20) + "s";
    c.style.animationDelay = (-Math.random() * 40) + "s";
    world.insertBefore(c, world.querySelector(".show-title"));
  }

  // the crowd: 3 rows of fans, the back row holds signs
  const crowd = world.querySelector(".show-crowd");
  const perRow = Math.max(6, Math.min(16, Math.floor(window.innerWidth / 75)));
  const backRow = [];
  for (let r = 0; r < 3; r++) {
    const row = document.createElement("div");
    row.className = "show-row";
    for (let i = 0; i < perRow - (r % 2); i++) {
      const p = document.createElement("span");
      p.className = "show-person";
      p.style.setProperty("--d", r * perRow + i);
      p.textContent = pick(SHOW_FANS);
      if (r === 0) {
        backRow.push(p);
        if (i % 2 === 1) {
          const sign = document.createElement("span");
          sign.className = "show-sign";
          sign.style.setProperty("--tilt", (Math.random() * 12 - 6) + "deg");
          sign.textContent = SHOW_SIGNS[(i >> 1) % SHOW_SIGNS.length];
          p.appendChild(sign);
        }
      }
      row.appendChild(p);
    }
    crowd.appendChild(row);
  }

  // her unicorn, copied from the dress-up stage
  const uni = document.createElement("div");
  uni.className = "show-unicorn";
  uni.innerHTML = '<div class="shine"></div><div class="flipper"></div>';
  const source = stage ? stage.firstElementChild : null;
  if (source) {
    const copy = source.cloneNode(true);
    copy.removeAttribute("style");
    copy.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
    copy.querySelectorAll(".accessory.hidden").forEach(el => el.remove());
    uni.querySelector(".flipper").appendChild(copy);
  } else {
    uni.querySelector(".flipper").innerHTML = '<div style="font-size:8rem">🦄</div>';
  }
  world.appendChild(uni);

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
  cheerSound.volume = 0.6;
  function cheer() {
    crowd.classList.remove("cheer");
    void crowd.offsetWidth;
    crowd.classList.add("cheer");
    later(() => crowd.classList.remove("cheer"), 1500);
    if (!muted()) { cheerSound.currentTime = 0; cheerSound.play().catch(() => {}); }
  }
  function bubble(text) {
    const fan = pick(backRow);
    const b = document.createElement("span");
    b.className = "show-bubble";
    b.textContent = text;
    fan.appendChild(b);
    later(() => b.remove(), 3000);
  }
  let lastLine = "";
  function crowdTalks() {
    let name;
    do { name = pick(SHOW_TALK); } while (name === lastLine);
    lastLine = name;
    bubble(SHOW_LINES[name]);
    playClip(name);
    if (Math.random() < 0.5) later(cheer, 200);
  }
  function talkLoop() {
    if (!voiceBusy) crowdTalks();
    later(talkLoop, 5500 + Math.random() * 3000);
  }

  // soft background music
  let musicOn = true, musicCtx = null, note = 0;
  function playNote() {
    if (!musicOn || muted()) return;
    const f = SHOW_SONG[note++ % SHOW_SONG.length];
    if (!f) return;
    try {
      musicCtx = musicCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = musicCtx.createOscillator(), g = musicCtx.createGain(), t = musicCtx.currentTime;
      o.type = "triangle";
      o.frequency.value = f * 2;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
      o.connect(g).connect(musicCtx.destination);
      o.start(t); o.stop(t + 0.45);
    } catch (e) { /* no music, that's ok */ }
  }
  const musicTimer = setInterval(playNote, 420);
  const musicBtn = world.querySelector(".show-music");
  musicBtn.addEventListener("click", () => {
    musicOn = !musicOn;
    musicBtn.textContent = musicOn ? "🎵" : "🔕";
  });

  /* ----- treats to collect ----- */
  const treats = [];
  const scoreEl = world.querySelector(".show-score");
  let score = 0, starGiven = false;

  function floorY() { return window.innerHeight - crowd.offsetHeight; }
  function spawnTreat() {
    if (treats.length >= 7) return;
    const W = window.innerWidth;
    let x, y, tries = 0;
    do {
      x = 50 + Math.random() * (W - 100);
      y = 120 + Math.random() * Math.max(60, floorY() - 180);
      tries++;
    } while (Math.hypot(x - S.x, y - S.y) < 160 && tries < 10);
    const el = document.createElement("div");
    el.className = "show-treat";
    el.textContent = pick(SHOW_TREATS);
    el.style.left = (x - 20) + "px";
    el.style.top = (y - 24) + "px";
    world.appendChild(el);
    treats.push({ x, y, el });
  }
  const treatTimer = setInterval(spawnTreat, 1100);

  function collect(t) {
    t.el.remove();
    score++;
    scoreEl.querySelector("b").textContent = score;
    scoreEl.classList.remove("bump"); void scoreEl.offsetWidth; scoreEl.classList.add("bump");
    chime();
    sparkleAt(t.x, t.y);
    const pop = document.createElement("div");
    pop.className = "show-pop";
    pop.textContent = "+1 " + t.el.textContent;
    pop.style.left = (t.x - 20) + "px";
    pop.style.top = (t.y - 30) + "px";
    world.appendChild(pop);
    later(() => pop.remove(), 900);

    if (score === 1 && !voiceBusy) playClip("show-heart");
    if (score === 20 && !starGiven) {
      starGiven = true;
      celebrate();
      cheer();
      bubble("A GOLD STAR for Nia! ⭐");
      playClip("show-star-earned");
      if (typeof addStars === "function") addStars(1, "Unicorn Show");
    } else if (score % 5 === 0) {
      cheer();
    }
  }

  /* ----- controls ----- */
  const S = { x: window.innerWidth * 0.3, y: window.innerHeight * 0.35, vx: 0, vy: 0,
              keys: {}, left: false, running: true, last: performance.now(), frame: 0, hue: 0 };
  const KEYMAP = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down",
                   a: "left", d: "right", w: "up", s: "down" };

  function flap() {
    S.vy = Math.min(S.vy, -8.5);
    uni.classList.remove("flap"); void uni.offsetWidth; uni.classList.add("flap");
    if (!muted() && typeof tone === "function") { tone(660, 0, .1, "sine"); tone(990, .06, .14, "sine"); }
  }
  function onKeyDown(e) {
    if (e.key === "Escape") { e.preventDefault(); closeShow(); return; }
    if (e.code === "Space" || e.key === " ") {
      e.preventDefault();
      S.keys.fly = true;
      if (!e.repeat) flap();
      return;
    }
    const k = KEYMAP[e.key];
    if (k) { e.preventDefault(); S.keys[k] = true; }
  }
  function onKeyUp(e) {
    if (e.code === "Space" || e.key === " ") S.keys.fly = false;
    const k = KEYMAP[e.key];
    if (k) S.keys[k] = false;
  }
  window.addEventListener("keydown", onKeyDown, true);
  window.addEventListener("keyup", onKeyUp, true);

  // touch buttons: hold to move, tap Fly to flap
  world.querySelectorAll(".show-pad button").forEach(btn => {
    const key = btn.dataset.key;
    const down = e => {
      e.preventDefault();
      S.keys[key] = true;
      btn.classList.add("held");
      if (key === "fly") flap();
      try { btn.setPointerCapture(e.pointerId); } catch (err) {}
    };
    const up = () => { S.keys[key] = false; btn.classList.remove("held"); };
    btn.addEventListener("pointerdown", down);
    btn.addEventListener("pointerup", up);
    btn.addEventListener("pointercancel", up);
    btn.addEventListener("lostpointercapture", up);
  });
  world.querySelector(".show-close").addEventListener("click", closeShow);

  /* ----- game loop ----- */
  function loop(now) {
    if (!S.running) return;
    const dt = Math.min(2.5, (now - S.last) / 16.67);
    S.last = now;
    S.frame++;
    const k = S.keys, accel = 0.55 * dt;
    if (k.left) S.vx -= accel;
    if (k.right) S.vx += accel;
    if (k.up) S.vy -= accel * 0.9;
    if (k.down) S.vy += accel;
    if (k.fly) S.vy -= 0.22 * dt;          // holding Space keeps her floating
    S.vy += 0.22 * dt;                      // gentle gravity
    S.vx *= Math.pow(0.93, dt);
    S.vy *= Math.pow(0.975, dt);
    S.vx = Math.max(-11, Math.min(11, S.vx));
    S.vy = Math.max(-13, Math.min(13, S.vy));
    S.x += S.vx * dt;
    S.y += S.vy * dt;

    const W = window.innerWidth;
    const uw = uni.offsetWidth, uh = uni.offsetHeight || uw * 0.87;
    const top = 70 + uh * 0.35, floor = floorY() - uh * 0.42;
    if (S.x < uw / 2) { S.x = uw / 2; S.vx = 0; }
    if (S.x > W - uw / 2) { S.x = W - uw / 2; S.vx = 0; }
    if (S.y < top) { S.y = top; S.vy = Math.max(0, S.vy); }
    const onGround = S.y >= floor;
    if (onGround) { S.y = floor; S.vy = Math.min(0, S.vy); }

    if (S.vx < -0.4) S.left = true;
    if (S.vx > 0.4) S.left = false;
    uni.classList.toggle("left", S.left);
    uni.classList.toggle("trot", onGround && Math.abs(S.vx) > 1);
    const tilt = Math.max(-14, Math.min(14, S.vy * 1.4)) * (S.left ? -1 : 1);
    uni.style.transform = `translate(${S.x - uw / 2}px, ${S.y - uh / 2}px) rotate(${tilt}deg)`;

    // rainbow sparkle trail behind her
    if ((!onGround || Math.abs(S.vx) > 1) && S.frame % 2 === 0) {
      S.hue = (S.hue + 12) % 360;
      const dot = document.createElement("div");
      dot.className = "show-trail";
      dot.style.background = `hsl(${S.hue}, 90%, 68%)`;
      dot.style.left = (S.x + (S.left ? 1 : -1) * uw * 0.36 - 8) + "px";
      dot.style.top = (S.y + uh * 0.05 - 8) + "px";
      world.appendChild(dot);
      setTimeout(() => dot.remove(), 900);
    }

    // grab treats she touches
    const reach = uw * 0.4;
    for (let i = treats.length - 1; i >= 0; i--) {
      if (Math.hypot(treats[i].x - S.x, treats[i].y - S.y) < reach) {
        collect(treats[i]);
        treats.splice(i, 1);
      }
    }
    requestAnimationFrame(loop);
  }

  function closeShow() {
    if (!S.running) return;
    S.running = false;
    timers.forEach(clearTimeout);
    clearInterval(musicTimer);
    clearInterval(treatTimer);
    window.removeEventListener("keydown", onKeyDown, true);
    window.removeEventListener("keyup", onKeyUp, true);
    voice.pause();
    cheerSound.pause();
    if (musicCtx) musicCtx.close().catch(() => {});
    world.remove();
    document.body.style.overflow = "";
    const btn = document.getElementById("show-off");
    if (btn) btn.focus({ preventScroll: true });
  }

  /* ----- showtime! ----- */
  for (let i = 0; i < 4; i++) spawnTreat();
  requestAnimationFrame(loop);
  cheer();
  bubble("Welcome to the Unicorn Show! 🎉");
  later(() => playClip("show-welcome", () => {
    later(() => playClip("show-help"), 300);
    later(talkLoop, 4500);
  }), 600);
  later(() => { const h = world.querySelector(".show-hint"); if (h) h.style.opacity = "0"; }, 9000);
  later(flap, 300);
}
