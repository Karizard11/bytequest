const fs = require("node:fs");
const { gzipSync } = require("node:zlib");
const esbuild = require("esbuild");
const dir = "node_modules/pyodide/";

module.exports = function pythonPack() {
  const src =
    ["pyodide.js", "pyodide.asm.js"].map((f) => fs.readFileSync(dir + f, "utf8")).join("\n;\n") +
    "\n;\n" +
    esbuild.buildSync({
      entryPoints: ["science/runtime.js"],
      bundle: true,
      minify: true,
      write: false,
      target: "es2021",
    }).outputFiles[0].text;
  const packs = { core: {}, science: {}, solar: {}, ml: {} };
  for (const name of ["pyodide-lock.json", "pyodide.asm.wasm", "python_stdlib.zip"]) {
    const bytes = fs.readFileSync(dir + name);
    packs.core[name] = (name.endsWith(".wasm") ? gzipSync(bytes, { level: 9 }) : bytes).toString("base64");
  }
  const ml = ["scikit-learn", "joblib", "threadpoolctl"];
  const shared = ["numpy", "pandas", "scipy", "python-dateutil", "six", "pytz", "libopenblas", "tzdata"];
  for (const [id, [url]] of Object.entries(require("./manifest.json"))) {
    const name = url.split("/").pop();
    const group = ml.includes(id) ? "ml" : shared.includes(id) ? "science" : "solar";
    packs[group][name] = fs.readFileSync("science/" + name).toString("base64");
  }
  return { src, packs };
};
