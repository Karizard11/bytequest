// One-based course numbers. The alternating Learn / Practice / Mission lessons
// live in basics.js. These workshops ask for a fresh program or a repair.
const workshops = new Map();
const given = (names, ...pairs) => ({inputPrint:[names, pairs]});
const keyboard = (...rows) => ({stdin:rows});
const calls = (expr, ...rows) => ({expr, rows});
function workshop(number, mode, title, requires, idea, sample, trace,
                  topic, start, answer, spec, hint, success) {
  const guide = {title, idea, sample, trace};
  const l = {lang:"Python"};
  if ([86,87,88,89,90,96,100].includes(number)) l.science="core";
  const task = {l, caption:title, application:true, guide, topic,
    start, answer, spec, hint, why:success};
  workshops.set(number, {mode, requires, guide, task});
}

// Chapter 1 · Write a small program that responds to a visitor.
workshop(4, "Debug", "Put the messages in order", [1,3],
  "When a program runs but says the wrong thing, compare its output with the goal one line at a time.",
  'print("First")\nprint("Next")',
  "First appears at the top. Moving the second instruction above the first would reverse the messages.",
  "Pip hung the dock sign backwards! Display Welcome on the first line and Aboard on the second.",
  'print("Aboard")\nprint("Welcome")', 'print("Welcome")\nprint("Aboard")',
  {output:"Welcome\nAboard"},
  "Read the top line of the target. Which instruction should run first?",
  "Pip can read it! You fixed a logic error by swapping two working lines.");

workshop(7, "Debug", "Follow a changing value", [3,5,6],
  "Assigning another value to a name changes what the next instruction reads. Earlier output stays on the screen.",
  'dock = "East"\nprint(dock)\ndock = "West"\nprint(dock)',
  "The first print reads East. The assignment on line 3 changes dock to West before the next print.",
  "The board should show the original pilot, Jo, followed by the new pilot, Pip. Move one line so both names appear. Read pilot each time.",
  'pilot = "Jo"\npilot = "Pip"\nprint(pilot)\nprint(pilot)',
  'pilot = "Jo"\nprint(pilot)\npilot = "Pip"\nprint(pilot)',
  {output:"Jo\nPip", need:"\\bpilot\\s*="},
  "Find the moment when pilot still holds Jo. Display it before the next assignment.",
  "Each message captured the value at the time you printed it.");

workshop(8, "Write", "Read a visitor’s reply", [1,5],
  "input() reads one line of text. In this game a test supplies the reply, just as a person would type it and press Enter.",
  'port = input()\nprint(port)',
  "If the visitor types Bay, input() supplies the text Bay. No quotes need to be typed. The second line displays Bay.",
  "Read a name with input(). Print the name once on each of two lines. Read only once. Open Try my input to test your own name.",
  "visitor = input()\n", "visitor = input()\nprint(visitor)\nprint(visitor)",
  keyboard([["Sam"],"Sam\nSam"],[["Kai Lee"],"Kai Lee\nKai Lee"],[["Mia"],"Mia\nMia"]),
  "Keep the reply in visitor. You can read the same variable twice.",
  "Your program works for different visitors without changing the code.");

workshop(9, "Debug", "Read a SyntaxError", [1,2,4],
  "A SyntaxError means Python could not read an instruction. Look at the reported line. If the line looks fine, check the end of the line above it.",
  'print("Dock")\nprint("Open")',
  "Each message has two quotes inside a pair of parentheses. Python needs both pairs before it can run the program.",
  "Run the broken sign and read the error. Repair the punctuation so the sign displays Ready.",
  'print("Ready"', 'print("Ready")', {output:"Ready"},
  "Start at the opening parenthesis and point to its partner. Repeat for the quotes.",
  "The message was complete, but the call to print still needed a closing parenthesis.");

workshop(10, "Mini-project", "Build a crew welcome board", [3,5,8,9],
  "A useful program can show fixed labels alongside information that changes. Decide which lines come from the visitor before you start coding.",
  'ship = input()\nprint("Ship")\nprint(ship)',
  "With the reply Dawn, the heading Ship stays the same and the second line shows Dawn.",
  "Read two replies in order, a crew member’s name and their dock. Print four lines in order — Welcome, the name, Dock, then the dock. Keep spaces inside names.",
  "", 'name = input()\ndock = input()\nprint("Welcome")\nprint(name)\nprint("Dock")\nprint(dock)',
  keyboard([["Jo","West"],"Welcome\nJo\nDock\nWest"],[["Ari Patel","Pier 2"],"Welcome\nAri Patel\nDock\nPier 2"],[["Li","East"],"Welcome\nLi\nDock\nEast"]),
  "Store the two replies under different names. Use quotes for the headings and variable names for the replies.",
  "Your board can greet the next crew without any edits. Try a dock name containing a space.");

// Chapter 2 · Convert and format a receipt.
workshop(14, "Write", "Calculate a group fare", [6,11],
  "Separate the fee you pay once from the price you pay for each person.",
  "boxes = 3\nprint(5 + 2 * boxes)",
  "Three boxes cost 6 together. The one delivery fee adds 5, giving 11.",
  "The lab sets riders. Print the fare for one trip. Charge 2 coins once, plus 4 per rider. An empty trip still costs 2.",
  "", "print(2 + riders * 4)", given("riders",[3,14],[0,2],[1,6],[5,22]),
  "Multiply the number of riders by 4 before adding the fixed cost.",
  "An empty trip checks that the fixed charge is paid exactly once.");

workshop(15, "Debug", "Add numbers read as text", [8,11,12],
  "Even when a visitor types digits, input() gives you text. Use int() to turn a whole number written as text into a number you can add.",
  'count = int("07")\nprint(count + 2)',
  "The digits 07 become the number 7. Adding two produces 9. Joining the text instead would give 072.",
  "A ticket kiosk reads the number of tickets already sold. Fix the program so it prints the new total after selling one more.",
  'tickets = input()\nprint(tickets + "1")', "tickets = int(input())\nprint(tickets + 1)",
  keyboard([["12"],"13"],[["0"],"1"],[["009"],"10"]),
  "Both values in the addition should be numbers. Check the type of the reply and of the 1.",
  "You converted the input before doing arithmetic, so 12 became 13.");

workshop(16, "Write", "Clean a name without losing spaces", [8,13],
  "A name can contain several words. Clean the edges and keep the spaces in the middle.",
  'label = "  East Bay  "\nprint(label.strip())',
  "strip() removes the spaces before East and after Bay. The space between the words remains.",
  "Read a name with input(). Remove spaces at either end and print the name in uppercase. Preserve every internal space.",
  "", "print(input().strip().upper())",
  keyboard([["  Jo "],"JO"],[["A b"],"A B"],[[" c  D "],"C  D"]),
  "Clean the reply with strip(). Use upper() on the result.",
  "The same cleaning rule works for one word or a name with several parts.");

workshop(17, "Write", "Print a labelled amount", [10,11,15],
  "Two print() calls put the label and value on separate lines. To keep them on one line, use one print() and put a comma between the label and the value.",
  'bags = 4\nprint("Bags")\nprint(bags)\nprint("Bags", bags)',
  "The first two calls display Bags and 4 on separate lines. The last call displays Bags 4 on one line. Python puts a space where the comma separates the values. The comma itself stays out of the output.",
  "Read the number of boxes delivered and then the number used, one reply per line. Use - to subtract. Print Left followed by the remaining count on the same line.",
  "", 'delivered = int(input())\nused = int(input())\nprint("Left", delivered - used)',
  keyboard([["7","2"],"Left 5"],[["4","4"],"Left 0"],[["12","0"],"Left 12"]),
  "Convert both replies. Subtract used from delivered, then print the label and the difference together.",
  "Your receipt distinguishes zero remaining from zero used.");

workshop(18, "Write", "Group a calculation", [11,14,17],
  "Use parentheses when you need subtraction to happen before multiplication.",
  "packed = 8\nbroken = 2\nprint((packed - broken) * 3)",
  "Six usable boxes remain. Each is worth 3 coins, so the shipment is worth 18.",
  "The lab supplies sold and cancelled. Charge 5 coins for each ticket still sold after cancellations. Print the total charge.",
  "", "print((sold - cancelled) * 5)",
  given("sold, cancelled",[[7,2],25],[[3,3],0],[[1,0],5],[[10,4],30]),
  "Work out the number of tickets first. You can save it in a variable or put it in parentheses.",
  "When every ticket is cancelled, the charge falls to zero.");

