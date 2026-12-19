import { evaluateLab } from "./labtests";
import { testTyped } from "./typed";
const send = self.postMessage.bind(self);
const fail = (m) => {
  throw Error(m);
};
function routeProgram(level, code, lang, show) {
  let pos = 0,
    actions = [],
    logs = [],
    got = [],
    probes = [],
    error = "",
    calls = [],
    printed = "";
  let { gaps, n, gems } = level;
  function step(jump) {
    let from = pos;
    pos += jump ? 2 : 1;
    if (pos > n) fail("Byte went past the portal. Stop at tile " + n + ".");
    if (actions.length >= 60) fail("Too many commands. Check your loop.");
    let fall = gaps.includes(pos);
    actions.push({ from, pos, jump, fall, command: calls[calls.length - 1] });
    if (fall)
      fail(
        "Byte fell into the gap at tile " +
          pos +
          ". Jump from tile " +
          (pos - 1) +
          ".",
      );
    if (gems.includes(pos)) got.push(pos);
  }
  function log(...args) {
    if (printed.length < 2000)
      printed += args.map(String).join(" ").slice(0, 500) + "\n";
  }
  const api = {
    move(...a) {
      let num = a[0];
      if (a.length !== 1 || !Number.isInteger(num) || num < 0)
        fail("Use one nonnegative whole number, like move(2).");
      calls.push("move(" + num + ")");
      for (let i = 0; i < num; i++) step(false);
    },
    jump(...a) {
      if (a.length) fail("Use jump() with empty parentheses.");
      calls.push("jump()");
      step(true);
    },
    gap_ahead() {
      probes.push("gap_ahead");
      return gaps.includes(pos + 1);
    },
    at_portal() {
      return pos === n;
    },
    distance() {
      probes.push("distance");
      return n - pos;
    },
    route() {
      probes.push("route");
      return gaps.map((g, i) => g - (i ? gaps[i - 1] + 1 : 0) - 1);
    },
  };
  return (async () => {
    try {
      if (lang === "Python") {
        Sk.configure({
          output: (s) => {
            if (printed.length < 2000) printed += s.slice(0, 500);
          },
          read: (f) => {
            if (!Sk.builtinFiles.files[f])
              fail("That module isn't available here.");
            return Sk.builtinFiles.files[f];
          },
          __future__: Sk.python3,
          execLimit: 750,
          inputfun: () =>
            fail("Use a value in your program instead of input()."),
        });
        for (let [name, f] of Object.entries(api))
          Sk.builtins[name] = new Sk.builtin.func(function (...args) {
            try {
              return Sk.ffi.remapToPy(
                f(...args.map((x) => Sk.ffi.remapToJs(x))) ?? null,
              );
            } catch (e) {
              throw new Sk.builtin.ValueError(e.message);
            }
          });
        await Sk.misceval.asyncToPromise(() =>
          Sk.importMainWithBody("<stdin>", false, code + "\n", true),
        );
      } else {
        const run = new Function(
          ...Object.keys(api),
          "console",
          '"use strict";\n' + code,
        );
        run(...Object.values(api), { log, info: log, warn: log });
      }
    } catch (e) {
      error = String(e)
        .replace(/^ValueError: /, "")
        .replace(
          "TimeLimitError: Program exceeded run time limit.",
          "Time limit. Check that your loop advances Byte.",
        )
        .slice(0, 450);
    }
    if (error) {
      error = error
        .replace(/^(.+)\. on line (\d+)$/, "Line $2 • $1.")
        .replace(
          "EOF in multi-line statement",
          "Check for an unclosed parenthesis or bracket",
        );
      if (/NameError.*'Move'/.test(error))
        error += " Use lowercase move(). Names are case-sensitive.";
    }
    if (!error && gaps.includes(pos + 1))
      error =
        "The next tile is a gap. Use jump() from tile " +
        pos +
        " to land on tile " +
        (pos + 2) +
        ".";
    if (!error && pos !== n)
      error =
        "Byte stopped at tile " +
        pos +
        ". The portal is " +
        (n - pos) +
        " step" +
        (n - pos === 1 ? "" : "s") +
        " farther.";
    if (!error && got.length !== gems.length)
      error =
        "Byte missed a crystal at tile " +
        gems.find((g) => !got.includes(g)) +
        ". Land on every crystal.";
    let plain = code
      .replace(/\/\*[\s\S]*?\*\//g, " ")
      .replace(lang === "Python" ? /#.*/g : /\/\/.*/g, " ")
      .replace(/"[^"\n]*"|'[^'\n]*'/g, "");
    if (!error)
      switch (level.rule) {
        case "steps":
          if (
            !probes.includes("distance") ||
            !/\bsteps\s*=\s*distance\s*\(/.test(plain) ||
            !/move\s*\(\s*steps\b/.test(plain)
          )
            error =
              "Use the name steps to save distance() and pass it to move.";
          break;
        case "cross":
          if (
            !/\b(def|function)\s+cross\s*\(/.test(plain) ||
            (plain.match(/\bcross\s*\(/g) || []).length < 2
          )
            error = "Define cross and call it to repeat the crossing.";
          break;
        case "if":
          if (!probes.includes("gap_ahead") || !/\bif\b/.test(plain))
            error = "Use if with gap_ahead() to check the next tile.";
          break;
        case "route":
          if (!probes.includes("route"))
            error = "Read the distances from route().";
          break;
        case "for":
        case "while":
          if (!new RegExp("\\b" + level.rule + "\\b").test(plain))
            error = "Use a " + level.rule + " loop to solve this challenge.";
          break;
      }
    if (printed.trim()) logs.push(printed.trim());
    if (show && calls.length)
      logs.push(
        calls.slice(0, 10).join(" → ") + (calls.length > 10 ? " …" : ""),
      );
    return { actions, error, logs };
  })();
}
function backend(code) {
  let handler = new Function('"use strict";' + code + "\nreturn gate")(),
    logs = [];
  for (let key of ["sky", "earth", undefined, null, ""]) {
    let status = 200,
      data,
      sent = false;
    let res = {
      status(s) {
        status = s;
        return res;
      },
      send(d) {
        if (sent)
          fail("A request can only have one response. Return after sending.");
        data = d;
        sent = true;
        return res;
      },
    };
    handler(key === undefined ? {} : { body: { key } }, res);
    let name =
      key === undefined ? "Missing body" : "Key " + JSON.stringify(key);
    let pass = key === "sky";
    if (status !== (pass ? 200 : 403) || data !== (pass ? "Open" : "Denied"))
      return {
        logs,
        error:
          name +
          " → " +
          status +
          " " +
          String(data) +
          ". Expected " +
          (pass ? "200 Open" : "403 Denied") +
          ".",
      };
    logs.push(name + " → " + status + " " + data);
  }
  return { logs };
}
self.onmessage = async ({ data: { code, level, lang } }) => {
  try {
    if (level.lab) return send(await evaluateLab(code, level, lang));
    if (lang === "React") return send({ markup: self.runReact(code) });
    if (lang === "Node.js") return send(backend(code));
    if (level.lang) return send(testTyped(code, lang, level.start[lang]));
    let result = await routeProgram(level, code, lang, true);
    if (!result.error && level.tests) {
      result.logs.push("Path 1 passed.");
      for (let [i, test] of level.tests.entries()) {
        let check = await routeProgram(test, code, lang, false);
        if (check.error) {
          result.error =
            "Path " +
            (i + 2) +
            " (portal " +
            test.n +
            ", gaps " +
            (test.gaps.join(", ") || "none") +
            ") • " +
            check.error;
          break;
        }
        result.logs.push("Path " + (i + 2) + " passed.");
      }
    }
    send(result);
  } catch (e) {
    send({ error: String(e).slice(0, 500) });
  }
};
