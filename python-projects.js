import {pythonLiteral} from "./python-values"
const projects=[]
const definitions=new Map()
const indent=s=>s.split("\n").map(line=>"    "+line).join("\n")
function step(title,signature,goal,sample,trace,body,cases,hint,options={}){
 const number=101+projects.length
 const name=signature.split("(")[0]
 const args=signature.slice(name.length+1,-1)
 const header="def "+signature+":\n"
 const raw=options.script
 const answer=raw?body:header+indent(body)
 const intro=raw?goal:"Write "+signature+". "+goal
 const helpers=[...new Set((options.use||[]).flatMap(n=>{
   if(!definitions.has(n))throw Error("Missing earlier helper "+n)
   return definitions.get(n)
 }))]
 const support=helpers.join("\n\n")
 definitions.set(name,[...helpers,answer])
 const blind=!!options.launch
 const starter=options.fix??(number<=110&&!raw?header+"    return None":number<=128&&number%3&&!blind?header+"    pass":"")
 const probe=options.probe||"result = "+name+"(*args)"
 const inputs=cases.map(([input])=>(options.multiple||args.includes(",")&&!options.single)?input:[input])
 const expected=cases.map(([,value])=>value)
 const fieldLab={kind:"portfolio",cases:inputs,expected,answer,blind,instructions:intro,support,probe,launch:options.launch,
  calls:inputs.map(a=>options.describe?options.describe(a):name+"("+a.map(pythonLiteral).join(", ")+")")}
 const guide={title,idea:options.idea||goal,sample,trace}
 const task={guide,caption:title,topic:intro,l:{lang:"Python",science:"core"},spec:{fieldLab,ext:"py"},answer,start:starter,hint,why:trace,application:true}
 projects.push({guide,task,blind,quiz:options.quiz,mode:blind?"Project delivery":options.fix?"Debug":"Build"})
}
const q=(prompt,answer,a,b)=>[prompt,answer,a,b]
const feedback={
 101:["The letters in zero make a word that split keeps.","A digit is still a character when it comes from a line of text."],
 102:["Look on both sides of the cut. Each side can hold text.","A third piece would need another cut."],
 103:["Python strings can include a newline. Think about the reader that opens the file.","Capital letters change only when you ask for a case conversion."],
 104:["A second name can point to the same list. Try changing it and then reading the original.","append changes the list in place. Look for an operation that leaves the old list intact."],
 105:["A list index starts there, but check the start argument to enumerate.","That is the label for the second item in the example."]
}

// Project 1. Small functions grow into a task list that survives a restart.
step("Clean the command","command(line)","Return the first word in lowercase. A blank line means an empty command.",
 'words = "  SHOW   tea ".split()\nprint(words[0].lower())',"split without a separator skips repeated spaces. The first word is SHOW, so the output is show. A blank line gives an empty list.",
 'words = line.split()\nreturn words[0].lower() if words else ""',[[" ADD tea","add"],["  ",""],["List","list"]],"Check that words contains something before asking for position zero.",
 {quiz:q("Which input produces an empty list after split()?","Three spaces","The word zero","The digit 0")})
step("Keep a task with spaces","detail(line)","Return everything after the command, trimmed. Return empty text if no description was given.",
 'parts = "buy green tea".split(maxsplit=1)\nprint(parts[1])',"maxsplit=1 makes at most one cut. The second piece is green tea. Check the length before reading it.",
 'parts = line.split(maxsplit=1)\nreturn parts[1].strip() if len(parts) == 2 else ""',[["add green tea ","green tea"],["add",""],["  add   visit Sam","visit Sam"]],"Only the first space separates the instruction from its description.",
 {quiz:q("How many pieces can one cut produce at most?","Two","One","Three")})
step("Check what is worth saving","valid(text)","Return whether the trimmed text is nonempty and fits on one line. Reject any newline in the original.",
 'print(bool("   ".strip()))\nprint("\\n" in "a\\nb")',"A blank string is false. A newline would split a single task into two records in our file.",
 'return bool(text.strip()) and "\\n" not in text',[["  ",false],["a\nb",false],["shop",true]],"Check the original for a newline before trimming away evidence of it.",
 {quiz:q("Why reject a newline in a task?","The file stores one task per line","Python cannot store newlines","It changes a word to uppercase")})
step("Add without editing the original","add(tasks, text)","Return a new list with one trimmed task added. Leave the order unchanged. Ignore invalid text. Use the supplied valid function.",
 'old = ["tea"]\nnew = old + ["milk"]',"List addition builds a new list. old still contains only tea. Put brackets around a single new item.",
 'return tasks + [text.strip()] if valid(text) else tasks.copy()',[[[["run"]," buy tea "],["run","buy tea"]],[[[]," "],[]],[[["a"],"a"],["a","a"]]],"A rejected entry should leave the old contents intact.",
 {use:["valid"],probe:'before = args[0].copy()\nresult = add(*args)\nassert args[0] == before and result is not args[0], "Make a new list and keep the input unchanged."',quiz:q("Which makes a separate list?","tasks.copy()","another = tasks","tasks.append(text)")})
step("Number the list","numbered(tasks)","Return a list of labels starting with 1, a dot, a space and the task.",
 'for i, item in enumerate(["red", "blue"], start=1):\n    print(f"{i}. {item}")',"enumerate can start at one. Inside an f-string each pair of braces inserts the current value. The second line reads 2. blue.",
 'return [f"{i}. {task}" for i, task in enumerate(tasks, start=1)]',[[["a","b"],["1. a","2. b"]],[[],[]],[["tea"],["1. tea"]]],"A position for a person can start at one even though list indexes start at zero.",
 {quiz:q("Which number goes beside the first task here?","1","0","2")})
step("Make a screen of text","screen(tasks)","Use numbered to join the labels with line breaks. Return No tasks when the list is empty.",
 'print("\\n".join(["first", "last"]))',"The separator goes between consecutive entries. No extra newline appears after last.",
 'return "\\n".join(numbered(tasks)) if tasks else "No tasks"',[[[], "No tasks"],[["A"],"1. A"],[["A","B"],"1. A\n2. B"]],"Handle the empty list before joining labels.",{use:["numbered"],quiz:q("How many line breaks separate three labels?","Two","Three","One")})
step("Read a task number","position(text)","Return a zero-based index for a positive decimal number, otherwise None. Trim surrounding spaces.",
 's = "03"\nif s.isdecimal():\n    print(int(s) - 1)',"The digits form 3, which names list position 2. A minus sign fails isdecimal. Zero also needs a separate check.",
 's = text.strip()\nreturn int(s) - 1 if s.isdecimal() and int(s) > 0 else None',[[" 2 ",1],["0",null],["-1",null],["no",null]],"Check the characters before converting to a number.",
 {quiz:q("Which position does task 4 use?","3","4","5")})
step("Remove just one item","remove(tasks, text)","Use position to remove the numbered item from a copy. Return an unchanged copy for an invalid number.",
 'items = ["A", "B", "A"]\nitems.pop(2)',"pop takes a position. The last A disappears and the first stays. A position outside the list raises IndexError.",
 'out = tasks.copy()\ni = position(text)\nif i is not None and i < len(out):\n    out.pop(i)\nreturn out',[[[["A","B"],"1"],["B"]],[[["A"],"2"],["A"]],[[["A"],"bad"],["A"]],[[["A","B","A"],"3"],["A","B"]]],"Index zero is valid. Compare with None explicitly.",{use:["position"],quiz:q("Why would if i skip a real position?","The number zero is false in a condition","Every integer is false","A list cannot start with a number")})
step("Check for an empty file","decode(data)","Turn saved text into a task list using splitlines. Keep spaces inside each line.",
 'print("red\\nblue\\n".splitlines())',"splitlines removes the line endings. The final newline finishes blue without adding a third entry.",
 "return data.splitlines()",[["A\nB\n",["A","B"]],["",[]],["tea time",["tea time"]]],"A closing newline ends the last item. Compare this with splitting on a literal newline.")
step("Prepare a save","encode(tasks)","Return one line per task, each ending in a newline. An empty list gives an empty file.",
 'print(repr("".join(word + "\\n" for word in ["a","b"])))',"repr makes invisible line breaks visible as backslash-n. Joining with an empty separator adds no extra spaces.",
 'return "".join(task + "\\n" for task in tasks)',[[[],""],[["A"],"A\n"],[["A","B"],"A\nB\n"]],"Put the newline on each entry, including the last one.")
step("Read a real file","read_tasks(path)","Read a UTF-8 file and return its tasks using decode. The lab writes the example text to a temporary file first.",
 'from pathlib import Path\ntext = Path("menu.txt").read_text(encoding="utf-8")',"Path represents a file location. read_text opens the file, reads it and closes it again. UTF-8 keeps characters such as é intact.",
 'from pathlib import Path\nreturn decode(Path(path).read_text(encoding="utf-8"))',[["tea\ncafé\n",["tea","café"]],["",[]],["walk",["walk"]]],"Read from the path you receive. Give its contents to decode.",
 {use:["decode"],describe:([s])=>"File contents → "+pythonLiteral(s),probe:'from pathlib import Path\nPath("today.txt").write_text(args[0], encoding="utf-8")\nresult = read_tasks("today.txt")'})
