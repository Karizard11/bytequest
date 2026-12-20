// Match a compact lesson-specific reference to the source, including older lessons.
const terms=`\\bprint\\(|print|Display a value on the screen. Python evaluates what is inside the parentheses first. Quotation marks distinguish text from a variable name.|print(2 + 3)  →  5
\\bconsole\\.log|console.log|Send a value to the output panel so you can inspect it. A function can print a value without returning it to the caller.|console.log("Hi")  →  Hi
\\b(?:def |function |=>)|Parameter|A name inside a function that receives a value from the caller. An argument is the value you actually pass. Different calls can supply different arguments.|double(4)  →  the parameter receives 4
\\breturn\\b|return|Stop this function and give a result back to the caller. The caller can print the result, use it in a calculation or compare it with an expected value.|return x + 1  →  sends back 6 when x is 5
\\b(?:let|const|int)\\b|Declaration|Introduce a name before you use it. The type or keyword tells the language what kind of value or assignment is allowed.|int count = 4
\\bclass\\b|Class and instance|A class defines the data and behavior of a kind of object. Each object made from the class is an instance. Two instances can have different balances or names.|a = Wallet(4)   b = Wallet(8)
\\bself\\.|self|In an ordinary Python instance method, self represents the object that received the call. Storing a value on self lets later method calls see it.|self.count += 1
\\b__init__\\b|Initializer|Python invokes this method for a new instance. Put each instance’s own mutable data here so another instance cannot accidentally change it.|self.items = []
\\bif\\b|Condition|A condition asks a yes or no question. The body guarded by if runs only for a true answer. Try values just below, on and above a boundary.|age >= 5  →  true when age is 5
\\b(for|while)\\b|Loop|A loop repeats instructions. Track a single iteration on paper and identify what changes before the next pass. Check what happens with no items.|for x in [3, 8]  →  x is 3, then 8
\\b(?:range|enumerate)\\(|Iteration positions|Python counts positions from zero. The end of range is excluded. enumerate gives pairs so you can read both a position and the value stored there.|range(3)  →  0, 1, 2
\\bzip\\(|Pairing lists|Python takes one element from each input at the same position. It stops when the shortest sequence runs out.|list(zip([1,2],[3,4]))  →  [(1,3),(2,4)]
\\b(?:sum|len|sorted)\\(|Collection functions|len counts items, sum adds numbers and sorted returns a new list in order. Returning a list and returning one summary number are different contracts.|len([4,7])  →  2     sum([4,7])  →  11
\\.map\\(|map|Call a function on every entry. Use the returned value to fill the corresponding position of a new array. Missing a return in a block callback leaves undefined.|[2,3].map(x => x*2)  →  [4,6]
\\.filter\\(|filter|Keep each item whose callback returns true. The result can have fewer items than the input, including no items at all.|[1,3].filter(x => x>1)  →  [3]
\\.reduce(?:\\(|<)|Accumulator|A running result carried from one entry to the next. Start at the initial value, apply the rule, then use that answer as the starting point for the next entry.|[3,4].reduce((sum,x)=>sum+x,0)  →  0 → 3 → 7
=>|Callback|A function supplied as a value to another operation. Parameters go before the arrow. An expression after the arrow is returned automatically. Braces usually require an explicit return.|x => x+1  →  a function that adds one
\\b(?:new Set|set\\()|Set|A container for distinct values. Adding a duplicate does not increase the size. Use a separate sequence when positions or repeated values matter.|2, 2, 4  →  two distinct values
\\b(?:JSON|json)\\b|JSON|A text format for exchanging data. Encoding turns a value into text. Parsing turns that text back into a usable value. Property names in JSON use double quotes.|{"id":4}
\\b(?:async|await|Promise)\\b|Promise|An object representing a result that may arrive later. await pauses this function until the result is ready. Rejections can be caught with try and catch.|const text = await read()
\\brequire\\(|Module|A file or library exposing reusable values. In the Node.js simulation, require returns the lab implementation of a supported module.|const fs = require("fs")
\\b(?:type|interface|readonly|number|string)\\b|Type|A description of the values permitted at a position. TypeScript checks these descriptions before running. Converting text to a number is a separate operation.|"4" is text    4 is a number
\\buseState\\(|State|Data React remembers between renders. The setter requests a new render. Use an updater function when the next state depends on the previous one.|setN(previous => previous + 1)
\\b(?:onClick|addEventListener|onChange)\\b|Event handler|Code registered to run when something happens, such as a click or an edit. Pass the function itself to register it. Adding parentheses would call it immediately.|onClick={handleClick}
\\bquerySelector\\(|Selector|A pattern used to find an element. querySelector returns the first match, or null if nothing matches. Check the supplied HTML when a lookup fails.|.card finds a class    #card finds an id
<(?:input|label|button|form)|Form control|Inputs gather data, labels explain what to enter and buttons trigger actions. A label can wrap an input or reference its id with for.|<label>Name<input></label>
<\\w+|Elements and attributes|The opening tag identifies an element. Attributes in that tag add details. A closing tag uses a slash. Some elements such as input have no closing tag.|<p id="intro">Hello</p>
\\bSELECT\\b|Query|Ask the database for rows. FROM selects the source, WHERE filters the rows, and the expressions after SELECT choose the result columns.|SELECT name FROM pilots WHERE id = 1
\\bJOIN\\b|Join|Match related rows using a condition. A pilot with two matching flights can appear twice. A left join also keeps rows that have no match on the right.|pilots p JOIN flights f ON p.id = f.pilot_id
\\b(?:GROUP BY|OVER|COUNT\\()|Aggregation|A summary such as COUNT or SUM combines rows. GROUP BY gives one summary per group. OVER can attach a result to each original row.|SELECT zone, SUM(hours) FROM flights GROUP BY zone
\\b(?:CREATE TABLE|INSERT INTO)\\b|Schema|A blueprint for rows. A column has a name and a type. Constraints restrict the values the database will accept. A rejected insert is useful evidence that a rule works.|qty INTEGER NOT NULL CHECK(qty > 0)
\\b(?:REFERENCES|PRIMARY KEY)\\b|Keys|A primary key identifies one row. A foreign key refers to a row in another table. A pair of columns can identify a unique relationship.|base_id INTEGER REFERENCES bases(id)
\\b(?:candidate|check)\\b|Test case|Choose an input and predict its required result independently of the code under test. A useful test should pass for correct code and fail for a plausible mistake.|For doubling, 3 should give 6
\\b(?:className|useEffect|App)\\b|Component|A React function that returns a description of the interface. Props are inputs from its parent. State belongs to the component instance.|<Card title="Map" />
\\b(?:test|match|replace)\\(|Pattern|A regular expression describes matching text. Anchors constrain a position. Quantifiers change how many times the preceding piece must appear.|/^[0-9]+$/  →  one or more digits only
\\%|Remainder|The percent operator with integers gives the leftover after division. With positive values, zero means an exact multiple.|7 % 3  →  1`.split('\n').map(line=>{
 const parts=line.split('|')
 const [term,def,sample]=parts.splice(-3)
 const pattern=parts.join('|')
 return [new RegExp(pattern),term,def,sample]
})
import {languageTerms} from './language-terms'
function matched(l){
 const glossary=languageTerms(l)
 if(glossary)return glossary
 if(l.lang==='CSS')return [['Selector','The part before the braces chooses which elements get this rule. A leading dot matches a class. Inspect the supplied page with View HTML.','.bar { display: flex; }'],['Declaration','A property names what changes. A value chooses its setting. Check spelling and units when a rule appears to do nothing.','padding: 8px;'],['Computed style','The browser combines your rules, inherited values and its defaults. The lab checks the resulting appearance through these computed values.','1em at 16px font size → 16px']]
 const source=l.example+'\n'+l.answer
 return terms.filter(([re,term])=>re.test(source)&&(term!=='Elements and attributes'||l.view)&&(term!=='Pattern'||l.lang==='JavaScript')&&(term!=='Type'||l.lang==='TypeScript')&&(term!=='Parameter'||!l.view||l.lang==='React'||l.lang==='JavaScript')).map(x=>x.slice(1)).reverse().slice(0,7)
}

