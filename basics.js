// The learner predicts the original output, changes one part and then solves a new task.
const out=(output,need,hint)=>({output:String(output),need,hint})
const cases=(expr,rows,need,hint)=>({expr,rows,need,hint})
export function python(a){
a("Your first program",
"A program is a set of instructions a computer follows. Python is one language for writing them. Our first job is to make Byte speak by displaying text.",
"~print~ is a built-in function, a named action. The parentheses hold what you give it.|Quotes mark a piece of text, called a string. Python shows the characters between the quotes in the output panel. A space inside the quotes counts as a character.",
'print("@Hello@Ready@")',["Hello",'"Hello"',"print"],"The quotes tell Python where the text begins and ends. They stay in the code. Only Hello appears.",'Ready',
'Write a line that displays ~Welcome Byte~. Keep the capital letters and the space.','', 'print("Welcome Byte")',out('Welcome Byte','print\\s*\\(','Put your message inside quotation marks, then pass it to print.'))
a('Lines and comments','Python reads your file from the top down. Add a note to explain a decision to another person without making Python display it.',
'~#~ starts a comment. Python ignores the rest of that line.|Each call to ~print~ starts its output on a fresh line. To predict the output, skip the comments and follow the print calls in order.',
'# Begin\nprint("Map")\nprint("@Tent@Lamp@")',['Map then Tent','Begin then Map','Tent then Map'],'The first line is a note. The other two lines run in order.','Map\nLamp',
'Add a comment saying why you check supplies. Print ~Water~ and then ~Food~ on separate lines.','# \nprint("Water")','# Check supplies before leaving\nprint("Water")\nprint("Food")',out('Water\nFood','#[^\\n]*\\w','Start a note with # and add a second print call on its own line.'))
a('Give a value a name','A variable is a name you can use to find a value again. A meaningful name lets you read the next line without guessing what it means.',
'~name = "Pip"~ stores the text on the right under the name on the left.|~print(name)~ looks up the value. Quoting the word name would display those four letters instead.',
'name = "@Pip@Mira@"\nprint(name)',['Pip','name','No output'],'The name points to the string Pip. Assignment alone displays nothing. The second line reads the value and shows it.','Mira',
'Store ~Forest~ in a variable called ~zone~ and print the value of that variable.','zone = ""\n','zone = "Forest"\nprint(zone)',out('Forest','zone\\s*=.*[\\s\\S]*print\\s*\\(\\s*zone','Use zone without quotes in print.'))
a('Numbers and arithmetic','A number without quotes can take part in a calculation. Python evaluates the calculation before it displays the result.',
'~*~ multiplies, ~+~ adds and ~-~ subtracts. Multiplication happens before addition and subtraction.|Use parentheses to group the part that must run first. For example, ~(2 + 3) * 4~ gives 20.',
'print(2 + @3@5@ * 4)',['14','20','234'],'Three groups of four make twelve. Adding two gives fourteen.',22,
'You buy 3 packs with 5 gems each and find 2 extra gems. Print the result using multiplication and addition.','print()','print(3 * 5 + 2)',out(17,'(?=.*\\*)(?=.*\\+)','Use * for groups of equal size, then add the loose gems.'))
a('Text or number?','A value’s type tells Python which operations make sense. Text and numbers can look similar on screen yet behave differently.',
'~"4" + "2"~ joins two strings to make 42.|~int("4")~ converts digit text to a whole number. With two numbers, + means addition.',
'print(int("@4@7@") + 2)',['6','42','An error'],'Read from the inside out. Convert the text to a number, add 2, then display the sum.',9,
'The shop sends a cost as text. Convert ~cost~ to an integer, add a fee of 3 and print the total.','cost = "12"\n','cost = "12"\nprint(int(cost) + 3)',out(15,'\\bint\\s*\\(','Wrap cost in int before adding a number.'))
a('Clean up a string','Names typed by people can include spaces or inconsistent case. String methods are actions you call on a string using a dot.',
'~strip()~ removes spaces at both ends. It leaves interior spaces intact.|~lower()~ makes a lowercase copy. Save that as ~clean~. Printing ~clean.upper()~ shows a capitalised version without changing ~clean~.',
'signal = "  @Go@Wait@  "\nclean = signal.strip().lower()\nprint(clean.upper())',['GO','go','  go  '],'The outer spaces disappear and the remaining letters become capitals.','WAIT',
'Clean the callsign in ~tag~ and print it in lowercase. Use ~lower()~ for lowercase.','tag = "  ByTE  "\n','tag = "  ByTE  "\nprint(tag.strip().lower())',out('byte','(?=[\\s\\S]*\\.strip\\s*\\()(?=[\\s\\S]*\\.lower\\s*\\()','Chain strip() and lower() so the second call works on the first result.'))
a('Comparisons','A yes or no value is a boolean. Python spells the two possibilities True and False. A comparison produces one of them.',
'~>=~ means greater than or equal to. ~>~ excludes equality. Use ~<~ for less than and ~<=~ for less than or equal.|~==~ checks whether values are equal. A single ~=~ assigns a value to a name.',
'fuel = @3@2@\nprint(fuel >= 3)',['True','False','3'],'The threshold includes exactly three. Python prints the result of the comparison.','False',
'Print whether ~keys~ is exactly 2. Use the equality operator.','keys = 2\n','keys = 2\nprint(keys == 2)',out('True','==','Compare keys and 2 with ==.'))
a('Choose a branch','A condition is a yes or no question. An if statement lets your program choose an action based on the answer.',
'The colon ends the question. A branch is one possible path through the code. Indent the action by four spaces to show it belongs to that branch.|~else~ lines up with ~if~. Only the branch that matches the result runs.',
'energy = @1@0@\nif energy > 0:\n    print("Go")\nelse:\n    print("Rest")',['Go','Rest','Both'],'One is above zero, so Python runs the first print and skips the other one.','Rest',
'Print ~Open~ when there are at least 3 keys and ~Locked~ otherwise. Try changing keys to 2 after your first run.','keys = 3\n','keys = 3\nif keys >= 3:\n    print("Open")\nelse:\n    print("Locked")',out('Open','\\bif\\b[\\s\\S]*(?:>=|<=|>|<)','At least includes the boundary. Compare with >=.'))
a('Lists and positions','A list stores several values in order. Use one name for the whole collection and a position to retrieve one item.',
'Commas separate items inside square brackets. The first position, or index, is 0.|~gear[1]~ reads the second item. ~len(gear)~ counts the items, which is one more than the last index.',
'gear = ["rope", "map", "tent"]\ncount = len(gear)\nprint(gear[@1@0@])',['map','rope','tent'],'Counting from zero gives rope at 0, map at 1 and tent at 2. count holds 3. Only the item is printed. Index 3 would be past the end.','rope',
'Print the third supply, then print how many supplies are in the list.','supplies = ["food", "torch", "water", "map"]\n','supplies = ["food", "torch", "water", "map"]\nprint(supplies[2])\nprint(len(supplies))',out('water\n4','\\blen\\s*\\(','Use index 2, then count with len.'))
a('Update a list','You can change a list without creating a replacement. This is useful for an inventory that grows during play.',
'~[]~ creates an empty list. ~append(item)~ puts one value at the end.|The list changes in place. Each append increases its length by one. ~[-1]~ reads its last item.',
'bag = []\nbag.append("key")\nbag.append("@gem@orb@")\nprint(bag[-1])',['gem','key','2'],'The gem was appended last, so the index -1 finds it.','orb',
'Add ~shield~ to the existing list with append. Print the updated length.','items = ["boots"]\n','items = ["boots"]\nitems.append("shield")\nprint(len(items))',out(2,'\\.append\\s*\\(','Append to items, then print len(items).'))
a('Repeat with for','A loop repeats a block of instructions. A for loop takes the values in a collection one at a time.',
'On each pass, ~n~ is the next item. The indented line runs once for that item.|~+=~ adds to the old value and stores the result. Keep the last print outside the loop to print once.',
'total = 0\nfor n in [2, @3@6@]:\n    total += n\nprint(total)',['5','3','2 then 5'],'The first pass adds 2 to zero. The next pass adds 3 to that 2. Only the final total gets printed.',8,
'Use a for loop to total the weights. Print the result once after the loop.','weights = [4, 1, 7]\ntotal = 0\n','weights = [4, 1, 7]\ntotal = 0\nfor weight in weights:\n    total += weight\nprint(total)',out(12,'\\bfor\\b','Start at zero and add each weight to the running total.'))
a('Counting with range','Use range when you know how many times something should happen but have no list of items.',
'~range(3)~ supplies 0, 1 and 2. The stopping number is excluded.|~range(1, 4)~ supplies 1, 2 and 3. Its first number sets the start.',
'for n in range(1, @3@4@):\n    print(n)',['1 then 2','1 to 3','0 to 2'],'The loop starts at 1 and stops before 3. A stop of 4 would include 3.','1\n2\n3',
'Print the checkpoint numbers 3, 4 and 5 on their own lines using range.','','for n in range(3, 6):\n    print(n)',out('3\n4\n5','range\\s*\\(','The exclusive stopping number is one beyond the last checkpoint.'))
a('Stop a while loop','A while loop checks a condition before each pass. It is useful when the number of passes depends on a changing value.',
'~while charge > 0~ tests the charge before printing.|~-= 1~ subtracts one each time. Without this update a positive charge would keep the loop running forever.',
'charge = @2@3@\nwhile charge > 0:\n    print(charge)\n    charge -= 1',['2 then 1','2, 1, 0','Only 2'],'The test runs before each pass. At zero it fails. Starting at zero would skip the entire loop.','3\n2\n1',
'Count down from 4 to 1 with while. After the loop, print ~Launch~.','n = 4\n','n = 4\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Launch")',out('4\n3\n2\n1\nLaunch','while\\s','Update n in the loop and move the launch message back to the left edge.'))
a('Dictionaries','A dictionary keeps values under named keys. Choose it when a name such as fuel is more meaningful than a position such as 2.',
'Each entry pairs a key and a value with a colon. Braces group all entries.|~ship["fuel"]~ looks up one key. ~get(key, fallback)~ safely provides a default when a key is absent.',
'ship = {"fuel": 6}\nprint(ship.get("@fuel@food@", 0))',['6','0','fuel'],'The fuel key exists, so Python returns its stored 6. An existing value of zero would also count as present.',0,
'Read coins and then stars from the wallet. Use zero if stars is missing.','wallet = {"coins": 9}\n','wallet = {"coins": 9}\nprint(wallet["coins"])\nprint(wallet.get("stars", 0))',out('9\n0','\\.get\\s*\\(','The missing stars key needs a default.'))
a('Functions that return values','A function packages steps under a name. A parameter is a name for incoming data. A return value is the result a caller can use.',
'~def~ defines the function. Its indented body waits for a call.|The call supplies a value for ~n~. ~return~ sends the answer back. The outer print displays it.',
'def double(n):\n    return n * 2\n\nprint(double(@4@7@))',['8','4','Nothing'],'The call gives n the value 4. The function returns 8 to print. Without the call, defining double alone would display nothing.',14,
'Define ~cost(count)~ to return 3 per item. Our tests call it with different counts. A printed answer alone cannot be used by the caller.','def cost(count):\n    return 0','def cost(count):\n    return count * 3',cases('cost',[[[0],0],[[2],6],[[7],21],[[1],3],[[12],36]]))
a('Filter a collection','Sometimes you only want the items that meet a condition. Build a fresh result list so the caller keeps the original data.',
'Start with an empty list before the loop. Test each value and append only matches.|~return~ ends the whole function. Keep it outside the loop so all items get a turn.',
'def high(nums):\n    result = []\n    for n in nums:\n        if n > @2@1@:\n            result.append(n)\n    return result\nprint(high([1, 2, 3]))',['[3]','[2, 3]','3'],'The result is a list. Only 3 is strictly greater than 2.','[2, 3]',
'Write ~active(values)~ to return a list of the positive numbers, in order. Leave out zero.','def active(values):\n    result = []\n    return result','def active(values):\n    result = []\n    for n in values:\n        if n > 0:\n            result.append(n)\n    return result',cases('active',[[[[-1,3,0,2]],[3,2]],[[[]],[]],[[[5,5]],[5,5]]]))
a('Handle bad input','Converting text can fail. An exception is how Python signals that it could not finish an operation. Handle a failure where you know how to recover.',
'~try~ surrounds the operation that might fail. ~except ValueError~ catches invalid number text.|Catching a specific error keeps unrelated mistakes visible.',
'try:\n    print(int("@bad@8@"))\nexcept ValueError:\n    print("Retry")',['Retry','bad','0'],'The letters cannot form a whole number. Python skips the print and runs the handler.',8,
'Write ~parse(text)~. Return the number if the text is valid. Return 0 on ValueError.','def parse(text):\n    return int(text)','def parse(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0',cases('parse',[[['14'],14],[['oops'],0],[['-2'],-2]],'except\\s+ValueError','Keep only the conversion inside try.'))
a('Create an object','A class describes a kind of thing. Calling it makes an individual object, also called an instance. Each instance can remember its own data.',
'Python calls ~__init__~ on a new instance. The first parameter ~self~ refers to that instance.|~self.name = name~ copies the incoming name onto the object. A dot retrieves it later.',
'class Bot:\n    def __init__(self, name):\n        self.name = name\n\nbot = Bot("@Pip@Ada@")\nprint(bot.name)',['Pip','name','Bot'],'The object remembers the actual text passed to its constructor.','Ada',
'Create a ~Lamp~ class. Each new lamp stores its own color in ~self.color~.','class Lamp:\n    ','class Lamp:\n    def __init__(self, color):\n        self.color = color',{probes:[['Lamp("blue").color','blue'],['Lamp("gold").color','gold']],need:'class Lamp'})
a('Methods and state','A method is a function inside a class. It can change the data on a particular object. That data is called its state.',
'~add~ receives the current object automatically. You only pass the amount.|Calling it twice updates the same total. A new counter starts with its own zero.',
'class Counter:\n    def __init__(self):\n        self.n = 0\n    def add(self, amount):\n        self.n += amount\nc = Counter()\nc.add(2)\nc.add(@3@5@)\nprint(c.n)',['5','3','0'],'Each call adds to the previous value. A plain assignment would keep only the latest amount.',7,
'Complete ~Battery.use()~ so each call lowers charge by one but never below zero.','class Battery:\n    def __init__(self, charge):\n        self.charge = charge\n    def use(self):\n        pass','class Battery:\n    def __init__(self, charge):\n        self.charge = charge\n    def use(self):\n        if self.charge > 0:\n            self.charge -= 1',{probes:[['b.charge',1,'b = Battery(2)\nb.use()'],['b.charge',0,'b.use()\nb.use()'],['Battery(4).charge',4]]})
a('Project · Supply tracker','Combine a loop, a dictionary and a function to turn a list of collected items into a report. A report must work even when the list is empty.',
'~get(item, 0)~ reads the previous count or starts at zero. Adding one records this visit.|The left side stores the updated count under the same key. Return the finished dictionary once.',
'counts = {}\nfor item in ["map", "@map@key@"]:\n    counts[item] = counts.get(item, 0) + 1\nprint(counts["map"])',['2','1','0'],'Both visits use the key map. Its value goes from missing to 1 to 2.',1,
'Implement ~inventory(items)~. Count each item by name, ignoring empty strings. Return a dictionary. For two maps and a key, return ~{"map": 2, "key": 1}~.','def inventory(items):\n    counts = {}\n    return counts','def inventory(items):\n    counts = {}\n    for item in items:\n        if item != "":\n            counts[item] = counts.get(item, 0) + 1\n    return counts',cases('inventory',[[[['map','key','map']],{map:2,key:1}],[[['','coin',''] ],{coin:1}],[[[]],{}]],null,'Put an if inside the loop so empty strings never get counted.'))
}