step("Open the app for the first time","load(path)","Read tasks from the path using read_tasks. If the file does not exist yet, return an empty list.",
 'try:\n    text = open("note.txt").read()\nexcept FileNotFoundError:\n    text = ""',"A first visit can have no file. Catching only FileNotFoundError leaves unrelated mistakes visible.",
 'try:\n    return read_tasks(path)\nexcept FileNotFoundError:\n    return []',[[null,[]],["A\n",["A"]],["B\nC",["B","C"]]],"Handle only a missing file. A file containing tasks must still be read.",
 {use:["read_tasks"],describe:([s])=>s===null?"No file yet":"Saved text → "+pythonLiteral(s),probe:'from pathlib import Path\nif args[0] is not None: Path("todo.txt").write_text(args[0], encoding="utf-8")\nresult = load("todo.txt")'})
step("Save to disk","save(path, tasks)","Use encode to write the list as UTF-8 text. Replace the old contents, including when the list is empty.",
 'from pathlib import Path\nPath("note.txt").write_text("Hello", encoding="utf-8")',"write_text creates a missing file or replaces an existing one. Its return value counts characters. The check reads the actual file.",
 'from pathlib import Path\nPath(path).write_text(encode(tasks), encoding="utf-8")',[[["A","B"],"A\nB\n"],[[],""],[["café"],"café\n"]],"Use the given path. Printing text alone cannot change the file.",
 {single:true,use:["encode"],describe:([a])=>"Save these tasks → "+pythonLiteral(a),probe:'from pathlib import Path\np = Path("data.txt")\np.write_text("old")\nsave(str(p), args[0])\nresult = p.read_text(encoding="utf-8")'})
step("Check the round trip","round_trip(tasks)","Save to day.txt, then load the file and return what was actually stored.",
 'save("list.txt", ["tea"])\nitems = load("list.txt")',"Writing and reading the same path checks the agreement between two functions. The example gets back a one-item list.",
 'save("day.txt", tasks)\nreturn load("day.txt")',[[["go"],["go"]],[[],[]],[["a","b"],["a","b"]]],"Both calls must refer to the same filename.",{use:["save","load"],probe:'result = round_trip(*args)\nassert load("day.txt")==args[0] and __import__("os").path.exists("day.txt"), "Save the tasks to day.txt."' })
step("Choose an action","change(tasks, line)","Handle add followed by text and done followed by a number. For any other command keep the list unchanged. Use the earlier helpers.",
 'action = command("add read a book")\nname = detail("add read a book")',"The same line gives two pieces. The command tells you which helper to call and the detail is its second argument.",
 'op = command(line)\nif op == "add":\n    return add(tasks, detail(line))\nif op == "done":\n    return remove(tasks, detail(line))\nreturn tasks',[[[[],"add tea"],["tea"]],[[["tea"],"done 1"],[]],[[["A"],"list"],["A"]]],"Choose add or remove after reading the command. Keep the rest of the line intact.",{use:["command","detail","add","remove"]})
step("Run a session","session(tasks, lines)","Apply change to each command in order. Return the final list. The draft loses all but the last edit.",
 'items = []\nfor text in ["red","blue"]:\n    items = items + [text]',"Each iteration needs the list produced by the previous one. Starting from an empty list each time would lose red.",
 'for line in lines:\n    tasks = change(tasks, line)\nreturn tasks',[[[[],["add A","add B"]],["A","B"]],[[["A"],["done 1"]],[]],[[["A"],[]],["A"]]],"Pass the latest list into the next call.",{use:["change"],fix:'def session(tasks, lines):\n    for line in lines:\n        tasks = change([], line)\n    return tasks'})
step("Stop at quit","until_quit(lines)","Return the commands before the first quit. Check the command regardless of case. Exclude quit itself.",
 'for name in ["a","stop","b"]:\n    if name == "stop":\n        break\n    print(name)',"break leaves the loop immediately. Only a prints. Check for the stop word before appending anything.",
 'out = []\nfor line in lines:\n    if command(line) == "quit":\n        break\n    out.append(line)\nreturn out',[[["add A","QUIT","add B"],["add A"]],[["quit"],[]],[["list"],["list"]]],"Use command to recognise quit, even with spaces or capital letters.",{use:["command"]})
step("Explain a rejected request","notice(line)","Return Missing task for an empty add, Bad number for done without a positive number, or OK otherwise.",
 'if command("done 0") == "done" and position("0") is None:\n    print("Bad number")',"A command can be valid even when the required details are missing. Check both parts before deciding what to report.",
 'op, text = command(line), detail(line)\nif op == "add" and not valid(text):\n    return "Missing task"\nif op == "done" and position(text) is None:\n    return "Bad number"\nreturn "OK"',[["add  ","Missing task"],["done -1","Bad number"],["done 2","OK"],["list","OK"]],"Use valid for a task description and position for a number.",{use:["command","detail","valid","position"]})
step("Save a session","update(path, lines)","Load the saved list. Apply session to commands before quit, save the result and return the list. Tests start with a saved list.",
 'items = load("a.txt")\nitems = session(items, ["add run"])\nsave("a.txt", items)',"The list comes from a file before the first change. Starting from an empty list would erase tasks from the previous visit.",
 'items = session(load(path), until_quit(lines))\nsave(path, items)\nreturn items',[[[["a"],["add b"]],["a","b"]],[[[],["add x","quit","add y"]],["x"]],[[["a"],["done 1"]],[]]],"Use one path for both calls. Remember to stop before quit.",{use:["load","session","until_quit","save"],describe:([a,b])=>"Saved tasks "+pythonLiteral(a)+"\nCommands "+pythonLiteral(b),probe:'save("today",args[0])\nresult = update("today",args[1])\nassert load("today") == result, "The file and returned tasks disagree."' })
step("Deliver a command-line task manager","run(lines)","Use update to keep tasks in tasks.txt and return the numbered screen. Commands are add, done, list and quit. Each check runs two visits to the same file.",
 'items = update("week.txt", ["add swim"])\nprint(screen(items))',"The first visit stores a task. A later visit can list or remove it. The exported app reads one command at a time until quit.",
 'return screen(update("tasks.txt", lines))',[[[["add tea"],["list"]],"1. tea"],[[["add milk"],["done 1"]],"No tasks"],[[["add x","quit","add y"],["add z"]],"1. x\n2. z"]],"The file is the link between visits. Pass the updated list to screen.",
 {use:["update","screen"],single:true,describe:([x])=>"Visit 1 "+pythonLiteral(x[0])+"\nVisit 2 "+pythonLiteral(x[1]),probe:'run(args[0][0])\nresult = run(args[0][1])\nassert screen(load("tasks.txt")) == result, "Check tasks.txt after the second visit."',launch:'print("Use add, done, list or quit")\nwhile True:\n    line = input("> ")\n    if command(line) == "quit": break\n    print(run([line]))'})

// Project 2. Convert a supplier's comma-separated text into portable records.
step("Respect quoted commas","parse_row(line)","Use csv.reader to read one CSV record. Return a list of fields. A quoted comma belongs inside its field.",
 'import csv\nrow = next(csv.reader([\'"Oak, West",3\']))',"reader takes an iterable of lines. The brackets supply one line. next takes its first record, which has two fields, Oak, West and the text 3.",
 'import csv\nreturn next(csv.reader([line]))',[['"Tea, green",3',["Tea, green","3"]],["A,,C",["A","","C"]],['"a""b",2',['a"b',"2"]]],"Let the CSV parser decide which commas separate fields.",{quiz:q('How many fields are in the row "Bay, East",7?',"2","3","1")})
step("Map headings to fields","records(text)","Use csv.DictReader with io.StringIO to return a list of dictionaries. The first row supplies the keys.",
 'from io import StringIO\nimport csv\nsource = StringIO("id,name\\n1,Jo\\n")\nprint(list(csv.DictReader(source)))',"StringIO makes text act like an open file. DictReader uses the heading row as keys. The single dictionary has id set to the string 1.",
 'import csv\nfrom io import StringIO\nreturn list(csv.DictReader(StringIO(text)))',[["name,qty\nTea,2\n",[{name:"Tea",qty:"2"}]],["name,qty\n",[]],["id\n0\n",[{id:"0"}]]],"Use the headings in the text instead of assuming fixed column names.",{quiz:q("What type does DictReader give the quantity 2 by default?","Text","Integer","Boolean")})
step("Reject incomplete counts","quantity(value)","Convert trimmed decimal digits to an integer. Return None for missing values, negative numbers or blanks.",
 'text = (None or "").strip()\nprint(text.isdecimal())',"Using or supplies empty text for a missing value. Empty text has no digits. A real string of digits such as 00 is valid.",
 's = (value or "").strip()\nreturn int(s) if s.isdecimal() else None',[[" 04 ",4],[null,null],["-2",null],["0",0],["",null]],"Guard None before calling strip.",{quiz:q("Which value means a real count of no items?","0","None","A blank cell")})
step("Make product names consistent","product(text)","Trim outer spaces, collapse runs of whitespace to one space and lowercase the words.",
 'words = "  BLUE   sky ".split()\nprint(" ".join(words).lower())',"Splitting first removes extra spaces. Joining with one space rebuilds blue sky without joining the two words together.",
 'return " ".join(text.split()).lower()',[[" Milk   Tea ","milk tea"],["ICE\tTea","ice tea"],[" ",""]],"An empty separator would merge words that should stay separate.",{quiz:q("Which separator keeps two words distinct?","A single space","An empty string","No characters")})
