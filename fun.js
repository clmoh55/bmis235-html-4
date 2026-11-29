/* ===========================================================
   Nia's Learning Villa — fun.js
   Bonus fun (not part of the graded HTML lessons):
   parades, sparkles, sounds, emoji doors, parent-locked games,
   and the Play page. Loads AFTER script.js on every page.
   =========================================================== */

const PARENT_PIN = "1234";   // change this any time

/* ---------- Sound on/off (remembered in this browser) ---------- */
function isMuted() {
  try { return localStorage.getItem("muted") === "yes"; } catch (e) { return false; }
}
let audioCtx = null;
function tone(freq, start, length, type) {
  if (isMuted()) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    const t = audioCtx.currentTime + start;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + length + 0.05);
  } catch (e) { /* no sound available */ }
}
function chime() { tone(784, 0, .25); tone(988, .1, .25); tone(1319, .2, .45); }
function popSound() { tone(520, 0, .08, "triangle"); tone(260, .04, .12, "square"); }
function boop() { tone(330, 0, .18, "triangle"); }

// Make talking respect the sound button too
const _originalSay = say;
say = function (text) { if (!isMuted()) _originalSay(text); };

/* ---------- Bigger celebrations when she finishes something ---------- */
const _originalCelebrate = celebrate;
celebrate = function () {
  _originalCelebrate();
  chime();
  const cheers = ["Great job, Nia! 🌟", "You did it! 🦄", "Super star! ⭐", "Amazing! 💖", "Yay, Nia! 🎉"];
  const pop = document.createElement("div");
  pop.className = "great-job";
  pop.textContent = cheers[Math.floor(Math.random() * cheers.length)];
  document.body.appendChild(pop);
  setTimeout(() => pop.remove(), 1900);
  parade(true);
};

/* ---------- Unicorn parade across the screen ---------- */
function parade(quick) {
  const riders = [
    ["🌈✨", "🦄"], ["💖💖", "🦄"], ["✨⭐", "👸"], ["🎀💕", "🐶"], ["🎵🎶", "💃"], ["⭐✨", "🦋"]
  ];
  const [trail, star] = riders[Math.floor(Math.random() * riders.length)];
  const r = document.createElement("div");
  r.className = "runner";
  r.style.top = (15 + Math.random() * 60) + "vh";
  if (quick) r.style.animationDuration = "2.6s";
  // 🦄 and 🐶 face left in most emoji fonts, so flip them to run right
  if (star === "🦄" || star === "🐶") r.classList.add("flip");
  r.innerHTML = trail + '<span class="bounce">' + star + "</span>";
  document.body.appendChild(r);
  setTimeout(() => r.remove(), 4200);
}

function balloons() {
  const kinds = ["🎈", "🎈", "💖", "🎀", "⭐", "💜"];
  for (let i = 0; i < 5; i++) {
    const b = document.createElement("div");
    b.className = "balloon-float";
    b.textContent = kinds[Math.floor(Math.random() * kinds.length)];
    b.style.left = (5 + Math.random() * 90) + "vw";
    b.style.animationDelay = (i * 0.35) + "s";
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 8000);
  }
}

function drifters() {
  const friends = ["🦄", "🌈", "⭐", "💖", "🎀", "👑", "🦋", "🌸"];
  for (let i = 0; i < 6; i++) {
    const d = document.createElement("div");
    d.className = "drifter";
    d.textContent = friends[i % friends.length];
    d.style.left = (Math.random() * 92) + "vw";
    d.style.top = (12 + Math.random() * 80) + "vh";
    d.style.animationDelay = (-Math.random() * 14) + "s";
    document.body.appendChild(d);
  }
}

/* ---------- Sparkles wherever she taps ---------- */
function sparkleAt(x, y) {
  const bits = ["✨", "⭐", "💖", "💜"];
  for (let i = 0; i < 7; i++) {
    const s = document.createElement("div");
    s.className = "sparkle";
    s.textContent = bits[i % bits.length];
    s.style.left = (x - 10) + "px";
    s.style.top = (y - 10) + "px";
    const angle = (Math.PI * 2 * i) / 7;
    s.style.setProperty("--dx", Math.cos(angle) * 50 + "px");
    s.style.setProperty("--dy", Math.sin(angle) * 50 + "px");
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 750);
  }
}

