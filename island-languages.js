// Each exercise has a worked edit (@old@new@), a mission gap («…») and optional
// alternate starting values. The game reruns the student's code for each case.
export const newLanguages=[
 ['rust','Rust','Build a rover load planner. Practice ownership, borrowing, vectors and Option in a Rust subset.','rust','#ffac87',a=>make(a,'Rust'),'After one language. Practise variables, loops and functions first.','Rover load planner'],
 ['go','Go','Build a dispatch service with slices, maps and functions in a Go subset. Also called Golang.','go','#63ddff',a=>make(a,'Go'),'After one language. Practise variables, loops and functions first.','Dispatch queue'],
 ['lua','Lua','Script a treasure game with tables, functions and events in a Lua 5.3 VM.','lua','#acafff',a=>make(a,'Lua'),'No experience needed','Treasure run']
]
export const extension={Rust:'rs',Go:'go',Lua:'lua',Ruby:'rb',PHP:'php'}
export function programText(lang,src){
 if(lang==='PHP')return '<?php\n'+src+'\n'
 const body=src.split('\n').map(line=>'    '+line).join('\n')
 return lang==='Go'?'package main\n\nimport "fmt"\n\nfunc main() {\n'+body+'\n}\n':lang==='Rust'?'fn main() {\n'+body+'\n}\n':src+'\n'
}
function make(add,lang){
 const rust=lang==='Rust',go=lang==='Go',lua=lang==='Lua'
 const chapters=['First instructions','Numbers and choices','State and repetition',...(rust?['Ownership and text','Collections and records','Reliable rover code']:go?['Slices and range','Maps and lookups','Dispatch functions']:['Tables and inventory','Functions and events','Game rules'])]
 const show=x=>rust?'println!("{}", '+x+');':(go?'fmt.Println':'print')+'('+x+')'
 const decl=(k,v,mut=false)=>rust?'let '+(mut?'mut ':'')+k+' = '+v+';':go?k+' := '+v:'local '+k+' = '+v
 const change=(k,op,x)=>lua?k+' = '+k+' '+op+' '+x:k+' '+op+'= '+x+(rust?';':'')
 const branch=(t,a,b)=>lua?'if '+t+' then\n  '+a+'\nelse\n  '+b+'\nend':'if '+t+' {\n  '+a+'\n} else {\n  '+b+'\n}'
 const loop=(t,body)=>lua?'while '+t+' do\n  '+body+'\nend':(rust?'while ':'for ')+t+' {\n  '+body+'\n}'
 const assign=rust?'let':go?':=':'local'
 let i=0
 function lesson(title,why,first,next,source,original,practice,because,goal,task,want,need,variants=[],hint=next){
  const expand=s=>s.replace(/¤([^¤]+)¤/g,(_,x)=>show(x))
  const src=expand(source),answer=expand(task).replace(/[«»]/g,''),start=expand(task).replace(/«[^»]*»/g,'')
  if(answer===start||String(original)===String(practice))throw Error(title)
  const row=answer.split('\n')[0]
  const swaps=variants.map(([v,w])=>[row,row.replace(/(= |:= ).*?(;?)$/,(_,op,end)=>op+v+end),String(w)])
  const lines=src.split('\n'),changedLine=lines.findIndex(x=>x.includes('@'))+1
  const clean=s=>s.replaceAll('~','').replaceAll(' / ',' ÷ ').replaceAll('|',' or ')
  const tour=[[1,first],[changedLine,next],[lines.length,because]].map(([n,s])=>n+'|'+clean(s)).join(' / ')
  const options=[...new Set([original,practice,typeof original==='number'?original+1:'No output','No output','Error'].map(String))].slice(0,3)
  add(title,why,first+'|'+next,src,options,because,{output:String(practice),hint:next},goal,start,answer,{output:String(want),need,swaps,hint},{lang,tour,gap:expand(task).indexOf('«'),group:chapters[Math.floor(i++/5)],changed:'The edit changes the output to '+practice+'. '+clean(next),contrast:clean(hint)})
 }
 const print=rust?'println!':go?'fmt.Println':'print'
 const subject=rust?'rover':go?'ferry':'treasure chest'
 const greeting=rust?'Rover online':go?'Fleet ready':'Chest open'
 lesson('Your first '+lang+' message','The '+subject+' needs a status display. A program is a list of instructions. Run this one and look below the editor for its output.',
  rust?'~println!~ is a macro that writes a line. Keep the exclamation mark, parentheses and final semicolon.':go?'~fmt~ is a package of formatting tools. The dot selects ~Println~, which writes one line. The game includes the import for you.':'~print~ writes a line to the output. Put the value you want to display between its parentheses.',
  'Text inside quotes is called a string. The quotes mark where the message starts and ends.',
  print+'("@Hello@Ready@")'+(rust?';':''),'Hello','Ready','Only the letters inside the quotes appear. The program adds a line break.',
  'Write one instruction to display ~'+greeting+'~. Match the capitals and the space.','«'+print+'("'+greeting+'")'+(rust?';':'')+'»',greeting,print.replace('.','\\.'))
 const label=rust?'station':go?'port':'player'
 lesson('Give a value a name','A variable lets you reuse a value by name. Choose a name that tells the next reader what the information means.',
  rust?'~let~ introduces a name. The equals sign binds the text on the right to that name.':go?'~:=~ declares a local variable and gives it a starting value. Go infers its type from that value.':'~local~ keeps a name in the current section of code. The equals sign gives it a starting value.',
  rust?'Each ~{}~ in the format string is a slot. The next argument fills it.':'Print the name without quotes to read its value. Quoting the name would display its spelling.',
  decl(label,'"@Bay@Reef@"')+'\n'+show(label),'Bay','Reef','The second line looks up '+label+' and displays the stored text.',
  'Display the supplied ~'+label+'~ by referring to its name.',decl(label,'"Nova"')+'\n«'+show(label)+'»','Nova',assign,[['"Vale"','Vale']])
 const units=rust?'cells':go?'tickets':'coins'
 lesson('Count with integers','An integer represents a whole number. Use numbers for quantities you intend to add. Text such as ~"3"~ has different rules.',
  'Store the starting count in ~'+units+'~. A number is written without quotes.','The plus sign combines numbers. This expression calculates a new value and leaves the stored count alone.',
  decl(units,'@3@5@')+'\n¤'+units+' + 2¤',5,7,'Begin with three and add two. The displayed total is five.',
  'Display the count after collecting four more '+units+'. Use addition.',decl(units,6)+'\n«¤'+units+' + 4¤»',10,'\\+',[['0',4],['11',15]])
 lesson('Subtract a cost','A subtraction has a direction. Name the starting amount and take the cost away from it.',
  'The left side of a subtraction is the amount you start with.','A cost of two takes two units away. Reversing the operands would change the sign.',
  decl('stock',9)+'\n¤stock - @2@7@¤',7,2,'Nine available minus two used leaves seven.',
  'Use subtraction to display how much stock remains after spending five.',decl('stock',12)+'\n«¤stock - 5¤»',7,'-',[['5',0],['20',15]])
 lesson('Price a batch','Multiplication counts equal groups without repeating the same addition. Keep the quantity separate from the price.',
  'The variable counts groups. The number after the star tells you how much each group costs.','A star multiplies the operands. Change the price and compare the new result.',
  decl('boxes',3)+'\n¤boxes * @4@2@¤',12,6,'Three groups of four cost twelve.',
  'Each box costs six. Multiply to display the total for the supplied number of boxes.',decl('boxes',5)+'\n«¤boxes * 6¤»',30,'\\*',[['0',0],['2',12]])
 const div=lua?'//':'/'
 lesson('Pack complete groups','When each crate holds the same number of items, integer division counts how many crates you can fill.',
  'We have eleven items. One group needs three items.',lua?'~//~ rounds the quotient down. A single slash can return a fraction.':'Both operands are integers. Division drops the fractional part, so a partial crate does not count.',
  decl('items',11)+'\n¤items '+div+' @3@4@¤',3,2,'Three full groups use nine items. The two extras cannot fill another crate.',
  'Count full groups of four using integer division.',decl('items',19)+'\n«¤items '+div+' 4¤»',4,div,[['3',0],['20',5]])
 lesson('Find the leftovers','The remainder tells you what stays behind after making full groups. It is also useful for cycling through turns.',
  'Start with eleven items again. The percent sign asks for a remainder.','Try removing groups of three until fewer than three remain.',
  decl('items',11)+'\n¤items % @3@5@¤',2,1,'Three groups use nine. Eleven minus nine leaves two.',
  'Use the remainder operator to display the leftovers after making groups of six.',decl('items',20)+'\n«¤items % 6¤»',2,'%',[['18',0],['5',5]])
 lesson('Choose the order of operations','A formula can give a plausible but wrong answer if the operations run in the wrong order. Use parentheses to group a subtotal.',
  'Multiplication normally happens before addition.','Here the parentheses make the bonus part of each group before we multiply.',
  decl('base',4)+'\n¤(base + @1@3@) * 2¤',10,14,'First add one to four. Then double five. Without parentheses the result would be six.',
  'Add two to the base and then triple the entire amount. Group the addition.',decl('base',5)+'\n«¤(base + 2) * 3¤»',21,'\\+',[['0',6],['8',30]])
 lesson('Ask a yes or no question','A Boolean value is either true or false. A comparison produces one of these answers without changing the values.',
  'Read ~>=~ as greater than or equal to. Equality matters at the exact boundary.','Move the count just below the minimum. The same question now has a different answer.',
  decl('count','@4@3@')+'\n¤count >= 4¤','true','false','Four is exactly enough. The equals part of the operator includes it.',
  'Display whether the count reaches at least seven.',decl('count',8)+'\n«¤count >= 7¤»','true','[<>]',[['7','true'],['6','false']])
 const and=lua?'and':'&&'
 lesson('Combine two conditions','A valid group must have at least one member and fit the available space. Both rules need to hold.',
  'The first comparison rejects zero. The second puts a ceiling on the group size.','~'+and+'~ requires both sides to be true. Test a value at either edge.',
  decl('size','@3@0@')+'\n¤size > 0 '+and+' size <= 4¤','true','false','Three is positive and no larger than four, so the group fits.',
  'Use two comparisons together. Accept sizes from two through six, including both endpoints.',decl('size',6)+'\n«¤size >= 2 '+and+' size <= 6¤»','true',and,[['1','false'],['2','true'],['7','false']])
 lesson('Choose one action','An if statement lets the program decide which instructions to run. Keep the normal and fallback paths easy to spot.',
  'The condition follows ~if~. Read it as a question about the current count.',lua?'~then~ starts the first path. A false condition jumps to ~else~. The word ~end~ closes the choice.':'Braces group the instructions for each path. When the condition is false, only the ~else~ block runs.',
  decl('count','@0@2@')+'\n'+branch('count == 0','¤"Empty"¤','¤"Ready"¤'),'Empty','Ready','Two equals signs compare values. Zero equals zero, so the first block runs.',
  'Use if and else. Display ~Full~ for counts of ten or more and ~Open~ otherwise.',decl('count',9)+'\n«'+branch('count >= 10','¤"Full"¤','¤"Open"¤')+'»','Open','\\bif\\b',[['10','Full'],['11','Full']])
 lesson(rust?'Change a stored value':go?'Declare once, update later':'Update a local score','State is information a program remembers between instructions. Use an update when the next instruction should see a new value.',
  rust?'A Rust binding normally keeps its first value. Add ~mut~ to allow a later change.':go?'Use ~:=~ once to introduce the variable. Later updates use ~=~ or a compound assignment.':'Read the old value on the right before assigning the result to the name on the left.',
  lua?'The next line adds points and stores the new total back in score.':'~+=~ adds the amount to the current value and stores the result back in the same variable.',
  decl('score',5,true)+'\n'+change('score','+','@3@1@')+'\n¤score¤',8,6,'Score starts at five, becomes eight, and keeps that value until the print call.',
  'Update score by subtracting two before the final line reads it.',decl('score',10,true)+'\n«'+change('score','-',2)+'»\n¤score¤',8,'-',[['2',0],['4',2]])
 const repeat=(v,b)=>decl('steps',v,true)+'\n'+loop('steps < '+b,change('steps','+',1))+'\n¤steps¤'
 lesson('Stop a loop','A loop repeats instructions while a condition holds. Decide what changes on each pass and what makes the loop stop.',
  'Check the starting value before entering the loop. If the test is already false, the body runs zero times.',
  'Each pass adds one. The condition is checked again before the next pass.',
  repeat(1,'@4@6@'),4,6,'The counter visits two, three and four. Four is no longer below four.',
  'As long as steps is below five, keep increasing it by one. Leave higher inputs alone.',decl('steps',2,true)+'\n«'+loop('steps < 5',change('steps','+',1))+'»\n¤steps¤',5,rust?'while':go?'for':'while',[['0',5],['8',8]])
 const sum=(v,gap)=>decl('left',v,true)+'\n'+decl('total',0,true)+'\n'+loop('left > 0',(gap?'«':'')+change('total','+','left')+(gap?'»':'')+'\n  '+change('left','-',1))+'\n¤total¤'
 lesson('Remember a running total','An accumulator holds a result as it grows. Keep it outside the loop so it survives every pass.',
  'Start total at zero, the value for an empty sum. The variable left counts down.','Add the current count before subtracting one. Reversing those lines would miss the largest number.',
  sum('@3@4@',false),6,10,'The additions are three, two and one. The accumulator finishes at six.',
  'Fill the loop body so total collects each value from left down to one.',sum(5,true),15,'\\+',[['0',0],['2',3]])
 lesson('Milestone · Count full loads','A loop can take a whole batch at a time. The counter tracks completed batches while stock tracks unprocessed items.',
  'Only enter the loop if enough items remain for one more batch.','Remove a batch and increase the counter together. Otherwise the answer or the stopping condition will be wrong.',
  decl('stock','@8@9@',true)+'\n'+decl('loads',0,true)+'\n'+loop('stock >= 3',change('stock','-',3)+'\n  '+change('loads','+',1))+'\n¤loads¤',2,3,'Eight drops to five, then two. Two cannot fill the third load.',
  'Count full loads of four with a loop. Reduce stock and increment loads on each pass.',decl('stock',13,true)+'\n'+decl('loads',0,true)+'\n«'+loop('stock >= 4',change('stock','-',4)+'\n  '+change('loads','+',1))+'»\n¤loads¤',3,rust?'while':go?'for':'while',[['3',0],['4',1],['20',5]])
 if(rust)rover(lesson)
 if(go)dispatch(lesson)
 if(lua)treasure(lesson)
 if(i!==30)throw Error(lang+' '+i)
}
function rover(L){
 L('Ownership and moves','An owned String manages its text. Assigning it to a second name transfers ownership. Rust prevents using the old name after the move.',
 'String::from builds owned text from a quoted literal.','The second binding takes ownership. Print the new owner. Try printing the original name to see the diagnostic.',
 'let call = String::from("@Sky@Bay@");\nlet radio = call;\n¤radio¤','Sky','Bay','The text is still Sky. Only the name that owns it changed.',
 'Move tag into a new binding named badge. The last line reads badge.','let tag = String::from("Scout");\n«let badge = tag;»\n¤badge¤','Scout','badge\\s*=\\s*tag\\s*;',[['String::from("Pilot")','Pilot']])
 L('Borrow without taking','A shared reference gives another part of your program permission to read a value. The owner can keep using it.',
 'The String belongs to name.','The ampersand borrows the value. Both names can read the same text while the shared borrow is active.',
 'let name = String::from("@Pip@Dot@");\nlet view = &name;\nprintln!("{} {}", view, name);','Pip Pip','Dot Dot','Each slot reads the same text without transferring ownership.',
 'Borrow tag as view. Display the owner and the reference with the provided line.','let tag = String::from("Ice");\n«let view = &tag;»\nprintln!("{} {}", tag, view);','Ice Ice','&\\s*tag',[['String::from("Oak")','Oak Oak']])
 L('Clone an independent label','When two owners need to change text independently, clone creates a separate copy. For read-only access a borrow avoids that extra work.',
 'The first name owns the original.','Clone the text before using push_str to append a suffix to the mutable copy.',
 'let tag = String::from("R");\nlet mut copy = tag.clone();\ncopy.push_str("@1@2@");\nprintln!("{} {}", tag, copy);','R R1','R R2','The original stays R. Only the copy gets a digit.',
 'Clone tag into a mutable backup. Append the suffix ~-B~ to backup.','let tag = String::from("North");\n«let mut backup = tag.clone();\nbackup.push_str("-B");»\nprintln!("{} {}", tag, backup);','North North-B','\\.clone\\(',[['String::from("E")','E E-B']])
 L('Clean a call sign','Spaces at either end can make two labels look different to the computer. Trim returns a view of the middle text.',
 'Spaces inside quotes are part of the input.','Call trim with empty parentheses. Spaces between words are preserved.',
 'let tag = "  @A B@Sky@  ";\n¤tag.trim()¤','A B','Sky','The leading and trailing spaces disappear. The middle space stays.',
 'Use trim to display the cleaned station label.','let label = " West  ";\n«¤label.trim()¤»','West','\\.trim\\(',[['" A D "','A D']])
 L('Count UTF-8 bytes','A device stores text as bytes. A letter can need more than one byte. Check byte length when planning storage.',
 'The literal is stored using UTF-8. Plain English letters each use one byte.','The len method on text counts bytes. Try the accented letter in Practice.',
 'let tag = "@A@é@";\n¤tag.len()¤',1,2,'A fits in a single byte. The accented letter needs two.',
 'Display the byte length of the supplied tag.','let tag = "café";\n«¤tag.len()¤»',5,'\\.len\\(',[['"AB"',2],['"éé"',4]])
 L('Index a fixed array','Use an array when the number of readings is fixed. Store values of one type together.',
 'Brackets enclose the list. The first reading has index zero.','Use a second pair of brackets to select one slot. Index two reads the third item.',
 'let data = [4, 8, 9];\n¤data[@0@2@]¤',4,9,'Index zero selects four, the first reading.',
 'Display the second reading by index.','let data = [9, 2, 7];\n«¤data[1]¤»',2,'data\\s*\\[',[['[5, 8, 1]',8]])
 L('Pair values in a tuple','A tuple groups a fixed set of related values. Each position can have a different type.',
 'Parentheses group a label and a number.','A dot followed by a position selects a field. Counting starts at zero.',
 'let part = ("cell", @3@7@);\n¤part.1¤',3,7,'The second field stores the quantity.',
 'Print the label in the first field of item.','let item = ("motor", 5);\n«¤item.0¤»','motor','\\.0',[['("wheel", 3)','wheel']])
 L('Grow a vector','A vector is a list whose length can change. Use it when new readings arrive after the program starts.',
 'The vec! macro creates a vector. Use mut so push can change it.','Push adds one value to the end. The new slot follows the original two.',
 'let mut data = vec![2, 3];\ndata.push(@4@8@);\n¤data[2]¤',4,8,'The appended reading is at index two.',
 'Append the reading 9 to data. The final line reports the new length.','let mut data = vec![4, 7];\n«data.push(9);»\n¤data.len()¤',3,'\\.push\\(\\s*9\\s*\\)',[['vec![1]',2]])
 L('Look for a reading','Use a membership test when you only need to know whether a value occurs. The result is a Boolean.',
 'The readings are integers.','Pass a reference to the value you are seeking. The contains method can stop at the first match.',
 'let ids = [3, 6, 9];\n¤ids.contains(&@6@5@)¤','true','false','Six appears in the second slot, so the search succeeds.',
 'Use contains to check whether the ID 7 occurs.','let ids = [1, 7, 4];\n«¤ids.contains(&7)¤»','true','\\.contains\\(',[['[1, 2, 3]','false']])
 L('Name fields with struct','A struct gives related fields names. Prefer names when forgetting the order of two integers could cause a mistake.',
 'Declare the shape of a Pack. Each field stores an i32, a signed 32-bit integer.','Build one Pack by supplying both fields. A dot reads one field by name.',
 'struct Pack { mass: i32, count: i32 }\nlet pack = Pack { mass: @4@6@, count: 2 };\n¤pack.mass * pack.count¤',8,12,'Two items at four units each have a combined mass of eight.',
 'Use the supplied Pack type to build a pack of three items, each of mass five.','struct Pack { mass: i32, count: i32 }\n«let pack = Pack { mass: 5, count: 3 };»\n¤pack.mass * pack.count¤',15,'mass\\s*:\\s*5')
 L('Handle a missing reading with Option','Popping an empty vector cannot produce a reading. Rust represents a possible value with Option. Some holds an item and None means it was absent.',
 'Pop removes the last item if there is one.','Use unwrap_or to supply a default for None. It leaves an existing value alone.',
 'let mut data = vec![@8@2@];\nlet last = data.pop();\n¤last.unwrap_or(0)¤',8,2,'The vector had a reading, so the default was unnecessary.',
 'Pop one reading. Display it or use 0 when there is no reading.','let mut data = vec![5, 7];\n«¤data.pop().unwrap_or(0)¤»',7,'\\.pop\\(',[['vec![]',0],['vec![9]',9]])
 L('Match a status code','A match expression turns several possible inputs into one value. Include a catch-all arm when more inputs are possible.',
 'The expression compares the code against patterns in order.','An arrow connects each pattern to its result. The underscore covers every remaining case.',
 'let code = @1@4@;\nlet text = match code { 1 => "Go", _ => "Hold" };\n¤text¤','Go','Hold','The input matches the first arm, so text receives Go.',
 'Use match to map 0 to Idle, 1 to Drive and anything else to Stop.','let mode = 1;\n«let status = match mode { 0 => "Idle", 1 => "Drive", _ => "Stop" };»\n¤status¤','Drive','\\bmatch\\b',[['0','Idle'],['5','Stop']])
 L('Return a computed value','A function names a reusable calculation. Its signature describes the input type and the output type.',
 'The arrow gives the return type. The final expression has no semicolon because it supplies the result.','The call supplies a number for x. Substitute it into the body before calculating.',
 'fn double(x: i32) -> i32 { x * 2 }\n¤double(@4@6@)¤',8,12,'The function multiplies four by two and returns eight to the print call.',
 'Write a function named fee that takes an i32 and returns three times its input plus one.','let units = 5;\n«fn fee(x: i32) -> i32 { x * 3 + 1 }»\n¤fee(units)¤',16,'fn\\s+fee',[['0',1],['8',25]])
 L('Loop over a range','A range generates integers in order. Use it to visit positions or count numbered stages.',
 'Start an accumulator before the loop.','Two dots exclude the end. Adding an equals sign includes it. Compare the two sums.',
 'let mut total = 0;\nfor i in 1@..@..=@4 {\n  total += i;\n}\n¤total¤',6,10,'The loop visits one, two and three. Four is excluded.',
 'Use a for loop to sum the numbers from one through limit inclusive.','let limit = 5;\nlet mut total = 0;\n«for i in 1..=limit {\n  total += i;\n}»\n¤total¤',15,'\\bfor\\b',[['0',0],['3',6]])
 L('Project · Rover load planner','A rover has limited space. Process readings in order and keep a running mass. Use a condition to skip items that would exceed the limit.',
 'A for loop over a vector gives you each mass directly. The loop consumes this vector.','Compare the proposed total to the limit before committing it. A rejected item leaves room for a later, smaller one.',
 'let loads = vec![4, @5@2@, 3];\nlet mut total = 0;\nfor mass in loads {\n  if total + mass <= 7 {\n    total += mass;\n  }\n}\n¤total¤',7,6,'Take four, skip five, then take three. The result fits exactly.',
 'Use a for loop over loads. Take a mass only if it keeps the running total at or below 10. Keep trying later items and display the final mass.','let loads = vec![7, 6, 2, 3];\n«let mut total = 0;\nfor mass in loads {\n  if total + mass <= 10 {\n    total += mass;\n  }\n}\n¤total¤»',9,'for\\s+\\w+\\s+in',[['vec![10, 1]',10],['vec![11, 2, 4]',6],['vec![12]',0]],'Start total at zero outside the loop. Add the current mass only inside the successful branch.')
}

