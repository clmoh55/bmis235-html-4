/* ===========================================================
   Nia's Star Academy — script.js
   JavaScript runs in YOUR browser (HTML-4 slide 9).
   Stars are saved in localStorage = data that lives on THIS
   device's browser (slide 11: "three places data can live").
   =========================================================== */

/* ---------- Settings you can change later ---------- */
const KID_NAME = "Nia";
const BIRTHDAY_MONTH = 8;   // August
const BIRTHDAY_DAY = 6;
const BIRTH_YEAR = 2022;    // used to show her age; delete if you'd rather not publish it

/* ---------- Stars: save / load ---------- */
function getStars() {
  try { return Number(localStorage.getItem("stars")) || 0; } catch (e) { return 0; }
}
function setStars(n) {
  try { localStorage.setItem("stars", String(n)); } catch (e) { /* storage blocked: still works for this visit */ }
  window._stars = n;
  updateStarCounter();
}
function currentStars() {
  return window._stars !== undefined ? window._stars : getStars();
}
function addStars(n, reason) {
  setStars(currentStars() + n);
  celebrate();
  return reason;
}
function updateStarCounter() {
  document.querySelectorAll(".star-count").forEach(el => el.textContent = currentStars());
}

/* Remember which lessons are finished so stars are only earned once */
function isDone(id) {
  try { return localStorage.getItem("done-" + id) === "yes"; } catch (e) { return false; }
}
function markDone(id) {
  try { localStorage.setItem("done-" + id, "yes"); } catch (e) {}
  const card = document.querySelector('[data-lesson="' + id + '"]');
  if (card) card.classList.add("done");
}
/* Finish a lesson: give stars the first time only */
function finishLesson(id, stars) {
  if (isDone(id)) return "You already earned this one! ⭐";
  markDone(id);
  addStars(stars);
  return "Yay! +" + stars + " ⭐";
}

/* ---------- Confetti party ---------- */
function celebrate() {
  const bits = ["⭐", "💖", "🦄", "🌈", "✨", "🎀", "💜"];
  for (let i = 0; i < 24; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.textContent = bits[Math.floor(Math.random() * bits.length)];
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 2600);
  }
}

/* ---------- Read words out loud (great for a 4-year-old) ---------- */
function say(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.85;
  u.pitch = 1.3;
  speechSynthesis.speak(u);
}

/* ---------- Birthday sticky note (shows on Aug 6) ---------- */
/* The age she turns on her next birthday (or today, if today is the day) */
function birthdayAge() {
  const t = new Date();
  const passed = t.getMonth() + 1 > BIRTHDAY_MONTH || (t.getMonth() + 1 === BIRTHDAY_MONTH && t.getDate() > BIRTHDAY_DAY);
  return t.getFullYear() - BIRTH_YEAR + (passed ? 1 : 0);
}
function showBirthdayNote(force) {
  const note = document.getElementById("birthday-note");
  if (!note) return;
  const today = new Date();
  const isBirthday = today.getMonth() + 1 === BIRTHDAY_MONTH && today.getDate() === BIRTHDAY_DAY;
  if (isBirthday || force) {
    const age = birthdayAge();
    note.querySelector(".msg").innerHTML =
      "🎂 Happy Birthday, " + KID_NAME + "!<br>You are " + age + " today! 🦄💖<br>Love, Daddy";
    note.classList.add("show");
    if (isBirthday) celebrate();
  }
}
function daysUntilBirthday() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let next = new Date(today.getFullYear(), BIRTHDAY_MONTH - 1, BIRTHDAY_DAY);
  if (next < today) next = new Date(today.getFullYear() + 1, BIRTHDAY_MONTH - 1, BIRTHDAY_DAY);
  return Math.round((next - today) / 86400000);
}

/* ---------- Generic quiz button helper ----------
   Any button with data-quiz="lessonId" data-correct="yes|no"
   and a sibling .feedback element works automatically. */
function setupQuizzes() {
  document.querySelectorAll("[data-quiz]").forEach(btn => {
    btn.addEventListener("click", () => {
      const box = btn.closest(".quiz");
      const fb = box.querySelector(".feedback");
      if (btn.dataset.correct === "yes") {
        fb.className = "feedback good";
        fb.textContent = btn.dataset.why + " " + finishLesson(btn.dataset.quiz, Number(box.dataset.stars || 1));
      } else {
        fb.className = "feedback bad";
        fb.textContent = "Not quite! " + (btn.dataset.why || "Try again 💜");
      }
    });
  });
}

