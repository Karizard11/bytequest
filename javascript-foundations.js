// One-based lesson numbers. Three-stage lessons stay in basics.js.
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

// Supply fresh values on each run so an example alone cannot pass.
const given=(names,rows)=>({logCases:{names,rows}});

workshop(14,"Debug","Inspect the ticket count",[7,11,13],
  "Use typeof before a value to inspect its type. A string can look exactly like a number in the console.",
  'const seats = "8";\nconsole.log(typeof seats);\nconsole.log(typeof Number(seats));',
  "The first check prints string. The conversion returns a number, so the second prints number.",
  "The lab supplies a value called count. Log its original type, even if it is already a number or a boolean.",
  "console.log(typeof Number(count));","console.log(typeof count);",
  given(["count"],[[["5"],"string"],[[5],"number"],[[false],"boolean"],[[""],"string"]]),
  "Which operation changes the value before you inspect it?",
  "Checking the raw value helps locate where a number turned into text.");

workshop(15,"Debug","Put a name on the ticket",[7,12],
  "A placeholder inside backticks inserts a value. Inside ordinary quotes the same characters are printed literally.",
  'const seat = 8;\nconsole.log(`Seat ${seat}`);',
  "The placeholder disappears and the label reads Seat 8. The space comes from the template.",
  "Read the guest name with prompt(). Fix the ticket to show Guest followed by a space and the full name.",
  'const guest = prompt();\nconsole.log("Guest ${guest}");','const guest = prompt();\nconsole.log(`Guest ${guest}`);',
  {stdin:[[["Jo"],"Guest Jo"],[["Lee Yu"],"Guest Lee Yu"],[["O’Neil"],"Guest O’Neil"]]},
  "Look at the characters surrounding the message.",
  "The same template can now print a ticket for any guest.");

workshop(16,"Write","Recognise a numeric zero",[13,14],
  "A strict comparison never changes the types for you. A boolean result can go straight into the console.",
  'console.log(2 === 2);\nconsole.log("2" === 2);',
  "Only the first comparison is true. Both the type and the value must match.",
  "The lab supplies count. Log true only for the number zero. Text, false and other numbers must give false.",
  "","console.log(count === 0);",
  given(["count"],[[[0],true],[["0"],false],[[false],false],[[3],false],[[""],false]]),
  "Compare with a numeric value using the operator that checks types too.",
  "The check keeps false and the string zero separate from a numeric count.");

workshop(17,"Mixed review","Combine two bookings",[8,10,11],
  "Each reply arrives separately. Converting a joined string gives a different answer from adding two numbers.",
  'const a = "2", b = "4";\nconsole.log(Number(a + b));\nconsole.log(Number(a) + Number(b));',
  "Joining first produces 24. Converting each reply first produces 6.",
  "Read two ticket counts with prompt(). Log their sum as one number, with no label.",
  "","const morning = Number(prompt());\nconst evening = Number(prompt());\nconsole.log(morning + evening);",
  {stdin:[[["4","3"],"7"],[["0","12"],"12"],[["09","0"],"9"],[["10","2"],"12"]]},
  "Check the type on each side of the plus sign.",
  "Both replies are numbers before addition, including a count written with a leading zero.");

workshop(18,"Build","Calculate a group price",[11,12,17],
  "Multiplication uses *. Group a calculation in parentheses when you want it to happen before another operation.",
  'const bags = 3;\nconst items = 4;\nconsole.log("Pieces", bags * items);',
  "Three bags of four items contain twelve pieces. The console adds a space after Pieces.",
  "Read the ticket count and then the price per ticket with prompt(). Log Cost followed by one space and their product.",
  'const count = Number(prompt());\nconst price = Number(prompt());\n',
  'const count = Number(prompt());\nconst price = Number(prompt());\nconsole.log("Cost", count * price);',
  {stdin:[[["3","5"],"Cost 15"],[["0","4"],"Cost 0"],[["11","2"],"Cost 22"],[["4","0"],"Cost 0"]]},
  "You know how much one ticket costs. Which operator repeats that cost for a whole group?",
  "Multiplying by zero handles a free ticket or an empty order.");

