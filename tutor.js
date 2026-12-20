export const coach = [
  [
    "Arguments",
    "One tiny step for Byte! The 1 in move(1) means one tile. Try changing it to 2 and press Step twice. Count the crystals and the last tile under the portal.",
  ],
  [
    "Order matters",
    "Mind the gap! Byte starts at 0. Walking twice stops on 2. Jump skips 3 and lands on 4. Use a separate line for the last move so the order is easy to read.",
  ],
  [
    "Names explain intent",
    "distance() asks the world for a number. Assign that result to steps with =. Reading steps later reuses that value, even on a shorter route.",
  ],
  [
    "Loop body",
    "A loop repeats only the instructions inside its body. Indent the walk and jump together in Python. In JavaScript keep both between the braces. Each pass covers three tiles.",
  ],
  [
    "Define once, use twice",
    "The function body describes one crossing. Each cross() call runs that body again. Put the missing walk inside the function so both crossings benefit.",
  ],
  [
    "Choose one action",
    "gap_ahead() answers a yes or no question. The if branch handles yes and else handles no. Check again after every action because the next tile has changed.",
  ],
  [
    "Lists hold a sequence",
    "route() gives you the walking distance before each gap. For example, 2 then 0 means walk twice and jump, then jump immediately. A loop reads each distance in order.",
  ],
  [
    "A loop needs an exit",
    "Test the portal before every turn. If a branch leaves Byte in the same place, the test never changes. Make sure both choices advance Byte. Shuffle to test your logic.",
  ],
  [
    "Use native controls",
    "A button comes with keyboard support and an accessible role. Put its label between matching tags. An explicit button type also prevents unwanted form submissions.",
  ],
  [
    "Think about readability",
    "Color controls the letters. Background-color controls the surface behind them. Padding adds space inside the edge. A single padding value applies to all four sides.",
  ],
  [
    "Data goes into JSX",
    "The component runs again for each count. Plain text always renders the same number. Curly braces tell JSX to read the current value from JavaScript.",
  ],
  [
    "Return early",
    "A route handler should send just one response. Use ?. to safely read a key when the request body might be absent. Reject invalid input before sending success.",
  ],
  [
    "Validate before calculating",
    "A negative count would give a negative reward. Add an early return for that impossible input. The normal calculation can then stay on its own line.",
  ],
  [
    "Check both boundaries",
    "Try a negative count, an exact fit and an overflow. Use guard clauses to return each limit and leave valid values alone.",
  ],
  [
    "Boolean logic",
    "At least includes the exact boundary. && requires both checks to pass. ! flips a boolean, so !blocked is true only when access is allowed.",
  ],
];
export function advice(err, level, lang) {
  if (/Indentation|expected an indented/i.test(err))
    return "Indent every line inside a Python block by four spaces. Align else with its matching if.";
  if (/SyntaxError/.test(err))
    return lang === "Python"
      ? "Check matching parentheses. Lines starting a class, function, loop or condition need a colon at the end."
      : "Check the matching braces and parentheses around this statement.";
  if (/NameError|not defined/.test(err))
    return "Check spelling and capitalization. Define each variable before reading it.";
  if (/attribute|property|properties/.test(err))
    return lang === "Python"
      ? "Check the field name. Store it on self in __init__ so other methods can read it."
      : "Check the field name and use this to read a field stored on the current instance.";
  if (/fell into/.test(err))
    return "A jump crosses two tiles. Step through your route to see which tile Byte jumps from.";
  if (/Time limit/.test(err))
    return "Follow one pass by hand. What value changes to make the loop stop?";
  if (level.lab) return level.tip;
  return "";
}
