/* ===========================================================
   terms.js — Tool 1: MIS Term Trainer
   Flashcards (cards I don't know come back) and a quiz
   (definition -> pick the term; misses are asked again).
   =========================================================== */
(function () {
  const $ = id => document.getElementById(id);
  const HISTORY_KEY = "mis-term-quiz";
  let chapters = new Set(Object.keys(MIS_CHAPTERS).map(Number));
  let mode = "cards", quizLen = 10;

  /* ---------- chapter chips ---------- */
  function drawChips() {
    const box = $("chapter-chips");
    box.innerHTML = "";
    Object.entries(MIS_CHAPTERS).forEach(([n, name]) => {
      const b = document.createElement("button");
      b.className = "chip" + (chapters.has(+n) ? " on" : "");
      b.textContent = "Ch " + n;
      b.title = name;
      b.addEventListener("click", () => {
        if (chapters.has(+n) && chapters.size === 1) return;      // keep at least one
        chapters.has(+n) ? chapters.delete(+n) : chapters.add(+n);
        drawChips(); restart();
      });
      box.appendChild(b);
    });
    const all = document.createElement("button");
    all.className = "chip all"; all.textContent = "All";
    all.addEventListener("click", () => { chapters = new Set(Object.keys(MIS_CHAPTERS).map(Number)); drawChips(); restart(); });
    box.appendChild(all);
  }
  const pool = () => MIS_TERMS.filter(t => chapters.has(t.ch));

  function seg(id, attr, fn) {
    $(id).querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      $(id).querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      fn(b.dataset[attr]);
    }));
  }
  seg("mode-seg", "mode", m => { mode = m; restart(); });
  seg("len-seg", "len", l => { quizLen = +l; if (mode === "quiz") restart(); });

  /* ---------- flashcards ---------- */
  let deck = [], known = 0, flipped = false;
  function startCards() {
    deck = misShuffle(pool()); known = 0; showCard();
  }
  function showCard() {
    const flash = $("flash");
    flipped = false; flash.classList.remove("flipped");
    if (!deck.length) {
      $("flash-ch").textContent = "";
      $("flash-front").textContent = "🎉 Deck done!";
      $("flash-back").textContent = "";
      $("flash-hint").textContent = "Switch to Quiz to test yourself, or pick other chapters.";
      $("card-count").textContent = known + " known";
      $("deck-note").textContent = "";
      return;
    }
    const c = deck[0], defFirst = $("def-first").checked;
    $("flash-ch").textContent = "Chapter " + c.ch + " · " + MIS_CHAPTERS[c.ch];
    $("flash-front").textContent = defFirst ? c.def : c.term;
    $("flash-back").textContent = defFirst ? c.term : c.def;
    $("flash-front").className = "flash-front" + (defFirst ? " is-def" : "");
    $("flash-back").className = "flash-back" + (defFirst ? "" : " is-def");
    $("flash-hint").textContent = "Tap to flip";
    $("card-count").textContent = deck.length + " left · " + known + " known";
  }
  $("flash").addEventListener("click", () => { if (!deck.length) return; flipped = !flipped; $("flash").classList.toggle("flipped", flipped); });
  $("got-it").addEventListener("click", () => {
    if (!deck.length) return;
    deck.shift(); known++; $("deck-note").textContent = ""; showCard();
  });
  $("not-yet").addEventListener("click", () => {
    if (!deck.length) return;
    const c = deck.shift();
    deck.splice(Math.min(3, deck.length), 0, c);                   // comes back in a few cards
    $("deck-note").textContent = "\"" + c.term + "\" will come back in a few cards.";
    showCard();
  });
  $("def-first").addEventListener("change", showCard);

  /* ---------- quiz ---------- */
  let queue = [], asked = 0, firstTry = 0, total = 0, missed = [], current = null, answered = false, missedNow = new Set();
  function startQuiz() {
    const p = misShuffle(pool());
    queue = quizLen ? p.slice(0, quizLen) : p;
    total = queue.length; asked = 0; firstTry = 0; missed = []; missedNow = new Set();
    $("result-box").classList.add("hidden-box");
    $("quiz-box").classList.remove("hidden-box");
    nextQuestion();
  }
  function optionsFor(t) {
    const same = misShuffle(MIS_TERMS.filter(x => x.ch === t.ch && x.term !== t.term && !misTooClose(x.term, t.term)));
    const other = misShuffle(MIS_TERMS.filter(x => x.ch !== t.ch && !misTooClose(x.term, t.term)));
    return misShuffle([t, ...same.slice(0, 2), ...other.slice(0, 1)]);    // mostly same-chapter = harder
  }
  function nextQuestion() {
    if (!queue.length) return finishQuiz();
    current = queue.shift(); answered = false;
    $("quiz-count").textContent = "Question " + (asked + 1) + (queue.length ? " · " + queue.length + " more after this" : " · last one");
    $("quiz-score").textContent = firstTry + " right on the first try";
    $("quiz-q").innerHTML = "<small>Chapter " + current.ch + " · Which term matches this definition?</small>" + current.def;
    $("quiz-feedback").textContent = ""; $("quiz-feedback").className = "quiz-feedback";
    $("quiz-next").disabled = true;
    const box = $("quiz-opts"); box.innerHTML = "";
    optionsFor(current).forEach(o => {
      const b = document.createElement("button");
      b.className = "opt"; b.textContent = o.term;
      b.addEventListener("click", () => answer(b, o));
      box.appendChild(b);
    });
  }
  function answer(btn, o) {
    if (answered) return;
    answered = true; asked++;
    const right = o.term === current.term;
    $("quiz-opts").querySelectorAll(".opt").forEach(b => {
      b.disabled = true;
      if (b.textContent === current.term) b.classList.add("right");
    });
    if (right) {
      if (!missedNow.has(current.term)) firstTry++;
      $("quiz-feedback").innerHTML = "✅ Correct!";
      $("quiz-feedback").className = "quiz-feedback good";
    } else {
      btn.classList.add("wrong");
      const wrongTerm = misTerm(o.term);
      if (!missedNow.has(current.term)) { missedNow.add(current.term); missed.push(current); }
      queue.splice(Math.min(3, queue.length), 0, current);          // ask it again soon
      $("quiz-feedback").innerHTML = "❌ It's <b>" + current.term + "</b>. You picked <b>" + o.term + "</b>, which means: " +
        "<i>" + wrongTerm.def + "</i><br><small>This one will come back in a few questions.</small>";
      $("quiz-feedback").className = "quiz-feedback bad";
    }
    $("quiz-score").textContent = firstTry + " right on the first try";
    $("quiz-next").disabled = false;
    $("quiz-next").focus();
  }
  $("quiz-next").addEventListener("click", nextQuestion);

  function finishQuiz() {
    $("quiz-box").classList.add("hidden-box");
    const pct = Math.round(firstTry / total * 100);
    misSaveResult(HISTORY_KEY, { when: new Date().toISOString(), chapters: [...chapters].sort().join(","), right: firstTry, total });
    const box = $("result-box");
    box.classList.remove("hidden-box");
    box.innerHTML = "<h2>" + (pct >= 90 ? "🏆" : pct >= 70 ? "👍" : "💪") + " " + firstTry + " / " + total + " on the first try (" + pct + "%)</h2>" +
      (missed.length
        ? "<p class='tool-lead'>Terms to review (you got them right on the second try):</p><ul class='miss-list'>" +
          missed.map(m => "<li><b>" + m.term + "</b> (Ch " + m.ch + "): " + m.def + "</li>").join("") + "</ul>"
        : "<p class='tool-lead'>Perfect, no misses!</p>") +
      "<p><button class='btn' id='again'>Take another quiz</button></p>";
    $("again").addEventListener("click", startQuiz);
    drawHistory();
  }

  /* ---------- history ---------- */
  function drawHistory() {
    const h = misHistory(HISTORY_KEY);
    if (!h.length) { $("history").innerHTML = "<p class='empty'>No quizzes yet. Take one and your score shows up here.</p>"; return; }
    $("history").innerHTML = "<table class='hist'><tr><th>When</th><th>Chapters</th><th>First-try score</th></tr>" +
      h.slice().reverse().slice(0, 10).map(r => {
        const pct = Math.round(r.right / r.total * 100);
        return "<tr><td>" + new Date(r.when).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) +
          "</td><td>" + r.chapters + "</td><td><span class='bar'><span style='width:" + pct + "%'></span></span> " + r.right + "/" + r.total + " (" + pct + "%)</td></tr>";
      }).join("") + "</table>";
  }

  function restart() {
    $("cards-box").classList.toggle("hidden-box", mode !== "cards");
    $("quiz-box").classList.toggle("hidden-box", mode !== "quiz");
    $("result-box").classList.add("hidden-box");
    mode === "cards" ? startCards() : startQuiz();
  }

  drawChips(); drawHistory(); restart();
})();