workshop(19,"Debug","Spot an empty order",[13,16,17],
  "Choose the type you need for the question. Comparing the spelling of a number can miss another spelling of the same value.",
  'console.log("05" === "5");\nconsole.log(Number("05") === 5);',
  "The strings differ. As a number, 05 is equal to 5.",
  "Read a whole ticket count with prompt(). Log true for an empty order and false otherwise. A reply of 00 also means zero.",
  'const tickets = prompt();\nconsole.log(tickets === 0);','const tickets = Number(prompt());\nconsole.log(tickets === 0);',
  {stdin:[[["0"],"true"],[["2"],"false"],[["00"],"true"],[["10"],"false"]]},
  "Which side of the comparison still holds text?",
  "Converting at the input step lets strict equality handle every spelling of zero.");

workshop(20,"Mini-project","Print a ticket summary",[10,15,17,18,19],
  "Plan a receipt by naming the values you read and the values you calculate. A label can be text even when it contains digits.",
  'const code = "007";\nconst packs = 2;\nconsole.log("Code", code);\nconsole.log("Items", packs * 6);',
  "The code keeps its leading zeros. The pack count determines the number of items.",
  "Read four replies with prompt() in order — event name, adult count, child count and price per ticket. Both groups pay the same price. Log four lines labelled Event, Tickets, Cost and Empty. Follow each label with a space. Empty is true only when the total count is zero.",
  "",'const eventName = prompt();\nconst adults = Number(prompt());\nconst children = Number(prompt());\nconst price = Number(prompt());\nconst total = adults + children;\nconsole.log("Event", eventName);\nconsole.log("Tickets", total);\nconsole.log("Cost", total * price);\nconsole.log("Empty", total === 0);',
  {stdin:[
    [["Night Cup","2","3","4"],"Event Night Cup\nTickets 5\nCost 20\nEmpty false"],
    [["Final","0","00","7"],"Event Final\nTickets 0\nCost 0\nEmpty true"],
    [["007","03","0","0"],"Event 007\nTickets 3\nCost 0\nEmpty false"],
    [["Kids Day","0","11","2"],"Event Kids Day\nTickets 11\nCost 22\nEmpty false"],
    [["Dock","10","2","05"],"Event Dock\nTickets 12\nCost 60\nEmpty false"]
  ]},
  "Keep the event as text. Work out the count once and use it for each calculation. Can a free event have guests?",
  "Your summary distinguishes free tickets from an empty order and preserves the event name.");

workshop(24,"Debug","Choose the admission fee",[18,21],
  "An if block runs when its condition is true. The else block handles the other case. An action after both blocks always runs.",
  'const open = false;\nif (open) {\n  console.log("Enter");\n} else {\n  console.log("Wait");\n}',
  "Only Wait appears. Move the second log outside else and an open gate would print both messages.",
  "The lab supplies ready, a boolean, and fee, a number. Log the fee once if ready is true. Otherwise log 0 once.",
  "if (ready) {\n  console.log(fee);\n}\nconsole.log(0);","if (ready) {\n  console.log(fee);\n} else {\n  console.log(0);\n}",
  given(["ready","fee"],[[[true,5],5],[[false,7],0],[[true,0],0],[[true,14],14]]),
  "Run a case where ready is true. Which line runs regardless of the decision?",
  "Exactly one branch runs for each player.");

workshop(25,"Debug","Find the last arrival",[21,22],
  "An array of length three has positions 0, 1 and 2. The method at(-1) counts backwards from the end.",
  'const colors = ["red", "blue"];\nconsole.log(colors[colors.length]);\nconsole.log(colors.at(-1));',
  "Position 2 is outside this pair, so the first log shows undefined. Counting back one finds blue.",
  "The lab supplies an array of names called players. Log the last name. For an empty array log undefined.",
  "console.log(players[players.length]);","console.log(players.at(-1));",
  given(["players"],[[[["Jo","Mo"]],"Mo"],[[[]],"undefined"],[[["Kai"]],"Kai"],[[["A","B","C"]],"C"]]),
  "The length is one more than the final index in a nonempty list.",
  "The lookup finds the newest name without fixing the roster size.");

workshop(26,"Write","Choose a column by name",[22,23],
  "Use a dot for a fixed field. Inside square brackets, JavaScript evaluates the expression to decide which field to read.",
  'const ship = {port:"Bay", crew:3};\nconst field = "port";\nconsole.log(ship[field]);',
  "The variable field holds port, so the lookup displays Bay. Reading ship.field would look for a property literally named field.",
  "The lab supplies an object called player and a string called key. Log the player property named by key. A missing field should show undefined.",
  "","console.log(player[key]);",
  given(["player","key"],[[[{name:"Bo",score:3},"name"],"Bo"],[[{name:"Bo",score:3},"score"],3],[[{score:0},"score"],0],[[{},"name"],"undefined"]]),
  "The field name changes between checks. Where can you put an expression inside a lookup?",
  "One line can now read different columns from the same record.");

