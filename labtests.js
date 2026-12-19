export async function evaluateLab(code, level, lang) {
  let logs = [],
    printed = "",
    error = "",
    passed = 0,
    expected = level.checks.length;
  const tasks = level.checks;
  function assess(i, value) {
    if (error || i !== passed || !tasks[i]) return;
    let [name, call, want, , , hint] = tasks[i];
    const str = (x) => JSON.stringify(x)?.slice(0, 80) ?? "no return value";
    if (value !== want) {
      error =
        name +
        " • " +
        call +
        " gave " +
        str(value) +
        ". Expected " +
        str(want) +
        ". " +
        (hint ||
          "Check which value your code reads and which value it changes.");
    } else {
      logs.push("✓ " + name + " → " + str(value));
      passed++;
    }
  }
  const write = (s) => {
    if (printed.length < 1000) printed += String(s).slice(0, 250);
  };
  try {
    if (lang === "Python") {
      Sk.configure({ output: write, __future__: Sk.python3, execLimit: 900 });
      Sk.builtins.quest_expect = new Sk.builtin.func((i, v) => {
        assess(Sk.ffi.remapToJs(i), Sk.ffi.remapToJs(v));
        return Sk.builtin.none.none$;
      });
      let harness = tasks
        .map(
          ([, call, , init], i) =>
            (init || "") + "\nquest_expect(" + i + ", " + call + ")",
        )
        .join("\n");
      await Sk.misceval.asyncToPromise(() =>
        Sk.importMainWithBody(
          "<stdin>",
          false,
          code + "\n\n" + harness + "\n",
          true,
        ),
      );
    } else {
      let harness = tasks
        .map(
          ([, call, , , init], i) =>
            (init || "") + "\nquest_expect(" + i + ", " + call + ");",
        )
        .join("\n");
      new Function(
        "console",
        "quest_expect",
        '"use strict";\n' + code + "\n;\n" + harness,
      )({ log: (...a) => write(a.join(" ") + "\n") }, assess);
    }
  } catch (e) {
    if (!error) {
      let msg = String(e).replace(/ on line (\d+)/, (s, n) =>
        +n > code.split("\n").length ? "" : s,
      );
      error = (tasks[passed]?.[0] || "Test") + " • " + msg.slice(0, 320);
    }
  }
  if (!error && passed !== expected)
    error = "Finish the function and return a value for each input.";
  if (printed.trim()) logs.unshift(printed.trim());
  logs.push(passed + " of " + expected + " checks passed.");
  const moves = error ? Math.floor((3 * passed) / expected) : 4;
  return {
    logs,
    error,
    actions: Array.from({ length: moves }, (_, i) => ({ from: i, pos: i + 1 })),
  };
}