/* ---------- Lesson: Head vs Body sorting game ---------- */
function setupSortGame() {
  const pool = document.getElementById("chip-pool");
  if (!pool) return;
  let picked = null;
  pool.parentElement.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach(c => c.classList.remove("selected"));
      picked = chip;
      chip.classList.add("selected");
    });
  });
  document.querySelectorAll(".bucket").forEach(bucket => {
    bucket.addEventListener("click", e => {
      if (!picked || e.target.classList.contains("chip")) return;
      bucket.appendChild(picked);
      picked.classList.remove("selected");
      picked = null;
    });
  });
  document.getElementById("check-sort").addEventListener("click", () => {
    const fb = document.getElementById("sort-feedback");
    const chips = document.querySelectorAll(".sort-area .chip");
    let wrong = 0;
    chips.forEach(c => {
      const inBucket = c.parentElement.dataset.bucket;
      if (inBucket !== c.dataset.goes) wrong++;
    });
    if (pool.children.length > 0) {
      fb.className = "feedback bad";
      fb.textContent = "Move every tag into a box first!";
    } else if (wrong > 0) {
      fb.className = "feedback bad";
      fb.textContent = wrong + " tag(s) are in the wrong box. Remember: head = info ABOUT the page, body = what you SEE.";
    } else {
      fb.className = "feedback good";
      fb.textContent = "Perfect! " + finishLesson("headbody", 2);
    }
  });
}

/* ---------- Lesson: One stylesheet changes every page ---------- */
function setupStylesheetDemo() {
  const picker = document.getElementById("brand-color");
  if (!picker) return;
  const pages = document.querySelector(".mini-pages");
  const line = document.getElementById("css-line");
  picker.addEventListener("input", () => {
    pages.style.setProperty("--demo-color", picker.value);
    line.textContent = picker.value;
  });
  document.getElementById("css-done").addEventListener("click", () => {
    document.getElementById("css-feedback").textContent =
      "See? One file, every page. " + finishLesson("stylesheet", 2);
  });
}

/* ---------- ABC page ---------- */
const ABC = [
  ["A", "Apple", "🍎"], ["B", "Butterfly", "🦋"], ["C", "Crown", "👑"], ["D", "Dog", "🐶"],
  ["E", "Elephant", "🐘"], ["F", "Flower", "🌸"], ["G", "Gift", "🎁"], ["H", "Heart", "💖"],
  ["I", "Ice cream", "🍦"], ["J", "Juice", "🧃"], ["K", "Kite", "🪁"], ["L", "Lipstick", "💄"],
  ["M", "Music", "🎵"], ["N", "Nail polish", "💅"], ["O", "Owl", "🦉"], ["P", "Princess", "👸"],
  ["Q", "Queen", "👑"], ["R", "Rainbow", "🌈"], ["S", "Star", "⭐"], ["T", "Tiara", "👑"],
  ["U", "Unicorn", "🦄"], ["V", "Violin", "🎻"], ["W", "Watch", "⌚"], ["X", "Xylophone", "🎶"],
  ["Y", "Yo-yo", "🪀"], ["Z", "Zebra", "🦓"]
];
function setupABC() {
  const grid = document.getElementById("abc-grid");
  if (!grid) return;
  const big = document.getElementById("big-letter");
  const word = document.getElementById("big-word");
  const pic = document.getElementById("big-pic");
  const tapped = new Set();

  ABC.forEach(([letter, w, emoji]) => {
    const b = document.createElement("button");
    b.className = "letter";
    b.textContent = letter;
    b.addEventListener("click", () => {
      if (findTarget) return checkFind(letter, b);
      big.textContent = letter + letter.toLowerCase();
      word.textContent = letter + " is for " + w;
      pic.textContent = emoji;
      say(letter + ". " + letter + " is for " + w);
      tapped.add(letter);
      if (tapped.size === 26) {
        document.getElementById("abc-feedback").textContent = "You tapped ALL the letters! " + finishLesson("abc-all", 3);
      }
    });
    grid.appendChild(b);
  });

  /* "Find the letter" game */
  let findTarget = null;
  let found = 0;
  const fb = document.getElementById("abc-feedback");
  function newRound() {
    findTarget = ABC[Math.floor(Math.random() * 26)][0];
    fb.className = "feedback";
    fb.textContent = "Find the letter " + findTarget + "! (" + found + "/5)";
    say("Can you find the letter " + findTarget + "?");
  }
  function checkFind(letter, btn) {
    if (letter === findTarget) {
      found++;
      say("Yes! Great job!");
      if (found >= 5) {
        findTarget = null;
        found = 0;
        fb.className = "feedback good";
        fb.textContent = "You found 5 letters! +1 ⭐";
        addStars(1);
      } else {
        newRound();
      }
    } else {
      say("That's " + letter + ". Try again!");
      btn.animate([{ transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "none" }], { duration: 250 });
    }
  }
  document.getElementById("find-game").addEventListener("click", () => { found = 0; newRound(); });
}

