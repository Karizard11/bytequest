// Interpreter for the bounded integer/boolean lesson language.
const cases = {
  "C#": [
    [[-2], 0],
    [[0], 0],
    [[3], 30],
    [[8], 80],
    [[1], 10],
  ],
  "C++": [
    [[-1, 3], 0],
    [[3, 3], 3],
    [[8, 3], 3],
    [[1, 4], 1],
    [[5, 0], 0],
    [[7, 5], 5],
  ],
  Java: [
    [[2, false], false],
    [[3, false], true],
    [[5, true], false],
    [[4, false], true],
    [[3, true], false],
    [[0, false], false],
  ],
};
const tokens = (s) =>
  s
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/\/\/[^\n]*/g, " ")
    .match(/[A-Za-z_]\w*|\d+|&&|\|\||[<>!=]=|\S/g) || [];
const precedence = {
  "||": 1,
  "&&": 2,
  "==": 3,
  "!=": 3,
  "<": 4,
  ">": 4,
  ">=": 4,
  "<=": 4,
  "+": 5,
  "-": 5,
  "*": 6,
  "/": 6,
  "%": 6,
};
const fail = (m) => {
  throw Error(m);
};
function kind(x, t) {
  if (typeof x !== t)
    fail(
      "Expected a " + (t === "number" ? "whole number" : "boolean value") + ".",
    );
  return x;
}
function calc(a, op, b) {
  if (op === "&&" || op === "||") {
    kind(a, "boolean");
    kind(b, "boolean");
    return op === "&&" ? a && b : a || b;
  }
  if (op === "==" || op === "!=") {
    kind(a, typeof b);
    return op === "==" ? a === b : a !== b;
  }
  kind(a, "number");
  kind(b, "number");
  if ((op === "/" || op === "%") && b === 0) fail("Division by zero.");
  return {
    "+": a + b,
    "-": a - b,
    "*": a * b,
    "/": Math.trunc(a / b),
    "%": a % b,
    "<": a < b,
    ">": a > b,
    "<=": a <= b,
    ">=": a >= b,
  }[op];
}
export function testTyped(code, lang, start) {
  let parts = tokens(code),
    i = 0;
  const peek = () => parts[i],
    accept = (s) => s === peek() && !!++i,
    need = (s) =>
      accept(s) ||
      fail("Expected " + s + " before " + (peek() || "the end") + ".");
  let sig = tokens(start.split("{")[0]);
  for (let w of sig)
    if (!accept(w))
      fail("Keep the original signature. Use Reset to get it back.");
  let names = sig
    .slice(sig.indexOf("(") + 1, -1)
    .filter((w) => !["int", "boolean", ","].includes(w));
  function expr(min = 1) {
    let key = parts[i++],
      a;
    if (key === "(") {
      a = expr();
      need(")");
    } else if (key === "!" || key === "-") {
      let f = expr(7);
      a = (v) => (key === "!" ? !kind(f(v), "boolean") : -kind(f(v), "number"));
    } else if (key === "true" || key === "false") a = () => key === "true";
    else if (/^\d+$/.test(key)) a = () => Number(key);
    else if (names.includes(key)) a = (v) => v[names.indexOf(key)];
    else
      fail(
        "Unknown expression " +
          (key || "at the end") +
          ". Use the parameters in the signature.",
      );
    while (precedence[peek()] >= min) {
      let op = parts[i++],
        b = expr(precedence[op] + 1),
        left = a;
      a = (v) => calc(left(v), op, b(v));
    }
    return a;
  }
  function stmt() {
    if (accept("{")) {
      let list = [];
      while (!accept("}")) {
        if (!peek()) fail("Close the block with }.");
        list.push(stmt());
      }
      return (v) => {
        for (let f of list) {
          let val = f(v);
          if (val !== undefined) return val;
        }
      };
    }
    if (accept("if")) {
      need("(");
      let test = expr();
      need(")");
      let then = stmt(),
        other = accept("else") ? stmt() : () => {};
      return (v) => (kind(test(v), "boolean") ? then(v) : other(v));
    }
    need("return");
    let res = expr();
    need(";");
    return res;
  }
  if (peek() !== "{") fail("Open the method body with {.");
  const run = stmt();
  if (peek()) fail("Unexpected code after the closing brace.");
  const logs = [];
  for (let [inputs, want] of cases[lang]) {
    let got = run(inputs);
    let check = sig[sig.indexOf("(") - 1] + "(" + inputs.join(", ") + ")";
    if (got !== want)
      return {
        logs,
        error: check + " returned " + got + ". Expected " + want + ".",
      };
    logs.push(check + " → " + got);
  }
  return { logs };
}