workshop(19, "Debug", "Find a TypeError", [12,15,17],
  "A TypeError can mean that two values do not work together. Read the operation that failed and check the type on each side.",
  'text = "8"\nprint(int(text) - 2)',
  "The conversion turns the text into 8 before subtraction. Without it, Python would be asked to subtract a number from text.",
  "Run the broken program. A clerk types a crate count, sometimes with extra spaces or leading zeros. Add a delivery of 3 and print the total.",
  "crates = input()\nprint(crates + 3)", "crates = int(input())\nprint(crates + 3)",
  keyboard([[" 7 "],"10"],[["012"],"15"],[["0"],"3"]),
  "Which side of + is still text? int() accepts a whole number with spaces at its edges.",
  "The typed value became a number, so the addition worked even with leading zeros.");

workshop(20, "Mini-project", "Print a supply receipt", [14,15,16,17,18],
  "Design the receipt on paper first. Give each input a name, calculate the charge, then format the two output lines.",
  'item = " rope "\nquantity = 3\nprint(item.strip().upper())\nprint("Cost", quantity * 2)',
  "This sample prints ROPE and then Cost 6. The item is text, while the quantity participates in arithmetic.",
  "Read three lines — item name, quantity, then price per item. Print the trimmed uppercase name. On the next line print Total followed by the cost, including a single 2-coin packing fee. All amounts are whole numbers.",
  "", 'item = input().strip().upper()\nquantity = int(input())\nprice = int(input())\nprint(item)\nprint("Total", quantity * price + 2)',
  keyboard([[" rope ","3","5"],"ROPE\nTotal 17"],[["Life vest","2","10"],"LIFE VEST\nTotal 22"],[[" map","0","9"],"MAP\nTotal 2"],[["Tea","07","2"],"TEA\nTotal 16"]),
  "Read the three lines in order. Only the last two need int(). The fee is the same for every order.",
  "You combined input, text cleaning and arithmetic. Your receipt also handles zero items.");

// Chapter 3 · Decide who can board.
workshop(24, "Write", "Combine two requirements", [21,22],
  "Use and when two conditions must both be true. One false condition makes the whole decision false.",
  "has_key = True\nlocked = False\nprint(has_key and locked)",
  "The key is available, but locked is False. The combined result is False.",
  "The lab supplies paid and ready as booleans. Print True only when both are true. Print False otherwise.",
  "", "print(paid and ready)", {flags:true},
  "Try four pairs. Which pair should be the only one to produce True?",
  "Your decision handles all four combinations, including a passenger who paid but is still waiting.");

workshop(25, "Write", "Choose one of three fares", [21,22],
  "Use elif for another test after if. Python runs only the first matching branch and skips the rest.",
  'seats = 3\nif seats >= 5:\n    print("Group")\nelif seats >= 1:\n    print("Single")\nelse:\n    print("Full")',
  "Three is below five but at least one. Python picks Single and skips the final alternative.",
  "The lab supplies age. Print Adult for ages 18 and over, Teen for 12 through 17, and Child for younger riders.",
  'if age >= 18:\n    print("Adult")\n', 'if age >= 18:\n    print("Adult")\nelif age >= 12:\n    print("Teen")\nelse:\n    print("Child")',
  given("age",[18,"Adult"],[12,"Teen"],[11,"Child"],[17,"Teen"],[31,"Adult"]),
  "Once the adult test fails, everyone left is younger than 18. Test the lower teen boundary next.",
  "Each rider receives one fare, including riders exactly 12 or 18.");

workshop(26, "Debug", "Guard an empty list", [22,23],
  "IndexError means a position does not exist. Before reading the first item, check whether the list contains anything.",
  'jobs = []\nif len(jobs) > 0:\n    print(jobs[0])\nelse:\n    print("Free")',
  "The length is zero, so the program never asks for position 0. The fallback message is Free.",
  "The lab supplies names in boarding order. Print the first name, or Empty when there are no passengers. Run the starter to find the failing case.",
  "print(names[0])", 'if len(names) > 0:\n    print(names[0])\nelse:\n    print("Empty")',
  given("names",[["Ana","Jo"],"Ana"],[[],"Empty"],[["Lee"],"Lee"]),
  "Move the lookup inside the branch that knows at least one name exists.",
  "The empty queue no longer causes a lookup at a missing position.");

workshop(27, "Write", "Accept either kind of pass", [13,21,24],
  "Use or when either condition is enough. Each side should ask a complete question.",
  'colour = "red"\nprint(colour == "blue" or colour == "red")',
  "The blue test fails, but the red test succeeds. One match makes the whole result True.",
  "Read one pass from input(). Ignore capital letters and outer spaces. Print True for day or week and False for everything else.",
  "", 'ticket = input().strip().lower()\nprint(ticket == "day" or ticket == "week")',
  keyboard([[" DAY "],"True"],[["Week"],"True"],[["month"],"False"],[[""],"False"]),
  "Clean the pass once. Compare it with each allowed word separately.",
  "Your program accepts either valid pass and also rejects an empty reply.");

workshop(28, "Debug", "Make indentation match the rule", [21,22,25],
  "Indentation controls which instructions belong to a branch. A line at the left edge runs regardless of the decision.",
  'closed = True\nif closed:\n    print("Wait")\nprint("End")',
  "End is outside the branch. It appears whether closed is True or False.",
  "The lab sets seats. The gate prints two messages when seats remain. Fix it so positive seats print Board and zero seats print Wait. Show one message only.",
  'if seats > 0:\n    print("Board")\nprint("Wait")', 'if seats > 0:\n    print("Board")\nelse:\n    print("Wait")',
  given("seats",[2,"Board"],[0,"Wait"],[1,"Board"]),
  "Which message is unconditional? Give it its own else branch and indent it.",
  "The branches exclude each other, so the sign never tells someone to board and wait.");

workshop(29, "Debug", "Check the last available seat", [21,22,24],
  "Test a boundary with a value below it, one exactly on it, and one above it. A single missing equals sign can change the middle result.",
  "capacity = 4\nprint(4 < capacity)\nprint(4 <= capacity)",
  "The first test is False. The second allows equality, so a group of four fits exactly.",
  "The lab supplies aboard, party and seats. Print whether the new total fits. A party that fills the last seat should be accepted.",
  "print(aboard + party < seats)", "print(aboard + party <= seats)",
  given("aboard, party, seats",[[3,1,5],"True"],[[3,2,5],"True"],[[3,3,5],"False"],[[0,4,4],"True"]),
  "Compare an exact fit with a party one person too large.",
  "You tested an exact fit as well as spare capacity and overflow.");

workshop(30, "Mini-project", "Build a boarding gate", [15,24,25,27,29],
  "When several rules fail together, decide which message takes priority. Put that check first. Use != to test whether two values differ.",
  'size = 0\nif size <= 0:\n    print("Invalid")\nelif size > 6:\n    print("Too many")\nelse:\n    print("OK")',
  "Zero is invalid. The first branch handles it before the size limit matters.",
  "Read three lines — pass, group size and free seats. Ignore capitals and outer spaces on the pass. Accept day or week. Print Check pass for any other pass. With a valid pass, print Invalid for a group of zero or less, Board if everyone fits, or Wait otherwise.",
  "", 'ticket = input().strip().lower()\ngroup = int(input())\nfree = int(input())\nif ticket != "day" and ticket != "week":\n    print("Check pass")\nelif group <= 0:\n    print("Invalid")\nelif group <= free:\n    print("Board")\nelse:\n    print("Wait")',
  keyboard([[" DAY ","3","3"],"Board"],[["week","4","3"],"Wait"],[["day","0","6"],"Invalid"],[["other","0","0"],"Check pass"],[["week","-2","4"],"Invalid"],[["Week","1","9"],"Board"]),
  "Use != to mean different from. An unknown pass differs from both accepted words. Handle that case before the size checks.",
  "Your gate applies the rules in priority order, even when the pass and the group size are both invalid.");

// Chapter 4 · Process a manifest one row at a time.
workshop(34, "Write", "Split a line into items", [8,13,23,32],
  "split() turns a line of text into a list of words. Without an argument it treats runs of spaces as one separator.",
  'line = "  map   pen "\nitems = line.split()\nprint(len(items))',
  "The list contains map and pen. Repeated spaces add no extra items, so the count is 2.",
  "Read one line of cargo tags with input(). Print the number of tags. An empty or all-space reply contains zero tags.",
  "", "tags = input().split()\nprint(len(tags))",
  keyboard([["A B C"],"3"],[["  X   Y "],"2"],[["    "],"0"],[[""],"0"]),
  "Call split() without an argument so repeated spaces count as one separator. Count the resulting list.",
  "The count depends on words, even when someone adds extra spaces.");

