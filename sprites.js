export const ink = "#10152f";
export function sprites(context) {
  const D = ink;
  function r(x, y, w, h, color) {
    const c = context();
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function box(x, y, w, h, col, b = D) {
    r(x + 2, y, w - 4, h, b);
    r(x, y + 2, w, h - 4, b);
    r(x + 1, y + 1, w - 2, h - 2, b);
    r(x + 2, y + 2, w - 4, h - 4, col);
  }
  function glow(x, y, radius, col) {
    let g = context().createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, col);
    g.addColorStop(1, col.slice(0, 7) + "00");
    r(x - radius, y - radius, 2 * radius, 2 * radius, g);
  }
  function sprite(x, y, lines, key) {
    lines.forEach((row, j) =>
      [...row].forEach((k, i) => {
        if (key[k]) r(x + i, y + j, 1, 1, key[k]);
      }),
    );
  }
  function spark(x, y, l, col = "#fff") {
    r(x - l, y, l * 2 + 1, 1, col);
    r(x, y - l, 1, l * 2 + 1, col);
  }
  function gem(x, y) {
    sprite(
      x - 8,
      y - 9,
      [
        ".......dd.......",
        "......dwwd......",
        ".....dwwaad.....",
        "....dwwaabc d....".replace(" ", ""),
        "...dwwaaabbcd...",
        "..dwwaaaabbbcd..",
        ".dwwaaawabbbeed.",
        "dwaaaawwabbbceed",
        "dwaawwwwweeeeeed",
        ".daaaaeebcccffd.",
        "..dbaaeebcccfd..",
        "..dcbaeeccfffd..",
        "...dcbaecfffd...",
        "....dcbeeffd....",
        ".....dbcefd.....",
        "......dcfd......",
        ".......dd.......",
      ],
      {
        d: "#102754",
        w: "#f1ffff",
        a: "#72ffff",
        b: "#18efff",
        c: "#0eacfa",
        e: "#2987f5",
        f: "#3255ce",
      },
    );
  }
  function head(x, y, gear=0) {
    sprite(
      x,
      y,
      [
        "...........dddd...........",
        "..........dgaagd..........",
        "..........dwaagd..........",
        "...........dddd...........",
        "............dd............",
        ".....dddddddddddddddd.....",
        "...ddwwwwwwwwwwwwwwwwdd...",
        "..dwwwwwwwwwwwwwwwwwwwbd..",
        "..dwwwwwwwwwwwwwwwwwwwbd..",
        "..dwwwwddddddddddddddwbd..",
        ".ddwwwdnnnnnnnnnnnnnndbdd.",
        "dgbbwdnnnnnnnnnnnnnnnndbgd",
        "dabbwdnnnnaan nnnnaannnndbad".replace(" ", ""),
        "dabbwdnnnnwwnnnnwwnnnndbad",
        "dgbbwdnnnnaannnnaannnndbgd",
        ".ddwwdnnnnaannnnaannnnddd.",
        "..dbbwdnnnnnnnnnnnnnndbd..",
        "..dbbbwddddddddddddddbbd..",
        "...dbbbbbbbbbbbbbbbbbbd...",
        "....ddccccccccccccccdd....",
        "......dddddddddddddd......",
      ],
      {
        w: gear===1?"#ffdf79":gear===2?"#dfbaff":"#fffef4",
        b: gear===1?"#f09e46":gear===2?"#a786ee":"#c6d4f7",
        c: "#7e88b5",
        d: D,
        n: "#182442",
        g: "#17b8bb",
        a: "#55ffdc",
      },
    );
  }
  function bot(x, y, walking, jump, t, gear=0) {
    const c = context();
    const step = walking ? Math.round(Math.sin(t * 20) * 3) : jump ? 3 : 0;
    const dy = walking ? Math.round(-Math.abs(step) / 2) : jump ? 0 : Math.round(Math.sin(t * 3) * 0.65);
    c.save();
    c.translate(Math.round(x) - 13, Math.round(y));
    box(5 - step, -7, 8, 7, "#b8ceee");
    box(14 + step, -7 - (jump ? 2 : 0), 8, 7, "#eff4ff");
    r(6 - step, -2, 7, 2, D);
    r(15 + step, -2 - (jump ? 2 : 0), 7, 2, D);
    c.translate(0, dy);
    box(3, -16, 8, 11, "#91a0d0");
    box(6, -16, 15, 13, "#f8faff");
    r(8, -7, 11, 2, "#a5bade");
    r(14, -10, 4, 3, D);
    r(15, -10, 2, 2, "#33fdda");
    box(18, -14 - step, 7, 9, "#c7d6ee");
    box(3, -14 + step, 8, 10, "white");
    r(5, -8 + step, 4, 2, "#92a8d2");
    r(6, -15, 15, 4, D);
    r(8, -14, 11, 2, "#26daba");
    r(1, -14, 6, 3, D);
    r(-2, -13 + dy, 6, 3, D);
    r(0, -13 + dy, 4, 2, "#22d3b7");
    r(3, -13, 4, 2, "#41ffce");
    head(0, -34, gear);
    if(gear===3){
      const h=-32+Math.round(Math.sin(t*4)*2);
      box(-11,h,10,8,"#ff7766");
      r(-8,h+2,4,3,"#92fff6");
      r(-13,h-2,14,2,"#e9f2ff");
    }
    if (!walking && t % 4.6 < 0.13) {
      r(9, -22, 10, 4, "#182442");
      r(10, -20, 2, 1, "#55ffdc");
      r(16, -20, 2, 1, "#55ffdc");
    }
    c.restore();
  }
  return { r, box, glow, sprite, spark, gem, head, bot };
}