step("Validate a record","clean(row)","Use product and quantity. Return a dictionary with name and integer qty, or None if either field is invalid or missing.",
 'row = {"qty": "0"}\nprint(row.get("name", ""))',"get lets a missing field use a default instead of raising KeyError. Check for None explicitly so a count of zero survives.",
 'name = product(row.get("name") or "")\nn = quantity(row.get("qty"))\nif not name or n is None:\n    return None\nreturn {"name": name, "qty": n}',[[{name:" Tea ",qty:"0"},{name:"tea",qty:0}],[{qty:"3"},null],[{name:"a",qty:"bad"},null],[{name:"A",qty:"2"},{name:"a",qty:2}]],"A missing quantity and a quantity of zero need different outcomes.",{use:["product","quantity"],quiz:q("If quantity returns 0, should the row be kept when its name is valid?","Yes","No","Only on the first line")})
const csvA="name,qty\nTea,2\nTEA,3\nBad,-1\n"
const csvB='name,qty\n"Apple, red",0\n,3\n'
const tea={name:"tea",qty:2},tea3={name:"tea",qty:3},apple={name:"apple, red",qty:0}
step("Keep valid rows","accepted(text)","Use records and clean to return the valid rows in order, keeping repeats for now.",
 'out = []\nfor n in ["3", "bad", "0"]:\n    value = quantity(n)\n    if value is not None:\n        out.append(value)',"Convert once and keep the result. Both 3 and 0 survive this loop. The unreadable entry drops out.",
 'out = []\nfor row in records(text):\n    item = clean(row)\n    if item is not None:\n        out.append(item)\nreturn out',[[csvA,[tea,tea3]],[csvB,[apple]],["name,qty\n",[]]],"Save clean’s return value before checking it.",{use:["records","clean"]})
step("Report rejected records","rejected(text)","Return record numbers for invalid entries. Number the first data record 1. Do not count the header.",
 'for index, row in enumerate(records("a\\nZ\\n"), 1):\n    print(index, row)',"DictReader has already removed the heading. The first record is numbered 1. The numbers refer to records, even if a quoted field spans lines.",
 'return [i for i, row in enumerate(records(text), 1) if clean(row) is None]',[[csvA,[3]],[csvB,[2]],["name,qty\nOak,1",[]]],"Number all input records before dropping any.",{use:["records","clean"],quiz:q("The first two records are invalid. Which number belongs to the next one?","3","1","2")})
step("Combine duplicate products","totals(items)","Group clean records by name. Return each name’s total quantity in a dictionary.",
 'counts = {}\ncounts["tea"] = counts.get("tea", 0) + 2',"get supplies zero only when the key is missing. A repeated product starts from the previous total. Replacing the value outright would lose earlier stock.",
 'counts = {}\nfor row in items:\n    key = row["name"]\n    counts[key] = counts.get(key, 0) + row["qty"]\nreturn counts',[[[tea,tea3],{tea:5}],[[apple],{"apple, red":0}],[[],{}]],"Update the running count for this product rather than the entire stock list.",{fix:'def totals(items):\n    counts = {}\n    for item in items:\n        counts[item["name"]] = item["qty"]\n    return counts'})
step("Export predictable JSON","as_json(counts)","Use json.dumps to return a JSON string with sorted keys and the default spacing.",
 'import json\nprint(json.dumps({"z": 1, "a": 2}, sort_keys=True))',"The a key comes first even though z was inserted first. JSON uses double quotes for strings. dumps gives you the text instead of writing a file.",
 'import json\nreturn json.dumps(counts, sort_keys=True)',[[{z:4,a:1},'{"a": 1, "z": 4}'],[{},'{}'],[{tea:0},'{"tea": 0}']],"Set sort_keys on the call that produces the JSON text.",{quiz:q("What does dumps return?","A string","An open file","A dictionary")})
step("Import a saved report","from_json(text)","Use json.loads. Return a dictionary if the text contains one. Return an empty dictionary on broken JSON or a different top-level type.",
 'import json\ntry:\n    data = json.loads("[]")\nexcept json.JSONDecodeError:\n    data = None\nprint(isinstance(data, dict))',"An empty array parses successfully but is a list. isinstance checks whether the parsed value has the type the program needs.",
 'import json\ntry:\n    data = json.loads(text)\nexcept json.JSONDecodeError:\n    return {}\nreturn data if isinstance(data, dict) else {}',[['{"tea": 4}',{tea:4}],["[]",{}],["oops",{}]],"Catch the parse error and also check a successful value’s type.")
step("Check the audit balance","summary(text)","Return a dictionary with counts named accepted and rejected. Count valid records before grouping them by product.",
 'rows = accepted("name,qty\\nTea,1\\nTea,3\\n")\nprint(len(rows))',"Two valid records for one product still count as two accepted records. A summary should account for every input row.",
 'return {"accepted": len(accepted(text)), "rejected": len(rejected(text))}',[[csvA,{accepted:2,rejected:1}],[csvB,{accepted:1,rejected:1}],["name,qty",{accepted:0,rejected:0}]],"Count the two helper results. They represent opposite outcomes for the same records.",{use:["accepted","rejected"]})
step("Deliver the stock converter","convert(text)","Turn CSV text into sorted JSON containing stock totals and a rejected list of invalid record numbers. Use the keys stock and rejected.",
 'items = accepted("name,qty\\nTea,2\\n")\nprint(as_json(totals(items)))',"The earlier functions each do one job. Keep the original text for finding rejected records. Build one dictionary before encoding it.",
 'return as_json({"stock": totals(accepted(text)), "rejected": rejected(text)})',[[csvA,'{"rejected": [3], "stock": {"tea": 5}}'],[csvB,'{"rejected": [2], "stock": {"apple, red": 0}}'],["name,qty",'{"rejected": [], "stock": {}}']],"Encode only once at the end. The stock entry should contain a dictionary, not JSON inside JSON.",
 {use:["accepted","totals","as_json","rejected"],launch:'from pathlib import Path\npath = Path(input("CSV file with name,qty columns: "))\nprint(convert(path.read_text(encoding="utf-8")))'})

// Project 3. Build a text index and ask it questions.
const docs=["Red sun","Blue moon","Red moon moon"]
step("Count what the reader sees","line_count(text)","Return the number of lines. A newline at the end finishes the last line.",
 'print("A\\nB\\n".splitlines())',"There are two entries. Splitting on every newline instead would count an extra empty entry at the end.",
 "return len(text.splitlines())",[["a\nb\n",2],["",0],["a\n\nb",3]],"Count the list returned by splitlines.",{quiz:q("How many lines does the empty string have?","0","1","2")})
step("Compare words across languages","fold(word)","Return the word using casefold so readers can search without matching capitalisation.",
 'print("Straße".casefold())',"casefold turns the German ß into ss. Searching for STRASSE can now match Straße. It does more than lowercase alone.",
 "return word.casefold()",[["Straße","strasse"],["BAY","bay"],["",""]],"Call the string method on the word you receive.",{quiz:q("Which spelling matches Straße after both are folded?","STRASSE","STRAS","STRASZE")})
step("Trim punctuation","trim_word(word)","Remove periods, commas, question marks and exclamation marks from both ends. Leave punctuation inside the word.",
 'print("...a.b!".strip(".!"))',"strip treats its argument as individual characters to remove at the edges. The middle dot survives.",
 'return word.strip(".,?!")',[["?!Day.","Day"],["a.b","a.b"],["!!!",""]],"Pass one string containing all four marks to strip.",{quiz:q("What remains after trimming the dots from .A.B.?","A.B","AB","A.B.")})
step("Split a note into search terms","words(text)","Split on whitespace, trim punctuation and fold each word. Skip anything that becomes empty.",
 'parts = ["Hi!", "..."]\nprint([trim_word(p) for p in parts])',"The second string becomes empty. Build a fresh result list so empty strings never become search terms.",
 'out = []\nfor part in text.split():\n    word = fold(trim_word(part))\n    if word:\n        out.append(word)\nreturn out',[["Red, RED! ...",["red","red"]],["",[]],["Blue\nmoon.",["blue","moon"]]],"Discard empty tokens after removing punctuation.",{use:["fold","trim_word"]})
step("Count terms","frequencies(text)","Use words to return a dictionary of term counts. Keep repeated terms.",
 'from collections import Counter\nprint(dict(Counter(["a","a","b"])))',"Counter tallies the entries. The counts are 2 for a and 1 for b. dict turns the tally into an ordinary dictionary.",
 'from collections import Counter\nreturn dict(Counter(words(text)))',[["Tea, tea!",{tea:2}],["",{}],["A B B",{a:1,b:2}]],"Count tokens from words, not the individual characters of the original text.",{use:["words"],quiz:q("Which input should Counter receive to count words?","The token list","A single unbroken string","The text length")})
step("Find words seen once","rare(text)","Return an alphabetically sorted list of terms that appear exactly once.",
 'counts = {"red": 2, "blue": 1}\nprint([w for w,n in counts.items() if n == 1])',"items pairs the term with its count. Only blue meets the condition. Sorting after filtering gives a stable order.",
 'return sorted(w for w,n in frequencies(text).items() if n == 1)',[["C b a a",["b","c"]],["",[]],["Hi hi",[]]],"Read both parts of each dictionary entry.",{use:["frequencies"]})
