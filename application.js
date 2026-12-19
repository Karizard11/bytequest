// Each task describes an observable outcome. Solutions are examples for hints
// and export. Only the worker evaluates a submission.
const py = "Python", js = "JavaScript";
function program(lang, caption, topic, start, answer, spec, why) {
  return { l:{lang}, caption, topic, start, answer, spec, why, application:true };
}
export function crewPlan(question) {
  const lead = "Three people are aboard. A teammate needs to know whether 3 counts people or crates. Choose a name that makes that clear. In Python, = stores a value under a name. Spaces around = help people read it.";
  return {
    mode:"Harbor shift", focus:"A different count", lead,
    example:"crates_on_deck = 8\nprint(crates_on_deck + 1)",
    meaning:"The name tells us what the 8 counts. Taking on one crate gives 9. Changing the starting value changes the result without rewriting the calculation.",
    tasks:[
      question("The boat carries both people and crates. Which name makes it easiest to spot how many people are aboard?",
        "people_aboard = 3",["x = 3","cargo_weight = 3"],
        "All three store 3. The name helps the next person tell which value to use. Many other names would work."),
      program(py,"Record the crew size",
        "Three crew members are aboard. Create a variable and store the whole number 3. Choose your own name. You can write the number or calculate it.",
        "", "crew_count = 3",{crewAssignment:true},
        "Put a name on the left of = and the number on the right. For example, crates = 8 records eight crates."),
      crewArrival("crew_count")
    ]
  };
}
export function crewArrival(name) {
  // A saved name is data, never an expression to inject into a program.
  if(name==="print" || !/^[a-zA-Z_]\w*$/.test(name || "")) name="crew_count";
  return {...program(py,"Two more people board",
    "The game sets "+name+" before each run. Print the new total after two people board. Leave the starting value to the game.",
    "print(___)", "print("+name+" + 2)", {crewInput:name},
    "Use "+name+" inside print(). Adding 2 to the starting count works even when a different crew arrives."),
    target:"Starting count → total\n3 → 5     0 → 2     7 → 9"};
}

