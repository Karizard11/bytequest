import {unit} from "./field-unit"
const seq=[[4,1,4,2],[8,0,3,5,3],[2,2,2,7,9,0]]
const graph=[{"A":["B","C"],"B":["D"],"C":["D"],"D":[]},{"A":["C"],"B":[],"C":["A"],"D":["A"]},{"A":[],"B":["A"],"C":["B"],"D":[]}]
const traverse="queue=['A']\nseen={'A'}\nout=[]\nwhile queue:\n    node=queue.pop(0)\n    out.append(node)\n    for i in x[node]:\n        if i not in seen:\n            seen.add(i)\n            queue.append(i)"
const python=(intro,idea,rows,q,pre="",cases=seq)=>({...unit(idea,cases,pre,rows,q),intro})
const list="x is a nonempty sequence of integers. Use zero-based indices."
const routes="x maps each airport to outgoing destinations in visit order."
const ds=[
 python("x contains editor states, oldest first.","A stack removes the most recent state first. Undo removes a state and reveals the one below it.",`current state|x[-1]
state after one undo|x[-2]
remaining history after two undos|x[:-2]
two popped states in removal order|x[:-3:-1]`,"Push A then B. Which state is popped first?|B|A|Neither"),
 python("x lists ticket IDs in arrival order.","A first-in first-out queue serves the oldest item. Requeuing the first ticket sends it to the back.",`next ID|x[0]
remaining queue after serving two|x[2:]
queue after rotating once left|x[1:]+x[:1]
positions of all tickets equal to the first|[i for i,v in enumerate(x) if v==x[0]]`,"Queue 3, 8, 1 rotates once left. Which ticket leads?|8|3|1"),
 python("x contains folder names and .. means go up one level. Stay at root if already there.","A stack remembers the active folder chain. A parent step pops only when the stack contains a folder.",`final folder list|stack
final depth|len(stack)
absolute path without trailing slash except root|'/'+'/'.join(stack)
parent folder list|stack[:-1]`,"Go up at root. What path remains?|/|..|An empty string","stack=[]\nfor node in x:\n    if node!='..': stack.append(node)\n    elif stack: stack.pop()",[["a","b","..","c"],["..","t",".."],["src","img","icons"]]),
 python("x is a list of stops in route order.","Inserting between two stops preserves both neighbours. A slice creates a copy of a route segment.",`first and last stops as a pair|[x[0],x[-1]]
route with second stop removed|x[:1]+x[2:]
route with 99 inserted at index two|x[:2]+[99]+x[2:]
route with the middle stops reversed|x[:1]+x[1:-1][::-1]+x[-1:]`,"How many stops does a single insertion add?|1|0|2"),
 python(list,"A bounded queue discards the oldest entry when a new item would exceed capacity. Preserve chronological order.",`last three events|x[-3:]
evicted events|x[:-3]
oldest retained event|x[-3]
write index for next event in a ring of size three|len(x)%3`,"A full history holds 1, 2, 3. Adding 4 evicts what?|1|2|3"),
 python(list,"Use each item ID as a dictionary key. A missing key should have a count of zero.",`number of distinct IDs|len(counts)
count of first ID|counts[x[0]]
count of item 0|counts[0]
sorted list of ID and count pairs|sorted(counts.items())`,"Which Counter lookup result signals an unseen item?|0|−1|None","from collections import Counter\ncounts=Counter(x)"),
 python(list,"Run-length encoding combines adjacent repetitions only. A later repetition after a different value starts another run.",`number of runs|len(out)
run values|[a for a,b in out]
run lengths|[b for a,b in out]
encoded pairs of value and length|out`,"How many runs are in 2, 1, 2?|3|2|1","out=[]\nfor node in x:\n    if out and out[-1][0]==node: out[-1][1]+=1\n    else: out.append([node,1])"),
 python("x contains occupied bin IDs. Valid IDs range from 0 through 9.","A set removes duplicates. Use set difference to enumerate vacant bins and sort before displaying them.",`occupied IDs sorted|sorted(set(x))
number of free bins|10-len(set(x))
vacant IDs sorted|sorted(set(range(10))-set(x))
first free bin|min(set(range(10))-set(x))`,"Two reports name the same occupied bin. How many unique bins do they represent?|1|2|0"),
 python(routes,"Breadth-first traversal marks a node seen before adding it to the queue. That prevents a cycle from adding the start again.",`outgoing destinations of A|x['A']
visit order from A|out
sorted airports unreachable from A|sorted(set(x)-seen)
total directed edges in the whole graph|sum(map(len,x.values()))`,"When should a destination be marked seen here?|When queued|After all routes|On a second visit",traverse,graph),
 python(routes,"For a two-way route map add the reverse of each listed link. Sets prevent duplicate links and sorted output is reproducible.",`sorted neighbours of A|sorted(g['A'])
neighbour counts in alphabetical airport order|[len(g[i]) for i in sorted(g)]
number of unique undirected links|sum(map(len,g.values()))//2
sorted isolated airports|sorted(i for i in g if not g[i])`,"One two-way link contributes how many neighbour entries?|2|1|0","g={a:set(b) for a,b in x.items()}\nfor a in x:\n    for b in x[a]: g[b].add(a)",graph)
]
const prices=[[1,4,2,7],[9,7,3,1],[2,2,8,1,10]]
const algo=[
 python("x = [sorted manifest, target]. Use the first matching index.","Binary search keeps a half-open interval. Moving the lower bound beyond the midpoint guarantees progress. Equal values still need a search to the left.",`insertion index before equal items|lo
whether target exists|lo<len(a) and a[lo]==b
first matching index or −1|lo if lo<len(a) and a[lo]==b else -1
number of items at or above target|len(a)-lo`,"When a midpoint is too small where does lo move?|mid + 1|mid|hi","a,b=x\nlo,hi=0,len(a)\nwhile lo<hi:\n    mid=(lo+hi)//2\n    if a[mid]<b: lo=mid+1\n    else: hi=mid",[[[1,3,3,5],3],[[2,6,9],10],[[1,5],0]]),
 python(list,"Slide a two-item window by removing the oldest value and adding the next one. Each update takes constant work.",`first pair sum|x[0]+x[1]
all consecutive pair sums|out
maximum pair sum|max(out)
first starting index of maximum|out.index(max(out))`,"A window sum is 9. Remove 4 and add 2. What is the new sum?|7|11|15","total=sum(x[:2])\nout=[total]\nfor i in range(2,len(x)):\n    total+=x[i]-x[i-2]\n    out.append(total)"),
 python(routes,"Use a last-in first-out stack to explore a directed island map. Add neighbours in reverse to visit the first listed neighbour first.",`visit order from A|out
number reached|len(seen)
whether D is reachable|'D' in seen
sorted unvisited islands|sorted(set(x)-seen)`,"Which structure explores the newest pending island first?|Stack|FIFO queue|Sorted set","stack=['A']\nseen=set()\nout=[]\nwhile stack:\n    node=stack.pop()\n    if node in seen: continue\n    seen.add(node)\n    out.append(node)\n    stack.extend(reversed(x[node]))",graph),
 python("x lists dock states along a line. Zero means open. Distance is measured from index 2.","When distances tie, choose the smaller index. Treat an empty candidate list separately.",`open indices|out
number open|len(out)
closest open index or −1|min(out,key=lambda i:abs(i-2),default=-1)
distance to closest open dock or −1|min((abs(i-2) for i in out),default=-1)`,"Docks 1 and 3 are open. Which wins the tie?|1|3|2","out=[i for i,v in enumerate(x) if v==0]",[[1,0,1,0],[0,1,1,1],[1,1,1]]),
 python(list,"One left-to-right bubble pass moves the largest score to the end. Swap only out-of-order neighbours to preserve ties.",`scores after one pass|out
swap count|n
last score after one pass|out[-1]
whether the pass finished sorting|out==sorted(x)`,"Which score is guaranteed to finish last in an ascending pass?|Largest|Smallest|First score","out=x.copy()\nn=0\nfor i in range(1,len(out)):\n    if out[i-1]>out[i]:\n        out[i-1],out[i]=out[i],out[i-1]\n        n+=1"),
 python("x contains two sorted integer feeds.","Merge by comparing the front of each remaining feed. Once one runs out, append the rest of the other feed.",`merged list retaining duplicates|out
length of merged list|len(out)
first two merged values|out[:2]
ordered unique merged values|list(dict.fromkeys(out))`,"When one sorted feed is exhausted, what remains to do?|Append the other tail|Discard the tail|Reverse both","a,b=x\ni=j=0\nout=[]\nwhile i<len(a) and j<len(b):\n    if a[i]<=b[j]:\n        out.append(a[i]); i+=1\n    else:\n        out.append(b[j]); j+=1\nout+=a[i:]+b[j:]",[[[1,3],[2,3]],[[2,6],[]],[[1],[1,1,8]]]),
 python(list,"Divide the readings at the midpoint. A global peak is the larger of the two local peaks. Break ties using the earliest index.",`peak before midpoint|max(x[:mid])
peak from midpoint on|max(x[mid:])
global peak|max(x)
first peak index|x.index(max(x))`,"Both halves peak at 8. Which half holds the first peak?|Left|Right|Neither","mid=len(x)//2"),
 python("x = [sorted weights, target]. Each crate can be used once.","If the two ends sum too high, move the right pointer left. When they match, consume both crates.",`disjoint matched weight pairs in discovery order|out
number of pairs|len(out)
number of unused crates|len(a)-2*len(out)
total weight of matched crates|len(out)*b`,"Which pointer moves when the sum is too small?|Left|Right|Neither","a,b=x\nleft,right=0,len(a)-1\nout=[]\nwhile left<right:\n    total=a[left]+a[right]\n    if total==b: out.append([a[left],a[right]])\n    if total<=b: left+=1\n    if total>=b: right-=1",[[[1,2,3,4],5],[[1,1,2],2],[[3,4,7],6]]),
 python("x is a pair of positive batch sizes.","Replacing the larger number by a remainder preserves common factors. At zero remainder the last divisor is the largest shared pack size.",`largest shared pack size|a
pack count for first batch|x[0]//a
pack count for second batch|x[1]//a
smallest common multiple|x[0]*x[1]//a`,"Which pack size divides both 12 and 18 exactly and is largest?|6|12|3","a,b=x\nwhile b:\n    a,b=b,a%b",[[12,18],[7,11],[9,9]]),
 python("x contains prices in chronological order. Buying must precede selling. A zero gain means you may skip a trade.","Remember the minimum so far. Compare each new price with that minimum before updating it to avoid trading backwards.",`minimum price|lo
best nonnegative gain|best
running minimum by day|out
nonnegative gain available on last day only|x[-1]-lo`,"Prices only fall. What is the best allowed gain?|0|The largest loss|First price","lo=x[0]\nbest=0\nout=[]\nfor node in x:\n    best=max(best,node-lo)\n    lo=min(lo,node)\n    out.append(lo)",prices)
]
const pure=(idea,rows,q,cases=seq,intro="x is an array of integers.")=>({...unit(idea,cases,"",rows,q),intro:intro+" The input is frozen. Return a new value and expect the same input twice."})
const fp=[
 pure("Spread copies an array. Put a new value before or after the spread to choose which end grows.",`queue with 9 appended|[...x,9]
queue with 9 prepended|[9,...x]
queue without the front|x.slice(1)
queue rotated left once|[...x.slice(1),x[0]]`,"Which method returns a copy without removing items?|slice|splice|pop"),
 pure("Filter keeps values that satisfy a predicate. Map transforms every retained value without changing its position.",`even values|x.filter(n=>n%2===0)
values above three|x.filter(n=>n>3)
twice every value|x.map(n=>2*n)
doubled even values only|x.filter(n=>n%2===0).map(n=>n*2)`,"Which operation can shrink the list by testing each item?|filter|map|slice with no arguments"),
 pure("A later spread overrides earlier keys. Nullish coalescing preserves explicit false and zero settings.",`base settings|x[0]
override keys in alphabetical order|Object.keys(x[1]).sort()
merged settings with overrides winning|{...x[0],...x[1]}
effective volume with default 5 if absent|x[1].volume??x[0].volume??5`,"Which volume survives a zero override with nullish fallback?|0|5|undefined",[[{volume:2},{volume:0}],[{light:true},{light:false}],[{volume:4},{mode:"day"}]],"x = [base, overrides]."),
 pure("An explicit starting value lets reduce handle empty input. For addition use zero and for multiplication use one.",`sum|x.reduce((s,n)=>s+n,0)
product|x.reduce((s,n)=>s*n,1)
sum of squares|x.reduce((s,n)=>s+n*n,0)
even value count|x.reduce((s,n)=>s+Number(n%2===0),0)`,"Which seed preserves a product?|1|0|−1",[[2,3,4],[],[0,3]]),
 pure("A predicate can be passed into several array methods. Pay attention to the inclusive pass boundary at four.",`passing scores|x.filter(n=>n>=4)
pass flags in order|x.map(n=>n>=4)
whether every score passes|x.every(n=>n>=4)
index of first failing score or −1|x.findIndex(n=>n<4)`,"Which method checks all values against one rule?|every|some|find"),
 pure("Zip readings by shared index. Stop at the shorter series so that no pair contains undefined.",`number of complete pairs|Math.min(x[0].length,x[1].length)
complete pairs|x[0].slice(0,x[1].length).map((v,i)=>[v,x[1][i]])
pair sums|x[0].slice(0,x[1].length).map((v,i)=>v+x[1][i])
unpaired item count|Math.abs(x[0].length-x[1].length)`,"Lengths 4 and 2 make how many complete pairs?|2|4|6",[[[2,3],[1,4,7]],[[1,3,5],[2]],[[1],[]]],"x contains two number arrays."),
 pure("Sorting mutates its receiver. Copy first and supply a numeric comparator so 10 follows 2.",`ascending numeric copy|[...x].sort((a,b)=>a-b)
descending numeric copy|[...x].sort((a,b)=>b-a)
two largest values in descending order|[...x].sort((a,b)=>b-a).slice(0,2)
first occurrence of each value in original order|[...new Set(x)]`,"Which comparator places 2 before 10 numerically?|a - b|b - a|Always return 0",[[10,2,1],[2,2,4],[9,7,3]]),
 pure("A closure keeps a discount rate available for each price. Work in cents and round each discounted item before summing.",`discount fraction|x[0]/100
sum before discount|x[1].reduce((a,b)=>a+b,0)
discounted prices rounded with Math.round|x[1].map(n=>Math.round(n*(100-x[0])/100))
sum of rounded discounted prices|x[1].reduce((s,n)=>s+Math.round(n*(100-x[0])/100),0)`,"What does the discount callback retain from its outer scope?|Rate|Next price|A sorted list",[[10,[12,23]],[50,[1,3]],[0,[15,4]]],"x = [discount percent, prices in cents]."),
 pure("Copy each changed level of a nested profile. A shallow copy still shares its child objects.",`current score|x.stats.score
new stats with score increased by one|{...x.stats,score:x.stats.score+1}
profile with active set to true|{...x,active:true}
profile with score doubled and all other fields intact|{...x,stats:{...x.stats,score:2*x.stats.score}}`,"Which object also needs copying to change a nested score?|stats|The number|Only the name",[0,2,9].map((score,i)=>({name:"P"+i,stats:{score,level:i},active:false})),"x is a profile with name, stats and active."),
 pure("Replay events from a known starting score of zero. Clamp after each change so a past negative balance cannot cancel a later gain.",`unclamped total|x.reduce((a,b)=>a+b,0)
positive events only|x.filter(n=>n>0)
final score clamped at zero after each change|x.reduce((a,b)=>Math.max(0,a+b),0)
score after every event with the same clamp|x.reduce((a,b)=>[...a,Math.max(0,(a.at(-1)??0)+b)],[])`,"Start at zero, apply −4 then +3 with a clamp each time. What remains?|3|0|−1",[[1,-5,2],[-2,5,8],[]])
]
// In each column the matcher checks start offset, first match and captures.
// Boundary cases also exercise the same text inside a larger string.
function pattern(idea,good,near,rows,q){
 const cases=[good,near,[...good.map(s=>"!"+s+"!"),"",...near.map(s=>s+"0")]]
 return {...unit(idea,cases,"",rows,q),demo:"^$",intro:"Enter one JavaScript regular expression without slashes or flags. Unicode mode is on. Check the first match and capture only the requested groups. Letters and digits mean ASCII. Use anchors for a whole string."}
}
// A new matching contract for each earlier chapter. Include valid and
// near-miss strings for every rule, including captures and match location.
export const patternReviews=[
 ["a whole callsign of two to four uppercase letters and exactly one digit",String.raw`^[A-Z]{2,4}\d$`,["AB3","LONG9","A1","ABCDE2","ABC33","aB3"]],
 ["a whole ID- followed by exactly three digits, capturing only the digits",String.raw`^ID-(\d{3})$`,["ID-012","ID-000","ID-12","ID-1234","aID-123","ID-123!"]],
 ["a whole code of two or three uppercase letters followed by one digit, capturing only the letters",String.raw`^([A-Z]{2,3})\d$`,["AB1","ABC0","A1","ABCD5","AB12","Ab1"]],
 ["the first complete word of three ASCII letters, with no capture",String.raw`\b[A-Za-z]{3}\b`,["in the box","A cat!","Ada","Axle","abc_","9abc","abc1"]],
 ["a whole Celsius or Fahrenheit reading with an optional minus, one or more digits, a dot and exactly one fractional digit. Capture only the unit",String.raw`^-?\d+\.\d([CF])$`,["0.5C","-18.0F","1.25C","1C","1x0F","+.1C","1.0K"]],
 ["a whole line of three nonempty comma-separated fields, capturing the first and last only",String.raw`^([^,]+),[^,]+,([^,]+)$`,["one,2,end","1,2,3","a,,b",",a,b","a,b,","1,2","a,b,c,d"]],
 ["a whole pair of identical uppercase words separated by a colon. Capture the first word only",String.raw`^([A-Z]+):\1$`,["A:A","GO:GO","GO:OK","GO:GOO","go:go","GO-GO"]],
 ["a whole WARN or ERR label followed by one space and one or more digits. Capture the digits only",String.raw`^(?:WARN|ERR) (\d+)$`,["WARN 09","ERR 4","INFO 1","WARN  4","XERR 2","ERR 2a"]],
 ["the first digit run immediately followed by a colon and one uppercase letter. Exclude the colon and letter from the match. No captures",String.raw`\d+(?=:[A-Z])`,["12:A","a2:X9","1:a","1:","4 :Q","12:3","1:a 23:B"]]
]


