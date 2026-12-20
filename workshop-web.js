import {chartExercise} from "./chart-workshops"
import {webRecall} from "./web-recall"
import {combinations} from "./workshop-common"

function block(idea,inputs,items,type){
 const parts=items.trim().split("\n").map(s=>[s.slice(0,s.indexOf("|")),s.slice(s.indexOf("|")+1)])
 return {idea,inputs,parts,type}
}
const scores=[[4,0,6,4],[1,7,3],[],[10,10,1,0]]
const teams=[[{name:"Jo",score:3},{name:"Bo",score:0},{name:"Li",score:8}],[{name:"Jo",score:9},{name:"Jo",score:4}],[],[{name:"Q",score:5},{name:"Z",score:5}]]
const js=[null,null,null,null,null,
 block("A score of zero belongs in the audit. Filter invalid negative scores before adding. Keep repeated values in their original order.",[[4,-1,0,4],[-5,-2],[0],[8,8,-3,9]],`valid scores|x.filter(n=>n>=0)
positions of rejected scores|x.flatMap((n,i)=>n<0?[i]:[])
sum of valid scores|x.reduce((s,n)=>s+Math.max(n,0),0)
number of repeated valid scores beyond their first occurrence|x.filter((n,i)=>n>=0&&x.indexOf(n)!==i).length`),
 block("Sort a copy to protect the roster. A numeric comparator should put the highest score first and keep the original order of ties.",teams,`player names in initial order|x.map(p=>p.name)
scores in descending order|x.map(p=>p.score).sort((a,b)=>b-a)
name of the winner or null for an empty roster|[...x].sort((a,b)=>b.score-a.score)[0]?.name??null
top three names in descending score order|[...x].sort((a,b)=>b.score-a.score).slice(0,3).map(p=>p.name)`),
 block("Use new arrays for edits so the old roster remains available for undo. Treat duplicates as separate signups unless the request says otherwise.",[["Ada","Bo","Ada"],["Kit"],[],["Li","Jo","Kit"]],`roster after adding Kai to the end|[...x,"Kai"]
roster after removing the first entry|x.slice(1)
roster with only the first occurrence of each name|[...new Set(x)]
roster with every Ada changed to Adi|x.map(n=>n==="Ada"?"Adi":n)`),
 block("A public profile should expose only the requested properties. Use JSON.stringify to produce text and an explicit field order for export.",teams,`number of profiles|x.length
JSON string of player names|JSON.stringify(x.map(p=>p.name))
list of objects with just the name property|x.map(p=>({name:p.name}))
JSON string of pairs of name then score|JSON.stringify(x.map(p=>[p.name,p.score]))`),
 block("An offline leaderboard can contain more than one entry per player. Preserve first appearance when grouping and handle an empty season.",teams,`distinct names in first appearance order|[...new Set(x.map(p=>p.name))]
total of all scores|x.reduce((s,p)=>s+p.score,0)
object mapping each name to its summed score|x.reduce((a,p)=>({...a,[p.name]:(a[p.name]??0)+p.score}),{})
highest individual score or zero when empty|Math.max(0,...x.map(p=>p.score))`)
]
const person="ReadonlyArray<{name:string,score:number}>"
const ts=[
 block("Annotate the parameter as a number. The compiler checks operations before the output tests run. Parentheses control the order of arithmetic.",[4,0,9,-2],`score plus five|x+5
double score|x*2
score clamped at zero|Math.max(0,x)
three times the nonnegative score|Math.max(0,x)*3`,"number"),
 block("ReadonlyArray prevents in-place edits at compile time. Map a property out of each object and filter before projecting when membership matters.",teams,`number of players|x.length
list of names|x.map(p=>p.name)
scores of at least five in order|x.filter(p=>p.score>=5).map(p=>p.score)
first name or null|x[0]?.name??null`,person),
 block("A union must be narrowed before using a string-only method. A number is a payment in cents. A string describes the reason for a delay.",[1200," card ",0,"pending"],`whether paid|typeof x==="number"
label paid or waiting|typeof x==="number"?"paid":"waiting"
amount in cents or zero|typeof x==="number"?x:0
trimmed reason or null|typeof x==="string"?x.trim():null`,"number | string"),
 block("The kind field distinguishes event variants. Check it before accessing a property that exists on only one variant.",[{kind:"score",points:4},{kind:"join",name:"Ada"},{kind:"score",points:0},{kind:"join",name:"Bo"}],`event kind|x.kind
player name or null|x.kind==="join"?x.name:null
awarded points or zero|x.kind==="score"?x.points:0
description join followed by a space and name or score followed by a space and points|x.kind==="join"?"join "+x.name:"score "+x.points`,'{kind:"score",points:number} | {kind:"join",name:string}'),
 block("A summary needs an explicit result for an empty input. Seed reduce and avoid dividing by zero.",scores,`sum|x.reduce((s,n)=>s+n,0)
mean or null if empty|x.length?x.reduce((s,n)=>s+n,0)/x.length:null
maximum or null if empty|x.length?Math.max(...x):null
list without duplicate numbers|[...new Set(x)]`,"ReadonlyArray<number>"),
 block("A tuple fixes the positions and types of the two coordinates. Reversing it should produce a new pair.",[[3,4],[0,0],[-1,5],[10,-4]],`horizontal coordinate|x[0]
vertical coordinate|x[1]
reversed pair|[x[1],x[0]]
Manhattan distance from origin|Math.abs(x[0])+Math.abs(x[1])`,"readonly [number,number]"),
 block("External JSON can be a string, an array or null. Treat the value as unknown until a runtime check narrows it.",[" Ada ",[3,4],null,2],`whether it is a string|typeof x==="string"
trimmed text or null|typeof x==="string"?x.trim():null
array length or zero|Array.isArray(x)?x.length:0
a number unchanged or null for other types|typeof x==="number"?x:null`,"unknown"),
 block("Optional fields can be missing. A zero is a valid score. Nullish coalescing supplies a default only for absent values.",[{name:"Jo",score:0},{name:"Bo"},{name:"A",score:10},{name:"Z",score:1}],`name in uppercase|x.name.toUpperCase()
score with default 5|x.score??5
whether score was supplied|x.score!==undefined
copy with score increased by 1 using zero when missing|{...x,score:(x.score??0)+1}`,"{name:string,score?:number}"),
 block("A dictionary maps feature names to booleans. Use key presence to distinguish an absent switch from a disabled one.",[{dark:true,offline:false},{dark:false},{},{sync:true,offline:true}],`sorted flag names|Object.keys(x).sort()
sorted enabled names|Object.keys(x).filter(k=>x[k]).sort()
whether dark is present|"dark" in x
offline flag with default true|x.offline??true`,"Record<string,boolean>"),
 block("Keep a receipt in cents for whole-number arithmetic. An optional discount is a single fixed amount applied after multiplying.",[{qty:3,price:100,off:25},{qty:1,price:2},{qty:0,price:8,off:1},{qty:2,price:9,off:18}],`gross amount|x.qty*x.price
discount with default zero|x.off??0
amount due with a floor of zero|Math.max(0,x.qty*x.price-(x.off??0))
receipt object containing qty and gross|{qty:x.qty,gross:x.qty*x.price}`,"{qty:number,price:number,off?:number}")
]
const loads=[[[1,2],[3,4]],[[2],[2],[]],[],[[0,1],[0],[7]]]
const jslibs=[
 block("Lodash flatten removes one level. Keep duplicated readings until a separate step asks for unique values.",loads,`number of batches|x.length
flattened readings|_.flatten(x)
first occurrence of each reading|_.uniq(_.flatten(x))
sum of all readings|_.sum(_.flatten(x))`),
 block("Set operations compare two lists. Preserve first occurrence order and return each value once.",[[[1,2,2],[2,3]],[[4],[]],[[],[1]],[[3,2],[2,3]]],`items in both lists|_.intersection(x[0],x[1])
items only in the first list, unique|_.uniq(_.difference(x[0],x[1]))
combined unique items|_.union(x[0],x[1])
items in exactly one list|_.xor(x[0],x[1])`),
 block("Group before summarising to preserve repeated departures. countBy counts members while groupBy keeps the records.",[["Bay","Bay","Port"],["Hill"],[],["Sea","Bay","Sea"]],`counts by port|_.countBy(x)
groups of port names keyed by port|_.groupBy(x)
unique ports sorted alphabetically|_.sortBy(_.uniq(x))
number of unique ports|_.uniq(x).length`),
 block("Take and drop return new arrays. Sort numerically before selecting the earliest departures.",scores,`earliest two times in order|_.take(_.sortBy(x),2)
remaining sorted times|_.drop(_.sortBy(x),2)
sorted unique times|_.sortedUniq(_.sortBy(x))
sorted times grouped in pairs|_.chunk(_.sortBy(x),2)`),
 block("keyBy keeps the last record for a repeated name. groupBy retains all records for that name.",teams,`name list|_.map(x,"name")
last record per name|_.keyBy(x,"name")
records grouped by name|_.groupBy(x,"name")
records in descending score order|_.orderBy(x,["score"],["desc"])`),
 block("A bar chart needs one height per observation. Scaling by the largest value fits the tallest bar into the plotting area.",scores,`sum using d3|d3.sum(x)
maximum or zero|d3.max(x)??0
bar heights at ten pixels per unit|x.map(v=>10*v)
bar heights scaled to a maximum of 100, zero if maximum is zero|x.map(v=>100*v/(d3.max(x)||1))`),
 block("Pair adjacent measurements before calculating changes. The first reading has no previous value.",scores,`adjacent pairs|d3.pairs(x)
successive differences|d3.pairs(x,(a,b)=>b-a)
number of increases|d3.pairs(x).filter(([a,b])=>b>a).length
cumulative totals as an ordinary list|Array.from(d3.cumsum(x))`),
 block("These bins are left-inclusive. The last bin also includes the rightmost endpoint at ten.",scores,`values below 3|x.filter(n=>n<3)
values from 3 inclusive to 6 exclusive|x.filter(n=>n>=3&&n<6)
count from 6 through 10|x.filter(n=>n>=6&&n<=10).length
three bin counts with boundaries 0, 3, 6 and 10|d3.bin().domain([0,10]).thresholds([3,6])(x).map(b=>b.length)`),
 block("A selection starts from the original readings on every run. Make a fresh sorted list so later views keep their input order.",scores,`values at least 4 in original order|x.filter(n=>n>=4)
selected values sorted ascending|_.sortBy(x.filter(n=>n>=4))
mean of selected values or null|d3.mean(x.filter(n=>n>=4))??null
original zero-based indices of selected values|x.flatMap((v,i)=>v>=4?[i]:[])`),
 block("Accessible labels should identify the value and position without relying on a bar colour. Start visible numbering at one.",scores,`labels formatted Day 1 = 4 and so on|x.map((n,i)=>"Day "+(i+1)+" = "+n)
minimum or null|d3.min(x)??null
maximum or null|d3.max(x)??null
list of objects with day (one-based) and value|x.map((value,i)=>({day:i+1,value}))`)
]