step("Break a tie fairly","popular(text)","Return the most frequent term. Break ties alphabetically. Return None if no words remain.",
 'counts = {"sun": 2, "moon": 2}\nprint(min(counts, key=lambda w: (-counts[w], w)))',"A key is the value used to compare entries. Negative counts put larger totals first. The second value breaks a tie, so moon wins.",
 'counts = frequencies(text)\nreturn min(counts, key=lambda w: (-counts[w], w), default=None)',[["z a","a"],["z a z","z"],["",null]],"Use the minus sign only on the count. Supply a default when no entry exists.",{use:["frequencies"],quiz:q("A occurs twice and B three times. Which comparison number is smaller?","−3","−2","2")})
step("Look for a whole term","contains(text, term)","Check whether the folded search term appears as a whole word. The term is a single word.",
 'print("art" in "cart")\nprint("art" in ["cart"])',"The string contains those letters but the list has no entry equal to art. A word search should test list membership.",
 'return fold(term) in words(text)',[[["cart","art"],false],[["Art!","ART"],true],[["","art"],false]],"Use words to create boundaries before checking membership.",{use:["words"],fix:'def contains(text, term):\n    return term.casefold() in text.casefold()'})
step("Locate each match","locations(text, term)","Return every zero-based word position matching the folded term.",
 'print(list(enumerate(["a","b","a"])))',"The same word can occur at positions 0 and 2. enumerate preserves both positions without a second search.",
 'return [i for i,w in enumerate(words(text)) if w == fold(term)]',[[["Bay Bay","bay"],[0,1]],[["sun sea sun","SUN"],[0,2]],[["","a"],[]]],"Keep the index when the associated word matches.",{use:["words"]})
step("Show the surrounding words","snippet(text, index)","Return the selected word with one neighbour on each side, joined by spaces. The position is valid.",
 'a = ["one","two","three"]\nprint(a[max(0, 0-1):2])',"A negative slice start counts back from the end. Limit it to zero at the first word. The stop position stays outside the slice.",
 'a = words(text)\nreturn " ".join(a[max(0,index-1):index+2])',[[["RED sun moon",0],"red sun"],[["a b c d",2],"b c d"],[["a b c",2],"b c"]],"Include the right neighbour by stopping two positions beyond the chosen index.",{use:["words"],quiz:q("What should the left boundary be for the first word?","0","−1","1")})
step("Identify matching notes","matches(notes, term)","Use contains to return the zero-based numbers of matching notes. Include each note once.",
 'for i,note in enumerate(["Lake", "Bay"]):\n    if contains(note,"bay"):\n        print(i)',"The second note matches, so the example prints 1. Each item in the outer list is a whole document.",
 'return [i for i,note in enumerate(notes) if contains(note, term)]',[[[docs,"moon"],[1,2]],[[docs,"blue"],[1]],[[[],"sun"],[]]],"Number documents, then test their words.",{use:["contains"]})
step("Index a single document","unique_terms(text)","Return the unique terms in alphabetical order.",
 'print(sorted(set(["b","a","b"])))',"A set keeps one copy of each value. Sorting makes the result predictable even when a term appears many times.",
 'return sorted(set(words(text)))',[["B A b",["a","b"]],["",[]],["Hi!",["hi"]]],"Remove repeats only after converting to searchable words.",{use:["words"]})
step("Build an inverted index","index_notes(notes)","Return a dictionary from each term to the note numbers containing it. List each number once, in input order.",
 'index = {}\nindex.setdefault("oak", []).append(2)\nindex.setdefault("oak", []).append(5)',"An inverted index goes from a word to its documents. setdefault makes a list only on the first visit. The second appends to the same list.",
 'index = {}\nfor i,note in enumerate(notes):\n    for word in unique_terms(note):\n        index.setdefault(word, []).append(i)\nreturn index',[[docs,{red:[0,2],sun:[0],moon:[1,2],blue:[1]}],[[],{}],[["a a","a"],{a:[0,1]}]],"Use unique_terms inside the document loop to avoid duplicate document numbers.",{use:["unique_terms"],quiz:q("A note says red three times. How many times should its number appear under red?","Once","Three times","Zero times")})
step("Look up a word","lookup(index, term)","Return the matching document numbers from an index, or an empty list. Fold the term before looking it up.",
 'index = {"bay":[3]}\nprint(index.get("hill", []))',"The fallback answers a missing query without creating a new key. That leaves the index unchanged.",
 'return index.get(fold(term), [])',[[[{a:[0]},"A"],[0]],[[{},"bay"],[]],[[{red:[1,3]},"RED"],[1,3]]],"Use get with a fallback for a term that has never appeared.",{use:["fold"]})
step("Match either term","either(index, a, b)","Return the sorted document numbers containing at least one of the two search terms.",
 'print(sorted(set([2,3]) | set([1,2])))',"The vertical bar joins two sets. Each number appears once, so the result is 1, 2, 3.",
 'return sorted(set(lookup(index,a)) | set(lookup(index,b)))',[[[{a:[1,2],b:[2,3]},"a","b"],[1,2,3]],[[{},"a","b"],[]],[[{a:[0]},"A","c"],[0]]],"Look up both terms. Combine the two sets before sorting.",{use:["lookup"]})
step("Require both terms","both(index, a, b)","Return the sorted numbers of notes that contain both words. Repair the overly broad results.",
 'print(sorted(set([1,3]) & set([2,3])))',"The ampersand keeps only shared entries. Here only 3 appears on both sides.",
 'return sorted(set(lookup(index,a)) & set(lookup(index,b)))',[[[{a:[1,2],b:[2,3]},"a","b"],[2]],[[{},"a","b"],[]],[[{a:[0]},"a","a"],[0]]],"A union accepts either word. Choose the operation that requires both.",{use:["lookup"],fix:'def both(index, a, b):\n    return sorted(set(lookup(index,a)) | set(lookup(index,b)))',quiz:q("One result set is empty. How many notes match both terms?","0","All the other results","1")})
step("Score a result","score(note, query)","Add up occurrences of the query words. Count each distinct query term once, even when the query repeats it.",
 'counts = {"tea": 3, "milk": 2}\nprint(sum(counts.get(w, 0) for w in ["tea","rice"]))',"An absent term contributes zero. The score here is 3. Repeating a query word should not make a document look more relevant.",
 'counts = frequencies(note)\nreturn sum(counts.get(w,0) for w in unique_terms(query))',[[["red red blue","red red"],2],[["oak bay","bay oak"],2],[["tea",""],0]],"Use unique_terms on the query and frequencies on the document.",{use:["frequencies","unique_terms"]})
step("Rank the results","rank(notes, query)","Return matching indexes in descending score order. Break ties with the lower index. Leave out zero scores.",
 'pairs = [(1,2),(3,0),(1,1)]\nprint(sorted(pairs, key=lambda pair: (-pair[0], pair[1])))',"Each pair carries a score first and an index second. Three wins. The tied ones are ordered by their original positions.",
 'pairs = [(score(note,query),i) for i,note in enumerate(notes)]\nreturn [i for n,i in sorted(pairs,key=lambda p:(-p[0],p[1])) if n > 0]',[[[docs,"moon"],[2,1]],[[docs,"red"],[0,2]],[[docs,"tea"],[]]],"Pair every score with its index before sorting. Filter out zero scores.",{use:["score"]})
step("Limit the results","top(notes, query, limit)","Return at most limit matching note numbers, using rank. Nonpositive limits give an empty list.",
 'items = [4, 2, 9]\nprint(items[:max(0, -1)])',"Clamping the limit to zero prevents a negative slice from accidentally returning all but the last entry.",
 'return rank(notes,query)[:max(0,limit)]',[[[docs,"moon",1],[2]],[[docs,"red",-1],[]],[[docs,"red",8],[0,2]]],"Apply the limit after ranking.",{use:["rank"]})
step("Deliver a note search tool","search(notes, query)","Use top to return the original text of up to three matching notes. Preserve punctuation, spelling and ranking.",
 'notes = ["Blue!", "Green"]\nprint([notes[i] for i in [1,0]])',"An index is enough to retrieve the original. Searching a cleaned copy does not force the reader to see lowercase words.",
 'return [notes[i] for i in top(notes,query,3)]',[[[docs,"moon"],[docs[2],docs[1]]],[[["Oak!","Oak oak","OAK","oak"],"oak"],["Oak oak","Oak!","OAK"]],[[docs,"tea"],[]]],"Use the original list when turning a ranked index into a result.",{use:["top"],launch:'from pathlib import Path\nnotes = Path(input("Text file with one note per line: ")).read_text(encoding="utf-8").splitlines()\nfor item in search(notes, input("Find: ")):\n    print(item)'})

// Project 4. Model a bike station and check its state transitions.
step("Make a bike object","Bike(code)","Define a class called Bike. Its constructor takes code and stores it on each bike as self.code. The check reads that attribute.",
 'class Tag:\n    def __init__(self, name):\n        self.name = name\n\nprint(Tag("Oak").name)',"A class describes a kind of object. Python calls __init__ when creating a new Tag. self refers to that new object. Here its name is Oak.",
 'class Bike:\n    def __init__(self, code):\n        self.code = code',[["B1","B1"],["B2","B2"],["Tour","Tour"]],"Keep the constructor inside the class. Store the supplied value on self.",{script:true,probe:"result = Bike(*args).code",quiz:q("Which name refers to the object being initialised?","self","Tag","name")})
