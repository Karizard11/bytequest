import { createPort } from "./port";
import { connectFerry } from "./ferry-bridge";
import { editor } from "./editor";
const $ = (id) => document.getElementById(id),
  icon = (name) => PACK.icons[name],
  esc = (x) => String(x).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const fmt = (x) => esc(x).replace(/~([^~]+)~/g, "<code>$1</code>");
const cards = [
  {
    dock: "Sunset Quay",
    name: "Count the empty seats",
    type: "Read & repair",
    line: "The last ferry is leaving soon. Byte’s counter adds the passengers to the seats. That makes the boat look bigger every time someone boards.",
    task: "Make the display show how many seats are empty. Use ~seats~ for the total capacity and ~aboard~ for the number already on the ferry. ~print(...)~ shows the answer.",
    start: "print(seats + aboard)",
    solution: "print(seats - aboard)",
    focus: "+",
    example: "lockers = 6\nused = 2\nprint(lockers - used)",
    steps: [
      "A variable is a name for a value. The first line gives the name ~lockers~ the value ~6~. The next line stores ~2~ as ~used~.",
      "Python replaces the names with their values. Inside the parentheses, ~6 - 2~ gives ~4~.",
      "The display shows ~4~. Keep the names in your own code so the same line works when the counts change.",
    ],
    hint: [
      "Count the dark windows on the ferry. How many are left after you take away the occupied seats?",
      "Keep both names and change the operator between them. The minus sign means subtract.",
    ],
    cases: [
      [8, 5, 2],
      [6, 6, 1],
      [7, 0, 3],
    ],
    want: (s, a) => s - a,
    question: "What will the starter code display?",
    options: ([s, a]) => [String(s - a), String(s + a), String(a)],
    answer: 1,
    reason: ([s, a]) =>
      "The plus sign adds. " +
      s +
      " + " +
      a +
      " gives " +
      (s + a) +
      ", but only " +
      (s - a) +
      " seats are free.",
    why: "Capacity stays fixed. Each occupied seat reduces the number available.",
  },
  {
    dock: "Market Pier",
    name: "Forecast the headcount",
    type: "Write an expression",
    line: "A group is waiting on the pier. Byte wants to know how many passengers would be aboard if the entire group joined.",
    task: "Print the new headcount. ~party~ is the size of the group on the pier. Use ~aboard~ for the people already on the ferry. This time you write the expression inside ~print~.",
    start: "print()",
    solution: "print(aboard + party)",
    focus: ")",
    example: "crates = 3\narrivals = 2\nprint(crates + arrivals)",
    steps: [
      "The names refer to two groups. Three crates are here and two more will arrive.",
      "Put ~crates + arrivals~ inside the parentheses. Python combines the two amounts first.",
      "The answer is ~5~. The number of spaces in the warehouse never enters the calculation.",
    ],
    hint: [
      "This time count people, including everyone on the dock. Leave the seat capacity out.",
      "Inside the parentheses, connect ~aboard~ and ~party~ with a plus sign.",
    ],
    cases: [
      [8, 3, 3],
      [6, 4, 2],
      [7, 1, 4],
    ],
    want: (s, a, p) => a + p,
    question: "Which two counts belong in the headcount?",
    options: () => ["seats + party", "aboard + party", "seats − aboard"],
    answer: 1,
    reason: ([s, a, p]) =>
      "Combine the two groups of people. " + a + " aboard plus " + p + " waiting makes " + (a + p) + ".",
    why: "The predicted headcount is the number already aboard plus the size of the group.",
  },
  {
    dock: "Lantern Point",
    name: "Fix the boarding light",
    type: "Debug a boundary",
    line: "A family fits exactly, yet the boarding light is red. Byte’s comparison is turning away the last passenger.",
    task: "Print ~True~ when everyone fits and ~False~ when they would exceed capacity. A comparison is a question with a yes or no answer. ~<~ means strictly less than. ~<=~ includes equality.",
    start: "print(aboard + party < seats)",
    solution: "print(aboard + party <= seats)",
    focus: "<",
    example: "print(4 < 4)\nprint(4 <= 4)",
    steps: [
      "The first line asks whether four is smaller than four. It prints ~False~.",
      "The second line asks whether four is smaller than or equal to four. It prints ~True~.",
      "Try one below, exactly at and one above the limit. The middle value exposes this bug.",
    ],
    hint: [
      "When the group fills the very last seat, the answer should still be True.",
      "Replace the strict comparison with a comparison that accepts equal numbers too.",
    ],
    cases: [
      [8, 5, 3],
      [8, 6, 3],
      [6, 1, 2],
    ],
    want: (s, a, p) => a + p <= s,
    question: "The original code checks 8 < 8. What prints?",
    options: () => ["True", "False", "8"],
    answer: 1,
    reason: () => "8 is equal to 8. A strict less-than comparison gives False here.",
    why: "Checking equality lets the last passenger take the last available seat.",
  },
  {
    dock: "Signal Island",
    name: "Send the answer back",
    type: "Functions & return values",
    line: "The screen says True, but the gate gets no answer. Byte needs a reusable function that sends its decision back to the gate.",
    task: "~def~ defines a function. The names inside the parentheses receive values each time the gate calls it. Keep the first line. On the indented line, use ~return~ to send back the comparison result.",
    start: "def can_board(aboard, party, seats):\n    print(aboard + party <= seats)",
    solution: "def can_board(aboard, party, seats):\n    return aboard + party <= seats",
    focus: "print",
    example: "def fits(size, limit):\n    return size <= limit\n\nanswer = fits(3, 5)",
    steps: [
      "The function is a named set of instructions. The indented line belongs to it.",
      "The last line calls ~fits~. The first number becomes ~size~ and the second becomes ~limit~.",
      "~return~ hands ~True~ back to the caller. Now ~answer~ holds that value. A function that only prints returns ~None~.",
    ],
    hint: [
      "Displaying a value is different from giving the caller a value it can use. Try running the starter to see the difference.",
      "Replace ~print~ with ~return~ and a space. Keep the comparison on the same indented line.",
    ],
    cases: [
      [8, 3, 2],
      [7, 5, 2],
      [7, 7, 1],
    ],
    want: (s, a, p) => a + p <= s,
    question: "What does a function that only prints return?",
    options: () => ["True", "The printed text", "None"],
    answer: 2,
    reason: () => "Printing sends text to a screen. Without a return statement the caller receives None.",
    why: "The gate now receives a Boolean, a value that is either True or False.",
  },
  {
    dock: "Starport",
    name: "Run the last departure",
    type: "Final challenge",
    line: "An empty booking triggered the gate overnight. The harbor master needs one rule for every sailing. Write it yourself and test it against the booking list.",
    task: "Return ~True~ only if the party is larger than zero AND everyone fits. Return ~False~ otherwise. Join two comparisons with ~and~. The gate tests a different set of groups on each run.",
    start: "def can_board(aboard, party, seats):\n    ",
    solution: "def can_board(aboard, party, seats):\n    return party > 0 and aboard + party <= seats",
    focus: null,
    example: "def valid_box(items, space):\n    return items > 0 and items <= space",
    steps: [
      "One rule checks that the box contains something. The other checks that its contents fit.",
      "With three items and five spaces, both comparisons are True. The word ~and~ requires both to be True.",
      "With no items, ~0 <= 5~ is True, but ~0 > 0~ is False. Combining them with ~and~ rejects the empty box.",
    ],
    hint: [
      "Ask two separate questions. Is anyone waiting? Is the new headcount within capacity?",
      "Start the indented line with ~return party > 0 and~. Finish it with the comparison from Signal Island.",
    ],
    cases: [
      [8, 4, 4],
      [8, 3, 0],
      [7, 5, 3],
      [8, 1, 2],
    ],
    want: (s, a, p) => p > 0 && p + a <= s,
    question: "A booking has zero people. Should the gate open?",
    options: () => ["Yes", "No"],
    answer: 1,
    reason: () => "An empty group fits, but it is not a valid booking. Both conditions must pass.",
    why: "You combined two independent checks into one reusable rule. The ferry can leave.",
  },
];
const storeKey = "bytequest.lastferry.1";
const embedded = !!window.resumeTrip;
let data = window.resumeTrip || {};
if (embedded) connectFerry(data);
else
  try {
    data = JSON.parse(localStorage.getItem(storeKey)) || {};
  } catch {}
