/* The kitchen tour: one illustrated kitchen you can tap, then a step-by-step walk following one real order.
   Learning design (ideas/skill-quest/ai-words-game/research-visual-learning.md): name the parts first (pre-training),
   one idea per step (segmenting), the part lit up on a small map (signaling), words beside the picture (contiguity),
   the real AI word named every time, where the kitchen idea breaks, then a 3-tap check (retrieval).
   Pictures: semi-realistic illustrations made with AI (Figma), her choice for this page (28 Nov 2026). */
(function () {
  "use strict";
  var root = document.getElementById("tour"); if (!root) return;
  var M = window.EZMAP;
  var IMG = "/projects/skill-quest/kitchen-tour/img/";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* the parts of the kitchen, placed on the overview picture (percent of width / height) */
  var PARTS = [
    { id: "order", x: 9, y: 30, part: "Your order", word: "Prompt", line: "What you send: your words and anything you attach." },
    { id: "counter", x: 31, y: 69, part: "The counter", word: "Context window", line: "Everything the AI can see right now, cut into small pieces called tokens." },
    { id: "chef", x: 46, y: 52, part: "The chef", word: "Model", line: "The AI that writes the answer." },
    { id: "tools", x: 66, y: 27, part: "Tools rack", word: "Tool use", line: "Search, math, email: actions it can ask your app to run." },
    { id: "pantry", x: 86, y: 21, part: "The pantry", word: "RAG", line: "Short for retrieval-augmented generation: look up your own files, then answer." },
    { id: "brigade", x: 24, y: 54, part: "The helpers", word: "Agent", line: "AI that works in steps, with helpers, until the job is done." },
    { id: "inspector", x: 90, y: 58, part: "The inspector", word: "Eval", line: "A repeatable test of how well it does the job." },
    { id: "plate", x: 82, y: 70, part: "The plate", word: "Answer", line: "What comes back to you. Check it before you use it." }
  ];
  var LBL = { order: [3, 22, "l"], counter: [30, 74, "c"], chef: [46, 49, "c"], tools: [66, 16, "c"], pantry: [97, 9, "r"], brigade: [21, 54, "c"], inspector: [97, 46, "r"], plate: [80, 81, "c"] };
  PARTS.forEach(function (p) { var l = LBL[p.id]; if (l) { p.lx = l[0]; p.ly = l[1]; p.al = l[2]; } });
  var BY = {}; PARTS.forEach(function (p) { BY[p.id] = p; });
  var DEEP = window.EZ_DEEP || {};

  /* one order, followed through the kitchen */
  var STEPS = [
    { img: 1, part: "order", title: "Your order is the prompt",
      alt: "A customer hands the head chef a paper order ticket through the service window.",
      text: "You hand the chef an order: “Write a thank-you note to my bakery customers. Mention our new rye bread.” Your words plus anything you attach. The clearer the order, the less the chef guesses.",
      words: ["Prompt", "System prompt", "Examples"] },
    { img: 2, part: "counter", here: [31, 69], title: "The counter is the context window",
      alt: "The chef lays the order, a recipe card and many small bowls of chopped ingredients along a counter that is full to its edge.",
      text: "The chef can only use what's on the counter: your order, the files you added, the chat so far, all chopped into small pieces called tokens. The counter is big, but it has an edge.",
      words: ["Context window", "Token"] },
    { img: 3, part: "chef", title: "The chef is the model",
      alt: "The chef places one small piece at a time in a growing row on a plate, pausing with a hand on her chin to choose the next.",
      text: "Like plating bite by bite, the chef writes your note one small piece at a time, each time picking what most likely comes next. On a hard order it can stop and think first.",
      words: ["Model", "LLM", "Thinking"],
      breaks: "A real chef knows facts. The model predicts words, so it can sound sure and still be wrong." },
    { img: 4, part: "tools", title: "The tools rack is tool use",
      alt: "The chef calls out from her counter while a runner at the tool rack brings back a paper slip with the result.",
      text: "Some orders need more than cooking: today's price, real math, sending an email. The chef calls for a tool. Your app is the runner: it uses the tool and brings the result back to the counter.",
      words: ["Tool use", "Tool call", "MCP"],
      breaks: "The chef never holds the tool. Your app runs it and hands back the result." },
    { img: 5, part: "pantry", title: "The pantry is RAG: look it up, then answer",
      alt: "The chef takes two pages from a recipe binder in the pantry and lays them on the counter.",
      text: "Before cooking, the chef can look up your own recipes: your handbook, your price list. Only the right pages go onto the counter, so the answer comes from your sources.",
      words: ["RAG", "Embeddings", "Citations"],
      breaks: "It finds pages by meaning, not exact words, and only reads the pages it finds." },
    { img: 6, part: "brigade", title: "The helpers are agents",
      alt: "The head chef points two helpers to their own small stations while a third brings back a finished bowl.",
      text: "For a big job, the head chef plans the steps, hands parts to helpers, checks their work and keeps going until it's done. Each helper gets their own small counter.",
      words: ["Agent", "Subagent", "Orchestrator"] },
    { img: 7, part: "inspector", title: "The inspector runs evals",
      alt: "An inspector tastes one of four identical plates, clipboard in hand, while the chef waits.",
      text: "Like tasting every dish before opening night: before you trust the kitchen with real customers, run the same test orders, scored the same way, every time you change something.",
      words: ["Eval", "Grader", "Success criteria"] },
    { img: 8, part: "plate", title: "The plate is the answer",
      alt: "The chef slides a plate across the window; the customer reads the handwritten thank-you card closely, pen ready to fix a detail.",
      text: "Your thank-you note comes back. Read it before you send it: check names, numbers and quotes. A confident answer can still be made up.",
      words: ["Hallucination", "Citations"],
      breaks: "Made-up facts look exactly like real ones. That's why you check." },
    { img: 9, part: "counter", here: [62, 82], title: "Closing time: memory",
      alt: "At closing, the long counter is wiped clean and empty while the chef hangs up her apron.",
      text: "At closing, the counter is wiped. A new chat starts empty: the chef doesn't remember you unless memory or a project puts notes back on the counter. And chatting never changes the chef.",
      words: ["Memory", "Project", "Weights"] }
  ];
  var CHECK = [
    { q: "Tap where everything the AI can see lives.", a: "counter" },
    { q: "Tap what writes the answer.", a: "chef" },
    { q: "Tap where it looks up your own files.", a: "pantry" },
    { q: "Tap where it asks for a tool, like search or math.", a: "tools" },
    { q: "Tap who tests the kitchen before real customers.", a: "inspector" }
  ];
  var missed = [];

  var step = -1, chk = 0, chkRight = 0, chkTries = 0;
  root.innerHTML =
    '<div class="kt-stage" id="ktStage">' +
      '<div class="kt-frame" id="ktFrame"><img id="ktImg" src="' + IMG + 'scene-00.jpg" alt="An illustrated restaurant kitchen: the order rail, the head chef at a long counter of chopped ingredients, a tool rack, pantry shelves, two helpers and an inspector tasting a plate." width="1400" height="933">' +
        '<div class="kt-pins" id="ktPins"></div>' +
        '<div class="kt-here" id="ktHere" hidden><img src="' + IMG + 'scene-00.jpg" alt=""><i id="ktHereDot"></i><b id="ktHereLbl"></b></div>' +
      "</div>" +
      '<div class="kt-side" id="ktSide"></div>' +
    "</div>" +
    '<p class="kt-credit">Illustrations made with AI.</p><p class="sr" id="ktSay" aria-live="polite"></p>';
  var stage = document.getElementById("ktStage"), frame = document.getElementById("ktFrame"), img = document.getElementById("ktImg"), pins = document.getElementById("ktPins"), side = document.getElementById("ktSide");
  var here = document.getElementById("ktHere"), hereDot = document.getElementById("ktHereDot"), hereLbl = document.getElementById("ktHereLbl");
  var ALT0 = img.alt;

  /* labels sit right on the picture: number, kitchen part, AI word. In the check, the AI word is hidden. */
  function drawPins(mode) {
    pins.innerHTML = PARTS.map(function (p, i) {
      var part = p.part.replace(/^The /, ""); part = part.charAt(0).toUpperCase() + part.slice(1);
      return '<button type="button" class="kt-pin kt-tag a-' + (p.al || "c") + '" data-p="' + p.id + '" style="left:' + (p.lx != null ? p.lx : p.x) + "%;top:" + (p.ly != null ? p.ly : p.y) + '%" aria-label="' + esc(mode === "check" ? (i + 1) + ". " + p.part : p.part + ": " + p.word) + '">' +
        "<span>" + (i + 1) + "</span>" + (mode === "check" ? "" : "<em><b>" + esc(part) + "</b><i>" + esc(p.word) + "</i>" + (DEEP[p.id] && DEEP[p.id].tag ? "<u>" + esc(DEEP[p.id].tag) + "</u>" : "") + "</em>") + "</button>";
    }).join("");
  }
  function legend() {
    return '<ol class="kt-legend">' + PARTS.map(function (p, i) { return '<li><button type="button" data-p="' + p.id + '"><b>' + (i + 1) + "</b> " + esc(p.part) + " <span>= " + esc(p.word) + "</span></button></li>"; }).join("") + "</ol>";
  }
  var want = null, swapT = null;
  function swap(n, cb) {
    var src = IMG + "scene-" + ("0" + n).slice(-2) + ".jpg";
    want = src;
    if (img.getAttribute("src") === src && !swapT) { frame.classList.remove("fade"); cb && cb(); return; }
    if (reduce) { img.src = src; cb && cb(); return; }
    frame.classList.add("fade"); clearTimeout(swapT);
    swapT = setTimeout(function () {
      swapT = null; var s2 = want;
      if (img.getAttribute("src") === s2) { frame.classList.remove("fade"); return; }
      img.onload = function () { if (img.getAttribute("src") === want) frame.classList.remove("fade"); };
      img.src = s2;
    }, 160);
    cb && cb();
  }
  function overview() {
    step = -1; swap(0); img.alt = ALT0; frame.classList.add("map"); stage.classList.add("ov"); drawPins("tour"); here.hidden = true;
    side.innerHTML = '<div class="kt-pop kt-intro" id="ktPop"><p class="kt-t"><b>Tap any label</b> to learn more, try it yourself, and go deeper.</p></div>' +
      '<div class="kt-nav"><button type="button" class="btn" data-go="0">Take the 2-minute tour</button></div>';
  }
  var GLOSS = "/projects/skill-quest/school/kitchen/glossary.html#";
  function slug(t) { return t.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
  function showPart(id, soft) {
    var p = BY[id], pop = document.getElementById("ktPop"); if (!p || !pop) return;
    if (pop.dataset.p === id) return;
    pop.dataset.p = id; pop.classList.remove("kt-intro");
    pins.querySelectorAll(".kt-pin").forEach(function (b) { b.classList.toggle("on", b.dataset.p === id); });
    var d = DEEP[id] || {}, gw = id === "plate" ? "Hallucination" : p.word, w = M && M.get(gw), i = PARTS.indexOf(p);
    function kind(u) { if (!/^https?:/.test(u)) return "Free · on this site"; if (/youtube/.test(u)) return "Free · short video"; if (/github\.com|skilljar|huggingface\.co\/learn/.test(u)) return "Free course"; if (/platform\.claude\.com|modelcontextprotocol/.test(u)) return "Free · technical docs"; return "Free · article"; }
    var more = (d.more || []).map(function (r) { var ext = /^https?:/.test(r[1]); return '<li><a href="' + esc(r[1]) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + "><em>" + kind(r[1]) + "</em><b>" + esc(r[0]) + (ext ? ' <small aria-label="opens another site">↗</small>' : "") + "</b>" + (r[2] ? "<span>" + esc(r[2]) + "</span>" : "") + "</a></li>"; }).join("");
    pop.innerHTML = '<div class="kt-ph"><span class="kt-n">' + (i + 1) + '</span><div><p class="kt-k">' + esc(p.part) + "</p><h3>" + esc(p.word) + "</h3></div></div>" +
      "<p>" + esc(d.explain || p.line) + "</p>" +
      (w && w[3] && !d.noNot ? '<p class="kt-not"><b>Not:</b> ' + esc(w[3].replace(/^not /i, "")) + "</p>" : "") +
      (d.tryit ? '<div class="kt-try"><p class="kt-k">Try it in 5 minutes</p><p>' + esc(d.tryit) + "</p></div>" : "") +
      (d.next ? '<div class="kt-next"><p class="kt-k">What to do next</p><ol>' + d.next.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol></div>" : "") +
      '<div class="kt-more"><p class="kt-k">Go deeper</p><ul>' + more +
      (w ? '<li><a href="' + GLOSS + slug(gw) + '"><b>' + esc(gw) + ' in Plain words</b><span>The full definition, plus the technical one</span></a></li>' : "") + "</ul></div>" +
      '<div class="kt-nav">' + (i < PARTS.length - 1 ? '<button type="button" class="btn" data-part="' + PARTS[i + 1].id + '">Next part: ' + esc(PARTS[i + 1].part.replace(/^The /, "")) + " →</button>" : '<button type="button" class="btn" data-go="0">Take the tour</button>') +
      '<button type="button" class="btn ghost" data-top="1">↑ Back to the picture</button></div>';
    pop.hidden = false;
    if (!reduce) { pop.classList.remove("in"); void pop.offsetWidth; pop.classList.add("in"); }
    if (window.innerWidth < 900 && !soft) window.scrollTo({ top: pop.getBoundingClientRect().top + window.scrollY - stickyTop() - 8, behavior: reduce ? "auto" : "smooth" });
  }
  function stickyTop() { var t = 0; document.querySelectorAll(".top, .smez-bar, .site-bar").forEach(function (el) { var cs = getComputedStyle(el); if (cs.position === "sticky" || cs.position === "fixed") t += el.offsetHeight; }); return t; }
  function go(n) {
    if (n < 0) return overview();
    if (n >= STEPS.length) return check();
    stage.classList.remove("ov"); step = n; var s = STEPS[n], p = BY[s.part];
    frame.classList.remove("map"); pins.innerHTML = "";
    swap(s.img);
    var hx = s.here ? s.here[0] : p.x, hy = s.here ? s.here[1] : p.y;
    here.hidden = false; hereDot.style.left = hx + "%"; hereDot.style.top = hy + "%"; hereLbl.textContent = p.part;
    img.alt = s.alt || "";
    var say = document.getElementById("ktSay"); if (say) say.textContent = "Step " + (n + 1) + " of " + STEPS.length + ": " + s.title + ". " + s.text;
    side.innerHTML = '<p class="kt-k">Step ' + (n + 1) + " of " + STEPS.length + "</p><h2>" + esc(s.title) + '</h2><p class="kt-t">' + esc(s.text) + "</p>" +
      (s.breaks ? '<p class="kt-break"><b>Not quite like a kitchen:</b> ' + esc(s.breaks) + "</p>" : "") +
      '<p class="kt-wl">Words you’ll hear</p><div class="kt-words">' + s.words.filter(function (w) { return M && M.get(w); }).map(function (w) { return '<button type="button" class="kt-w" data-w="' + esc(w) + '">' + esc(w) + "</button>"; }).join("") + '</div><div class="kt-def" id="ktDef" hidden></div>' +
      '<div class="kt-dots" aria-hidden="true">' + STEPS.map(function (x, i) { return "<i" + (i === n ? ' class="on"' : i < n ? ' class="done"' : "") + "></i>"; }).join("") + "</div>" +
      '<div class="kt-nav"><button type="button" class="btn ghost" data-go="' + (n - 1) + '">Back</button><button type="button" class="btn" data-go="' + (n + 1) + '">' + (n === STEPS.length - 1 ? "Quick check" : "Next") + "</button></div>";
    if (!reduce) { side.classList.remove("in"); void side.offsetWidth; side.classList.add("in"); }
  }
  function check() {
    img.alt = ALT0; stage.classList.remove("ov"); step = STEPS.length; chk = 0; chkRight = 0; missed = []; swap(0); frame.classList.add("map"); here.hidden = true; drawPins("check"); askCheck();
  }
  function askCheck() {
    chkTries = 0;
    var c = CHECK[chk];
    side.innerHTML = '<p class="kt-k">Quick check · ' + (chk + 1) + " of " + CHECK.length + "</p><h2>" + esc(c.q) + '</h2><p class="kt-t">Tap the picture.</p><p class="kt-fb" id="ktFb" role="status" aria-live="polite"></p>' +
      '<div class="kt-nav"><button type="button" class="btn ghost" data-go="' + (STEPS.length - 1) + '">Back to the tour</button></div>';
    pins.querySelectorAll(".kt-pin").forEach(function (b) { b.classList.remove("on", "no"); });
  }
  function answer(id) {
    var c = CHECK[chk], fb = document.getElementById("ktFb"), p = BY[id], ok = id === c.a, btn = pins.querySelector('[data-p="' + id + '"]');
    if (ok) {
      if (!chkTries) chkRight++;
      btn.classList.add("on"); fb.innerHTML = "<b>Yes: " + esc(BY[c.a].part) + " = " + esc(BY[c.a].word) + ".</b> " + esc(BY[c.a].line);
      if (window.SQSound) window.SQSound.play("tick", chk);
      setTimeout(function () { chk++; if (chk < CHECK.length) askCheck(); else done(); }, reduce ? 900 : 1500);
    } else {
      if (!chkTries) missed.push(c.a); chkTries++; btn.classList.add("no"); setTimeout(function () { btn.classList.remove("no"); }, 600);
      fb.innerHTML = "That's " + esc(p.part.toLowerCase()) + " (" + esc(p.word) + "): " + esc(p.line.charAt(0).toLowerCase() + p.line.slice(1)) + " " + (chkTries > 1 ? "Look for " + esc(BY[c.a].part.toLowerCase()) + "." : "Try another part.");
    }
  }
  function done() {
    pins.querySelectorAll(".kt-pin").forEach(function (b) { b.classList.add("on"); });
    if (window.SQSound) window.SQSound.play("win");
    side.innerHTML = '<p class="kt-k">Tour done</p><h2>' + (chkRight === CHECK.length ? CHECK.length + " of " + CHECK.length + ". You know the kitchen." : chkRight + " of " + CHECK.length + " on the first tap.") + '</h2>' + (missed.length ? '<p class="kt-t">Worth another look: ' + missed.map(function (id) { var i = PARTS.indexOf(BY[id]); return '<button type="button" class="kt-w" data-go="' + i + '">' + esc(BY[id].part) + "</button>"; }).join(" ") + "</p>" : "") + '<p class="kt-t">Now make the words stick: a 2-minute game that brings back the ones you miss.</p>' +
      '<div class="kt-nav col"><a class="btn" href="/projects/skill-quest/the-pass/">Play The Pass</a><button type="button" class="btn ghost" data-go="-1">Back to the kitchen</button></div>';
  }

  root.addEventListener("click", function (e) {
    var g = e.target.closest("[data-go]"); if (g) { go(+g.dataset.go); if (window.innerWidth < 900) { var top = 0; document.querySelectorAll(".top, .smez-bar, .site-bar").forEach(function (el) { var cs = getComputedStyle(el); if (cs.position === "sticky" || cs.position === "fixed") top += el.offsetHeight; }); window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - top - 8, behavior: reduce ? "auto" : "smooth" }); } return; }
    var np = e.target.closest("[data-part]"); if (np) { var pop0 = document.getElementById("ktPop"); if (pop0) pop0.dataset.p = ""; showPart(np.dataset.part); return; }
    if (e.target.closest("[data-top]")) { window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - stickyTop() - 8, behavior: reduce ? "auto" : "smooth" }); return; }
    var pin = e.target.closest("[data-p]");
    if (pin) { if (step === STEPS.length) answer(pin.dataset.p); else showPart(pin.dataset.p); return; }
    var w = e.target.closest(".kt-w");
    if (w) {
      var d = document.getElementById("ktDef"), wd = M.get(w.dataset.w), open = !d.hidden && d.dataset.w === w.dataset.w;
      side.querySelectorAll(".kt-w").forEach(function (b) { b.classList.toggle("on", !open && b === w); });
      if (open) { d.hidden = true; return; }
      d.dataset.w = w.dataset.w;
      d.innerHTML = "<b>" + esc(wd[0]) + ":</b> " + esc(wd[2]) + (wd[3] ? ' <span class="kt-not"><b>Not:</b> ' + esc(wd[3].replace(/^not /i, "")) + "</span>" : "");
      d.hidden = false;
    }
  });
  if (window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var hovT = null;
    root.addEventListener("mouseover", function (e) { var t = e.target.closest(".kt-tag"); if (!t || step >= 0) return; clearTimeout(hovT); hovT = setTimeout(function () { showPart(t.dataset.p, true); }, 150); });
    root.addEventListener("mouseout", function (e) { if (e.target.closest(".kt-tag")) clearTimeout(hovT); });
  }
  document.addEventListener("keydown", function (e) {
    if (step < 0 || step >= STEPS.length || /input|textarea|select/i.test((document.activeElement || {}).tagName || "")) return;
    var rr = root.getBoundingClientRect(); if (rr.bottom < 80 || rr.top > window.innerHeight - 80) return;
    if (e.key === "ArrowRight") go(step + 1); else if (e.key === "ArrowLeft") go(step - 1);
  });
  /* swipe on the picture to move through the steps */
  var sx = null;
  frame.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  frame.addEventListener("touchend", function (e) { if (sx == null || step < 0 || step >= STEPS.length) return; var dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) go(step + (dx < 0 ? 1 : -1)); });
  /* preload the step pictures after the page settles */
  setTimeout(function () { for (var i = 1; i <= 9; i++) { var im = new Image(); im.src = IMG + "scene-0" + i + ".jpg"; } }, 1500);
  overview();
})();
