// One-based lesson numbers. Lessons 1–3 use the three-stage flow in basics.js.
const workshops = new Map();
function workshop(number, mode, title, requires, idea, sample, trace,
                  topic, start, answer, spec, hint, why) {
  const guide = {title,idea,sample,trace};
  const task = {l:{lang:"JavaScript"},caption:title,application:true,guide,
    topic,start,answer,spec,hint,why};
  workshops.set(number,{mode,requires,guide,task});
}

workshop(4,"Debug","Fix the scoreboard name",[1,2],
  "Quotes keep text exactly as written. An unquoted variable name reads the value it holds.",
  'const port = "Bay";\nconsole.log("port");\nconsole.log(port);',
  "The first line of output says port. The next says Bay. Changing the stored value affects only the second message.",
  "The lab supplies player. Run the starter, then fix it so the console shows the actual name once for each player.",
  'console.log("player");','console.log(player);',
  {logCases:{names:["player"],rows:[ [["Jo"],"Jo"], [["Ana Lee"],"Ana Lee"], [["Kai"],"Kai"] ]}},
  "Which punctuation makes JavaScript treat a name as literal text?",
  "Reading the variable lets one scoreboard display any player’s name.");

workshop(5,"Write","Set a fixed round limit",[2,3],
  "Choose const for a value that stays fixed. Use let for a value that you will replace.",
  "const rounds = 3;\nlet played = 0;\nplayed += 1;\nconsole.log(played);",
  "One round has been played. The number allowed stays at three. Trying to reassign rounds would produce an error.",
  "Declare a constant called limit with the number 5. The checks read limit and try to replace it. No console output is needed.",
  "","const limit = 5;",
  {probes:[["limit",5],["(() => { try { limit = 8; return false } catch { return true } })()",true,null,"The limit resists reassignment"]]},
  "Use the declaration that prevents reassignment. The limit is a number, so leave off the quotes.",
  "A fixed limit can be shared safely with the rest of the game.");

workshop(6,"Write","Award two points",[3,5],
  "An update reads the current value before storing the new one. A plain assignment can replace it entirely.",
  "let coins = 4;\ncoins += 3;\nconsole.log(coins);",
  "Adding three changes four coins to seven. With a starting value of zero the same update would leave three.",
  "The lab supplies a changing number called score. Increase it by two. The checks read score directly, so there is no need to declare it or print it.",
  "","score += 2;",{scoreChange:"add"},
  "Which update keeps the points the player already earned?",
  "You added the bonus to the current score. A fixed answer would fail on a different round.");

workshop(7,"Mixed review","Read a player’s reply",[1,2,4],
  "Each prompt() reads one reply as text. ByteQuest supplies the lines in order. The optional message inside prompt is for the person typing and stays out of the console.",
  'const team = prompt("Team");\nconsole.log("Team", team);',
  "If the reply is Blue Foxes, the console shows Team Blue Foxes. A comma between the two values adds a separating space.",
  "Read a player name once with prompt(). Log Player and the name on one line, then Ready and the same name on a second line. Keep spaces inside names.",
  'const player = prompt("Player");\n',
  'const player = prompt("Player");\nconsole.log("Player", player);\nconsole.log("Ready", player);',
  {stdin:[[["Jo"],"Player Jo\nReady Jo"],[["Mia Chen"],"Player Mia Chen\nReady Mia Chen"],[["A B C"],"Player A B C\nReady A B C"]]},
  "Store the reply once. Use the stored name in both log calls.",
  "Both messages use the same reply. Try changing the player without changing the code.");

workshop(8,"Debug","Stop points joining as text",[3,6,7],
  "Even a reply made entirely of digits is text. Number converts numeric text before addition.",
  'const text = "7";\nconsole.log(text + 1);\nconsole.log(Number(text) + 1);',
  "The first line joins text and displays 71. The next adds two numbers and displays 8.",
  "Read the starting points with prompt(). Fix the bonus so the console shows the numeric score after adding two points.",
  'let points = prompt("Points");\npoints += 2;\nconsole.log(points);',
  'let points = Number(prompt("Points"));\npoints += 2;\nconsole.log(points);',
  {stdin:[[["7"],"9"],[["0"],"2"],[["012"],"14"],[[" 5 "],"7"]]},
  "Check the type of points just before +=. Convert the reply before the addition.",
  "The same bonus now works with zero, several digits and leading spaces.");

workshop(9,"Write","Reset a score between rounds",[3,6,7,8],
  "A reset replaces a value. Print the old value before changing it if you need a record of both rounds.",
  'let lives = 2;\nconsole.log(lives);\nlives = 5;\nconsole.log(lives);',
  "The display shows 2 followed by 5. Assigning 5 replaces the old count. Adding 5 would produce 7.",
  "Read the previous score with prompt() and convert it to a number. Log Final and the score. Reset the score to zero and log New and the new score on a second line.",
  "",'let score = Number(prompt("Score"));\nconsole.log("Final", score);\nscore = 0;\nconsole.log("New", score);',
  {stdin:[[["11"],"Final 11\nNew 0"],[["0"],"Final 0\nNew 0"],[["003"],"Final 3\nNew 0"]]},
  "Use let if you plan to change score. Log it once before and once after the reset.",
  "A new round starts at zero even if the previous score was already zero.");

workshop(10,"Mini-project","Build a live score log",[4,6,7,8,9],
  "Plan the log before writing code. Separate the player’s name from the numbers, then decide when to display each score.",
  'let tickets = 3;\nconsole.log("Before", tickets);\ntickets += 4;\nconsole.log("After", tickets);',
  "The two messages record the same counter at different times. The first shows 3 and the second shows 7.",
  "Read three replies in order with prompt() — player name, starting points and bonus points. Log three lines labelled Player, Start and Total. Put one space after each label. Total includes the bonus. Both numbers are whole numbers.",
  "",'const name = prompt("Player");\nlet score = Number(prompt("Start"));\nconst bonus = Number(prompt("Bonus"));\nconsole.log("Player", name);\nconsole.log("Start", score);\nscore += bonus;\nconsole.log("Total", score);',
  {stdin:[
    [["Jo","8","3"],"Player Jo\nStart 8\nTotal 11"],
    [["Mia Chen","0","7"],"Player Mia Chen\nStart 0\nTotal 7"],
    [["Zed","12","0"],"Player Zed\nStart 12\nTotal 12"],
    [["Blue Fox","007","03"],"Player Blue Fox\nStart 7\nTotal 10"],
    [["Kai"," 24 ","16"],"Player Kai\nStart 24\nTotal 40"]
  ]},
  "One reply stays text. Convert the other two with Number before adding them. Keep the starting score available for the second line.",
  "Your log works for names with spaces, zero scores and different bonuses. The checks also tried numbers with leading zeros.");

export function javascriptFoundation(number) {
  return workshops.get(number);
}
