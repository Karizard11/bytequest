// Lesson numbers are one-based, as shown in the course list. Each transfer
// changes the data or setting while keeping the technique just demonstrated.
const checks = {
 js:{
  5:['const limit = 8;\nlet used = 3;\nused += 1;', 'The name limit always holds 8. The number used changes to 4. Use let when a name must take a new value.', 'A game updates lives after every mistake. Which declaration allows this?', 'let lives = 3', 'const lives = 3'],
  6:['let score = 4;\nscore += 3;', 'Read += as add and store. It reads the old 4, adds 3 and stores 7.', 'A score starts at 9. What is its value after score += 2?', '11','2'],
  9:['let points = 8;\npoints = 0;', 'The single = replaces the previous number. Adding zero would leave it unchanged.', 'A new round must start empty. Which update clears a score of 5?', 'score = 0;', 'score += 0;'],
  14:['console.log(typeof 4)\nconsole.log(typeof "4")','typeof describes the kind of value. The console shows number then string. The words true and false without quotes are a third type, boolean.','What does typeof "0" give?', 'string','number'],
  15:['const boat = "Wren"\nconsole.log(`Boat ${boat}`)','Backticks allow gaps marked with ${...}. JavaScript fills each gap with a value. Here the result is Boat Wren.','With name set to Jo, what does `Hi ${name}` produce?','Hi Jo','Hi name'],
  16:['console.log(4 === "4")','The result is false. Triple equals checks that both type and value match.','What is 7 === 7?', 'true','false'],
  19:['console.log(Number("4") + 1)','Number converts the text to a number. Adding 1 gives 5. Without conversion, adding to text joins the pieces into 41.','What is Number("0") + 2?', '2','02'],
  24:['if (open) { console.log(4) }\nelse { console.log(0) }','A true condition runs the first block. A false one runs the block after else.','If open is false, which number appears?', '0','4'],
  25:['const places = ["Bay", "Hill"]\nconsole.log(places.at(-1))','The -1 position counts back one step from the end. Here the last place is Hill. With no item, the result is undefined.','What does ["A","B","C"].at(-1) give?','C','A'],
  26:['const trip = { port: "Bay", id: 5 }\nconst field = "port"\nconsole.log(trip[field])','Read the name in brackets first. field holds port, so the lookup gives Bay.', 'If field changes to "id", what is printed?', '5','Bay'],
  29:['const trip = { seats: 0 }\nconsole.log(trip.seats ?? 5)','The ?? operator uses the right side for null or undefined. A missing field is undefined. Zero is present so this prints 0.', 'Which value does null ?? 9 produce?', '9','null'],
  32:['let total = 0\nfor (const n of [2, 4]) {\n  total += n\n}\nconsole.log(total)','Each pass has its own n inside the braces. The total is declared outside the loop, so it keeps both additions and reaches 6.', 'Which name is still available after the loop?', 'total','n']
 },
 html:{
  5:['<html lang="en">\n<head><title>Travel</title></head>\n</html>','lang identifies the language for readers and speech tools. en means English and fr means French. title labels the tab.','Which change helps a speech tool read a French page?', 'Set lang to fr','Change only the tab title'],
  6:['<h1>Ferries</h1>\n<h2>Morning</h2>','The main heading gives the page topic. A level-two heading opens a section inside that topic.', 'Where would Departures fit under the page topic Trips?', 'A level-two heading','The browser tab alone'],
  9:['<h1>Trips</h1>\n<h2>North</h2>\n<h2>South</h2>','North and South have equal importance. Matching heading levels make them siblings. An h3 would start a section inside the preceding h2.','East is a third route at the same level. Which tag should open it?', '<h2>','<h3>']
 },
 sql:{
  5:["SELECT '09', 9;",'The quoted value is text with two characters. A number stores the quantity 9 and loses the leading zero.','Which value preserves a three-character code?',"'007'",'7'],
  6:['WHERE paid AND (east OR west)','OR accepts either direction. Parentheses combine the directions first. AND requires payment for either one.','Can an unpaid passenger going west pass this rule?','No, payment is required','Yes, west alone is enough'],
  9:['WHERE (red OR blue) AND ready','The shared condition applies to both colours. Without the parentheses, AND would bind more tightly than OR.','Which condition admits green or gold only when open?', 'WHERE (green OR gold) AND open','WHERE green OR gold AND open']
 },
 cs:{
  5:['var count = 5;','C# can work out the type from the initial value. Here 5 is an int. The type stays the same even if you change the number.','After var seats = 4, which value can you assign to seats?', '7','"seven"'],
  6:['const int ticket = 4;\nint total = 8;\ntotal -= ticket;', 'The ticket cost stays 4. Subtraction changes only total, from 8 to 4.', 'Which value should be const during a round?', 'A fixed ticket price','A running total'],
  9:['long total = 3000000000L;', 'An int holds whole numbers up to 2,147,483,647. A long has more room. The L on the number marks a long value.', 'Which type has room for four billion?', 'long','int']
 },
 cpp:{
  5:['int count{};\nstd::cout << count;', 'The empty braces initialize this integer to zero. A local int declared without an initial value should never be read first.', 'What is the starting value of int coins{}?', '0','1'],
  6:['const int price = 3;\nint coins = 8;\ncoins -= price;', 'The price is fixed by const. The coins change from 8 to 5.', 'Which variable can take a new value?', 'coins','price'],
  9:['int total = 0;\ntotal += 4;', 'Adding reads the previous total first. Set it to zero before the first addition, so this produces 4.', 'Which line gives an empty counter a known starting value?', 'int count = 0;', 'int count;']
 },
 java:{
  5:['int coins;\ncoins = 4;\nSystem.out.println(coins);', 'Declaring a local variable introduces a name. Before reading it you must give it a value. This prints 4.', 'After int credit; what must happen before displaying credit?', 'Assign a value to credit','Print credit to create its value'],
  6:['final int DAYS = 7;\nint left = DAYS;\nleft -= 1;', 'final prevents a second assignment to DAYS. Copying the number into left lets the countdown change separately.', 'Which name can change tomorrow?', 'left','DAYS'],
  9:['int coins = 0;\ncoins += 3;', 'An empty purse has a known count of zero. After the update it has 3 coins.', 'If no deposit has been made, which declaration can safely be followed by printing the balance?', 'int total = 0;', 'int total;']
 },
 go:{
  5:['arrived := 3\nwaiting := 2\nfmt.Println(arrived + waiting)', 'Go reads both numbers and adds them before printing. The result is 5.','What would the result be with 4 arrived and 0 waiting?', '4','0'],
  6:['var port string = "Bay"\nfmt.Println(port)', 'var declares a name. string says its values are text. Here the first value is Bay.','Which value fits a variable declared as a string?', '"Pier"','4'],
  9:['main.go:2:13\nport := "Bay"\nfmt.Println(ports)', 'A diagnostic is a message from the tool checking your code. Look at line 2, column 13 of main.go. The name ports has an extra s.','After name := "Jo", which spelling will read the stored value?', 'fmt.Println(name)','fmt.Println(names)']
 },
 lua:{
  5:['local coins = 1\ncoins = 2', 'The second line updates the local name, because Lua already knows it. Assigning to a completely new name without local can create a global that other code can see.', 'You want a new count that stays in this block. How should it start?', 'local count = 0','count = 0'],
  6:['local score = 4\nscore = score + 2', 'The right side uses the old score. Lua computes 6 and then stores that value on the left.', 'If coins is 5, what is stored after coins = coins + 1?', '6','1'],
  9:['main.lua:2\nlocal gems = 4\nprint(gem + 1)', 'The message identifies the file and line. Line 2 uses gem while line 1 declared gems. The missing s matters.', 'Where should you start looking for main.lua:5?', 'Line 5 of main.lua','The fifth file in the folder']
 },
 ruby:{
  5:['name = "Mia"\nputs "Hi #{name}"','In double quotes, Ruby fills #{...} with the value inside. The result is Hi Mia.','With port = "Bay", what does "At #{port}" produce?', 'At Bay','At port'],
  6:['puts 7.class\nputs "7".class','A class describes the kind of value. Ruby reports Integer for a whole number and String for text.', 'What does "12".class show?', 'String','Integer'],
  9:['team = "Red"\nputs teams','Ruby can report a NameError when a name is unknown. Compare teams with the spelling in the first line.', 'How can the second line use the name that exists?', 'puts team','puts Team']
 },
 php:{
  5:['$name = "Jo";\necho "Hi $name";','Double quotes insert the value of $name and display Hi Jo. Single quotes keep the literal dollar sign and letters.', 'Which message includes the stored name?', '"Hi $name"',"'Hi $name'"],
  6:['echo gettype(7);','A type tells you what kind of value you have. PHP reports integer for a whole number and string for text in quotes.', 'Which type does gettype("7") report?', 'string','integer'],
  9:['$name = "Jo";\necho $names;', 'The warning identifies the unknown variable $names. Compare this spelling with the first line.', 'With $count set earlier, which spelling reads it?', '$count','$Count']
 },
 css:{
  5:['.card { color: blue; }\n.card p { color: inherit; }','A paragraph inside the card takes the colour of its parent. Here that means blue.','The parent changes to green. Which colour does the paragraph inherit?', 'Green','Blue'],
  6:['html { font-size: 16px; }\np { font-size: 1.5rem; }','One rem is the root text size. Multiply 16 by 1.5 to get 24 pixels.', 'If the root size is 20 pixels, how large is 2rem?', '40 pixels','22 pixels'],
  9:['img { max-width: 100%; }','A maximum of 100% keeps a wide image within its container. A smaller image can stay smaller.','A 500-pixel image sits inside a 300-pixel box. What is the maximum width here?', '300 pixels','500 pixels']
 },
 front:{
  5:['panel.classList.toggle("open")','toggle adds the class if absent and removes it if present. CSS can use the class to show a change.','The panel starts closed without the class. After two toggles, is open present?', 'No','Yes'],
  6:['button.addEventListener("click", event => {\n  console.log(event.target)\n})','The event describes what happened. target identifies the element actually clicked, even inside the button.', 'A user clicks an icon inside a button. Which element is the target?', 'The icon','Always the button'],
  9:['const note = document.querySelector("#note")\nif (note) note.hidden = false','A failed lookup gives null. The if condition skips the update when there is no matching element.', 'What happens on a page without #note?', 'The update is skipped','The query creates a new note']
 },
 react:{
  5:['const seats = 3\n<p>{seats + 2}</p>','Braces let JSX evaluate JavaScript. Here the paragraph shows 5.','With count equal to 4, what does <p>{count + 1}</p> show?', '5','count + 1'],
  6:['<Card title="Pier" />\n<Card title="Bay" />','A prop is a value passed to a component. Each Card receives its own title while sharing the same layout.', 'Which part should vary to label a third card?', 'The title prop','The name of the component'],
  9:['return (<> <Header /> <List /> </>)','A fragment wraps neighbouring elements into one JSX result without adding a visible box.', 'Which wrapper groups two cards without an extra HTML element?', '<> … </>', '<div> … </div>']
 },
 node:{
  5:['node app.js Bay 4\nprocess.argv.slice(2) → ["Bay", "4"]','Node stores the program and file first. slice(2) skips those entries. User arguments arrive as text.', 'What remains after slice(2) for node app.js West?', '["West"]','["app.js", "West"]'],
  6:['const port = process.env.PORT','An environment variable is a setting supplied outside the file. Its value may be text or missing. Check it before use.', 'The app requires PORT. What should it do if the setting is missing?', 'Report the missing setting','Assume every machine supplied it'],
  9:['const label = process.env.SITE ?? "Bay"','The part after ?? provides a default when the setting is missing. A supplied value still wins.', 'If SITE is Pier, what label is used?', 'Pier','Bay']
 },
 back:{
  5:['POST /trips → 201 Created','A response status summarizes the result. 201 tells the client that the server created a resource.', 'When should a service report 201?', 'After storing a new booking','Before checking whether it can store the booking'],
  6:['Route /boats/:id\nRequest /boats/52','A path parameter is a named slot in a route. The text in that position supplies its value. Here id is 52.', 'In /trips/8, which value fills the :id slot of /trips/:id?', '8','trips'],
  9:['GET /boats/77 → 404 Not Found','The server can answer even when the particular record is absent. A 404 reports that absence.', 'The route exists but the requested ticket does not. Which status fits?', '404','201']
 },
 db:{
  3:['id INTEGER PRIMARY KEY','A primary key uniquely identifies a row. A generated id is a surrogate key. A real-world identifier such as a registration code is a natural key.', 'A boat can change its registration. Which row key can stay fixed independently?', 'An internal generated id','The changing registration'],
  6:['name TEXT NOT NULL','NULL means a missing value. NOT NULL makes the database reject a missing value. An empty string is still a value.', 'What will NOT NULL reject?', 'NULL','An empty string'],
  9:['code TEXT UNIQUE','UNIQUE rules out repeating a nonmissing value in this column. One stored code A stops another A.', 'After adding code B, what happens if another row also uses B?', 'It is rejected','The first B is silently renamed']
 },
 arch:{
  5:['if (hours < 0) throw Error()','A precondition is a rule an input must satisfy. Here negative hours stop the operation before the price is calculated.', 'Which number violates the rule?', '−1','0'],
  6:['const total = fare(trip)\nshow(total)\nstore(total)','Both steps use one calculation. If the pricing rule changes, both still receive the same amount.','Where should a new discount go?', 'In fare','Only in show'],
  9:['format(5) → "5 coins"','Keep the numeric amount available for maths. Format it when displaying it.', 'A designer wants a currency symbol instead. What should change?', 'The formatter','The calculation of the amount']
 },
 qa:{
  5:['2 boxes × 3 items → expect 6','A useful test computes its expectation independently. Calling the code under test on both sides repeats the same mistake.', 'What is an independent expected total for 3 boxes of 4?', '12','A second call to the function under test'],
  6:['Minimum age 10 → try 9, 10, 11','A boundary is where a rule changes its answer. Check just below, at and just above it.', 'Which three inputs test a minimum of 5?', '4, 5, 6','5, 10, 15'],
  9:['Free shipping at 10 or more\n10 >= 10 → true','Testing exactly 10 catches a mistaken > that would exclude the first qualifying total.', 'Which input separates > 20 from >= 20?', '20','21']
 },
 ts:{
  5:['let n = 2','Type inference means the starting value tells TypeScript the type. Here it infers number.', 'Which new value fits n?', '5','"5"'],
  6:['function score(): number { return 3 }','The type after the parentheses describes the value sent back. The function promises a number.', 'Which return keeps that promise?', 'return 7','return "7"'],
  9:['if (typeof n === "number") {\n  console.log(n + 1)\n}','A runtime check narrows the possible type. Only numbers enter the block.', 'What happens with the text "4"?','The block is skipped','It prints 5']
 },
 oop:{
  5:['a.id = 1\nb.id = 2','Two objects can share a name or a price but represent separate things. A unique identifier distinguishes them.', 'Two bookings have the same price. Which field identifies one booking?', 'Its booking id','Its shared price'],
  6:['state in {"open", "sealed"}','An object can restrict its state to a known set of allowed values. The membership test checks whether a value belongs.', 'Which state passes this test?', 'sealed','lost'],
  9:['a = Hold()\nb = Hold()\na.reserve(1)','Each construction creates an instance. If each owns its own count, updating a leaves b alone.', 'Which count should change when b.reserve(2) runs?', 'Only b’s','Both counts']
 },
 ds:{
  5:['pair = (1, 2)\nitems = [1, 2]','A tuple fixes which items it holds. A list lets you replace or append items.', 'Which can grow with append?', 'items','pair'],
  6:['history = ["A", "B"]\nlast = history.pop()','A stack removes the most recent entry first. pop returns B and leaves A.', 'After adding C then D, which entry is undone first?', 'D','C'],
  9:['if history:\n    last = history.pop()','Popping an empty list raises an error. The condition only runs the operation when an entry exists.', 'What does undo do with no previous action?', 'Skips the pop','Removes the first item']
 },
 algo:{
  3:['[2, 3, 3, 7] → 2 ≤ 3 ≤ 3 ≤ 7','Check each pair of neighbours. If no next number is smaller, the list is in nondecreasing order.', 'Which list passes?', '[1, 1, 4]','[1, 4, 2]'],
  6:['ports = {"Bay", "Hill"}\n"Bay" in ports','A set builds an index for checking membership. Preparing it once can help when you repeat many lookups.', 'Which approach can reuse the preparation for 1,000 queries?', 'Build the set once','Build it again before each query'],
  9:['from bisect import bisect_left\nbisect_left([2, 4, 4, 6], 4) → 1','In a sorted list the left insertion position comes before any equal entries. Check the value there to confirm a match.', 'What position does the leftmost 5 occupy in [5, 5, 9]?', '0','1']
 },
 solid:{
  5:['weekday.apply(5) → 5\nweekend.apply(5) → 7','A shared operation lets different pricing rules work with the same caller. Adding a rule does not require rewriting the caller.', 'How could you support holiday pricing?', 'Add another rule with apply','Copy the entire checkout screen'],
  6:['console.assert(plan.price(0) >= 0)','A replacement must keep promises made by the original. This check tests a promise that the price cannot be negative.', 'Which zero-ticket price breaks the promise?', '−2','0'],
  9:['Math.max(0, 3 - 5) → 0','Taking the larger of zero and the discounted amount prevents a discount from making the price negative.', 'A price of 4 has a discount of 6. What does the rule return?', '0','−2']
 },
 patterns:{
  5:['policy.cost(load)','A strategy is a replaceable way of doing the same task. A policy can calculate the price using a distance or a weight.', 'Which part changes for a new pricing rule?', 'The cost policy','The customer name'],
  6:['350 cents / 100 → 3.50','An adapter translates between two interfaces. Here the supplier counts cents and the store expects whole currency units.', 'What should 125 cents become?', '1.25','125'],
  9:['console.assert(adapt(400) === 4)','A known input and output protect the unit conversion. If the supplier changes scale, check the adapter before changing the display.', 'Which expected value catches failure to convert 500 cents?', '5','500']
 },
 systems:{
  5:['Worker A · 3 waiting\nWorker B · 1 waiting','A least-loaded policy compares outstanding work and sends the next job to the worker with less to do.', 'A now has 0 waiting and B has 4. Who gets the next job?', 'A','B'],
  6:['A stores session 7 → shared store\nB reads session 7','A session records what a user is doing across requests. Shared storage lets a different worker continue the same session.', 'Where can B find a session after A stops?', 'A shared store','Only in A’s memory'],
  9:['[A, B, C] → B fails → [A, C]','A worker pool is the list of available workers. Remove an unavailable worker before assigning more jobs.', 'Which worker should receive no new jobs?', 'B','C']
 },
 data:{
  3:['power_kw = 5','A unit in the field name makes the measurement unambiguous. One kilowatt equals 1,000 watts.', 'How many watts are recorded here?', '5,000','5'],
  4:['values = [0, None, 4]','None is used here for an absent reading. Zero records a measurement and must be kept.', 'How many measured values are present?', '2','1'],
  9:['expected = {"A", "B"}\npresent = {"A"}','Set subtraction keeps the items in the first set that are missing from the second.', 'If A, B and C are expected and B and C reported, which is missing?', 'A','B']
 },
 regex:{
  5:['/bay/i.test("BAY") → true','The i flag ignores differences between upper and lower case.', 'Does /sea/i match Sea?', 'Yes','No'],
  6:['/^Bay$/.test("Bay") → true','^ marks the beginning and $ the end. Together they require the pattern to cover this entire input.', 'Does /^Bay$/ accept Bayou?', 'No','Yes'],
  9:['/\\bBay\\b/.test("Bay trip") → true','A word boundary separates word characters from spaces or the ends of the text. Bay must stand alone here.', 'Which input contains SEA as a whole word?', 'SEA trip','SEAL']
 },
 fp:{
  5:['const a = [1]\nconst b = a','Both names point to the same array. Comparing arrays with === checks whether they are the same object.', 'What does a === b return here?', 'true','false'],
  6:['const next = [...queue, item]','The spread copies the entries into a new array. The new item goes last and the original array keeps its length.', 'If queue has 2 entries, how long is next?', '3','2'],
  9:['const a = add(q, 1)\nconst b = add(q, 2)','If add creates a fresh array each time, both calls start from the same unchanged q.', 'Starting with an empty q, what is b?', '[2]','[1, 2]']
 },
 science:{
  5:['a = np.array([[5, 2, 3], [1, 4, 6]])\na.shape → (2, 3)','For a table the first size counts rows and the second counts columns.', 'What is the shape of four rows with two columns each?', '(4, 2)','(2, 4)'],
  6:['a = np.array([7, 2, 9])\na[[True, False, True]] → [7, 9]','A Boolean mask has a yes or no choice for each entry. True keeps the item at the same position.', 'Which values survive [False, True, False] here?', '[2]','[7, 9]'],
  9:['len(values) = 3\nlen(mask) = 2','For this one-dimensional selection the mask needs one decision for every value. Two decisions leave one value uncovered.', 'How many mask entries does a vector of five values require?', '5','4']
 },
 ml:{
  5:['Prediction time 09:00\nReading received 09:10','A feature is a piece of information used to predict. This reading arrives ten minutes too late to be used at 09:00.', 'Which reading is available for a prediction at noon?', 'One received at 11:45','One received at 12:05'],
  6:['Training → validation → test','Train with one group. Compare choices on validation examples. Keep the test examples apart for one final assessment.', 'Which group helps you choose between two designs?', 'Validation','The untouched final test'],
  9:['Predict tomorrow’s demand\nExclude tomorrow’s actual total','Target leakage occurs when an input reveals an answer that would still be unknown at prediction time.', 'Which field would leak the answer when forecasting tomorrow’s sales?', 'Tomorrow’s final receipt total','Yesterday’s sales']
 },
 solar:{
  5:['Clock noon 12:00\nSolar noon 12:18','Solar noon is when the sun crosses the local meridian. Clock time follows a time zone, so those two moments can differ.', 'In this example, which happens first?', 'Clock noon','Solar noon'],
  6:['Azimuth 90° → east\nAzimuth 180° → south','Azimuth describes compass direction, measured clockwise from north here. Elevation describes height above the horizon.', 'Which measurement tells you whether the sun is to the east?', 'Azimuth','Elevation'],
  9:['elevation = -4\nelevation > 0 → False','A negative geometric elevation puts the sun below the horizon. This simple model only counts positive elevations as daytime.', 'Which reading passes the daytime test?', '3°','−3°']
 },
 three:{
  5:['camera.position.z = 5\ncamera.lookAt(0, 0, 0)','The camera sits five units along the z axis and points back toward the centre. This puts distance between it and a model at the origin.', 'Which position moves the camera farther back on the same side?', 'z = 8','z = 2'],
  6:['host.appendChild(renderer.domElement)','The renderer draws into a canvas. Append that canvas to a visible page element so the user can see the result.', 'What should you attach to the page?', 'The renderer’s canvas','The geometry data alone'],
  9:['renderer.setSize(800, 400)\ncamera.aspect = 800 / 400\ncamera.updateProjectionMatrix()','When a perspective view changes size, update the drawing area and the camera’s width-to-height ratio together.', 'What aspect ratio fits a 600 by 300 view?', '2','0.5']
 },
 blender:{
  5:['scene.unit_settings.system = "METRIC"','Units tell people how to interpret a measurement. Choosing metric display does not rebuild the object.', 'Which setting changes how distances are displayed?', 'The scene unit system','The object name'],
  6:['obj.name = "Tower"\nobj.data.name = "TowerMesh"','The object places a model in the scene. Its mesh data contains the shape. They can have separate names.', 'Which name belongs to the shape data?', 'TowerMesh','Tower'],
  9:['tower = bpy.data.objects.get("Tower")','A lookup returns the existing object or None. Check before creating another copy.', 'Which result means no object was found under that name?', 'None','An object named Tower']
 },
 jslibs:{
  5:['[...new Set([2, 2, 4])] → [2, 4]','A Set holds each distinct number once. Spreading the values back into an array gives the same result here as uniq.', 'What does uniq([1, 3, 1]) produce?', '[1, 3]','[1, 3, 1]'],
  6:['import uniq from "lodash-es/uniq.js"','A direct module path selects a specific utility. The library must provide that path.', 'Which operation does this import provide?', 'Removing duplicates','Grouping by category'],
  9:['uniq([]) → []','An empty input has no distinct values. Returning an empty array lets the next step process it normally.', 'How many IDs remain after removing duplicates from an empty list?', '0','1']
 },
 objpy:{
  5:['def __init__(self, name):\n    self.owner = name','Python calls this initializer on a new instance. The argument name supplies the value. self.owner keeps it on that instance.', 'Where can another method find the saved owner?', 'self.owner','The earlier local parameter alone'],
  6:['from dataclasses import dataclass\n@dataclass\nclass Trip:\n    port: str','The decorator can generate an initializer from the declared fields. Trip("Bay") stores Bay in port.', 'What is Trip("Pier").port?', 'Pier','Trip'],
  9:['owner: str = "guest"','A dataclass field can supply a default when the caller omits that argument. A supplied value takes its place.', 'If the caller supplies Jo, which owner is recorded?', 'Jo','guest']
 },
 objjava:{
  3:['this.cents = cents;','The field on this wallet and the method parameter share a name. this.cents picks the field. The right side reads the parameter.', 'Which side stores the amount on the wallet?', 'this.cents','The parameter alone'],
  5:['this.owner = Objects.requireNonNull(owner);','A constructor initializes a new object. This check rejects null before storing an owner, preventing an incomplete wallet.', 'What happens if the owner is null?', 'Construction fails at the check','It silently creates a name'],
  9:['if (cents < 0) throw new IllegalArgumentException();','Validate an opening balance before saving it. Here a negative number breaks the rule and zero is allowed.', 'Which starting balance passes?', '0','−1']
 },
 objjs:{
  5:['constructor(start) { this.n = start }','When a class instance is created with new, its constructor sets the initial state. Each instance has its own n.', 'What is n after new Counter(7)?', '7','0'],
  6:['const create = () => ({ n: 0 })','A factory is a function that makes an object. This one creates a fresh object each time it runs.', 'Do two calls share the same counter object?', 'No','Yes'],
  9:['const tick = counter.tick.bind(counter)','A callback may run without the object before the dot. bind remembers which object the method should use as this.', 'Which object will the bound method update?', 'counter','An unrelated button']
 },
 objcs:{
  5:['public int Level { get; private set; }','Outside code can read Level. Only code inside this class can use the setter to assign a new value.', 'Who can assign a new level here?', 'A method in the class','Any caller'],
  6:['ArgumentNullException.ThrowIfNull(name);','Check a required reference before storing it. This call stops construction when the name is null.', 'Which input is rejected by this check?', 'null','An empty string'],
  9:['if (gain < 0) throw new ArgumentOutOfRangeException();','A constructor can reject a value outside its allowed range before the new object is used.', 'Which initial gain is valid here?', '0','−2']
 },
 objcpp:{
  5:['Gauge(int n) : volume(n) {}','The initializer list gives volume a starting value before the constructor body runs. Members initialize in declaration order.', 'With Gauge(8), what starting value does volume receive?', '8','0'],
  6:['int level() const { return volume; }','The trailing const means this query can read ordinary member fields but cannot assign to them.', 'Which operation fits this method?', 'Read the volume','Increase the volume'],
  9:['if (n < 0) throw std::invalid_argument("volume");','Checking before accepting an invalid object protects every later use of its volume.', 'Which input triggers the exception?', '−3','0']
 },
 game:{
  5:['Spawn → walk to a tile → reveal a map','Sketch a short sequence the player can try. Give them a visible result for the first action.', 'What shows that the first action worked?', 'The map appears','The player has yet to move'],
  6:['Tap the door → door flashes','Input is what the player does. Feedback is the response that helps the player understand what happened.', 'In “press jump → character rises”, which is feedback?', 'The character rising','The key press'],
  9:['Tap outside the target → highlight the nearest target','A miss can show how to try again without granting a reward. Keep the cue close to the action.', 'What helps a beginner after a missed tap?', 'Highlight a valid target','Leave the screen unchanged']
 },
 pi:{
  5:['def read_temperature():\n    return device.read()','An adapter puts the device-specific call behind a function. The rest of the program uses that function, even when you replace the simulated device.', 'If the device API changes, where should its new call go?', 'In the adapter','In every chart label'],
  6:['lamp = False','In this simulation False means the indicator is off. A specified initial state makes startup predictable.', 'Before the first sample, what state does this choose?', 'Off','On'],
  9:['if sample is None:\n    warn()','None represents a missing reading. A measurement of zero is still data.', 'Which sample causes a warning?', 'None','0']
 },
 arduino:{
  5:['const int Lamp = 3;','This simulation uses virtual pin 3. Giving the pin a name means every instruction can refer to the same assignment.', 'If the simulation moves the lamp, what should change?', 'The named pin value','Every mention of the word Lamp'],
  6:['bool pressed = raw == LOW;','The simulated button has a pull-up. It reads HIGH at rest and LOW when pressed. The comparison turns this into a yes or no answer.', 'The input reads HIGH. Is the simulated button pressed?', 'No','Yes'],
  9:['previous = readButton();','Read the starting state before looking for changes. A button already held when the program starts should not count as a fresh press.', 'The button starts held and stays held. How many new presses occurred?', '0','1']
 },
 stm32:{
  5:['initClock();\ninitTimer();','In this model the timer depends on a running clock. Prepare the clock before starting its dependent timer.', 'Which block must be ready first?', 'Clock','Timer'],
  6:['mode = INPUT;','An input observes an external signal. An output sets a level. Choose a role for each simulated pin before using it.', 'Which mode reads a simulated switch?', 'Input','Output'],
  9:['if (!clockReady) return;','The exclamation mark reverses the test. A missing clock ends the routine before the simulated timer is used.', 'What happens if clockReady is false?', 'The routine exits','The timer starts anyway']
 },
 i2c:{
  5:['A releases · B pulls low → low','On the simulated shared line any participant pulling low wins. The line rises only when everyone releases it.', 'A pulls low and B releases. What level is observed?', 'Low','High'],
  6:['SCL = 1, SDA = 1','In an idle interval both clock and data sit high. A single sample can also occur during a transfer, so observe the sequence.', 'Which pair of levels would you expect while idle?', 'Both high','Both low'],
  9:['Clock low for 2 ms → 4 ms → 8 ms','Track elapsed time rather than waiting forever for the simulated clock. Compare it with the timeout in the exercise.', 'With a 5 ms timeout, which wait has exceeded it?', '8 ms','4 ms']
 },
 rs485:{
  4:['Time 1 · A = 4, B = 2\nTime 2 · A = 5, B = 3','A trace plots one value over time. Compare A and B at the same instant to find the difference.', 'Using A − B, what is the difference at time 2?', '2','3'],
  6:['A = 5, B = 3 → A − B = 2','A common change moves both readings together. A differential change alters the gap between them.', 'Only A rises to 6. What is the new gap?', '3','2'],
  9:['(5 + 1) − (3 + 1) = 2','In this arithmetic model the same offset cancels. The difference stays 2, although both readings changed.', 'What is (5 + 2) − (3 + 2)?', '2','4']
 },
 modbus:{
  7:['Fictional map · input registers\nFirst entry → offset 0 → power in kW','An offset counts from the start of a table. Record which convention the document uses and what each value measures.', 'If the first entry has offset 0, which offset names the third entry?', '2','3'],
  9:['Input register 2 → power\nHolding register 2 → limit','A fictional device can use the same offset in separate tables. Look up both the table and the offset.', 'Which pair identifies power in this map?', 'Input register, offset 2','Holding register, offset 2']
 },
 netplus:{
  5:['Frame [ packet [ data ] ]','A frame carries data over one local link. An IP packet travels inside it and can cross multiple links.', 'Which unit wraps the packet on a local Ethernet link?', 'An Ethernet frame','A second application message'],
  6:['TCP → ordered stream\nUDP → separate datagrams','TCP provides an ordered byte stream. UDP sends individual messages without guaranteeing arrival or order.', 'Which transport provides ordered delivery for a file transfer?', 'TCP','UDP'],
  9:['Same local network → destination reached locally','A router connects networks. Two hosts on the same subnet can communicate locally through a switch without crossing a router.', 'Two hosts in the same Ethernet subnet are connected to one switch. Must a router forward their local traffic?', 'No','Yes']
 },
 linux:{
  2:['$ whoami\njo','The $ marks the prompt. Type whoami without that symbol to see the account running the command. The next line is the result.', 'If whoami prints lee, which account ran the command?', 'lee','whoami'],
  3:['$ pwd\n/home/jo/bay','The working directory is the folder you are in. pwd prints its path from the top of the file system, marked by /.','What is the current folder in /home/lee/maps?', 'maps','home'],
  4:['$ ls -a\n.  ..  .notes  trips','ls lists names in a folder. Adding -a includes names beginning with a dot, which are normally hidden.', 'Which command can reveal .routes?', 'ls -a','pwd'],
  5:['/home/jo/bay\ncd ../maps\n→ /home/jo/maps','cd changes folder. A relative path starts where you are. Two dots move up one folder, then maps moves down into maps.', 'From /a/b, where does cd ../c take you?', '/a/c','/a/b/c'],
  6:['man ls','The command man opens a manual page when one is installed. Put the name of the command you want to learn after it.', 'Which command asks for the pwd manual?', 'man pwd','pwd'],
  9:['cd "Route Maps"','Quotes keep the words of one folder name together. Without quotes, the shell treats a space as a separator.', 'Which command targets one folder named Sea Logs?', 'cd "Sea Logs"','cd Sea Logs']
 },
 gitops101:{
  2:['git rev-parse --show-toplevel\n→ /projects/boat','The working tree contains the project files you can edit. This command shows its top folder, even from a subfolder.', 'Inside /projects/boat/src, which folder is the root in this example?', '/projects/boat','/projects/boat/src'],
  3:['git status --short\n M map.js','Status summarizes changed files. Here M marks an edit in the working tree that has yet to be staged.', 'Which file changed?', 'map.js','status'],
  4:['git diff\n- seats = 5\n+ seats = 6','git diff can show unstaged edits. A minus marks the old line. A plus marks the replacement.', 'What is the new seat count?', '6','5'],
  5:['git add -p\nStage this hunk?','Staging chooses content for the next commit. A hunk is a group of nearby changed lines. Choose y to include a group and n to leave it out.', 'A hunk contains only unrelated edits. Which response keeps it out?', 'n','y'],
  6:['git commit -m "Show remaining seats"','A commit records the staged changes. The short message describes the purpose of this snapshot.', 'Which changes does this command record?', 'The staged changes','Every unstaged edit too'],
  9:['Stage this hunk? → s','When Git offers s, it can split a mixed hunk into smaller groups. Review each before choosing what belongs.', 'Two unrelated edits are grouped and splitting is offered. How can you review them separately?', 'Split the hunk','Stage the whole hunk immediately']
 },
 devops:{
  2:['Commit → test → staging → release','Staging is a rehearsal environment. Test there before releasing to users.', 'Where can you rehearse an update without changing the public service?', 'Staging','The public release'],
  3:['Build finished at 10:00\nReview started at 10:15','A queue is work waiting for its next step. These fifteen minutes are waiting time.', 'An approval waits from 11:00 to 11:20. How long is the wait?', '20 minutes','11 minutes'],
  4:['Commit 10:00 → live 10:40','Lead time for a change counts all elapsed time from commit to live, including queues.', '5 minutes building and 10 waiting before release give what total?', '15 minutes','5 minutes'],
  5:['Build version 7 → test version 7 → release version 7','A build creates the package. A release makes that package available. Reusing it preserves what was tested.', 'Which package should follow a successful test of version 8?', 'The tested version 8','An untested rebuild'],
  6:['One change → fix a timetable typo','A small change with one purpose is easier to check and undo. Keep unrelated work separate.', 'Which change is simpler to review?', 'One fare label correction','A label correction and a new login system'],
  9:['Wait 5 min + work 3 min = 8 min','If the wait doubles, it becomes 10 minutes. The work still takes 3 minutes, so the new total is 13.', 'A 4-minute wait doubles. Work takes 2 minutes. What is the new total?', '10 minutes','12 minutes']
 },
 containers:{
  2:['bay/app:1.0','An image packages a program and its files. The part before the colon names its repository. The tag after it identifies a labelled version.', 'Which is the tag in bay/maps:2.0?', '2.0','bay/maps'],
  3:['Image A → container 1\nImage A → container 2','An image is a reusable template. Each running copy is a distinct container.', 'How many images are needed to start three copies of the same template?', 'One','Three'],
  4:['CMD ["node", "app.js"]','This default command starts node and passes the file name app.js to it.', 'Which file will node run by default?', 'app.js','CMD'],
  5:['docker logs demo\n→ Ready','Logs show messages written by a container. Here demo is the name and Ready is an example message.', 'Which command reads the messages of a container called bay?', 'docker logs bay','docker logs demo'],
  6:['Exited (0)','The main process finished. Zero normally means successful completion. A finished job can leave a stopped container.', 'Did a nonzero error code occur here?', 'No','Yes'],
  9:['Print a message → exit','A container stays running while its main process runs. A one-off task can exit normally as soon as its work ends.', 'What keeps a service container running?', 'A running main process','A printed greeting by itself']
 },
 iac:{
  2:['name = bay\ntype = service\nid = 27','An inventory records what exists. An identifier distinguishes resources even when their display names match.', 'Two services share a name. Which field distinguishes them here?', 'id','name'],
  3:['env = "practice"','An environment groups resources for one purpose. Isolate rehearsals from live users.', 'Where should a rehearsal take place?', 'Practice','Production'],
  4:['Declared 2 workers\nObserved 3 workers','Drift means the observed setup differs from the description. Compare the two before deciding what to change.', 'Declared 4 and observed 4. Is there a difference in count?', 'No','Yes'],
  5:['resource "demo" "bay" { }','In this sample declaration, demo is the resource type and bay is the local name. This is a simulator example.', 'In resource "service" "map" { }, which is the name?', 'map','service'],
  6:['Edit → plan → apply','A plan previews proposed changes. Review the preview before applying anything in this simulator.', 'Which step lets you inspect the expected changes?', 'Plan','Apply'],
  9:['Declared A and B\nObserved A, B and C','Compare the inventories. Investigate the extra resource and its owner before choosing an action.', 'Which item needs investigation?', 'C','A']
 },
 sre:{
  2:['Page returned · ticket missing','A successful response has to be usable. Receiving a page without the purchased ticket leaves this journey incomplete.', 'What counts as success here?', 'A complete, valid ticket','Any page at all'],
  3:['Start 12:00:01\nFinish 12:00:04','Duration is the finish time minus the start time. This request took 3 seconds.', 'From second 2 to second 7, how much time elapsed?', '5 seconds','7 seconds'],
  4:['8 completed + 2 failed = 10 requests','Traffic includes all attempts. Failed requests still contributed work.', 'How many attempts are there with 6 successes and 3 failures?', '9','6'],
  5:['Failed requests\n2 timeouts · 1 invalid response','Classifying failures by cause shows which problem recurs. A timeout means the wait exceeded a limit.', 'Which problem occurred more often?', 'Timeouts','Invalid responses'],
  6:['9 good / 10 eligible = 90%','A service indicator measures a defined result. Divide successful attempts by all attempts included in the measurement.', 'What is the success fraction for 4 good out of 5?', '80%','20%'],
  9:['Success = status OK and ticket complete','Both checks must pass. A successful status alone cannot reveal missing content.', 'The status is OK but the ticket is incomplete. Is that a good result?', 'No','Yes']
 }
};

export function transferCheck(id,position,title,idea,question){
  if(id==="react" && position===18){
    const name="key={person.name}", index="key={index}";
    return {
      ...question("Two crew members are named Jo. Sorting the list changes their positions. Each person has a unique, permanent id. Which key keeps each row attached to the same person?",
        "key={person.id}",[name,index],
        "A permanent id follows the same person through a sort. React can keep the correct row state even when names match."),
      guide:{title,idea:"Keys let React track individual items across list changes.",
        sample:"trips.map(trip => <Trip key={trip.code} trip={trip} />)",
        trace:"Each trip has a unique booking code. Reordering the trips changes their positions while the booking codes stay the same."},
      feedback:{[name]:"Both people are named Jo. Would the two rows receive different keys?",
        [index]:"Imagine the last person moves to the top. What happens to their position?"},
      codeChoices:true
    };
  }
  const row=checks[id]?.[position+1];
  if(!row)return;
  const [sample,trace,prompt,answer,other]=row;
  const guide={title,idea,sample,trace};
  // Include the example when a question refers back to it. On a phone the
  // example and the activity occupy different panels.
  return {...question(prompt+"\nEarlier example\n"+sample,answer,[other],answer+" · "+trace),guide,feedback:{[other]:trace}};
}