workshop(35, "Debug", "Keep a running total", [11,32],
  "After each step the running total should include every item seen so far. Start it once before the loop.",
  "total = 0\nfor value in [4, 2]:\n    total += value\nprint(total)",
  "The total moves from 0 to 4 to 6. With no values it would stay at zero.",
  "The lab supplies a list called counts. The starter loses earlier crates. Fix the loop so it prints the total once. An empty list totals zero.",
  "total = 0\nfor count in counts:\n    total = count\nprint(total)", "total = 0\nfor count in counts:\n    total += count\nprint(total)",
  given("counts",[[3,2],5],[[],0],[[1,2,4],7],[[5,0],5]),
  "On the second pass, does the assignment use the previous total?",
  "The last crate no longer replaces the accumulated count.");

workshop(36, "Debug", "Visit the final tag", [23,32,33],
  "When a list has three items, its positions are 0, 1 and 2. A range ending at 3 already stops before 3.",
  'tags = ["B", "C"]\nfor i in range(len(tags)):\n    print(tags[i])',
  "The length is 2. The range supplies positions 0 and 1, so both tags appear.",
  "The lab supplies tags. Print every tag on a separate line. A single tag must appear once. An empty list prints nothing.",
  "for i in range(len(tags) - 1):\n    print(tags[i])", "for tag in tags:\n    print(tag)",
  given("tags",[["A","B"],"A\nB"],[[],""],[["C"],"C"],[["X","X","Y"],"X\nX\nY"]),
  "You can change the stopping number, or loop over the tags directly.",
  "Your loop visits the last item, even when it is also the first.");

workshop(37, "Write", "Count only matching readings", [22,29,32,35],
  "Put an if inside a loop to decide whether each item counts. A counter increases by one per match.",
  "count = 0\nfor age in [9, 12, 16]:\n    if age >= 12:\n        count += 1\nprint(count)",
  "The loop visits three ages. Only 12 and 16 qualify, so the counter ends at 2.",
  "The lab supplies readings. Print how many readings are at least 10. Include exactly 10. Print zero if none qualify.",
  "", "count = 0\nfor value in readings:\n    if value >= 10:\n        count += 1\nprint(count)",
  given("readings",[[9,10,11],2],[[],0],[[0,4],0],[[10,10],2],[[16],1]),
  "Use a counter, not a sum of the values. Indent the update inside the condition.",
  "Each qualifying reading adds one, whatever its size.");

workshop(38, "Write", "Build a filtered list", [22,31,32,37],
  "Collect matching items in a new list. The separator in a call to join() goes between the collected strings.",
  'kept = []\nfor name in ["Jo", "Al", "Kai"]:\n    if len(name) > 2:\n        kept.append(name)\nprint(", ".join(kept))',
  "Only Kai is long enough. A single item needs no separator. With two items a comma and a space would go between them.",
  "The lab supplies tags. Collect every tag except HOLD in order. Print them separated by one space. If none remain, print a blank line.",
  "", 'ready = []\nfor tag in tags:\n    if tag != "HOLD":\n        ready.append(tag)\nprint(" ".join(ready))',
  {...given("tags",[["A","HOLD","B"],"A B"],[["HOLD"],""],[["X","X"],"X X"],[[],""]), blankLine:true},
  "Start an empty list before the loop. Use != to skip HOLD. Join the list after the loop.",
  "Your manifest keeps the original order and repeated tags.");

workshop(39, "Debug", "Handle a blank manifest", [13,26,31,34],
  "An index of -1 selects the final item. Even a negative index needs at least one item.",
  'items = ["A", "B", "C"]\nprint(items[-1])',
  "The last tag is C. Removing it would make B the last tag.",
  "Read a space-separated manifest. Print its final tag, or Empty if there are no tags. Run the starter on the blank case.",
  "tags = input().split()\nprint(tags[-1])", 'tags = input().split()\nif len(tags) > 0:\n    print(tags[-1])\nelse:\n    print("Empty")',
  keyboard([["A B"],"B"],[[""],"Empty"],[[" Solo "],"Solo"],[["  "],"Empty"]),
  "Check the length before reading position -1. A line of spaces also splits into an empty list.",
  "The final lookup is safe for empty and single-item manifests.");

workshop(40, "Mini-project", "Write a cargo summary", [15,17,34,35,37],
  "One pass can answer two questions. Keep a separate running value for each question.",
  "count = 0\ntotal = 0\nfor value in [2, 0, 4]:\n    if value > 0:\n        count += 1\n        total += value\nprint(count, total)",
  "The two positive entries add up to 6. The program prints 2 and 6 on one line.",
  "Read one line of whole-number weights separated by spaces. Load only weights from 1 through 10 inclusive. Print Loaded and the number accepted, then Weight and their total on a new line. A blank manifest gives two zeros.",
  "", 'count = 0\ntotal = 0\nfor text in input().split():\n    weight = int(text)\n    if weight >= 1 and weight <= 10:\n        count += 1\n        total += weight\nprint("Loaded", count)\nprint("Weight", total)',
  keyboard([["2 10 11 0"],"Loaded 2\nWeight 12"],[[""],"Loaded 0\nWeight 0"],[["-1 1 10"],"Loaded 2\nWeight 11"],[[" 3  3 3 "],"Loaded 3\nWeight 9"],[["12 19"],"Loaded 0\nWeight 0"]),
  "Each word starts as text. Convert it inside the loop. Only update both counters when a weight fits. Print after the loop.",
  "Your summary distinguishes the number of accepted crates from their combined weight.");

// Chapter 5 · Give other programs a result they can use.
workshop(42, "Debug", "Move every crate", [29,35,41],
  "A loop should leave its counters in a sensible state even if it never runs. Follow both counters through one pass.",
  "left = 2\npacked = 3\nwhile left > 0:\n    left -= 1\n    packed += 1\nprint(left, packed)",
  "The pair changes from 2 and 3 to 1 and 4, then 0 and 5. The sum stays at five.",
  "The lab supplies waiting and loaded. Repair the loop so every waiting crate moves aboard. Print the final waiting and loaded counts on one line.",
  "while waiting > 1:\n    waiting -= 1\n    loaded += 1\nprint(waiting, loaded)",
  "while waiting > 0:\n    waiting -= 1\n    loaded += 1\nprint(waiting, loaded)",
  given("waiting, loaded",[[3,2],"0 5"],[[0,4],"0 4"],[[1,6],"0 7"],[[5,3],"0 8"]),
  "When exactly one crate remains, should the loop run again?",
  "The last crate moves, and a boat with no waiting crates stays unchanged.");

workshop(44, "Write", "Read an incomplete cargo record", [11,43],
  "A record may contain some keys and omit others. Choose a default that makes sense for the calculation.",
  'locker = {"red": 2}\nprint(locker.get("blue", 0) + locker.get("red", 0))',
  "There is no blue entry. Using zero for it leaves the two red items in the total.",
  "The lab supplies a dictionary called boat. Print the total number of crates in bow and stern. Count each missing key as zero. Ignore other keys.",
  "", 'print(boat.get("bow", 0) + boat.get("stern", 0))',
  given("boat",[{bow:3,stern:4},7],[{bow:5},5],[{stern:8,fuel:6},8],[{},0]),
  "Look up each key separately with get. Add the two numbers you retrieve.",
  "Each hold can be absent independently. Your calculation also handles an empty record.");

workshop(46, "Debug", "Send a result back to the caller", [11,45],
  "A caller can save, compare or display the value it receives. Printing inside a function only writes to the screen.",
  "def area(width, height):\n    return width * height\n\nspace = area(2, 3)\nprint(space + 1)",
  "The caller receives 6, adds one and displays 7. Without return it would receive None.",
  "Repair unload(bow, stern) so another program can use the combined crate count. The checks call the function for you.",
  "def unload(bow, stern):\n    print(bow + stern)", "def unload(bow, stern):\n    return bow + stern",
  calls("unload",[[3,2],5],[[0,4],4],[[7,0],7],[[2,8],10]),
  "If the console shows a number but the check receives None, look at how the result leaves the function.",
  "The caller can reuse the sum in its next calculation.");

workshop(47, "Write", "Make a reusable name cleaner", [13,16,45,46],
  "A function can receive text directly from its caller. Its parameter already holds the text when the body starts.",
  "def signal(text):\n    return text.strip().lower()\n\nprint(signal('  GO '))",
  "The argument contains spaces and capitals. The caller receives go.",
  "Define badge(name). Return the name in uppercase without outer spaces. Keep spaces inside the name. The caller supplies name directly.",
  "", "def badge(name):\n    return name.strip().upper()",
  calls("badge",[["  Jo "],"JO"],[["Kai  Lee"],"KAI  LEE"],[["  "],""],[["pip"],"PIP"]),
  "Start with def and end the first line with a colon. Apply the two string methods to the parameter.",
  "The same function now cleans names from a keyboard or a saved record.");