workshop(27,"Mixed review","Decide who can enter",[8,13,21,24],
  "Convert a numeric reply before testing a boundary. A minimum includes the exact value at the boundary.",
  'const size = 5;\nif (size >= 5) {\n  console.log("Full");\n}',
  "A size of exactly five enters the block because the comparison includes equality.",
  "Read a player name and then their score with prompt(). For scores of at least 10 log In followed by a space and the name. Otherwise log Wait followed by a space and the name.",
  "",'const name = prompt();\nconst score = Number(prompt());\nif (score >= 10) {\n  console.log("In", name);\n} else {\n  console.log("Wait", name);\n}',
  {stdin:[[["Jo","10"],"In Jo"],[["Ana Lee","9"],"Wait Ana Lee"],[["Kay","021"],"In Kay"],[["Mo","0"],"Wait Mo"]]},
  "Check exactly ten as well as a score on either side.",
  "A single comparison works at, above and below the entry score.");

workshop(28,"Build","Read a player from the roster",[22,23,26],
  "An array can hold objects. Select the record with an index, then read a field from that record.",
  'const boxes = [{id:4}, {id:9}];\nconst chosen = boxes[1];\nconsole.log(chosen.id);',
  "Position 1 contains the second box. Its id is 9.",
  "The lab supplies team, an array of player records, and a valid position called index. Log the selected name and score on one line, separated by a space.",
  "const chosen = team[index];\n","const chosen = team[index];\nconsole.log(chosen.name, chosen.score);",
  given(["team","index"],[[[[{name:"Jo",score:2},{name:"Mo",score:0}],1],"Mo 0"],[[[{name:"Li Wen",score:7}],0],"Li Wen 7"],[[[{name:"A",score:2},{name:"B",score:3}],0],"A 2"]]),
  "The starter already has the record. Read two properties from it.",
  "Indexing chooses one record. Its properties describe the same player.");

workshop(29,"Debug","Keep a real zero score",[16,23,26],
  "The operator ?? supplies a fallback only for null or undefined. An if test on a number also treats zero as false.",
  'const box = {count:0};\nconsole.log(box.count ?? 9);\nconsole.log(box.price ?? 9);',
  "The stored zero stays zero. The missing price falls back to 9.",
  "The lab supplies player. Log player.score, or the word Unknown if the score is missing or null. Keep a real zero.",
  'if (player.score) {\n  console.log(player.score);\n} else {\n  console.log("Unknown");\n}','console.log(player.score ?? "Unknown");',
  given(["player"],[[[{score:0}],0],[[{}],"Unknown"],[[{score:null}],"Unknown"],[[{score:11}],11]]),
  "Which operator separates missing data from zero?",
  "An unplayed match and a match with no points now look different.");

workshop(30,"Mini-project","Build a team roster lookup",[21,25,26,28,29],
  "Check that a position exists before reading a field. A missing record is different from a record with a missing field.",
  'const seats = [];\nconst chosen = seats[0];\nif (chosen === undefined) {\n  console.log("Vacant");\n} else {\n  console.log(chosen.row);\n}',
  "There is no first seat. The program prints Vacant and skips the property lookup.",
  "The lab supplies team, an array of player objects, and index, a position starting at zero. Log Size and the length. If the position is absent, log Unknown player on the next line. Otherwise log Player and the name, then Score and the score on separate lines. Use Pending for a missing or null score. Separate labels and values with one space.",
  "",'console.log("Size", team.length);\nconst player = team[index];\nif (player === undefined) {\n  console.log("Unknown player");\n} else {\n  console.log("Player", player.name);\n  console.log("Score", player.score ?? "Pending");\n}',
  given(["team","index"],[
    [[[{name:"Jo",score:7},{name:"Mia",score:2}],1],"Size 2\nPlayer Mia\nScore 2"],
    [[[],0],"Size 0\nUnknown player"],
    [[[{name:"Ana Lee",score:0}],0],"Size 1\nPlayer Ana Lee\nScore 0"],
    [[[{name:"Kai"}],0],"Size 1\nPlayer Kai\nScore Pending"],
    [[[{name:"Mo",score:null}],0],"Size 1\nPlayer Mo\nScore Pending"],
    [[[{name:"A",score:5}],1],"Size 1\nUnknown player"]
  ]),"Find the record first. Only read its fields in the branch where it exists. Decide separately what to do with a missing score.",
  "The roster handles an empty team, an unknown player and an unplayed match without losing zero points.");

