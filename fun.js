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
    // unicorn-show.js opens the flying Unicorn Show; fall back to confetti if it's missing
    if (typeof openUnicornShow === "function") return openUnicornShow();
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

/* ===========================================================
   MORE FUN (bonus): daily love note, pop-able bubbles,
   peekaboo friends, wishing stars, surprise gift, dance party,
   bouncy titles, and a talking star counter.
   None of this gives stars, so the reward system stays fair.
   =========================================================== */

/* ---------- Daily love note from Daddy (a new one every day) ---------- */
const DAILY_NOTES = [
  "Good morning, Nia! 🌞 I love you to the moon and back!",
  "Nia, you are my sunshine! ☀️ I hope your day is sparkly!",
  "I'm so proud of you, Nia! 💖 You are so smart!",
  "Hi Nia! 🦄 The unicorn says Daddy loves you SO much!",
  "You are brave, kind, and super fun, Nia! 🌈",
  "I hope you have the BEST day, princess! 👑",
  "Nia, you make my heart so happy! 💕",
  "Big hugs and kisses, Nia! 🤗 I love you!",
  "You can do hard things, Nia! ⭐ I believe in you!",
  "I hope you laugh a lot today, Nia! 😄",
  "Nia, you are one of a kind! 🦋 Love you always!",
  "Sending you a giant rainbow hug, Nia! 🌈🤗",
  "You are a super star, Nia! ⭐ Keep shining!",
  "I love you more than all the stars in the sky! ✨",
  "Be kind and have fun today, Nia! 🌸",
  "Nia, I'm thinking about you! 💭💖",
  "You are so loved, Nia! 💜 Always and forever!",
  "Hope your day is as sweet as a cupcake! 🧁",
  "Nia, you are my favorite girl in the whole world! 🌎💖",
  "Try something new today, Nia! You've got this! 💪",
  "I love your big smile, Nia! 😊",
  "Dance, sing, and play today, Nia! 💃🎶",
  "You are beautiful inside and out, Nia! 🌷",
  "Daddy loves you bigger than the ocean! 🌊💙",
  "Hi sweetie! 🦄 I hope today is magical!",
  "You make every day better, Nia! 🌟",
  "Nia, you are so creative! 🎨 Make something pretty today!",
  "I love you, I love you, I love you! 💖💖💖",
  "Every day with you is my favorite day, Nia! 🎀",
  "Have a sparkly, giggly, happy day, Nia! ✨😆",
  "Remember: Daddy is always on your team! 🏆💖"
];
function todaysNote() {
  const now = new Date();
  // count days so the note changes every morning
  const dayNumber = Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86400000);
  return DAILY_NOTES[dayNumber % DAILY_NOTES.length];
}
/* Play Daddy's recorded voice for a note (audio/note-0.mp3 ... note-30.mp3).
   Falls back to the browser voice if a clip is missing. */