const regex=[
 pattern("A character class consumes one character. Use a quantifier to keep adjacent characters together and anchors to check the entire callsign.",["A2","XY9","ABC12","A"],["x1","01","-B5","AA5!"],String.raw`first uppercase letter|[A-Z]
first digit|[0-9]
first run of uppercase letters|[A-Z]+
one uppercase letter then one digit anywhere|[A-Z]\d
whole string of uppercase letters|^[A-Z]+$
uppercase letters then digits as a whole string|^[A-Z]+\d+$
whole callsign of one to three uppercase letters then one digit|^[A-Z]{1,3}\d$
whole callsign of uppercase letters then digits, capturing letters and digits separately|^([A-Z]+)(\d+)$`,"Which token requires one or more occurrences?|+|*|?"),
 pattern("An anchor checks a position without consuming a character. A literal hyphen outside a class matches itself.",["ID-10","ID-1","ID-123","ID"],["xID-10","id-10","ID-00!","ID_20"],String.raw`literal ID anywhere|ID
ID at the start|^ID
two digits at the end|\d{2}$
whole ID with no suffix|^ID$
ID- followed by digits anywhere|ID-\d+
whole ID- then one or more digits|^ID-\d+$
whole ID- then exactly two digits|^ID-\d{2}$
whole ID- then two or three digits, capturing the number|^ID-(\d{2,3})$`,"Which anchor rejects text before ID?|^|$|+"),
 pattern("Bounded quantifiers constrain the size of one component. Grouping a component lets you return it separately.",["AA12","B7","ABC123","ZZ90"],["AA123","aA00","!AA12","1234"],String.raw`first pair of uppercase letters|[A-Z]{2}
first pair of digits|\d{2}
first run of two to three uppercase letters|[A-Z]{2,3}
whole two uppercase then two digits|^[A-Z]{2}\d{2}$
two uppercase then two digits anywhere capturing only the digits|[A-Z]{2}(\d{2})
whole one to three uppercase letters then one to three digits|^[A-Z]{1,3}\d{1,3}$
whole two uppercase then two digits capturing both parts separately|^([A-Z]{2})(\d{2})$
whole one uppercase followed by a single digit, capture only the letter|^([A-Z])\d$`,"How many characters does [AB]{2} consume?|2|1|4"),
 pattern("A word boundary marks a word edge, including one at the start or end of the string. An underscore counts as a word character.",["Ada Lee","Kai","one two","A B"],["a_2","Bob!"," Ada","Tom3"],String.raw`first letter run|[A-Za-z]+
first space run|\x20+
initial uppercase followed by lowercase letters anywhere|[A-Z][a-z]+
letters at the start|^[A-Za-z]+
first complete word made of letters|\b[A-Za-z]+\b
whole two letter runs separated by one space|^[A-Za-z]+ [A-Za-z]+$
whole two names each starting uppercase then zero or more lowercase letters, capture each name|^([A-Z][a-z]*) ([A-Z][a-z]*)$
whole single name starting uppercase followed by at least one lowercase letter|^[A-Z][a-z]+$`,"Is underscore a word character here?|Yes|No|Only after a digit"),
 pattern("A literal decimal point must be escaped. Put the point and fractional digits in one optional noncapturing group.",["12.5C","3C","-4.2C","0.0F"],["x12C","1x5C",".3C","3."],String.raw`first digits|\d+
first literal dot|\.
first decimal with digits on both sides|\d+\.\d+
first signed or unsigned integer with optional minus|-?\d+
first digits immediately before C, excluding C|\d+(?=C)
whole unsigned integer followed by C or F|^\d+[CF]$
whole optional minus and integer or decimal followed by C, capture number only|^(-?\d+(?:\.\d+)?)C$
whole optional minus and integer or decimal followed by C or F, capture number and unit|^(-?\d+(?:\.\d+)?)([CF])$`,"What does an unescaped dot usually match?|One non-line-break character|Only a dot|Only a digit"),
 pattern("A negated class stops at a delimiter. Greedy dot can consume more than one field.",["A,2,B","abc,12,xy",",4,","a,b,c"],["no comma","1,2","A,,B","a,1,b,c"],String.raw`first comma|,
first nonempty run without commas|[^,]+
first field from start including an empty field|^[^,]*
last nonempty field at end|[^,]+$
digits between commas including commas|,\d+,
digits between commas capturing digits and consuming commas|,(\d+),
whole three nonempty fields with numeric middle, capture each field|^([^,]+),(\d+),([^,]+)$
whole three fields with empty outer fields allowed, capture only middle digits|^[^,]*,(\d+),[^,]*$`,"Which character must a comma-delimited field exclude here?|Comma|Letter|Digit"),
 pattern("A backreference matches the exact text already captured. Repeating the same class alone allows different letters.",["AA","A-A","AB-AB","go go"],["AB","A-B","AB-BA","go no"],String.raw`first uppercase pair|[A-Z]{2}
first identical uppercase pair capturing first letter|([A-Z])\1
first uppercase runs separated by hyphen|[A-Z]+-[A-Z]+
whole single uppercase repeated with hyphen, capture first|^([A-Z])-\1$
whole identical uppercase runs with hyphen, capture first run|^([A-Z]+)-\1$
two lowercase runs separated by a space anywhere|[a-z]+ [a-z]+
whole repeated letters-only word separated by one space, capture first|^([A-Za-z]+) \1$
whole identical uppercase pair with no separator, capture first letter|^([A-Z])\1$`,"What does a backreference compare?|Captured text|Character count|Group number as a digit"),
 pattern("Alternation chooses between branches. Wrap the alternatives in a noncapturing group to apply a shared anchor.",["INFO go","WARN wait","ERR 2","INFO  ok"],["xERR","WARN","info go","ERR!"],String.raw`first uppercase run|[A-Z]+
first run of whitespace|\s+
INFO or WARN anywhere|INFO|WARN
ERR or WARN at start|^(?:ERR|WARN)
whole INFO followed by one or more spaces then lowercase letters|^INFO +[a-z]+$
initial INFO, WARN or ERR followed by a space, capture level|^(INFO|WARN|ERR)\x20
whole INFO, WARN or ERR then spaces and nonempty word message, capture level and message|^(INFO|WARN|ERR) +(\w+)$
whole WARN or ERR then one space and any nonempty message, capture message only|^(?:WARN|ERR) (.+)$`,"Which construct keeps a group out of the captures?|(?:...)|(...)|[abc]"),
 pattern("Lookahead checks what follows without including it in the result. Compare the highlighted span with the text of the note.",["A:12","B:7 ok","Q:34 ok","R:5"],["a:12","A-5","X:","AB:4!"],String.raw`first colon|:
first digits after a colon including colon|:\d+
first uppercase letter directly before a colon, excluding colon|[A-Z](?=:)
first digit run followed by a space and ok, exclude suffix|\d+(?= ok)
whole single uppercase colon digits|^[A-Z]:\d+$
uppercase followed by colon and digits anywhere, capture digits|[A-Z]:(\d+)
whole uppercase letter colon digits with optional space and ok suffix, capture letter and digits|^([A-Z]):(\d+)(?: ok)?$
initial uppercase letter and colon followed by digits, exclude digits|^[A-Z]:(?=\d)`,"What does a successful lookahead consume?|Nothing|One character|The suffix"),
 pattern("A route importer validates the entire record before extracting fields. Use noncapturing groups for syntax and captures for returned data.",["A>B:2","AA>BC:12","A>A:0","X>Y:01"],["a>B:3","A-B:2","A>B:","!A>B:1"],String.raw`first uppercase run|[A-Z]+
first greater-than sign|>
first uppercase runs separated by greater-than|[A-Z]+>[A-Z]+
digits at end|\d+$
whole single uppercase greater-than single uppercase colon digits|^[A-Z]>[A-Z]:\d+$
whole uppercase runs around greater-than then colon digits, capture digits|^[A-Z]+>[A-Z]+:(\d+)$
whole uppercase runs around greater-than then colon digits, capture origin, destination and digits|^([A-Z]+)>([A-Z]+):(\d+)$
whole single uppercase endpoints separated by greater-than then colon positive integer without leading zero, capture integer only|^[A-Z]>[A-Z]:([1-9]\d*)$`,"What keeps a valid substring inside a longer invalid row from passing?|Both anchors|A larger character class|Removing groups")
]
export const techniques={ds,algo,fp,regex}