const checkFunction=(expr,rows)=>({expr,rows,keepInputs:true});

workshop(32,"Debug","Keep a running total",[6,22,31],
  "Start the total before the loop. On each pass add the next value to what you already have.",
  'let sum = 0;\nfor (const price of [3, 5]) {\n  sum += price;\n}\nconsole.log(sum);',
  "The running total goes from 0 to 3 to 8. The final log runs once, even for an empty list.",
  "The lab supplies counts, an array of ticket counts. Fix the loop to log their total once. An empty array should give 0.",
  "let total = 0;\nfor (const n of counts) {\n  total = n;\n}\nconsole.log(total);",
  "let total = 0;\nfor (const n of counts) {\n  total += n;\n}\nconsole.log(total);",
  given(["counts"],[[[[2,3,1]],6],[[[]],0],[[[5,0]],5],[[[7]],7]]),
  "Track what total holds just after the second pass. Where did the first count go?",
  "Each step now adds to earlier work. The initial zero handles an empty list.");

workshop(34,"Debug","Send points back to the caller",[6,33],
  "A function can print a message and still give its caller no value. Use return when another calculation needs the result.",
  'function next(n) {\n  return n + 1;\n}\nconst result = next(5);\nconsole.log(result * 2);',
  "The return value is 6. The caller doubles it and displays 12.",
  "Fix award(points) to return the score with two extra points so another function can use it.",
  "function award(points) {\n  console.log(points + 2);\n}","function award(points) {\n  return points + 2;\n}",
  checkFunction("award",[[[4],6],[[0],2],[[-2],0],[[12],14]]),
  "Look at what the caller receives, even if the console already displays the right number.",
  "The caller can now store the new score or pass it to a second calculation.");

workshop(35,"Debug","Pass a rule to map",[22,33,34],
  "An array’s map method calls a function for each entry and collects the returned values. A function passed to another operation is a callback.",
  'function next(n) { return n + 1; }\nconst turns = [2, 5].map(next);\nconsole.log(turns);',
  "map calls next with 2 and then 5. The result is [3,6]. Writing next() would run it immediately with no input.",
  "Repair doubleAll(scores) to return a new array with every score doubled, in order. Keep the original array unchanged.",
  "function double(n) { return n * 2; }\nfunction doubleAll(scores) {\n  return scores.map(double());\n}",
  "function double(n) { return n * 2; }\nfunction doubleAll(scores) {\n  return scores.map(double);\n}",
  checkFunction("doubleAll",[[[[3,1,0]],[6,2,0]],[[[]],[]],[[[-2]],[-4]],[[[2,2]],[4,4]]]),
  "Does map need the rule itself or the result of running the rule right now?",
  "Each score gets a separate call. Repeated values keep their positions.");

workshop(37,"Mixed review","Add a player’s rounds",[28,32,33,34],
  "A loop inside a function can read a list stored in a property. Return after the loop to include every entry.",
  'function size(box) {\n  let sum = 0;\n  for (const n of box.items) sum += n;\n  return sum;\n}\nconsole.log(size({items:[3, 2]}));',
  "The list belongs to the box. Both entries contribute before the function returns 5.",
  "Write total(player). Each player has a rounds array of numbers. Return their sum, or zero if the array is empty. Leave the player unchanged.",
  "","function total(player) {\n  let sum = 0;\n  for (const n of player.rounds) {\n    sum += n;\n  }\n  return sum;\n}",
  checkFunction("total",[[[{rounds:[1,3,5]}],9],[[{rounds:[]}],0],[[{rounds:[4,-2,0]}],2],[[{rounds:[7]}],7]]),
  "Read the rounds property. Would a return inside the loop see the second round?",
  "The result works for any number of rounds, including none.");