step("Begin with a full station","Station(size)","Define Station with a constructor taking size. Store size in both capacity and available on the new station.",
 'class Wallet:\n    def __init__(self, amount):\n        self.start = amount\n        self.left = amount',"Two attributes begin with the same number. Changing left later will leave start alone. A second Wallet has its own values.",
 'class Station:\n    def __init__(self, size):\n        self.capacity = size\n        self.available = size',[[2,[2,2]],[0,[0,0]],[6,[6,6]]],"Set both attributes with self inside __init__.",{script:true,probe:"s = Station(*args)\nresult = [s.capacity, s.available]",quiz:q("What should happen to capacity when someone borrows a bike?","It stays fixed","It falls by one","It doubles")})
const stationScenario=([size,n])=>"Station("+size+") · "+n+" attempts"
step("Borrow one bike","Rental(size)","Define Rental as a subclass of the supplied Station. Write borrow(self). If a bike is available, subtract one and return True. Otherwise return False.",
 'class Desk(Station):\n    def empty(self):\n        return self.available == 0\n\nprint(Desk(2).empty())',"A subclass inherits the constructor of Station. Calling a method on the object supplies self automatically. The desk starts with two bikes, so empty returns False.",
 'class Rental(Station):\n    def borrow(self):\n        if self.available <= 0:\n            return False\n        self.available -= 1\n        return True',[[[2,1],[true,1]],[[1,2],[false,0]],[[0,1],[false,0]]],"Guard the empty case before reducing the count. Checks show the last decision and remaining bikes.",{script:true,multiple:true,use:["Station"],probe:"s=Rental(args[0])\nfor _ in range(args[1]): ok=s.borrow()\nresult=[ok,s.available]",describe:stationScenario,quiz:q("Which case would reveal a count falling below zero?","Borrow from an empty station","Borrow one from ten","Read the capacity")})
step("Return a bike","Dock(size)","Extend Rental with give_back(self). Return False if full. Otherwise add one bike and return True. Checks show the decision and new count.",
 'class Limited(Station):\n    def full(self):\n        return self.available >= self.capacity',"Compare the current number with capacity. The station is full when they are equal. Adding one more would break the limit.",
 'class Dock(Rental):\n    def give_back(self):\n        if self.available >= self.capacity:\n            return False\n        self.available += 1\n        return True',[[[2,1],[true,2]],[[3,3],[false,3]],[[0,0],[false,0]]],"Use the inherited capacity. Avoid a fixed station size.",{script:true,multiple:true,use:["Rental"],probe:"s=Dock(args[0])\ns.available=args[1]\nresult=[s.give_back(),s.available]",describe:([size,n])=>"Capacity "+size+", available "+n+". Return one bike."})
step("Translate an action","act(station, action)","Call borrow on rent and give_back on return. Pass back the method’s Boolean. Unknown actions give False without changing the station.",
 'desk = Dock(1)\nprint(desk.borrow())\nprint(desk.available)',"A method can do two jobs. The first line of output tells us the request succeeded. Reading the object afterwards shows zero bikes left.",
 'if action == "rent":\n    return station.borrow()\nif action == "return":\n    return station.give_back()\nreturn False',[[[1,"rent"],[true,0]],[[1,"return"],[false,1]],[[2,"skip"],[false,2]]],"Call the chosen method with parentheses. Return its result.",{use:["Dock"],probe:"s=Dock(args[0])\nresult=[act(s,args[1]),s.available]",describe:([n,a])=>"act(Dock("+n+"), "+pythonLiteral(a)+") → decision and remaining count",quiz:q("Which expression actually attempts a rental?","desk.borrow()","desk.borrow","desk.available")})
const rent=["rent","rent","return"]
step("Replay a day","history(size, actions)","Create one Dock. Return the available count after every action, including failed requests.",
 'station = Dock(2)\nact(station,"rent")\nact(station,"rent")\nprint(station.available)',"Both requests refer to the same station. The second starts from one remaining bike. Recreating the station inside a loop would lose that state.",
 's = Dock(size)\ncounts = []\nfor action in actions:\n    act(s,action)\n    counts.append(s.available)\nreturn counts',[[[1,rent],[0,0,1]],[[2,[]],[]],[[3,rent],[2,1,2]]],"Create the station before the loop and record its count after each attempt.",{use:["act"]})
step("Check the safety rule","safe(size, counts)","Return True if every count stays between zero and capacity, including both ends. Empty histories pass.",
 'print(all(n >= 0 for n in [2,0,-1]))',"all checks each result. The negative value causes False. For an empty sequence there is no failing result.",
 'return all(0 <= n <= size for n in counts)',[[[2,[0,2]],true],[[2,[3]],false],[[3,[-1]],false],[[0,[]],true]],"Check both the lower and upper bound for each value.",{quiz:q("Which count is invalid for a station with capacity 3?","4","0","3")})
step("Count turned-away riders","missed(size, actions)","Count rejected rent requests. Process returns too, but never count a failed return as a lost rental.",
 's = Dock(0)\nok = act(s,"rent")\nprint(not ok)',"A false decision tells you an attempt failed. Its action tells you whether that failure was a missed rental.",
 's = Dock(size)\nmisses = 0\nfor a in actions:\n    ok = act(s,a)\n    if a == "rent" and not ok:\n        misses += 1\nreturn misses',[[[1,rent],1],[[0,["return","rent","rent"]],2],[[2,["return"]],0]],"Call act for every request. Count a failure only when the rider wanted a bike.",{use:["act"]})
step("Compare separate stations","remaining(sizes)","Make one Dock for each size. Rent one bike from the first station only. Return each remaining count. The list is nonempty.",
 'desks = [Dock(n) for n in [1, 2]]\ndesks[1].borrow()',"Creating a new object on each visit gives two independent stations. Borrowing from the second does not change the first.",
 'desks = [Dock(n) for n in sizes]\ndesks[0].borrow()\nreturn [s.available for s in desks]',[[[1,1],[0,1]],[[0,3],[0,3]],[[4],[3]]],"Build separate objects before making a change to the first.",{use:["Dock"]})
step("Find the first empty moment","empty_at(size, actions)","Return the first one-based step that ends with no bikes. Return None if no such action occurs.",
 'for i,n in enumerate([3,0,0], 1):\n    if n == 0:\n        print(i)\n        break',"The first empty step is 2. Stopping at the first match prevents a later empty moment replacing the earlier one.",
 'for i,n in enumerate(history(size,actions),1):\n    if n == 0:\n        return i\nreturn None',[[[2,rent],2],[[3,rent],null],[[1,rent],1]],"Scan the counts in order and return immediately at the first zero.",{use:["history"]})
step("Write a passing assertion","test_full()","Write a test function called test_full with no arguments. Create Dock(2) and assert that returning a bike fails and the count stays at two.",
 'def test_empty():\n    s = Dock(0)\n    assert s.borrow() is False\n    assert s.available == 0',"An assert lets the test continue when the claim holds. Otherwise it raises AssertionError. Check both the returned decision and the new state.",
 's = Dock(2)\nassert s.give_back() is False\nassert s.available == 2',[["correct",true],["wrong decision",true],["extra bike",true]],"Use two assertions. A broken implementation might keep the count but report success.",{use:["Dock"],probe:'def faulty(self):\n    if args[0]=="extra bike": self.available+=1\n    return args[0]=="wrong decision"\nif args[0]!="correct": Dock.give_back=faulty\ntry: test_full()\nexcept AssertionError: result=args[0]!="correct"\nelse: result=args[0]=="correct"',describe:([s])=>"Test against "+s+" · True means your test judged it correctly",quiz:q("What happens when a claim in an assert is false?","Python raises AssertionError","The test silently passes","The condition is changed")})
step("Catch a repeated rental","test_last()","Write a test using Dock(1). The first rental should succeed and the second fail. Assert that the count stays at zero after the second attempt.",
 'def test_second():\n    s = Dock(2)\n    assert s.borrow()\n    assert s.available == 1',"Keep the same object for consecutive calls. Using a fresh Dock in the second assertion tests a first rental twice.",
 's = Dock(1)\nassert s.borrow()\nassert not s.borrow()\nassert s.available == 0',[["correct",true],["always accepts",true],["negative stock",true]],"Check the outcome of the second request as well as the remaining count.",{use:["Dock"],probe:'original=Dock.borrow\ndef faulty(self):\n    ok=original(self)\n    if not ok and args[0]=="negative stock": self.available-=1\n    return ok or args[0]=="always accepts"\nDock.borrow=faulty\ntry: test_last()\nexcept AssertionError: result=args[0]!="correct"\nelse: result=args[0]=="correct"',describe:([s])=>"Test against "+s+" · True means your test judged it correctly"})
step("Name a failing step","first_error(size, counts)","Return the first invalid zero-based index or None. Use the safe rule on one value at a time.",
 'print(safe(2,[2]))\nprint(safe(2,[3]))',"Testing a single count isolates the failure. The first call is valid. The second exceeds capacity.",
 'for i,n in enumerate(counts):\n    if not safe(size,[n]):\n        return i\nreturn None',[[[2,[2,0,3]],2],[[1,[-1,3]],0],[[1,[]],null]],"The first failure can be at position zero. Return its index directly.",{use:["safe"]})
step("Separate attempted and successful rentals","rented(size, actions)","Count only successful rent actions, including a rental after a bike has been returned.",
 's = Dock(1)\nactions = ["rent", "rent"]\nprint(actions.count("rent"))\nprint([act(s,a) for a in actions])',"count finds two requests for a bike. The two calls to act yield True then False. Counting requests alone would overstate the number of actual trips.",
 'return actions.count("rent") - missed(size,actions)',[[[1,rent],1],[[1,["rent","return","rent"]],2],[[2,[]],0]],"Subtract missed rentals from the number of rental attempts.",{use:["missed"]})
