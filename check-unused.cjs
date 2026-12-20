// Check authored modules reachable from the game, workers and standalone ferry.
// Restrict diagnostics to unused bindings. Runner scripts also use injected browser globals.
const ts = require("typescript");
const esbuild = require("esbuild");
const entries = [
  "app.js",
  "src/adventure/arrival.js",
  "ferry.js",
  "frame.js",
  "jsx.js",
  "react.js",
  "ops-worker.js",
  "git-worker.js",
  "sandbox.js",
  "worker.js",
  "language-worker.js",
  "sqlworker.js",
  "trace-worker.js",
  "threeworker.js",
  "tscheck.js",
];
const graph = esbuild.buildSync({
  entryPoints: entries,
  bundle: true,
  write: false,
  packages: "external",
  outdir: "unused",
  metafile: true,
}).metafile;
const files = Object.keys(graph.inputs).filter((name) => name.endsWith(".js"));
const program = ts.createProgram(files, {
  allowJs: true,
  noEmit: true,
  checkJs: true,
  noResolve: true,
  noLib: true,
  noUnusedLocals: true,
  target: ts.ScriptTarget.ESNext,
});
const issues = program.getSemanticDiagnostics().filter((d) => [6133, 6192, 6196, 6198].includes(d.code));
for (const issue of issues) {
  const line = issue.file.getLineAndCharacterOfPosition(issue.start).line + 1;
  console.error(`${issue.file.fileName}:${line}  ${issue.messageText}`);
}
console.log(`${files.length} source modules, ${issues.length} unused declarations`);
if (issues.length) process.exitCode = 1;