workshop(38,"Build","Apply a changing multiplier",[35,36],
  "A callback can read the parameters of its surrounding function. When the arrow is followed by a block in braces, use return inside that block.",
  'function prices(costs, fee) {\n  return costs.map(n => {\n    return n + fee;\n  });\n}\nconsole.log(prices([3, 6], 2));',
  "Both entries use this call’s fee of 2. The new prices are 5 and 8.",
  "Write adjust(scores, factor). Return a new array with each score multiplied by factor. Preserve order and leave scores unchanged.",
  "","function adjust(scores, factor) {\n  return scores.map(n => n * factor);\n}",
  checkFunction("adjust",[[[[3,1],2],[6,2]],[[[3,1],0],[0,0]],[[[],4],[]],[[[-1,2,2],3],[-3,6,6]]]),
  "The multiplier is the second argument. Which value changes on each pass?",
  "Using the supplied factor keeps the rule useful even when the multiplier is zero.");

workshop(39,"Debug","Keep an empty result empty",[21,35,36],
  "The result of a list transformation should still be a list when there are no entries. An empty list differs from a list containing zero.",
  'const rounds = [];\nconst next = rounds.map(n => n + 1);\nconsole.log(next.length);',
  "There are no callback calls. The result is an array of length zero.",
  "Repair labels(scores) so every number becomes a string such as Score 5. Return an empty array for no scores. Leave the input unchanged.",
  'function labels(scores) {\n  if (scores.length === 0) return ["Score 0"];\n  return scores.map(n => "Score " + n);\n}',
  'function labels(scores) {\n  return scores.map(n => "Score " + n);\n}',
  checkFunction("labels",[[[[5,1]],["Score 5","Score 1"]],[[[]],[]],[[[0]],["Score 0"]],[[[-2]],["Score -2"]]]),
  "Compare the number of elements going in with the number coming out.",
  "Every output label has a matching input score. No invented score appears for an empty game.");

workshop(40,"Mini-project","Transform the round scores",[21,32,34,38,39],
  "Separate a calculation from the rule that limits its result. Check the rule on both sides of the boundary.",
  'function available(stock, used) {\n  const left = stock - used;\n  if (left < 0) return 0;\n  return left;\n}\nconsole.log(available(2, 5));',
  "The difference is −3. The first return ends the call with zero. A positive difference would reach the second return.",
  "Write transform(scores, factor, bonus). Return a new array in the original order. Multiply each score by factor, then add bonus. Replace any negative result with zero. Keep duplicates, leave scores unchanged and return [] for an empty array.",
  "","function transform(scores, factor, bonus) {\n  return scores.map(n => {\n    const value = n * factor + bonus;\n    if (value < 0) return 0;\n    return value;\n  });\n}",
  checkFunction("transform",[
    [[[2,4,0],3,1],[7,13,1]],[[[1,3,5],2,-6],[0,0,4]],[[[],2,7],[]],
    [[[-2,2,2],2,5],[1,9,9]],[[[8,0],0,4],[4,4]],[[[5,-3],1,-1],[4,0]]
  ]),"Compute one complete result before deciding whether to replace it. Try a loop with push or a callback that returns one number per item.",
  "The transformation applies the operations in order and preserves the original scores for the next game.");

workshop(42,"Debug","Keep the qualifying scores",[36,41],
  "A test used with map produces a list of decisions. With filter it selects the entries that passed.",
  'const ages = [9, 12, 14];\nconsole.log(ages.map(n => n >= 12));\nconsole.log(ages.filter(n => n >= 12));',
  "The first result is [false,true,true]. The second keeps the two qualifying ages, 12 and 14.",
  "Fix positive(scores) to return only the numbers strictly above zero in their original order. Leave the input unchanged.",
  "function positive(scores) {\n  return scores.map(n => n > 0);\n}","function positive(scores) {\n  return scores.filter(n => n > 0);\n}",
  checkFunction("positive",[[[[0,3,-1,2]],[3,2]],[[[]],[]],[[[-1,0]],[]],[[[4,4]],[4,4]]]),
  "Do you want to keep the decision or keep the score itself?",
  "The returned array contains scores. A value of zero stays out.");

workshop(44,"Debug","Recover from unreadable JSON",[22,33,43],
  "JSON.parse throws an error when the text is malformed. Put the operation that can fail inside try. A thrown error sends control to catch.",
  'function unpack(text) {\n  try {\n    return JSON.parse(text);\n  } catch {\n    return "Unreadable";\n  }\n}\nconsole.log(unpack("?"));',
  "The question mark is invalid JSON. Execution moves to catch and returns Unreadable.",
  "Fix readScores(text). The text is either a JSON array of numbers or malformed JSON. Return the parsed array, or [] if parsing fails.",
  "function readScores(text) {\n  const list = JSON.parse(text);\n  try { return list; } catch { return []; }\n}",
  "function readScores(text) {\n  try {\n    return JSON.parse(text);\n  } catch {\n    return [];\n  }\n}",
  checkFunction("readScores",[[["[2,0]"],[2,0]],[["?"],[]],[["[]"],[]],[["[4,]"],[]],[["[-1]"],[-1]]]),
  "Which line can throw before the starter reaches try?",
  "A damaged message now returns an empty list. Valid scores still arrive as numbers.");