step("Calculate turn-away rate","rate(size, actions)","Return missed rentals divided by rent attempts. With no rent attempts return 0.",
 'attempts = 0\nprint(2 / attempts if attempts else 0)',"A conditional expression evaluates only the chosen branch. The fallback prevents division by zero.",
 'n = actions.count("rent")\nreturn missed(size,actions) / n if n else 0',[[[1,rent],0.5],[[0,["rent"]],1],[[2,["return"]],0]],"Use attempted rentals as the denominator. A return is not an attempt.",{use:["missed"],quiz:q("A rider is refused once in four attempts. What is the rate?","0.25","4","0.75")})
step("Measure peak use","peak(size, actions)","Return the largest number of bikes out at once. An empty day has peak zero.",
 'size = 4\nprint([size - n for n in [3,2,3]])',"Available bikes and bikes on the road add up to capacity. The example gives one, two, one. The maximum is two.",
 'return max((size-n for n in history(size,actions)),default=0)',[[[2,rent],2],[[1,[]],0],[[1,["return","rent"]],1]],"Find the largest difference from capacity. Give max a default for an empty day.",{use:["history"]})
step("Compare two days","busier(size, first, second)","Compare the two peak values and return first, second or tie. Each day starts full.",
 'print(peak(1, ["rent"]), peak(1, ["return"]))',"Calling peak separately gives each simulation a fresh starting state. The example peaks are 1 and 0.",
 'a,b = peak(size,first), peak(size,second)\nif a == b:\n    return "tie"\nreturn "first" if a > b else "second"',[[[2,rent,[]],"first"],[[1,[],rent],"second"],[[1,rent,["rent"]],"tie"]],"Handle equality before deciding which number is larger.",{use:["peak"]})
step("Summarise a shift","shift(size, actions)","Return a dictionary with rented and missed counts. Keys must be named rented and missed.",
 'print({"peak": peak(2, ["rent"])})',"A name makes the meaning of a number clear when several totals travel together. Both calculations must see the same actions.",
 'return {"rented": rented(size,actions), "missed": missed(size,actions)}',[[[1,rent],{rented:1,missed:1}],[[0,[]],{rented:0,missed:0}],[[3,rent],{rented:2,missed:0}]],"Use the two counting helpers independently.",{use:["rented"]})
step("Deliver a bike-hire simulator","simulate(size, actions)","Extend the shift dictionary with peak and remaining. With no actions, remaining equals size. Model each day independently.",
 'report = {"rides": 2}\nreport["free"] = 1',"Adding a field preserves the other entries. The last value in a history is the end of the day, provided the history is not empty.",
 'report = shift(size,actions)\ncounts = history(size,actions)\nreport["peak"] = peak(size,actions)\nreport["remaining"] = counts[-1] if counts else size\nreturn report',[[[1,rent],{rented:1,missed:1,peak:1,remaining:1}],[[2,[]],{rented:0,missed:0,peak:0,remaining:2}],[[3,["rent","rent"]],{rented:2,missed:0,peak:2,remaining:1}]],"Start with shift. Use history for the final count and peak for the busiest moment.",{use:["shift","peak"],launch:'size = int(input("Number of bikes: "))\nprint(simulate(size, input("Actions separated by spaces (rent or return): ").split()))'})

// Project 5. Parse a log without losing valid rows when another line fails.
step("Define a useful exception","RecordError(message)","Create RecordError as a new kind of ValueError. Keep the original error message. The check reads its text.",
 'class NameErrorInFile(ValueError):\n    pass\n\nraise NameErrorInFile("blank name")',"Inheriting from ValueError lets the caller catch this specific type or the wider family. pass leaves the inherited behaviour in place.",
 'class RecordError(ValueError):\n    pass',[["blank","blank"],["wrong count","wrong count"],["?","?"]],"Use the parent type in parentheses after the new class name.",{script:true,probe:'assert issubclass(RecordError, ValueError) and RecordError is not ValueError\nresult = str(RecordError(*args))',quiz:q("Which handler catches just this project’s bad records?","except RecordError","except Exception","except OSError")})
const checked=name=>({use:["RecordError"],probe:'try:\n    result = '+name+'(*args)\nexcept RecordError as error:\n    result = "Error: " + str(error)\nelse:\n    assert not (isinstance(result, str) and result.startswith("Error: ")), "Raise RecordError for bad input."'})
step("Reject missing names","name_of(text)","Trim the text and return it. Raise RecordError with the message missing name if nothing remains. The checker displays raised messages after Error.",
 'if not "  ".strip():\n    raise RecordError("blank field")',"Raising an exception stops normal execution. The caller chooses how to report the problem. Returning a message would give the caller ordinary text.",
 'name = text.strip()\nif not name:\n    raise RecordError("missing name")\nreturn name',[[" Bay ","Bay"],[" ","Error: missing name"],["Oak","Oak"]],"Raise the supplied type after trimming. Only return a valid name.",checked("name_of"))
step("Convert a number safely","minutes(text)","Convert text with int. Raise RecordError with bad minutes on conversion failure. Use negative minutes for a value below zero.",
 'try:\n    value = int("abc")\nexcept ValueError as cause:\n    raise RecordError("bad number") from cause',"The original exception explains the failed conversion. Raising from cause keeps that detail. Check the sign after the try block to keep the two errors distinct.",
 'try:\n    n = int(text)\nexcept ValueError as error:\n    raise RecordError("bad minutes") from error\nif n < 0:\n    raise RecordError("negative minutes")\nreturn n',[[" 7 ",7],["0",0],["five","Error: bad minutes"],["-1","Error: negative minutes"]],"Limit the try block to conversion. RecordError is itself a ValueError.",{...checked("minutes"),quiz:q("Why put the negative check after the conversion handler?","To keep the two reasons distinct","To turn every number positive","To skip validation")})
step("Require two fields","pair(line)","Split at the vertical bar. Require exactly two fields, otherwise raise RecordError with expected two fields. Return the two raw pieces as a list.",
 'print("A|B|C".split("|"))',"Two separators make three pieces. Checking the length before unpacking lets you give a specific message.",
 'parts = line.split("|")\nif len(parts) != 2:\n    raise RecordError("expected two fields")\nreturn parts',[["a|2",["a","2"]],["a","Error: expected two fields"],["a|2|b","Error: expected two fields"],["|",["",""]]],"A single separator creates two fields even if one is empty.",checked("pair"))
step("Build a checked record","parse(line)","Combine pair, name_of and minutes. Return a dictionary with name and minutes. Let the first RecordError reach the caller.",
 'a, b = pair(" Pier |4")\nprint(name_of(a), minutes(b))',"The split gives two strings. Each helper checks one field. Stop at the first error so the reader knows what to fix first.",
 'name, duration = pair(line)\nreturn {"name": name_of(name), "minutes": minutes(duration)}',[[" A |2",{name:"A",minutes:2}],["|4","Error: missing name"],["Bay|-2","Error: negative minutes"],["bad","Error: expected two fields"]],"Validate the structure first. Avoid catching errors you are meant to pass along.",{...checked("parse"),use:["pair","name_of","minutes"]})
step("Explain one failure","describe(line)","Return OK when parse succeeds. Catch RecordError and return just its message for a bad record.",
 'try:\n    parse("|3")\nexcept RecordError as problem:\n    print(str(problem))',"The name after as holds the exception object. str reads the message without the exception type.",
 'try:\n    parse(line)\nexcept RecordError as problem:\n    return str(problem)\nreturn "OK"',[["Oak|3","OK"],["|0","missing name"],["Hill|?","bad minutes"]],"Catch only the exception a bad record should produce.",{use:["parse"]})
step("Keep good rows","good_rows(lines)","Parse each line. Return valid records in order. Skip a bad line and continue with the next.",
 'for line in ["bad", "Oak|3"]:\n    try:\n        print(parse(line))\n    except RecordError:\n        continue',"The try is inside the loop. continue moves to the next line after a failure. Putting try around the entire loop would lose later records.",
 'rows = []\nfor line in lines:\n    try:\n        rows.append(parse(line))\n    except RecordError:\n        continue\nreturn rows',[[["bad","A|2"],[{name:"A",minutes:2}]],[[],[]],[["X|-1","|2"],[]]],"Protect one call at a time. Continue after the failing row.",{use:["parse"],quiz:q("Which statement moves directly to the next row?","continue","break","return")})
step("Attach a line number","issues(lines)","Use describe to return only problems. Each message should read Line N followed by a space and the reason. Start at one.",
 'for n, text in enumerate(["bad"], 1):\n    print(f"Line {n} {describe(text)}")',"The first line is numbered 1 for a reader. Keep that original number when filtering successful results out.",
 'out = []\nfor n,line in enumerate(lines,1):\n    reason = describe(line)\n    if reason != "OK":\n        out.append(f"Line {n} {reason}")\nreturn out',[[["A|0","no"],["Line 2 expected two fields"]],[[],[]],[["|1","X|-1"],["Line 1 missing name","Line 2 negative minutes"]]],"Number the lines before testing which messages to keep.",{use:["describe"]})
