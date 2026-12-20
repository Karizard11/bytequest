// Keep the same field name across warm-ups, repairs and the final project.
// The runner reads the fields in contract order, regardless of declaration order.
const mobile=[
 "capacity pairFare fullSales afterOne",
 "parseFailed length fare reservedSales",
 "parsed missing isZero overCapacity",
 "valid belowMinimum full leavesSpace",
 "safeCount amountDue seatsLeft adjusted",
 "revisedSeats addedSeats samePrice revisedSales",
 "validRows firstCount sales rejectedRows",
 "result failed full roomForTwo",
 "capacity fits maxSales usesAll",
 "showError remaining cost roomForTwo"
]
const gate="accepted freeSeats checkpoint rejected"
const borrow="length firstBorrowed total matches"
const parse="parseFailed outOfBounds success freeSeats"
const keys={
 28:[
 "port passengers countJson day","length upper description difference","portJson tripJson unchanged preserved",
 "missing fallback blank cleaned","clamped outside excess remaining","price capacity overLimit revenue",
 "year month day elapsedDays","firstPair tailSum positiveCount largest","negative oversized validTotal allValid","port date status available"],
 29:[
 "host capacity highPort address","pathMatches isPost matches status","okStatus payload missingStatus upperPath",
 "positive fits status remaining","local baseUrl endpoint request","absent blank displayName partyJson",
 "occupied shortage fits bookable","badRequest conflict noContent payload","nonPositive fits exceeds exactFit","matches fits status debit"],
 30:[
 "positive zero passengers oversized","groups firstKey firstSize largestSize","ports distinctPorts upperFirst prefixCount",
 "passengers bookings largest firstGroup","topPort smallest topTwo original","beforeCount nowCount beforeTotal added",
 "matched passengers revenue ports","missing blank firstNote present","positive total nonnegative distinctCount","paying ports largest revenue"],
 31:[
 "trips tickets key unsaved","localCount storedCount added difference","firstSave nextSave tickets pending",
 "reused detached tracked passengers","provider connected stored difference","keyMatches tickets passengers remaining",
 "properties keyColumns migrations guarded","filtered matches passengers removed","conflict attempted passengers version","decision tickets passengers remaining"],
 32:[
 "active capacity reused difference","free fits full capacity","readStatus unknownPath wrongMethod distinctErrors",
 "defaultFree actualFree boundCount invalidStatus","equalFields sameObject free change","original expanded added fits",
 "status created invalid empty","status handled responseFlag clientError","status isJson available fits","valid status remaining booked"],
 35:[
 "noKey managed stored requested","hasKey beforeClear afterClear passengers","entities attributes associated singleKey",
 "beforeFlush flushed managed active","open reused managed party","sharedTrip children passengers remaining",
 "beforeLoad capacity afterLoad extraQueries","rows capacity statements entities","beforeRollback afterRollback reversed active","accept trips tickets passengers"],
 37:[
 "present free revenue roomForTwo","saved live disagree change","matching fits tooSmall multiple",
 "position selected unused first","present free revenue roomForTwo","length updated last sum",
 "index count integer exact","survivors doubled original skipped","doubleCount doubleGap pairCost fits","smallest largest spread sales"],
 38:[
 "flags lowBit saveBit exposed","original peer combined same","initial current changed remaining",gate,gate,
 "free fits acceptsZero acceptsAll",gate,gate,gate,gate],
 39:[
 "start end micros doubled","repeated cached saved work","lastIndex lastValue checksum matches",
 "forward reverse net perItem","millis micros nanos remainder","iterations timed perRun perItem",
 "allocations copied unused saved","recordBytes allBytes columnBytes skipped","median average range squaredDeviation","frameTime headroom onTime maxItems"],
 40:[
 "arrivals fare remaining exceeded","count failed zero unsold","success full hasSpace retry",
 "length tailLength changed tailSum","invalid retained isZero value","original expanded success onlyLarger",
 "perSeat group full unused","processed cancelled skipped cost","cases rejected accepted added","accepted remaining sold sales"],
 41:[
 "success free unsold full","adjusted negative failed free",borrow,"display sentinel success roomForTwo",borrow,
 parse,"accepted dropped first total","unitPrice price full exceeds",parse,"accepted rejected passengers revenue"],
 42:mobile,43:mobile,44:mobile
}
const syntax={
 "C#":["var "," = ",";"],Java:["var "," = ",";"],"C++":["auto "," = ",";"],
 Go:[""," := ",""],Rust:["let "," = ",";"],Swift:["let "," = ",""],
 Kotlin:["val "," = ",""],Dart:["final "," = ",";"]
}
export function reportExercise(c,j,ids,lang,parts,make){
 const [prefix,equals,end]=syntax[lang]
 const names=keys[c.id.slice(6)][j].split(" ")
 const fields=ids.map(i=>"report"+names[i][0].toUpperCase()+names[i].slice(1))
 const declare=(name,expr)=>prefix+name+equals+expr+end
 const program=list=>list.map((id,i)=>declare(fields[i],parts[id][1])).join("\n")
 const instructions=fields.map((name,i)=>name+" — "+parts[ids[i]][0]).join("\n")
 const example=declare("reportTotal","2 + 3")
 const tip="Calculate one named value per line. The game reads the names, so you can declare them in any order. Use the exact names below. For example, "+example+" stores 5 in reportTotal."
 return {program,instructions,fields,tip,example,probe:make([ids[0]])}
}
export function reportProgram(source,lang,fields,print){
 if(!fields)return source
 const lines=source.split(/\r?\n/).map(s=>s.trim()).filter(s=>s&&!s.startsWith("//"))
 // Previously saved printing solutions can still run.
 if(!lines.some(s=>/\breport\w*\s*(?::=|=)/.test(s))&&lines.length)return source
 const [prefix,equals,end]=syntax[lang]
 const re=new RegExp("^"+prefix.replace(" ","\\s+")+"(\\w+)\\s*"+equals.trim()+"\\s*(.+?)"+end+"$")
 const values=new Map()
 for(const line of lines){
  const match=line.match(re)
  if(!match)throw Error("Use one declaration per line, like "+prefix+fields[0]+equals+"2 + 3"+end)
  const [,key,value]=match
  if(!fields.includes(key))throw Error("Unknown name "+key+". Use "+fields.join(", ")+".")
  if(values.has(key))throw Error("Declare "+key+" only once.")
  values.set(key,value)
 }
 return fields.map(key=>{
  if(!values.has(key))throw Error("Add a calculation for "+key+".")
  return print(values.get(key))
 }).join("\n")
}
