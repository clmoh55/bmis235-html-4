# BMIS 235 · HTML-4 · Nia's Learning Villa

**Name:** Christian Mohlenhoff  **GU username:** cmohlenhoff

**My live page (GitHub Pages):** https://clmoh55.github.io/bmis235-html-4/
**My live page (Cloudflare):** https://bmis235-html-4-4ux.pages.dev/

**Instructions:** https://gu-27.github.io/html-module/html-4.html

## What it is
**My problem (Path 2):** learning the actual terminology behind AI and information systems in BMIS 235. I'd used a lot of this at work but didn't know the names or full definitions, and my quiz scores showed it. The full three-line problem statement is at the top of the live home page.

**My two tools** (linked from the home page) drill the textbook's key terms for Chapters 1-7: a flashcard/quiz trainer and a real-situation "What's it called?" game.

**Bonus:** Nia's Learning Villa, a site for my 4-year-old daughter with simple HTML-1 to HTML-3 lessons, games, and a star-reward shop:

| Lesson | Concept | From |
|---|---|---|
| Tags are like lunchboxes | Opening/closing tags | HTML-1 |
| Head vs. Body | What goes in `<head>` vs `<body>` | HTML-1 |
| Pictures need words | `<img>`, `src`, `alt` | HTML-2 |
| Links are magic doors | `<a href>`, exact/case-sensitive file names | HTML-3 |
| One closet of outfits | One `styles.css` styles every page | HTML-3 |

## My tools (Path 2)
- `terms.html` / `terms.js`: **MIS Term Trainer**. Flashcards + quiz for all 70 textbook key terms (Ch. 1-7); misses repeat; score history.
- `scenarios.html` / `scenarios.js`: **What's It Called?** 62 real situations; pick the term; shows the textbook definition and why.
- `mis-terms.js`: the 70 terms, copied word for word from the class textbook's Key Terms pages (https://bmis235-cv3.pages.dev/) and checked against them.

## Bonus (beyond the assignment)
Extra pages and animations for my daughter, kept in separate files (`fun.css`, `fun.js`) so the graded lessons stay the same:
- Play Studio (`play.html`): unicorn dress-up, doll dress-up, and the Sparkle Drawing Studio (`draw-studio.js/.css`): big paper, 11 magic pens (glitter, glow, spray, hearts, stars, bubbles, paint bucket...), 140+ girly stamps, ready-made people to color in, 14 backgrounds, mirror mode, undo/redo, save, and a "fridge" of saved pictures
- Break Time (`break.html`, `break.js/.css`): Nia's TV (free learning clips + Bluey, unicorn, fashion, and sleepy-time videos unlocked with stars; grown-ups can unlock with the PIN), unicorn & horse facts, fashion tips, and bubble breathing
- Game Room (`games.html`): memory match, balloon pop, color hunt behind a parent PIN
- Unicorn parades, floating balloons, tap sparkles, sounds, and emoji "doors" that whoosh to each page
- Daily love note from Daddy held by a unicorn (a new message each day), plus tap-for-fun extras: pop-able friend bubbles, peekaboo animals, a wishing star, a surprise gift, a dance party button, bouncy page titles, and a talking star counter (none of these give stars)

## My path
Path 2: Full build

## Built for how I learn
**Practice / Do** and **story:** I learn best by actually applying things. The Term Trainer is practice (flashcards and a quiz where misses come back until I get them), and What's It Called? is story (real situations, many like ones from my own work, where I name the term).

## By hand vs by AI
I made: the problem and the evidence for it, the choice of tools, the Villa ideas and my voice recordings, and the "Did it work?" results
AI made (Claude): the code for every page, both study tools, the Villa's games/drawing studio/Break Time page, the computer-voice clips, and cutting/cleaning my voice recordings into clips
I checked it by: studying with both tools and tracking my scores (Term Trainer 5/10 to 7/10, What's It Called? 4/10 to 8/10), and having a classmate test the live site

## Classmate test + one fix
Tester: a BMIS 235 classmate (first name to be added; I didn't have it before the deadline)
What confused them: nothing in the tools. He said the problem statement and both tools hit the terminology problem and the live link worked
What I fixed: he pointed out the last two "Did it work?" lines were still placeholders, so I finished them

## Files
- `index.html` project home (problem, tools, did it work) in `project.css` · `villa.html` Nia's home (welcome at the top in `welcome.css`) · `break.html` Break Time · `learn.html` HTML lessons · `abc.html` ABC games · `rewards.html` reward shop
- `styles.css` one stylesheet for every page
- `fun.css` / `fun.js` bonus animations, games, and play page
- `games.html` · `play.html` bonus pages
- `script.js` stars (saved in the browser with `localStorage`), games, birthday note
- `voice.js` + `audio/` recorded voices for everything the site says (see below)
- `unicorn-show.js/.css` unicorn dress-up extras + the flying Unicorn Show · `birthday.js/.css` birthday banner · `abc-fix.js` ABC sounds
- `doll-runway.js/.css` doll dress-up + the Fashion Show runway
- `tools/make_voices.py` records voice clips for new spoken lines

## Adding a video to Nia's TV
Open `break.js`, copy a line in `CLIPS`, and change `id` to the part after `v=` in the YouTube address. Pick a `shelf` (learn, bluey, unicorn, fashion, sleepy).

## Voices (how the site talks)
Chrome's built-in speech hangs silently on Mac, so the site plays **recorded MP3 clips** instead.
- `say("...")` anywhere on the site plays `audio/say/<slug>.mp3` (`voice.js`). The slug is the words in lowercase with dashes: `"Let's play!"` → `let-s-play.mp3`.
- **Adding something new that talks:** call `say("...")`, then run `python3 tools/make_voices.py`. It finds every `say("...")`, `data-say`, and page title, plus the lines built from variables (listed in `dynamic_lines()`), and records only the missing ones. `--check` lists what's missing.
- A missing clip falls back to the browser voice and logs `[voice] missing clip: ...` in the console.
- The Drawing Studio and Break Time lists use `say: "..."` fields; those are found automatically too.
- Special voices: Daddy's notes (`audio/note-*.mp3`, `bday-note-*`), ABC letters (`audio/a.mp3`...), Unicorn Show crowd (`audio/show-*`), birthday banner (`audio/bday-*`).
- Fashion Show audience: `audio/runway-*` (recorded with several voices so it sounds like a crowd).
