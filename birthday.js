/* ===========================================================
   birthday.js — the birthday banner at the top of the Home page
   - counts the sleeps until Nia's birthday (flip tiles)
   - a unicorn gallops along a bar toward the cake
   - tap the cake: Happy Birthday plays, then blow out the candles
   - "I'm 4!" button: big "I'm 4... next year I'll be 5!"
   Uses BIRTHDAY_MONTH, BIRTHDAY_DAY, BIRTH_YEAR, KID_NAME from
   script.js, and celebrate / isMuted / sparkleAt from the others.
   =========================================================== */
(function () {
  const banner = document.getElementById("bday-banner");
  if (!banner) return;

  const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
                  "August", "September", "October", "November", "December"];
  const muted = () => (typeof isMuted === "function" && isMuted());
  // confetti only (no "You did it!" banner on top of the big numbers)
  const confetti = () => {
    if (typeof _originalCelebrate === "function") _originalCelebrate();
    else if (typeof celebrate === "function") celebrate();
  };

  /* ---------- dates ---------- */
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const thisYearsBday = new Date(today.getFullYear(), BIRTHDAY_MONTH - 1, BIRTHDAY_DAY);
  const isBirthday = today.getTime() === thisYearsBday.getTime();
  const hadBdayThisYear = today >= thisYearsBday;
  const age = today.getFullYear() - BIRTH_YEAR - (hadBdayThisYear ? 0 : 1);
  const nextBday = hadBdayThisYear && !isBirthday
    ? new Date(today.getFullYear() + 1, BIRTHDAY_MONTH - 1, BIRTHDAY_DAY)
    : thisYearsBday;
  const lastBday = new Date(nextBday.getFullYear() - 1, BIRTHDAY_MONTH - 1, BIRTHDAY_DAY);
  const sleeps = Math.round((nextBday - today) / 86400000);
  const turning = isBirthday ? age : age + 1;

  /* ---------- voice clips ---------- */
  const voice = new Audio();
  function playClip(name) {
    if (muted()) return;
    voice.pause();
    voice.src = "audio/" + name + ".mp3";
    voice.play().catch(() => {});
  }

  /* ---------- countdown tiles + unicorn bar ---------- */
  const tiles = document.getElementById("bday-tiles");
  const label = document.getElementById("bday-label");
  const dateLine = document.getElementById("bday-date");
  if (isBirthday) {
    tiles.innerHTML = '<span class="bday-tile word">🎉 TODAY! 🎉</span>';
    label.textContent = "Happy Birthday, " + KID_NAME + "! You're " + age + " today! 🦄💖";
    dateLine.textContent = "It's " + MONTHS[BIRTHDAY_MONTH - 1] + " " + BIRTHDAY_DAY + " — party time!";
    setTimeout(() => { if (typeof celebrate === "function") celebrate(); }, 700);
  } else {
    // count up from 0 to the real number, tile by tile
    const digits = String(sleeps).split("");
    tiles.innerHTML = digits.map(() => '<span class="bday-tile">0</span>').join("");
    const tileEls = [...tiles.children];
    let n = 0;
    const steps = 24;
    const counter = setInterval(() => {
      n++;
      const shown = String(Math.round(sleeps * n / steps)).padStart(digits.length, "0");
      tileEls.forEach((t, i) => { t.textContent = shown[i]; });
      if (n >= steps) clearInterval(counter);
    }, 45);
    label.textContent = (sleeps === 1 ? "sleep" : "sleeps") + " 😴 until " + KID_NAME + " turns " + turning + "! 🎂";
    const weeks = Math.floor(sleeps / 7);
    dateLine.textContent = "Birthday: " + MONTHS[BIRTHDAY_MONTH - 1] + " " + BIRTHDAY_DAY +
      (weeks >= 2 ? " · that's about " + weeks + " weeks!" : " · almost here!");
  }
  // how far through the year she is (from last birthday to the next one)
  const progress = isBirthday ? 100 : Math.max(2, Math.min(100, 100 * (today - lastBday) / (nextBday - lastBday)));
  setTimeout(() => {
    document.getElementById("bday-fill").style.width = progress + "%";
    document.getElementById("bday-runner").style.left = progress + "%";
  }, 300);

  // tap the countdown to hear about it
  tiles.style.cursor = "pointer";
  tiles.addEventListener("click", () => {
    playClip(isBirthday ? "bday-today-" + age : "bday-coming");
    const r = tiles.getBoundingClientRect();
    if (typeof sparkleAt === "function") sparkleAt(r.left + r.width / 2, r.top + r.height / 2);
  });

  /* ---------- cake: sing, then blow out the candles ---------- */
  const cake = document.getElementById("bday-cake");
  const candleBox = document.getElementById("bday-candles");
  const candleCount = Math.max(1, Math.min(10, age));
  candleBox.innerHTML = '<span class="bday-candle"><span class="bday-flame"></span></span>'.repeat(candleCount);

  // Happy Birthday (public domain) as [frequency, beats]
  const G4 = 392, A4 = 440, B4 = 494, C5 = 523, D5 = 587, E5 = 659, F5 = 698, G5 = 784;
  const SONG = [
    [G4, .75], [G4, .25], [A4, 1], [G4, 1], [C5, 1], [B4, 2],
    [G4, .75], [G4, .25], [A4, 1], [G4, 1], [D5, 1], [C5, 2],
    [G4, .75], [G4, .25], [G5, 1], [E5, 1], [C5, 1], [B4, 1], [A4, 2],
    [F5, .75], [F5, .25], [E5, 1], [C5, 1], [D5, 1], [C5, 2.5]
  ];
  let ctx = null, busy = false;
  function sing(done) {
    if (muted()) { setTimeout(done, 400); return; }
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      const beat = 0.42;
      let t = ctx.currentTime + 0.05;
      SONG.forEach(([f, beats]) => {
        const len = beats * beat;
        [1, 2].forEach((mult, i) => {             // melody + a soft sparkle an octave up
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = i ? "sine" : "triangle";
          o.frequency.value = f * mult;
          const vol = i ? 0.03 : 0.14;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, t + len * 0.95);
          o.connect(g).connect(ctx.destination);
          o.start(t); o.stop(t + len);
        });
        t += len;
      });
      setTimeout(done, (t - ctx.currentTime) * 1000 + 150);
    } catch (e) { setTimeout(done, 400); }
  }
  cake.addEventListener("click", () => {
    if (busy) return;
    if (cake.classList.contains("out")) {          // tap again: light them back up
      cake.classList.remove("out");
      if (typeof chime === "function") chime();
      return;
    }
    busy = true;
    cake.classList.add("singing");
    sing(() => {
      cake.classList.remove("singing");
      playClip("bday-wish");
      setTimeout(() => {
        cake.classList.add("out");
        candleBox.querySelectorAll(".bday-candle").forEach(c => {
          const puff = document.createElement("span");
          puff.className = "bday-smoke";
          puff.textContent = "💨";
          c.appendChild(puff);
          setTimeout(() => puff.remove(), 1400);
        });
        confetti();
        busy = false;
      }, 2600);
    });
  });

  /* ---------- "I'm 4!" ---------- */
  const ageNum = document.getElementById("bday-age-num");
  const ageBtn = document.getElementById("bday-age-btn");
  const pop = document.getElementById("bday-pop");
  document.body.appendChild(pop);   // so it covers the whole screen, menu too
  ageNum.textContent = age;
  ageBtn.innerHTML = isBirthday
    ? "🎂 I'm " + age + " today!"
    : "✋ I'm " + age + "!<small>...but next year I'll be " + (age + 1) + "! 🎉</small>";

  let popTimer = null;
  function openPop() {
    clearTimeout(popTimer);
    pop.classList.remove("hidden", "step2");
    if (isBirthday) {
      pop.querySelector(".bday-pop-now").innerHTML = "🎂 Today I'm <b>" + age + "</b>";
      pop.querySelector(".bday-pop-next").innerHTML = "HAPPY BIRTHDAY, " + KID_NAME.toUpperCase() + "! 🦄💖";
      playClip("bday-today-" + age);
    } else {
      pop.querySelector(".bday-pop-now").innerHTML = "I'm <b>" + age + "</b>";
      pop.querySelector(".bday-pop-next").innerHTML = "...but next year<br>I'll be <b>" + (age + 1) + "</b>🎉";
      playClip("bday-age-" + age);
    }
    if (!pop.querySelector(".tap-close")) {
      pop.insertAdjacentHTML("beforeend", '<div class="tap-close">tap anywhere to go back</div>');
    }
    popTimer = setTimeout(() => {
      pop.classList.add("step2");
      confetti();
    }, 1900);
  }
  function closePop() {
    clearTimeout(popTimer);
    pop.classList.add("hidden");
    voice.pause();
  }
  ageBtn.addEventListener("click", openPop);
  ageNum.style.cursor = "pointer";
  ageNum.addEventListener("click", openPop);
  pop.addEventListener("click", closePop);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !pop.classList.contains("hidden")) closePop(); });
})();