export function javascript(a){
const fixture='<main style="background:#102542;color:white;padding:20px;border-radius:16px"><small style="letter-spacing:2px;color:#72efcd">BYTE RADIO · STUDIO 01</small><h2>Night waves</h2><button style="background:#77f3d3;color:#12334a;border:none;border-radius:22px;padding:10px 22px">Tune in</button> <output id="badge" aria-live="polite" style="font-weight:bold">Offline</output></main>'
const badge=label=>({check:'text("#badge")==="Offline" && click("button") && text("#badge")==='+JSON.stringify(label),hint:'Find the badge, then assign the message to its textContent inside the click handler.'})
a('Light up a live badge','Give a radio player a working Tune in button. Run the code and tap the button inside the preview.',
'~document\n  .querySelector~ finds an element on the page. The # means find it by its ID. ~const~ keeps a name for that element.|~onclick~ holds an action. The arrow introduces the code that runs on a click. Setting ~textContent~ replaces the words inside the badge.',
'const badge = document\n  .querySelector("#badge");\nconst play = document\n  .querySelector("button");\nplay.onclick = () => {\n  badge.textContent = "@On air@Live@";\n};',['On air','Offline','Tune in'],'The page starts offline. Clicking Tune in runs the action and replaces the badge text with On air.',badge('Live'),
'Make Tune in change the badge from Offline to ~Streaming~. Keep the change inside the click handler.',
'const badge = document\n  .querySelector("#badge");\nconst play = document\n  .querySelector("button");\nplay.onclick = () => {\n  \n};',
'const badge = document\n  .querySelector("#badge");\nconst play = document\n  .querySelector("button");\nplay.onclick = () => {\n  badge.textContent = "Streaming";\n};',badge('Streaming'),{view:true,fixture})
a('Inspect a playlist title','Use the browser console to inspect the text behind a playlist card.',
'~const~ names a value that will stay fixed. Strings hold text between quotes.|~console.log~ sends a value to the developer console. Pass the name without quotes to see its contents.',
'const title = "@Night waves@City pop@";\nconsole.log(title);',['Night waves','title','const'],'The log reads the title stored by the first line.','City pop',
'Store ~Deep beats~ in a constant called ~title~. Display its value.','const title = "";\n','const title = "Deep beats";\nconsole.log(title);',out('Deep beats','\\bconst\\s+title\\s*=[\\s\\S]*?\\blog\\s*\\(\\s*title\\b','Use the name title in the log call.'))
a('Update a listener counter','Your app needs to remember how many people are tuned in. Use let for a count that changes.',
'Numbers have no quotes. ~listeners += 2~ adds two to the previous count.|The update ~listeners -= 1~ removes one listener. Declare the name once and reuse it.',
'let listeners = 12;\nlisteners += @3@6@;\nconsole.log(listeners);',['15','123','3'],'Three new listeners join the original twelve.',18,
'Start with 20 listeners. Subtract 4 using ~-=~ and log the new count.','let listeners = 20;\n','let listeners = 20;\nlisteners -= 4;\nconsole.log(listeners);',out(16,'listeners\\s*-=','Update the existing listener count before logging it.'))
a('Text and numbers','A form often provides text, even when someone types digits. JavaScript can join text or add numbers using the same plus sign.',
'~"2" + 3~ joins characters to give 23. Convert numeric text before adding.|~Number(text)~ returns a number when the text describes one. The inner call runs first.',
'const text = "@2@7@";\nconsole.log(Number(text) + 3);',['5','23','2'],'Number converts the text to 2 before addition.',10,
'Convert ~volume~ to a number and add a boost of 5. Log the new level.','const volume = "10";\n','const volume = "10";\nconsole.log(Number(volume) + 5);',out(15,'\\bNumber\\s*\\(\\s*volume\\s*\\)','Convert the variable, then add 5 outside the Number call.'))
a('Build a sentence','A template literal builds text from ordinary words and values. Use it to keep the message readable.',
'Backticks surround the whole template. A dollar sign followed by braces marks a calculation or variable.|JavaScript replaces each placeholder with its value. Normal quotation marks do not perform this substitution.',
'const n = @3@6@;\nconsole.log(`Likes: ${n}`);',['Likes: 3','Likes: n','3'],'The label stays unchanged. The placeholder is replaced by the current count.','Likes: 6',
'Use a template literal to display ~Playing, Kai!~ using the player name.','const player = "Kai";\n','const player = "Kai";\nconsole.log(`Playing, ${player}!`);',out('Playing, Kai!','\\$\\{\\s*player\\s*\\}','Place the variable inside a template placeholder.'))
a('Compare without surprises','A boolean is either true or false. Strict equality checks both the value and its type.',
'~===~ compares two values. A single ~=~ assigns a value instead.|The number 3 and the string "3" have different types. Strict equality keeps them distinct.',
'console.log(@"3"@3@ === 3);',['false','true','3'],'One side is text and the other is a number, even though both look like 3.','true',
'Log whether ~status~ is exactly the string ~active~. Use strict equality.','const status = "active";\n','const status = "active";\nconsole.log(status === "active");',out('true','status\\s*===','Use three equals signs to compare.'))
a('Choose what happens','An if statement runs a block only when its condition is true. Use else for the alternative.',
'Parentheses surround the condition. Braces enclose each block.|~>=~ includes equality. ~>~ means strictly above the threshold.',
'const listeners = @2@3@;\nif (listeners >= 3) {\n  console.log("Live");\n} else {\n  console.log("Quiet");\n}',['Quiet','Live','Both'],'Two is below three, so execution enters the else block.','Live',
'Use if and else to log ~Pass~ for scores of 5 or higher and ~Retry~ for lower scores.','const score = 5;\n','const score = 5;\nif (score >= 5) {\n  console.log("Pass");\n} else {\n  console.log("Retry");\n}',out('Pass','\\bif\\s*\\(\\s*(?:score\\s*>=\\s*5|5\\s*<=\\s*score|score\\s*<\\s*5|5\\s*>\\s*score)\\s*\\)[\\s\\S]*?\\belse\\b','Test the exact boundary and keep both outcomes in separate blocks.'))
a('Build a tab bar','An array stores several values in order. You can find an item by its index or count all items with length.',
'Brackets create an array. Index 0 refers to its first element.|~push~ appends an item. A const array can change its contents while the name keeps referring to that same array.',
'const tabs = ["Home"];\ntabs.push("Mix");\nconsole.log(tabs[@0@1@]);',['Home','Mix','2'],'Appending Mix leaves Home at index 0. The new item has index 1.','Mix',
'Push ~Radio~ onto the array. Log the new length.','const menu = ["Explore", "Search"];\n','const menu = ["Explore", "Search"];\nmenu.push("Radio");\nconsole.log(menu.length);',out(3,'\\bmenu\\s*\\.\\s*push\\s*\\(\\s*([\\x27"\\x60])Radio\\1\\s*\\)[\\s\\S]*?\\bmenu\\s*\\.\\s*length\\b','Use .push to add an item and .length to read the size.'))
a('Read a stream card','Use an object to keep related information together. Each property has a name and a value.',
'Inside braces, a colon pairs a property name with its value. Commas separate properties.|A dot reads a named property. An unknown property gives undefined.',
'const card = {name: "Pip", listeners: 8};\nconsole.log(card.@name@listeners@);',['Pip','name','8'],'The property name is the lookup key and Pip is its stored value.',8,
'Add a numeric ~score~ property worth 7. Log it through the player object.','const player = {name: "Jo"};\n','const player = {name: "Jo", score: 7};\nconsole.log(player.score);',out(7,'player\\.score','Separate properties with a comma, then read the new field.'))
a('Repeat with for…of','A loop lets the same instructions handle each item in an array. Keep any running total outside the loop.',
'Each pass assigns the next item to ~n~. The braces define what repeats.|The final log is outside the braces. It runs once after all the values have been added.',
'let total = 0;\nfor (const n of [2, @4@7@]) {\n  total += n;\n}\nconsole.log(total);',['6','4','2 then 6'],'The running total becomes 2 and then 6. Only 6 is logged.',9,
'Add every price using for…of. Log the combined cost once.','const prices = [8, 3, 1];\nlet sum = 0;\n','const prices = [8, 3, 1];\nlet sum = 0;\nfor (const price of prices) {\n  sum += price;\n}\nconsole.log(sum);',out(12,'\\bof\\s+prices\\b','Put the addition inside the loop and log after the closing brace.'))
a('Functions and return','A function is a named block you can call with different inputs. The parameter is a local name for the input.',
'~function~ defines the operation. The body runs when you call it using parentheses.|~return~ hands a result back to the caller. Logging a value displays it but does not return it.',
'function triple(n) {\n  return n * 3;\n}\nconsole.log(triple(@2@4@));',['6','2','undefined'],'The call supplies 2. The function sends 6 to the outer log.',12,
'Define ~fare(stops)~. Return a base fare of 2 plus 3 per stop.','function fare(stops) {\n  \n}','function fare(stops) {\n  return 2 + stops * 3;\n}',cases('fare',[[[0],2],[[1],5],[[4],14]]))
a('Arrow functions and map','An arrow function is a short way to write a function. Passing a function to map lets the array call it for each item.',
'~n => n * 2~ takes n and returns twice its value. With one expression the return is implicit.|~map~ makes a new array with one result per input. ~join~ combines items into a string.',
'const values = [1, 3];\nconst next = values.map(n => n * @2@3@);\nconsole.log(next.join(", "));',['2, 6','1, 3','8'],'Map transforms both elements independently and preserves their order.','3, 9',
'Return a new array with one bonus point added to each score. Use map.','function bonus(scores) {\n  return scores;\n}','function bonus(scores) {\n  return scores.map(n => n + 1);\n}',cases('bonus',[[[[0,3]],[1,4]],[[[]],[]],[[[5]],[6]]],'\\.map\\(','Return the array that map produces.'))
a('Filter an array','Filter creates a shorter list by testing each item. The test is a function that returns true to keep an item.',
'~n > 2~ returns a boolean. Filter keeps the original n when that boolean is true.|Unlike map, filter decides membership and does not replace the values.',
'const keep = [1, 2, 4].filter(n => n > @2@1@);\nconsole.log(keep.join(", "));',['4','2, 4','true'],'The test is strict. Only 4 is larger than 2.','2, 4',
'Return a filtered array of scores of 5 or more. Keep 5 itself.','function qualify(scores) {\n  return scores;\n}','function qualify(scores) {\n  return scores.filter(n => n >= 5);\n}',cases('qualify',[[[[4,5,8]],[5,8]],[[[1,4]],[]],[[[]],[]]],'\\.filter\\(','Use a boolean expression inside filter.'))
a('JSON and data exchange','JSON is a text format that lets programs exchange data. A string of JSON must be parsed before you can use it as an object.',
'~JSON.parse~ converts JSON text to a JavaScript value. JSON keys use double quotes.|~JSON.stringify~ goes the other direction. It converts supported values into text.',
'const data = JSON.parse(\'{"likes":@8@9@}\');\nconsole.log(data.likes + 1);',['9','81','undefined'],'The value in the JSON is numeric. Parsing makes it available for addition.',10,
'Parse a JSON string containing a name property and return just the name.','function readName(text) {\n  return text;\n}','function readName(text) {\n  return JSON.parse(text).name;\n}',cases('readName',[[['{"name":"Jo"}'],'Jo'],[['{"name":"Mira","xp":1}'],'Mira']],'JSON\\.parse','Read the property on the parsed object.'))
a('Waiting for a promise','Some operations finish later. A promise represents a result that may still be on its way. An async function can pause for it using await.',
'~Promise.resolve~ creates an already successful promise for practice. ~await~ unwraps its value.|An async function also returns a promise. In this lab the outer script supports await so you can inspect it.',
'async function load() {\n  const n = await Promise.resolve(@4@7@);\n  return n + 1;\n}\nconsole.log(await load());',['5','4','A promise'],'Await gives the function the number 4. The second await gives log its final answer.',8,
'Write an async function that awaits the incoming promise and returns double its value.','async function doubleLater(pending) {\n  return 0;\n}','async function doubleLater(pending) {\n  const n = await pending;\n  return n * 2;\n}',{probes:[['await doubleLater(Promise.resolve(3))',6],['await doubleLater(Promise.resolve(8))',16]],need:'await\\s+pending'})
a('Project · Scoreboard','A scoreboard combines decisions and transformation. Break the job into readable steps so you can check the list after each one.',
'The first callback reads a property and keeps qualifying players. The next extracts a name.|A line starting with a dot continues the previous operation. The order matters because a name alone has no score.',
'const team = [{name:"Jo", xp:2}, {name:"Kai", xp:6}];\nconst names = team.filter(p => p.xp >= @5@2@)\n  .map(p => p.name);\nconsole.log(names.join(", "));',['Kai','Jo, Kai','6'],'Only Kai meets the five-point minimum. Mapping then selects the name.','Jo, Kai',
'Build ~leaders(team, minimum)~. Each player has name and xp. Return the names with xp at least minimum, in their original order. The minimum changes between tests.','function leaders(team, minimum) {\n  return [];\n}','function leaders(team, minimum) {\n  return team.filter(p => p.xp >= minimum)\n    .map(p => p.name);\n}',cases('leaders',[[[[{name:"Z",xp:2},{name:"Ada",xp:3}],3],["Ada"]],[[[],0],[]],[[[{name:'B',xp:0},{name:'A',xp:7}],0],['B','A']]],null,'Filter objects first, then read their names.'))
}

