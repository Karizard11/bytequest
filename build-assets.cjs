const fs = require("fs");
const read = (p) => fs.readFileSync(p, "utf8").replace(/^\uFEFF/, "");
const data = (p) => fs.readFileSync(p).toString("base64");
const font = (family, src, weight = "100 900") =>
  "@font-face{font-family:" +
  family +
  ";src:url(data:font/woff2;base64," +
  data("node_modules/@fontsource" + src + "-normal.woff2") +
  ') format("woff2");font-weight:' +
  weight +
  "}";
const fonts =
  font("Space", "-variable/space-grotesk/files/space-grotesk-latin-wght") +
  font("Body", "-variable/dm-sans/files/dm-sans-latin-wght") +
  font("Mono", "/jetbrains-mono/files/jetbrains-mono-latin-500", "500") +
  font("Pixel", "/jersey-10/files/jersey-10-latin-400", "400");
const sk =
  read("node_modules/skulpt/dist/skulpt.min.js") +
  "\n" +
  read("node_modules/skulpt/dist/skulpt-stdlib.js") +
  "\n";

module.exports = { read, data, fonts, sk };