workshop(48, "Write", "Decide whether a crate fits", [24,29,40,46],
  "A comparison produces a boolean. Returning it lets the caller choose what to do with the decision.",
  "def in_range(age, minimum):\n    return age >= minimum\n\nprint(in_range(8, 8))",
  "The two arguments are equal, so the function returns True.",
  "Define fits(weight, limit). Return True for a positive weight up to and including the limit. Return False otherwise. The limit changes between calls.",
  "", "def fits(weight, limit):\n    return weight > 0 and weight <= limit",
  calls("fits",[[4,6],true],[[6,6],true],[[7,6],false],[[0,6],false],[[-1,2],false],[[4,3],false]),
  "Compare the weight with zero and with the supplied limit. Both conditions must hold.",
  "Your decision handles both boundaries and adapts to a different boat.");

workshop(49, "Debug", "Find an early return", [32,35,37,45],
  "A return ends the entire call immediately. Inside a loop that can leave items unvisited.",
  "def count_empty(boxes):\n    count = 0\n    for size in boxes:\n        if size == 0:\n            count += 1\n    return count\n\nprint(count_empty([0, 2, 0]))",
  "Both zeros count because the final line of the function runs after the loop. With no boxes it still returns zero.",
  "Repair total_weight(weights) to return the sum of all positive weights. An empty list should give zero. Try the starter with several weights.",
  "def total_weight(weights):\n    total = 0\n    for weight in weights:\n        if weight > 0:\n            total += weight\n        return total",
  "def total_weight(weights):\n    total = 0\n    for weight in weights:\n        if weight > 0:\n            total += weight\n    return total",
  calls("total_weight",[[[3]],3],[[[2,4,-1]],6],[[[]],0],[[[0,-2,8]],8]),
  "Line up return with the instruction that starts the loop. Keep it inside the function.",
  "Your function now finishes its work even when the first weight is zero or there are no weights.");

workshop(50, "Mini-project", "Build a ferry manifest", [38,40,44,48,49],
  "Combine a loop, a decision and a list in a function. Plan what goes into the list and when it is ready to hand back.",
  'def open_ports(ports):\n    names = []\n    for port in ports:\n        if port.get("open", False):\n            names.append(port["name"])\n    return names\n\nprint(open_ports([{"name": "Bay", "open": True}]))',
  "Each port is a dictionary. The function checks its open flag and collects its name. A port without a flag is skipped.",
  "Define manifest(crates, limit). Each crate is a dictionary with a tag and sometimes a weight. Return a list of tags for weights greater than zero and no greater than limit. Skip missing weights. Keep the order and any repeats. Return an empty list if nothing fits.",
  "", 'def manifest(crates, limit):\n    tags = []\n    for crate in crates:\n        weight = crate.get("weight", 0)\n        if weight > 0 and weight <= limit:\n            tags.append(crate["tag"])\n    return tags',
  calls("manifest",[[[{tag:"A",weight:3},{tag:"B",weight:5}],3],["A"]],[[[],5],[]],
    [[[{tag:"C"},{tag:"D",weight:0},{tag:"E",weight:-1}],8],[]],
    [[[{tag:"Z",weight:2},{tag:"A",weight:1},{tag:"Z",weight:2}],4],["Z","A","Z"]],
    [[[{tag:"A",weight:3},{tag:"B",weight:5}],5],["A","B"]]),
  "Start with an empty list. Treat a missing weight as zero. Append just the tag when a crate passes both tests. Return after the loop.",
  "You turned the boarding rule into a reusable filter that handles incomplete records and changing limits.");

// Chapters 6–10. Each single-argument case is [input, expected result].
const examples=(expr,...pairs)=>calls(expr,...pairs.map(([input,want])=>[[input],want]));
const checks=(...probes)=>({probes});

// Chapter 6 · Accept the sound records even when one line is broken.
workshop(54,"Debug","Filter the cargo weights",[48,51],
  "A list comprehension visits every item. The expression before for says what to keep. A final if decides which items qualify.",
  "sizes = [2, 0, 4]\nprint([n * 2 for n in sizes if n > 0])",
  "The zero fails the test. Doubling the remaining values gives [4, 8] in the original order.",
  "Fix valid(weights) to return only positive weights in their original order. Keep repeated weights.",
  "def valid(weights):\n    return [n for n in weights if n >= 0]",
  "def valid(weights):\n    return [n for n in weights if n > 0]",
  examples("valid",[[3,0,-2,3],[3,3]],[[0],[]],[[],[]],[[7,2],[7,2]]),
  "Check the boundary between an empty crate and a positive weight.",
  "The filter drops zero without removing duplicate readings.");

workshop(55,"Write","Separate missing data from zero",[45,52],
  "None represents a missing value. A caller can distinguish it from the integer zero with is None.",
  'value = None\nif value is None:\n    print("Missing")\nzero = 0\nprint(zero is None)',
  "The first line of output is Missing. The second is False because zero is a number.",
  "Define reading(text). Return int(text) for valid whole numbers and None for invalid text. Catch ValueError specifically.",
  "","def reading(text):\n    try:\n        return int(text)\n    except ValueError:\n        return None",
  {...examples("reading",["12",12],["bad",null],["0",0],[" -3 ",-3],["",null],["1.5",null]),need:"except\\s+ValueError\\s*:"},
  "Keep the conversion inside try. A failed conversion must look different from a real zero.",
  "The caller can now decide what to do with a missing reading.");

workshop(56,"Write","Give each crate its own record",[53],
  "Two objects made from the same class can hold different values. Store each field on the instance that receives the call.",
  'class Stop:\n    def __init__(self, name):\n        self.name = name\n\na = Stop("Bay")\nb = Stop("Hill")\nprint(a.name, b.name)',
  "The second call creates another stop. The first stop still remembers Bay.",
  "Define class Cargo. Cargo(tag, weight) must store the supplied values as .tag and .weight on each instance. Creating a second crate must leave the first intact.",
  "","class Cargo:\n    def __init__(self, tag, weight):\n        self.tag = tag\n        self.weight = weight",
  checks(["a.tag","Bay",'a = Cargo("Bay", 4)\nb = Cargo("Q", 0)'],["b.weight",0],["a.weight",4],["b.tag","Q"],['Cargo("Z", 11).weight',11]),
  "Which first parameter tells the constructor where to store the fields?",
  "The checks created several crates and read them in a different order.");

workshop(57,"Mixed review","Read a two-part label",[34,47,52],
  "split() without an argument treats runs of spaces as one separator. Check the number of parts before looking up a position.",
  'parts = "  Dock   7 ".split()\nif len(parts) == 2:\n    print(parts[0], parts[1])',
  "The extra spaces disappear. Dock is at index 0 and the text 7 is at index 1.",
  "Define label(line). For exactly two whitespace-separated words return the first word in uppercase. Otherwise return None.",
  "",'def label(line):\n    parts = line.split()\n    if len(parts) == 2:\n        return parts[0].upper()\n    return None',
  examples("label",["  bay   4 ","BAY"],["dock",null],["",null],["jet 2 kg",null],["a\t5","A"]),
  "Test the number of words before accessing the first one.",
  "The label check handles empty and crowded lines before trying to use them.");

workshop(58,"Debug","Keep importing after a bad row",[32,49,52,55],
  "continue skips the rest of one pass through a loop. A return would end the entire function.",
  'for tag in ["A", "", "B"]:\n    if tag == "":\n        continue\n    print(tag)',
  "The empty tag produces no output. The loop still visits B after it.",
  "Repair total(rows). Sum all integer strings, including negatives. Ignore malformed entries and keep going.",
  "def total(rows):\n    result = 0\n    for row in rows:\n        try:\n            result += int(row)\n        except ValueError:\n            return result\n    return result",
  "def total(rows):\n    result = 0\n    for row in rows:\n        try:\n            result += int(row)\n        except ValueError:\n            continue\n    return result",
  examples("total",[["2","oops","5"],7],[[""," -4 ","10"],6],[[],0],[["bad"],0]),
  "Which statement should skip only the damaged row?",
  "Valid numbers after a damaged row still count.");

