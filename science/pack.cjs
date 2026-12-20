const fs = require("node:fs");
const { createHash } = require("node:crypto");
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
  const packs = { core: {}, science: {}, solar: {}, ml: {}, studio: {} };
  for (const name of ["pyodide-lock.json", "pyodide.asm.wasm", "python_stdlib.zip"]) {
    const bytes = fs.readFileSync(dir + name);
    packs.core[name] = (name.endsWith(".wasm") ? gzipSync(bytes, { level: 9 }) : bytes).toString("base64");
  }
  const ml = ["scikit-learn", "joblib", "threadpoolctl"];
  const shared = ["numpy", "pandas", "scipy", "python-dateutil", "six", "pytz", "libopenblas", "tzdata", "idna"];
  const solar = ["pvlib","pkgconfig","libhdf5","h5py","requests","charset-normalizer","urllib3","certifi"];
  for (const [id, [url, expectedHash]] of Object.entries(require("./manifest.json"))) {
    const name = url.split("/").pop();
    const group = ml.includes(id) ? "ml" : shared.includes(id) ? "science" : solar.includes(id) ? "solar" : "studio";
    const bytes = fs.readFileSync("science/" + name);
    if (createHash("sha256").update(bytes).digest("hex") !== expectedHash) {
      throw Error("Unexpected contents in science/" + name + ". Restore it with science/download.py.");
    }
    packs[group][name] = bytes.toString("base64");
  }
  return { src, packs };
};