/* ---------- Emoji doors: tap the unicorn, it whooshes you there ---------- */
function setupFlyLinks() {
  document.querySelectorAll(".fly-link").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      link.classList.add("whoosh");
      chime();
      const words = link.dataset.say;
      if (words) say(words);
      setTimeout(() => { location.href = link.getAttribute("href"); }, 650);
    });
  });
}

/* ---------- Sound button in the header ---------- */
function addSoundButton() {
  const counter = document.querySelector(".star-counter");
  if (!counter) return;
  const btn = document.createElement("button");
  btn.className = "sound-btn";
  const paint = () => { btn.textContent = isMuted() ? "🔇" : "🔊"; btn.title = isMuted() ? "Sound off" : "Sound on"; };
  paint();
  btn.addEventListener("click", () => {
    try { localStorage.setItem("muted", isMuted() ? "no" : "yes"); } catch (e) {}
    paint();
    boop();
  });
  counter.parentElement.insertBefore(btn, counter);
}

/* ===========================================================
   GAMES PAGE (parent PIN lock)
   Note: a PIN in a web page only keeps little fingers out.
   Anyone who reads the code can see it, so it isn't real security.
   =========================================================== */
function setupGames() {
  const lock = document.getElementById("lock-box");
  if (!lock) return;
  const area = document.getElementById("games-area");
  const dots = document.getElementById("pin-dots");
  const msg = document.getElementById("pin-msg");
  let entered = "";

  function unlocked() {
    try { return sessionStorage.getItem("villa-unlocked") === "yes"; } catch (e) { return window._unlocked; }
  }
  function show() {
    const open = unlocked();
    lock.classList.toggle("hidden", open);
    area.classList.toggle("hidden", !open);
  }
  function paintDots() { dots.textContent = "💖".repeat(entered.length) + "⚪".repeat(4 - entered.length); }

  document.querySelectorAll(".pin-pad button").forEach(b => {
    b.addEventListener("click", () => {
      boop();
      const k = b.dataset.key;
      if (k === "clear") entered = "";
      else if (k === "back") entered = entered.slice(0, -1);
      else if (entered.length < 4) entered += k;
      paintDots();
      if (entered.length === 4) {
        if (entered === PARENT_PIN) {
          try { sessionStorage.setItem("villa-unlocked", "yes"); } catch (e) { window._unlocked = true; }
          msg.textContent = "";
          entered = "";
          paintDots();
          show();
          celebrate();
        } else {
          msg.textContent = "Oops! Ask a grown-up 💜";
          lock.classList.remove("shake");
          void lock.offsetWidth;
          lock.classList.add("shake");
          entered = "";
          setTimeout(paintDots, 300);
        }
      }
    });
  });
  document.getElementById("lock-again").addEventListener("click", () => {
    try { sessionStorage.removeItem("villa-unlocked"); } catch (e) { window._unlocked = false; }
    show();
  });

  // Game tabs
  document.querySelectorAll("[data-game]").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".game-panel").forEach(p => p.classList.add("hidden"));
      document.getElementById(tab.dataset.game).classList.remove("hidden");
      boop();
    });
  });

  paintDots();
  show();
  setupMemory();
  setupBalloonPop();
  setupColorHunt();
}

/* ---------- Game 1: Memory Match (4 pairs, just right for age 4) ---------- */
function setupMemory() {
  const grid = document.getElementById("memory-grid");
  const status = document.getElementById("memory-status");
  const faces = ["🦄", "👑", "💖", "🌈"];
  let open = [], matched = 0, busy = false;

  function newGame() {
    grid.innerHTML = "";
    open = []; matched = 0; busy = false;
    status.textContent = "Find the matching pairs!";
    const deck = faces.concat(faces).sort(() => Math.random() - 0.5);
    deck.forEach(face => {
      const c = document.createElement("button");
      c.className = "mem-card";
      c.dataset.face = face;
      c.textContent = "❓";
      c.addEventListener("click", () => flip(c));
      grid.appendChild(c);
    });
  }
  function flip(c) {
    if (busy || c.classList.contains("open") || c.classList.contains("matched")) return;
    c.classList.add("open");
    c.textContent = c.dataset.face;
    boop();
    open.push(c);
    if (open.length < 2) return;
    busy = true;
    const [a, b] = open;
    if (a.dataset.face === b.dataset.face) {
      setTimeout(() => {
        a.classList.replace("open", "matched");
        b.classList.replace("open", "matched");
        chime();
        open = []; busy = false; matched++;
        if (matched === faces.length) {
          status.textContent = "You matched them all! +1 ⭐";
          say("You matched them all! Great memory!");
          addStars(1);
        }
      }, 400);
    } else {
      setTimeout(() => {
        a.classList.remove("open"); b.classList.remove("open");
        a.textContent = "❓"; b.textContent = "❓";
        open = []; busy = false;
      }, 900);
    }
  }
  document.getElementById("memory-new").addEventListener("click", newGame);
  newGame();
}