// A local loader models a successful request or a rejected promise, without a network.
function loaderCall(name,text,args=[]) {
  const body=text===null ? '{ throw Error("Offline"); }' : JSON.stringify(text);
  return name+"(async () => "+body+args.map(x=>", "+JSON.stringify(x)).join("")+")";
}
function localFeed(name,cases) {
  return {loader:{name,cases}};
}

workshop(46,"Debug","Catch a rejected request",[34,44,45],
  "A rejected promise becomes an error at the await expression. Await it inside try to give catch a chance to recover.",
  'async function status(load) {\n  try {\n    await load();\n    return "Ready";\n  } catch {\n    return "Offline";\n  }\n}\nconsole.log(await status(async () => "OK"));',
  "The sample passes a local function that succeeds. When a request rejects, the await sends control to catch instead.",
  "Repair points(load). The lab passes a function named load. Call it and return the number it delivers. Return 0 if its promise rejects.",
  "async function points(load) {\n  try { return load(); } catch { return 0; }\n}",
  "async function points(load) {\n  try { return await load(); } catch { return 0; }\n}",
  localFeed("points",[[7,[],7],[0,[],0],[null,[],0],[-2,[],-2]]),
  "Returning a promise immediately lets a later rejection escape the surrounding try. Where should you wait for it?",
  "A rejected request now gives the caller a usable fallback.");

workshop(47,"Mixed review","Pick names at the cutoff",[21,28,36,41,42],
  "Select records before extracting a single property. After a list becomes names, the scores are no longer available.",
  'const stock = [{id:"A", qty:0}, {id:"B", qty:3}];\nconst left = stock.filter(item => item.qty > 0);\nconsole.log(left.map(item => item.id));',
  "Only item B survives the stock check. The last step returns its id in an array.",
  "Write names(team, minimum). Each player has a name and a numeric score. Return the names with scores at least minimum in arrival order. Leave team unchanged.",
  "","function names(team, minimum) {\n  return team.filter(p => p.score >= minimum).map(p => p.name);\n}",
  checkFunction("names",[
    [[[{name:"Bo",score:4},{name:"Jo",score:7}],5],["Jo"]],[[[],0],[]],
    [[[{name:"Z",score:0},{name:"A",score:2}],0],["Z","A"]],[[[{name:"Li",score:4}],5],[]]
  ]),"The comparison needs the whole record. Keep equality at the cutoff.",
  "Filtering before selecting names lets the score decide which names appear.");

workshop(48,"Build","Read a local feed",[43,44,45,46],
  "Loading and parsing can fail separately. Await the text first and then parse it inside the same try block.",
  'async function label(load) {\n  const text = await load();\n  return JSON.parse(text).name;\n}\nconsole.log(await label(async () => \'{"name":"Bay"}\'));',
  "The local loader resolves to JSON text. Only after parsing can the function read Bay from the name property.",
  "Write fetchScores(load). Call load() to get a promise for a JSON array of scores. Return the parsed array. Return [] for a rejected request or malformed JSON.",
  "","async function fetchScores(load) {\n  try {\n    const text = await load();\n    return JSON.parse(text);\n  } catch {\n    return [];\n  }\n}",
  localFeed("fetchScores",[["[4,0]",[],[4,0]],["bad",[],[]],[null,[],[]],["[]",[],[]],["[12]",[],[12]]]),
  "Follow the two steps in order. Can the same catch handle an error in either one?",
  "The caller gets an array even if the loader fails or the message is incomplete.");

