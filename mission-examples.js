// Additional syntax used only in the third stage. The learner sees this
// example above the mission brief, including when resuming a saved lesson.
export const missionExamples={
 html:{
  13:['<ul>\n  <li>Tea</li>\n  <li>Milk</li>\n</ul>',"The outer ul gives each item a bullet. Changing just the wrapper to ol would number the same items."],
  41:['<details open>\n  <summary>Weather</summary>\n  <p>Sunny</p>\n</details>',"The open attribute makes Sunny visible on arrival. Remove the attribute to start closed. The summary toggles the panel either way."],
  52:['<pre><code>go()\n  wait()</code></pre>',"The pre element preserves the line break and the two spaces. The inner code element tells the reader that these lines are instructions."],
  53:['<blockquote>Keep going.</blockquote>\n<cite>Field Notes</cite>',"Close the quotation before naming the book. The cite element marks the title of the work that supplied these words."],
  73:['<label for="day">Day</label>\n<select id="day" name="day">\n  <option value="mo">Monday</option>\n  <option value="tu" selected>Tuesday</option>\n</select>',"The second option shows Tuesday on arrival because it has selected. The form sends the shorter value tu under the name day."],
  81:['<label>Bio<textarea rows="2" maxlength="20">Hello</textarea></label>',"Two rows set the visible height. The separate maxlength attribute limits how much the visitor can type. Hello already uses five characters."],
  82:['<label>Crates<input type="number" min="3" max="12" step="3" value="9"></label>',"Counting up from the minimum gives 3, 6, 9 and 12. A value of 8 is within the bounds but misses the step. A value of 15 exceeds max."]
 },
 css:{
  13:['.note { padding-top: 8px; margin-bottom: 12px; }',"The first line of text moves down inside the note by 8 pixels. The 12 pixels below the note are outside its background."],
  23:['.menu { display: flex; flex-direction: column; gap: 8px; }',"Set the direction on the parent. In this layout column stacks the items vertically, with eight pixels between neighbours."]
 },
 sql:{
  12:["SELECT name, COALESCE(callsign, 'Unassigned') AS badge\nFROM pilots;","COALESCE reads from left to right and stops at the first value that is not NULL. Jo gets Fox. Kai gets Unassigned. You can also use another column as the fallback."],
  22:["SELECT SUM(xp) AS points FROM pilots;","SUM adds the numbers in one column. The four pilots have 40, 20, 40 and 10 points, so this gives one row containing 110. COUNT(*) would give 4."]
 }
}

const keepPositive=['def keep(n):\n    if n > 0:\n        return n\n    return 0',
 "An indented line belongs to the condition above it. keep(3) returns 3 immediately. With −2 the condition fails, so the last line returns 0."]
const choose=['def next_value(valid, current, previous):\n    return current if valid else previous',
 "Read the condition in the middle first. When valid is true, use current. Otherwise keep previous. A valid reading of zero still counts."]
const floorAtZero=["remaining = max(0, 4 - 7)",
 "Four minus seven gives −3. max chooses the larger of 0 and −3, so remaining is 0."]
const limit=["delay = min(8, 12)",
 "min chooses the smaller number. A requested delay of 12 is reduced to 8. A request of 5 would stay at 5."]
const filterNames=['const names = ["Jo", "Ada", "Max"];\nconst short = names.filter(name => name.length < 3);',
 "filter asks the same question about each item. Only Jo has fewer than three letters. The original list stays intact."]
const contains=['const label = "Blue Bay";\nconst found = label.includes("Bay");',
 "includes looks for an exact sequence of characters anywhere in the text. Bay matches. Lowercase bay would need a change of case first."]
const browserMission={43:filterNames,52:contains}

