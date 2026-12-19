// Examples use small changes so a reader can follow one idea at a time.
// Each lesson has its own explanation, counterexample and independent decision.
const studios={}
function lab(id,title,idea,sample,trace,change,changed,question,answer,wrong,reason,coding) {
 const guide={title,idea,sample,trace,changes:[['Change one thing',change,changed]]}
 const item={title,id:'focus_'+title.toLowerCase().replace(/[^a-z0-9]+/g,'_'),make(ask){
   const feedback=typeof wrong==="string" ? {[wrong]:reason} : wrong
   const q=ask(question,answer,Object.keys(feedback),reason)
   q.feedback=feedback
   q.guide=guide
   const tasks=[q]
   if(coding)tasks.push({...coding,guide,application:true})
   return {mode:'Specialist studio',focus:title,lead:idea,meaning:trace,example:sample,tasks}
 }}
 ;(studios[id]??=[]).push(item)
}
const func=(lang,caption,expr,args,body,rows,why)=>{
 const py=lang==='Python'
 const start=py?'def '+expr+'('+args+'):\n    return ___':'function '+expr+'('+args+') {\n  return ___;\n}'
 return {caption,topic:'The lab calls '+expr+' with different inputs. Return the result to the caller.',l:{lang},spec:{expr,rows},start,answer:start.replace('___',body),why}
}
const py=(...a)=>func('Python',...a)
const js=(...a)=>func('JavaScript',...a)
const cs=(caption,inputs,answer,why)=>({caption,topic:'Use the first line supplied by the lab.',l:{lang:'C#'},spec:{inputs},start:'',target:inputs[0][1],answer,why})
export const studioFor=id=>studios[id]||[]

