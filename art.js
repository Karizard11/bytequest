import {sprites,ink as D} from './sprites'
const $ = (s) => document.getElementById(s),
  ctx = (id) => $(id).getContext("2d");
let gear=0, invalidate;
export function setGear(value){
  if (gear!==value){gear=value;invalidate?.()}
}
export function animating(){return fx.length>0 || position?.walking}
let c = ctx("stage"),
  Y = 158,
  t = 0,
  seed = 1;
function rnd() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const int = (n) => Math.floor(rnd() * n),
  pick = (a) => a[int(a.length)];
const {r,box,glow,sprite,spark,gem,head,bot}=sprites(()=>c)
function platform(x, w, night, city) {
  c.save();
  c.beginPath();
  c.rect(x, 0, w, 205);
  c.clip();
  const grass = night
    ? ["#14425c", "#166979", "#199f94", "#26daa2", "#96fdbc"]
    : ["#16384a", "#16604a", "#318638", "#74bd39", "#bce947"];
  r(x, Y, w, 48, "#13172f");
  for (let j = 0; j < 5; j++) {
    let b = x - int(15);
    while (b < x + w) {
      let len = 9 + int(18),
        h = 8 + int(6),
        y = Y + 7 + j * 10 - int(2);
      let color = pick([
        "#292344",
        "#252340",
        "#353057",
        "#393052",
        "#202039",
        "#493353",
        "#272746",
      ]);
      r(b + 1, y, len - 2, h - 1, color);
      r(b + 3, y - 1, len - 6, h + 1, color);
      r(b + 2, y, len - 5, 2, "#594065");
      r(b + 2, y, 3, h - 3, "#49355b");
      r(b + len - 5, y + 3, 4, h - 4, "#201c37");
      if (rnd() < 0.65) r(b + int(len - 5), y + int(h), 4, 2, "#181629");
      b += len;
    }
  }
  let shade = c.createLinearGradient(0, Y + 9, 0, 203);
  shade.addColorStop(0, "#140f2955");
  shade.addColorStop(1, "#0b0c22ee");
  r(x, Y + 9, w, 38, shade);
  if (city) {
    r(x, Y, w, 9, "#392958");
    r(x, Y, w, 3, "#db97ff");
    r(x, Y + 4, w, 1, "#5bf6f2");
    for (let i = x; i < x + w; i += 20) {
      r(i, Y + 7, 19, 7, "#665089");
      r(i + 2, Y + 8, 16, 4, "#171c3d");
      r(i + 6, Y + 8, 8, 2, "#27b7cc");
    }
  } else {
    for (let i = 0; i < w; i += 2) {
      let h = 7 + int(5) + Math.sin(i / 7) * 2;
      for (let j = 0; j < 5; j++)
        r(x + i, Y, 2, Math.max(1, h * (1 - j * 0.21) - int(3)), grass[j]);
      if (rnd() < 0.3) r(x + i, Y + int(5), 2, 2, grass[4]);
      if (rnd() < 0.38) {
        r(x + i, Y - 2, 1, 3, grass[3]);
        r(x + i + 1, Y - 3, 1, 1, grass[4]);
      }
    }
    for (let i = x + 2; i < x + w; i += 5 + int(28)) {
      let len = 6 + int(23);
      r(i, Y + 6, 1, len, grass[0]);
      for (let j = 6; j < len + 6; j += 3) {
        let dx = j % 2 ? 0 : -3;
        r(i + dx, Y + j, 4, 3, grass[0]);
        r(i + dx + 1, Y + j, 2, 2, grass[j < 14 ? 2 : 1]);
      }
    }
    for (let i = 0; i < w / 16; i++) {
      let b = x + int(w),
        h = 3 + int(5);
      r(b, Y - h, 1, h, grass[2]);
      r(b - 2, Y - h + 3, 2, 1, grass[3]);
      if (rnd() < 0.6) {
        let col = pick(["#ffe661", "#fff1a8", "#ef92ff", "#ff8984"]);
        spark(b, Y - h, 1, col);
        r(b, Y - h, 1, 1, "#ffb331");
      }
    }
    for (let side of [0, 1]) {
      let b = side ? x + w - 3 : x;
      r(b, Y + 9, 3, 40, "#0d1124a0");
      r(b, Y, 3, 12, grass[2]);
      r(b + 1, Y, 1, 16, grass[1]);
    }
  }
  c.restore();
}
function portal(x, y) {
  c.save();
  c.translate(Math.round(x), y);
  glow(0, -23, 48, "#9e63ffe8");
  for (let i = -22; i <= 22; i++) {
    let h = Math.round(Math.sqrt(1 - (i * i) / 484) * 23);
    r(-h, i - 24, h * 2, 1, "#191636");
  }
  for (let s of [-1, 1]) {
    c.save();
    c.scale(s, 1);
    for (let j = 0; j < 6; j++) {
      let b = [13, 14, 14, 12, 8, 1][j],
        y = -9 - j * 8;
      r(b - 1, y - 1, 11, 11, D);
      r(b, y, 9, 8, "#493d75");
      r(b, y, 5, 8, "#7364a0");
      r(b, y, 9, 2, "#9c8fc3");
      r(b, y, 2, 7, "#bc92f4");
      r(b + 6, y + 4, 2, 3, "#352954");
      if (j % 2) {
        r(b + 3, y + 2, 3, 4, "#2d225b");
        r(b + 4, y + 3, 1, 2, "#eb9eff");
      }
    }
    r(12, -6, 15, 6, D);
    r(13, -5, 13, 4, "#605186");
    r(13, -5, 12, 1, "#ada4db");
    c.restore();
  }
  for (let i = -22; i <= 21; i++) {
    let w = Math.round(Math.sqrt(1 - (i * i) / 484) * 16);
    r(-w, i - 22, w * 2, 1, "#edbbff");
    r(-w + 1, i - 22, Math.max(0, w * 2 - 2), 1, "#b458fd");
    r(-w + 3, i - 22, Math.max(0, w * 2 - 6), 1, "#7134df");
  }
  glow(0, -19, 18, "#351791");
  for (let j = 0; j < 3; j++)
    for (let i = 2; i <= 16; i += 0.15) {
      let a = t * 1.5 + i * 0.21 + j * 2.094;
      r(
        Math.cos(a) * i,
        -22 + Math.sin(a) * i * 1.3,
        1 + (i > 11),
        2,
        i > 11 ? "#d477ff" : "#995cff",
      );
    }
  for (let j = 0; j < 15; j++) {
    let a = t * 0.7 + j * 10;
    r(Math.cos(a) * 11, -22 + Math.sin(a) * ((j % 7) + 10), 1, 1, "#fffaff");
  }
  box(-6, -55, 12, 11, "#7663a6");
  for (let i = -4; i <= 4; i++) {
    let w = 4 - Math.abs(i);
    r(-w, i - 50, 2 * w + 1, 1, i < 0 ? "#ffadff" : "#d762ff");
  }
  spark(0, -51, 1);
  glow(0, -49, 13, "#fa7aff99");
  for (let i = 0; i < 12; i++) {
    let a = (t * 14 + i * 13) % 49;
    r(-22 + ((i * 23) % 45), -a, 1, 2, "#f5caff");
  }
  r(-19, -3, 38, 3, "#171433");
  r(-17, -3, 34, 1, "#baa1ee");
  r(-12, -2, 24, 2, "#d885ff");
  c.restore();
}
function sign() {
  r(19, Y - 17, 4, 17, D);
  r(20, Y - 17, 2, 16, "#ab6643");
  for (let i = -5; i <= 5; i++) {
    r(11, Y - 16 + i, 20 - Math.abs(i), 1, D);
    if (Math.abs(i) < 5)
      r(
        12,
        Y - 16 + i,
        17 - Math.abs(i),
        1,
        i === -4 ? "#ffc579" : i < 2 ? "#bd7044" : "#87442f",
      );
    if (Math.abs(i) < 4) r(20 - Math.abs(i), Y - 16 + i, 3, 1, "#ffec9c");
  }
  r(15, Y - 16, 7, 1, "#ffec9c");
}
let land = document.createElement("canvas");
land.width = 400;
land.height = 204;
let scene,
  position,
  fx = [],
  still = false;