workshop(59,"Write","Validate one cargo line",[54,55,57],
  "Separate the shape of a record from the type of each field. A line can have two words and still contain a bad number.",
  'fields = "quay 03".split()\nprint([fields[0].upper(), int(fields[1])])',
  "The first field becomes QUAY. The second becomes the number 3, so later code can compare it with a limit.",
  "Write parse_cargo(line). A valid line has a one-word tag and a positive integer weight separated by whitespace. Return [uppercase tag, weight] or None for any invalid line.",
  "","def parse_cargo(line):\n    parts = line.split()\n    if len(parts) != 2:\n        return None\n    try:\n        weight = int(parts[1])\n    except ValueError:\n        return None\n    if weight > 0:\n        return [parts[0].upper(), weight]\n    return None",
  examples("parse_cargo",["dock 03",["DOCK",3]],["A ?",null],["",null],["q 0",null],["a 4 kg",null],[" b  -2 ",null],["X\t7",["X",7]]),
  "Check the field count before converting the second field. Then decide whether the number qualifies.",
  "A valid result contains both the cleaned label and a usable number.");

workshop(60,"Mini-project","Import a cargo manifest",[50,54,58,59],
  "Keep validation inside the loop so that one damaged entry cannot discard the rest of the shipment.",
  'def open_stops(rows):\n    result = []\n    for row in rows:\n        if len(row) != 2:\n            continue\n        if row[1] == "open":\n            result.append(row[0])\n    return result\n\nprint(open_stops([["Bay"], ["Jet", "open"]]))',
  "The incomplete row is skipped. The function returns a list containing Jet.",
  "Write cargo(lines, limit). Each string should have one tag and one integer weight separated by whitespace. Return [uppercase tag, weight] pairs in order for weights above zero up to and including limit. Keep repeats. Skip malformed lines and keep processing.",
  "","def cargo(lines, limit):\n    result = []\n    for line in lines:\n        parts = line.split()\n        if len(parts) != 2:\n            continue\n        try:\n            weight = int(parts[1])\n        except ValueError:\n            continue\n        if 0 < weight <= limit:\n            result.append([parts[0].upper(), weight])\n    return result",
  calls("cargo",[[["a 4","bad","b 2"],4],[["A",4],["B",2]]],[[[],5],[]],
    [[["x 0","y -2","q 6"],5],[]],[[["  bay   03 ","","BAY 3"],3],[["BAY",3],["BAY",3]]],
    [[["a ?","b 5 kg","c 1.5","d\t1"],2],[["D",1]]],[[["a 4","b 2"],2],[["B",2]]]),
  "Try a line with too many words, a bad number, then a valid line. Which checks must run before appending?",
  "The manifest survives broken lines and a changed weight limit without losing order or repeated tags.");

// Chapter 7 · Test changes of state and recover a previous balance.
workshop(64,"Debug","Keep stock on the right instance",[53,61],
  "A method can read its arguments and change a field on self. Assigning to a local name only changes that local name.",
  "class Meter:\n    def __init__(self, n):\n        self.n = n\n    def tick(self):\n        self.n += 1\n\nm = Meter(3)\nm.tick()\nprint(m.n)",
  "The object keeps the update after tick finishes. Reading m.n now gives 4.",
  "Repair Store.add(amount). Update this store’s stock and return its new balance. Separate stores must stay independent.",
  "class Store:\n    def __init__(self, stock):\n        self.stock = stock\n    def add(self, amount):\n        stock = self.stock + amount\n        return stock",
  "class Store:\n    def __init__(self, stock):\n        self.stock = stock\n    def add(self, amount):\n        self.stock += amount\n        return self.stock",
  checks(["a.add(2)",5,"a = Store(3)\nb = Store(8)"],["a.stock",5],["a.add(1)",6],["b.stock",8],["b.add(2)",10],["a.stock",6]),
  "Check what remains on self after the first call returns.",
  "The new balance survives the call and stays with the correct store.");

workshop(65,"Write","Test both sides of a boundary",[48,52],
  "An assert statement raises AssertionError when its condition is false. Use it in tests to catch a wrong assumption.",
  'def check_age(age):\n    assert age >= 0\n\ncheck_age(0)\nprint("Passed")',
  "Zero satisfies the rule and execution reaches Passed. A negative age would stop the test.",
  "Write verify(stock, amount) with an assertion. Accept withdrawals from zero through stock inclusive and return None. Raise AssertionError for negative amounts or amounts above stock. The lab checks that each invalid call raises the error.",
  "","def verify(stock, amount):\n    assert 0 <= amount <= stock",
  {...checks(["verify(5, 0) is None",true],["verify(5, 5) is None",true],["verify(9, 2) is None",true],
    ...[[5,6],[3,-1],[0,1]].map(([s,n])=>["caught",true,"caught = False\ntry:\n    verify("+s+", "+n+")\nexcept AssertionError:\n    caught = True"])),need:"\\bassert\\s*[(\\s]"},
  "Test both boundaries in the assertion. A valid call can finish without an explicit return.",
  "The test accepts exact stock and rejects requests on either side of the valid range.");

workshop(66,"Write","Keep a separate history",[31,63],
  "Assigning a list to another name shares it. A full slice creates a separate list, which can grow without changing the original.",
  "past = [6, 4]\ncopy = past[:]\ncopy.append(2)\nprint(past, copy)",
  "The first list still holds 6 and 4. Only the second list contains 2.",
  "Write record(history, value). Return a new list containing every earlier balance followed by value. Leave history unchanged.",
  "","def record(history, value):\n    updated = history[:]\n    updated.append(value)\n    return updated",
  checks(["record(old, 3)",[7,4,3],"old = [7, 4]"],["old",[7,4]],["record([], 0)",[0]],["record(old, 4)",[7,4,4]],["old",[7,4]]),
  "If two names refer to one list, appending through either name changes both views.",
  "The caller can keep the original snapshot for an undo.");

workshop(67,"Mixed review","Count stock by shelf",[44,50,62],
  "A dictionary can track a separate total for each key. Read the previous value before replacing it.",
  'totals = {}\nfor tag in ["A", "B", "A"]:\n    totals[tag] = totals.get(tag, 0) + 1\nprint(totals["A"])',
  "The second visit to A finds the previous count of one. B has its own entry.",
  "Define stock_by_tag(rows). Each row is [tag, count]. Return a dictionary of summed counts per tag. Retain tags with a total of zero.",
  "","def stock_by_tag(rows):\n    totals = {}\n    for tag, count in rows:\n        totals[tag] = totals.get(tag, 0) + count\n    return totals",
  examples("stock_by_tag",[[["A",3],["B",1],["A",2]],{A:5,B:1}],[[],{}],[[["K",0]],{K:0}],[[["X",4],["X",-4]],{X:0}]),
  "A repeated tag contributes its count to the value already stored under that tag.",
  "Counts accumulate separately and a zero total is still recorded.");

workshop(68,"Debug","Undo the latest change",[61,63,66],
  "pop() removes and returns the last item. An undo history needs at least one remaining entry to represent the starting state.",
  "past = [8, 5, 2]\nremoved = past.pop()\nprint(removed, past[-1])",
  "The latest value 2 is removed. The new last value is 5.",
  "Fix Ledger.undo(). The history starts with the original stock. Undo the most recent addition and return the restored stock. Repeated undo must stop at the starting value.",
  "class Ledger:\n    def __init__(self, start):\n        self.history = [start]\n    def add(self, n):\n        self.history.append(self.history[-1] + n)\n    def undo(self):\n        return self.history.pop()",
  "class Ledger:\n    def __init__(self, start):\n        self.history = [start]\n    def add(self, n):\n        self.history.append(self.history[-1] + n)\n    def undo(self):\n        if len(self.history) > 1:\n            self.history.pop()\n        return self.history[-1]",
  checks(["book.undo()",8,"book = Ledger(5)\nbook.add(3)\nbook.add(2)"],["book.undo()",5],["book.undo()",5],["book.undo()",5,"book.add(1)"],["Ledger(0).undo()",0]),
  "The removed value and the restored value are different. Which should the caller see?",
  "Undo now preserves the original entry even after extra requests.");

workshop(69,"Write","Refuse an impossible removal",[61,64,65],
  "Check the amount before changing state. An invalid request should leave the last valid balance available.",
  "balance = 6\nrequest = 9\nif 0 <= request <= balance:\n    balance -= request\nprint(balance)",
  "Nine is too much. The balance stays at six.",
  "Define Store(stock) with a stock field and a take(amount) method. Subtract only amounts between zero and the remaining stock inclusive. Always return the remaining stock.",
  "","class Store:\n    def __init__(self, stock):\n        self.stock = stock\n    def take(self, amount):\n        if 0 <= amount <= self.stock:\n            self.stock -= amount\n        return self.stock",
  checks(["s.take(2)",3,"s = Store(5)"],["s.take(4)",3],["s.take(-1)",3],["s.take(3)",0],["s.stock",0],["Store(8).take(0)",8]),
  "The second request sees the result of the first. Check both limits before subtraction.",
  "The same store can now handle a series of valid and refused requests.");