lab('cs','Protect a balance with a property','A property looks like a field when you read it. The small get and set parts decide who may read and write. A private setter means only code inside this class can change the balance.',
'class Wallet {\n  public int Balance { get; private set; }\n  public void Credit(int n) {\n    if (n > 0) Balance += n;\n  }\n}','A new wallet starts at zero. Credit(4) makes it 4. Credit(-8) changes nothing because the check fails.',
'public int Balance { get; set; }','Removing private lets a caller bypass Credit and assign a negative number directly.',
'The shop needs to display a balance but must never overwrite it. Which change keeps that promise?','Keep get public and set private.','Make the field public and tell callers to check it.','A public write path bypasses the rule. Give callers a way to read and a checked operation for changes.')
lab('cs','Read a nullable measurement','A missing measurement differs from a measured zero. int? can hold an integer or null, a marker meaning absent. The operator ?? returns the left value unless it is null.',
'int? reading = null;\nint shown = reading ?? -1;\nConsole.WriteLine(shown);','The marker is absent, so the fallback -1 appears. Use a fallback outside the valid range or display a message.',
'int? reading = 0;\nConsole.WriteLine(reading ?? -1);','The number exists, so it prints 0.',
'A machine records zero output during a shutdown. What should reading ?? 100 return?','0','100','Zero is a measurement. Only null activates the fallback.')
lab('cs','Follow a LINQ pipeline','LINQ lets you describe how to select and transform data. Where keeps matching entries. The arrow reads as “for this x, use the expression on the right”. Select changes each surviving entry.',
'using System.Linq;\nint[] watts = {2, 5, 8};\nvar total = watts.Where(x => x >= 5)\n                 .Select(x => x * 2).Sum();\nConsole.WriteLine(total);','Keep 5 and 8. Double them to 10 and 16. Sum adds these to give 26.',
'var total = watts.Select(x => x * 2)\n                 .Where(x => x >= 5).Sum();','Now the first decision sees 4, 10 and 16. Here 4 is still too small. Try starting with 3 instead of 2.',
'For [3, 5], which order includes the original 3 in the total?','Double first, then filter.','Filter first, then double.','Doubling 3 gives 6 and passes the cutoff. A filter at the start would discard 3.',
cs('Implement the first pipeline with a loop. Add twice each value of at least 5. Print the sum.',[['int[] data = {3, 5};','10'],['int[] data = {5, 8};','26'],['int[] data = {};','0']],'int total = 0;\nforeach (int x in data) { if (x >= 5) total += x * 2; }\nConsole.WriteLine(total);','Apply the test before multiplying. The offline exercise uses a loop to make the LINQ steps visible.'))
lab('cs','Deferred execution in LINQ','A query can describe future work. Where creates a recipe. Asking for results later runs that recipe on the collection as it is then.',
'using System.Linq;\nvar ids = new List<int> {2, 4};\nvar even = ids.Where(x => x % 2 == 0);\nids.Add(6);\nConsole.WriteLine(even.Count());','The % operator gives the remainder. Every entry here divides evenly by two. Count runs the query after the addition, giving 3.',
'var even = ids.Where(x => x % 2 == 0).ToList();\nids.Add(6);\nConsole.WriteLine(even.Count);','With the same initial two numbers, ToList makes a new list immediately. Its Count remains 2.',
'An invoice must keep the original set of product IDs. Which approach fits?','Materialise a list when the invoice is created.','Save the query and enumerate the changing source later.','ToList captures the current IDs. A later enumeration of the original query could include future items.')
lab('cs','Subscribe to a notification','An event lets one object announce a change. Other code can register a method to run when that happens. Action represents a method with no inputs or return value.',
'class Bell {\n  public event Action? Ring;\n  public void Press() { Ring?.Invoke(); }\n}\n// In the caller\n// bell.Ring += ShowLight;\n// bell.Press();','+= registers ShowLight. Press calls the registered methods. The ?. skips the call when nobody is listening.',
'bell.Ring += ShowLight;\nbell.Ring -= ShowLight;\nbell.Press();','The -= line removes that subscription, so this press does not call ShowLight.',
'A view opens twice and adds the same handler on each visit. A click now updates twice. What should the view do?','Unsubscribe when the view closes.','Press the bell twice.','Each subscription receives a notification. Pair registration with cleanup so one open view receives one update.')
lab('cs','Wait for a task without blocking','A Task represents work that may finish later. An async method can use await to pause its own next step until a result arrives. This lets a screen stay available while it waits.',
'static async Task<string> ReadAsync() {\n  await Task.Delay(100);\n  return "Ready";\n}\n// In an async caller\n// string s = await ReadAsync();','The caller needs the text. Awaiting the task gives it the text once the delay finishes.',
'Task<string> pending = ReadAsync();\nConsole.WriteLine("Waiting");\nConsole.WriteLine(await pending);','The caller can do other work before awaiting. Waiting is printed before Ready.',
'A download is still in progress. What can you pass to a method that requires the downloaded string?','The result after awaiting the task.','The unfinished Task<string> itself.','A task represents the operation. Await obtains the result or reports its failure.')
lab('cs','Generics keep types together','A generic parameter is a place for a type. The same method can return an int from an int array and a string from a string array. First check that a first element exists.',
'static T FirstOr<T>(T[] xs, T fallback) {\n  if (xs.Length == 0) return fallback;\n  return xs[0];\n}\nConsole.WriteLine(FirstOr(new int[] {}, 7));','C# works out that T is int. The empty array makes the method return 7.',
'Console.WriteLine(FirstOr(new string[] {"Bay"}, "Home"));','T is now string. The first element exists, so the screen shows Bay.',
'An array of integers contains only 0. The fallback is 9. What comes back?','0','9','The method checks the number of entries. Zero is the first entry.',
cs('For an integer array data, print the first element or -1 if there are no entries.',[['int[] data = {0};','0'],['int[] data = {};','-1'],['int[] data = {8, 1};','8']],'if (data.Length == 0) Console.WriteLine(-1); else Console.WriteLine(data[0]);','Inspect Length before accessing the first item.'))
lab('cs','Supply a dependency','A dependency is something a class needs to work. An interface names the operations required. Passing an implementation into a constructor lets the caller choose the data source.',
'interface ISensor { int Read(); }\nclass Alarm {\n  private readonly ISensor sensor;\n  public Alarm(ISensor s) { sensor = s; }\n  public bool Hot() { return sensor.Read() >= 80; }\n}','The alarm knows how to read a value. It has no instructions for connecting to a particular device.',
'class Fake : ISensor {\n  public int Read() { return 80; }\n}\n// new Alarm(new Fake()).Hot()','A fake sensor supplies exactly 80. The alarm returns true, so the boundary can be tested without hardware.',
'How can you test a safe value as well?','Pass a second fake returning 79.','Move the threshold to 81 for the test.','Keep the real rule and vary the dependency. Changing the rule would test a different alarm.')
lab('py','Build a list with a comprehension','A comprehension builds a new list. Read the for part first to find the source, then the if part to see what survives, then the expression on the left.',
'xs = [1, 4, 7]\nprint([x * 2 for x in xs if x > 3])','1 is skipped. Double 4 and 7 to get [8, 14]. xs stays unchanged.',
'print([x * 2 for x in xs if x >= 1])','Now all three pass and the new list is [2, 8, 14].',
'You need the squares of positive readings. If the source is [-2, 0, 3], which list should you build?','[9]',{
 '[4, 9]':'Check the sign of each reading before multiplying. Would a negative reading qualify?',
 '[0, 9]':'Compare greater than zero with greater than or equal to zero.'
},'Test the sign of the original number before squaring it.',
py('Return the squares of only the positive numbers.','squares','xs','[x*x for x in xs if x > 0]',[[[[-2,0,3]],[9]],[[[4,1]],[16,1]],[[[]],[]]],'Test each x first. Multiplying x by itself gives its square.'))
lab('py','Pause a generator','yield gives one result and remembers where to continue. Calling a generator function gives you an iterator. next asks it for a single result.',
'def readings():\n    yield 4\n    yield 9\nstream = readings()\nprint(next(stream))','The first next pauses at yield 4. The second line in the function has yet to run.',
'print(next(stream))\nprint(next(stream, -1))','Continuing the same stream gives 9. Asking again after it ends gives the chosen default -1.',
'You need the first reading above five, or zero if none qualify. Which approach handles both cases without building a whole list?','Pass a generator expression to next with a default.',{
 'Build a list and take [0] unconditionally.':'Try an input with no qualifying readings. Is there an item at index zero?',
 'Use next on a filtered generator without a default.':'What happens when the iterator runs out before finding a match?'
},'A list with no matches has no first item. next can stop at the first match and use a default when exhausted.',
py('Return the first number above five. With no match return zero. A generator expression uses parentheses around x for x in xs if ...','first_high','xs','next((x for x in xs if x > 5), 0)',[[[[5,7,10]],7],[[[4]],0],[[[]],0]],'Use next(iterator, default) or return immediately from a loop when a value qualifies.'))
lab('py','Make a safe copy','Two names can point at the same list. A slice with no start or end takes a shallow copy of all its entries. Changing which entries belong to that copy leaves the original list intact.',
'a = [1, 2]\nb = a\nb.append(3)\nprint(a)','There is only one list. Its contents are now [1, 2, 3].',
'a = [1, 2]\nb = a[:]\nb.append(3)\nprint(a)','Appending to b leaves a at [1, 2]. Nested objects would still be shared.',
'Which expression returns a reversed list while leaving a unchanged?','a[::-1]',{
 'a.reverse()':'Check the original list after this method runs. What did the method return?',
 'a[:]':'This creates a copy. Which direction does a slice take by default?'
},'A slice with step -1 visits entries backwards. reverse changes the original list in place.',
py('Return the items in reverse order as a new list.','backwards','xs','xs[::-1]',[[[[1,2,3]],[3,2,1]],[[[8]],[8]],[[[]],[]]],'Use a slice with a negative step.'))
lab('py','Read a file before it closes','A context manager handles setup and cleanup for a block. with asks the file to close when you leave its indented block, including when an error occurs.',
'with open("notes.txt", encoding="utf-8") as file:\n    title = file.readline()\nprint(title)','The first line is saved in title before the file closes. Printing the stored string still works.',
'with open("notes.txt") as file:\n    pass\nprint(file.read())','The unindented read comes too late. The file has already closed.',
'After reading the first line, how can you read the second line from the same file handle?','Inside the same with block.',{
 'Call readline after leaving the block.':'Follow the indentation. When does the context manager close this handle?',
 'Call read on the saved title.':'Check the type of title. Which object still knows the current file position?'
},'Obtain the data while the file is open. Work with the saved result after leaving the block.')
lab('py','Wrap a function with a decorator','A decorator takes a function and gives back what callers should use in its place. A wrapper can add work before or after calling the original.',
'def double_result(fn):\n    def wrapped(x):\n        return 2 * fn(x)\n    return wrapped\n\n@double_result\ndef add_one(x):\n    return x + 1\nprint(add_one(3))','The original adds one to make 4. The wrapper doubles that return value to give 8.',
'def add_one(x):\n    return x + 1\nadd_one = double_result(add_one)','This assignment explains what the @ line did. The wrapper keeps the original function in its surrounding scope.',
'What does the decorated add_one(5) return?','12',{
 '11':'Follow the inner call first. Does the wrapper double the input or the returned value?',
 '6':'You have the inner result. Which operation still runs in the wrapper?'
},'The wrapper doubles the returned 6. Doubling the input first would give 11.')
lab('js','Keep state in a closure','A closure is a function that remembers the surrounding variables where it was created. Each call to the factory below creates a separate count.',
'function counter() {\n  let n = 0;\n  return () => ++n;\n}\nconst a = counter();\nconsole.log(a(), a());','The arrow defines the returned function. ++n adds one before returning. Two calls produce 1 and 2.',
'const b = counter();\nconsole.log(a(), b());','After the first example, a reaches 3. The new counter b starts at 1.',
'You create two counters. You call the first three times. What does the second return on its first call?','1','4','Each invocation of counter created a different local n.',
{...js('Return a function that adds the stored rate to a supplied price.','addFee','rate','price => price + rate',[],'Hold on to rate using a closure.'),spec:{probes:[['addFee(2)(10)',12],['addFee(0)(7)',7],['addFee(5)(3)',8]]},target:'addFee(2)(10) → 12'})
lab('js','Understand a promise queue','Synchronous code runs now. A resolved promise schedules a then callback to run after the current code has finished. This is called a microtask.',
'console.log("A");\nPromise.resolve().then(() => console.log("B"));\nconsole.log("C");','A and C run immediately. The waiting callback then prints B.',
'Promise.resolve().then(() => console.log("A"));\nconsole.log("B");','Scheduling the callback earlier still leaves it waiting until B finishes.',
'Two then callbacks are queued in order, then a normal line prints X. What appears first?','X','The first callback result','The current code must finish before the queued callbacks can run.')
lab('js','Preserve zero with ??','A fallback is a value used when data is missing. ?? treats only null and undefined as missing. The || operator also treats 0, false and an empty string as false.',
'const count = 0;\nconsole.log(count ?? 5);','Zero is present. This prints 0.',
'console.log(0 || 5);','The || operator treats zero as false, so this prints 5.',
'A valid empty label should stay empty. Which test fits?','label ?? "New"','label || "New"','An empty string is present and must survive.',
js('Return the supplied count, using 10 when the value is null or undefined.','capacity','n','n ?? 10',[[[null],10],[[0],0],[[7],7]],'Do not treat zero as missing.'))
lab('js','Follow the prototype chain','An object can read a missing property from a linked object called its prototype. Creating an own property hides the inherited one for that object.',
'const base = { speed: 4 };\nconst boat = Object.create(base);\nconsole.log(boat.speed);','boat has no speed of its own, so the lookup reaches base and prints 4.',
'boat.speed = 7;\nconsole.log(base.speed, boat.speed);','The new own value hides the original. The result is 4 and 7.',
'After deleting boat.speed, what is read from boat.speed?','4','undefined','Removing the own property exposes the prototype value again.')