function dispatch(L){
 L('Create a slice','A slice is a view of a sequence. Store a variable number of dock counts in a single variable.',
 'Empty brackets followed by int describe a slice of integers. The braces contain the starting values.','Use len to count the entries. It counts even a dock whose count is zero.',
 'docks := []int{2, @0@0, 4@}\n¤len(docks)¤',2,3,'Two entries are present. The value of the second entry does not change the length.',
 'Display how many readings are in docks.','docks := []int{3, 0, 7}\n«¤len(docks)¤»',3,'len\\(',[['[]int{}',0],['[]int{8}',1]])
 L('Read a slice position','Every entry in a slice has a position called its index. Count positions from zero.',
 'The first entry is at index zero.','Subtract one from the length to find the last valid index of a nonempty slice.',
 'seats := []int{3, 8, 1}\n¤seats[@0@1@]¤',3,8,'Zero selects three, the first reading.',
 'Display the last value in a nonempty seats slice. Use len to find its index.','seats := []int{2, 5, 8}\n«¤seats[len(seats) - 1]¤»',8,'len\\(',[['[]int{7}',7],['[]int{4, 1}',1]])
 L('Update one entry','A correction should affect the chosen reading only. Assign to a slice position to replace that value.',
 'The entry at index one is the second reading.','An assignment to a slot leaves the length unchanged.',
 'seats := []int{9, 2}\nseats[1] = @5@8@\n¤seats[1]¤',5,8,'Five replaces the original two at the second dock.',
 'Correct the first reading to 6. The display adds the two readings.','seats := []int{4, 7}\n«seats[0] = 6»\n¤seats[0] + seats[1]¤',13,'\\]\\s*=',[['[]int{1, 3}',9]])
 L('Append an arrival','append returns a slice that includes the new entries. Store the returned slice so the next operation sees its new length.',
 'Start with one dock number.','Append can accept more than one new value. Assign the result back to the same name using =.',
 'queue := []int{1}\nqueue = append(queue, @5@5, 7@)\n¤len(queue)¤',2,3,'One original entry plus one new entry makes two.',
 'Append dock 9 to queue. Keep the returned slice.','queue := []int{2, 4}\n«queue = append(queue, 9)»\n¤queue[len(queue) - 1]¤',9,'append\\(',[['[]int{}',9]])
 L('Select a window','A slice expression selects a continuous interval. Think of its bounds as gaps between entries.',
 'Start at the entry with the lower index.','Stop before the upper index. Omit the upper bound to keep the entire tail.',
 'jobs := []int{1, 3, 8, 9}\npart := jobs[@1@2@:4]\n¤len(part)¤',3,2,'Indices one through three give three entries.',
 'Remove the first two jobs by slicing. Store the rest as tail. There are at least two jobs.','jobs := []int{1, 7, 2, 4}\n«tail := jobs[2:]»\n¤len(tail)¤',2,':\\s*\\]',[['[]int{3, 7}',0],['[]int{1, 2, 3}',1]])
 L('Range over arrivals','Range lets you visit the entries of a slice in order without manually maintaining a counter.',
 'A range loop supplies an index and a value. An underscore discards a result you do not need.','The second name holds one count on each pass. Add that count to the running total.',
 'counts := []int{3, @4@6@}\ntotal := 0\nfor _, count := range counts {\n  total += count\n}\n¤total¤',7,9,'Three arrives first, then four. Their total is seven.',
 'Use range to sum all the counts. An empty slice should give zero.','counts := []int{2, 4, 6}\ntotal := 0\n«for _, n := range counts {\n  total += n\n}»\n¤total¤',12,'range',[['[]int{}',0],['[]int{9, 1}',10]])
 L('Keep the index','Use both results from range when the location matters. An index makes a useful position label or priority weight.',
 'The first name is a zero-based position. Add one when a person would count from one.','Multiply each value by its position before adding it to the total.',
 'counts := []int{2, @4@3@}\ntotal := 0\nfor i, n := range counts {\n  total += (i + 1) * n\n}\n¤total¤',10,8,'The first two contribute two. Four in second position contributes eight.',
 'Use range and add the zero-based indices of entries greater than zero.','counts := []int{0, 4, 0, 2}\ntotal := 0\n«for i, n := range counts {\n  if n > 0 {\n    total += i\n  }\n}»\n¤total¤',4,'range',[['[]int{3}',0],['[]int{0, 0, 8}',2]])
 L('Index a map by name','A map looks up a value using a key. Use it for docks whose names are easier to remember than their positions.',
 'In map[string]int, keys are strings and values are integers.','Inside the braces each key is paired with a value. Square brackets request the corresponding value.',
 'slots := map[string]int{"bay": 3, "pier": 5}\n¤slots["@bay@pier@"]¤',3,5,'The key bay points to the value three.',
 'Display the number of slots at pier.','slots := map[string]int{"bay": 6, "pier": 4}\n«¤slots["pier"]¤»',4,'slots\\s*\\[',[['map[string]int{"pier": 9}',9]])
 L('Handle a missing key','Looking up a missing integer key returns zero. That is convenient for counts. In other situations a real zero and an absent record may need different treatment.',
 'The only known dock is bay.','Looking up pier returns the zero value for int. A read alone does not add an entry.',
 'counts := map[string]int{"bay": 5}\n¤counts["@pier@bay@"]¤',0,5,'Pier has no entry so Go supplies zero.',
 'Display the sum of counts for bay and east. Either dock might be missing.','counts := map[string]int{"east": 8}\n«¤counts["bay"] + counts["east"]¤»',8,'\\+',[['map[string]int{}',0],['map[string]int{"bay": 3, "east": 4}',7]])
 L('Record a new booking','A map assignment creates a missing key or replaces the previous value. Read the old count first to avoid losing bookings.',
 'A missing count starts at zero.','Read the current value on the right, add the new party and store the updated count on the left.',
 'counts := map[string]int{}\ncounts["bay"] = counts["bay"] + @3@4@\n¤counts["bay"]¤',3,4,'Bay starts at zero. Adding three stores the first count.',
 'Register two more travelers for east. Keep the existing count.','counts := map[string]int{"east": 4}\n«counts["east"] = counts["east"] + 2»\n¤counts["east"]¤',6,'\\]\\s*=',[['map[string]int{}',2],['map[string]int{"east": 8}',10]])
 L('Write a function value','A function groups a calculation under a name. A local variable can hold that function so the same rule can be called many times.',
 'func introduces a function. Inside the parentheses, the parameter name comes before its type. The last int describes the result.',
 'Return hands a result back to the caller. The final line calls the function with one argument.',
 'fare := func(n int) int {\n  return n * 2\n}\n¤fare(@3@5@)¤',6,10,'The call supplies three for n. The returned six is printed.',
 'Define fare as a function that returns four times the number of passengers.','party := 3\n«fare := func(n int) int {\n  return n * 4\n}»\n¤fare(party)¤',12,'func\\s*\\(',[['0',0],['5',20]])
 L('Pass two arguments','Give each input a separate parameter so a calculation can be reused with different capacities and loads.',
 'The example names each input and writes its type after it.','Read the arguments in order. The first becomes limit, the second becomes used.',
 'free := func(limit int, used int) int {\n  return limit - used\n}\n¤free(10, @4@7@)¤',6,3,'Ten seats minus four used leaves six available.',
 'Write a function called cost that multiplies two integers. Use both inputs in the calculation.','party := 5\n«cost := func(n int, price int) int {\n  return n * price\n}»\n¤cost(party, 3) + cost(2, 4)¤',23,'func\\s*\\(',[['1',11],['0',8]])
 L('Return early at a boundary','A guard clause handles a special case at the start. Returning there keeps the ordinary calculation simple.',
 'Reject a negative input before using it.','Once return runs, this call is finished. Only valid values reach the last line of the function.',
 'safe := func(n int) int {\n  if n < 0 { return 0 }\n  return n\n}\n¤safe(@-2@4@)¤',0,4,'The input is negative so the function immediately returns zero.',
 'Define capsize. If n is above eight return eight. Otherwise return n.','party := 10\n«capsize := func(n int) int {\n  if n > 8 { return 8 }\n  return n\n}»\n¤capsize(party)¤',8,'\\bif\\b',[['8',8],['2',2]])
 L('Capture a local value','A closure is a function that can read a name from its surrounding scope. This lets you share a setting across calls.',
 'The variable bonus lives outside the function.','The function reads bonus when called. Changing it before the call changes the result.',
 'bonus := 2\naward := func(n int) int { return n + bonus }\nbonus = @3@5@\n¤award(4)¤',7,9,'The updated bonus is three at call time, so the result is seven.',
 'Write a function quote that takes a count and multiplies it by the outer variable rate.','rate := 3\n«quote := func(n int) int { return rate * n }»\n¤quote(4)¤',12,'func\\s*\\(',[['1',4],['6',24]])
 L('Project · Dispatch queue','A ferry boards groups in arrival order. A break ends a loop immediately, which preserves queue order when a group cannot fit.',
 'Start with a seat budget. Each loop pass considers one group.','Test the group before changing the budget. A break skips every remaining group.',
 'queue := []int{3, @5@2@, 1}\nfree := 6\nfor _, n := range queue {\n  if n > free { break }\n  free -= n\n}\n¤free¤',3,0,'Three seats remain when a group of five arrives. Boarding stops, even though the last person could fit.',
 'Board whole groups in order on an eight-seat ferry. Use range. Stop at the first group that cannot fit. Display the number of passengers aboard.','queue := []int{2, 4, 3, 1}\n«aboard := 0\nfor _, n := range queue {\n  if aboard + n > 8 { break }\n  aboard += n\n}\n¤aboard¤»',6,'\\bbreak\\b',[['[]int{8}',8],['[]int{9, 2}',0],['[]int{}',0]],'Track aboard outside the loop. Break only when adding the next group would exceed eight.')
}
function treasure(L){
 L('Join a player name','A message is more useful when it includes the player’s name. Concatenation creates one string from several pieces.',
 'Store a player name in a local variable.','Two dots join strings. Include the separating space inside the quoted text.',
 'local player = "@Kai@Jo@"\nprint("Hi " .. player)','Hi Kai','Hi Jo','The first string ends in a space. The name follows it.',
 'Join the word Welcome and a space to the player name. Print the greeting.','local player = "Sol"\n«print("Welcome " .. player)»','Welcome Sol','\\.\\.',[['"Ada"','Welcome Ada']])
 L('Make a Lua table','A table stores entries. When you write a sequence of values in braces, Lua assigns the first entry index one.',
 'Use commas to separate items inside the table.','Read an item with square brackets. Lua sequences conventionally count from one.',
 'local bag = {"gem", "key"}\nprint(bag[@1@2@])','gem','key','The first item is gem. Index zero has no value in this table.',
 'Display the second item in bag.','local bag = {"gem", "map", "coin"}\n«print(bag[2])»','map','bag\\s*\\[',[['{"ring", "torch"}','torch']])
 L('Count inventory slots','Use the length operator on a sequence to find the number of entries. Keep these tables free of holes so their length is unambiguous.',
 'A sequence uses consecutive integer keys starting at one.','Put # before the table name. In a nonempty sequence the result is also the final index.',
 'local bag = {"map", @"key"@"key", "gem"@}\nprint(#bag)',2,3,'The sequence contains two items.',
 'Use # to display the final item in a nonempty bag.','local bag = {"map", "key", "star"}\n«print(bag[#bag])»','star','#',[['{"torch"}','torch'],['{"a", "b"}','b']])
 L('Insert a pickup','Use table.insert to append an item to a sequence. The table changes in place.',
 'Begin with an empty inventory.','Pass the table first and the item second. Read the first slot after insertion.',
 'local bag = {}\ntable.insert(bag, "@gem@key@")\nprint(bag[1])','gem','key','The new item occupies the first available slot.',
 'Append the string coin to bag with table.insert.','local bag = {"map"}\n«table.insert(bag, "coin")»\nprint(bag[#bag])','coin','table\\.insert',[['{}','coin']])
 L('Use the latest item','Removing the latest item first is useful for undo histories. A collection used in this order is called a stack.',
 'The last item was added most recently.','Without an index, table.remove takes the last value out and returns it.',
 'local bag = {"map", "@coin@gem@"}\nlocal used = table.remove(bag)\nprint(used)','coin','gem','The coin comes out first. Only the map remains.',
 'Remove the most recent item into used. Display the item, a space and the remaining count.','local bag = {"key", "star", "ring"}\n«local used = table.remove(bag)\nprint(used .. " " .. #bag)»','ring 2','table\\.remove',[['{"torch"}','torch 0']])
 L('Give objects named fields','A table can group values by meaning. Named fields make a player record easier to understand than numbered positions.',
 'Use names and equals signs inside braces to create fields.','A dot reads a field. Changing points leaves the name alone.',
 'local hero = {name = "Sol", points = @5@8@}\nprint(hero.points)',5,8,'The points field contains five.',
 'Add three to the points field in place.','local hero = {points = 4}\n«hero.points = hero.points + 3»\nprint(hero.points)',7,'points\\s*=\\s*hero',[['{points = 0}',3]])
 L('Default a missing field','Looking up an absent table entry gives nil. Supply a default when absence has a clear meaning.',
 'The first record has no score.','The or operator returns the first operand unless it is nil or false. Zero is truthy in Lua.',
 'local hero = {@name = "Jo"@score = 7@}\nprint(hero.score or 1)',1,7,'Missing score evaluates to nil, so the fallback one is printed.',
 'Display lives or a default of three. Preserve an actual zero.','local hero = {}\n«print(hero.lives or 3)»',3,'\\bor\\b',[['{lives = 0}',0],['{lives = 2}',2]])
 L('Visit items with ipairs','Use ipairs to visit a sequence in order. It stops at the first missing integer entry.',
 'Each pass gives you an index and a value. The name _ signals that the index is unused.','Update the total once per item. The word end closes the loop.',
 'local gems = {2, @5@8@}\nlocal total = 0\nfor _, value in ipairs(gems) do\n  total = total + value\nend\nprint(total)',7,10,'Two and five contribute seven in total.',
 'Use ipairs to total the value of the gems.','local gems = {3, 4, 2}\nlocal total = 0\n«for _, value in ipairs(gems) do\n  total = total + value\nend»\nprint(total)',9,'ipairs',[['{}',0],['{5, 5}',10]])
 L('Write a scoring function','A function gives a rule a name. The caller supplies inputs and receives a value back.',
 'Write local function followed by its name. The parameter stands for one argument.','Return ends the call with a value. Print lets you see that value.',
 'local function reward(n)\n  return n * 2\nend\nprint(reward(@3@4@))',6,8,'Three replaces n for this call. Doubling it gives six.',
 'Define reward to return three points per gem plus a bonus of two.','local gems = 4\n«local function reward(n)\n  return n * 3 + 2\nend»\nprint(reward(gems))',14,'function\\s+reward',[['0',2],['2',8]])
 L('Return two results','Lua can return multiple results from a call. Use this to report a purchase and its effect on the wallet together.',
 'The function returns two values separated by a comma.','A multiple assignment receives them in order. Use both names in the final message.',
 'local function split(n)\n  return n // 3, n % 3\nend\nlocal packs, spare = split(@8@9@)\nprint(packs .. " " .. spare)','2 2','3 0','Eight fills two packs of three with two left over.',
 'Write split for groups of four. Return both full groups and leftovers.','local gems = 11\n«local function split(n)\n  return n // 4, n % 4\nend»\nlocal groups, extra = split(gems)\nprint(groups .. " " .. extra)','2 3','return[^\\n]*,',[['12','3 0'],['2','0 2']])
 L('Respond to a pickup event','A callback is a function you pass to other code. Here the game triggers it when the player picks up an item.',
 'The first function accepts another function named handler.','Passing a function without parentheses passes the function itself. Parentheses call it later.',
 'local function pickup(handler)\n  handler(@4@6@)\nend\nlocal function show(n)\n  print(n)\nend\npickup(show)',4,6,'The event calls show with four. That is when the output appears.',
 'Define a callback called award that displays twice its argument. Let pickup call it.','local amount = 3\nlocal function pickup(handler) handler(amount) end\n«local function award(n)\n  print(n * 2)\nend»\npickup(award)',6,'function\\s+award',[['4',8],['0',0]])
 L('Keep score with a closure','A function can remember a local variable from the surrounding block. This pairing of function and captured state is called a closure.',
 'Create the score once outside the function.','Both calls update the same variable. A fresh local score inside the function would reset on each call.',
 'local score = 0\nlocal function add(n)\n  score = score + n\nend\nadd(2)\nadd(@3@7@)\nprint(score)',5,9,'The first call leaves two points for the second call to build on.',
 'Write spend so each call subtracts its argument from the outer wallet.','local wallet = 10\n«local function spend(n)\n  wallet = wallet - n\nend»\nspend(2)\nspend(3)\nprint(wallet)',5,'function\\s+spend',[['7',2],['5',0]])
 L('Attach a method to a table','A method groups behavior with the data it changes. A colon call supplies the receiving table as self.',
 'Define the method on the hero table. The colon introduces an implicit parameter named self.','Call with a colon as well. Inside the method self.points reads this hero’s points.',
 'local hero = {points = 2}\nfunction hero:add(n)\n  self.points = self.points + n\nend\nhero:add(@3@4@)\nprint(hero.points)',5,6,'The receiver is hero. Its points change from two to five.',
 'Define hero:heal(n) to increase self.hp by n.','local hero = {hp = 5}\n«function hero:heal(n)\n  self.hp = self.hp + n\nend»\nhero:heal(3)\nprint(hero.hp)',8,'self\\.hp',[['{hp = 2}',5]])
 L('Look up an event reward','A lookup table lets designers tune points without editing the code that runs each event.',
 'The key is stored in a variable. Square brackets look up the value of that variable.','Give an unknown event zero points. Dot syntax would look for a key literally named event.',
 'local event = "@gem@rock@"\nlocal scores = {gem = 5, coin = 1}\nprint(scores[event] or 0)',5,0,'The key gem selects five points. There is no entry for rock.',
 'Display the event reward from scores. Use zero for unknown events.','local event = "star"\nlocal scores = {star = 9, coin = 2}\n«print(scores[event] or 0)»',9,'scores\\s*\\[',[['"coin"',2],['"stone"',0]])
 L('Project · Treasure run','Build a scoring system by combining an ordered event list with a reward table. Unknown events should leave the score unchanged.',
 'Use ipairs to visit each pickup, including repeated ones.','Look up points for the current key. Parentheses apply the fallback before adding to the total.',
 'local events = {"gem", "@coin@rock@"}\nlocal scores = {gem = 5, coin = 1}\nlocal total = 0\nfor _, key in ipairs(events) do\n  total = total + (scores[key] or 0)\nend\nprint(total)',6,5,'A gem earns five and a coin adds one. A rock earns nothing.',
 'Sum the event rewards with ipairs and the supplied table. Ignore unknown items, include repeated pickups and display the final score.','local events = {"star", "rock", "coin", "coin"}\nlocal scores = {star = 8, coin = 2}\n«local total = 0\nfor _, key in ipairs(events) do\n  total = total + (scores[key] or 0)\nend\nprint(total)»',12,'ipairs',[['{}',0],['{"coin", "rock", "star"}',10],['{"star", "star"}',16]],'Start at zero. Use scores[key] inside the loop and group the fallback with parentheses.')
}