workshop(70,"Mini-project","Replay stock changes with undo",[58,65,68,69],
  "A history records accepted changes. An undo removes the latest accepted state. Decide what to do when there is nothing to undo.",
  'past = [7, 9]\nfor action in ["undo", "undo"]:\n    if action == "undo" and len(past) > 1:\n        past.pop()\nprint(past[-1])',
  "The first undo restores seven. The second leaves the starting entry untouched.",
  'Write balance(start, changes). An integer adds to the current stock and a negative integer removes stock. Ignore changes that would make stock negative. Store every accepted change, including zero. The string "undo" reverses the last accepted change if one exists. Return the final stock.',
  "",'def balance(start, changes):\n    history = [start]\n    for change in changes:\n        if change == "undo":\n            if len(history) > 1:\n                history.pop()\n        else:\n            value = history[-1] + change\n            if value >= 0:\n                history.append(value)\n    return history[-1]',
  calls("balance",[[5,[3,-2,"undo"]],8],[[0,[]],0],[[7,[-7]],0],[[4,[2,-9,"undo"]],4],
    [[5,["undo",1,0,"undo"]],6],[[3,[4,-1,"undo","undo","undo"]],3],[[10,[-8,"undo",-4]],6]),
  "Use the last entry as current stock. A refused change must never occupy a history slot.",
  "Your ledger can recover from repeated undo and refuses invalid withdrawals.");

// Chapter 8 · Trace duplicates back to their source rows.
workshop(74,"Debug","Select the right column",[31,44,72],
  "Index a nested list once for the row and again for the value within that row. Both indices start at zero.",
  'bins = [["A", 5], ["B", 9]]\nprint(bins[1][0])',
  "The first lookup selects the second row. Position zero within that row holds B.",
  "Fix first_count(rows). Each row is [tag, count]. Return the first row’s count, or None if there are no rows.",
  "def first_count(rows):\n    if rows:\n        return rows[0][0]",
  "def first_count(rows):\n    if rows:\n        return rows[0][1]\n    return None",
  examples("first_count",[[["A",4],["B",8]],4],[[["X",0]],0],[[],null],[[["Q",3]],3]),
  "Draw one row and mark the two positions. Which one holds the count?",
  "The function distinguishes a missing row from a row containing zero.");

workshop(75,"Write","Pair tags with counts",[38,72,74],
  "zip walks two sequences together and stops when either runs out. A loop can unpack each pair into two names.",
  'for place, n in zip(["Bay", "Dock"], [4]):\n    print(place, n)',
  "Only Bay has a matching number. Dock produces no incomplete pair.",
  "Define pair(tags, counts). Return a list of [tag, count] lists in order. Stop at the shorter input.",
  "","def pair(tags, counts):\n    return [[tag, n] for tag, n in zip(tags, counts)]",
  calls("pair",[[["A","B"],[4]],[["A",4]]],[[["B"],[0,5]],[["B",0]]],[[[],[2]],[]],[[["L","L"],[1,2]],[["L",1],["L",2]]]),
  "Two names in the loop header can read both elements of each pair.",
  "Unpaired values drop out while complete pairs stay in order.");

workshop(76,"Write","Sum only populated shelves",[35,54,74],
  "sum adds the values in a collection. A nonempty list can contain nothing but zeros and still represent a real shelf.",
  "rows = [[], [0], [2, 4]]\nprint([len(row) for row in rows if row])",
  "Only the empty row is skipped. The two other rows have lengths one and two.",
  "Write shelf_totals(rows). Return the sum of each nonempty list of numbers, in order. Skip empty rows and keep real zero totals.",
  "","def shelf_totals(rows):\n    return [sum(row) for row in rows if row]",
  examples("shelf_totals",[[[2,4],[],[0]],[6,0]],[[[],[]],[]],[[],[]],[[[1,-1],[5]],[0,5]]),
  "Decide whether to include a row before adding its numbers.",
  "The report preserves zero totals without creating a value for an empty shelf.");

workshop(77,"Mixed review","Keep the first row number",[47,62,72,73],
  "Assigning the same key again replaces its old value. Check membership first if the earliest entry matters.",
  'seen = {}\nfor n, tag in enumerate(["B", "A", "B"], 1):\n    if tag not in seen:\n        seen[tag] = n\nprint(seen["B"])',
  "B first appears on row 1. The membership test protects that number on row 3.",
  "Define first_rows(tags). Trim spaces and uppercase each tag. Ignore blanks. Return a dictionary mapping each cleaned tag to its first row number, counting from 1 in the original list.",
  "","def first_rows(tags):\n    seen = {}\n    for n, raw in enumerate(tags, 1):\n        tag = raw.strip().upper()\n        if tag and tag not in seen:\n            seen[tag] = n\n    return seen",
  examples("first_rows",[[" a ","B","A"],{A:1,B:2}],[["","q"," q "],{Q:2}],[[],{}],[[" "," A"," b "],{A:2,B:3}]),
  "Number rows before skipping blanks. Only create a key on the first visit.",
  "The row numbers now point back to the original list, even across blanks.");

workshop(78,"Debug","Avoid sharing a list across tags",[66,72,77],
  "When two keys point to one list, appending through either key changes the same list. Create a fresh list for each new key.",
  'visits = {"A": [], "B": []}\nvisits["A"].append(1)\nprint(visits["B"])',
  "B still has an empty list. Each pair of brackets created a separate list.",
  "Fix positions(tags). Return a dictionary of all one-based row numbers for each tag as written. Every tag needs its own list.",
  "def positions(tags):\n    result = {}\n    shared = []\n    for n, tag in enumerate(tags, 1):\n        if tag not in result:\n            result[tag] = shared\n        result[tag].append(n)\n    return result",
  "def positions(tags):\n    result = {}\n    for n, tag in enumerate(tags, 1):\n        if tag not in result:\n            result[tag] = []\n        result[tag].append(n)\n    return result",
  examples("positions",[["A","B","A"],{A:[1,3],B:[2]}],[[],{}],[["X","X"],{X:[1,2]}],[["a","A"],{a:[1],A:[2]}]),
  "How many lists does the starter actually create? Move list creation to the moment a new tag appears.",
  "Every key now has its own history.");

workshop(79,"Write","Report each repeat once",[62,72,77],
  "A set supports quick membership checks. A separate list can preserve the exact order in which events occurred.",
  'seen = set()\nfor tag in ["A", "A", "B"]:\n    print(tag in seen)\n    seen.add(tag)',
  "The first A is new. The next A has been seen. B is still new.",
  "Write repeats(tags). Return each repeated tag once, in the order of its second appearance. Compare the given strings exactly.",
  "","def repeats(tags):\n    seen = set()\n    result = []\n    for tag in tags:\n        if tag in seen and tag not in result:\n            result.append(tag)\n        seen.add(tag)\n    return result",
  examples("repeats",[["A","B","B","A"],["B","A"]],[["Q","Q","Q"],["Q"]],[[],[]],[["x","X"],[]]),
  "A tag can be seen already without having been reported yet.",
  "The order follows the discovery of each duplicate, even when a tag occurs three times.");

workshop(80,"Mini-project","Trace duplicate tags to their first row",[47,72,77,78,79],
  "A useful duplicate report includes the original location and each later location. Keep the index separate from the list of findings.",
  'first = {"A": 2}\nissues = []\nif "A" in first:\n    issues.append(["A", first["A"], 5])\nprint(issues)\nprint(all([first["A"] > 0, first["A"] < 5]))',
  "The new finding points from row 5 back to row 2. The index still remembers the first row. all gives True only when every check passes. Row 2 is both positive and earlier than row 5.",
  "Write duplicates(tags). Trim spaces and uppercase tags. Skip blanks but count their rows. For every repeat return a [cleaned tag, first row, current row] entry, ordered by current row. Row numbers start at 1. A third occurrence still points to the first.",
  "","def duplicates(tags):\n    first = {}\n    issues = []\n    for n, raw in enumerate(tags, 1):\n        tag = raw.strip().upper()\n        if not tag:\n            continue\n        if tag in first:\n            issues.append([tag, first[tag], n])\n        else:\n            first[tag] = n\n    return issues",
  examples("duplicates",[["A","B","A"],[["A",1,3]]],[[],[]],[[" q ","Q","q"],[["Q",1,2],["Q",1,3]]],
    [["","x"," ", " X "],[["X",2,4]]],[["Y","Z","z","Y"],[["Z",2,3],["Y",1,4]]],[["A","B","C"],[]]),
  "Give each row its number before cleaning the tag. Save a first location only once.",
  "The report can locate every repeated entry without losing the original row.");

