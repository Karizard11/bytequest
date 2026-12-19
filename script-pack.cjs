const fs = require("fs"),
  es = require("esbuild"),
  zlib = require("zlib");
module.exports = () => {
  const items = {
    PHP: "@php-wasm/web-8-3/asyncify/8_3_37/php_8_3.wasm",
    Ruby: "@ruby/3.3-wasm-wasi/dist/ruby.wasm",
  };
  const src = es.buildSync({
    entryPoints: ["script-vm.js"],
    external: ["events"],
    define: { "import.meta.url": '"file:///vm/"' },
    write: false,
    bundle: true,
    target: "es2021",
    minify: true,
  }).outputFiles[0].text;
  const packs = {};
  for (const [name, path] of Object.entries(items)) {
    packs[name] = {
      wasm: zlib.gzipSync(fs.readFileSync("node_modules/" + path), { level: 9 }).toString("base64"),
    };
  }
  return { src, packs };
};