/* ---------- Game 2: Balloon Pop ---------- */
function setupBalloonPop() {
  const sky = document.getElementById("sky");
  const scoreEl = document.getElementById("pop-score");
  const timeEl = document.getElementById("pop-time");
  const startBtn = document.getElementById("pop-start");
  let running = false;

  startBtn.addEventListener("click", () => {
    if (running) return;
    running = true;
    startBtn.disabled = true;
    let score = 0, time = 30;
    scoreEl.textContent = 0;
    timeEl.textContent = time;
    sky.querySelectorAll(".pop-balloon").forEach(b => b.remove());
    say("Pop the balloons!");

    const spawner = setInterval(() => {
      const b = document.createElement("div");
      b.className = "pop-balloon";
      b.textContent = ["🎈", "🎈", "🎈", "💖", "⭐", "🦄"][Math.floor(Math.random() * 6)];
      b.style.left = Math.random() * (sky.clientWidth - 60) + "px";
      let y = sky.clientHeight;
      b.style.top = y + "px";
      sky.appendChild(b);
      const speed = 1 + Math.random() * 1.4;   // slow enough for little hands
      const mover = setInterval(() => {
        y -= speed;
        b.style.top = y + "px";
        if (y < -70) { clearInterval(mover); b.remove(); }
      }, 16);
      b.addEventListener("pointerdown", () => {
        if (b.classList.contains("popped")) return;
        clearInterval(mover);
        b.classList.add("popped");
        popSound();
        score++;
        scoreEl.textContent = score;
        setTimeout(() => b.remove(), 260);
      });
    }, 800);

    const clock = setInterval(() => {
      time--;
      timeEl.textContent = time;
      if (time <= 0) {
        clearInterval(clock);
        clearInterval(spawner);
        running = false;
        startBtn.disabled = false;
        startBtn.textContent = "Play again 🎈";
        say("You popped " + score + " balloons!");
        if (score >= 8) addStars(1); else celebrate();
      }
    }, 1000);
  });
}

/* ---------- Game 3: Color Hunt (her favorite colors) ---------- */
function setupColorHunt() {
  const box = document.getElementById("color-dots");
  const ask = document.getElementById("color-ask");
  const colors = [
    ["pink", "#ff6fb5"], ["purple", "#9b5de5"], ["red", "#e63946"],
    ["blue", "#4cc9f0"], ["yellow", "#ffd93d"], ["white", "#ffffff"]
  ];
  let target = null, right = 0;

  function round() {
    const pick = colors.slice().sort(() => Math.random() - 0.5).slice(0, 4);
    target = pick[Math.floor(Math.random() * 4)];
    ask.textContent = "Find " + target[0].toUpperCase() + "! (" + right + "/5)";
    say("Can you find " + target[0] + "?");
    box.innerHTML = "";
    pick.forEach(([name, hex]) => {
      const d = document.createElement("button");
      d.className = "color-dot";
      d.style.background = hex;
      d.setAttribute("aria-label", name);
      d.addEventListener("click", () => {
        if (name === target[0]) {
          right++;
          chime();
          if (right >= 5) {
            ask.textContent = "You found all 5 colors! +1 ⭐";
            say("You know your colors!");
            right = 0;
            box.innerHTML = "";
            addStars(1);
          } else {
            say("Yes! " + name + "!");
            setTimeout(round, 700);
          }
        } else {
          say("That's " + name + ". Try again!");
          d.animate([{ transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "none" }], { duration: 300 });
        }
      });
      box.appendChild(d);
    });
  }
  document.getElementById("color-start").addEventListener("click", () => { right = 0; round(); });
}

