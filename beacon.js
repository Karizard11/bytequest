// Public examples are independent of the mission inputs. Inputs are injected as
// declarations by the offline interpreter, never interpolated into learner code.
const units = new Map();
function lesson(n, title, idea, sample, trace, variant, prompt, answer, mistakes, why, mission, inputs, solution, need, starter='') {
  units.set(n, {title, idea, sample, trace, variant, prompt, answer, mistakes, why, mission, inputs, solution, need, starter});
}
const show=x=>'Console.WriteLine('+x+');'
const array=a=>'int[] data = {' + a.join(', ') + '};'
const sets=(...rows)=>rows.map(([a,result])=>[array(a),String(result)])
const text=(...rows)=>rows.map(([s,result])=>['string raw = '+JSON.stringify(s)+';',String(result)])
const nums=(...rows)=>rows.map(([n,r])=>['int n = '+n+';',String(r)])
const parse='bool valid = int.TryParse(raw, out int mode);'
const status='if (valid) {\n  Console.WriteLine(mode);\n}'
const loop='for (int i = 0; i < data.Length; i++) {\n  Console.WriteLine(data[i]);\n}'
const empty='if (data.Length == 0) {\n  Console.WriteLine("No readings");\n} else {\n  Console.WriteLine(data[0]);\n}'
const reading='foreach (int value in data) {\n  Console.WriteLine(value);\n}'
const list='List<int> readings = new List<int>();'
const flag='bool ready = n >= 5;'
lesson(4,'Read the latest value','A variable gives a value a name. Read each line from the top. A single = stores the result on its right in the name on its left.',
'int score = 2;\nscore = score + 3;\nConsole.WriteLine(score);','Start with 2. Read the old 2, add 3 and store 5 in the same place. Only the last line displays anything.',
['Print earlier','int score = 2;\nConsole.WriteLine(score);\nscore = score + 3;','The display already happened. Updating score cannot change a line you printed earlier.'],
'What number does the screen show?\nint fuel = 6;\nfuel = fuel - 2;\nConsole.WriteLine(fuel);','4',{'6':'That is the starting fuel. First take away 2.','2':'2 is how much the engine used. The screen shows what remains.'},'The second line replaces 6 with 4. The third reads that new value.',
'The dock already has n crates. Two arrive. Print the new total.',nums([3,5],[0,2],[9,11]),show('n + 2'))
lesson(5,'Let C# work out the type','A type describes the kind of value a name holds. With var, C# works out the type from the starting value. A whole number like 4 gives int. Quotes make text, called a string.',
'var count = 4;\nConsole.WriteLine(count + 1);','Here + adds two numbers, so the result is 5.',
['Add quotes','var count = "4";\nConsole.WriteLine(count + 1);','With text on the left, + joins the pieces into 41. The quotes themselves are not printed.'],
'What appears here?\nvar code = "7";\nConsole.WriteLine(code + 2);','72',{'9':'Check the quotes. Only two numbers add up to 9.','7':'The extra 2 is joined onto the end.'},'code contains text. Joining the characters 7 and 2 makes 72.',
'Use var to store twice n in a new variable, then print the variable. The * sign multiplies.',nums([3,6],[1,2],[8,16]),'var twice = n * 2;\n'+show('twice'),'\\bvar\\b')
lesson(6,'Give a fixed rule a name','A constant is a name for a value that must stay the same. Write const before the type. This makes it clear which part of a price calculation is fixed.',
'const int price = 3;\nint tickets = 2;\nConsole.WriteLine(price * tickets);','Two tickets at 3 each cost 6. The star means multiply.',
['Five tickets','const int price = 3;\nint tickets = 5;\nConsole.WriteLine(price * tickets);','The number of tickets changed. The price stayed at 3, so the total is 15.'],
'The ticket price must stay at 4. Which line prevents a later change?','const int price = 4;',{'int price = 4;':'An ordinary int can be reassigned.','var price = 4;':'var lets C# infer int. It does not freeze a value.'},'A later assignment to a constant is an error that C# catches before running the program.',
'Each lamp draws 5 watts. Declare a const int for that amount. Print the power for n lamps.',nums([3,15],[0,0],[7,35]),'const int watts = 5;\n'+show('watts * n'),'const int')
lesson(7,'Record a delivery','A line that prints a value reads it at that point in time. Use a second print after a change to see the difference.',
'int boats = 2;\nConsole.WriteLine(boats);\nboats = boats + 1;\nConsole.WriteLine(boats);','The first line of output records 2. Only the later one includes the arrival.',
['Two departures','int boats = 3;\nConsole.WriteLine(boats);\nboats = boats - 2;\nConsole.WriteLine(boats);','Start at 3. After two departures there is one boat.'],
'There are initially 4 crates. We print the count, deliver 3 more and print again. Which two numbers appear?','4 then 7',{'7 then 7':'The first print happened before the delivery.','4 then 3':'The delivery increases the total. It does not replace the old count.'},'Printing before and after the change records both states.',
'Five deliveries arrive. Show both counts on one line. For n = 2 print Before 2, after 7. Put the addition in parentheses so it runs before joining the text.',nums([1,'Before 1, after 6'],[0,'Before 0, after 5'],[8,'Before 8, after 13']),show('"Before " + n + ", after " + (n + 5)'))
lesson(8,'Build a dock receipt','When one price is fixed, store it once. Multiply the number of items by the price. Put a separate message above the result so a person knows what the number means.',
'const int price = 3;\nint items = 2;\nConsole.WriteLine("Cost");\nConsole.WriteLine(items * price);','The first output is text. The second is a number. Two items at 3 each cost 6.',
['One more item','const int price = 3;\nint items = 3;\nConsole.WriteLine("Cost");\nConsole.WriteLine(items * price);','The label stays the same. Three items now cost 9.'],
'A charge is 4 per boat. Three boats arrive. What should follow the label?','12',{'7':'Addition counts two separate amounts. Each boat needs the full charge.','4':'Four is the price of one boat.'},'Three groups of four make twelve.',
'Print a receipt on one line. Each ticket costs 2. For 3 tickets print Fee 6, including one space after Fee.',nums([4,'Fee 8'],[0,'Fee 0'],[7,'Fee 14']),show('"Fee " + (n * 2)'))
lesson(9,'When a number gets too big','An int can hold whole numbers up to 2,147,483,647. A long has more room. L after a number tells C# to treat it as a long before calculation.',
'long count = 2100000000L;\nConsole.WriteLine(count + 200000000);','The result is 2,300,000,000. It fits in a long. The practice lab only uses numbers small enough for exact arithmetic here.',
['Use a smaller count','long count = 20L;\nConsole.WriteLine(count + 5);','Small numbers also fit. A long is useful when a total may grow beyond the int range.'],
'A counter can reach three billion. Which declaration gives it room?','long total = 0;',{'int total = 0;':'Three billion is beyond the positive int limit.','var total = 0;':'The plain 0 makes this an int.'},'Plan for the largest possible number, even if the first reading is zero.',
'Start a long counter at 3000000000L. Add n and print the result.',nums([2,3000000002],[0,3000000000],[32,3000000032]),'long total = 3000000000L;\n'+show('total + n'),'\\blong\\b')
lesson(10,'Power the beacon','Separate fixed costs from quantities that change. Parentheses let you group the first calculation.',
'const int rate = 3;\nint hours = 4;\nConsole.WriteLine((hours + 1) * rate);','Include an extra hour first. Five hours at 3 units each need 15 units.',
['One fixed charge','const int rate = 3;\nint hours = 4;\nConsole.WriteLine(hours * rate + 1);','Now the extra 1 is a single unit, so the total is 13.'],
'Each of four lamps uses 3 units. Add one reserve lamp at the same rate. How many units?','15',{'13':'The extra lamp uses all three units.','12':'The reserve needs power too.'},'Five lamps multiplied by 3 gives 15.',
'Each lamp needs 4 units. Print the energy needed by n lamps plus two reserve lamps.',nums([4,24],[0,8],[1,12]),show('(n + 2) * 4'))
lesson(14,'Put values inside text','Interpolation means filling spaces in a message with values. In C#, $ before the opening quote turns on this feature. Each pair of braces marks a value to insert.',
'string name = "Beacon";\nint n = 3;\nstring label = $"{name}: {n}";\nConsole.WriteLine(label);','The braces become Beacon and 3. The colon and space stay exactly where you typed them. Creating label stores the message. WriteLine displays it.',
['Remove $','string name = "Beacon";\nint n = 3;\nConsole.WriteLine("{name}: {n}");','Without $, the braces are ordinary text. The names are printed instead of their values.'],
'What appears on the dock display?\nint n = 5;\nConsole.WriteLine($"Pier {n}!");','Pier 5!',{'Pier {n}!':'The $ tells C# to look inside the braces.','5':'Only the braces change. Keep the surrounding words and punctuation.'},'The placeholder becomes the current value of n. All the surrounding characters stay.',
'Use interpolation to display the number of lamps as Lamps: followed by a space and n.',nums([4,'Lamps: 4'],[0,'Lamps: 0'],[12,'Lamps: 12']),show('$"Lamps: {n}"'),'\\$')
lesson(15,'Turn text into a number','A console or sensor often sends text. Parsing asks whether the characters represent a whole number. int.TryParse gives you two things. The bool tells you if it worked. The out name receives the number, or zero if it failed.',
'string raw = "2";\n'+parse+'\n'+show('valid')+'\n'+show('mode'),'The text "2" can become an int. The call returns true and writes 2 into mode. Each WriteLine displays one value.',
['Try "west"','string raw = "west";\n'+parse+'\n'+show('valid')+'\n'+show('mode'),'Letters cannot become a whole number. valid is false and mode receives 0. Never use that zero as proof of success.'],
'What do valid and mode hold after this call?\nstring raw = "0";\n'+parse,'true and 0',{'false and 0':'Zero is a real number. It can be read successfully.','true and 1':'The bool says it worked. The number comes directly from the text.'},'The characters represent zero. Use valid to tell this apart from input like "west".',
'The lab supplies raw as text. Call int.TryParse, then label the outcome on one line. For "6" print Valid True, mode 6. For invalid text the flag is False and the mode is 0.',text(['14','Valid True, mode 14'],['west','Valid False, mode 0'],['0','Valid True, mode 0'],['-3','Valid True, mode -3']),parse+'\n'+show('"Valid " + valid + ", mode " + mode'),'TryParse')
lesson(16,'Turn a code into a label','A switch expression chooses a value. Read each arm as “when the input matches the left side, use the value after =>”. The underscore catches all remaining cases.',
'int mode = 1;\nstring label = mode switch {\n  1 => "On",\n  _ => "Off"\n};\n'+show('label'),'1 matches the first arm. The resulting text is stored in label and printed.',
['Another mode','int mode = 7;\nstring label = mode switch {\n  1 => "On",\n  _ => "Off"\n};\n'+show('label'),'7 has no named match, so the fallback arm supplies Off.'],
'Which label is chosen?\nint n = 2;\nstring state = n switch {\n  0 => "Stop",\n  1 => "Go",\n  _ => "Check"\n};\n'+show('state'),'Check',{'Go':'The second arm matches 1 only.','Stop':'The first arm matches 0 only.'},'No specific match means the fallback arm runs.',
'Use a switch expression. Display Low for 1, High for 2 and Unknown otherwise.',nums([2,'High'],[1,'Low'],[7,'Unknown'],[0,'Unknown']),'string label = n switch { 1 => "Low", 2 => "High", _ => "Unknown" };\n'+show('label'),'switch')
lesson(17,'Report a threshold reading','A Boolean is a value with two possible states. Here >= asks whether a value is at least 5. The answer decides which message appears.',
'int n = 5;\n'+flag+'\nif (ready) {\n  Console.WriteLine("Go");\n} else {\n  Console.WriteLine("Wait");\n}','The boundary value 5 counts. ready is true, so the first block runs and the other is skipped.',
['Below the limit','int n = 4;\n'+flag+'\nif (ready) {\n  Console.WriteLine("Go");\n} else {\n  Console.WriteLine("Wait");\n}','At 4, ready is false. The block after else is the one that runs.'],
'The beacon turns on at 8 or more. Which condition includes exactly 8?','n >= 8',{'n > 8':'Strictly greater excludes equality.','n < 8':'That selects readings below the threshold.'},'The equals sign in >= includes the boundary.',
'Print Ready when n is at least 10, otherwise print Charge.',nums([10,'Ready'],[11,'Ready'],[9,'Charge']),'if (n >= 10) { Console.WriteLine("Ready"); } else { Console.WriteLine("Charge"); }')
lesson(18,'Build a signal reader','Use a true or false result directly inside if. The code between the first braces runs only on success. The else block handles failure.',
'string raw = "9";\n'+parse+'\nif (valid) {\n  Console.WriteLine(mode + 1);\n} else {\n  Console.WriteLine("Check");\n}','Once parsing succeeds, mode is a number. Adding one gives 10.',
['Invalid reading','string raw = "x";\n'+parse+'\nif (valid) {\n  Console.WriteLine(mode + 1);\n} else {\n  Console.WriteLine("Check");\n}','The conversion failed, so the addition never runs. The station displays Check.'],
'The input is "west". Why is checking mode == 0 alone unreliable?','"0" also becomes 0.',{'Parsing always stops the program.':'TryParse returns a flag on failure.','0 means the sensor is off.':'The call can read the number zero successfully.'},'Use the returned Boolean to separate invalid text from a genuine zero.',
'Read raw. Print twice the number on success or Invalid on failure.',text(['8',16],['0',0],['bad','Invalid'],['-2',-4]),parse+'\nif (valid) { Console.WriteLine(mode * 2); } else { Console.WriteLine("Invalid"); }')
lesson(19,'Only display a valid number','raw is the incoming text. TryParse stores a number in mode and reports success through valid. An if without else can skip an action completely.',
'string raw = "2";\n'+parse+'\n'+status,'valid becomes true. The braces contain one instruction, so 2 appears.',
['Try "west"','string raw = "west";\n'+parse+'\n'+status,'valid is false. mode holds zero but nothing reads it. The program ends without printing a line.'],
'What is printed?\nstring raw = "bad";\n'+parse+'\n'+status,'No output',{'0':'mode contains 0, but the display is inside the skipped block.','False':'valid is tested rather than displayed.'},'Only a true condition enters the block. A successful conversion still does not tell you which mode numbers the device supports.',
'Print the number only if raw can be read as an integer. Leave the console empty for invalid text.',text(['3',3],['0',0],['west',''],['-5',-5]),parse+'\n'+status)
lesson(20,'Route a mode to the display','Separate two decisions. Can we read a number? If so, is it the mode the device accepts? == compares two values. A single = stores one.',
'string raw = "4";\n'+parse+'\nif (valid) {\n  if (mode == 1) { Console.WriteLine("On"); }\n  else { Console.WriteLine("Unknown"); }\n} else { Console.WriteLine("Invalid"); }','4 is an integer, so the first test passes. It is not 1. The inner else prints Unknown.',
['Try letters','string raw = "x";\n'+parse+'\nif (valid) {\n  if (mode == 1) { Console.WriteLine("On"); }\n  else { Console.WriteLine("Unknown"); }\n} else { Console.WriteLine("Invalid"); }','The outer test fails. We never ask which mode it was.'],
'A station accepts only 1. The text "99" arrives. Which check fails?','Allowed mode',{'Integer conversion':'99 is a valid whole number.','Neither check':'A valid number may still be unsupported.'},'Parsing handles representation. The station rule handles which values are allowed.',
'Parse raw. Print Off for 0 and On for 1. For other integers print Unknown. For unreadable text print Invalid.',text(['1','On'],['0','Off'],['4','Unknown'],['west','Invalid']),parse+'\nif (valid) { Console.WriteLine(mode switch { 0 => "Off", 1 => "On", _ => "Unknown" }); } else { Console.WriteLine("Invalid"); }')