Object.assign(missionExamples,{
 ds:{
  1:["def first_two(values):\n    return values[:2]\n\nfirst_two([7, 3, 8])",
   "def gives a block of instructions a name. The indented return sends a result back to the caller. The slice stops before position 2, so this call gives [7, 3]."],
  3:['pending = ["tea", "juice"]\nwhile pending:\n    print(pending.pop())',
   "while repeats as long as its condition holds. pop removes and returns the last item. Juice comes out first, then tea. An empty list ends the loop."],
  13:['sizes = {}\nfor name in ["Bay", "West"]:\n    sizes[name] = len(name)',
   "The loop takes one name at a time. Each assignment saves a count under that name. Looking up West now gives 4."],
  63:["list(zip([1, 2, 3], [8, 9]))",
   "zip takes one item from each input at a time. The pairs are (1, 8) and (2, 9). It stops when the shorter list runs out."]
 },
 algo:{
  12:["a = [2, 5, 1]\nbest = sum(a[:2])\nfor i in range(2, len(a)):\n    best = max(best, a[i-1] + a[i])",
   "The first pair totals 7. range starts at 2 and stops before 3, so there is one more pair to check. Its sum is 6. max keeps 7."],
  23:['seen = {"A"}\nseen.add("B")\nseen.add("B")',
   "A set keeps each distinct entry once. Adding B twice leaves two names, A and B. Marking a place as seen can prevent another visit."]
 },
 fp:{22:['const saved = 0;\nconst volume = saved ?? 4;',
  "The fallback after ?? applies to null or undefined. Zero is a real setting, so volume stays at 0."]},
 data:{32:['"  BAY  ".strip().lower()', "The first call trims spaces, producing BAY. The second converts that result to bay."]},
 science:{33:["import pandas as pd\nreadings = pd.Series([3, 9, 1])\nreadings.max()","The max method looks across the values in this column. It returns 9, even though the last reading is 1."]},
 pi:{23:floorAtZero,31:limit,43:["samples = [8, 1, 4]\nordered = sorted(samples)","sorted returns a new list [1, 4, 8]. The middle value is 4 and samples keeps the original order."],
  63:["gap = abs(4 - 9)","abs turns a signed difference into a distance. Both abs(−5) and abs(5) give 5."],71:choose},
 stm32:{2:["int active(int a, int b) {\n    if (a == 1 && b == 1) return 7;\n    return 0;\n}","The two comparisons must both be true. Calling active(1, 0) skips the first return and reaches 0."]},
 i2c:{2:limit,31:choose},
 modbus:{4:choose,94:["gap = abs(3 - 8)","The difference is −5. The distance between the values is 5 regardless of which reading came first."]},
 netplus:{43:floorAtZero,92:limit},
 front:browserMission,
 react:{...browserMission,23:['const label = String(7);','String converts the number 7 to the text "7". The display can now join it to other text.']},
 back:{
  13:['const limit = request.limit ?? 10;',"A missing or null limit gets 10. A supplied 0 stays 0."],
  21:['const item = {};\nconst ok = typeof item.name?.trim() === "string";',
   "The optional chain stops if name is missing. Here trim never runs and typeof reports undefined, so ok is false. Check the type before calling trim on a value that might be a number."],
  23:['const labels = [2, 4].map(n => "Seat " + n);',"map produces one result per input. Here the new array holds Seat 2 and Seat 4 in that order."],
  71:['[2, 0, 3].every(n => n > 0)',"every requires each item to pass the test. Zero fails, so the result is false."]
 },
 db:{23:["CREATE TABLE seats(n INTEGER);\nBEGIN;\nINSERT INTO seats VALUES (4);\nCOMMIT;\nSELECT n FROM seats;",
  "BEGIN starts a transaction. COMMIT keeps the inserted row. Replacing COMMIT with ROLLBACK would leave the table empty."]},
 qa:{13:['JSON.stringify([4, 2]) === "[4,2]"',"stringify turns this array into text. Its order matters. Reversing the two numbers produces different text."],
  22:['const error = new RangeError("too small");\nerror instanceof RangeError',"instanceof checks the type of object. This gives true. A plain string with the same message would give false."]},
 oop:{12:keepPositive}
})