workshop(49,"Debug","Check the shape after parsing",[21,43,44],
  "Valid JSON can describe an object, a number or null. Use Array.isArray to check that a value is a list before processing it.",
  'const value = JSON.parse("{}");\nconsole.log(Array.isArray(value));\nconsole.log(Array.isArray([]));',
  "An object is valid JSON but fails the array check. Even an empty array passes.",
  "Repair list(text) to return a parsed JSON array. Return [] for malformed text or any other JSON value, including null.",
  "function list(text) {\n  try { return JSON.parse(text); } catch { return []; }\n}",
  "function list(text) {\n  try {\n    const data = JSON.parse(text);\n    if (Array.isArray(data)) return data;\n    return [];\n  } catch { return []; }\n}",
  checkFunction("list",[[["[3]"],[3]],[["{}"],[]],[["null"],[]],[["7"],[]],[["bad"],[]],[['["A",0]'],["A",0]]]),
  "A successful parse tells you the text is valid. What tells you it is an array?",
  "A valid message with the wrong shape now has the same safe fallback as a broken message.");

workshop(50,"Mini-project","Publish a local results feed",[30,42,47,48,49],
  "Break the job into stages. Load the text, check the data, choose the records and return the requested fields. Decide what the caller receives if a stage fails.",
  'function openGates(rows) {\n  if (Array.isArray(rows)) {\n    return rows.filter(g => g.open).map(g => g.id);\n  }\n  return [];\n}\nconsole.log(openGates([{id:"A", open:true}]));',
  "The guard handles a missing list. On a list of gates the filter keeps open gates and map extracts their ids.",
  "Write results(load, minimum). Await load() for JSON text. A valid feed is an array of players with name and numeric score. Return an array of names scoring at least minimum in feed order, keeping duplicates. Return [] for a rejected request, malformed JSON or a non-array. All array entries are valid players.",
  "","async function results(load, minimum) {\n  try {\n    const team = JSON.parse(await load());\n    if (Array.isArray(team)) {\n      return team.filter(p => p.score >= minimum).map(p => p.name);\n    }\n    return [];\n  } catch {\n    return [];\n  }\n}",
  localFeed("results",[
    ['[{"name":"Jo","score":4},{"name":"Kai","score":8}]',[5],["Kai"]],
    ['[{"name":"Z","score":0},{"name":"A","score":2},{"name":"Z","score":1}]',[0],["Z","A","Z"]],
    ["[]",[4],[]],["[broken",[3],[]],[null,[1],[]],["{}",[1],[]],["null",[2],[]],
    ['[{"name":"Ana Lee","score":5},{"name":"Bo","score":4}]',[5],["Ana Lee"]],
    ['[{"name":"Jo","score":4},{"name":"Kai","score":8}]',[9],[]]
  ]),"Try a working feed first. Check its shape before filtering. Keep the request and parsing inside the error handler.",
  "Your local feed preserves order and equal scores. It also stays usable when a request fails or returns unexpected text.");

// Generate the same example for the practice button and exported program.
// Learner data is always passed as a literal, never as source text.
export function javascriptTrial(spec) {
  const {logCases,rows,expr,loader}=spec;
  if (!logCases && !rows && !loader) return;
  const [reply,params]=loader?.cases[0] ?? [];
  const args=loader ? [reply,...params] : (logCases?.rows ?? rows)[0][0];
  const lines=args.map((x,i)=>loader && i===0 ? String(x) : JSON.stringify(x));
  const label=loader
    ? (params.length ? "Feed text on line 1, minimum on line 2." : "One reply from the local loader.")+" Enter !offline on line 1 to simulate a failure."
    : "One value per line. Keep double quotes around text. "+(logCases ? "Values in order — "+logCases.names.join(", ")+"." : "Use the argument order shown above.");
  function program(src,input=lines,preview=false) {
    if(input.length!==lines.length)throw Error("Use exactly "+lines.length+" input "+(lines.length===1?"line.":"lines."));
    const values=input.map((line,i)=>{
      if(loader && i===0 && line==="!offline")return null;
      if(loader && i===0 && typeof reply==="string")return line;
      try { return JSON.parse(line); }
      catch { throw Error("Check line "+(i+1)+". Use double quotes for text, brackets for arrays and braces for objects."); }
    });
    if(logCases)return logCases.names.map((name,i)=>"const "+name+" = "+JSON.stringify(values[i])+";\n").join("")+src;
    const call=loader ? loaderCall(loader.name,values[0],values.slice(1)) :
      expr+"("+values.map(v=>JSON.stringify(v)).join(", ")+")";
    if(preview)return src+"\n\nconsole.log(await "+call+");";
    return src+"\n\nPromise.resolve("+call+").then(value => console.log(value));\n";
  }
  return {label,lines,program};
}

export function javascriptFoundation(number) {
  return workshops.get(number);
}
