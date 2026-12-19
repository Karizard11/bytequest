const py = "Python",
  js = "JavaScript";
const pair = (p, j) => ({ [py]: p, [js]: j });
const path = (n, gems, gaps = []) => ({ n, gems, gaps });
const basic = (title, map, brief, tip, lesson, start, answer, more = {}) => ({
  title,
  ...map,
  brief,
  tip,
  lesson,
  start,
  answer,
  ...more,
});
export const levels = [
  basic(
    "First Steps",
    path(4, [1, 2, 3]),
    "Help **Byte** collect all **3 crystals** and reach the portal.\nUse ~move(steps)~ to walk forward. The portal is **4 steps** away.",
    "Each crystal is one step away from the last. The portal is one more step after the final crystal. Change the number inside the parentheses.",
    "A function call gives Byte an instruction. One clear call can replace four identical lines.",
    pair(
      "# Move Byte to the portal\nmove(1)",
      "# Move Byte to the portal\nmove(1);".replace("#", "//"),
    ),
    pair("move(4)", "move(4);"),
  ),
  basic(
    "Mind the Gap",
    path(5, [1, 2, 4], [3]),
    "Walk **2 steps**, then use ~jump()~ to skip the gap and land on the third crystal. Finish at the portal, one step farther.",
    "A jump advances two tiles. Write each instruction on its own line in the order Byte should follow it.",
    "Sequencing matters. Jumping one tile too early lands Byte in the gap.",
    pair("move(2)\n# Cross the gap", "move(2);\n// Cross the gap"),
    pair("move(2)\njump()\nmove(1)", "move(2);\njump();\nmove(1);"),
  ),
  basic(
    "A Name for Distance",
    path(6, [2, 4, 5]),
    "Store ~distance()~ in a variable called ~steps~. Pass that name to ~move~. Your code must work on **two paths** of different lengths.",
    "Use = to save the distance. The second path is shorter. A fixed number will only work once.",
    "A descriptive name explains what a value means. Reading the distance at runtime keeps the same code useful on new paths.",
    pair("steps = 1\nmove(steps)", "const steps = 1;\nmove(steps);"),
    pair(
      "steps = distance()\nmove(steps)",
      "const steps = distance();\nmove(steps);",
    ),
    { tests: [path(4, [1, 2, 3])], rule: "steps" },
  ),
  basic(
    "On Repeat",
    path(9, [1, 4, 7], [2, 5, 8]),
    "Repeat this pattern **3 times** with a ~for~ loop. Walk one step, then jump over the gap. Both calls belong inside the loop.",
    pair(
      "range(3) gives 0, 1, 2. Indent both commands by four spaces so they run together on each pass.",
      "Start at i = 0 and repeat while i < 3. Put both calls inside the braces.",
    ),
    "A loop keeps repeated instructions together. Changing the pattern now takes a single edit.",
    pair(
      "for i in range(1):\n    move(1)\n    # Jump here",
      "for (let i = 0; i < 1; i++) {\n    move(1);\n    // Jump here\n}",
    ),
    pair(
      "for i in range(3):\n    move(1)\n    jump()",
      "for (let i = 0; i < 3; i++) {\n    move(1);\n    jump();\n}",
    ),
    { rule: "for" },
  ),
  basic(
    "Build a Shortcut",
    path(8, [2, 4, 6], [1, 5]),
    "Finish the ~cross~ function. Each crossing starts with a jump, then a walk of **2 steps**. Call ~cross()~ twice to reach the portal.",
    "Add the walk inside the function. The two calls outside the function will then use the same updated instructions.",
    "A well-named function lets you explain a route in terms of smaller tasks and fix each task in one place.",
    pair(
      "def cross():\n    jump()\n\ncross()\ncross()",
      "function cross() {\n    jump();\n}\n\ncross();\ncross();",
    ),
    pair(
      "def cross():\n    jump()\n    move(2)\n\ncross()\ncross()",
      "function cross() {\n    jump();\n    move(2);\n}\n\ncross();\ncross();",
    ),
    { rule: "cross" },
  ),
  basic(
    "Read the Terrain",
    path(7, [1, 3, 6], [2, 5]),
    "Take **5 turns**. On each turn, use ~if~ to jump when ~gap_ahead()~ is true. Otherwise walk one step. Test on **two paths**.",
    "Put jump() in the first branch and move(1) in the else branch. Only one should run each turn.",
    "An if statement checks the current situation before choosing what to do. Testing a second route helps catch assumptions.",
    pair(
      "for i in range(5):\n    if gap_ahead():\n        move(1)\n    else:\n        move(1)",
      "for (let i = 0; i < 5; i++) {\n    if (gap_ahead()) {\n        move(1);\n    } else {\n        move(1);\n    }\n}",
    ),
    pair(
      "for i in range(5):\n    if gap_ahead():\n        jump()\n    else:\n        move(1)",
      "for (let i = 0; i < 5; i++) {\n    if (gap_ahead()) {\n        jump();\n    } else {\n        move(1);\n    }\n}",
    ),
    { tests: [path(7, [2, 4, 6], [1, 5])], rule: "if" },
  ),
  basic(
    "Route Planner",
    path(9, [2, 5, 7], [3, 6, 8]),
    "Use ~route()~ to get the number of steps before each gap. Loop over those numbers. Walk that far and jump, even when the number is zero.",
    "Each pass gives you a new steps value. Replace the fixed distance in move with that variable. The second path starts with a gap.",
    "Separating route data from movement logic lets you change the map without rewriting the instructions.",
    pair(
      "for steps in route():\n    move(1)\n    jump()",
      "for (const steps of route()) {\n    move(1);\n    jump();\n}",
    ),
    pair(
      "for steps in route():\n    move(steps)\n    jump()",
      "for (const steps of route()) {\n    move(steps);\n    jump();\n}",
    ),
    { tests: [path(8, [2, 3, 5], [1, 4, 7])], rule: "route" },
  ),
  basic(
    "The Pathfinder",
    path(9, [2, 5, 7], [1, 4, 8]),
    "Write a ~while~ loop that stops when ~at_portal()~ is true. Check ~gap_ahead()~ each turn. Pass **3 paths**. Shuffle to practice on a new one.",
    pair(
      "while not at_portal(): keeps running until Byte arrives. Nest an if and an else inside it. Each branch must advance Byte.",
      "Use ! to flip a boolean. Inside the loop, jump if there is a gap and walk one step otherwise.",
    ),
    "Every loop needs a way to finish. Here each branch reduces the distance to the portal. The last test checks a path with no gaps.",
    pair(
      "while not at_portal():\n    # Check the next tile\n    move(1)",
      "while (!at_portal()) {\n    // Check the next tile\n    move(1);\n}",
    ),
    pair(
      "while not at_portal():\n    if gap_ahead():\n        jump()\n    else:\n        move(1)",
      "while (!at_portal()) {\n    if (gap_ahead()) {\n        jump();\n    } else {\n        move(1);\n    }\n}",
    ),
    { tests: [path(6, [1, 3, 5], [2, 4]), path(4, [1, 2, 3])], rule: "while" },
  ),
];
function extra(lang, title, brief, tip, lesson, start, answer, guide, tests) {
  levels.push({
    ...path(4, [1, 2, 3]),
    lang,
    title,
    brief,
    tip,
    lesson,
    start: { [lang]: start },
    answer: { [lang]: answer },
    guide,
    examples: tests,
  });
}
extra(
  "HTML",
  "Launch Control",
  'Write a native ~button~ labeled **Launch Byte**. Give it ~type="button"~ so it can’t accidentally submit a form. Byte launches when the markup passes.',
  "Replace both div tags with button tags and add the type attribute inside the opening tag.",
  "A native button already supports keyboard activation. Its visible text gives it an accessible name.",
  "<div>Launch Byte</div>",
  '<button type="button">Launch Byte</button>',
  "HTML tags describe what an element does. Put attributes inside the opening tag. Close the element with a matching end tag.",
  '<button type="button">Start</button>',
);
extra(
  "CSS",
  "Light the Beacon",
  "Style ~.beacon~ with **white** text on a **navy** background. Give it at least **12px** of padding on all four sides.",
  "Use color for the letters and background-color for the surface. One padding value applies to every side.",
  "Good contrast keeps text legible. A shared class keeps every beacon consistent.",
  ".beacon {\n  color: gray;\n  background-color: silver;\n  padding: 4px;\n}",
  ".beacon {\n  color: white;\n  background-color: navy;\n  padding: 12px;\n}",
  "A dot selects a class. A declaration pairs a CSS property with a value inside a rule.",
  ".badge {\n  color: black;\n  background-color: white;\n  padding: 8px;\n}",
);
extra(
  "React",
  "Live Counter",
  "Render the ~count~ prop inside the ~span~ so the label updates for **0, 1 and 3** crystals. Keep the text **Crystals** before the number.",
  "In JSX, put a JavaScript value in curly braces. Replace the fixed 3 with {count}.",
  "Props make a component reusable. Rendering directly from props prevents an outdated copy of the count.",
  "function Counter({ count }) {\n  return <span>Crystals 3</span>;\n}",
  "function Counter({ count }) {\n  return <span>Crystals {count}</span>;\n}",
  "A React component receives data through props. This exercise renders your JSX with React for each supplied value.",
  "function Label({ name }) {\n  return <span>Hello {name}</span>;\n}",
);
extra(
  "Node.js",
  "Gatekeeper",
  'Complete the simulated Express handler. Reject a missing or incorrect ~req.body.key~ with status **403** and send **Denied**. The key ~"sky"~ gets **200** and **Open**.',
  'Check req.body?.key !== "sky" first. Return the denial immediately so the success response cannot run as well.',
  "An early return keeps the success path separate. This is a toy API with a public puzzle key. Real authentication belongs on a trusted server.",
  'function gate(req, res) {\n  // Reject invalid requests here\n  return res.status(200).send("Open");\n}',
  'function gate(req, res) {\n  if (req.body?.key !== "sky") {\n    return res.status(403).send("Denied");\n  }\n  return res.status(200).send("Open");\n}',
  "Browser simulation of a synchronous Node.js route. The mock response accepts one status code and one text body. Optional chaining (?.) handles a missing body.",
  'return res.status(404).send("Missing");',
);
extra(
  "C#",
  "Safe Rewards",
  "Return **0** for negative crystal counts. Otherwise award **10 points** per crystal. Test the integer method on five inputs.",
  "Use if (crystals < 0) followed by return 0. Multiply valid counts by 10.",
  "Checking an invalid value before doing the arithmetic keeps the normal case simple.",
  "static int Reward(int crystals) {\n    return crystals * 10;\n}",
  "static int Reward(int crystals) {\n    if (crystals < 0) return 0;\n    return crystals * 10;\n}",
  "Practice a small subset of C# method syntax. Keep the signature. Use integer expressions, if and return.",
  "Reward(-2) → 0\nReward(0) → 0\nReward(3) → 30\nReward(8) → 80",
);
extra(
  "C++",
  "Pack Limit",
  "Return the number of crystals that fit. Clamp ~count~ to the range **0 through capacity**. Capacity is always nonnegative.",
  "Return zero below the lower bound and capacity above the upper bound. Otherwise return count unchanged.",
  "Testing both limits and values exactly on the boundary helps expose off-by-one errors.",
  "int pack(int count, int capacity) {\n    return count;\n}",
  "int pack(int count, int capacity) {\n    if (count < 0) return 0;\n    if (count > capacity) return capacity;\n    return count;\n}",
  "Practice a small subset of C++ function syntax. Keep the signature. Use integer expressions, if and return.",
  "pack(-1, 3) → 0\npack(3, 3) → 3\npack(8, 3) → 3\npack(1, 4) → 1",
);
extra(
  "Java",
  "The Final Gate",
  "Return ~true~ only if the player has **at least 3 crystals** and **is not blocked**. Both requirements must hold.",
  "Use >= to include exactly 3, && to require both conditions and ! to invert blocked.",
  "A single boolean expression can express the rule directly. The tests check both sides of the threshold and the blocked case.",
  "static boolean canEnter(int gems, boolean blocked) {\n    return gems > 3;\n}",
  "static boolean canEnter(int gems, boolean blocked) {\n    return gems >= 3 && !blocked;\n}",
  "Practice a small subset of Java method syntax. Keep the signature. Use boolean expressions, comparisons, if and return.",
  "canEnter(2, false) → false\ncanEnter(3, false) → true\ncanEnter(5, true) → false",
);
export const worlds = [
  "Skyreach Valley",
  "Moonlit Archives",
  "Neon Harbor",
  "Server District",
];
export const reward = (i) => (i < 3 ? 50 : i < 7 ? 75 : 100);
export const choose = (val, lang) =>
  typeof val === "string" ? val : val[lang];