const upperLabel=['const port = "bay";\nconsole.log(port.toUpperCase());',"The method returns BAY. The original port variable still holds bay."]
const enqueueSample=['const queue = ["A"];\nqueue.push("B");',"push adds one item at the end of this array. A still comes first."]
Object.assign(missionExamples,{
 node:{
  2:['const tickets = Number("3");\nconsole.log(tickets + 1);',"Command line arguments arrive as text. Number converts the text to 3 so adding 1 produces 4. Text plus 1 would produce 31."],
  13:upperLabel,
  41:['const names = ["Ada", "Jo", "Lee"];\nnames.slice(-2);',"Count back two positions from the end. The slice contains Jo and Lee and leaves the original list alone."],
  53:['const words = "bay.north".split(".");\nconst tail = words.pop();',"split creates two pieces. pop removes and returns north, leaving bay in the array."]
 },
 ts:{43:['const costs: readonly number[] = [2, 5];\ncosts.reduce((total, fee) => total + fee, 0);',"Start at 0. The callback receives the running total and one fee. After 2 and then 5 the total is 7. The initial value also covers an empty list."]},
 jslibs:{1:['function pairs(items) {\n  return _.chunk(items, 2);\n}\npairs([1, 2, 3]);',"The function receives a list. The underscore names the supplied Lodash library. chunk makes groups of two and return sends back [[1, 2], [3]]."]},
 cs:{22:["int[] seats = {4, 7};\nConsole.WriteLine(seats.Length);","Length counts both entries. The count is 2 and their positions are 0 and 1."]},
 cpp:{22:["std::vector<int> seats = {4, 7};\nstd::cout << seats.size();","The size() call counts two entries. The last index is one less than that count."]},
 java:{22:["int[] seats = {4, 7};\nSystem.out.println(seats.length);","An array has a length field. Its value here is 2 even though the last index is 1."],31:["ArrayList<Integer> seats = new ArrayList<Integer>();\nseats.add(8);\nSystem.out.println(seats.size());","An ArrayList can grow. Call size() to ask how many items it has now. After one addition the answer is 1."]},
 ruby:{52:['ports = ["Bay", "Pier"]\nputs ports.length',"length counts the entries, so the output is 2. Appending another port would increase it to 3."]},
 php:{72:['echo strtolower("Bay");',"strtolower makes the ASCII letters lowercase. It produces bay and leaves surrounding spaces alone."]},
 arch:{22:['const area = " West ".trim();',"trim returns West. It removes spaces at either end and keeps any spaces between words."]},
 solid:{1:['function bill(count, price) {\n  return price(count);\n}\nbill(3, n => n * 2);',"A function can receive another function. Here price is a rule that doubles its input. Calling price on 3 sends 6 back to the caller."],11:upperLabel},
 patterns:{
  22:enqueueSample,
  33:['const saved = 0;\nconst score = saved ?? 5;',"The fallback on the right runs only when the left side is null or undefined. Zero is a real score, so the result stays 0."],
  41:['const names = [" BAY ", "Bay"];\nnew Set(names.map(n => n.trim().toLowerCase()));',"Both names become bay before the set checks for duplicates. One name remains."],
  53:['const cache = new Map();\ncache.set("fee", 0);\ncache.has("fee");',"has checks whether a key exists. It returns true even if the saved amount is zero."]
 },
 systems:{
  1:['function vans(people) {\n  return Math.ceil(people / 4);\n}\nvans(9);',"The function groups people four per van. Math.ceil rounds 2.25 up to 3. The return line sends that number to the caller."],
  3:['const seen = new Map();\nconst old = seen.get("A") ?? 0;',"A missing key gives undefined. The fallback supplies 0, so the first visit can start counting."],
  13:enqueueSample,
  21:['const waits = [];\nfor (let i = 0; i < 2; i++) waits.push(i + 1);',"let creates a counter that can change. The loop runs at 0 and 1 and appends 1 and 2 in order."],
  23:['const seen = new Set();\nseen.add(7);\nseen.add(7);',"A set remembers a value once. Two additions of 7 leave just one ID."]
 }
})
