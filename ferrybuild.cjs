const fs = require("fs"),
  esbuild = require("esbuild");
const { read: load, data, fonts, sk } = require("./build-assets.cjs");

function buildFerry(embedded = false) {
  const harbor = embedded ? "__HARBOR8__" : "data:image/webp;base64," + data("harbor.webp");
  const icons = {};
  for (let i of "ship play arrow-right x check rotate-ccw book-open map shuffle book-open-text chevron-right lightbulb waves lock-keyhole code-2 terminal pause settings badge-check ticket trophy zap volume-x volume-2".split(
    " ",
  ))
    icons[i] = load("node_modules/lucide-static/icons/" + i + ".svg").replace(/<\?xml.*?\?>/g, "");
  const assets8 = {
    icons,
    worker: (embedded ? "__SKULPT8__" : sk) + "\n" + load("ferryworker.js"),
    credits: "" + "\n",
  };
  const bundle = esbuild.buildSync({
    entryPoints: ["ferry.js"],
    bundle: true,
    write: false,
    metafile: true,
    minify: true,
    target: "es2021",
    format: "iife",
  });
  const dirs = new Set([
    ...Object.keys(bundle.metafile.inputs)
      .filter((i) => i.startsWith("node_modules/"))
      .map((k) =>
        k
          .split("/")
          .slice(0, k.split("/")[1].startsWith("@") ? 3 : 2)
          .join("/"),
      ),
    "node_modules/skulpt",
    "node_modules/lucide-static",
    "node_modules/@fontsource/jersey-10",
    "node_modules/@fontsource/jetbrains-mono",
    "node_modules/@fontsource-variable/dm-sans",
    "node_modules/@fontsource-variable/space-grotesk",
  ]);
  assets8.credits = "ByteQuest • Last Ferry\n\n";
  for (const d of dirs) {
    const l = fs.readdirSync(d).find((p) => /^licen[cs]e(\.md|\.txt)?$/i.test(p));
    if (l) assets8.credits += d.slice(13) + "\n" + load(d + "/" + l) + "\n\n";
  }
  const src = ("const PACK=" + JSON.stringify(assets8) + ";\n" + bundle.outputFiles[0].text).replace(
    /<\/script/gi,
    "<\\/script",
  );
  const style =
    fonts + load("ferry.css").replace("HARBOR", harbor) + (embedded ? load("ferry-embed.css") : "");
  const init = embedded ? "window.resumeTrip=__FERRY8__;" : "";
  return load("ferry.html")
    .replace("/*CSS*/", () => style)
    .replace("/*JS*/", () => init + src);
}

module.exports = { buildFerry };
if (require.main === module) {
  fs.mkdirSync("../outputs", { recursive: true });
  fs.writeFileSync("../outputs/ByteQuest-Last-Ferry.html", buildFerry());
}