/* ---------- Rewards page ---------- */
function setupRewards() {
  const shop = document.getElementById("reward-shop");
  if (!shop) return;
  const ticket = document.getElementById("ticket");
  function refreshButtons() {
    shop.querySelectorAll("[data-cost]").forEach(btn => {
      btn.disabled = currentStars() < Number(btn.dataset.cost);
    });
  }
  shop.querySelectorAll("[data-cost]").forEach(btn => {
    btn.addEventListener("click", () => {
      const cost = Number(btn.dataset.cost);
      if (currentStars() < cost) return;
      setStars(currentStars() - cost);
      refreshButtons();
      if (btn.dataset.reward === "game") {
        startStarCatch();
        return;
      }
      ticket.innerHTML = "🎟️ COUPON 🎟️<br>" + btn.dataset.reward +
        "<br><small>Show this to Daddy to cash it in! 💖</small>";
      ticket.classList.remove("show");
      void ticket.offsetWidth; // restart animation
      ticket.classList.add("show");
      celebrate();
    });
  });
  refreshButtons();

  document.getElementById("reset-stars").addEventListener("click", () => {
    if (!confirmReset()) return;
    try {
      Object.keys(localStorage).forEach(k => { if (k === "stars" || k.startsWith("done-")) localStorage.removeItem(k); });
    } catch (e) {}
    setStars(0);
    refreshButtons();
  });
}
/* Parent check without a pop-up dialog: button must be clicked twice */
let resetArmed = false;
function confirmReset() {
  const btn = document.getElementById("reset-stars");
  if (!resetArmed) {
    resetArmed = true;
    btn.textContent = "Click again to reset ALL stars";
    setTimeout(() => { resetArmed = false; btn.textContent = "Parent: reset stars"; }, 4000);
    return false;
  }
  resetArmed = false;
  btn.textContent = "Parent: reset stars";
  return true;
}

/* ---------- Star Catch mini game (a reward) ---------- */
function startStarCatch() {
  const box = document.getElementById("game-box");
  const scoreEl = document.getElementById("game-score");
  const timeEl = document.getElementById("game-time");
  box.classList.add("show");
  box.scrollIntoView({ behavior: "smooth", block: "center" });
  box.querySelectorAll(".falling").forEach(f => f.remove());
  let score = 0, time = 20;
  scoreEl.textContent = score;
  timeEl.textContent = time;
  const things = ["⭐", "🦄", "💖", "🌈", "🎀", "⌚"];

  const spawner = setInterval(() => {
    const f = document.createElement("div");
    f.className = "falling";
    f.textContent = things[Math.floor(Math.random() * things.length)];
    f.style.left = Math.random() * (box.clientWidth - 50) + "px";
    f.style.top = "-50px";
    box.appendChild(f);
    const speed = 1.2 + Math.random() * 1.5;
    let y = -50;
    const mover = setInterval(() => {
      y += speed;
      f.style.top = y + "px";
      if (y > box.clientHeight) { clearInterval(mover); f.remove(); }
    }, 16);
    f.addEventListener("pointerdown", () => {
      score++;
      scoreEl.textContent = score;
      clearInterval(mover);
      f.textContent = "✨";
      setTimeout(() => f.remove(), 200);
    });
  }, 650);

  const clock = setInterval(() => {
    time--;
    timeEl.textContent = time;
    if (time <= 0) {
      clearInterval(clock);
      clearInterval(spawner);
      box.querySelectorAll(".falling").forEach(f => f.remove());
      const msg = document.createElement("div");
      msg.className = "falling";
      msg.style.cssText = "left:0;right:0;top:40%;text-align:center;font-size:2rem;color:white;";
      msg.textContent = "You caught " + score + "! 🎉";
      box.appendChild(msg);
      celebrate();
    }
  }, 1000);
}

/* ---------- Start everything when the page loads ---------- */
document.addEventListener("DOMContentLoaded", () => {
  window._stars = getStars();
  updateStarCounter();

  // Mark finished lesson cards
  document.querySelectorAll("[data-lesson]").forEach(card => {
    if (isDone(card.dataset.lesson)) card.classList.add("done");
  });

  // Highlight the current page in the menu
  // Cloudflare drops ".html" from addresses, so compare names without it
  const here = (location.pathname.split("/").pop() || "index").replace(".html", "");
  document.querySelectorAll("nav a").forEach(a => {
    if (a.getAttribute("href").replace(".html", "") === here) a.classList.add("active");
  });

  // Birthday countdown + note
  const countdown = document.getElementById("bday-countdown");
  if (countdown) {
    const d = daysUntilBirthday();
    countdown.textContent = d === 0 ? "TODAY! 🎉" : d + " days";
  }
  showBirthdayNote(false);
  const preview = document.getElementById("preview-bday");
  if (preview) preview.addEventListener("click", () => showBirthdayNote(true));
  const closeNote = document.querySelector("#birthday-note button");
  if (closeNote) closeNote.addEventListener("click", () => document.getElementById("birthday-note").classList.remove("show"));

  setupQuizzes();
  setupSortGame();
  setupStylesheetDemo();
  setupABC();
  setupRewards();
});