// The editor supplies the function signature. The learner can change parameter
// names or replace the entire implementation. A call site fixes the public API.
function fn(lang, caption, args, body, rows, why, extra={}) {
  const signature="solve("+args+")";
  const wrap=s=>lang===py?"def "+signature+":\n    "+s.replaceAll("\n","\n    "):
    "function "+signature+" {\n  "+s.replaceAll("\n","\n  ")+"\n}";
  return program(lang,caption,"Complete "+signature+". Keep the function name solve. The checks call it with different inputs.",
    wrap("return ___"),wrap(body),{expr:"solve",rows,...extra},why);
}
const one = (...pairs)=>pairs.map(([x,y])=>[[x],y]);
const python = {
  1:()=>program(py,"Fix the greeting","Run the starter code. Python tries to look up a name called Hi. Change the line so it displays the message Hi instead.",
    "print(Hi)",'print("Hi")',{output:"Hi"},"Quotes tell Python to use the letters as text. You can use a matching pair of single or double quotes."),
  3:()=>program(py,"Send two messages in order","Make the board display Welcome on the first line and Aboard on the second.",
    'print("Aboard")\nprint("Welcome")','print("Welcome")\nprint("Aboard")',{output:"Welcome\nAboard"},"Each print starts a fresh line. Put the instruction for the first message first."),
  8:()=>program(py,"Repair the departure sign","The sign should display Ready. Try the broken code to see Python’s error, then repair it.",
    'print("Ready"','print("Ready")',{output:"Ready"},"A call needs matching parentheses. The quotes mark the start and end of the message."),
  13:()=>program(py,"Price the trip","Each trip costs 2 coins plus 4 per rider. The game supplies riders. Print the total.",
    "print(___)","print(2 + riders * 4)",{inputPrint:["riders",[[3,14],[0,2],[5,22]]]},"Multiply riders by 4 before adding the fixed fee once."),
  14:()=>program(py,"Count one more ticket","The game supplies tickets as text. Print the number after one more sale.",
    "print(___)","print(int(tickets) + 1)",{inputPrint:["tickets",[["12",13],["0",1],["9",10]]]},"Convert the text to a number with int before adding one."),
  15:()=>program(py,"Clean a name tag","The game supplies tag. Print it without spaces at either end. Keep spaces between words.",
    "print(___)","print(tag.strip())",{inputPrint:["tag",[["  Jo ","Jo"],["A B","A B"],[" C  D ","C  D"]]]},"strip() removes outer whitespace without changing the middle."),
  18:()=>program(py,"Read a padded count","The game supplies count as text with possible spaces or leading zeros. Print its integer value.",
    "print(___)","print(int(count))",{inputPrint:["count",[[" 7 ",7],[" 012",12],["0 ",0]]]},"int can read a whole number surrounded by spaces."),
  23:()=>program(py,"Check both boarding rules","The game sets paid and ready to True or False. Print True only when both are true.",
    "print(___)","print(paid and ready)",{flags:true},"and requires both conditions to hold."),
  24:()=>program(py,"Choose a ticket","The game supplies age. Print Adult from 18, Teen from 12 to 17, and Child below 12.",
    'if age >= 18:\n    print("Adult")\nelif ___:\n    print("Teen")\nelse:\n    print("Child")',
    'if age >= 18:\n    print("Adult")\nelif age >= 12:\n    print("Teen")\nelse:\n    print("Child")',
    {inputPrint:["age",[[18,"Adult"],[12,"Teen"],[11,"Child"],[16,"Teen"]]]},"An elif runs only if the earlier condition failed. The adult branch already handles ages 18 and up."),
  25:()=>program(py,"Call the first passenger","The game supplies a list called names. Print its first entry, or None when it is empty.",
    "print(___)","print(names[0] if names else None)",{inputPrint:["names",[[["Ana","Jo"],"Ana"],[[],"None"],[["Lee"],"Lee"]]]},"Check that the list contains an entry before reading index 0."),
  28:()=>program(py,"Test the age limit","The game supplies age. Print True if the rider is at least 12, otherwise print False.",
    "print(age > 12)","print(age >= 12)",{inputPrint:["age",[[13,"True"],[12,"True"],[11,"False"]]]},"At least includes a rider whose age is exactly 12."),
  33:()=>program(py,"Make a spare list","The game sets stock to a list. Assign an independent copy to spare. Changing the spare list must leave the original alone.",
    "spare = stock","spare = stock.copy()",{probes:[["spare == stock",true],["spare is stock",false]],setup:"stock = [2, 7, 9]"},"Assigning a list creates another name for the same list. A slice or copy() gives a separate outer list."),
  34:()=>program(py,"Total the holds","The game supplies counts, a list of cargo counts. Print their sum. An empty list totals zero.",
    "total = 0\nfor count in counts:\n    total = ___\nprint(total)",
    "total = 0\nfor count in counts:\n    total += count\nprint(total)",
    {inputPrint:["counts",[[[3,2],5],[[],0],[[1,2,4],7]]]},"Each step adds to the running total. Replacing the total with the latest count loses earlier cargo."),
  35:()=>program(py,"Print every tag","The game supplies tags. Print each tag on its own line, including the last. An empty list prints nothing.",
    "for i in range(len(tags) - 1):\n    print(tags[i])","for tag in tags:\n    print(tag)",
    {inputPrint:["tags",[[["A","B"],"A\nB"],[[], ""],[["C"],"C"]]]},"A loop over the list visits each item. range already excludes its upper bound."),
  38:()=>program(py,"Find the last crate","The game supplies a nonempty list called tags. Print the final tag.",
    "print(___)","print(tags[-1])",{inputPrint:["tags",[[["A","B"],"B"],[["Solo"],"Solo"],[["X","Y","Z"],"Z"]]]},"Index -1 selects the last item regardless of length.")
};