// Chapter 9 · Read local files and prepare a dispatch CSV.
workshop(84,"Debug","Read one item at a time",[32,45,81],
  "An iterator remembers where it is. next takes a single item. list collects what is still available.",
  "items = iter([4, 8, 9])\nprint(next(items))\nprint(list(items))",
  "The first call consumes 4. Only 8 and 9 remain for the second line.",
  "Repair stream(rows). Return an iterator that supplies the original entries one by one. A caller must be able to use next and then collect the rest.",
  "def stream(rows):\n    return [row for row in rows]",
  "def stream(rows):\n    return iter(rows)",
  checks(["next(it)",3,"it = stream([3, 7, 2])"],["next(it)",7],["list(it)",[2]],["list(stream([]))",[]],["next(stream([0]))",0]),
  "Creating a list and creating an iterator over it are separate operations.",
  "Different calls now pick up where the last read ended.");

workshop(85,"Write","Break a tie in dispatch priority",[74,82],
  "A sort key can return a pair. Python compares the first parts first and only uses the second parts for ties. Negating a number puts high values first.",
  'rows = [["B", 4], ["A", 4], ["C", 7]]\nprint(sorted(rows, key=lambda r: (-r[1], r[0])))',
  "C has the highest number. A and B tie on four, so the name puts A first.",
  "Write rank(rows) for [name, priority] pairs. Return the pairs with highest priority first. For equal priorities sort names from A to Z.",
  "","def rank(rows):\n    return sorted(rows, key=lambda row: (-row[1], row[0]))",
  examples("rank",[[["Z",3],["B",8],["A",3]],[["B",8],["A",3],["Z",3]]],[[],[]],[[["X",0],["Q",0]],[["Q",0],["X",0]]],[[["B",1],["C",5]],[["C",5],["B",1]]]),
  "Reverse only the numeric part of the key. Reversing both parts would also reverse alphabetical order.",
  "Two dispatchers now get the same tie order even if the input order changes.");

workshop(86,"Write","Read a quoted CSV record",[74,83,84],
  "A comma inside a quoted CSV field is part of the value. Import the csv module and pass an iterable of lines to csv.reader.",
  'import csv\nrows = csv.reader([\'"North, Bay",4\'])\nprint(next(rows))',
  "The reader treats North, Bay as one field. The other field is the string 4. CSV does not convert numbers automatically.",
  "Write fields(line). Return the list of text fields in one valid CSV line. Preserve quoted commas, empty fields and doubled quotes inside a quoted field.",
  "","import csv\n\ndef fields(line):\n    return next(csv.reader([line]))",
  examples("fields",['"Bay, East",5',["Bay, East","5"]],["A,,0",["A","","0"]],['"A ""B""",Q',['A "B"',"Q"]],["One",["One"]]),
  "The reader expects a collection of lines. Put a single line inside a list before reading the first record.",
  "The CSV reader preserves the commas and quotes that belong to a name.");

workshop(87,"Mixed review","Read a temporary cargo file",[47,57,84],
  "The lab creates a fresh file and passes its path to your function. with open(path, encoding=\"utf-8\") as source opens it for reading and closes it after the indented block. Each line can include a newline.",
  'import io\nwith io.StringIO("Bay\\nHill\\n") as source:\n    for line in source:\n        print(line.strip())',
  "StringIO acts like an open text file in this example. strip removes the line ending. In the task, replace the example source with a file opened from the supplied path.",
  "Define tags(path). Open the supplied text file. Return the nonblank lines stripped of outer whitespace and converted to uppercase, in order. Preserve spaces inside a name.",
  "",'def tags(path):\n    result = []\n    with open(path, encoding="utf-8") as source:\n        for line in source:\n            tag = line.strip()\n            if tag:\n                result.append(tag.upper())\n    return result',
  {...examples("tags",[" bay \n\nHill\n",["BAY","HILL"]],["",[]],["\n  North Jet  \n",["NORTH JET"]],["port\nport",["PORT","PORT"]]),fileInput:true},
  "Use the path supplied on each call. Iterate over the open file and check each cleaned line before appending it.",
  "The same program works with a new file, an empty file and a final line without a newline.");

workshop(88,"Debug","Skip an incomplete CSV row",[58,59,86],
  "A CSV reader handles quoting. Your program still decides which records have enough fields and a usable number.",
  'import csv\nfor row in csv.reader(["Dock,2", "Empty"]):\n    if len(row) == 2:\n        print(row[0], int(row[1]))',
  "Only Dock has a second field. The field count prevents a lookup beyond the end of the row.",
  "Fix loads(lines). Each string contains a CSV record. Sum the integer second fields of rows with exactly two fields. Skip other rows or invalid numbers and continue.",
  'import csv\n\ndef loads(lines):\n    total = 0\n    for row in csv.reader(lines):\n        total += int(row[1])\n    return total',
  'import csv\n\ndef loads(lines):\n    total = 0\n    for row in csv.reader(lines):\n        if len(row) != 2:\n            continue\n        try:\n            total += int(row[1])\n        except ValueError:\n            continue\n    return total',
  examples("loads",[['"Bay, East",5',"bad","C,2"],7],[["A,?","B,4","X,2,3"],4],[[],0],[["","Y,-2","A,0"],-2]),
  "Count fields before indexing. Where could a conversion fail even in a two-field row?",
  "A row with a missing field or a damaged number no longer stops the import.");

workshop(89,"Write","Write a CSV row safely",[83,86,87],
  "csv.writer writes to an open file or to io.StringIO, a text buffer. getvalue() returns the text written so far. Set lineterminator to a newline for predictable output.",
  'import csv, io\nout = io.StringIO()\nwriter = csv.writer(out, lineterminator="\\n")\nwriter.writerow(["Q", "A, B"])\nprint(out.getvalue())',
  "The writer adds quotes around A, B to protect the comma. The row ends with a newline.",
  "Define csv_row(names). Return one CSV row as text, including exactly one final newline. Use standard minimal quoting, and double any quotes inside a quoted field. The list contains at least one name.",
  "",'import csv, io\n\ndef csv_row(names):\n    out = io.StringIO()\n    csv.writer(out, lineterminator="\\n").writerow(names)\n    return out.getvalue()',
  examples("csv_row",[["A","B"],"A,B\n"],[["Bay, East","B"],'"Bay, East",B\n'],[['A "B"','Z'],'"A ""B""",Z\n'],[[""],'""\n']),
  "Give the writer a text buffer and call writerow with the whole list. Check the row ending too.",
  "A second CSV reader can now recover the original names.");

workshop(90,"Mini-project","Export the dispatch queue",[85,86,87,88,89],
  "Separate the import, ordering and output steps. Turn priorities into numbers before sorting. Use the CSV writer to protect punctuation in the exported names.",
  'import csv, io\nsource = io.StringIO("A,2\\nB,10\\n")\nvalues = []\nfor name, raw in csv.reader(source):\n    values.append(int(raw))\nprint(sorted(values))',
  "The numeric order is 2 then 10. Sorting the original text would place 10 before 2.",
  "Write dispatch(path). Open a CSV file without a header. Keep rows with exactly two fields, a nonempty name and an integer priority. Preserve names as written. Sort by descending numeric priority, then name A to Z. Return CSV text with minimal quoting and a newline after every row. Write the priority as an integer. Return empty text for no valid rows.",
  "",'import csv, io\n\ndef dispatch(path):\n    rows = []\n    with open(path, encoding="utf-8", newline="") as source:\n        for row in csv.reader(source):\n            if len(row) != 2 or not row[0]:\n                continue\n            try:\n                rows.append([row[0], int(row[1])])\n            except ValueError:\n                continue\n    out = io.StringIO()\n    writer = csv.writer(out, lineterminator="\\n")\n    for row in sorted(rows, key=lambda r: (-r[1], r[0])):\n        writer.writerow(row)\n    return out.getvalue()',
  {...examples("dispatch",["A,2\nB,10\n","B,10\nA,2\n"],["",""],['"Bay, East",3\nA,3\n','A,3\n"Bay, East",3\n'],
    ["bad\n,4\nC,?\nD,02\nX,1,2\n","D,2\n"],['"A ""Q""",0\nZ,-1','"A ""Q""",0\nZ,-1\n'],["Z,1\nZ,1\n","Z,1\nZ,1\n"]),fileInput:true},
  "Build a list of valid pairs before sorting. Check the numeric tie rule, quoting and final newline separately.",
  "Your export handles a changed file, quoted names, numeric ties, repeated rows and invalid entries.");

