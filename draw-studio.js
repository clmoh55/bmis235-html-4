/* ===========================================================
   draw-studio.js — Nia's Sparkle Drawing Studio (Play page)
   A big drawing pad with magic pens, girly stamps, ready-made
   people to color in, backgrounds, undo/redo, and a "fridge"
   that keeps her favorite pictures (saved in this browser).

   Layers (three canvases stacked):
     bg      = the background picture (eraser never touches it)
     ink     = everything she draws and stamps
     ghost   = a see-through preview of the stamp under her finger
   Anything with say: "..." is read aloud by a recorded clip
   (tools/make_voices.py picks these up automatically).
   =========================================================== */
(function () {
  const W = 1400, H = 875;          // drawing size (the screen just scales it)
  const OUT = "#3d2c5c";            // outline ink, same as the rest of the site
  const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';

  /* ---------------- What's in the studio ---------------- */
  const TOOLS = [
    { id: "crayon",  icon: "🖍️", label: "Crayon",  say: "Crayon!" },
    { id: "marker",  icon: "🖊️", label: "Marker",  say: "Marker!" },
    { id: "rainbow", icon: "🌈", label: "Rainbow", say: "Rainbow pen!" },
    { id: "glitter", icon: "✨", label: "Glitter", say: "Glitter pen!" },
    { id: "neon",    icon: "💡", label: "Glow",    say: "Glow pen!" },
    { id: "spray",   icon: "💨", label: "Spray",   say: "Spray paint!" },
    { id: "hearts",  icon: "💖", label: "Hearts",  say: "Heart pen!" },
    { id: "stars",   icon: "⭐", label: "Stars",   say: "Star pen!" },
    { id: "bubbles", icon: "🫧", label: "Bubbles", say: "Bubble pen!" },
    { id: "fill",    icon: "🪣", label: "Fill",    say: "Paint bucket! Tap inside a shape to color it in." },
    { id: "eraser",  icon: "🧽", label: "Eraser",  say: "Eraser!" }
  ];

  const COLORS = ["#ff6fb5", "#ffb3d9", "#f72585", "#e63946", "#ff8c42", "#ffcba4",
                  "#ffd93d", "#fff1a8", "#d4af37", "#7be07b", "#2ec4b6", "#b8f2e6",
                  "#4cc9f0", "#4361ee", "#9b5de5", "#c77dff", "#e3d3ff", "#ffffff",
                  "#f6c9a4", "#c68650", "#8d5a3b", "#adb5bd", "#3d2c5c", "#000000"];

  const SIZES = [
    { pen: 6,  emoji: 55,  person: 210, dot: 10, say: "Tiny!" },
    { pen: 14, emoji: 95,  person: 330, dot: 16, say: "Medium!" },
    { pen: 26, emoji: 150, person: 470, dot: 24, say: "Big!" },
    { pen: 46, emoji: 230, person: 620, dot: 32, say: "Giant!" }
  ];

  const STAMP_SETS = [
    { id: "cute",    tab: "💖", say: "Cute stamps!",    items: "💖 💗 💕 💜 🩷 🩵 ⭐ 🌟 ✨ 🌈 🎀 👑 💎 🫧 ☁️ 🌙 ☀️ 🎈 🎁 🪄 🦄 🧸" },
    { id: "animals", tab: "🐰", say: "Animal stamps!",  items: "🦄 🐱 🐶 🐰 🦋 🐞 🐝 🐠 🐬 🦢 🦩 🐧 🐼 🐨 🦊 🐸 🐥 🐢 🐴 🦔" },
    { id: "flowers", tab: "🌸", say: "Flower stamps!",  items: "🌸 🌷 🌹 🌺 🌻 🌼 💐 🍀 🌿 🍄 🌳 🌴 🌵 🍁 🌱 🪻" },
    { id: "treats",  tab: "🧁", say: "Yummy treats!",   items: "🧁 🍰 🎂 🍦 🍩 🍪 🍭 🍬 🍫 🍓 🍒 🍉 🍎 🍌 🍕 🧃" },
    { id: "fashion", tab: "👗", say: "Fashion stamps!", items: "👗 👚 👛 👜 👠 👡 👢 🩰 💄 💅 💍 👒 🕶️ 🎀 👙 🧢 🧦 ⌚ 💎 👑" },
    { id: "friends", tab: "👸", say: "Friend stamps!",  items: "👸 🧚‍♀️ 🧜‍♀️ 💃 👯‍♀️ 🧝‍♀️ 👩‍🎤 🦸‍♀️ 👼 👰‍♀️ 👧 👦 👶 🤴 👩‍🎨 🧑‍🍳" },
    { id: "places",  tab: "🏰", say: "Places and rides!", items: "🏰 🏡 ⛺ 🎠 🎡 🎢 🚗 🚲 🛴 🚀 ✈️ ⛵ 🚂 ⛲ 🌋 🗼" }
  ];

  // Ready-made people (outlines she can color in and draw on)
  const PEOPLE = [
    { id: "girl",     label: "Party girl", say: "Party girl!", hair: "long",     outfit: "dress",   lashes: true },
    { id: "princess", label: "Princess", say: "Princess!",   hair: "long",     outfit: "gown",    lashes: true, crown: true },
    { id: "ballet",   label: "Ballerina", say: "Ballerina!",  hair: "bun",      outfit: "tutu",    lashes: true },
    { id: "popstar",  label: "Pop star", say: "Pop star!",   hair: "pigtails", outfit: "suit",    lashes: true, mic: true },
    { id: "fairy",    label: "Fairy", say: "Fairy!",      hair: "ponytail", outfit: "tutu",    lashes: true, wings: true, wand: true },
    { id: "mermaid",  label: "Mermaid", say: "Mermaid!",    hair: "curly",    outfit: "mermaid", lashes: true },
    { id: "mommy",    label: "Mommy", say: "Mommy!",      hair: "curly",    outfit: "dress",   lashes: true, tall: true },
    { id: "boy",      label: "Boy", say: "Boy!",        hair: "short",    outfit: "pants" },
    { id: "daddy",    label: "Daddy", say: "Daddy!",      hair: "short",    outfit: "pants",   tall: true },
    { id: "baby",     label: "Baby", say: "Baby!",       hair: "tuft",     outfit: "onesie",  small: true },
    { id: "unicorn",  label: "Unicorn", say: "Unicorn!",    unicorn: true }
  ];
  const SKINS = ["#ffffff", "#ffe0c7", "#f6c9a4", "#e0a878", "#c68650", "#8d5a3b", "#5c3a24"];

  const BACKGROUNDS = [
    { id: "white",  icon: "⬜", say: "Plain paper!" },
    { id: "pink",   icon: "🩷", say: "Pink paper!" },
    { id: "dots",   icon: "📓", say: "Dotty paper!" },
    { id: "sky",    icon: "☁️", say: "Sunny sky!" },
    { id: "night",  icon: "🌙", say: "Night sky!" },
    { id: "rainbow",icon: "🌈", say: "Rainbow!" },
    { id: "castle", icon: "🏰", say: "Princess castle!" },
    { id: "beach",  icon: "🏖️", say: "Beach day!" },
    { id: "sea",    icon: "🐠", say: "Under the sea!" },
    { id: "candy",  icon: "🍭", say: "Candy land!" },
    { id: "garden", icon: "🌷", say: "Flower garden!" },
    { id: "stage",  icon: "🎤", say: "Pop star stage!" },
    { id: "runway", icon: "👠", say: "Fashion runway!" },
    { id: "space",  icon: "🚀", say: "Outer space!" }
  ];

  const MORE_LINES = [
    { say: "Oops! Undo." }, { say: "Redo!" }, { say: "Mirror magic! Draw on one side." },
    { say: "Mirror off." }, { say: "Big screen!" }, { say: "Saved to the fridge!" },
    { say: "Here's your picture!" }, { say: "Sparkle sprinkle!" }, { say: "Surprise stamps!" },
    { say: "Pick a color!" }, { say: "Color-in people!" }, { say: "Pick a background!" },
    { say: "Your fridge!" }, { say: "Pick a person, then tap the paper!" }, { say: "All clean!" }
  ];

  /* ---------------- Little helpers ---------------- */
  const talk = t => { if (typeof say === "function") say(t); };
  const snd = name => { try { window[name] && window[name](); } catch (e) {} };
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  function el(tag, cls, html) { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }

  /* ---------------- People drawings (SVG) ---------------- */
  function personSVG(p, skin) {
    const W2 = "#ffffff", st = `stroke="${OUT}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
    if (p.unicorn) return unicornSVG();
    const limb = d => `<path d="${d}" stroke="${OUT}" stroke-width="17" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${skin}" stroke-width="10" stroke-linecap="round" fill="none"/>`;
    let back = "", body = "", hairFront = "", extra = "";

    // wings go behind everyone
    if (p.wings) back += `<ellipse fill="${W2}" ${st} cx="52" cy="150" rx="40" ry="26" transform="rotate(-30 52 150)"/><ellipse fill="${W2}" ${st} cx="148" cy="150" rx="40" ry="26" transform="rotate(30 148 150)"/><ellipse fill="${W2}" ${st} cx="62" cy="194" rx="28" ry="17" transform="rotate(25 62 194)"/><ellipse fill="${W2}" ${st} cx="138" cy="194" rx="28" ry="17" transform="rotate(-25 138 194)"/>`;

    // hair behind the head
    const curls = [[58, 60], [142, 60], [50, 92], [150, 92], [52, 124], [148, 124], [58, 154], [142, 154], [80, 34], [120, 34], [100, 28]];
    back += ({
      long: `<path fill="${W2}" ${st} d="M56 70 C 48 16, 152 16, 144 70 L 154 172 C 130 184, 70 184, 46 172 Z"/>`,
      curly: curls.map(c => `<circle fill="${W2}" ${st} cx="${c[0]}" cy="${c[1]}" r="20"/>`).join(""),
      pigtails: `<ellipse fill="${W2}" ${st} cx="40" cy="104" rx="18" ry="32"/><ellipse fill="${W2}" ${st} cx="160" cy="104" rx="18" ry="32"/><circle fill="${W2}" ${st} cx="50" cy="72" r="7"/><circle fill="${W2}" ${st} cx="150" cy="72" r="7"/>`,
      bun: `<circle fill="${W2}" ${st} cx="100" cy="24" r="22"/>`,
      ponytail: `<path fill="${W2}" ${st} d="M134 46 C 180 42, 184 114, 160 156 C 170 108, 152 74, 130 64 Z"/>`,
      short: "", tuft: ""
    })[p.hair] || "";

    // legs + shoes (most outfits)
    const legsLong = limb("M88 236 L88 310") + limb("M112 236 L112 310");
    const shoes = `<ellipse fill="${W2}" ${st} cx="85" cy="318" rx="14" ry="8"/><ellipse fill="${W2}" ${st} cx="115" cy="318" rx="14" ry="8"/>`;
    const arms = limb("M70 142 C 58 166, 54 188, 56 206") + limb("M130 142 C 142 166, 146 188, 144 206") +
      `<circle fill="${skin}" ${st} cx="56" cy="210" r="8"/><circle fill="${skin}" ${st} cx="144" cy="210" r="8"/>`;
    const sleeves = `<circle fill="${W2}" ${st} cx="72" cy="134" r="12"/><circle fill="${W2}" ${st} cx="128" cy="134" r="12"/>`;
    const bodice = `<path fill="${W2}" ${st} d="M74 124 L126 124 L130 172 L70 172 Z"/>`;

    switch (p.outfit) {
      case "dress":
        body = legsLong + shoes + bodice + `<path fill="${W2}" ${st} d="M70 168 L130 168 L162 250 C 126 264, 74 264, 38 250 Z"/><path d="M70 172 L130 172" ${st}/>` + arms + sleeves; break;
      case "gown":
        body = shoes + `<path fill="${W2}" ${st} d="M74 124 L126 124 L132 170 L170 304 C 130 318, 70 318, 30 304 L68 170 Z"/><path d="M68 172 L132 172 M100 180 C 94 230, 84 266, 72 300 M100 180 C 106 230, 116 266, 128 300" ${st} fill="none"/>` + arms + sleeves; break;
      case "tutu":
        body = limb("M88 214 L88 310") + limb("M112 214 L112 310") + shoes + bodice +
          `<path fill="${W2}" ${st} d="M64 168 L136 168 L168 214 Q156 228 146 214 Q134 230 122 214 Q110 230 100 214 Q90 230 78 214 Q66 230 54 214 Q44 228 32 214 Z"/>` + arms + sleeves; break;
      case "suit":
        body = shoes + `<path fill="${W2}" ${st} d="M74 124 L126 124 L130 172 L128 306 L104 306 L100 216 L96 306 L72 306 L70 172 Z"/><path d="M70 172 L130 172" ${st}/><path d="M100 132 l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1 Z" fill="${W2}" ${st.replace('stroke-width="4"', 'stroke-width="2.5"')}/>` + arms + sleeves; break;
      case "pants":
        body = shoes + `<path fill="${W2}" ${st} d="M68 198 L132 198 L130 308 L104 308 L100 232 L96 308 L70 308 Z"/><path fill="${W2}" ${st} d="M70 124 L130 124 L134 204 L66 204 Z"/><path d="M92 124 L100 138 L108 124" ${st} fill="none"/>` + arms + sleeves; break;
      case "mermaid":
        body = `<path fill="${W2}" ${st} d="M70 168 C 62 228, 82 268, 100 292 C 118 268, 138 228, 130 168 Z"/><path fill="${W2}" ${st} d="M100 286 C 80 296, 62 316, 64 328 C 82 322, 94 314, 100 304 C 106 314, 118 322, 136 328 C 138 316, 120 296, 100 286 Z"/><path d="M84 200 Q92 208 100 200 Q108 208 116 200 M86 230 Q93 238 100 230 Q107 238 114 230" ${st.replace('stroke-width="4"', 'stroke-width="2.5"')} fill="none"/>` +
          `<path fill="${skin}" ${st} d="M74 124 L126 124 L130 172 L70 172 Z"/><path fill="${W2}" ${st} d="M76 144 C 80 132, 96 132, 99 146 C 102 132, 120 132, 124 144 C 116 152, 84 152, 76 144 Z"/>` + arms.replace(/M70 142/, "M72 138").replace(/M130 142/, "M128 138"); break;
      case "onesie":
        body = limb("M90 226 L88 290") + limb("M110 226 L112 290") + `<ellipse fill="${W2}" ${st} cx="86" cy="298" rx="13" ry="8"/><ellipse fill="${W2}" ${st} cx="114" cy="298" rx="13" ry="8"/>` +
          `<path fill="${W2}" ${st} d="M72 124 L128 124 L136 214 C 122 238, 78 238, 64 214 Z"/><circle cx="100" cy="150" r="4" fill="${OUT}"/><circle cx="100" cy="170" r="4" fill="${OUT}"/>` + arms + sleeves; break;
    }

    // head + face
    const head = `<rect fill="${skin}" x="91" y="104" width="18" height="24" ${st}/><circle fill="${skin}" ${st} cx="100" cy="72" r="42"/>`;
    const lashes = p.lashes ? `<path d="M77 72 L73 67 M81 70 L80 64 M123 72 L127 67 M119 70 L120 64" stroke="${OUT}" stroke-width="2.5"/>` : "";
    const face = `<ellipse fill="${OUT}" cx="85" cy="80" rx="6" ry="8"/><ellipse fill="${OUT}" cx="115" cy="80" rx="6" ry="8"/><circle fill="#fff" cx="87" cy="77" r="2.3"/><circle fill="#fff" cx="117" cy="77" r="2.3"/>` + lashes +
      `<circle fill="#ff6fb5" opacity=".45" cx="73" cy="94" r="7"/><circle fill="#ff6fb5" opacity=".45" cx="127" cy="94" r="7"/><path d="M89 97 Q100 108 111 97" stroke="#e63946" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;

    hairFront = ({
      short: `<path fill="${W2}" ${st} d="M58 72 C 52 22, 148 22, 142 72 C 128 54, 112 50, 96 52 C 82 50, 70 56, 58 72 Z"/>`,
      tuft: `<path d="M96 32 C 92 20, 104 18, 100 30 C 108 20, 114 28, 104 34" ${st} fill="none"/>`,
      curly: `<path fill="${W2}" ${st} d="M58 72 C 54 30, 146 30, 142 72 C 136 58, 128 52, 118 56 C 112 46, 88 46, 82 56 C 72 52, 62 58, 58 72 Z"/>`
    })[p.hair] || `<path fill="${W2}" ${st} d="M58 72 C 56 26, 144 26, 142 72 C 130 52, 114 46, 100 56 C 86 46, 70 52, 58 72 Z"/>`;

    if (p.crown) extra += `<path fill="${W2}" ${st} d="M74 38 L80 12 L92 28 L100 4 L108 28 L120 12 L126 38 Z"/><circle cx="100" cy="24" r="3.5" fill="${OUT}"/>`;
    if (p.hair === "bun") extra += `<path fill="${W2}" ${st} d="M82 40 Q100 30 118 40 L116 46 Q100 38 84 46 Z"/>`;
    if (p.wand) extra += `<path d="M144 210 L170 168" ${st}/><path d="M170 150 l5 11 12 1 -9 8 3 12 -11 -7 -11 7 3 -12 -9 -8 12 -1 Z" fill="${W2}" ${st.replace('stroke-width="4"', 'stroke-width="3"')}/>`;
    if (p.mic) extra += `<path d="M144 206 L156 176" ${st.replace('stroke-width="4"', 'stroke-width="7"')}/><circle cx="158" cy="170" r="10" fill="${W2}" ${st}/>`;

    const shell = back + body + head + face + hairFront + extra;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 340">${shell}</svg>`;
  }

  function unicornSVG() {
    const W2 = "#ffffff", st = `stroke="${OUT}" stroke-width="4" stroke-linejoin="round"`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240">
      <path fill="${W2}" ${st} d="M68 128 C 20 112, 10 180, 42 200 C 34 170, 48 150, 74 146 Z"/>
      <rect fill="${W2}" ${st} x="92" y="160" width="20" height="62" rx="9"/><rect fill="${W2}" ${st} x="122" y="164" width="20" height="60" rx="9"/>
      <rect fill="${W2}" ${st} x="168" y="164" width="20" height="60" rx="9"/><rect fill="${W2}" ${st} x="196" y="160" width="20" height="62" rx="9"/>
      <path d="M92 210 h20 M122 212 h20 M168 212 h20 M196 210 h20" ${st}/>
      <ellipse fill="${W2}" ${st} cx="150" cy="145" rx="86" ry="50"/>
      <path fill="${W2}" ${st} d="M192 118 L222 56 L252 72 L232 142 Z"/>
      <ellipse fill="${W2}" ${st} cx="245" cy="70" rx="33" ry="25"/><ellipse fill="${W2}" ${st} cx="270" cy="82" rx="17" ry="14"/>
      <path fill="${W2}" ${st} d="M226 52 L232 28 L244 50 Z"/>
      <path fill="${W2}" ${st} d="M240 48 L252 46 L238 4 Z"/><path d="M242 36 L249 34 M241 24 L246 23" ${st.replace('stroke-width="4"', 'stroke-width="2.5"')}/>
      <circle fill="${W2}" ${st} cx="222" cy="50" r="15"/><circle fill="${W2}" ${st} cx="213" cy="70" r="15"/>
      <circle fill="${W2}" ${st} cx="206" cy="90" r="15"/><circle fill="${W2}" ${st} cx="200" cy="110" r="14"/>
      <circle fill="${OUT}" cx="250" cy="64" r="5.5"/><circle fill="#fff" cx="252" cy="62" r="1.8"/>
      <path d="M246 57 L243 52 M250 56 L250 51 M254 57 L257 52" stroke="${OUT}" stroke-width="2.5"/>
      <circle fill="#ff6fb5" opacity=".45" cx="262" cy="78" r="6"/>
      <path d="M268 90 Q274 95 280 89" stroke="${OUT}" stroke-width="3" fill="none"/></svg>`;
  }

  const imgCache = {};
  function personImage(p, skin) {
    const key = p.id + skin;
    if (!imgCache[key]) {
      const img = new Image();
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(personSVG(p, skin));
      imgCache[key] = img;
    }
    return imgCache[key];
  }

  /* ---------------- Build the studio ---------------- */
  function build(root) {
    root.innerHTML = `
      <div class="ds-top">
        <h2>🖍️ Sparkle Drawing Studio</h2>
        <div class="ds-actions">
          <button class="ds-act undo" id="ds-undo" title="Undo">↩️<small>Undo</small></button>
          <button class="ds-act" id="ds-redo" title="Redo">↪️<small>Redo</small></button>
          <button class="ds-act" id="ds-mirror" title="Mirror magic">🦋<small>Mirror</small></button>
          <button class="ds-act" id="ds-sprinkle" title="Sparkle sprinkle">🌟<small>Sprinkle</small></button>
          <button class="ds-act" id="ds-surprise" title="Surprise stamps">🎲<small>Surprise</small></button>
          <button class="ds-act" id="ds-full" title="Big screen">🔍<small>Big screen</small></button>
          <button class="ds-act" id="ds-fridge-save" title="Put it on the fridge">🧲<small>Fridge</small></button>
          <button class="ds-act" id="ds-download" title="Save picture">💾<small>Save</small></button>
          <button class="ds-act" id="ds-clear" title="Start over">🗑️<small>Clean</small></button>
          <button class="ds-act done" id="ds-done" title="I'm done!">🎉<small>Done!</small></button>
        </div>
      </div>
      <div class="ds-body">
        <div class="ds-tools" id="ds-tools"></div>
        <div class="ds-paper-col">
          <div class="ds-paper" id="ds-paper">
            <canvas id="ds-bg" width="${W}" height="${H}"></canvas>
            <canvas id="ds-ink" width="${W}" height="${H}" aria-label="Drawing paper"></canvas>
            <canvas id="ds-ghost" width="${W}" height="${H}"></canvas>
            <div class="ds-mirror-line" id="ds-mirror-line"></div>
          </div>
          <div class="ds-quick">
            <div class="ds-now" id="ds-now" title="What you're using"></div>
            <div class="ds-colors" id="ds-quick-colors"></div>
            <div class="ds-sizes" id="ds-sizes"></div>
          </div>
        </div>
        <div class="ds-panel">
          <div class="ds-tabs" id="ds-tabs"></div>
          <div class="ds-pane" id="ds-pane"></div>
        </div>
      </div>`;
  }

  /* ---------------- The drawing engine ---------------- */
  function start() {
    const root = document.getElementById("draw-studio");
    if (!root) return;
    build(root);

    const bg = root.querySelector("#ds-bg").getContext("2d");
    const inkCanvas = root.querySelector("#ds-ink");
    const ink = inkCanvas.getContext("2d");
    const ghostCanvas = root.querySelector("#ds-ghost");
    const ghost = ghostCanvas.getContext("2d");
    const paper = root.querySelector("#ds-paper");

    const state = {
      tool: "crayon", color: "#ff6fb5", sizeIdx: 1, mirror: false,
      stamp: null, person: null, skin: "#f6c9a4", bgId: "white", tab: "colors", hue: 0
    };
    const undo = [], redo = [];
    const MAX_UNDO = 20;

    /* ----- undo / redo ----- */
    function snapshot() { return { ink: ink.getImageData(0, 0, W, H), bgId: state.bgId }; }
    function remember() {
      undo.push(snapshot());
      if (undo.length > MAX_UNDO) undo.shift();
      redo.length = 0;
      paintUndoButtons();
    }
    function restore(s) { ink.putImageData(s.ink, 0, 0); if (s.bgId !== state.bgId) setBackground(s.bgId, true); }
    function doUndo() {
      if (!undo.length) { snd("boop"); return; }
      redo.push(snapshot()); restore(undo.pop()); paintUndoButtons(); snd("popSound"); talk("Oops! Undo.");
    }
    function doRedo() {
      if (!redo.length) { snd("boop"); return; }
      undo.push(snapshot()); restore(redo.pop()); paintUndoButtons(); snd("chime"); talk("Redo!");
    }
    function paintUndoButtons() {
      root.querySelector("#ds-undo").disabled = !undo.length;
      root.querySelector("#ds-redo").disabled = !redo.length;
    }

    /* ----- shapes ----- */
    function heart(c, x, y, s, color) {
      c.save(); c.translate(x, y); c.scale(s / 30, s / 30); c.fillStyle = color;
      c.beginPath(); c.moveTo(0, 9);
      c.bezierCurveTo(-16, -3, -10, -18, 0, -9); c.bezierCurveTo(10, -18, 16, -3, 0, 9);
      c.fill(); c.restore();
    }
    function star(c, x, y, r, color, spin) {
      c.save(); c.translate(x, y); c.rotate(spin || 0); c.fillStyle = color; c.beginPath();
      for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * .45 : r, a = Math.PI / 5 * i - Math.PI / 2; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      c.closePath(); c.fill(); c.restore();
    }
    function emoji(c, ch, x, y, px, alpha) {
      c.save(); c.globalAlpha = alpha == null ? 1 : alpha;
      c.font = px + "px " + EMOJI_FONT; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText(ch, x, y); c.restore();
    }

    /* ----- brushes ----- */
    const penSize = () => SIZES[state.sizeIdx].pen;
    let walkCarry = 0;
    function along(a, b, step, fn) {
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
      let d = Math.max(0, step - walkCarry);
      while (d <= len) { fn(a.x + dx * d / len, a.y + dy * d / len); d += step; }
      walkCarry = len - (d - step);
    }
    function line(c, a, b, color, w) {
      c.strokeStyle = color; c.lineWidth = w; c.lineCap = "round"; c.lineJoin = "round";
      c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
    }
    function brushSegment(c, a, b) {
      const s = penSize(), col = state.color;
      switch (state.tool) {
        case "marker": line(c, a, b, col, s); break;
        case "rainbow": state.hue = (state.hue + 3) % 360; line(c, a, b, "hsl(" + state.hue + ",90%,62%)", s); break;
        case "neon":
          c.save(); c.shadowBlur = s * 1.4; c.shadowColor = col; line(c, a, b, col, s); c.restore();
          line(c, a, b, "rgba(255,255,255,.8)", Math.max(2, s * .3)); break;
        case "crayon":
          c.fillStyle = col;
          along(a, b, 2, (x, y) => {
            for (let i = 0; i < s * .9; i++) {
              const r = Math.random() * s / 2, t = Math.random() * 6.28;
              c.globalAlpha = rand(.35, .8); c.fillRect(x + Math.cos(t) * r, y + Math.sin(t) * r, 2, 2);
            }
          });
          c.globalAlpha = 1; break;
        case "glitter":
          c.save(); c.globalAlpha = .55; line(c, a, b, col, s * .7); c.restore();
          along(a, b, 4, (x, y) => {
            for (let i = 0; i < 3; i++) {
              const r = rand(0, s), t = rand(0, 6.28);
              c.fillStyle = pick(["#ffffff", "#ffd93d", col, "#fff6c7"]);
              const d = rand(1.5, 3.5); c.fillRect(x + Math.cos(t) * r, y + Math.sin(t) * r, d, d);
            }
            if (Math.random() < .08) star(c, x + rand(-s, s), y + rand(-s, s), rand(4, 8) + s * .2, "#ffffff", rand(0, 1));
          }); break;
        case "spray":
          c.fillStyle = col;
          along(a, b, 3, (x, y) => {
            for (let i = 0; i < s * 1.6; i++) {
              const r = Math.sqrt(Math.random()) * s * 1.5, t = Math.random() * 6.28;
              c.fillRect(x + Math.cos(t) * r, y + Math.sin(t) * r, 2, 2);
            }
          }); break;
        case "hearts": along(a, b, s * 1.4 + 12, (x, y) => heart(c, x, y, s * 1.3 + 14, col)); break;
        case "stars": along(a, b, s * 1.4 + 12, (x, y) => star(c, x, y, s * .7 + 8, state.color === "#ffffff" ? "#ffd93d" : col, rand(0, 1.2))); break;
        case "bubbles":
          along(a, b, s * 1.2 + 12, (x, y) => {
            const r = rand(.4, 1) * (s * .8 + 8);
            c.save(); c.strokeStyle = col; c.lineWidth = Math.max(2, r * .15); c.globalAlpha = .9;
            c.beginPath(); c.arc(x, y, r, 0, 6.28); c.stroke();
            c.fillStyle = "rgba(255,255,255,.85)"; c.beginPath(); c.arc(x - r * .35, y - r * .35, r * .22, 0, 6.28); c.fill(); c.restore();
          }); break;
        case "eraser":
          c.save(); c.globalCompositeOperation = "destination-out"; line(c, a, b, "#000", s * 1.6); c.restore(); break;
      }
    }
    function mirrored(fn) {
      fn(ink);
      if (state.mirror) { ink.save(); ink.translate(W, 0); ink.scale(-1, 1); fn(ink); ink.restore(); }
    }

    /* ----- paint bucket ----- */
    function fillAt(x, y) {
      x = Math.round(x); y = Math.round(y);
      const img = ink.getImageData(0, 0, W, H), d = img.data;
      const i0 = (y * W + x) * 4;
      const target = [d[i0], d[i0 + 1], d[i0 + 2], d[i0 + 3]];
      const [r, g, b] = hexToRgb(state.color);
      if (target[3] > 250 && Math.abs(target[0] - r) + Math.abs(target[1] - g) + Math.abs(target[2] - b) < 6) return false;
      const tol = 90;
      const same = i => {
        const a = d[i + 3];
        if (target[3] < 30) return a < 60;                       // empty paper: fill other empty paper
        return a > 120 && Math.abs(d[i] - target[0]) + Math.abs(d[i + 1] - target[1]) + Math.abs(d[i + 2] - target[2]) < tol;
      };
      const seen = new Uint8Array(W * H), stack = [x, y];
      const filled = [];
      while (stack.length) {
        const py = stack.pop(), px = stack.pop();
        let lx = px;
        while (lx >= 0 && !seen[py * W + lx] && same((py * W + lx) * 4)) lx--;
        lx++;
        let upOpen = false, downOpen = false;
        for (let cx = lx; cx < W; cx++) {
          const p = py * W + cx;
          if (seen[p] || !same(p * 4)) break;
          seen[p] = 1; filled.push(p);
          if (py > 0) { const u = p - W; const ok = !seen[u] && same(u * 4); if (ok && !upOpen) { stack.push(cx, py - 1); upOpen = true; } else if (!ok) upOpen = false; }
          if (py < H - 1) { const dn = p + W; const ok = !seen[dn] && same(dn * 4); if (ok && !downOpen) { stack.push(cx, py + 1); downOpen = true; } else if (!ok) downOpen = false; }
        }
      }
      // grow one pixel so there's no white fuzz next to the outlines
      const grow = [];
      for (const p of filled) {
        for (const n of [p - 1, p + 1, p - W, p + W]) if (n >= 0 && n < W * H && !seen[n]) { seen[n] = 2; grow.push(n); }
      }
      for (const p of filled) { const i = p * 4; d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255; }
      for (const p of grow) {
        const i = p * 4, keep = d[i + 3] > 200 && d[i] + d[i + 1] + d[i + 2] < 300;   // never paint over dark outline
        if (!keep) { d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255; }
      }
      ink.putImageData(img, 0, 0);
      return filled.length > 0;
    }

    /* ----- stamps ----- */
    function stampAt(c, x, y, alpha) {
      const sz = SIZES[state.sizeIdx];
      if (state.tool === "stamp" && state.stamp) emoji(c, state.stamp, x, y, sz.emoji, alpha);
      if (state.tool === "person" && state.person) {
        const p = state.person, img = personImage(p, state.skin);
        if (!img.complete || !img.naturalWidth) return;
        let h = sz.person * (p.tall ? 1.1 : 1) * (p.small ? .7 : 1);
        let w = p.unicorn ? h * 1.25 : h * 200 / 340;
        if (p.unicorn) h = h * .8;
        c.save(); c.globalAlpha = alpha == null ? 1 : alpha;
        c.drawImage(img, x - w / 2, y - h / 2, w, h); c.restore();
      }
    }

    /* ----- pointer handling ----- */
    function pos(e) {
      const r = inkCanvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
    }
    let drawing = false, last = null;
    const isStampy = () => state.tool === "stamp" || state.tool === "person";

    ghostCanvas.addEventListener("pointerdown", e => {
      e.preventDefault();
      const p = pos(e);
      if (state.tool === "fill") {
        e.stopPropagation();
        remember();
        if (fillAt(p.x, p.y)) snd("chime"); else { undo.pop(); paintUndoButtons(); }
        return;
      }
      if (isStampy()) {
        remember();
        mirrored(c => stampAt(c, p.x, p.y));
        snd("boop");
        return;                     // let the tap sparkle show for stamps
      }
      e.stopPropagation();          // no sparkle bursts while drawing lines
      remember();
      drawing = true; last = p; walkCarry = Infinity;
      mirrored(c => brushSegment(c, p, { x: p.x + .1, y: p.y + .1 }));
      ghostCanvas.setPointerCapture(e.pointerId);
    });
    ghostCanvas.addEventListener("pointermove", e => {
      const p = pos(e);
      showGhost(p);
      if (!drawing) return;
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      evs.forEach(ev => {
        const q = pos(ev);
        const from = last, carry = walkCarry;
        mirrored(c => { walkCarry = carry; brushSegment(c, from, q); });
        last = q;
      });
    });
    const stop = () => { drawing = false; };
    ["pointerup", "pointercancel"].forEach(ev => ghostCanvas.addEventListener(ev, stop));
    ghostCanvas.addEventListener("pointerleave", () => { ghost.clearRect(0, 0, W, H); });

    function showGhost(p) {
      ghost.clearRect(0, 0, W, H);
      if (isStampy()) { stampAt(ghost, p.x, p.y, .45); return; }
      if (state.tool === "fill") { emoji(ghost, "🪣", p.x + 22, p.y - 26, 46, .85); return; }
      const r = Math.max(4, penSize() * (state.tool === "eraser" ? .8 : .5));
      ghost.save(); ghost.strokeStyle = OUT; ghost.lineWidth = 2; ghost.setLineDash([6, 5]);
      ghost.beginPath(); ghost.arc(p.x, p.y, r, 0, 6.28); ghost.stroke(); ghost.restore();
    }

    /* ----- backgrounds ----- */
    function scatter(list, n, y0, y1, size, seed) {
      let s = seed || 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
      for (let i = 0; i < n; i++) emoji(bg, list[i % list.length], rnd() * W, y0 + rnd() * (y1 - y0), size * (.7 + rnd() * .6));
    }
    function grad(stops, x0, y0, x1, y1) {
      const g = bg.createLinearGradient(x0 || 0, y0 || 0, x1 == null ? 0 : x1, y1 == null ? H : y1);
      stops.forEach((c, i) => g.addColorStop(Array.isArray(c) ? c[0] : i / (stops.length - 1), Array.isArray(c) ? c[1] : c));
      return g;
    }
    function rect(fill, x, y, w, h) { bg.fillStyle = fill; bg.fillRect(x, y, w, h); }
    const DRAW_BG = {
      white() { rect("#ffffff", 0, 0, W, H); },
      pink() { rect("#ffe3f1", 0, 0, W, H); },
      dots() {
        rect("#fffdf7", 0, 0, W, H); bg.fillStyle = "#e3d3ff";
        for (let x = 30; x < W; x += 50) for (let y = 30; y < H; y += 50) { bg.beginPath(); bg.arc(x, y, 4, 0, 6.28); bg.fill(); }
      },
      sky() { rect(grad(["#7fd8ff", "#dff6ff"]), 0, 0, W, H); emoji(bg, "☀️", 1260, 120, 150); scatter(["☁️"], 6, 60, 380, 120, 3); rect("#9be37d", 0, H - 90, W, 90); },
      night() {
        rect(grad(["#1d1440", "#3d2c5c", "#6b4aa0"]), 0, 0, W, H); emoji(bg, "🌙", 1220, 140, 160);
        let s = 11; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
        for (let i = 0; i < 160; i++) { bg.fillStyle = rnd() > .3 ? "#ffffff" : "#ffd93d"; const d = 1 + rnd() * 3; bg.fillRect(rnd() * W, rnd() * H * .85, d, d); }
        for (let i = 0; i < 14; i++) star(bg, rnd() * W, rnd() * H * .7, 6 + rnd() * 8, "#fff6c7", rnd());
      },
      rainbow() {
        rect(grad(["#bfe9ff", "#fff6fb"]), 0, 0, W, H);
        ["#e63946", "#ff8c42", "#ffd93d", "#7be07b", "#4cc9f0", "#9b5de5"].forEach((c, i) => {
          bg.strokeStyle = c; bg.lineWidth = 46; bg.beginPath(); bg.arc(W / 2, H + 60, 640 - i * 46, Math.PI, 0); bg.stroke();
        });
        scatter(["☁️"], 4, 40, 200, 130, 5);
      },
      castle() {
        rect(grad(["#ffb3d9", "#efe4ff"]), 0, 0, W, H); rect("#9be37d", 0, H - 140, W, 140);
        emoji(bg, "🏰", W - 230, H - 270, 360); scatter(["☁️", "✨"], 6, 40, 260, 90, 9); emoji(bg, "🌈", 260, 160, 220);
      },
      beach() {
        rect(grad(["#7fd8ff", "#c9f1ff"]), 0, 0, W, H * .55); rect(grad([[0, "#4cc9f0"], [1, "#2ec4b6"]], 0, H * .55, 0, H * .72), 0, H * .55, W, H * .17);
        rect("#ffe6a8", 0, H * .72, W, H * .28); emoji(bg, "☀️", 140, 120, 150); emoji(bg, "🌴", W - 160, H - 260, 300);
        emoji(bg, "⛱️", 260, H - 150, 160); emoji(bg, "🐚", 600, H - 60, 70); emoji(bg, "⛵", 820, H * .5, 110);
      },
      sea() {
        rect(grad(["#7fd8ff", "#2b6cb0", "#1d3b6e"]), 0, 0, W, H); rect("#f3dca2", 0, H - 70, W, 70);
        scatter(["🫧"], 18, 40, H - 160, 50, 4); scatter(["🌿", "🪸"], 9, H - 150, H - 80, 120, 8); emoji(bg, "🐚", 1200, H - 60, 80);
      },
      candy() {
        const cols = ["#ffe3f1", "#fff6c7", "#dff6ff", "#efe4ff"];
        for (let i = -H; i < W; i += 70) { bg.fillStyle = cols[(i / 70 + 100) % 4 | 0]; bg.beginPath(); bg.moveTo(i, 0); bg.lineTo(i + 70, 0); bg.lineTo(i + 70 + H, H); bg.lineTo(i + H, H); bg.fill(); }
        scatter(["🍭", "🍬", "🧁", "🍩", "🍦"], 12, 60, H - 60, 80, 6);
      },
      garden() {
        rect(grad(["#bfe9ff", "#e9fbff"]), 0, 0, W, H); rect(grad([[0, "#9be37d"], [1, "#5cbf5c"]], 0, H - 220, 0, H), 0, H - 220, W, 220);
        emoji(bg, "☀️", 120, 110, 140); scatter(["☁️"], 3, 50, 220, 110, 2);
        scatter(["🌷", "🌸", "🌼", "🌻", "🌺"], 22, H - 200, H - 40, 80, 12); scatter(["🦋"], 3, 250, 450, 60, 13);
      },
      stage() {
        rect(grad(["#1d1440", "#3d2c5c"]), 0, 0, W, H); rect(grad([[0, "#9b5de5"], [1, "#5b2a86"]], 0, H - 160, 0, H), 0, H - 160, W, 160);
        [[300, "#ff6fb5"], [700, "#4cc9f0"], [1100, "#ffd93d"]].forEach(([x, c]) => {
          const g = bg.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c); g.addColorStop(1, "rgba(255,255,255,0)");
          bg.save(); bg.globalAlpha = .35; bg.fillStyle = g; bg.beginPath(); bg.moveTo(x - 30, 0); bg.lineTo(x + 30, 0); bg.lineTo(x + 230, H - 120); bg.lineTo(x - 230, H - 120); bg.fill(); bg.restore();
        });
        rect("#e63946", 0, 0, 130, H); rect("#e63946", W - 130, 0, 130, H); rect("#c1121f", 0, 0, W, 60);
        scatter(["⭐", "✨"], 10, 80, 300, 50, 21);
      },
      runway() {
        rect(grad(["#ffe3f1", "#ffb3d9"]), 0, 0, W, H);
        bg.fillStyle = "#ffffff"; bg.beginPath(); bg.moveTo(W / 2 - 120, H * .35); bg.lineTo(W / 2 + 120, H * .35); bg.lineTo(W / 2 + 420, H); bg.lineTo(W / 2 - 420, H); bg.fill();
        bg.strokeStyle = "#ff6fb5"; bg.lineWidth = 8; bg.stroke();
        for (let i = 0; i < 9; i++) { const y = H * .38 + i * 62, k = (y - H * .35) / (H * .65); star(bg, W / 2 - 130 - k * 300, y, 12, "#ffd93d"); star(bg, W / 2 + 130 + k * 300, y, 12, "#ffd93d"); }
        emoji(bg, "📸", 120, H - 120, 110); emoji(bg, "📸", W - 120, H - 120, 110); scatter(["💖", "✨"], 10, 40, 240, 50, 31);
      },
      space() {
        rect(grad(["#0b0726", "#24124f", "#3d2c5c"]), 0, 0, W, H);
        let s = 5; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
        for (let i = 0; i < 200; i++) { bg.fillStyle = "#fff"; const d = rnd() * 3; bg.fillRect(rnd() * W, rnd() * H, d, d); }
        emoji(bg, "🪐", 1150, 160, 180); emoji(bg, "🌍", 200, H - 170, 200); emoji(bg, "🌟", 700, 120, 70); emoji(bg, "☄️", 420, 180, 90);
      }
    };
    function setBackground(id, quiet) {
      state.bgId = id;
      bg.clearRect(0, 0, W, H);
      (DRAW_BG[id] || DRAW_BG.white)();
      root.querySelectorAll("[data-bg]").forEach(b => b.classList.toggle("on", b.dataset.bg === id));
      if (!quiet) snd("chime");
    }

    /* ----- side panel tabs ----- */
    const TABS = [
      { id: "colors",  icon: "🎨", label: "Colors",  say: "Pick a color!" },
      { id: "stamps",  icon: "💖", label: "Stamps",  say: "Cute stamps!" },
      { id: "people",  icon: "👧", label: "People",  say: "Color-in people!" },
      { id: "bgs",     icon: "🖼️", label: "Pictures", say: "Pick a background!" },
      { id: "fridge",  icon: "🧲", label: "Fridge",  say: "Your fridge!" }
    ];
    let stampSet = STAMP_SETS[0].id;
    const tabsEl = root.querySelector("#ds-tabs"), pane = root.querySelector("#ds-pane");
    TABS.forEach(t => {
      const b = el("button", "ds-tab", t.icon + "<small>" + t.label + "</small>");
      b.dataset.tab = t.id;
      b.addEventListener("click", () => { showTab(t.id); talk(t.say); snd("boop"); });
      tabsEl.appendChild(b);
    });

    function colorButtons(holder, big) {
      COLORS.forEach(c => {
        const b = el("button", "ds-color" + (big ? " big" : "") + (c === state.color ? " on" : ""));
        b.style.background = c; b.dataset.color = c; b.setAttribute("aria-label", "color " + c);
        b.addEventListener("click", () => setColor(c));
        holder.appendChild(b);
      });
      const custom = el("label", "ds-color rainbow" + (big ? " big" : ""), '<input type="color" value="#ff6fb5" aria-label="Any color">');
      custom.querySelector("input").addEventListener("input", e => setColor(e.target.value));
      holder.appendChild(custom);
    }

    function showTab(id) {
      state.tab = id;
      tabsEl.querySelectorAll(".ds-tab").forEach(b => b.classList.toggle("on", b.dataset.tab === id));
      pane.innerHTML = "";
      if (id === "colors") {
        pane.appendChild(el("h4", "", "Pick a color"));
        const g = el("div", "ds-color-grid"); colorButtons(g, true); pane.appendChild(g);
        pane.appendChild(el("p", "ds-hint", "🌈 The rainbow circle makes ANY color!"));
      }
      if (id === "stamps") {
        const sets = el("div", "ds-subtabs");
        STAMP_SETS.forEach(s => {
          const b = el("button", "ds-subtab" + (s.id === stampSet ? " on" : ""), s.tab);
          b.addEventListener("click", () => { stampSet = s.id; talk(s.say); snd("boop"); showTab("stamps"); });
          sets.appendChild(b);
        });
        pane.appendChild(sets);
        const grid = el("div", "ds-stamp-grid");
        STAMP_SETS.find(s => s.id === stampSet).items.split(" ").forEach(ch => {
          const b = el("button", "ds-stamp" + (state.tool === "stamp" && state.stamp === ch ? " on" : ""), ch);
          b.addEventListener("click", () => { state.stamp = ch; setTool("stamp", true); showTab("stamps"); snd("boop"); });
          grid.appendChild(b);
        });
        pane.appendChild(grid);
      }
      if (id === "people") {
        pane.appendChild(el("h4", "", "Skin"));
        const sk = el("div", "ds-skins");
        SKINS.forEach(c => {
          const b = el("button", "ds-color" + (c === state.skin ? " on" : ""));
          b.style.background = c; b.setAttribute("aria-label", c === "#ffffff" ? "color it myself" : "skin color");
          if (c === "#ffffff") b.textContent = "🖍️";
          b.addEventListener("click", () => { state.skin = c; showTab("people"); snd("boop"); });
          sk.appendChild(b);
        });
        pane.appendChild(sk);
        pane.appendChild(el("p", "ds-hint", "Tap a friend, then tap the paper. Use the 🪣 bucket to color in clothes!"));
        const grid = el("div", "ds-people-grid");
        PEOPLE.forEach(p => {
          const b = el("button", "ds-person" + (state.tool === "person" && state.person === p ? " on" : ""));
          b.appendChild(personImage(p, state.skin).cloneNode());
          b.appendChild(el("small", "", p.label));
          b.addEventListener("click", () => { state.person = p; setTool("person", true); showTab("people"); talk(p.say); });
          grid.appendChild(b);
        });
        pane.appendChild(grid);
      }
      if (id === "bgs") {
        const grid = el("div", "ds-bg-grid");
        BACKGROUNDS.forEach(b => {
          const btn = el("button", "ds-bgbtn" + (b.id === state.bgId ? " on" : ""), b.icon);
          btn.dataset.bg = b.id; btn.title = b.say;
          btn.addEventListener("click", () => { if (b.id !== state.bgId) { remember(); setBackground(b.id); } talk(b.say); });
          grid.appendChild(btn);
        });
        pane.appendChild(grid);
        pane.appendChild(el("p", "ds-hint", "Your drawing stays on top. The eraser won't erase the picture!"));
      }
      if (id === "fridge") renderFridge();
    }

    /* ----- current tool / color / size ----- */
    const toolsEl = root.querySelector("#ds-tools");
    TOOLS.forEach(t => {
      const b = el("button", "ds-tool", t.icon + "<small>" + t.label + "</small>");
      b.dataset.tool = t.id; b.title = t.label;
      b.addEventListener("click", () => { setTool(t.id); talk(t.say); });
      toolsEl.appendChild(b);
    });
    function setTool(id, quiet) {
      state.tool = id;
      toolsEl.querySelectorAll(".ds-tool").forEach(b => b.classList.toggle("on", b.dataset.tool === id));
      paper.dataset.tool = id;
      paintNow();
      if (!quiet) snd("boop");
    }
    function setColor(c, quiet) {
      state.color = c;
      if (isStampy() || state.tool === "eraser") setTool("crayon", true);
      root.querySelectorAll(".ds-color[data-color]").forEach(b => b.classList.toggle("on", b.dataset.color === c));
      paintNow(); if (!quiet) snd("boop");
    }
    const quick = root.querySelector("#ds-quick-colors");
    ["#ff6fb5", "#f72585", "#e63946", "#ff8c42", "#ffd93d", "#7be07b", "#4cc9f0", "#9b5de5", "#ffffff", "#8d5a3b", "#3d2c5c"].forEach(c => {
      const b = el("button", "ds-color"); b.style.background = c; b.dataset.color = c;
      b.addEventListener("click", () => setColor(c)); quick.appendChild(b);
    });
    const more = el("button", "ds-color more", "➕"); more.title = "More colors";
    more.addEventListener("click", () => { showTab("colors"); talk("Pick a color!"); }); quick.appendChild(more);

    const sizesEl = root.querySelector("#ds-sizes");
    SIZES.forEach((s, i) => {
      const b = el("button", "ds-size", `<span style="width:${s.dot}px;height:${s.dot}px"></span>`);
      b.addEventListener("click", () => { state.sizeIdx = i; paintSizes(); talk(s.say); snd("boop"); });
      sizesEl.appendChild(b);
    });
    function paintSizes() { sizesEl.querySelectorAll(".ds-size").forEach((b, i) => b.classList.toggle("on", i === state.sizeIdx)); }

    const nowEl = root.querySelector("#ds-now");
    function paintNow() {
      let face;
      if (state.tool === "stamp") face = state.stamp;
      else if (state.tool === "person") face = "👧";
      else face = (TOOLS.find(t => t.id === state.tool) || TOOLS[0]).icon;
      nowEl.innerHTML = `<span class="ds-now-color" style="background:${state.tool === "rainbow" ? "conic-gradient(red,orange,yellow,lime,cyan,blue,magenta,red)" : state.color}"></span><span class="ds-now-face">${face}</span>`;
    }

    /* ----- top buttons ----- */
    root.querySelector("#ds-undo").addEventListener("click", doUndo);
    root.querySelector("#ds-redo").addEventListener("click", doRedo);
    document.addEventListener("keydown", e => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "z") return;
      if (!root.isConnected) return;
      e.preventDefault(); e.shiftKey ? doRedo() : doUndo();
    });
    const mirrorBtn = root.querySelector("#ds-mirror");
    mirrorBtn.addEventListener("click", () => {
      state.mirror = !state.mirror;
      mirrorBtn.classList.toggle("on", state.mirror);
      paper.classList.toggle("mirror", state.mirror);
      talk(state.mirror ? "Mirror magic! Draw on one side." : "Mirror off."); snd("chime");
    });
    root.querySelector("#ds-sprinkle").addEventListener("click", () => {
      remember();
      for (let i = 0; i < 40; i++) {
        const x = rand(20, W - 20), y = rand(20, H - 20);
        if (Math.random() < .5) star(ink, x, y, rand(6, 16), pick(["#ffd93d", "#ffffff", "#ff6fb5", "#c77dff"]), rand(0, 1));
        else { ink.fillStyle = pick(["#ffd93d", "#ffffff", "#ff6fb5", "#4cc9f0"]); const d = rand(3, 7); ink.fillRect(x, y, d, d); }
      }
      snd("chime"); talk("Sparkle sprinkle!");
    });
    root.querySelector("#ds-surprise").addEventListener("click", () => {
      remember();
      const pool = STAMP_SETS.slice(0, 5).flatMap(s => s.items.split(" "));
      for (let i = 0; i < 8; i++) emoji(ink, pick(pool), rand(80, W - 80), rand(80, H - 80), rand(60, 130));
      snd("chime"); talk("Surprise stamps!");
    });
    root.querySelector("#ds-full").addEventListener("click", () => {
      talk("Big screen!");
      if (document.fullscreenElement) { document.exitFullscreen(); return; }
      if (root.requestFullscreen) root.requestFullscreen().catch(() => root.classList.toggle("ds-max"));
      else root.classList.toggle("ds-max");
    });
    root.querySelector("#ds-clear").addEventListener("click", () => {
      remember(); ink.clearRect(0, 0, W, H); snd("popSound"); talk("All clean!");
    });
    root.querySelector("#ds-done").addEventListener("click", () => {
      if (typeof celebrate === "function") celebrate();
      talk("What a beautiful picture!");
    });

    function composite(scale, type) {
      const c = document.createElement("canvas");
      c.width = W * scale; c.height = H * scale;
      const x = c.getContext("2d");
      x.drawImage(root.querySelector("#ds-bg"), 0, 0, c.width, c.height);
      x.drawImage(inkCanvas, 0, 0, c.width, c.height);
      return c.toDataURL(type || "image/png", .82);
    }
    root.querySelector("#ds-download").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = composite(1); a.download = "nias-drawing.png";
      document.body.appendChild(a); a.click(); a.remove();
      talk("Here's your picture!"); snd("chime");
    });

    /* ----- the fridge (favorite pictures, kept in this browser) ----- */
    const FRIDGE_KEY = "ds-fridge";
    const getFridge = () => { try { return JSON.parse(localStorage.getItem(FRIDGE_KEY)) || []; } catch (e) { return []; } };
    const setFridge = list => { try { localStorage.setItem(FRIDGE_KEY, JSON.stringify(list)); return true; } catch (e) { return false; } };
    root.querySelector("#ds-fridge-save").addEventListener("click", () => {
      const list = getFridge();
      list.unshift(composite(.5, "image/jpeg"));
      while (list.length > 8) list.pop();
      let ok = setFridge(list);
      while (!ok && list.length > 1) { list.pop(); ok = setFridge(list); }   // full? keep the newest ones
      if (typeof celebrate === "function") celebrate();
      talk("Saved to the fridge!");
      showTab("fridge");
    });
    function renderFridge() {
      const list = getFridge();
      pane.appendChild(el("h4", "", "🧲 My fridge"));
      if (!list.length) { pane.appendChild(el("p", "ds-hint", "Tap 🧲 Fridge at the top to hang your picture here!")); return; }
      const grid = el("div", "ds-fridge-grid");
      list.forEach((src, i) => {
        const card = el("div", "ds-fridge-pic");
        const img = new Image(); img.src = src; img.alt = "Saved drawing " + (i + 1);
        img.addEventListener("click", () => {
          remember();
          setBackground("white", true);
          ink.clearRect(0, 0, W, H); ink.drawImage(img, 0, 0, W, H); snd("chime");
        });
        const x = el("button", "ds-fridge-x", "✖"); x.title = "Take it off the fridge";
        x.addEventListener("click", () => { const l = getFridge(); l.splice(i, 1); setFridge(l); showTab("fridge"); snd("popSound"); });
        card.append(img, x); grid.appendChild(card);
      });
      pane.appendChild(grid);
      pane.appendChild(el("p", "ds-hint", "Tap a picture to keep drawing on it."));
    }

    /* ----- go! ----- */
    PEOPLE.forEach(p => personImage(p, state.skin));    // warm up the people pictures
    setBackground("white", true);
    setTool("crayon", true);
    setColor("#ff6fb5", true);
    paintSizes(); paintUndoButtons(); showTab("colors");
  }

  // keep the lines list referenced so it's clear they're spoken somewhere
  window.DRAW_STUDIO_LINES = MORE_LINES;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