function pythonTask(n) {
  const custom=python[n];
  if(custom)return custom();
  const solve=(...a)=>fn(py,...a);
  const ask=(goal,start,answer,probes,why)=>program(py,goal,"Use the names shown in the starter so the tests can call your code.",start,answer,{probes},why);
  const core=(...a)=>({...solve(...a),l:{lang:py,science:"core"}});
  switch(n){
    case 41:return program(py,"Show the crate total","The game supplies waiting and loaded. Display their combined total.",
      "print(___)","print(waiting + loaded)",{inputPrint:["waiting, loaded",[[[3,2],5],[[0,5],5],[[2,7],9]]]},"Moving a crate between groups leaves the total unchanged.");
    case 43:return program(py,"Check the bow","The game supplies a dictionary called boat. Print the count for the key bow.",
      "print(___)",'print(boat["bow"])',{inputPrint:["boat",[[{bow:3,stern:4},3],[{stern:8,bow:0},0],[{bow:5,stern:2},5]]]},"The key bow identifies the hold regardless of field order.");
    case 45:case 48:return ask("Return the combined load, including when a hold is empty.",
      "def unload(bow, stern):\n    print(bow + stern)","def unload(bow, stern):\n    return bow + stern",
      [["unload(0, 4)",4],["unload(5, 0)",5],["unload(3, 2)",5]],"return sends a number back to the caller. print only displays it.");
    case 53:return solve("Return only positive counts, in their original order.","rows","return [x for x in rows if x > 0]",one([[2,0,-1,4],[2,4]],[[0],[]],[[],[]]),"A filter condition decides whether to keep each row.");
    case 54:return solve("Convert text to an integer. Return None for malformed text.","text","try:\n    return int(text)\nexcept ValueError:\n    return None",one(["12",12],["x",null],["0",0]),"Catch ValueError at the conversion so unrelated failures remain visible.");
    case 55:return ask("Give each Cargo object its own count.",
      "class Cargo:\n    def __init__(self, count):\n        ___","class Cargo:\n    def __init__(self, count):\n        self.count = count",
      [["a.count",3,"a = Cargo(3)\nb = Cargo(8)"],["b.count",8]],"Store count on self. Two cargo records can then hold different counts.");
    case 58:return solve("Return the sum of the integer strings. Skip invalid entries and keep going.","rows","total = 0\nfor row in rows:\n    try:\n        total += int(row)\n    except ValueError:\n        continue\nreturn total",one([["2","bad","3"],5],[["?","4"],4],[[],0]),"Handle a conversion failure inside the loop so later entries still count.");
    case 63:case 68:{
      const head="class Store:\n    def __init__(self, stock):\n        self._stock = stock\n    def take(self, amount):\n        ";
      return ask("Make take return the remaining stock. Refuse withdrawals above the balance or below zero by leaving stock unchanged.",
       head+"___",head+"if 0 <= amount <= self._stock:\n            self._stock -= amount\n        return self._stock",
       [["s.take(2)",3,"s = Store(5)"],["s.take(4)",3],["s.take(-1)",3],["s.take(3)",0],["Store(7).take(0)",7]],"Keep the check beside the state change. Only an affordable, nonnegative withdrawal changes the balance.");
    }
    case 64:return ask("Write an assertion in verify that accepts 5 and raises AssertionError for other totals.",
      "def verify(total):\n    assert ___","def verify(total):\n    assert total == 5",
      [["verify(5) is None",true],... [4,6,0].map(x=>["caught",true,"caught = False\ntry:\n    verify("+x+")\nexcept AssertionError:\n    caught = True"])],"An assertion checks a condition. Test both the expected value and a value that should fail.");
    case 65:return ask("Return a new list with one extra item. Preserve the original.",
      "def add(items, item):\n    ___","def add(items, item):\n    return items + [item]",
      [["add(a, 3)",[1,2,3],"a = [1,2]"],["a",[1,2]],["add([], 5)",[5]]],"Concatenation or appending to a copy leaves the caller’s list intact.");
    case 73:return solve("Return the second item in the first row.","bins","return bins[0][1]",one([[[3,5],[2,4]],5],[[[0,7]],7]),"Select the row before selecting the column. Indices start at zero.");
    case 74:return solve("Return pairs as two-item lists. Stop when either list runs out.","ids, counts","return [[i, n] for i, n in zip(ids, counts)]",[[[["A","B"],[2,4]],[["A",2],["B",4]]],[[["A"],[5,6]],[["A",5]]],[[[],[2]],[]]],"zip pairs corresponding items and stops at the shorter sequence.");
    case 75:return solve("For each nonempty row return its sum. Skip empty rows.","rows","return [sum(row) for row in rows if row]",one([[[1,2],[],[4]],[3,4]],[[[],[0]],[0]]),"An explicit loop also works. Test the row itself so a valid zero survives.");
    case 78:return solve("Return True when any two crate labels are duplicates.","tags","return len(set(tags)) < len(tags)",one([["A","B","A"],true],[["X","Y"],false],[[],false]),"A set keeps one entry per distinct tag.");
    case 83:return ask("Return an iterator over rows so the caller can take one record at a time.",
      "def stream(rows):\n    return ___","def stream(rows):\n    return (row for row in rows)",
      [["next(it)",3,"it = stream([3, 7])"],["next(it)",7],["next(stream([2]))",2]],"A generator expression produces a new value each time the caller asks for one.");
    case 84:return solve("Sort [name, score] pairs by highest score first, then by name A to Z.","rows","return sorted(rows, key=lambda r: (-r[1], r[0]))",one([[["Bo",1],["Jo",3],["Al",3]],[["Al",3],["Jo",3],["Bo",1]]],[[],[]]),"A negative score sorts higher values first. The second key breaks ties.");
    case 85:return core("Read one CSV line into fields. Keep commas inside quoted fields.","line","import csv\nreturn next(csv.reader([line]))",one(['"Bay, East",3',["Bay, East","3"]],["Jo,4",["Jo","4"]],['"a""b",5',['a"b',"5"]]),"A CSV reader distinguishes a delimiter from a comma inside a field.");
    case 88:return core("Return one CSV row without its line ending. Quote fields only when needed.","names",'import csv, io\nout = io.StringIO()\ncsv.writer(out).writerow(names)\nreturn out.getvalue().rstrip("\\r\\n")',one([["Bay, East","Jo"],'"Bay, East",Jo'],[["Lee","Kai"],"Lee,Kai"],[['A"B'],'"A""B"']),"csv.writer escapes quotes inside a quoted field.");
    case 93:return solve("Round the reading to two decimal places and return a number.","value","return round(value, 2)",one([2.346,2.35],[1.234,1.23],[0,0]),"Round once at the presentation boundary to avoid accumulating rounding errors.");
    case 94:return solve("Read a count from a line like Bay,12 and return the number.","line",'return int(line.split(",")[1])',one(["Bay,12",12],["Dock, 5",5],["Pier,0",0]),"Extract the field first. Convert it once before using it in calculations.");
    case 95:return core("Use the statistics module to return the median reading.","readings","from statistics import median\nreturn median(readings)",one([[1,9,2],2],[[2,6],4]),"An import lets you reuse a tested function and keep the reporting code short.");
    case 98:return solve("Return each reading minus its previous reading. Fewer than two readings give an empty list.","readings","return [b - a for a, b in zip(readings, readings[1:])]",one([[7],[]],[[],[]],[[2,5,3],[3,-2]]),"Each difference needs two neighbors. A single reading forms no pair.");
  }
}