lab('rust','Borrow a string','String owns its text. Passing it by value normally moves that ownership. An ampersand creates a reference so a function can read the text while the original variable keeps ownership.',
'fn size(s: &str) -> usize { s.len() }\nfn main() {\n    let name = String::from("Bay");\n    println!("{}", size(&name));\n    println!("{}", name);\n}','size reads three UTF-8 bytes through the reference. The owner can still print Bay afterwards.',
'let other = name;\nprintln!("{}", name);','Moving the String to other prevents later use of name. Rust rejects this before the program runs.',
'A logger only reads a label. The caller still needs it. Which parameter avoids moving the String or copying the text?','label: &str','label: String','A borrowed string slice gives the logger a temporary read-only view.')
lab('rust','Model absence with Option','Option<T> describes a value that might be missing. Some holds a value. None signals absence. match names both paths so neither case is forgotten.',
'fn main() {\n    let n = Some(0);\n    match n {\n        Some(v) => println!("{}", v),\n        None => println!("Missing"),\n    }\n}','Some(0) contains a real measurement. The name v receives zero.',
'let n: Option<i32> = None;\nprintln!("{}", n.unwrap_or(8));','unwrap_or gives you a fallback when the option is empty.',
'What does Some(0).unwrap_or(8) produce?','0','8','The fallback is for None. Zero is a present integer.')
lab('rust','Return a recoverable error','Result<T, E> represents either a successful value in Ok or a failure in Err. The question mark passes an error back to the caller and extracts the good value on success.',
'fn read(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n = s.parse::<i32>()?;\n    Ok(n + 1)\n}','Reading "4" succeeds and produces Ok(5). Reading "fog" returns an error before the addition.',
'let n = "fog".parse::<i32>().unwrap();','unwrap assumes success. On this input it panics, so the caller cannot handle an ordinary error as a Result.',
'The caller must decide whether to ask again. What should the reader return for bad input?','Err carrying the parse failure.','Ok(0) to avoid an error.','Returning zero loses the distinction between a bad reading and a valid number.')
lab('cpp','Release a resource at scope exit','RAII means tying a resource to the lifetime of an object. A local file stream closes its file when it is destroyed at the end of the block, including an early return.',
'#include <fstream>\nvoid log() {\n  std::ofstream out("log.txt");\n  if (!out) return;\n  out << "Ready";\n}','The stream owns the open file. Leaving the function destroys the local stream.',
'{ std::ofstream out("log.txt"); }\n// the block has ended','A smaller block can give a resource a shorter lifetime.',
'When is a local file stream in an inner block destroyed?','On leaving the block.','Only when the entire program ends.','The stream is a local object. Its lifetime ends at its enclosing scope.')
lab('cpp','Mutate through a reference','A C++ reference names an existing object. Putting & on a parameter type allows the function to work with the caller’s variable.',
'void refill(int& n) { n += 2; }\nint main() {\n  int tank = 3;\n  refill(tank);\n}','n refers to tank. The caller now has 5.',
'void refill(int n) { n += 2; }','With a value parameter, the function changes its own copy. The caller still has 3.',
'A calculation must read a large vector without copying or modifying it. Which parameter fits?','const std::vector<int>& xs','std::vector<int> xs','The reference avoids a copy and const prevents changes through that reference.')
lab('cpp','Move unique ownership','A unique_ptr owns one dynamically allocated object. std::move lets another unique_ptr take responsibility for that object. Only the new owner should use it afterwards.',
'#include <memory>\n#include <utility>\nint main() {\n  auto a = std::make_unique<int>(7);\n  auto b = std::move(a);\n}','b owns the integer 7. a is now empty. The integer will be released when b is destroyed.',
'auto b = a;','Copying a unique_ptr would create two owners. Its copy operation is disabled.',
'After ownership moves from a to b, which expression reads the stored number safely?','*b','*a','The star follows a pointer to its object. The moved-from unique_ptr is null.')
lab('java','Guard the state of an object','Encapsulation keeps a value and the rules for changing it together. private restricts direct access. A public method provides a controlled operation.',
'class Wallet {\n  private int balance = 4;\n  public boolean spend(int cost) {\n    if (cost < 0 || cost > balance) return false;\n    balance -= cost;\n    return true;\n  }\n  public int balance() { return balance; }\n}','A spend of 5 fails before the subtraction. The balance stays at 4. A spend of 3 then leaves 1.',
'public void setBalance(int n) { balance = n; }','This unchecked setter lets a caller store -20 without going through spend. Private storage alone cannot protect the rule.',
'A wallet has 4 credits. Which design stops outside code from creating a negative balance?','Expose a balance reader and a checked spend method.','Expose an unrestricted setter for convenience.','Every route that changes the balance must enforce the same rule.')
lab('java','Compare string contents','A Java String is an object. == compares which object two names refer to. equals compares the characters inside the strings.',
'String a = new String("Go");\nString b = new String("Go");\nSystem.out.println(a.equals(b));','Two separate objects contain the same characters, so equals reports true.',
'System.out.println(a == b);','These particular objects were created separately. Identity comparison is false.',
'A ticket reader may return null. Which expression tests its text without calling a method on null?','"GO".equals(code)','code.equals("GO")','The literal is always a real String. Passing null into its equals method results in false.')
lab('java','Transform a stream','A stream describes steps for processing data. filter keeps matching values, map turns each surviving value into a new one and a terminal operation such as sum asks for the result.',
'int sum = java.util.stream.IntStream.of(2, 5, 8)\n    .filter(x -> x > 4)\n    .map(x -> x * 2).sum();','Only 5 and 8 survive. Their doubled values add to 26.',
'int sum = java.util.stream.IntStream.of(2, 5, 8)\n    .map(x -> x * 2)\n    .filter(x -> x >= 4).sum();','The new order and inclusive boundary admit 4, 10 and 16. The total is 30.',
'Only original readings of 5 or higher qualify for a bonus. Which step goes first?','Filter the original values.','Add the bonus before testing.','Adding a bonus first could admit a reading that started below the cutoff.')
lab('go','Signal through a channel','A goroutine runs a function concurrently. A channel connects a sender to a receiver. With an unbuffered channel, sending waits for a receiver and receiving waits for a sender.',
'package main\nimport "fmt"\nfunc main() {\n  ch := make(chan int)\n  go func() { ch <- 7 }()\n  fmt.Println(<-ch)\n}','The new goroutine sends 7. The main goroutine reads it and prints 7.',
'ch := make(chan int)\nch <- 7\nfmt.Println(<-ch)','If this is the only goroutine, the send waits forever. Nothing can reach the receive.',
'How can a single goroutine store one value before receiving it?','Use make(chan int, 1) for one buffered slot.','Move the blocking receive before the send.','One buffered slot can hold a value while the sender continues. Swapping the two blocking operations still leaves the first one waiting.')
lab('go','Handle a returned error','A Go function can return more than one result. strconv.Atoi returns a whole number and an error. nil means there was no error.',
'n, err := strconv.Atoi("12")\nif err != nil { return }\nfmt.Println(n + 1)','The conversion succeeds, so the early return is skipped and 13 is displayed.',
'n, err := strconv.Atoi("tide")\nif err != nil { return }\nfmt.Println(n + 1)','The word cannot be converted. The error branch leaves the function before printing.',
'A reading of zero is valid. Which check identifies a failed conversion?','err != nil','n == 0','A successful zero and an invalid string can both yield zero. The error tells you which case occurred.')
lab('ts','Narrow a union','A union allows more than one type. TypeScript uses a condition to narrow the possible types inside a branch.',
'function label(x: number | string) {\n  if (typeof x === "string") return x.toUpperCase();\n  return x.toFixed(1);\n}','The text branch can call toUpperCase. After that early return only numbers remain, so toFixed is safe.',
'label(4);\nlabel("bay");','The results are the strings "4.0" and "BAY". The same function handles both inputs.',
'Can x.toFixed(1) run safely before checking the type?','No, x may be text.','Yes, the union contains number.','A union requires an operation to be safe for every remaining type.')
lab('ts','Preserve a type with a generic','A generic parameter carries type information through a function. Here T is the type of the array elements. undefined accounts for an empty array.',
'function first<T>(xs: T[]): T | undefined {\n  return xs[0];\n}\nconst n = first([2, 5]);','The compiler infers number for T. The result may also be undefined.',
'const name = first(["Bay"]);','The same implementation now returns a string or undefined.',
'What should a caller check before using the result as a number?','Check whether the result is undefined.','Reject every value that is false in a condition.','Zero is a valid first element. Testing for undefined preserves it.')
lab('lua','Index a Lua sequence','A Lua table can act as an ordered sequence. Positions in a conventional Lua sequence start at 1. A missing key reads as nil.',
'local ports = {"Bay", "Pier"}\nprint(ports[1])','Position 1 is the first entry, Bay.',
'print(ports[0])','The sequence did not set a key of 0, so this prints nil.',
'Which position holds the last entry of a dense three-item Lua sequence?','3','2','The three keys are 1, 2 and 3.')
lab('lua','Return several values','Lua functions can supply several results. Names on the left receive the results in order.',
'local function pair() return 2, 7 end\nlocal x, y = pair()\nprint(y)','x gets 2 and y gets 7.',
'local x = pair()\nprint(x)','One destination receives the first result. Extra results are discarded.',
'How do you swap x and y without losing either old value?','x, y = y, x','x = y followed by y = x','Parallel assignment evaluates both old values before storing either new one.')
lab('ruby','Select and map with blocks','A block is a piece of code passed to a method. The name between vertical bars receives each item. select keeps items and map transforms them.',
'xs = [2, 5, 7]\np xs.select { |x| x > 3 }','Only 5 and 7 pass the test.',
'p xs.map { |x| x > 3 }','map returns one result per item. Here those results are false, true and true.',
'Which method makes a half-price list with one entry per original price?','map','select','The list needs transformed values. Filtering would remove some original entries.')
lab('ruby','Look up a symbol key','A Ruby hash pairs keys with values. A symbol such as :name and the string "name" are different keys. fetch lets you provide a fallback for a missing key.',
'boat = {name: "Bay"}\nputs boat.fetch(:name, "Unknown")','The symbol exists, so this prints Bay.',
'puts boat.fetch("name", "Unknown")','Only the symbol was stored. The string key is absent, so the fallback is used.',
'A hash holds {seats: 0}. What does fetch(:seats, 8) give?','0','8','The key exists. The fallback is only used when the key is missing.')
lab('php','Check identity before using input','A PHP variable begins with $. Query parameters often arrive as text. === requires the same type and value, while == can convert types.',
'$raw = "0";\nvar_dump($raw === 0);','The string and the integer are different types, so this prints false.',
'var_dump($raw == 0);','The comparison now allows a numeric conversion, so the result is true.',
'An API accepts only the integer 1. Which check rejects the string "1"?','$x === 1','$x == 1','Strict comparison includes the type in the check.')
lab('php','Read named form fields','An associative array uses keys such as a field name. The ?? operator provides a default for a missing or null entry.',
'$form = ["boat" => "Pier"];\necho $form["boat"] ?? "Unknown";','The key exists. Its stored text is displayed.',
'echo $form["crew"] ?? "Unknown";','The missing crew key activates the default.',
'An entry contains the string "0". Which value does ?? return?','The stored "0".','The default.','The entry is present and is not null. A zero is still meaningful.')

