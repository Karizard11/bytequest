// The first question asks for a short trace. The post-project question
// changes the input or the assumption that made the original case work.
const checks={
 js:`[4,-2,0].filter(n=>n>=0).length|2|Two entries pass because zero is valid.|How many duplicates beyond first occurrences are in [0,0,4,4,4]?|3|2|5
[2,12,5].sort((a,b)=>b-a)[0]|12|Descending numeric order puts the highest value first.|Two scores tie. Which player appears first under a stable sort?|Earlier input player|Later input player|Alphabetically last player
["Jo","Kai","Jo"].slice(1).length|2|Slicing from index 1 skips exactly one entry.|How many names does new Set(["Ada","Ada","ada"]) contain?|2|1|3
Object.keys({name:"Jo",score:0}).length|2|A field with value zero is still present.|Which value is text after JSON.stringify on an array?|The entire result|Only the first name|Only numeric scores
[0,5,2].reduce((n,v)=>n+v,0)|7|The initial value contributes zero and each entry adds to the total.|Jo scores 0 then 4. Kai scores 3. What is Jo’s summed score?|4|0|7`,
 ts:`Math.max(0,-4)*3|0|Clamp the negative score to zero before multiplying.|What should a nonnegative score transform do with −1?|Return 0|Return −1|Remove the player
[{name:"Jo",score:0}].map(p=>p.name).length|1|Mapping preserves the number of items.|Which method returns a fresh array without changing a readonly input?|map|push|splice
typeof "120"|string|A quoted payment has text type even if every character is a digit.|What does a paid amount of zero represent here?|Payment with zero cents|An error string|No payment record
({kind:"score",points:4}).kind|score|A discriminant selects the variant before you read variant-specific fields.|Which property is present only on the join event?|name|points|kind
[1,2,3].reduce((s,n)=>s+n,0)|6|Adding from a zero seed also works for empty input.|What is the mean of an empty list under this contract?|null|0|Infinity
Math.abs(-2)+Math.abs(5)|7|Distance adds the magnitudes, ignoring direction.|Which coordinate changes if [2,3] moves vertically one unit?|Second|First|Both
Array.isArray(null)|false|An array check rejects null regardless of its typeof result.|What is a safe operation before using a method on unknown data?|Narrow the type|Assert any|Call the method immediately
0 ?? 5|0|A supplied zero takes priority over the default.|Which property can be missing from this profile?|score|name|Both are required
Object.keys({dark:false,offline:true}).length|2|Membership includes disabled switches.|If offline is explicitly false, what is offline ?? true?|false|true|undefined
Math.max(0,2*30-75)|0|The receipt cannot have a negative balance.|Which operation applies a fixed discount once?|qty * price − off|qty * (price − off)|qty * price + off`,
 node:`Number(["node","app.js","Bay","4"][3])+1|5|Argument numbering starts at zero. Conversion precedes arithmetic.|The first user argument is Route. What is process.argv[2]?|Route|app.js|node
"Jo,Kai,Li".split(",").length|3|Two separators produce three names.|How many crew names are in the single line Jo,Kai?|2|1|6
Two listeners are registered for arrival. How many calls does one arrival emit trigger?|2|Each listener registered for the event gets a call.|An event fires before the listener is registered. How many past calls does it replay here?|0|1|2
A request to /other misses the only route /status. Which status code does the server send?|404|A missing resource is distinct from a working endpoint.|Which call completes the local response?|res.end|require|createServer
A file has one line. Append one more complete line. How many lines now?|2|An append preserves earlier text.|Which operation would lose the existing audit rows?|writeFileSync|appendFileSync|readFileSync
path.basename("/ports/east/crew.txt")|crew.txt|The basename is the last path component.|Which path does dirname return for /ports/east/crew.txt?|/ports/east|crew.txt|/ports
Number("0") > 0|false|Zero is a valid count but is not positive.|In the Node simulation, where is REGION stored?|process.env|process.argv[0]|module.exports
[0,2,3].filter(n=>n>0).length|2|Only positive event amounts survive this filter.|Two visit events carry 0 and 2. How many events fired?|2|1|0
Number("07")|7|Numeric conversion removes the leading zero.|The schedule body is "0" and status is 200. What happened?|A valid empty schedule|A missing route|An unfinished response
"Jo,Kai".split(",")[0].toUpperCase()|JO|Split the resolved text before converting its first field.|Which step makes a resolved read available as text?|await the promise|Count the promise|Print the module name`,
 jslibs:`_.flatten([[1,2],[],[4]]).length|3|An empty batch contributes no values.|What is the length after flattening [[1],[1,2]] once?|3|2|1
_.intersection([1,2,2],[2,3]).length|1|Intersection keeps one copy of each shared item.|Which operation returns entries appearing in exactly one list?|xor|intersection|union
_.countBy(["Bay","Hill","Bay"]).Bay|2|Each occurrence increments the count for its own key.|Which operation retains every record within each port?|groupBy|keyBy|countBy
_.take([2,4,9],2).length|2|Take selects at most the requested number of records.|How many groups result when five sorted times are chunked into pairs?|3|2|5
_.keyBy([{id:1,n:3},{id:1,n:4}],"id")[1].n|4|A repeated key replaces the previous record in keyBy.|Which record survives a duplicate name under keyBy?|Last|First|Both
d3.max([0,3,2])|3|Choose the tallest input before rescaling.|At 10 pixels per unit how tall is a bar of value seven?|70|17|7
d3.pairs([4,5,9]).length|2|Every adjacent pair measures one change.|How many successive deltas are available from one observation?|0|1|2
[0,3,6,10].filter(x=>x>=6).length|2|A bin starting at six includes six itself.|Which bin contains the exact boundary 3?|3 to below 6|Below 3|6 through 10
[2,4,9].filter(n=>n>=4).length|2|The inclusive comparison keeps the boundary value.|Which original index holds the only selected entry of [1,0,5]?|2|3|1
["Day 1","Day 2"].length|2|Visible day numbering starts at one.|What is a useful alternative to colour alone?|A day label and its value|A second shade|A taller blank rectangle`
}
export function webRecall(id,j){
 const [source,answer,reason,question,correct,other,third]=checks[id].split("\n")[j-(id==="js"?5:0)].split("|")
 return {prediction:[source+"\nType the result without surrounding quotes.",answer,reason],edge:[question,correct,other,third,reason]}
}
