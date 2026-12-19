// Feedback on a passing answer is separate from behavioral checks.
export function review(index, source, language) {
  const py = language === "Python";
  const code = source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split("\n")
    .map((s) => s.split(py ? "#" : "//")[0].trim())
    .filter(Boolean);
  const calls = code.filter((line) => /^move\(\d+\);?$/.test(line));
  if (index === 0 && calls.length > 1)
    return [
      "Refactor your route",
      "Your route works. Several calls walk in the same direction. Try combining their distances into one call, then check that Byte still collects three crystals.",
      py ? "move(4)" : "move(4);",
    ];
  if (index === 0)
    return [
      "Experiment",
      "What happens if you increase the distance by one? Predict the result, then run it. The console explains the boundary you crossed.",
    ];
  if (index === 2)
    return [
      "Check the name",
      "If someone reads only move(steps), they can tell what the number measures. Compare that with move(x). Use short, descriptive names for values that carry meaning.",
    ];
  if (index === 3)
    return [
      "One change, many turns",
      "Imagine five crossings. The repeat count is the only part that needs to change. That is the advantage of keeping the pattern in one loop.",
    ];
  if (index === 4)
    return [
      "When to use a helper",
      "If both crossings gain a third action, edit the body of cross once. A function name should describe the job a caller wants done.",
    ];
  if (index === 5 || index === 7)
    return [
      "Trace the decision",
      "Try printing the sensor before the decision. A trace shows which branch ran and helps explain a surprising jump.",
      py ? "print(gap_ahead())" : "console.log(gap_ahead());",
    ];
  if (index === 6)
    return [
      "Boundary case",
      "A zero in the route means two jumps have no walk between them. Keeping zero in the data lets the same loop handle that case.",
    ];
  if (index === 15)
    return [
      "What the last test did",
      "The test changed each crystal’s reward from 10 to 4. Bags containing 2 and 4 crystals then earned 24 XP. A copied multiplier would still produce 60.",
    ];
  if (index === 16)
    return [
      "Read an instance",
      "Use the dot to access one bot’s fields. Create a second bot and check that the first still has its name.",
      py
        ? 'byte = Bot("Byte")\nprint(byte.name, byte.energy)'
        : 'const byte = new Bot("Byte");\nconsole.log(byte.name, byte.energy);',
    ];
  if (index === 17)
    return [
      "Watch for shared state",
      "The tests gave bag A two crystals and then three more. Bag B stayed empty. Separate objects should only share data when that is intentional.",
    ];
  if (index === 18)
    return [
      "Check the boundary",
      "A cost exactly equal to the charge must work. A cost one higher must leave the charge untouched. Test both sides of a limit when you write a guard.",
    ];
  if (index === 19)
    return [
      "Swap the dependency",
      "The test used a second cell that refuses the jump. The rover needed no special case because both cells understand spend.",
    ];
  if (index === 20)
    return [
      "Design challenge",
      "Imagine adding a teleporter with a stride of 8. Implement its stride method and the existing travel function can already use it.",
    ];
  return null;
}
