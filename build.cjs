const fs = require("fs"),
  esbuild = require("esbuild");
const { read, data, fonts, sk } = require("./build-assets.cjs");
const { buildFerry } = require("./ferrybuild.cjs");
const bundle = (p, defines = {}) =>
  esbuild.buildSync({
    entryPoints: [p],
    bundle: true,
    minify: true,
    write: false,
    format: "iife",
    define: {
      "process.env.NODE_ENV": '"production"',
      "process.env.NODE_DEBUG": "false",
      ...defines,
    },
    target: "es2021",
  }).outputFiles[0].text;
const ico = {};
for (const name of new Set(
  "ship store hammer play-circle wrench arrow-left sunset refresh-cw folder-down backpack download badge-check map-pin leaf gauge anchor circle-dot star sparkles moon circle-check clipboard-list git-branch book-open-text circle-play box step-forward shuffle map volume-2 volume-x settings maximize minimize terminal trash-2 rotate-ccw play square chevron-down chevron-right chevron-left lightbulb book-open check x arrow-right trophy code-2 flag circle-help zap fast-forward mountain star keyboard copy circle-check lock-keyhole braces route panel-top database graduation-cap gamepad-2 list ordered-list list-ordered layers sparkles book-marked eye lightbulb codesandbox rocket compass medal table-2 database-zap workflow flask-conical network git-branch table-properties coffee boxes list-tree puzzle brain-circuit binary waypoints scan-search search book-open-check server orbit sun box code-xml cylinder cloud monitor cog circuit-board".split(
    " ",
  ),
)) {
  const path = "node_modules/lucide-static/icons/" + name + ".svg";
  if (fs.existsSync(path))
    ico[name] = read(path)
      .split("<svg")[1]
      .replace(/width="24"\s+height="24"/, "");
}
for (let name of "python javascript html5 css react nodedotjs cplusplus typescript rust go lua ruby php".split(
  " ",
)) {
  const path = "node_modules/simple-icons/icons/" + name + ".svg";
  if (fs.existsSync(path))
    ico[name] = read(path)
      .replace(/<title>.*?<\/title>/, "")
      .split("<svg")[1]
      .replace('role="img"', 'fill="currentColor"');
}
const assets = ["valley", "forest", "harbor"].map((p) => "data:image/webp;base64," + data(p + ".webp"));
const science = require("./science/pack.cjs")();
const scripts = require("./script-pack.cjs")();
const files = {
  scripts: scripts.src,
  ferry: buildFerry(true),
  pyRuntime: science.src,
  blender: read("science/bpy_lab.py"),
  three: bundle("threeworker.js"),
  ico,
  assets,
  sk,
  ts:
    esbuild.transformSync(read("node_modules/typescript/lib/typescript.js"), {
      minify: true,
      target: "es2021",
    }).code +
    "\n;self.baseLibrary=" +
    JSON.stringify(
      ["es5", "es2015.symbol", "es2015.iterable", "es2015.core", "es2015.collection"]
        .map((p) => read("node_modules/typescript/lib/lib." + p + ".d.ts"))
        .join("\n"),
    ) +
    ";\n" +
    bundle("tscheck.js"),
  sql: read("node_modules/sql.js/dist/sql-wasm-inline.js") + "\n;\n" + bundle("sqlworker.js"),
  islandLanguages: esbuild.buildSync({
    entryPoints: ["language-worker.js"],
    bundle: true,
    minify: true,
    write: false,
    target: "es2021",
    define: { process: "undefined", "process.env.FENGARICONF": "false" },
  }).outputFiles[0].text,
  jsx: bundle("jsx.js"),
  frame: bundle("frame.js"),
  studioFrame: bundle("studio-frame.js"),
  plotly: read("node_modules/plotly.js-basic-dist-min/plotly-basic.min.js"),
  // WebKit file workers cannot stream Blob URLs. Use isomorphic-git’s pako fallback.
  operations: bundle("ops-worker.js"),
  git: bundle("git-worker.js", { CompressionStream: "undefined" }),
  sandbox: bundle("sandbox.js"),
  engine: bundle("worker.js"),
  stepper: bundle("trace-worker.js"),
  react: bundle("react.js"),
  art: read("art.txt"),
};
let licenses = [
  read("science/notices.txt"),
  read("science/studio-notices.txt"),
  "PHP 8.3 WebAssembly runtime distributed by WordPress Playground, @php-wasm/web-8-3 3.1.68. GPL-2.0-or-later. Source and build tools at https://github.com/WordPress/wordpress-playground and https://www.npmjs.com/package/@php-wasm/web-8-3/v/3.1.68 .",
  "@ruby/3.3-wasm-wasi and @ruby/wasm-wasi 2.10.1, MIT. Source at https://github.com/ruby/ruby.wasm . Ruby language distribution at https://www.ruby-lang.org/en/about/license.txt",
];
for (const meta of Object.keys(JSON.parse(read("package-lock.json")).packages)) {
  if (!meta || !fs.existsSync(meta) || /(@babel|esbuild|caniuse-lite)/.test(meta)) continue;
  let lic = fs.readdirSync(meta).find((p) => /^licen[cs]e(\.md|\.txt)?$/i.test(p));
  if (lic) licenses.push(meta.slice(13) + "\n" + read(meta + "/" + lic));
}
files.credits = licenses.join("\n\n");
const styles = [
  "style.css",
  "src/play/picker.css",
  "src/lessons/academy.css",
  "v8.css",
  "cargo.css",
  "trace.css",
  "src/adventure/navigation.css",
  "src/lessons/coach.css",
  "choices.css",
  "level-studio.css",
  "practice-room.css",
  "signal.css",
  "capstones.css",
  "sea.css",
  "src/island/bay.css",
  "fieldwork.css",
  "src/lessons/workshop.css",
  "projects11.css",
  "ai.css",
  "src/play/play.css",
  "src/play/stage.css",
]
  .map(read)
  .join("\n");