step("Total valid durations","duration(lines)","Use good_rows to add up minutes from valid records. Return zero when none are valid.",
 'data = [{"minutes": 3}, {"minutes": 2}]\nprint(sum(r["minutes"] for r in data))',"Each dictionary supplies one integer. The total here is 5. If no rows survive, sum starts and ends at zero.",
 'return sum(r["minutes"] for r in good_rows(lines))',[[["A|2","bad","B|5"],7],[["-"],0],[["A|0"],0]],"Filter the bad records before reading any minutes.",{use:["good_rows"]})
step("Deliver a resilient log reader","inspect_log(text)","Split the log into lines. Return a dictionary with total minutes under total and all numbered messages under errors. Leave a blank line in the middle visible to the checker.",
 'text = "A|5\\n\\nB|3\\n"\nprint(issues(text.splitlines()))',"An empty line in the middle is still a record to inspect. A final newline simply finishes the last line.",
 'lines = text.splitlines()\nreturn {"total":duration(lines), "errors":issues(lines)}',[["A|2\n\nB|3\n",{total:5,errors:["Line 2 expected two fields"]}],["",{total:0,errors:[]}],["B|-1",{total:0,errors:["Line 1 negative minutes"]}]],"Give the same unfiltered lines to both helpers so the numbers stay accurate.",{use:["duration","issues"],launch:'from pathlib import Path\npath = Path(input("Log file with one name|minutes entry per line: "))\nprint(inspect_log(path.read_text(encoding="utf-8")))'})

// Project 6. Combine parsing, storage and search in a small personal journal.
const pier={name:"Pier",minutes:5},bay={name:"Bay",minutes:0},week=[pier,bay]
const logText='[{"minutes": 5, "name": "Pier"}, {"minutes": 0, "name": "Bay"}]'
step("Read a trip","entry(line)","Accept a trip written as place|minutes. Use parse to return a record. Return None if the line raises RecordError.",
 'print(parse(" North Beach |8"))',"A trip has a place name and a whole number of minutes. The parser already checks both fields. Here the journal decides how to handle rejected input.",
 'try:\n    return parse(line)\nexcept RecordError:\n    return None',[[" Pier |5",pier],["Bay|0",bay],["Bay|-2",null],["?",null]],"Protect the call to parse. Leave other errors visible.",{use:["parse"]})
step("Keep the previous version","append_trip(log, line)","Return a new list with the entry at the end. Ignore a rejected line. Leave the old list unchanged.",
 'before = ["walk"]\nafter = before + ["cycle"]\nprint(before)',"Adding lists creates a separate list. A caller holding the earlier list can still see the day before the change.",
 'row = entry(line)\nreturn log + [row] if row is not None else log[:]',[[[[pier],"Bay|0"],week],[[week,"bad"],week],[[[],"Pier|5"],[pier]]],"Wrap one record in a list before adding it. A zero-minute trip is valid.",
 {use:["entry"],probe:'before = args[0][:]\nresult = append_trip(*args)\nassert args[0] == before and result is not args[0], "Keep the original list and return a separate one."',quiz:q("What changes when you call log.append(row)?","The original list","Only a new copy","Only the row")})
step("Undo the last addition","undo(log)","Return a copy without the most recent trip. Leave the input alone. Undo on an empty journal gives an empty list.",
 'places = ["Lake", "Hill", "Park"]\nprint(places[:-1])',"The stop position is excluded. Stopping before the last item keeps Lake and Hill. Slicing also works when there is nothing to remove.",
 'return log[:-1]',[[week,[pier]],[[bay],[]],[[],[]]],"Use the end of the list as your reference point.",{probe:'before = args[0][:]\nresult = undo(*args)\nassert args[0] == before and result is not args[0], "Return a separate list."',fix:'def undo(log):\n    log.pop()\n    return log'})
step("Label a trip","trip_label(row)","Return the place, a space and the duration in parentheses with min after the number. Keep the original spelling.",
 'place = "Lake"\nprint(f"{place} ({12} min)")',"The braces mark values to insert. The spaces, parentheses and unit appear as typed. The result is Lake (12 min).",
 'return f"{row[\'name\']} ({row[\'minutes\']} min)"',[[pier,"Pier (5 min)"],[bay,"Bay (0 min)"],[{name:"Café Lane",minutes:12},"Café Lane (12 min)"]],"Read both dictionary keys. Use different quote marks inside the braces and around the string.")
step("Make the journal readable","itinerary(log)","Return one trip_label per line in the original order. Show No trips for an empty list.",
 'print("\\n".join(["first", "last"]))',"The separator goes between labels. The last line needs no extra newline.",
 'return "\\n".join(trip_label(row) for row in log) or "No trips"',[[week,"Pier (5 min)\nBay (0 min)"],[[],"No trips"],[[pier],"Pier (5 min)"]],"Format the individual entries before joining them.",{use:["trip_label"]})
step("Check a saved journal","valid_log(data)","Accept only a list of dictionaries with exactly name and minutes. Each name must be trimmed, nonempty text. Each duration must be a nonnegative integer. Reject booleans.",
 'print(set({"a": 1}) == {"a"})\nprint(isinstance(True, int))\nprint(type(True) is int)',"A set of dictionary keys lets you check for missing or extra fields. True counts as an instance of int in Python, but its exact type is bool. Inspect the container before looking up its fields.",
 'if not isinstance(data, list):\n    return False\nfor row in data:\n    if not isinstance(row, dict) or set(row) != {"name", "minutes"}:\n        return False\n    name = row["name"]\n    if not isinstance(name, str) or not name or name != name.strip():\n        return False\n    if type(row["minutes"]) is not int or row["minutes"] < 0:\n        return False\nreturn True',
 [[week,true],[[],true],[pier,false],[[pier,null],false],[[{name:"Oak"}],false],[[{...pier,minutes:true}],false],[[{...bay,name:" Bay"}],false],[[{...bay,name:""}],false],[[{...bay,name:2}],false],[[{...pier,minutes:-1}],false],[[{...bay,extra:3}],false],[[{...pier,minutes:1.5}],false]],"Return False at the first problem. Wait until every row has passed to return True.",{quiz:q("Which test rejects True as a duration?","type(value) is int","isinstance(value, int)","value >= 0")})
step("Make a portable copy","dump_log(log)","Return JSON text with sorted dictionary keys. Use json.dumps with its standard spaces. Preserve trip order.",
 'import json\nprint(json.dumps([{"b": 3, "a": 1}], sort_keys=True))',"Sorting keys puts a before b inside each record. The order of a list still carries meaning, so the most recent trip stays last.",
 'import json\nreturn json.dumps(log, sort_keys=True)',[[week,logText],[[],"[]"],[[bay],'[{"minutes": 0, "name": "Bay"}]']],"Use the function that produces a string. There is no file yet.")
step("Recognise damaged data","restore(text)","Read JSON text. Return the decoded list when valid_log accepts it. Return None for malformed JSON or an invalid journal.",
 'import json\ntry:\n    print(json.loads("["))\nexcept json.JSONDecodeError:\n    print("Incomplete file")',"A broken JSON document fails while decoding. A complete document can still hold the wrong data. None distinguishes damage from an empty, usable journal.",
 'import json\ntry:\n    data = json.loads(text)\nexcept json.JSONDecodeError:\n    return None\nreturn data if valid_log(data) else None',[[logText,week],["[]",[]],["[",null],['[{"minutes": -1, "name": "X"}]',null],["{}",null]],"Handle decoding first. Then ask valid_log about the result.",{use:["valid_log"]})
step("Write the journal to disk","save_log(path, log)","Save dump_log output at the given path using UTF-8. The check reads the saved text.",
 'from pathlib import Path\nPath("list.json").write_text("[]", encoding="utf-8")',"write_text replaces the contents. An empty list still needs the two brackets for the next read to work.",
 'from pathlib import Path\nPath(path).write_text(dump_log(log), encoding="utf-8")',[[["a.json",week],logText],[["b.json",[]],"[]"],[["a.json",[bay]],'[{"minutes": 0, "name": "Bay"}]']],"Pass text to write_text. Use the supplied path each time.",{use:["dump_log"],probe:'from pathlib import Path\nsave_log(*args)\nresult = Path(args[0]).read_text(encoding="utf-8")'})
step("Handle the first visit","read_log(path)","Read UTF-8 text and return the result of restore. Return an empty list for a missing file. Keep None for damaged data.",
 'from pathlib import Path\ntry:\n    print(Path("sample.json").read_text(encoding="utf-8"))\nexcept FileNotFoundError:\n    print("Welcome")',"A new user has no file. A damaged file belongs to a returning user and may still contain valuable entries. The app must tell those cases apart.",
 'from pathlib import Path\ntry:\n    text = Path(path).read_text(encoding="utf-8")\nexcept FileNotFoundError:\n    return []\nreturn restore(text)',[[null,[]],[logText,week],["broken",null],["[]",[]]],"Handle FileNotFoundError separately. Return the decoder’s result unchanged.",{use:["restore"],describe:([s])=>s===null?"Missing file":"File contains "+pythonLiteral(s),probe:'from pathlib import Path\nif args[0] is not None:\n    Path("day.json").write_text(args[0], encoding="utf-8")\nresult = read_log("day.json")'})


const longer=[...week,{name:"Pier",minutes:12}]
step("Add up travel time","total_minutes(log)","Return the combined minutes of all the trips. Count repeat visits separately.",
 'print(sum([2, 0, 2]))',"Each visit contributes its own time. The two 2s are different visits even though the numbers match.",
 'return sum(row["minutes"] for row in log)',[[longer,17],[[],0],[week,5]],"Pull out the duration from each record before you add.")