lab('html','Give a form a usable label','A label names a control. The label’s for value must match the input’s id. The input’s name is a separate key sent when someone submits the form.',
'<form>\n  <label for="port">Arrival port</label>\n  <input id="port" name="destination">\n</form>','Tapping the words Arrival port focuses the input. Typing Bay and submitting sends destination=Bay.',
'<label for="destination">Arrival port</label>\n<input id="port" name="destination">','The name still submits correctly. The label has lost its link to the input.',
'The server requires destination and the input keeps id="port". Which attribute should the label use?','for="port"',{'for="destination"':'That is the submission key. Which value identifies the control in this document?','name="port"':'A label points to an element with for. Which id belongs to the input?'},'The browser links the label to an id. The server reads the submitted name.')
lab('html','Let the browser submit a form','A form groups inputs for submission. Inside it a plain button normally submits. Give other actions an explicit type so users can safely interact with them.',
'<form>\n  <button type="button">Preview</button>\n  <button type="submit">Save</button>\n</form>','Preview needs a script to show a preview. Save starts submission by default.',
'<form><button>Preview</button></form>','Despite the wording this button can submit the form when clicked.',
'You add a button to reveal extra fields. What keeps unfinished data from being submitted?','type="button"',{'Rename the button to Show':'The caption changes what you read. Which attribute controls the action?', 'type="reset"':'Reset would clear work in progress. Which type leaves the fields alone?'},'The type sets the built-in behavior. Text changes only its accessible name.')
lab('css','Fit a card inside its column','A width normally describes the content area. Padding adds space inside the border. With border-box, the browser includes padding and borders in that width.',
'.card {\n  width: 200px;\n  padding: 10px;\n  border: 2px solid;\n}','Two sides add 20 pixels of padding and 4 of border. The outside width is 224 pixels.',
'.card { box-sizing: border-box; }','Apply this rule as well. The outside stays at 200 pixels and the content shrinks to 176.',
'A 320px border-box has 12px padding on each side and no border. How much width remains for content?','296px',{'344px':'That adds the padding twice. Where does border-box put the padding?', '308px':'Count the space on the left and right edges.'},'Subtract 24 from the outside width. The padding is already included.')
lab('css','Choose grid tracks that can shrink','A grid track is a row or column. fr divides leftover space. A long word may set a minimum width that prevents the column from shrinking.',
'.board {\n  display: grid;\n  grid-template-columns: 80px 1fr;\n}','The first column uses 80 pixels. The second receives the remaining space unless its content forces it wider.',
'.board { grid-template-columns: 80px minmax(0, 1fr); }\n.name { overflow-wrap: anywhere; }','Allow the second column to shrink to zero and long text to wrap within its available space.',
'Player names spill beyond a phone screen. Which change keeps the names readable?','Allow the track to shrink and the names to wrap.',{'Hide everything outside the board.':'Can people still read the end of each name?', 'Force the names onto one line.':'What happens to the longest name on a small phone?'},'Clipping hides information. A flexible minimum and wrapping give the name another line.')
lab('front','Tell a user that saving finished','A status region announces a change to assistive technology while the person continues working. Put the region in the page before updating its text.',
'<p id="note" role="status"></p>\n<script>\n  document.querySelector("#note").textContent = "Saved";\n</script>','The selector finds the paragraph with id note. The new text describes the result. Focus can stay in the editor.',
'document.querySelector("#name").focus();','Changing focus can interrupt typing. Use it only when the user needs to move to that field.',
'An automatic save completes during typing. What should change?','Update the existing status message.','Move keyboard focus to a confirmation button.','A status message can announce success without taking the cursor away.')
lab('react','Queue two state updates','React state is a snapshot for this render. A setter queues work. A function passed to the setter receives the value after earlier queued updates.',
'const [count, setCount] = useState(0);\nfunction addTwo() {\n  setCount(count + 1);\n  setCount(count + 1);\n}','Both expressions read the same initial zero. Each requests 1. The next render shows 1.',
'function addTwo() {\n  setCount(x => x + 1);\n  setCount(x => x + 1);\n}','The first update produces 1. The second receives 1 and produces 2.',
'Starting at 3, two queued updates each double the pending value. What appears?','12','6','The first updater makes 6. The second receives 6 and returns 12.')
lab('react','Keep identity through a reorder','A key lets React match the same item across renders. Pick a stable identifier from the data when a list can be sorted or filtered.',
'boats.map(boat => <Row key={boat.id} boat={boat} />)','A row follows the same boat after sorting, so its local editing state stays with the item.',
'boats.map((boat, i) => <Row key={i} boat={boat} />)','An index identifies the position. After sorting, another boat may occupy the same position and inherit the old edit.',
'The same boat can change its name. Which key should remain stable?','Its permanent ID.','Its displayed name.','A changed key creates a new identity. Keep the ID so an edit can survive renaming.')
lab('node','Wait for a file before replying','An asynchronous file read returns a promise. In an async handler, await gets the content before sending it. The Node event loop can handle other work meanwhile.',
'const fs = require("node:fs/promises");\nasync function readName() {\n  const text = await fs.readFile("note.txt", "utf8");\n  return text.trim();\n}','utf8 requests a string. trim removes surrounding whitespace from the file contents.',
'const text = fs.readFile("note.txt", "utf8");\ntext.trim();','Without await the variable refers to the operation. A promise has no string trim method.',
'Which action should run after a successful read?','Format the resolved text and send it once.','Send the promise as the file contents.','A response needs the data. Handle a rejected read separately so the client gets a clear error.')
lab('back','Retry an order safely','A client may lose a reply after a server saves an order. An idempotency key identifies the same logical request across attempts.',
'POST /orders\nIdempotency-Key: dock-17\n\n{"qty":2}','Store the key, request identity and result with the order atomically. A repeat with the same body can return that result.',
'POST /orders\nIdempotency-Key: dock-18\n\n{"qty":2}','A fresh key describes a new order. Equal quantities alone cannot identify retries.',
'The first request timed out. The customer wants the same order once. Which key should the retry use?','Reuse dock-17 with the same request.','Generate a new key for every attempt.','Only the original identity lets the server recognise a duplicate. Reject incompatible reuse of a key.')
lab('sql','Count unmatched rows correctly','A LEFT JOIN retains every row from the left table. Where no match exists, the right-hand columns are NULL, the SQL marker for missing data.',
'SELECT b.id, COUNT(p.id)\nFROM bases b LEFT JOIN pilots p\n  ON p.base_id = b.id\nGROUP BY b.id;','Base A has two pilots and B has none. Counting the non-null pilot IDs gives A = 2 and B = 0.',
'SELECT b.id, COUNT(*)\nFROM bases b LEFT JOIN pilots p\n  ON p.base_id = b.id\nGROUP BY b.id;','COUNT(*) includes the placeholder row, so B now shows 1. The join is identical.',
'A depot with no orders must appear with a zero. Which count should you use after a left join?','COUNT(orders.id) with non-null order IDs.',{'COUNT(*)':'What does an unmatched left row contribute to the count?', 'COUNT(depots.id)':'Which side of the join gets NULL when no order exists?'},'The placeholder has no order ID. Only real orders contribute to the first count.')
lab('sql','Find groups after aggregation','WHERE decides which individual rows to keep. GROUP BY collects them into groups. HAVING tests a result calculated over a group.',
'SELECT route, COUNT(*)\nFROM trips WHERE paid = 1\nGROUP BY route HAVING COUNT(*) >= 2;','If Bay has two paid trips and one free trip, its group has size 2 and passes.',
'SELECT route, COUNT(*)\nFROM trips GROUP BY route\nHAVING COUNT(*) >= 3;','Now all three trips contribute. A route with three unpaid trips would also pass.',
'Keep only paid trips and require at least five per route. Where does the minimum count test go?','HAVING',{'WHERE':'Does this clause see individual trips or finished groups?', 'ORDER BY':'Sorting changes the sequence. Which clause can reject a group?'},'The count exists only after grouping. Put the paid flag in WHERE and the count in HAVING.')
lab('db','Stop duplicate bookings','A unique constraint lets the database protect a rule even if two clients write at the same time. A pair of columns can be unique together.',
'CREATE TABLE seats (\n  trip INTEGER NOT NULL,\n  seat INTEGER NOT NULL,\n  UNIQUE(trip, seat)\n);','Booking seat 3 on trips 1 and 2 is allowed. Repeating seat 3 on trip 1 conflicts.',
'UNIQUE(seat)','This stronger rule forbids reuse of seat 3 across every trip.',
'Which rule allows seat 6 tomorrow but blocks a second booking for it on today’s trip?','Unique trip and seat together.','Check in the screen before inserting, with no database constraint.','Two screens can both observe an empty seat. Enforce the rule where the writes meet.')
lab('three','Reuse a mesh resource','Geometry describes a shape. A material describes its surface. A mesh places that combination in a scene. Two meshes can reuse geometry but still have different positions.',
'const shape = new THREE.BoxGeometry(1, 1, 1);\nconst paint = new THREE.MeshBasicMaterial();\nconst a = new THREE.Mesh(shape, paint);\nconst b = new THREE.Mesh(shape, paint);\nb.position.x = 3;\nscene.add(a, b);','The two boxes share shape and paint. Only the second mesh moves three units along x.',
'paint.color.set("red");','Both boxes use that material. Changing its colour affects both.',
'Only box b should turn red. What should you separate?','Clone its material before changing the colour.','Move b farther from a.','Position belongs to a mesh. Colour belongs to the shared material.')
lab('blender','Keep a reference after creation','In Blender Python, an operator acts on the current context. Save a reference to a newly created object before another operation changes the active one.',
'import bpy\nbpy.ops.mesh.primitive_cube_add()\npier = bpy.context.object\nbpy.ops.mesh.primitive_cube_add()\npier.location.x = 3','The name pier still points at the first new cube after the second is created.',
'bpy.context.object.location.x = 3','After both creations the active object is the second cube. This line moves it instead.',
'An existing scene already contains Cube. How do you reliably move only the post just created?','Keep its object reference immediately.','Search for an object named Cube.','Blender can assign a suffix to the new name. A reference captures the exact object.')