let round = Number.isInteger(data.round) && cards[data.round] ? data.round : 0,
  solved = data.solved || {},
  drafts = data.drafts || {},
  quiet = data.quiet ?? matchMedia("(prefers-reduced-motion:reduce)").matches,
  audioOn = !!data.sound;
let ed,
  card,
  caseNo = 0,
  hints = 0,
  busy = false,
  worker,
  runId = 0,
  firstGuess = false,
  clock = 0;
const { sail, resetShip, animate } = createPort({
  current,
  getRound: () => round,
  isQuiet: () => quiet,
  ready: () => !!card,
});
const workerURL = URL.createObjectURL(new Blob([PACK.worker], { type: "text/javascript" }));
function save(passed) {
  if (embedded) {
    parent.postMessage({ trip: { round, solved, drafts }, passed }, "*");
    return;
  }
  try {
    localStorage.setItem(storeKey, JSON.stringify({ round, solved, drafts, quiet, sound: audioOn }));
    $("saved").textContent = "Saved here";
  } catch {
    $("saved").textContent = "Session only";
  }
}
function bind(id, i, label, fn) {
  $(id).innerHTML = icon(i) + label;
  $(id).onclick = fn;
  $(id).setAttribute("aria-label", $(id).title || $(id).textContent);
}
function dialog(title, body) {
  $("modalTitle").textContent = title;
  $("details").innerHTML = body;
  if (!$("modal").open) $("modal").showModal();
  $("modal").scrollTop = 0;
}
function stop() {
  worker?.terminate();
  worker = null;
  clearTimeout(clock);
  runId++;
  busy = false;
  $("run").disabled = false;
}
function current() {
  return card.cases[caseNo];
}
function progress() {
  const n = cards.filter((_, i) => solved[i]).length;
  $("stops").innerHTML = cards
    .map(
      (it, i) =>
        `<button title="${i + 1} · ${it.dock}" aria-label="${it.name}" data-step="${i}" aria-current="${round === i}" class="${solved[i] ? "done" : ""}">${solved[i] ? icon("check") : i + 1}</button>`,
    )
    .join("<i></i>");
  for (const b of $("stops").querySelectorAll("button")) b.onclick = () => start(+b.dataset.step);
  $("summary").textContent = "Python  /  " + n + " of 5 stops cleared";
}
function inputs() {
  const [s, a, p] = current();
  $("cap").textContent = s;
  $("count").textContent = a;
  $("wait").textContent = p;
  $("values").innerHTML =
    round < 3
      ? `<em>Live inputs · supplied by the ferry</em><br>seats = <span>${s}</span>   aboard = <span>${a}</span>   party = <span>${p}</span>`
      : `<em>Call from the gate · first test</em><br>can_board(<span>${a}</span>, <span>${p}</span>, <span>${s}</span>)`;
  $("scene").textContent = card.line;
  $("flag").textContent = "AT DOCK";
  resetShip();
}
function ready() {
  $("score").textContent = "";
  $("result").innerHTML =
    '<h3>Ready for a test run</h3><p>Run your code with the passengers above. Then check whether it works for other groups.</p><button class="soft" id="look">See test cases</button>';
  $("look").onclick = () =>
    dialog(
      "Boarding list",
      "<p>These are the scheduled sailings. The final challenge includes extra groups that change each run.</p>" +
        card.cases.map((x) => row(x, expected(x), true)).join(""),
    );
}
function predict() {
  const picks = card.options(current());
  $("result").innerHTML =
    "<h3>" +
    esc(card.question) +
    '</h3><p>Make a prediction. A wrong guess costs nothing.</p><div class="buttons">' +
    picks.map((v, i) => '<button data-pick="' + i + '" class="soft">' + esc(v) + "</button>").join("") +
    "</div>";
  $("result")
    .querySelectorAll("button")
    .forEach(
      (b) =>
        (b.onclick = () => {
          firstGuess = true;
          $("result").innerHTML =
            "<h3>" +
            (+b.dataset.pick === card.answer ? "You got it." : "Let’s trace it.") +
            "</h3><p>" +
            esc(card.reason(current())) +
            '</p><p class="footnote">Now try the mission in the editor.</p>';
          ed.focus();
        }),
    );
}
function start(i) {
  stop();
  round = i;
  card = cards[i];
  hints = caseNo = 0;
  firstGuess = solved[i] || drafts[i] !== undefined;
  $("tip").hidden = true;
  $("hint").innerHTML = icon("lightbulb") + "Get a hint";
  $("world").style.setProperty(
    "--sky",
    ["transparent", "#ffc07322", "#ff59bd1a", "#4d33ad42", "#100c5880"][round],
  );
  $("world").style.backgroundPosition = "center " + (30 + round * 13) + "%";
  $("title").textContent = card.name;
  $("dock").textContent = card.dock;
  $("kicker").textContent = "Stop 0" + (round + 1) + " / 05   ·   " + card.type;
  $("explain").innerHTML = fmt(card.task);
  inputs();
  progress();
  save();
  ed?.destroy();
  const source = drafts[i] ?? card.start;
  ed = editor(
    "Python",
    source,
    (val) => {
      drafts[round] = val;
      save();
      firstGuess = true;
      stop();
      ready();
      inputs();
    },
    run,
  );
  const pos = card.focus && source === card.start ? source.indexOf(card.focus) : -1,
    anchor = pos < 0 ? source.length : pos;
  ed.dispatch({
    selection: { anchor, head: pos >= 0 && card.focus !== ")" ? pos + card.focus.length : anchor },
  });
  ready();
  if (!firstGuess) predict();
  if (innerWidth > 820 && window === window.top) ed.focus();
  window.scrollTo(0, 0);
}
function trace() {
  let n = 0;
  function show() {
    dialog(
      "Worked example  /  " + (n + 1) + " of 3",
      "<h2>" +
        ["Read the inputs", "Follow the operation", "Apply it here"][n] +
        "</h2><pre>" +
        esc(card.example) +
        "</pre><p>" +
        fmt(card.steps[n]) +
        '</p><div class="buttons"><button class="soft" id="prev" ' +
        (!n ? "disabled" : "") +
        '>Back</button><button class="cta" id="next">' +
        (n === 2 ? "Try it" : "Next step") +
        icon("arrow-right") +
        "</button></div>",
    );
    $("prev").onclick = () => {
      n--;
      show();
    };
    $("next").onclick = () => {
      if (n === 2) {
        $("modal").close();
        ed.focus();
      } else {
        n++;
        show();
      }
    };
  }
  show();
}
function hint() {
  if (hints >= 2) {
    dialog(
      "Reference solution",
      "<p>Compare this with your attempt. Close the answer and explain the line in your own words.</p><pre>" +
        esc(card.solution) +
        "</pre><p>" +
        esc(card.why) +
        "</p>",
    );
    return;
  }
  $("tip").hidden = false;
  $("tip").innerHTML = fmt(card.hint[hints++]);
  $("hint").innerHTML = icon("lightbulb") + (hints === 1 ? "Another hint" : "Show solution");
}