step("Find the longest trip","longest(log)","Return the place with the most minutes on a single trip. Keep the first place in a tie. Return None for an empty list.",
 'names = ["Oak", "River", "Beach"]\nprint(max(names, key=len))',"key tells max what to compare. Both River and Beach have five letters. max returns the first winning item, River. A lambda is a small function you can use as a key, for example lambda word: len(word).",
 'if not log:\n    return None\nbest = max(log, key=lambda row: row["minutes"])\nreturn best["name"]',[[week,"Pier"],[[],null],[[bay,{name:"Oak",minutes:0}],"Bay"],[[bay,pier],"Pier"]],"Check for an empty list before calling max. Compare durations, then read the name from the winning record.",{quiz:q("What does max(names, key=len) return for Sun and Moon?","Moon","4","Sun")})
step("Search for a place","find_trips(log, term)","Return matching records in order. Use contains to find a whole word in each place name. Ignore letter case.",
 'print(contains("Orange Grove", "grove"))',"The search helper from the notes project recognises Grove. It would skip Groveland. Keep the complete trip so the caller can still see its duration.",
 'return [row for row in log if contains(row["name"], term)]',[[[longer,"PIER"],[pier,longer[2]]],[[week,"ay"],[]],[[[{name:"East Bay",minutes:2}],"bay"],[{name:"East Bay",minutes:2}]]],"Use the place as the search text and the term as the word.",{use:["contains"]})
step("Group visits by destination","breakdown(log)","Return a dictionary mapping each exact place name to its total minutes. Include zero-minute places.",
 'time = {"Lane": 3}\nprint(time.get("Park", 0) + 2)',"get supplies zero for a new place. The first visit starts its total. Later visits build on the stored number.",
 'out = {}\nfor row in log:\n    place = row["name"]\n    out[place] = out.get(place, 0) + row["minutes"]\nreturn out',[[longer,{Pier:17,Bay:0}],[[],{}],[[bay],{Bay:0}]],"Update only the current place. Check the second visit to Pier carefully.",{fix:'def breakdown(log):\n    out = {}\n    for row in log:\n        out[row["name"]] = row["minutes"]\n    return out'})
step("Compare a day with a target","budget(log, limit)","Return how many minutes are left. A negative result tells the traveller how far over the limit they went.",
 'remaining = 20 - 23\nprint(remaining)',"The result is −3. The sign carries information, so turning it positive would make three minutes over look like three minutes left.",
 'return limit - total_minutes(log)',[[[longer,15],-2],[[week,5],0],[[[],10],10]],"Subtract the whole day from the limit once.",{use:["total_minutes"]})
step("Connect the editing commands","operate(log, line)","Handle add followed by a trip and undo. Treat every other command as a request that leaves the list unchanged.",
 'text = "ADD Blue Bay|4"\nprint(command(text), detail(text))',"The command helper normalises just the first word. The remaining text keeps the space and spelling in Blue Bay. Pass it intact to append_trip.",
 'action = command(line)\nif action == "add":\n    return append_trip(log, detail(line))\nif action == "undo":\n    return undo(log)\nreturn log',[[[[pier],"ADD Bay|0"],week],[[week,"undo"],[pier]],[[week,"total"],week],[[week,"add |4"],week]],"Separate the command from the trip before calling the editing helpers.",{use:["command","detail","append_trip","undo"]})
step("Answer a traveller’s question","respond(log, line)","For find followed by a word, show a matching itinerary. For total, return the number of minutes as text. For longest, show the place or No trips. Otherwise show the full itinerary.",
 'print(str(total_minutes([])))\nprint(longest([]) or "No trips")',"The screen needs text even for zero. The longest helper returns None when there is no visit to display. A fallback gives the reader a clear message.",
 'action = command(line)\nif action == "find":\n    return itinerary(find_trips(log, detail(line)))\nif action == "total":\n    return str(total_minutes(log))\nif action == "longest":\n    return longest(log) or "No trips"\nreturn itinerary(log)',[[[week,"find BAY"],"Bay (0 min)"],[[longer,"total"],"17"],[[week,"list"],"Pier (5 min)\nBay (0 min)"],[[[],"longest"],"No trips"],[[week,"longest"],"Pier"],[[week,"find lake"],"No trips"]],"Choose a reply using command. For a search, filter the rows first and format them second.",{use:["command","detail","itinerary","find_trips","total_minutes","longest"]})
step("Play a whole visit","visit(log, lines)","Apply operate in order until the first quit. Return the updated journal. Ignore everything after quit.",
 'active = until_quit(["list", "quit", "undo"])\nprint(active)',"Only list belongs to this visit. Earlier work on the task manager gives us the same stopping rule here.",
 'for line in until_quit(lines):\n    log = operate(log, line)\nreturn log',[[[[] ,["add Pier|5","add Bay|0","list"]],week],[[week,["undo","QUIT","undo"]],[pier]],[[week,[]],week]],"Pass the result of each change into the next operation.",{use:["operate","until_quit"]})
step("Protect an unreadable file","journal(path, lines)","Load the file, apply visit, save and return the new log. If read_log gives None, return None immediately and leave the file untouched.",
 'data = read_log("morning.json")\nif data is None:\n    print("Keep the old file")',"An empty list is a valid starting point. Only None signals damage. Check specifically for None before you write anything.",
 'log = read_log(path)\nif log is None:\n    return None\nlog = visit(log, lines)\nsave_log(path, log)\nreturn log',[[[logText,["undo"]],[pier]],[[null,["add Bay|0"]],[bay]],[["broken",["add Pier|5"]],null],[["[]",["add Pier|5"]],[pier]]],"Do the damage check before visit or save_log. Always reuse the supplied path.",
 {use:["read_log","visit","save_log"],describe:([text,lines])=>(text===null?"Missing file":"Saved text "+pythonLiteral(text))+"\nCommands "+pythonLiteral(lines),probe:'from pathlib import Path\nfile = Path("week.json")\nif args[0] is not None:\n    file.write_text(args[0], encoding="utf-8")\nresult = journal(str(file), args[1])\nif result is None:\n    assert file.read_text(encoding="utf-8") == args[0], "Leave damaged data untouched."\nelse:\n    assert file.exists() and read_log(file) == result, "Save the new log before returning."' })
step("Deliver the trip journal","app(lines)","Use journal to save each visit in trips.json. Return the response to the last command before quit. With no commands show the list. For damaged data return Check file. Each check makes two visits.",
 'active = until_quit(["add Lake|7", "total", "quit"])\nprint(active[-1] if active else "list")',"The last active command is total. On a second visit the saved trip should still count. Run the exported app twice to check that the same place appears after a restart.",
 'active = until_quit(lines)\nlog = journal("trips.json", active)\nif log is None:\n    return "Check file"\nreturn respond(log, active[-1] if active else "list")',
 [[[null,["add Pier|5"],["add Bay|0","total","quit","undo"]],"5"],[[null,["add Bay|0"],[]],"Bay (0 min)"],[[null,["add Pier|5","add Bay|0"],["undo","find pier"]],"Pier (5 min)"],[[null,[],["list"]],"No trips"],[["broken",["add Bay|0"],["undo"]],"Check file"]],"Trim at quit before choosing the reply. Use the saved log for that reply.",
 {use:["journal","respond"],single:true,describe:([[initial,first,second]])=>(initial?"Damaged file\n":"")+"Visit 1 "+pythonLiteral(first)+"\nVisit 2 "+pythonLiteral(second),
 probe:'from pathlib import Path\nfile = Path("trips.json")\ninitial, first, second = args[0]\nif initial:\n    file.write_text(initial, encoding="utf-8")\nfor lines in (first, second):\n    before = read_log(file)\n    result = app(lines)\n    if before is None:\n        assert file.read_text(encoding="utf-8") == "broken", "Preserve damaged data."\n    else:\n        assert file.exists() and read_log(file) == visit(before, lines), "Check trips.json after each visit."',
 launch:'print("Try add Lake|7, undo, find Lake, list, longest, total or quit.")\nwhile True:\n    line = input("> ")\n    if command(line) == "quit": break\n    print(app([line]))'})

const headings=["Task manager · commands","Task manager · saved lists","Task manager · file sessions","CSV and JSON stock cleaner","Search · analyse words","Search · build an index","Bike hire · simulate a rental","Bike hire · tests and delivery","Resilient record parser","Trip journal · plan and save","Trip journal · answer questions","Deliver the trip journal"]
export function installPythonProjects(c){
 projects.forEach(({task,guide,blind,quiz,mode},i)=>{
  const r=c.lessons[100+i],group=headings[r.j-10]
  c.units[r.j].title=group
  if(r.kind==="Case investigation"){
    r.kind="Implementation"
    c.units[r.j].kind=r.kind
  }
  r.group=group
  r.title=guide.title
  r.info=[guide.sample,guide.trace]
  r.studio={...r.studio,title:r.title,release:blind,goal:task.topic,make:question=>{
    const tasks=[]
    if(quiz){
      const [prompt,right,...wrong]=quiz
      const t=question(prompt,right,wrong,guide.trace)
      const clues=feedback[101+i]
      if(clues)t.feedback=Object.fromEntries(wrong.map((x,k)=>[x,clues[k]]))
      tasks.push({...t,guide})
    }
    tasks.push(task)
    return {revision:"portfolio1",mode,lead:guide.idea,meaning:guide.trace,focus:guide.title,example:guide.sample,tasks}
  }}
  r.portfolio=true
 })
}