const sample = (title, description, p, j) => ({
  title,
  description,
  code: pair(p, j),
});
export const examples = [
  sample(
    "Calling a function",
    "The number inside the parentheses is an argument. It tells move how many tiles to walk. Run this example and watch the crystal counter. A comment is a note for people reading the code.",
    "# Walk two tiles\nmove(2)",
    "// Walk two tiles\nmove(2);",
  ),
  sample(
    "Following instructions",
    "The first line runs before the second. This example jumps from tile 0 to tile 2. Predict what happens next on this map, then try Step.",
    "jump()\nmove(1)",
    "jump();\nmove(1);",
  ),
  sample(
    "Naming a value",
    "A variable stores a value. Give it a name that explains what it measures. This example prints a distance to the console without moving Byte.",
    "tiles_left = distance()\nprint(tiles_left)",
    "const tilesLeft = distance();\nconsole.log(tilesLeft);",
  ),
  sample(
    "Repeating work",
    "This loop prints 0 and then 1. Both languages start counting at zero here. Put the commands to repeat inside the loop body.",
    "for i in range(2):\n    print(i)",
    "for (let i = 0; i < 2; i++) {\n    console.log(i);\n}",
  ),
  sample(
    "Defining a function",
    "A definition gives a group of instructions a name. The instructions run each time you call that name. This example reports the remaining distance twice.",
    "def report():\n    print(distance())\n\nreport()\nreport()",
    "function report() {\n    console.log(distance());\n}\n\nreport();\nreport();",
  ),
  sample(
    "Choosing a branch",
    "A condition is either true or false. Here only one message prints. Try putting this check before each action to see what Byte senses.",
    'if gap_ahead():\n    print("Gap")\nelse:\n    print("Clear")',
    'if (gap_ahead()) {\n    console.log("Gap");\n} else {\n    console.log("Clear");\n}',
  ),
  sample(
    "Reading a sequence",
    "The loop takes one value from the sequence on each pass. Here the console shows 2, then 0, then 1. Replace the example list with route() to read this map.",
    "for length in [2, 0, 1]:\n    print(length)",
    "for (const length of [2, 0, 1]) {\n    console.log(length);\n}",
  ),
  sample(
    "Knowing when to stop",
    "A while loop checks its condition before each pass. This countdown stops at zero because each pass changes the value. On the path, each pass should move Byte closer to the portal.",
    "remaining = 3\nwhile remaining > 0:\n    print(remaining)\n    remaining -= 1",
    "let remaining = 3;\nwhile (remaining > 0) {\n    console.log(remaining);\n    remaining -= 1;\n}",
  ),
];