/* ===========================================================
   PLAY PAGE: Unicorn Dress-Up + Sparkle Drawing
   =========================================================== */
function setupDressUp() {
  const stage = document.getElementById("stage");
  if (!stage) return;
  const paint = (selector, color) => stage.querySelectorAll(selector).forEach(el => el.setAttribute("fill", color));

  document.querySelectorAll("[data-body]").forEach(s => s.addEventListener("click", () => {
    paint(".body-part", s.dataset.body); boop();
  }));
  document.querySelectorAll("[data-mane]").forEach(s => s.addEventListener("click", () => {
    paint(".mane-part", s.dataset.mane); boop();
  }));
  document.querySelectorAll("[data-bg]").forEach(b => b.addEventListener("click", () => {
    stage.style.background = b.dataset.bg; boop();
  }));
  document.querySelectorAll("[data-acc]").forEach(b => b.addEventListener("click", () => {
    const acc = document.getElementById(b.dataset.acc);
    const on = acc.classList.toggle("hidden") === false;
    b.classList.toggle("on", on);
    if (on) { chime(); acc.animate([{ transform: "translate(-50%,-50%) scale(0)" }, { transform: "translate(-50%,-50%) scale(1.3)" }, { transform: "translate(-50%,-50%) scale(1)" }], { duration: 400 }); }
  }));
  document.getElementById("rainbow-mane").addEventListener("click", () => {
    const rainbow = ["#ff6fb5", "#9b5de5", "#4cc9f0", "#ffd93d", "#e63946"];
    stage.querySelectorAll(".mane-part").forEach((el, i) => el.setAttribute("fill", rainbow[i % rainbow.length]));
    chime();
  });
  document.getElementById("show-off").addEventListener("click", () => {
    celebrate();
    say("Your unicorn looks beautiful!");
  });
}

function setupDrawPad() {
  const canvas = document.getElementById("draw-pad");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let color = "#ff6fb5", size = 12, mode = "brush", stamp = "⭐", drawing = false, last = null, hue = 0;

  function fit() {
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const saved = canvas.width ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (saved) ctx.putImageData(saved, 0, 0);
  }
  fit();
  window.addEventListener("resize", fit);

  function point(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  canvas.addEventListener("pointerdown", e => {
    const p = point(e);
    if (mode === "stamp") {
      ctx.font = (size * 3.5) + "px serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(stamp, p.x, p.y);
      boop();
      return;
    }
    drawing = true;
    last = p;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", e => {
    if (!drawing) return;
    const p = point(e);
    hue = (hue + 4) % 360;
    ctx.strokeStyle = mode === "rainbow" ? "hsl(" + hue + ", 90%, 65%)" : color;
    ctx.lineWidth = size;
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last = p;
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach(ev => canvas.addEventListener(ev, () => { drawing = false; }));

  document.querySelectorAll("[data-pen]").forEach(s => s.addEventListener("click", () => { color = s.dataset.pen; mode = "brush"; boop(); }));
  document.querySelectorAll("[data-stamp]").forEach(s => s.addEventListener("click", () => { stamp = s.dataset.stamp; mode = "stamp"; boop(); }));
  document.getElementById("rainbow-pen").addEventListener("click", () => { mode = "rainbow"; chime(); });
  document.getElementById("pen-size").addEventListener("input", e => { size = Number(e.target.value); });
  document.getElementById("clear-pad").addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    popSound();
  });
  document.getElementById("done-drawing").addEventListener("click", () => {
    celebrate();
    say("What a beautiful picture!");
  });
}

/* ---------- Start the fun on every page ---------- */
document.addEventListener("DOMContentLoaded", () => {
  addSoundButton();
  drifters();
  setupFlyLinks();
  setTimeout(() => parade(false), 400);   // a friend runs by when a page opens
  if (document.body.dataset.balloons === "yes") setTimeout(balloons, 800);
  document.addEventListener("pointerdown", e => sparkleAt(e.clientX, e.clientY));
  setupGames();
  setupDressUp();
  setupDrawPad();
});