// Chapter 10 · Analyse readings by site and test the result.
workshop(94,"Debug","Round only the final result",[45,91,93],
  "Rounding inputs can discard information before a calculation. Keep the original precision and round the result for the report.",
  "a = 1.24\nb = 1.27\nprint(round(b - a, 2))",
  "The increase is 0.03. Rounding both readings to whole numbers first would hide it.",
  "Repair difference(old, new). Return new minus old rounded to two decimal places as a number.",
  "def difference(old, new):\n    return round(new, 2) - round(old, 2)",
  "def difference(old, new):\n    return round(new - old, 2)",
  calls("difference",[[1.234,1.236],0],[[3,1.761],-1.24],[[0,2.346],2.35],[[5,5],0]),
  "Check which operation runs first. A change can be smaller than the unit you display.",
  "Only the final change loses precision.");

workshop(95,"Write","Parse one sensor reading",[52,59,86],
  "Keep parsing in a small function. A clear fallback lets another part of the program decide whether to skip the line.",
  'name, raw = " Bay , 03".split(",")\nprint([name.strip(), int(raw)])',
  "Unpacking puts the two parts into separate names. The label loses its outer spaces and the reading becomes 3.",
  "Define parse(line). Accept exactly two comma-separated fields, a nonblank site name and an integer. Strip the site and return [site, value]. Return None for bad input. Quoted CSV fields are outside this exercise.",
  "",'def parse(line):\n    parts = line.split(",")\n    if len(parts) != 2 or not parts[0].strip():\n        return None\n    try:\n        return [parts[0].strip(), int(parts[1])]\n    except ValueError:\n        return None',
  examples("parse",[" Bay , 03",["Bay",3]],["Q,?",null],["missing",null],[",3",null],["A,3,4",null],["Dock,-2",["Dock",-2]]),
  "Check the field count and trimmed site name before converting the number.",
  "The caller can separate damaged lines from valid zero readings.");

workshop(96,"Write","Import a statistics tool",[76,86,94],
  "A module groups reusable tools. Importing a single function lets you call it by name. The median is the middle value after sorting, or the mean of the two middle values.",
  "from statistics import median\nprint(median([9, 2, 4]))\nprint(median([2, 8]))",
  "The middle of 2, 4, 9 is 4. With only two readings the midpoint is 5. An empty list has no median.",
  "Write typical(values). Use the statistics module to return the median of a nonempty list of numbers. Return None for an empty list.",
  "","from statistics import median\n\ndef typical(values):\n    if not values:\n        return None\n    return median(values)",
  {...examples("typical",[[8,2,4],4],[[3,6],4.5],[[],null],[[0],0],[[10,1,3,100],6.5]),need:"(?:from\\s+statistics\\s+import|import\\s+statistics)"},
  "Guard the empty list before asking the module for a middle value.",
  "The standard library handles both even and odd sample sizes.");

workshop(97,"Mixed review","Group readings by site",[67,78,92,95],
  "Each site needs its own list. Append in arrival order so the final entry always represents that site’s latest reading.",
  'data = {"A": [2], "B": [8]}\ndata["A"].append(5)\nprint(data["A"][-1])',
  "The latest value for A is now 5. The entry for B stays separate.",
  "Write group(rows). Each row is [site, value]. Return a dictionary whose keys are sites and whose values are lists of readings in arrival order.",
  "","def group(rows):\n    result = {}\n    for site, value in rows:\n        if site not in result:\n            result[site] = []\n        result[site].append(value)\n    return result",
  examples("group",[[["A",2],["B",1],["A",0]],{A:[2,0],B:[1]}],[[],{}],[[["Y",4],["Y",4]],{Y:[4,4]}],[[["X",-3]],{X:[-3]}]),
  "Create the list once per new key. Append further readings to the existing list.",
  "Interleaved messages keep their order within each site.");

workshop(98,"Debug","Keep a single reading meaningful",[63,93,97],
  "A change needs two values. Use None when there is no previous reading. Zero means two readings were equal.",
  "values = [8, 5, 5]\nprint(values[-1] - values[-2])",
  "The last two values are both five. The earlier eight is outside this comparison, so the latest change is zero.",
  "Repair latest(values). Return the final reading minus the one immediately before it. Return None if there are fewer than two readings.",
  "def latest(values):\n    if not values:\n        return 0\n    return values[-1] - values[0]",
  "def latest(values):\n    if len(values) < 2:\n        return None\n    return values[-1] - values[-2]",
  examples("latest",[[1,8,5],-3],[[4],null],[[],null],[[3,3],0],[[-3,0],3]),
  "Check the number of readings first. Count back two positions from the end.",
  "The result distinguishes no previous data from an unchanged reading.");

workshop(99,"Write","Test the change calculation",[65,94,98],
  "Test a function by calling it on cases that distinguish correct behaviour from likely mistakes. A constant answer can pass one example.",
  "def check_double(fn):\n    assert fn(3) == 6\n    assert fn(-2) == -4\n\ndef double(n):\n    return 2 * n\n\ncheck_double(double)\nprint('Passed')",
  "A function that always returns 6 passes the first check but fails the second. The correct function passes both.",
  "Write check(change) using assertions. The supplied function should return new minus old for integer arguments change(old, new). Accept a correct function. Catch reversed subtraction, a constant zero, a loss of the minus sign and a wrong answer on equal inputs by raising AssertionError.",
  "","def check(change):\n    assert change(2, 5) == 3\n    assert change(7, 3) == -4\n    assert change(4, 4) == 0",
  {...checks(["check(lambda a, b: b - a) is None",true],...["a - b","0","abs(b - a)","b - a if a != b else 1"].map(body=>
    ["caught",true,"caught = False\ntry:\n    check(lambda a, b: "+body+")\nexcept AssertionError:\n    caught = True"])),need:"\\bassert\\s*[(\\s]"},
  "Try a rise, a fall and no change. Which mistake could escape if every result were positive?",
  "Your tests accept the correct calculation and expose four faulty versions.");

workshop(100,"Mini-project","Publish a sensor change bulletin",[80,95,96,97,98,99],
  "Parse valid readings before grouping by site. Work out the summary for each site only after its full history is available.",
  'from statistics import median\nrows = {"Bay": [3, 9, 4]}\nfor site, values in rows.items():\n    print(site, median(values), values[-1])',
  "For Bay the typical reading is 4 and the latest is also 4. The latest change compares 4 with 9, giving −5.",
  "Write bulletin(lines). Each line contains exactly one comma separating a nonblank site from an integer. Trim site names, preserve case and skip invalid rows. Return a dictionary mapping each site to [median of all its readings, latest change]. Change is last minus previous for that site, or None for a single reading. Return an empty dictionary for no valid readings.",
  "",'from statistics import median\n\ndef bulletin(lines):\n    groups = {}\n    for line in lines:\n        fields = line.split(",")\n        if len(fields) != 2:\n            continue\n        site = fields[0].strip()\n        if not site:\n            continue\n        try:\n            value = int(fields[1])\n        except ValueError:\n            continue\n        groups.setdefault(site, []).append(value)\n    result = {}\n    for site, values in groups.items():\n        change = None\n        if len(values) >= 2:\n            change = values[-1] - values[-2]\n        result[site] = [median(values), change]\n    return result',
  examples("bulletin",[["Bay,2","Hill,6","Bay,7"],{Bay:[4.5,5],Hill:[6,null]}],[[],{}],[["Q,3","Q,3"],{Q:[3,0]}],
    [[" A , 8","B,2","A,bad","A,5","A,6","B,-1"],{A:[6,1],B:[0.5,-3]}],
    [["oops"," ,3","Q,1,2","x,?"],{}],[["X,0","x,4","X,-2"],{X:[-1,-2],x:[4,null]}]),
  "Keep a list per site. Check what happens when readings from two sites alternate. Handle the single-reading case before subtracting.",
  "The bulletin handles damaged rows, interleaved sites, repeated values and a site with no earlier reading.");

// The course directory previews the skill. The editor retains every rule and edge case.
const goals = {
  30:"Read a pass, group size and seat count. Decide which boarding message takes priority.",
  50:"Build a manifest from crate records. Keep valid tags in order, even when some weights are missing.",
  60:"Import cargo one line at a time. Keep valid entries and recover from malformed weights.",
  70:"Track stock changes, reject overdrafts and undo the most recent accepted change.",
  80:"Find duplicate tags and report both the first row and each later occurrence.",
  90:"Read a dispatch CSV, validate the rows and export them in priority order.",
  99:"Write tests that distinguish a correct change calculation from four common mistakes.",
  100:"Group sensor readings by site and report the median and latest change for each site."
}
for(const [number,goal] of Object.entries(goals))workshops.get(Number(number)).goal=goal

export function foundation(number) {
  return workshops.get(number);
}