const sessions=[["Sky",4,"east"],["Jo",0,"west"],["Ada",7,"north"],["Bo",2,"south"]].map(([name,n,region])=>({
 args:[name,String(n)],region,files:{"crew.txt":name+",Kai","note.txt":region,"audit.txt":"start\n"}
}))
const node=[
 block("The first two entries in process.argv name the runtime and script. Later entries are the arguments you supply. They arrive as strings.",sessions,`first user argument|process.argv[2]
second user argument as a number|Number(process.argv[3])
region from process.env|process.env.REGION
first user argument followed by a hyphen and region|process.argv[2]+"-"+process.env.REGION`),
 block("The simulated fs module returns local text. Split on the comma to work with names instead of individual characters.",sessions,`crew.txt as text|require("fs").readFileSync("crew.txt","utf8")
crew names as a list|require("fs").readFileSync("crew.txt","utf8").split(",")
first crew name|require("fs").readFileSync("crew.txt","utf8").split(",")[0]
note.txt in uppercase|require("fs").readFileSync("note.txt","utf8").toUpperCase()`),
 block("A listener must be registered before emit. The exercise supplies an EventEmitter called bus and an empty array called log. Capture an arrival before summarising it.",sessions,`captured names in order|log
event count|log.length
first recorded arrival|log[0]
last recorded arrival|log.at(-1)`),
 block("The local HTTP adapter returns a response object. Set statusCode before calling end. No real port is opened.",sessions,`status of a GET to /status|request(server,"/status").status
body from /status|request(server,"/status").body
status of a GET to /other|request(server,"/other").status
body from /other|request(server,"/other").body`),
 block("Appending preserves the existing log. Writing replaces it. Use a newline to separate entries and read the log back to verify the change.",sessions,`log text after append|fs.readFileSync("audit.txt","utf8")
number of nonempty lines|fs.readFileSync("audit.txt","utf8").trim().split("\\n").length
first log entry|fs.readFileSync("audit.txt","utf8").split("\\n")[0]
last nonempty entry|fs.readFileSync("audit.txt","utf8").trim().split("\\n").at(-1)`),
 block("A virtual manifest can group local filenames by folder. Use the path adapter to separate a filename from its parent.",sessions,`filename from the manifest path|path.basename(file)
parent folder|path.dirname(file)
full path with .bak appended|file+".bak"
name of the parent folder only|path.basename(path.dirname(file))`),
 block("Read the environment for defaults and the command line for explicit values. Convert counts before adding them.",sessions,`region and name joined with a slash|process.env.REGION+"/"+process.argv[2]
dispatch count plus one|Number(process.argv[3])+1
whether count is greater than zero|Number(process.argv[3])>0
object with name and numeric count|{name:process.argv[2],count:Number(process.argv[3])}`),
 block("Each event contributes one amount. Start at zero so an empty sequence would have a well-defined total.",sessions,`event amounts in order|events
sum of event amounts|events.reduce((s,n)=>s+n,0)
number of positive amounts|events.filter(n=>n>0).length
largest amount|Math.max(...events)`),
 block("Treat a missing route as a different outcome from a successful empty response. Probe both routes before publishing a schedule.",sessions,`complete response from /schedule|request(server,"/schedule")
complete response from /missing|request(server,"/missing")
numeric count from /schedule body|Number(request(server,"/schedule").body)
boolean indicating /missing has status 404|request(server,"/missing").status===404`),
 block("An async function pauses at await until the file contents are ready. A roster service should expose names separately from deployment settings.",sessions,`crew names as an array|crew.split(",")
region from the note file|region
first crew member in uppercase|crew.split(",")[0].toUpperCase()
object with region and names|{region,names:crew.split(",")}`)
]
const nodeSetup=[
 "",
 "",
 'const {EventEmitter}=require("events");\nconst bus=new EventEmitter(), log=[];\nbus.on("arrival",name=>log.push(name));\nbus.emit("arrival",process.argv[2]);\nbus.emit("arrival","Kai");',
 'const server=require("http").createServer((req,res)=>{\n  res.statusCode=req.url==="/status"?200:404;\n  res.end(req.url==="/status"?process.env.REGION:"missing");\n});',
 'const fs=require("fs");\nfs.appendFileSync("audit.txt",process.argv[2]+"\\n");',
 'const path=require("path");\nconst file="/ports/"+process.env.REGION+"/crew.txt";',
 "",
 'const bus=new (require("events").EventEmitter)(), events=[];\nbus.on("visit",n=>events.push(n));\nbus.emit("visit",Number(process.argv[3]));\nbus.emit("visit",2);',
 'const server=require("http").createServer((req,res)=>{\n  const ok=req.url==="/schedule";\n  res.statusCode=ok?200:404;\n  res.end(ok?process.argv[3]:"missing");\n});',
 'const fs=require("fs/promises");\nconst crew=await fs.readFile("crew.txt","utf8");\nconst region=await fs.readFile("note.txt","utf8");'
]
const bank={js,ts,jslibs,node}
const tips={
 js:"JavaScript. Preserve the supplied array. Return ordinary values from solve(x).",
 ts:"TypeScript. Write a strictly typed solve function without any or compiler overrides. The parameter type is ",
 jslibs:"JavaScript. Lodash is available as _ and d3-array as d3. Return plain values from solve(x) without changing x.",
 node:"Write async function solve(x). The offline Node.js adapter supplies process.argv, process.env.REGION and virtual files as shown. Use require for fs, fs/promises, path, http and events. The request(server,path) helper returns {status,body}."
}
export function webExercise(kind,j,k,addition=null){
 if(kind==="jslibs"&&j>=5&&(k===6||k===7)){
  const task=chartExercise(j,k)
  task.edge=webRecall(kind,j).edge
  return task
 }
 const u=bank[kind][j],typed=kind==="ts",server=kind==="node"
 const parts=combinations[k].map(i=>u.parts[i])
 if(addition)parts.push(addition)
 const setup=server?nodeSetup[j]:""
 function solution(list,annotate=typed){
  const expr=list.length===1?list[0][1]:"["+list.map(p=>p[1]).join(", ")+"]"
  return (server?"async ":"")+"function solve(x"+(annotate?": "+u.type:"")+") {\n  "+(setup?setup.replaceAll("\n","\n  ")+"\n  ":"")+"return "+expr+";\n}"
 }
 const answer=solution(parts)
 const project=k===6||k===7
 const inputs=project?u.inputs:u.inputs.slice(0,3)
 const spec={webTest:{kind,reference:solution(parts,false),inputs,type:u.type,files:server&&j===4}}
 const title=parts.map(p=>p[0]).join(" • ")
 const idea=u.idea,sample=solution([u.parts[[1,0,1,2,2,3,1,2,2,0,0,1][k]]])
 let start=k===0?sample:k===1?solution([u.parts[0]]):k===3?solution(parts.slice().reverse()):""
 if(typed&&k===1){
  const faults=[": string",": ReadonlyArray<{id:number}>",": boolean",": {kind:string}",": string",": readonly [number]",": any",": {name:string}",": unknown",": {qty:number,price:number}"]
  start=answer.replace(": "+u.type,faults[j])
 }
 if(server&&k===1&&j===4)start=answer.replace("appendFileSync","writeFileSync")
 if(server&&k===1&&j===2)start=answer.replace('bus.emit("arrival","Kai");','')
 const trace=server?"Inspect the supplied arguments and file contents before following the calls. Each run starts with a fresh set of files.":typed?"Read the type after x. Check which operations are valid for all values of that type before narrowing it.":"Trace the first input in order. Check the returned value and then confirm that the original array is still intact."
 const topic=tips[kind]+(typed?u.type+".":"")+(setup?"\nInside solve use this setup or equivalent behaviour.\n"+setup:"")+"\nReturn "+(parts.length===1?"the following value":"an array with these values in order")+".\n"+title
 const {prediction,edge}=webRecall(kind,j)
 return {title,topic,answer,start,debug:k===1||k===3,sample,idea,trace,spec,edge,prediction:k===2?prediction:null,l:{lang:typed?"TypeScript":server?"Node.js":"JavaScript",toolbox:kind==="jslibs"}}
}