const common=[
 ["Input","A value your program receives. A name typed into a form is one example.","Enter Jo → the program receives Jo"],
 ["Output","The result you can see or use after a step runs.","2 + 3 → 5"],
 ["Syntax","The rules for writing an instruction so the computer can read it.","An opening parenthesis ( needs a closing )"]
]
const languages={
 Python:[
  ["Variable","A name for a value. When the value changes, the name still works.","seats = 4"],
  ["String","Text inside quotes. Even digits can be stored as text.",'"12" is text. 12 is a number.'],
  ["Argument","The value you give a function when you call it.","In print(7), the argument is 7."],
  ["Tuple","Values kept together in a fixed order. You can read the items but cannot replace one in place.",'point = (2, 5)'],
  ["Unpacking","Give several values names in one step. Names receive values in order.","x, y = (2, 5) gives x the value 2."],
  ["Index","A position in a sequence. Python starts counting positions at zero.",'["A", "B"][0] → "A"']
 ],
 JavaScript:[
  ["Boolean","A value with two possibilities, true or false.","3 > 1 → true"],
  ["Variable","A name you can use to read a stored value.","let seats = 4"],
  ["String","Text between matching quotes.",'const port = "Bay"'],
  ["DOM","The browser keeps a tree of the elements on your page. JavaScript can read and change this tree.",'document.querySelector("h1")'],
  ["Index","A position in an array. The first position is zero.","[7, 2][0] → 7"]
 ],
 HTML:[
  ["Element","One part of a page, such as a heading.","<h1>Welcome</h1>"],
  ["Attribute","Extra information in the opening tag, such as the destination of a link.",'<a href="map.html">Map</a>']
 ],
 SQL:[
  ["Table","A collection of records. Each row is one record and each column holds one kind of fact.","SELECT name FROM pilots"],
  ["Primary key","A value that identifies one row even if two people have the same name.","id INTEGER PRIMARY KEY"],
  ["Filter","A condition that decides which rows to keep.","WHERE seats > 0"]
 ],
 Shell:[
  ["Directory","A folder. Two dots mean the folder one level up.","cd .."],
  ["Standard output (stdout)","The normal text a command produces. You can pass it on to another command.","echo Hello"],
  ["Exit code","A number telling the shell how the last command finished. Zero usually means success.",'echo "$?"'],
  ["Pipe","Send the output of one command to the next.","cat notes | wc -l"]
 ],
 Git:[
  ["Commit","A saved snapshot of the changes you selected, with a message about the change.",'git commit -m "Correct the fare"'],
  ["Branch","A name for a line of work. You can try a change separately from the main version.","git branch draft"],
  ["Staging area","Your selection for the next commit. Adding a file takes a copy of its current contents.","git add notes.txt"],
  ["Working tree","The files you can edit right now. Check how they differ from saved work.","git status"]
 ]
}
export function references(l){
 const rows=[...matched(l),...(languages[l.lang]||[]),...common]
 return rows.filter(([name],i)=>rows.findIndex(([key])=>key===name)===i)
}