lab('linux','Preserve a filename with spaces','A shell turns a command into separate arguments. Quotes around a variable expansion keep its whole value together.',
'file="pier notes.txt"\nprintf "<%s>\\n" "$file"','One argument reaches printf. You see one pair of angle brackets around the whole name.',
'printf "<%s>\\n" $file','With normal shell splitting, two arguments reach printf. The format is repeated for each one.',
'The name contains a space. How do you pass it as a single argument?','"$file"','$file','Double quotes allow expansion while preventing word splitting.')
lab('gitops101','Read the staging area','A commit records the staged snapshot. Editing a file after staging it changes your working copy. The staged version stays as it was.',
'Edit note to say East\ngit add note\nEdit note to say West\ngit diff --cached','The staged difference still contains East. Plain git diff shows the later change to West.',
'git add note\ngit diff --cached','Staging again replaces the staged snapshot with West.',
'You want East committed and West left in your working copy. What should you avoid before committing the staged snapshot?','Staging note again.','Checking git status.','Status reports changes. Adding again would update the snapshot.')
lab('devops','Promote a tested build','An artifact is the packaged output of a build. A digest is a fingerprint of its bytes. Testing one package and deploying that same package keeps the evidence relevant.',
'Build A → test A → deploy A','The test result belongs to the exact artifact deployed.',
'Build A → test A → rebuild B → deploy B','Even from the same source, a dependency may have changed. B has no test result yet.',
'The release digest differs from the tested digest. What needs checking?','Verify the artifact identity and test the actual candidate.','Assume the branch name proves equality.','A branch identifies a line of development. It cannot prove two packages contain the same bytes.')
lab('containers','Separate readiness from liveness','A readiness check asks whether an instance can serve requests now. A liveness check asks whether it needs restarting. Different failures need different responses.',
'Process responding · cache warming\nReady = no\nAlive = yes','Keep it out of traffic while it warms. Restarting would discard its progress.',
'Process stuck · repeated checks fail\nReady = no\nAlive = no','A persistently unresponsive process may need restarting after the configured failure threshold.',
'A new instance is making progress loading data. Which check should block new requests?','Readiness','Liveness','Readiness controls traffic. A failed liveness check can trigger a restart.')
lab('iac','Read a plan before changing a resource','An infrastructure plan describes intended changes. Replacement means the existing resource may be removed and a new one created. Check the consequences for stored data.',
'Plan: 0 to add, 1 to change, 0 to destroy','The plan describes an update in place. Inspect the property changing and expected downtime.',
'Plan: 1 to add, 0 to change, 1 to destroy','Inspect the resource names and replacement markers. The counts alone cannot tell whether these affect the same object.',
'Which detail matters most before approving a storage replacement?','Whether data survives and restoration has been tested.','Whether both resource names have the same length.','A new storage resource may start empty. Verify the migration before making changes.')
lab('sre','Measure user-visible success','A service indicator measures what users experienced. Define a successful request first, then divide successful requests by all eligible requests in the same period.',
'990 successful / 1,000 eligible = 99%','Ten requests failed. At a target of 99%, those ten use the full allowance.',
'980 successful / 1,000 eligible = 98%','Twenty failed, twice the allowed ten.',
'A service met its CPU target but half its requests failed. Which signal describes the user experience?','The successful request fraction.','The average CPU usage alone.','Resource use helps diagnose a failure. The success fraction directly counts completed requests.')
lab('workai','Check a summary against a record','An AI summary can sound confident while adding details. Separate each claim and check it against the original source.',
'Record · Ferry leaves at 8.\nSummary · The ferry leaves at 8 from Pier 4.','The time is supported. The pier number is absent, so it needs verification.',
'Summary · Departure is at 8. The pier is unspecified.','The revised summary preserves the fact and labels the missing detail.',
'The source gives a time but no date. How should the date appear?','As unknown until confirmed.','As the most likely day.','A plausible date is still an unsupported claim.')
lab('promptai','Specify what to do with missing fields','A useful extraction request names the fields, the return shape and the fallback when a fact is missing.',
'Extract port and arrival time. Return JSON. Use null for missing fields.\nInput · Dock at Bay.','A compliant result is {"port":"Bay","arrival":null}. Nothing in the input states a time.',
'Input · Dock at Bay at 09:00.','The same rule permits a time when the source actually supplies one.',
'The source says only 14:00. What should the port field contain?','null','Bay','The earlier example shows a shape. It supplies no evidence for this new record.')
lab('vibeai','Reproduce a generated-code bug','Before asking for a repair, make the failure repeatable. Include the smallest input, expected result and actual result.',
'Expected average of [2, 4] = 3\nObserved = 6','This rules out a correct average. A missing division is one hypothesis, so test another size.',
'Expected average of [2, 4, 6] = 4\nObserved = 12','The second result also looks like a sum. Add a test for both lengths before editing.',
'Which case exposes a patch that always divides by two?','Three readings with a nonzero sum.','Another two readings.','A correct average divides by the actual number of readings.')
lab('engai','Write an acceptance check','An acceptance check describes what a user can observe. Include a starting state, a real action and a measurable result.',
'Given 1 seat left, book 1 seat.\nExpected · 0 left and one confirmation.','The check covers both inventory and what the customer sees.',
'Given 0 seats left, request 1.\nExpected · refusal and unchanged inventory.','Now a failed attempt is tested too.',
'Which instruction lets you verify a retry fix?','Repeat one request ID twice and verify a single booking.','Make retries more reliable.','Specify the action and how many records should remain.')
lab('trainai','Spot data leakage','Leakage happens when training can use information unavailable at prediction time. It can make an evaluation look unrealistically good.',
'Predict tomorrow’s demand using today’s readings.','At prediction time today’s readings exist. Test on a later period to mirror deployment.',
'Predict tomorrow’s demand using tomorrow’s final sales total.','This feature reveals the future. Remove it before training or measuring performance.',
'Which input is available when predicting a trip delay before departure?','The published schedule.','The actual arrival time.','The actual arrival is observed only after the trip ends.')
lab('llmai','Follow the next-token target','A token is one unit the model processes. A next-token training target is the unit immediately after the visible prefix.',
'Tokens · [red, boat, sails]\nInput · [red, boat]\nTarget · sails','During training, the final position uses previous tokens to predict sails.',
'Input · [red]\nTarget · boat','Shortening the prefix by one changes what comes next.',
'For [a, b, c, d], what target follows the prefix [a, b]?','c','d','The task moves forward one position, even when a longer continuation exists.')
lab('ragai','Separate retrieval from answering','Retrieval chooses passages for the model to use. An answer can fail because the right passage was missing or because it was misread.',
'Question · When is boarding?\nRetrieved · Boarding starts at 9.\nAnswer · 10.','The passage is present. Inspect how the answer was produced and checked.',
'Retrieved · The boat is blue.\nAnswer · Unknown.','This passage lacks the time. Improve retrieval before expecting a grounded time.',
'The retrieved passage contains only a route name. Which issue should you investigate first for a missing ticket price?','The passage selection.','The wording of the price in the answer.','The model needs a source containing the price before its wording matters.')
lab('agentai','Stop a duplicate action','Tools can change external state. A missing response leaves the outcome uncertain. Check the status before retrying an operation that could happen twice.',
'Request A → timeout → look up A → completed','The first action already happened. Use its result and stop.',
'Request B → timeout → look up B → pending','Pending is unresolved. Wait for confirmation within the retry policy.',
'A tool reports a completed booking after a timeout. What should the agent do?','Return the existing result.','Create a fresh booking.','A new request could reserve the same trip twice.')
lab('skillai','Give a skill a clear trigger','A reusable skill needs a clear signal for when to run, the inputs it requires and a way to check the result.',
'Use for monthly CSV expense summaries.\nRequire date and amount columns.','A file with those fields supports the requested grouping and total.',
'Input · a photo of a receipt','The skill expects a table. A photo needs a separate extraction step first.',
'Which test catches an overly broad trigger?','Ask for a receipt translation and confirm the CSV workflow stays inactive.','Run the same valid expense CSV twice.','Negative examples verify when the skill should stay out of the way.')
lab('evalai','Inspect a failing slice','A slice is a subset of examples with a shared property. A high overall score can hide failures in a smaller group.',
'90 easy cases · 90 correct\n10 noisy cases · 0 correct','Overall accuracy is 90%. No noisy example succeeds.',
'90 easy cases · 85 correct\n10 noisy cases · 5 correct','Overall accuracy is still 90%. Half the noisy cases now work.',
'Which measurement shows whether noisy inputs improved?','Accuracy on the noisy group.','Overall accuracy alone.','The overall totals match. Comparing the same subgroup reveals the change.')