function expected(x) {
  let y = card.want(...x);
  return typeof y === "boolean" ? (y ? "True" : "False") : String(y);
}
function row(test, got, expectedOnly = false) {
  const [s, a, p] = test,
    want = expected(test),
    pass = want === got;
  const label =
    round === 0
      ? `${s} seats · ${a} aboard`
      : round === 1
        ? `${a} aboard · ${p} waiting`
        : `${a} + ${p} for ${s} seats`;
  return `<div class="check"><span class="${pass ? "ok" : "bad"}">${icon(expectedOnly ? "ticket" : pass ? "check" : "x")}</span>${label}<strong>${esc((got || "No output").slice(0, 40))}${pass ? "" : " → " + want}</strong></div>`;
}
function reason(x, result) {
  const [s, a, p] = x;
  if (round === 0)
    return result.got === String(s + a)
      ? "Adding counts seats and passengers together. Take away the " +
          a +
          " occupied seats from " +
          s +
          "."
      : "There are " +
          s +
          " seats. Cover the " +
          a +
          " occupied ones. Your display should show " +
          (s - a) +
          ". Use the variable names so this also works on the next sailing.";
  if (round === 1)
    return (
      "The boat has " + a + " people. Add the " + p + " on the pier. Print the sum, with no extra text."
    );
  if (result.got === "None")
    return (
      (result.log
        ? "The screen showed " + result.log + " but the gate received None. "
        : "The gate received no answer. ") +
      "Use return inside the function to give the decision to the gate."
    );
  if (!["True", "False"].includes(result.got))
    return "The gate needs a Boolean. Compare two numbers to get True or False.";
  if (round === 4 && p === 0)
    return "Nobody is waiting. Even with room on board, this booking should be rejected. Check the size of the group separately.";
  if (a + p === s)
    return (
      "Exactly " +
      s +
      " people fit into " +
      s +
      " seats. Your rule turned away the last passenger. Does your comparison include equality?"
    );
  return a + p > s
    ? "That group needs " + (a + p) + " seats, but the boat has only " + s + ". The gate must stay shut."
    : "This group fits with " + (s - a - p) + " seats left. The gate should open.";
}
function feedback(tests, reply) {
  stop();
  const { results, error } = reply;
  $("score").textContent = "";
  if (error) {
    const text = /NameError/.test(error)
      ? "Python could not find a name. Check the spelling of seats, aboard and party."
      : /Indent|expected an indented block/.test(error)
        ? "Put the body of the function on the next line, four spaces in."
        : /Time|timed/.test(error)
          ? "No loop is needed. Solve this with one expression."
          : "Check the punctuation and indentation. Open the worked example for a similar program.";
    $("result").innerHTML =
      '<h3 class="bad">Python stopped here</h3><pre>' + esc(error) + "</pre><p>" + text + "</p>";
    return;
  }
  const bad = results.findIndex(({ got }, i) => got !== expected(tests[i])),
    n = results.filter(({ got }, i) => got === expected(tests[i])).length;
  const ok = bad < 0;
  $("score").textContent = n + " / " + tests.length + " passed";
  let message = ok ? card.why : reason(tests[bad], results[bad]);
  const first = results[0].got;
  const open = round < 2 ? first === expected(current()) : first === "True";
  sail(ok, open, first);
  $("result").innerHTML =
    '<h3 class="' +
    (ok ? "ok" : "bad") +
    '">' +
    (ok ? "Departure cleared!" : "Check sailing " + (bad + 1)) +
    "</h3><p>" +
    esc(message) +
    "</p>" +
    tests.map((x, i) => row(x, results[i].got)).join("") +
    (ok
      ? '<button id="advance" class="cta">' +
        (round === 4 ? "Trip summary" : "Next stop") +
        icon("arrow-right") +
        "</button>"
      : '<div class="footnote">The arrow shows your result → expected result. Edit your code and try again.</div>');
  if (ok) {
    solved[round] = true;
    progress();
    save(round === cards.length - 1 ? ed.state.doc.toString() : undefined);
    chime();
    $("advance").onclick = () => (round < 4 ? start(round + 1) : finish());
  }
}
function run() {
  if (busy) return;
  stop();
  inputs();
  const code = ed.state.doc.toString();
  if (!code.trim() || code.length > 3000) {
    feedback([], { error: "Write between 1 and 3,000 characters." });
    return;
  }
  const tests = [current(), ...card.cases.filter((x) => x !== current())];
  if (round === 4) {
    const s = 4 + Math.floor(Math.random() * 5),
      a = 1 + Math.floor(Math.random() * (s - 1));
    tests.push([s, a, s - a], [s, a, s - a + 1], [s, a, 0]);
  }
  busy = true;
  $("run").disabled = true;
  $("result").innerHTML = "<p>Checking the passenger list…</p>";
  const token = runId;
  worker = new Worker(workerURL);
  const end = (r) => {
    if (token === runId) feedback(tests, r);
  };
  worker.onmessage = (e) => end(e.data);
  worker.onerror = (e) => end({ error: e.message || "Could not start Python." });
  clock = setTimeout(() => end({ error: "Execution timed out." }), 4000);
  worker.postMessage({ code, round, tests });
}
function finish() {
  const missing = cards.findIndex((_, i) => !solved[i]);
  dialog(
    "Voyage log",
    "<h2>" +
      (missing < 0 ? "All five stops cleared!" : "One last check") +
      "</h2><p>" +
      (missing < 0
        ? "You built a boarding rule from arithmetic, comparisons and a function. Try extending the rule to reserve one seat for the crew. Which line should change?"
        : "Visit each unfinished stop to complete the route.") +
      "</p>" +
      cards
        .map((it, i) => '<div class="check">' + icon(solved[i] ? "check" : "ticket") + it.name + "</div>")
        .join("") +
      '<div class="buttons"><button class="soft" id="review">' +
      (missing < 0 ? "Replay with fresh code" : "Go to next stop") +
      '</button><button id="download" class="soft">Save my code</button></div>',
  );
  $("review").onclick = () => {
    if (missing < 0) {
      drafts = {};
      solved = {};
    }
    $("modal").close();
    start(Math.max(missing, 0));
  };
  $("download").onclick = () => {
    const text = cards
      .map(
        (l, i) =>
          "# " +
          l.name +
          "\nseats, aboard, party = " +
          l.cases[0].join(", ") +
          "\n" +
          (drafts[i] ?? l.start) +
          (i >= 3 ? "\nprint(can_board(aboard, party, seats))" : ""),
      )
      .join("\n\n");
    if (embedded) {
      parent.postMessage({ ferryexport: text }, "*");
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text + "\n"], { type: "text/plain" }));
    a.download = "last_ferry.py";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  };
}
let audio;
function chime() {
  if (!audioOn || !window.AudioContext) return;
  audio ??= new AudioContext();
  for (const [i, hz] of [523, 659, 784, 1047].entries()) {
    const g = audio.createGain(),
      o = audio.createOscillator(),
      start = audio.currentTime + i * 0.09;
    o.frequency.value = hz;
    o.connect(g);
    g.connect(audio.destination);
    g.gain.setValueAtTime(0.05, start);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 0.38);
    o.start(start);
    o.stop(start + 0.4);
  }
}
function settings() {
  $("sound").title = audioOn ? "Mute sound" : "Enable sound";
  bind("sound", audioOn ? "volume-2" : "volume-x", "", () => {
    audioOn = !audioOn;
    chime();
    settings();
    save();
  });
  $("motion").title = quiet ? "Play animation" : "Pause animation";
  bind("motion", quiet ? "play" : "pause", "", () => {
    quiet = !quiet;
    settings();
    save();
    resetShip();
  });
}
$("marker").innerHTML = icon("ship");
$("filename").innerHTML = icon("code-2") + "boarding.py";
$("loglabel").innerHTML = icon("terminal") + "Ferry checks";
bind("reset", "rotate-ccw", "Reset", () => {
  const old = ed.state.doc.toString();
  ed.dispatch({ changes: { from: 0, to: old.length, insert: card.start } });
  ed.focus();
});
bind("switch", "shuffle", "Next group", () => {
  stop();
  caseNo = (caseNo + 1) % card.cases.length;
  inputs();
  ready();
  run();
});
bind("walk", "book-open", "Worked example", trace);
bind("hint", "lightbulb", "Get a hint", hint);
bind("run", "play", "Run code <kbd>" + (/Mac/.test(navigator.platform) ? "⌘" : "Ctrl") + " ↵</kbd>", run);
bind("close", "x", "", () => $("modal").close());
bind("help", "book-open-text", "", () =>
  dialog(
    "How to play",
    "<h2>Last Ferry</h2><p>Help Byte run five stops on the harbor route. Each mission teaches one Python idea. Try the prediction, edit the program and press Run code.</p><ul><li>The first three missions use names supplied by the ferry. The last two ask for a function the gate can call.</li><li>Each run checks several groups. Next group changes the first sailing and runs the same code again.</li><li>Choose Worked example for a three-step lesson. Two hints lead to a reference answer.</li><li>Use the numbers at the top to revisit any stop. " +
      (embedded
        ? "Your drafts save in your ByteQuest profile."
        : "Your drafts save in this browser when storage is available.") +
      "</li><li>Reset restores a starter. Undo brings back the previous code.</li></ul><p>Offline Python practice uses Skulpt.</p>",
  ),
);
$("credits").onclick = () => dialog("Software credits", "<pre>" + esc(PACK.credits) + "</pre>");
settings();

function boot() {
  start(round);
  animate();
}
document.fonts.load("500 18px Mono").then(boot, boot);