export function initArt(wake) {
  invalidate=wake;
  c = ctx("logo");
  head(0, 0);
  c = ctx("gem");
  gem(8, 10);
  c = ctx("star");
  sprite(
    0,
    0,
    [
      ".......dd........",
      "......dwwd.......",
      "......dwyd.......",
      ".....dwyyyd......",
      "dddddwwyyyddddd..",
      "dwwwwyyyyyyyyyd..",
      ".dyyyyyyyyyyod...",
      "..dyyyyyyyyod....",
      "...dyyyyyyod.....",
      "...dyyyyyyod.....",
      "..dyyyyyyyood....",
      "..dyyyyoyyyod....",
      ".dyyyoddoyyood...",
      ".dyood..dooood...",
      ".dodd....dddod...",
      "..d.........d....",
    ],
    { d: "#9c5529", w: "#fffaae", y: "#ffde47", o: "#ff9624" },
  );
  c = ctx("stage");
}
export function setScene(level, index, reduce) {
  still = reduce;
  let dx = 300 / level.n,
    at = (i) => Math.round(50 + i * dx);
  scene = { ...level, at, got: [] };
  position = { x: 50, y: Y };
  fx = [];
  const bg=$("bg"),asset=String(index<4?0:index<8?1:2);
  if(bg.dataset.asset!==asset){
    bg.dataset.asset=asset;
    bg.style.backgroundImage="url("+PACK.assets[asset]+")";
  }
  $("stage").setAttribute(
    "aria-label",
    "Byte starts at tile 0. Portal at " +
      level.n +
      ". Crystals at " +
      level.gems.join(", ") +
      ". Gaps at " +
      (level.gaps.join(", ") || "none") +
      ".",
  );
  c = land.getContext("2d");
  c.clearRect(0, 0, 400, 204);
  seed = index + 41;
  let start = 0;
  for (let i of level.gaps) {
    let b = at(i),
      g = Math.round(dx * 0.4);
    platform(start, b - g - start, index >= 4, index >= 8);
    start = b + g;
  }
  platform(start, 400 - start, index >= 4, index >= 8);
  if (index < 8) sign();
  c = ctx("stage");
  count();
  frame(performance.now());
}
function count() {
  $("count").textContent = scene.got.length + " / " + scene.gems.length;
}
export function move(pos, h, walking) {
  invalidate?.();
  position = { x: scene.at(pos), y: Y - h, walking, jump: h > 1 };
}
export function collect(pos) {
  if (!scene.gems.includes(pos) || scene.got.includes(pos)) return false;
  scene.got.push(pos);
  count();
  burst(scene.at(pos), Y - 20);
  return true;
}
export function burst(x = 350, y = Y - 26) {
  if (still) return;
  invalidate?.();
  const start = performance.now() / 1000;
  for (let i = 0; i < 23; i++)
      fx.push({
        x,
        y,
        vx: (rnd() - 0.5) * 60,
        vy: -rnd() * 65,
        start,
        col: pick(["#61fff2", "#fff", "#ffc654", "#8fbbff"]),
      });
}
export function frame(time) {
  t = still ? 1 : time / 1000;
  if (!scene) return;
  c.clearRect(0, 0, 400, 204);
  for (let i = 0; i < 42; i++) {
    let u = (t * 6 + 47 * i) % 126,
      x = ((i * 79) % 400) + Math.sin(t + i) * 5;
    c.globalAlpha = 0.5 + 0.5 * Math.cos(i + t * 3);
    r(x, 157 - u, 1, 1, "#fffbd6");
  }
  c.globalAlpha = 1;
  c.drawImage(land, 0, 0);
  portal(350, Y);
  for (let i of scene.gems) {
    if (scene.got.includes(i)) continue;
    let x = scene.at(i),
      y = Y - 23 + Math.sin(t * 2.8 + i * 1.6) * 2;
    r(x - 6, Y - 1, 12, 2, "#175a6280");
    glow(x, y, 21, "#00faffb8");
    gem(x, y);
    spark(x + 9, y - 6, Math.round(1 + Math.sin(t * 4 + i)), "#ffffd9");
    r(x - 9, y + 6, 1, 1, "white");
  }
  let { x, y, walking, jump } = position;
  if (y <= Y) {
    r(x - 13, Y - 2, 26, 3, "#14273380");
    r(x - 9, Y - 2, 18, 2, "#14263390");
  }
  bot(x, y, walking, jump, t, gear);
  fx = fx.filter((p) => t - p.start < 0.7);
  for (let p of fx) {
    let a = t - p.start;
    r(p.x + p.vx * a, p.y + p.vy * a + 74 * a * a, 2 - a * 2, 2, p.col);
  }
}