const noteVoice = new Audio();
function readNoteAloud(clip, fallbackText) {
  if (isMuted()) return;
  noteVoice.pause();
  noteVoice.src = "audio/" + clip + ".mp3";
  noteVoice.currentTime = 0;
  noteVoice.play().catch(() => say(fallbackText));
}
function readTodaysNote() {
  const text = todaysNote();
  readNoteAloud("note-" + DAILY_NOTES.indexOf(text), text.replace(/[^\w\s!',.?]/g, "") + " Love, Daddy");
}
function setupDailyNote() {
  const box = document.createElement("div");
  box.className = "love-note";
  box.innerHTML =
    '<div class="love-paper" role="button" tabindex="0" aria-label="Read Daddy\'s note">' +
      '<button class="love-close" aria-label="Close note">✖</button>' +
      '<div class="love-msg"></div>' +
      '<div class="love-sign">Love, Daddy 💖</div>' +
    "</div>" +
    '<button class="love-unicorn" aria-label="Open Daddy\'s note">🦄<span class="love-envelope">💌</span></button>';
  document.body.appendChild(box);
  box.querySelector(".love-msg").textContent = todaysNote();

  const paper = box.querySelector(".love-paper");
  const hearts = () => {
    for (let i = 0; i < 5; i++) {
      const h = document.createElement("div");
      h.className = "love-heart";
      h.textContent = ["💖", "💕", "💗", "💜"][i % 4];
      h.style.left = (20 + Math.random() * 60) + "%";
      h.style.animationDelay = (i * 0.2) + "s";
      paper.appendChild(h);
      setTimeout(() => h.remove(), 2200);
    }
  };
  const open = () => { box.classList.add("open"); hearts(); chime(); };
  const close = () => box.classList.remove("open");

  box.querySelector(".love-unicorn").addEventListener("click", () => {
    if (box.classList.contains("open")) { close(); return; }
    open();
    readTodaysNote();
  });
  box.querySelector(".love-close").addEventListener("click", e => { e.stopPropagation(); close(); boop(); });
  paper.addEventListener("click", () => {        // tap the note to hear Daddy read it
    hearts();
    readTodaysNote();
  });
  box.querySelector(".love-close").addEventListener("click", () => noteVoice.pause());

  // Birthday sticky note: tap it to hear it read out loud too
  const bdayNote = document.getElementById("birthday-note");
  if (bdayNote) {
    bdayNote.style.cursor = "pointer";
    bdayNote.title = "Tap to hear it!";
    bdayNote.addEventListener("click", e => {
      if (e.target.closest("button")) { noteVoice.pause(); return; }   // the ✖ just closes it
      const now = new Date();
      const age = now.getFullYear() - BIRTH_YEAR;
      readNoteAloud("bday-note-" + age, "Happy Birthday, " + KID_NAME + "! You are " + age + " today! Love, Daddy");
    });
  }

  // Pop open by itself on the Home page (not on her birthday; the birthday note shows then)
  const t = new Date();
  const isBday = t.getMonth() + 1 === BIRTHDAY_MONTH && t.getDate() === BIRTHDAY_DAY;
  if (document.getElementById("birthday-note") && !isBday) setTimeout(open, 1600);
}

/* ---------- Only float things on the calm pages (not over games or drawing) ---------- */
function calmPage() {
  return !document.querySelector("canvas, #lock-box, #game-box");
}
function friendBurst(x, y, bits) {
  for (let i = 0; i < 8; i++) {
    const s = document.createElement("div");
    s.className = "sparkle big-sparkle";
    s.textContent = bits[i % bits.length];
    s.style.left = (x - 14) + "px";
    s.style.top = (y - 14) + "px";
    const a = (Math.PI * 2 * i) / 8;
    s.style.setProperty("--dx", Math.cos(a) * 80 + "px");
    s.style.setProperty("--dy", Math.sin(a) * 80 + "px");
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 750);
  }
}

/* ---------- Bubbles with friends inside: tap to pop! ---------- */
const BUBBLE_FRIENDS = [
  ["🦄", "Unicorn!"], ["🐰", "Bunny!"], ["🐱", "Kitty says meow!"], ["🐶", "Puppy says woof woof!"],
  ["🦋", "Butterfly!"], ["🌸", "Flower!"], ["🐼", "Panda!"], ["🍓", "Strawberry! Yum!"],
  ["🧁", "Cupcake!"], ["🍭", "Lollipop!"], ["🐠", "Fishy!"], ["🐥", "Peep peep, baby chick!"],
  ["👑", "A crown for a princess!"], ["🎀", "Pretty bow!"], ["🐸", "Ribbit, froggy!"], ["🌈", "Rainbow!"]
];
function spawnBubble() {
  if (document.hidden || document.querySelectorAll(".bubble").length >= 3) return;
  const [face, words] = BUBBLE_FRIENDS[Math.floor(Math.random() * BUBBLE_FRIENDS.length)];
  const b = document.createElement("button");
  b.className = "bubble";
  b.setAttribute("aria-label", "Pop the bubble");
  b.textContent = face;
  b.style.left = (6 + Math.random() * 80) + "vw";
  b.style.animationDuration = (9 + Math.random() * 4) + "s";
  b.addEventListener("click", e => {
    popSound();
    friendBurst(e.clientX, e.clientY, ["💖", "✨", face, "💜"]);
    say(words);
    b.remove();
  });
  b.addEventListener("animationend", () => b.remove());
  document.body.appendChild(b);
}

/* ---------- Peekaboo! A friend peeks in from the side ---------- */
function peekaboo() {
  if (document.hidden || document.querySelector(".peeker")) return;
  const friends = ["🐰", "🐱", "🦄", "🐶", "🐼", "🐵", "🦊", "🐨"];
  const p = document.createElement("button");
  const side = Math.random() < .5 ? "left" : "right";
  p.className = "peeker " + side;
  p.setAttribute("aria-label", "Peekaboo friend");
  p.textContent = friends[Math.floor(Math.random() * friends.length)];
  p.style.top = (25 + Math.random() * 50) + "vh";
  p.addEventListener("click", e => {
    tone(660, 0, .12); tone(880, .12, .12); tone(1100, .24, .2);   // giggle
    say("Peekaboo! I see you, " + KID_NAME + "!");
    friendBurst(e.clientX, e.clientY, ["💕", "✨", "⭐"]);
    p.classList.add("found");
    setTimeout(() => p.remove(), 700);
  });
  document.body.appendChild(p);
  setTimeout(() => { if (p.isConnected && !p.classList.contains("found")) { p.classList.add("hide"); setTimeout(() => p.remove(), 600); } }, 5000);
}

/* ---------- Wishing star: catch it and make a wish ---------- */
function wishingStar() {
  if (document.hidden || document.querySelector(".wish-star")) return;
  const s = document.createElement("button");
  s.className = "wish-star";
  s.setAttribute("aria-label", "Catch the wishing star");
  s.innerHTML = '<span>🌠</span>';
  s.style.top = (8 + Math.random() * 25) + "vh";
  s.addEventListener("click", e => {
    chime();
    friendBurst(e.clientX, e.clientY, ["⭐", "🌈", "✨", "💫"]);
    bigWords("You caught a wish! 🌠");
    say("You caught a wishing star! Close your eyes and make a wish, " + KID_NAME + "!");
    s.remove();
  });
  s.addEventListener("animationend", () => s.remove());
  document.body.appendChild(s);
}

function bigWords(text) {
  const pop = document.createElement("div");
  pop.className = "great-job";
  pop.textContent = text;
  document.body.appendChild(pop);
  setTimeout(() => pop.remove(), 1900);
}

/* ---------- Rain of anything (hearts, crowns, ...) ---------- */
function rain(bits, count) {
  for (let i = 0; i < (count || 22); i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.textContent = bits[Math.floor(Math.random() * bits.length)];
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDelay = Math.random() * 0.8 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3000);
  }
}

/* ---------- Surprise gift: a different surprise every tap ---------- */
const JOKES = [
  ["What do you call a sleeping dinosaur?", "A dino-snore!"],
  ["Why did the cookie go to the doctor?", "It felt crummy!"],
  ["What do unicorns call their dad?", "Pop-corn!"],
  ["What do you call a bear with no teeth?", "A gummy bear!"],
  ["Why do bees have sticky hair?", "Because they use honey combs!"],
  ["What do you call a cow that eats grass?", "A lawn moo-er!"],
  ["What is a cat's favorite color?", "Purr-ple!"]
];
function surprise() {
  const pick = Math.floor(Math.random() * 7);
  if (pick === 0) {
    const [q, a] = JOKES[Math.floor(Math.random() * JOKES.length)];
    bigWords("😆 Joke time!");
    say(q + " ... " + a);
  } else if (pick === 1) {
    rain(["💖", "💕", "💗", "💜", "❤️"], 30); say("It's raining hearts!");
  } else if (pick === 2) {
    rain(["👑", "💎", "✨"], 20); say("Princess " + KID_NAME + ", you are royalty!");
  } else if (pick === 3) {
    const r = document.createElement("div"); r.className = "rainbow-sweep"; document.body.appendChild(r);
    setTimeout(() => r.remove(), 2600); say("Whoa! A giant rainbow!");
  } else if (pick === 4) {
    for (let i = 0; i < 3; i++) setTimeout(() => parade(true), i * 500); say("Here comes the parade!");
  } else if (pick === 5) {
    const sounds = [["🐮", "The cow says moo!"], ["🐷", "The piggy says oink oink!"], ["🦆", "The duck says quack quack!"], ["🐑", "The sheep says baa!"], ["🦁", "The lion says ROAR!"]];
    const [face, words] = sounds[Math.floor(Math.random() * sounds.length)];
    bigWords(face); say(words);
  } else {
    rain(["🍦", "🧁", "🍭", "🍩", "🍓"], 22); say("Yummy treats everywhere!");
  }
}

/* ---------- Dance party! ---------- */
let dancing = false;
function danceParty() {
  if (dancing) return;
  dancing = true;
  document.body.classList.add("disco");
  say("Dance party!");
  // a bouncy little tune (respects the sound button)
  const tune = [523, 659, 784, 659, 523, 659, 784, 1047, 880, 784, 659, 784, 523, 659, 523, 392];
  tune.forEach((f, i) => tone(f, .5 + i * .28, .22, "square"));
  const notes = setInterval(() => rain(["🎵", "🎶", "💃", "🪩", "✨"], 4), 600);
  setTimeout(() => { clearInterval(notes); document.body.classList.remove("disco"); dancing = false; }, 6000);
}

/* ---------- The fun buttons on the side ---------- */
function addFunDock() {
  const dock = document.createElement("div");
  dock.className = "fun-dock";
  dock.innerHTML =
    '<button class="dock-btn gift" aria-label="Surprise gift">🎁</button>' +
    '<button class="dock-btn" aria-label="Dance party">💃</button>';
  document.body.appendChild(dock);
  const [gift, dance] = dock.querySelectorAll("button");
  gift.addEventListener("click", () => { gift.classList.remove("shake"); void gift.offsetWidth; gift.classList.add("shake"); surprise(); });
  dance.addEventListener("click", danceParty);
}

/* ---------- Tap a page title: letters jump and it reads it out loud ---------- */
function bouncyTitle() {
  const h1 = document.querySelector("main h1");
  if (!h1 || h1.children.length) return;
  const text = h1.textContent;
  h1.textContent = "";
  Array.from(text).forEach((ch, i) => {
    const s = document.createElement("span");
    s.className = "jump-letter";
    s.textContent = ch;
    s.style.setProperty("--i", i);
    h1.appendChild(s);
  });
  h1.style.cursor = "pointer";
  h1.addEventListener("click", () => {
    h1.classList.remove("jumping"); void h1.offsetWidth; h1.classList.add("jumping");
    say(text.replace(/[^\w\s!',.?]/g, ""));
  });
}

/* ---------- Tap the star counter: stars spin and it says how many ---------- */
function talkingStars() {
  const c = document.querySelector(".star-counter");
  if (!c) return;
  c.style.cursor = "pointer";
  c.addEventListener("click", e => {
    const n = currentStars();
    friendBurst(e.clientX, e.clientY, ["⭐", "🌟", "✨"]);
    c.classList.remove("spin"); void c.offsetWidth; c.classList.add("spin");
    say("You have " + n + (n === 1 ? " star!" : " stars!") + " Way to go!");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupDailyNote();
  addFunDock();
  bouncyTitle();
  talkingStars();
  if (calmPage()) {
    setTimeout(spawnBubble, 2500);
    setInterval(spawnBubble, 6000);
    setInterval(peekaboo, 25000);
    setTimeout(peekaboo, 12000);
    setInterval(wishingStar, 50000);
    setTimeout(wishingStar, 20000);
  }
});
