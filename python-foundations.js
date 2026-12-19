// One-based course numbers. The alternating Learn / Practice / Mission lessons
// live in basics.js. These workshops ask for a fresh program or a repair.
const workshops = new Map();
const given = (names, ...pairs) => ({inputPrint:[names, pairs]});
const keyboard = (...rows) => ({stdin:rows});
const calls = (expr, ...rows) => ({expr, rows});
function workshop(number, mode, title, requires, idea, sample, trace,
                  topic, start, answer, spec, hint, success) {
  const guide = {title, idea, sample, trace};
  const task = {l:{lang:"Python"}, caption:title, application:true, guide, topic,
    start, answer, spec, hint, why:success};
  workshops.set(number, {mode, requires, guide, task});
}

// Chapter 1 · Write a small program that responds to a visitor.
workshop(4, "Debug", "Put the messages in order", [1,3],
  "When a program runs but says the wrong thing, compare its output with the goal one line at a time.",
  'print("First")\nprint("Next")',
  "First appears at the top. Moving the second instruction above the first would reverse the messages.",
  "The dock sign is backwards. Display Welcome on the first line and Aboard on the second.",
  'print("Aboard")\nprint("Welcome")', 'print("Welcome")\nprint("Aboard")',
  {output:"Welcome\nAboard"},
  "Read the top line of the target. Which instruction should run first?",
  "You fixed a logic error by changing the order of two valid instructions.");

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

workshop(17, "Write", "Print a labelled amount", [8,11,12],
  "Use a comma inside print() to display text and a number together. Python inserts a space between them.",
  'bags = 4\nprint("Bags", bags)',
  "The first value supplies the label. A space and the number 4 follow on the same line.",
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

export function foundation(number) {
  return workshops.get(number);
}