function javascriptTask(n) {
  const solve=(...a)=>fn(js,...a);
  const ask=(goal,topic,start,answer,probes,why)=>program(js,goal,topic,start,answer,{probes},why);
  const display=(caption,names,topic,answer,rows,why,start="console.log(___)")=>
    program(js,caption,"The game supplies "+names.join(" and ")+". "+topic,start,answer,{logCases:{names,rows}},why);
  const numbers=one([[3,1,0],[6,2,0]],[[],[]],[[-2],[-4]]);
  switch(n) {
    case 3:return program(js,"Signal that the dock is ready","Display Ready in the console.","console.log(___)",'console.log("Ready")',{output:"Ready"},"console.log displays the value between the parentheses.");
    case 4:return ask("Set the limit","Declare a constant called limit with the number 5. Other code reads this name and should be unable to reassign it.","","const limit = 5",[["limit",5],['(() => { try { limit = 8; return false } catch { return true } })()',true]],"A const binding resists reassignment. Spaces around = improve readability.");
    case 5:case 8:{
      const reset=n===8;
      return program(js,reset?"Reset the score":"Award two points","The game supplies score. "+(reset?"Set it to zero even when the player had points.":"Increase the current score by two.")+" The checks read score after your code runs.",
        "score = ___",reset?"score = 0":"score += 2",{scoreChange:reset?"reset":"add"},"Assignment replaces the current value. An update can use the previous score in the calculation.");
    }
    case 13:return display("Find the type",["value"],"Log the JavaScript type of value.","console.log(typeof value)",one([3,"number"],["3","string"],[false,"boolean"]),"typeof distinguishes a number from text that looks like a number.");
    case 14:return display("Label the crew",["name"],"Log Crew followed by a space and the supplied name.",'console.log("Crew " + name)',one(["Jo","Crew Jo"],["Sam","Crew Sam"]),"A template literal or addition with text can join the label and name.");
    case 15:return display("Check for zero",["count"],"Log true only for the number zero. Log false otherwise.","console.log(count === 0)",one([0,true],["0",false],[false,false],[1,false]),"Strict equality keeps numeric zero distinct from false and text.");
    case 18:return display("Add a ticket",["text"],"Convert the text to a number, add one and log the result.","console.log(Number(text) + 1)",one(["0",1],["3",4],["12",13]),"Add after converting. Adding to text would join the two pieces.");
    case 23:return display("Show the fare",["ready","fee"],"Log the fee when ready is true. Otherwise log 0.","if (ready) {\n  console.log(fee)\n} else {\n  console.log(0)\n}",[[[false,3],0],[[true,5],5],[[true,0],0]],"Only one branch runs for each fare.","if (___) {\n  console.log(fee)\n} else {\n  console.log(0)\n}");
    case 24:return display("Show the last player",["players"],"Log the last name. For an empty array log undefined.","console.log(players.at(-1))",one([["Jo","Mo"],"Mo"],[[],"undefined"],[["Kai"],"Kai"]),"at(-1) starts at the end. With no entry, it gives undefined.");
    case 25:return display("Read a field",["crew","key"],"Log the field selected by key.","console.log(crew[key])",[[[{a:"Jo",b:5},"a"],"Jo"],[[{a:"Jo",b:5},"b"],5],[[{id:0},"id"],0]],"The value of key selects which field you read.");
    case 28:return display("Replace missing names",["crew","id"],'Log the field selected by id or "Unknown" if it is missing or null. Preserve zero.','console.log(crew[id] ?? "Unknown")',[[[{a:"Jo"},"a"],"Jo"],[[{},"b"],"Unknown"],[[{a:null},"a"],"Unknown"],[[{id:0},"id"],0]],"The ?? operator supplies a fallback for missing or null values.");
    case 31:return display("Count the tickets",["counts"],"Use a loop to total the numbers in counts. Log the total once, including 0 for an empty list.","let total = 0\nfor (const n of counts) {\n  total += n\n}\nconsole.log(total)",one([[3,1,0],4],[[],0],[[5,2],7]),"Each pass uses a new n. The total lives outside the loop, so it survives every pass.","let total = 0\nfor (const n of counts) {\n  ___\n}\nconsole.log(total)");
    case 33:return solve("Return the points to the caller so they can be reused.","points","return points",one([4,4],[0,0],[7,7]),"A console message does not supply a return value.");
    case 34:case 38:return solve("Return an array with each score doubled. Preserve the input.","scores","return scores.map(x => x * 2)",numbers,"map transforms each entry and returns an empty array for an empty input.",{keepInputs:true});
    case 41:return solve("Keep only positive scores, in order.","scores","return scores.filter(x => x > 0)",one([[0,3,-1,2],[3,2]],[[],[]],[[-1],[]]),"filter selects entries while map transforms them.");
    case 43:case 48:return solve("Parse a JSON array. Return an empty array for invalid JSON.","text","try { return JSON.parse(text) } catch { return [] }",one(["[1,2]",[1,2]],["?",[]],['["Hi"]',["Hi"]]),"JSON.parse throws on malformed input. Catch the failure where text enters the program.");
    case 45:return ask("Recover from a failed request","In solve, call load and return its result. If the promise rejects, return zero.",
      "async function solve(load) { return ___ }","async function solve(load) { return load().catch(() => 0) }",
      [["solve(async () => 7)",7],["solve(async () => {throw Error()})",0]],"Calling load produces a promise. Use catch or await inside a try block.");
    case 53:return solve("Write a test that accepts exactly four points.","score","return score === 4",one([4,true],[3,false],["4",false],[5,false]),"Test values either side of the target as well as the expected score.");
    case 54:return solve("Return the index of the first true flag or -1 when none are ready.","flags","return flags.findIndex(Boolean)",one([[false,true],1],[[],-1],[[true],0]),"findIndex returns a position. A missing position is -1.");
    case 55:return solve("Return true if all scores are nonnegative, including an empty list.","scores","return scores.every(x => x >= 0)",one([[2,0],true],[[],true],[[2,-1],false]),"An empty array has no counterexample.");
    case 58:return solve("Return true if any player is at least 12.","ages","return ages.some(x => x >= 12)",one([[11,12],true],[[],false],[[9],false]),"some needs at least one match.");
    case 63:return solve("Sum all points. An empty list scores zero.","points","return points.reduce((s,x) => s + x, 0)",one([[2,5],7],[[],0],[[-1,2],1]),"Supplying a zero starting value also handles an empty array.");
    case 64:return solve("Keep the first occurrence of each tag in arrival order.","tags","return [...new Set(tags)]",one([[3,1,3],[3,1]],[[2,2],[2]],[[],[]]),"A Set remembers the insertion order of distinct values.");
    case 65:return solve("Return names in alphabetical order. Leave the input intact.","names","return [...names].sort((a,b) => a.localeCompare(b))",one([["Jo","Ana"],["Ana","Jo"]],[[],[]],[["B","C","A"],["A","B","C"]]),"Copy the array before using sort.",{keepInputs:true});
    case 68:return solve("Return [id, score] pairs by decreasing score, breaking ties by lower id.","rows","return [...rows].sort((a,b) => b[1]-a[1] || a[0]-b[0])",one([[[2,4],[3,5],[1,4]],[[3,5],[1,4],[2,4]]],[[],[]]),"Compare the ids when the score difference is zero.");
    case 73:return solve("Collect the items arrays from each group into one flat list.","groups","return groups.flatMap(g => g.items)",one([[{items:[1]},{items:[2,3]}],[1,2,3]],[[],[]]),"flatMap joins one level of arrays after mapping.");
    case 74:return solve("Return row.count or zero when the property is absent.","row","const {count = 0} = row\nreturn count",one([{count:2},2],[{},0],[{count:null},null]),"A destructuring default applies to undefined. An explicit null survives.");
    case 75:return solve("Copy the row and set ready to true without editing the input.","row","return {...row, ready:true}",one([{id:3},{id:3,ready:true}],[{ready:false},{ready:true}]),"Spread the original fields before overriding one.",{keepInputs:true});
    case 78:return solve("Increase stats.xp by two. Preserve the rest of the record and leave the input unchanged.","p","return {...p, stats:{...p.stats, xp:p.stats.xp+2}}",one([{id:2,stats:{xp:0}},{id:2,stats:{xp:2}}],[{stats:{xp:5,n:1}},{stats:{xp:7,n:1}}]),"Copy each changed layer to avoid sharing the edited object.",{keepInputs:true});
    case 83:return solve("Return [key, value] pairs in property order.","crew","return Object.entries(crew)",one([{id:1,score:2},[["id",1],["score",2]]],[{},[]]),"Object.entries keeps each name beside its value.");
    case 84:case 88:{
      const fallback=n===84?10:1;
      return solve("Return the score or "+fallback+" when it is null. Keep zero.","score","return score ?? "+fallback,one([0,0],[null,fallback],[4,4]),"The nullish operator preserves a valid zero.");
    }
    case 85:return solve("Return the nested profile name or null if missing.","user","return user.profile?.name ?? null",one([{profile:{name:"Jo"}},"Jo"],[{},null],[{profile:null},null]),"Optional chaining stops at a missing profile.");
    case 93:return ask("Keep separate running totals","Return a function from make that adds each new value to its own total and returns the total.",
      "function make() { return ___ }","function make() { let total = 0; return x => total += x }",
      [["a(2)",2,"const a = make(), b = make()"],["a(3)",5],["b(4)",4]],"Each call to make creates a new binding that its returned function can update.");
    case 94:return ask("Clean before ranking","Return the result of cleaning rows first, then ranking the cleaned rows.",
      "function solve(rows,clean,rank) { return ___ }","function solve(rows,clean,rank) { return rank(clean(rows)) }",
      [["solve(3, x=>x+1, x=>x*2)",8],["solve(2, x=>x*3, x=>x-1)",5]],"The inner call supplies the input to the outer call.");
    case 95:return ask("Collect all responses","Return a promise for the list of resolved values in request order.",
      "function solve(tasks) { return ___ }","function solve(tasks) { return Promise.all(tasks) }",
      [["solve([Promise.resolve(3), Promise.resolve(2)])",[3,2]],["solve([])",[]]],"Promise.all groups results in the original input order.");
    case 98:return solve("Return the response only when its id matches the latest request. Otherwise return null.","id, latest, data","return id === latest ? data : null",[[[2,2,"New"],"New"],[[1,2,"Old"],null],[[3,3,0],0]],"An old response must not overwrite newer data.");
  }
}

export function application(ci,p) {
  const t=ci===0?pythonTask(p):ci===1?javascriptTask(p):null;
  if(!t)return;
  if(t.spec.logCases) {
    const {names,rows}=t.spec.logCases;
    t.target=rows.slice(0,3).map(([args,result])=>names.map((name,n)=>name+" = "+JSON.stringify(args[n])).join(", ")+" → "+String(result)).join("\n");
  }
  if(t.spec.inputPrint) {
    const [name,cases]=t.spec.inputPrint;
    t.target=cases.map(([x,y])=>name+" = "+JSON.stringify(x)+" → "+String(y).replaceAll("\n"," ↵ ")).join("\n");
  }
  return t;
}