// The browser file stays self-contained. A desktop installation can defer the
// heavy WebAssembly libraries until the first exercise in each family.
const { gzipSync } = require("node:zlib");
const packs = { ...science.packs, ...scripts.packs };
const embedded = Object.entries(packs)
  .flatMap(([group, entries]) =>
    Object.entries(entries).map(
      ([file, content]) =>
        '<script type="application/octet-stream" data-lab="' +
        group +
        '" data-file="' +
        file +
        '">' +
        content +
        "</script>",
    ),
  )
  .join("\n");

files.compressed = {};
for (const key of [
  "ts",
  "sql",
  "sk",
  "islandLanguages",
  "pyRuntime",
  "scripts",
  "jsx",
  "frame",
  "studioFrame",
  "plotly",
  "stepper",
  "three",
  "react",
  "engine",
  "operations",
  "git",
  "sandbox",
  "ferry",
  "credits",
]) {
  files.compressed[key] = gzipSync(files[key], { level: 9 }).toString("base64");
  delete files[key];
}
const {courseIndex}=require("./course-index.cjs");
const app = bundle("app.js",{QUEST_INDEX:JSON.stringify(courseIndex())});
const arrival = bundle("src/adventure/arrival.js");
const payload = gzipSync(app,{level:6}).toString("base64");
const sources = Object.entries(files.compressed).map(([name,content]) =>
  `<script type="application/octet-stream" data-source="${name}">${content}</script>`).join("");
delete files.compressed;
const pack = "const PACK=" + JSON.stringify(files).replace(/<\/script/gi, "<\\/script") + ";\n";
const shell = read("index.html").replace("/*STYLE*/", () => fonts + styles);
function render(inline, native = false) {
  const html = inline
    ? shell
    : shell.replace("script-src 'unsafe-inline'", "script-src 'self' 'unsafe-inline'");
  const url = native ? "labs/" : "../UE/Content/UI/labs/";
  const prefix =
    (inline ? "" : "window.QUEST_LABS='" + url + "';") + (native ? "window.QUEST_NATIVE=true;" : "");
  // Unreal calls startQuest directly, so expose its bridge synchronously.
  const script = sources + (native ? "" :
    `<script type="application/octet-stream" id="quest-source">${payload}</script>`) +
    "<script>" + prefix + pack + (native ? app : arrival).replace(/<\/script/gi, "<\\/script");
  return html.replace("<script>/*APP*/</script>", () => script + "</script>" + (inline ? embedded : ""));
}
const outDir=process.env.BYTEQUEST_OUTPUT || "../outputs";
fs.mkdirSync(outDir, { recursive: true });
if(process.argv.includes("--web")){
  require("./build-web.cjs").buildWeb({dir:outDir+"/web",read,app,arrival,pack,packs,css:fonts+styles,sources});
  return;
}
fs.writeFileSync(outDir+"/ByteQuest.html", render(true));
const ue = "UE/Content/UI";
fs.mkdirSync(ue + "/labs", { recursive: true });
for (const [group, items] of Object.entries(packs)) {
  fs.writeFileSync(
    ue + "/labs/" + group + ".js",
    "document.currentScript.labData=" + JSON.stringify(items) + ";\n",
  );
}
fs.writeFileSync("ports/ByteQuest.html", render(false));
const nativePage = render(false, true)
  .replace(
    "</head>",
    "<style>.unreal body:has(#v8):not(:has(#city8.nativeTown)){background:#0c1021}.unreal #v8>.yard{background:#0c1021;box-shadow:0 0 0 220vmax #0c1021}</style></head>",
  )
  .replace("<html lang=", '<html class="unreal" lang=');
fs.writeFileSync(ue + "/index.html", nativePage);

console.log("Built standalone browser, desktop and Unreal pages");
