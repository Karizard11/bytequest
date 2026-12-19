import { sprites, ink as D } from "./sprites";

export function createPort({ current, getRound, isQuiet, ready }) {
  const $ = (id) => document.getElementById(id);
  const c = $("stage").getContext("2d");
  const { r, box, glow, spark, bot } = sprites(() => c);
  sprites(() => $("face").getContext("2d")).head(0, 0);
  let begun = 0,
    leaving = false,
    gate = false,
    readout = "",
    last = 0,
    t = 0;
  const teal = "#4dfbd7",
    ice = "#d4e7ff",
    navy = "#222248",
    orange = "#ffae58",
    pink = "#ed536c",
    blue = "#5080bd";
  function resetShip() {
    leaving = gate = false;
    readout = "";
    begun = 0;
    draw();
  }
  function sail(ok, answer, out) {
    begun = performance.now();
    leaving = ok;
    gate = answer;
    readout = out.slice(0, 6);
    const round = getRound();
    $("flag").textContent = ok
      ? round < 2
        ? "CLEARED"
        : gate
          ? "BOARD"
          : "HOLD GROUP"
      : round < 2
        ? "CHECK COUNT"
        : gate
          ? "OPEN"
          : "CLOSED";
    draw();
  }
  function passenger(x, y, n) {
    const color = [orange, "#89b0ff", "#d68aff", teal][n % 4];
    r(x - 4, y - 8, 9, 8, D);
    r(x - 3, y - 6, 7, 3, color);
    r(x, y - 3, 1, 3, ice);
    box(x - 6, y - 16, 13, 11, color);
    r(x - 4, y - 13, 9, 5, D);
    r(x - 2, y - 12, 2, 2, "#fff");
    r(x + 2, y - 12, 2, 2, "#fff");
  }
  function vessel(x, y, loaded) {
    c.save();
    c.translate(Math.round(x), Math.round(y));
    for (let j = 0; j < 5; j++) {
      r(-8 - j * 3, 26 + j * 3, 143 + j * 2, 1, j % 2 ? "#8dd8f6" : "#6578d4");
      r(20 + Math.sin(t * 2 + j) * 8, 27 + j * 3, 41, 1, teal);
    }
    r(32, -39, 4, 22, D);
    r(33, -39, 1, 20, ice);
    r(36, -38, 18, 8, D);
    r(36, -37, 16, 5, pink);
    r(36, -37, 10, 1, "#ffd0aa");
    r(103, -39, 16, 20, D);
    r(105, -37, 12, 16, orange);
    r(105, -31, 12, 4, navy);
    r(101, -40, 20, 4, D);
    box(9, -27, 119, 39, ice);
    r(11, -25, 115, 4, "#fff9db");
    box(4, -30, 128, 6, teal);
    box(16, -23, 104, 19, navy);
    const [s] = current();
    for (let i = 0; i < s; i++) {
      const wx = 19 + i * 12;
      const lit = i < loaded;
      r(wx, -20, 10, 13, lit ? orange : "#101a40");
      r(wx, -19, 10, 6, lit ? "#ffe9a5" : "#314473");
      r(wx + 1, -19, 1, 6, lit ? "#ffffdb" : blue);
      if (lit) {
        r(wx + 3, -15, 4, 4, navy);
        r(wx + 2, -11, 6, 4, navy);
      } else r(wx + 3, -10, 4, 1, "#748ecb");
    }
    r(14, -3, 108, 4, blue);
    box(-2, 0, 142, 7, D);
    for (let j = 0; j < 10; j++) {
      r(j * 2, 6 + 2 * j, 138 - 3 * j, 2, D);
      r(j * 2 + 3, 6 + 2 * j, 132 - 3 * j, 2, j < 2 ? teal : j < 7 ? "#334877" : pink);
    }
    r(20, 25, 106, 2, D);
    for (let i = 0; i < 5; i++) {
      box(26 + i * 13, 11, 7, 7, ice);
    }
    r(86, 13, 29, 2, ice);
    r(91, 16, 24, 1, ice);
    box(129, -9, 7, 11, gate ? teal : orange);
    if (gate) glow(132, -6, 14, teal);
    if (readout) {
      const width = readout.length * 6 + 12;
      box(66 - width / 2, -51, width, 18, D);
      c.fillStyle = gate ? teal : orange;
      c.font = "bold 10px monospace";
      c.textAlign = "center";
      c.fillText(readout, 66, -39);
    }
    c.restore();
  }
  function draw() {
    if (!ready()) return;
    const round = getRound(),
      quiet = isQuiet();
    const [s, a, p] = current(),
      age = begun ? (quiet ? 4 : (performance.now() - begun) / 1000) : 0;
    const u = leaving && !quiet ? Math.min(1, Math.max(0, (age - 1.15) / 1.65)) : 0;
    const offset = u < 0.55 ? -234 * Math.pow(u / 0.55, 2) : 280 * Math.pow((1 - u) / 0.45, 2);
    const moving = leaving && gate && round > 0;
    const loaded = moving ? Math.min(p, Math.floor(age * 4)) : 0;
    const bob = Math.round(Math.sin(t * 2.4));
    c.clearRect(0, 0, 400, 174);
    for (let j = 0; j < 32; j++) {
      c.globalAlpha = 0.25 + 0.12 * Math.sin(j + t * 3);
      r(
        ((j * 79 + t * 4) % 405) - 5,
        104 + ((j * 73) % 69),
        3 + (j % 12),
        1,
        j % 3 ? "#79f7ff" : "#fff5ad",
      );
    }
    c.globalAlpha = 1;
    for (let i = 0; i < 7; i++)
      if (Math.sin(t * 1.4 + i * 4) > 0.35) spark(24 + i * 53, 29 + ((i * 21) % 64), 1, "#ffe8bc");
    vessel(80 + offset, 124 + bob, Math.min(s, a + loaded));
    for (let i = 0; i < 4; i++) {
      let x = 242 + i * 46;
      r(x, 141, 15, 35, D);
      r(x + 2, 147, 8, 27, "#45375c");
      r(x + 2, 150, 2, 24, "#97677d");
      r(x - 2, 155, 19, 4, D);
      r(x, 156, 13, 1, blue);
    }
    r(227, 138, 173, 13, D);
    r(229, 140, 171, 4, "#8e6683");
    r(229, 139, 171, 2, "#ffc796");
    for (let j = 0; j < 10; j++) r(233 + 18 * j, 144, 14, 3, "#533752");
    r(235, 102, 4, 36, D);
    box(230, 97, 14, 17, D);
    const glowColor = gate ? teal : begun && round >= 2 ? pink : orange;
    r(234, 101, 6, 8, glowColor);
    glow(237, 105, 13, glowColor);
    if (!u) r(207, 135, 23, 4, navy);
    const gap = gate ? 5 : 23;
    r(239, 119, gap, 4, D);
    r(239, 120, gap, 2, gate ? teal : pink);
    for (let j = 0; j < p; j++) {
      const v = moving ? Math.max(0, Math.min(1, age * 4 - j)) : 0;
      if (v < 1)
        passenger(
          Math.round((261 + j * 17) * (1 - v) + 201 * v),
          137 - Math.round(Math.sin(v * Math.PI) * 6),
          j,
        );
    }
    bot(365, 138, false, leaving && age < 0.7, t);
    if (leaving && age < 2 && !quiet)
      for (let j = 0; j < 35; j++) {
        const angle = j * 5.35;
        const x = 316 + Math.cos(angle) * 65 * age,
          y = 115 - 88 * age + 42 * age * age + Math.sin(angle) * age * 44;
        r(x, y, 2, 3, [teal, orange, pink, ice][j % 4]);
      }
  }
  function tick(ms) {
    if (!isQuiet() && ms - last >= 40 && !document.hidden) {
      last = ms;
      t = ms / 1000;
      draw();
    }
    requestAnimationFrame(tick);
  }

  return { sail, resetShip, animate: () => requestAnimationFrame(tick) };
}