lesson(24,'Stop before the end','An array stores values at numbered positions called indices. For three entries the positions are 0, 1 and 2. Length counts entries. In a for loop, i starts at zero, < checks the upper limit and i++ moves one place after each pass.',
array([8,3,6])+'\n'+loop,'i = 0 → 8, 1 → 3, 2 → 6. At 3 the test 3 < 3 is false. No fourth read occurs. Starting at zero keeps i nonnegative.',
['One step too far',array([8,3,6])+'\n'+loop.replace('<','<='),'With <=, 3 passes the test but data[3] does not exist. The lab shows where reading fails.'],
'Which index causes the first failed read?\n'+array([7,9])+'\n'+loop.replace('<','<='),'2',{'1':'Position 1 holds the second number, 9.','9':'9 is a value, not its position.'},'Two entries give positions 0 and 1. Stop when i reaches 2.',
'Repair the loop to print each reading once on its own line. Also handle an empty array.',sets([[4,8],'4\n8'],[[0],'0'],[[],''],[[2,7,5],'2\n7\n5']),loop,null,loop.replace('<','<='))
lesson(25,'Values or positions?','foreach gives you one value at a time. The word in connects the temporary name to its collection. Use for when you also need a position. Start a total outside the loop so earlier work survives.',
array([2,5])+'\nint sum = 0;\nforeach (int x in data) {\n  sum += x;\n}\n'+show('sum'),'The short form sum += x means sum = sum + x. Start at 0, add 2, then add 5. Print once after the loop.',
['Show each step',array([2,5])+'\nint sum = 0;\nforeach (int x in data) {\n  sum += x;\n  Console.WriteLine(sum);\n}','Printing inside the braces shows the running totals 2 and 7.'],
'Which numbers reach the screen?\n'+array([6,4])+'\n'+reading,'6 then 4',{'0 then 1':'Those are positions. foreach reads the values at them.','10':'This loop does not add anything.'},'The loop visits each entry in order. It never asks for a position.',
'Use foreach to total every value in data. Print the total once, even when the collection is empty.',sets([[3,8],11],[[],0],[[2,0,4],6]),'int sum = 0;\nforeach (int x in data) { sum += x; }\n'+show('sum'),'foreach')
lesson(26,'Collect readings as they arrive','An array has a fixed length. A List<int> can grow. The angle brackets say it holds whole numbers. new creates an empty list. Add puts one item at the end. Count tells you how many are in it.',
list+'\n'+show('readings.Count')+'\nreadings.Add(8);\n'+show('readings.Count'),'The empty list has Count 0. Adding the value 8 makes Count 1. This lab supplies the System.Collections.Generic import.',
['Add another 8',list+'\nreadings.Add(8);\nreadings.Add(8);\n'+show('readings.Count'),'Repeated values occupy separate places. Count becomes 2. The array property Length does a similar job for arrays.'],
'What does the last line print?\n'+list+'\nreadings.Add(0);\n'+show('readings.Count'),'1',{'0':'Zero is the value added. There is one item.','An error':'The list accepts any int, including 0.'},'Count describes how many items you added, regardless of their values.',
'Create a List<int>. Add n, then report the first item and list size. For n = 8 print First 8, count 1. Read both values from the list.',nums([7,'First 7, count 1'],[0,'First 0, count 1'],[11,'First 11, count 1']),list+'\nreadings.Add(n);\n'+show('"First " + readings[0] + ", count " + readings.Count'),'\\. Add \\(.*\\. Count')
lesson(27,'Report a buffer size','A buffer is a place to hold incoming readings. Put the array length into a message so the operator knows how much data has arrived. Place the property inside the braces.',
array([7,2])+'\n'+show('$"Samples: {data.Length}"'),'The two readings become a count of 2. Interpolation inserts this number after the space.',
['No readings',array([])+'\n'+show('$"Samples: {data.Length}"'),'Even an empty array has a length. Asking how many is safe when there are no entries.'],
'What does this report?\n'+array([0,0,0])+'\n'+show('$"Samples: {data.Length}"'),'Samples: 3',{'Samples: 0':'There are three zeros. Length counts entries.','Samples: 2':'2 is the final index, not the count.'},'Positions 0, 1 and 2 are three separate places.',
'Display Readings: followed by a space and the number of entries in data. The buffer changes on each test.',sets([[8,2,5,9],'Readings: 4'],[[],'Readings: 0'],[[0],'Readings: 1']),show('$"Readings: {data.Length}"'))
lesson(28,'Build a warning counter','A counter starts at zero. Increase it only when an entry matches a rule. Use ++ to add one. Keep the final display outside the loop.',
array([4,7,2])+'\nint hits = 0;\nforeach (int x in data) {\n  if (x > 4) hits++;\n}\n'+show('hits'),'4 equals the threshold so it does not pass. 7 adds one. 2 leaves the count at one.',
['Include 4',array([4,7,2])+'\nint hits = 0;\nforeach (int x in data) {\n  if (x >= 4) hits++;\n}\n'+show('hits'),'Changing just the comparison includes 4 as well as 7.'],
'How many readings are below 3 in [2, 3, 0, 5]?','2',{'3':'Below means strictly less. Skip the 3 itself.','1':'Zero counts as a reading below 3.'},'Both 2 and 0 meet the rule. We count matches instead of adding their values.',
'Print the number of entries below 5. Include zero readings in the count.',sets([[2,5,8,0],2],[[],0],[[5],0],[[1,4,3],3]),'int count = 0;\nforeach (int x in data) { if (x < 5) count++; }\n'+show('count'))
lesson(29,'Check before reading','A guard is a check that keeps an unsafe action from running. An empty array has no first item. Test its length first. Put the read only in the branch where an item exists.',
array([])+'\n'+empty,'Length is 0. The first branch prints No readings. The code after else is skipped, so data[0] is never read.',
['One zero',array([0])+'\n'+empty,'An array containing one zero has length 1. The else branch reads position 0 and prints its value, 0.'],
'Which output appears?\n'+array([0,9])+'\n'+empty,'0',{'No readings':'The first number is 0 but the length is 2.','9':'9 is at index 1. The code reads index 0.'},'Testing length and reading the first number answer different questions.',
'Print the first reading if there is one. Otherwise print Empty. No index may be read in the empty case.',sets([[7,2],'7'],[[],'Empty'],[[0],'0'],[[9],'9']),empty.replace('No readings','Empty'))
lesson(30,'Inspect the last reading','The first index is 0, so the last index is one less than the count. Check for at least one element before subtracting. Empty arrays have no last position.',
array([4,9,1])+'\nif (data.Length > 0) {\n  int last = data.Length - 1;\n  Console.WriteLine(data[last]);\n}','3 entries give last = 3 − 1 = 2. At index 2 we find the value 1.',
['Just one item',array([6])+'\nif (data.Length > 0) {\n  int last = data.Length - 1;\n  Console.WriteLine(data[last]);\n}','1 − 1 = 0. The first item is also the last item.'],
'Why does this fail with two entries?\n'+array([3,8])+'\nif (data.Length > 0) {\n  Console.WriteLine(data[data.Length]);\n}','It tries index 2. Only 0 and 1 exist.',{'The guard rejects two entries.':'2 > 0 is true. Execution reaches the read.','The last value is too large.':'8 is a valid value. Check the number inside the square brackets.'},'The guard handles emptiness. The index still needs to be one less than Length.',
'Build the last-reading display. Print No signal if empty. Otherwise print Latest: followed by a space and the last value.',sets([[8,3,9],'Latest: 9'],[[],'No signal'],[[0],'Latest: 0'],[[7,0,4,6],'Latest: 6']),'if (data.Length > 0) {\n  int last = data[data.Length - 1];\n  Console.WriteLine($"Latest: {last}");\n} else { Console.WriteLine("No signal"); }')

export function beaconPlan(n, question) {
  const card=units.get(n)
  if(!card)return
  const {title,idea,sample,trace,variant,prompt,answer,mistakes,why,mission,inputs,solution,need,starter}=card
  const guide={title,idea,sample,trace,changes:[variant],simulate:true}
  const prediction={...question(prompt,answer,Object.keys(mistakes),why),feedback:mistakes,guide}
  const task={l:{lang:'C#'},caption:mission,topic:'The game supplies the first line. Write the instructions below it.',start:starter,answer:solution,
    spec:{inputs,need},target:inputs[0][1],application:true,guide,why:trace}
  return {lead:idea,example:sample,meaning:trace,focus:title,mode:'Beacon workshop',tasks:[prediction,task],revision:[7,8,15,26].includes(n)?'receipt':'beacon'}
}
export const beaconTitle=n=>units.get(n)?.title

