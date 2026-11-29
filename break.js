/* ===========================================================
   break.js — Break Time page
   Nia's TV (videos unlocked with stars), unicorn & horse facts,
   fashion tips, and bubble breathing.
   Anything with say: "..." is read aloud by a recorded clip
   (tools/make_voices.py picks these up automatically).

   ADDING A VIDEO: copy a line in CLIPS below and change the id.
   The id is the part after "v=" in a YouTube address, e.g.
   youtube.com/watch?v=gvaeBYeN70g  ->  id: "gvaeBYeN70g"
   =========================================================== */
(function () {
  /* ---------------- The TV shelves ---------------- */
  const SHELVES = [
    { id: "learn",   icon: "🔤", label: "Learning",    cost: 0, say: "Learning clips! These are free." },
    { id: "bluey",   icon: "🐶", label: "Bluey",       cost: 3, say: "Bluey time!" },
    { id: "unicorn", icon: "🦄", label: "Unicorns",    cost: 2, say: "Unicorn clips!" },
    { id: "fashion", icon: "👗", label: "Fashion",     cost: 2, say: "Fashion clips!" },
    { id: "sleepy",  icon: "🌙", label: "Sleepy time", cost: 1, say: "Sleepy time. Let's get cozy." }
  ];

  // Every id below was checked on YouTube (official channels, embedding allowed).
  const CLIPS = [
    // Learning (free)
    { shelf: "learn", id: "783EsrHchXA", title: "Sing the Alphabet Song", from: "Sesame Street", mins: 3 },
    { shelf: "learn", id: "CU6x9olTzuo", title: "The Alphabet Song", from: "Jack Hartmann", mins: 4 },
    { shelf: "learn", id: "zxIpA5nF_LY", title: "What's Your Favorite Color?", from: "Super Simple Songs", mins: 2 },
    { shelf: "learn", id: "k4i6fu0bTQ8", title: "Count to Ten", from: "Numberblocks", mins: 11 },
    // Bluey
    { shelf: "bluey", id: "gvaeBYeN70g", title: "Unicorse", from: "Bluey", mins: 7 },
    { shelf: "bluey", id: "xWyjy7SyirA", title: "Keepy Uppy", from: "Bluey (Disney Jr.)", mins: 7 },
    { shelf: "bluey", id: "oG7NTtwqvx4", title: "Blocks (mini)", from: "Bluey", mins: 3 },
    { shelf: "bluey", id: "gRVRNcSEg5c", title: "Browny Bear (mini)", from: "Bluey", mins: 3 },
    // Unicorns
    { shelf: "unicorn", id: "RLOOOjGAM1s", title: "Unicorn of Dreams Yoga", from: "Cosmic Kids Yoga", mins: 17 },
    { shelf: "unicorn", id: "9Eg-rk2P1Ks", title: "Draw a Unicorn", from: "Art for Kids Hub", mins: 10 },
    { shelf: "unicorn", id: "r6cJl89axqY", title: "Draw a Cute Unicorn", from: "Art for Kids Hub", mins: 11 },
    { shelf: "unicorn", id: "_btWt3vqKr4", title: "A Real Little Horse", from: "Nat Geo Kids", mins: 1 },
    // Fashion
    { shelf: "fashion", id: "cRML-kVWJsk", title: "Fashion Like This", from: "Barbie", mins: 1 },
    { shelf: "fashion", id: "-jBfb33_KHU", title: "Put On Your Shoes", from: "Super Simple Songs", mins: 3 },
    { shelf: "fashion", id: "yPpghGZyOKw", title: "Draw a Glass Slipper", from: "Art for Kids Hub", mins: 5 },
    // Sleepy time
    { shelf: "sleepy", id: "QQCnWvwrO8U", title: "Moon and Stars", from: "Cosmic Kids", mins: 10 },
    { shelf: "sleepy", id: "YtmjV49YEWs", title: "Your Little Star", from: "Cosmic Kids", mins: 6 },
    { shelf: "sleepy", id: "21LFz4jP6ig", title: "Sleepy Train", from: "Cosmic Kids", mins: 6 },
    { shelf: "sleepy", id: "a1dgkivX9-A", title: "Starfish", from: "Cosmic Kids", mins: 6 },
    { shelf: "sleepy", id: "TxoqJ0Pmux0", title: "Bluey: Sleepytime", from: "Bluey (Disney Jr.)", mins: 8 }
  ];

  /* ---------------- Facts and tips (all true!) ---------------- */
  const FACTS = [
    { icon: "\u{1F3F4}\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}", front: "Scotland's animal", back: "The unicorn is the national animal of Scotland!", say: "The unicorn is the national animal of Scotland!" },
    { icon: "🐴", front: "Baby horses", back: "A baby horse is called a foal. A baby unicorn would be a foal too!", say: "A baby horse is called a foal. A baby unicorn would be a foal too!" },
    { icon: "😴", front: "Sleepy horses", back: "Horses can take a nap standing up!", say: "Horses can take a nap standing up!" },
    { icon: "💅", front: "Horse feet", back: "Horse hooves are made of the same stuff as your fingernails!", say: "Horse hooves are made of the same stuff as your fingernails!" },
    { icon: "🐳", front: "Sea unicorn", back: "Narwhals are real whales with one long tooth that looks like a unicorn horn!", say: "Narwhals are real whales with one long tooth that looks like a unicorn horn!" },
    { icon: "👀", front: "Big eyes", back: "Horses have the biggest eyes of any animal that lives on land!", say: "Horses have the biggest eyes of any animal that lives on land!" },
    { icon: "🐎", front: "Ponies", back: "A pony is a small kind of horse.", say: "A pony is a small kind of horse." },
    { icon: "🌈", front: "Pretend magic", back: "Unicorns are pretend, so YOU get to pick what color yours is!", say: "Unicorns are pretend, so you get to pick what color yours is!" }
  ];
  const TIPS = [
    { icon: "💗💜", front: "Color friends", back: "Pink and purple are best friends. They look great together!", say: "Pink and purple are best friends. They look great together!" },
    { icon: "✨", front: "One sparkle", back: "Pick one sparkly thing to be the star of your outfit!", say: "Pick one sparkly thing to be the star of your outfit!" },
    { icon: "🌧️", front: "Rainy day", back: "Rain boots and a raincoat keep you dry AND cute!", say: "Rain boots and a raincoat keep you dry and cute!" },
    { icon: "🧣", front: "Cold day", back: "Wear layers: a shirt, then a sweater, then a coat!", say: "Wear layers! A shirt, then a sweater, then a coat!" },
    { icon: "🎀", front: "Match it", back: "Match your bow to your shoes for a super cute look!", say: "Match your bow to your shoes for a super cute look!" },
    { icon: "🌈", front: "Mix it", back: "Stripes and polka dots can be friends if they share a color!", say: "Stripes and polka dots can be friends if they share a color!" },
    { icon: "😁", front: "Best accessory", back: "The best thing you can wear is a big smile!", say: "The best thing you can wear is a big smile!" },
    { icon: "👚", front: "Fashion star", back: "Fashion stars fold their clothes and put them away!", say: "Fashion stars fold their clothes and put them away!" }
  ];

  const LINES = {
    cost1: { say: "Use one star to watch this?" },
    cost2: { say: "Use two stars to watch this?" },
    cost3: { say: "Use three stars to watch this?" },
    need: { say: "You need more stars! Finish a lesson to earn some." },
    yay: { say: "Yay! It's unlocked!" },
    watch: { say: "Let's watch!" },
    pin: { say: "Grown-up unlock!" },
    in: { say: "Breathe in." },
    out: { say: "Breathe out." },
    done: { say: "You did it! You are calm and cozy." }
  };

  /* ---------------- helpers ---------------- */
  const talk = t => { if (typeof say === "function") say(t); };
  const snd = n => { try { window[n] && window[n](); } catch (e) {} };
  const $ = id => document.getElementById(id);
  function el(tag, cls, html) { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  const isOpen = c => { try { return localStorage.getItem("clip-" + c.id) === "yes"; } catch (e) { return false; } };
  const openClip = c => { try { localStorage.setItem("clip-" + c.id, "yes"); } catch (e) {} };
  const shelfOf = c => SHELVES.find(s => s.id === c.shelf);
  const free = c => shelfOf(c).cost === 0;
  const stars = () => (typeof currentStars === "function" ? currentStars() : 0);

  /* ---------------- TV shelves ---------------- */
  let shelf = "learn";
  function drawTabs() {
    const tabs = $("shelf-tabs");
    tabs.innerHTML = "";
    SHELVES.forEach(s => {
      const b = el("button", "shelf-tab" + (s.id === shelf ? " on" : ""),
        `<span class="shelf-icon">${s.icon}</span>${s.label}<small>${s.cost ? s.cost + " ⭐ each" : "free!"}</small>`);
      b.setAttribute("role", "tab");
      b.addEventListener("click", () => { shelf = s.id; drawTabs(); drawClips(); talk(s.say); snd("boop"); });
      tabs.appendChild(b);
    });
  }
  function drawClips() {
    const grid = $("clip-grid");
    grid.innerHTML = "";
    CLIPS.filter(c => c.shelf === shelf).forEach((c, i) => {
      const unlocked = free(c) || isOpen(c);
      const card = el("button", "clip" + (unlocked ? "" : " locked"));
      card.style.setProperty("--i", i);
      card.innerHTML = `
        <span class="clip-thumb"><img src="https://i.ytimg.com/vi/${c.id}/hqdefault.jpg" alt="" loading="lazy">
          <span class="clip-badge">${unlocked ? "▶" : "🔒 " + shelfOf(c).cost + " ⭐"}</span></span>
        <span class="clip-title">${c.title}</span>
        <span class="clip-from">${c.from} · ${c.mins} min</span>`;
      card.addEventListener("click", () => (unlocked ? play(c) : askUnlock(c)));
      grid.appendChild(card);
    });
  }

  /* ---------------- pop-up ---------------- */
  const pop = $("tv-pop"), popTitle = $("tv-pop-title"), popBody = $("tv-pop-body");
  function openPop(title, wide) {
    popTitle.textContent = title;
    pop.classList.toggle("wide", !!wide);
    pop.classList.remove("hidden");
  }
  function closePop() { pop.classList.add("hidden"); popBody.innerHTML = ""; }   // clearing it stops the video
  $("tv-close").addEventListener("click", closePop);
  pop.addEventListener("click", e => { if (e.target === pop) closePop(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !pop.classList.contains("hidden")) closePop(); });

  function askUnlock(c) {
    const cost = shelfOf(c).cost, have = stars();
    openPop("🔒 " + c.title);
    const thumb = `<img class="tv-pop-thumb" src="https://i.ytimg.com/vi/${c.id}/hqdefault.jpg" alt="">`;
    if (have < cost) {
      popBody.innerHTML = thumb + `<p class="tv-big">You have ${have} ⭐. This one needs ${cost} ⭐.</p>
        <p>Finish a lesson or play a game to earn more stars!</p>
        <p><a class="btn" href="learn.html">💻 Earn stars</a> <button class="btn ghost" data-close>Not now</button></p>`;
      talk(LINES.need.say); snd("boop");
    } else {
      popBody.innerHTML = thumb + `<p class="tv-big">Use ${"⭐".repeat(cost)} to watch?</p>
        <p>You have ${have} ⭐. After this you'll have ${have - cost} ⭐.</p>
        <p><button class="btn yellow tv-yes">✅ Yes, unlock it!</button> <button class="btn ghost" data-close>Not now</button></p>`;
      talk(LINES["cost" + cost].say);
      popBody.querySelector(".tv-yes").addEventListener("click", () => {
        if (stars() < cost) return;
        setStars(stars() - cost);
        openClip(c);
        if (typeof celebrate === "function") celebrate();
        snd("chime"); talk(LINES.yay.say);
        drawClips();
        setTimeout(() => play(c), 900);
      });
    }
    popBody.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", closePop));
  }

  function play(c) {
    openPop("📺 " + c.title, true);
    const src = "https://www.youtube-nocookie.com/embed/" + c.id + "?autoplay=1&rel=0&modestbranding=1&playsinline=1";
    popBody.innerHTML = `<div class="tv-frame"><iframe src="${src}" title="${c.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
      <p class="tv-small">From ${c.from}. Not playing? <a href="https://www.youtube.com/watch?v=${c.id}" target="_blank" rel="noopener">Watch it on YouTube</a>.</p>`;
    snd("chime");
  }

  /* ---------------- grown-up unlock (parent PIN from fun.js) ---------------- */
  $("grownup-unlock").addEventListener("click", () => {
    openPop("🔑 Grown-up unlock");
    popBody.innerHTML = `<p>Enter the parent PIN to unlock videos without using Nia's stars.</p>
      <p><input class="pin-input" id="pin-input" type="password" inputmode="numeric" maxlength="8" autocomplete="off" aria-label="Parent PIN">
      <button class="btn" id="pin-go">Unlock</button></p><p class="feedback" id="pin-msg"></p>`;
    const go = () => {
      const pin = typeof PARENT_PIN !== "undefined" ? PARENT_PIN : "1234";
      if ($("pin-input").value !== pin) { $("pin-msg").textContent = "That's not it. Try again!"; $("pin-msg").className = "feedback bad"; return; }
      popBody.innerHTML = `<p class="tv-big">Unlocked for grown-ups ✅</p>
        <p><button class="btn yellow" id="unlock-all">🔓 Unlock every video</button>
        <button class="btn ghost" id="lock-all">🔒 Lock them all again</button></p>`;
      talk(LINES.pin.say);
      $("unlock-all").addEventListener("click", () => { CLIPS.forEach(openClip); drawClips(); closePop(); snd("chime"); });
      $("lock-all").addEventListener("click", () => {
        CLIPS.forEach(c => { try { localStorage.removeItem("clip-" + c.id); } catch (e) {} });
        drawClips(); closePop(); snd("popSound");
      });
    };
    $("pin-go").addEventListener("click", go);
    $("pin-input").addEventListener("keydown", e => { if (e.key === "Enter") go(); });
    $("pin-input").focus();
  });

  /* ---------------- flip cards ---------------- */
  function flipCards(holderId, list, theme) {
    const holder = $(holderId);
    list.forEach((f, i) => {
      const card = el("button", "flip " + theme);
      card.style.setProperty("--i", i);
      card.innerHTML = `<span class="flip-inner">
        <span class="flip-front"><span class="flip-icon">${f.icon}</span><span class="flip-label">${f.front}</span><small>tap me!</small></span>
        <span class="flip-back"><span class="flip-icon small">${f.icon}</span>${f.back}</span></span>`;
      card.addEventListener("click", () => {
        const flipped = card.classList.toggle("flipped");
        if (flipped) { talk(f.say); snd("chime"); } else snd("boop");
      });
      holder.appendChild(card);
    });
  }

  /* ---------------- bubble breathing ---------------- */
  let breathing = null;
  $("breathe-start").addEventListener("click", () => {
    const bubble = $("breathe-bubble"), word = $("breathe-word"), count = $("breathe-count"), btn = $("breathe-start");
    if (breathing) { clearTimeout(breathing); breathing = null; bubble.className = "breathe-bubble"; word.textContent = "Ready?"; count.textContent = ""; btn.textContent = "🫧 Start breathing"; return; }
    btn.textContent = "⏹️ Stop";
    let round = 0;
    const ROUNDS = 5;
    const breatheIn = () => {
      round++;
      count.textContent = "🫧".repeat(round) + "  " + round + " of " + ROUNDS;
      bubble.className = "breathe-bubble grow"; word.textContent = "Breathe in…"; talk(LINES.in.say);
      breathing = setTimeout(breatheOut, 4000);
    };
    const breatheOut = () => {
      bubble.className = "breathe-bubble shrink"; word.textContent = "Breathe out…"; talk(LINES.out.say);
      breathing = setTimeout(() => {
        if (round < ROUNDS) return breatheIn();
        breathing = null; bubble.className = "breathe-bubble"; word.textContent = "So calm! 💜";
        btn.textContent = "🫧 Again!"; talk(LINES.done.say); if (typeof celebrate === "function") celebrate();
      }, 4500);
    };
    breatheIn();
  });

  /* ---------------- jump buttons talk too ---------------- */
  document.querySelectorAll(".break-jumps a").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(a.getAttribute("href")).scrollIntoView({ behavior: "smooth", block: "start" });
    talk(a.dataset.say); snd("boop");
  }));

  /* ---------------- go ---------------- */
  function start() {
    drawTabs(); drawClips();
    flipCards("fact-grid", FACTS, "fact");
    flipCards("tip-grid", TIPS, "tip");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
