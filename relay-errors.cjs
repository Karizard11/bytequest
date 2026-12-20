// Test-only single mistakes. Keep both output statements and valid syntax,
// so a failure must come from a value check rather than the line count.
const mobile=[
 [" - 2"," - 1"],["!(","("],["== 0","<= 0"],["valid && ",""],
 ["valid && ",""],["< revised.seats","<= revised.seats"],["sales -","sales +"],
 ["left >= 0 && ",""],["count >= 0 && ",""],["booked > 0","booked >= 0"]
]
const mistakes={
 studio28:[
  [">= limit","> limit"],["ToUpperInvariant()","Trim()"],["Serialize(trip.Port.ToUpperInvariant())","Serialize(trip.Port)"],
  [".Trim().Length",".Length"],["Math.Abs(","("],["config.Capacity - Math.Clamp","0 + Math.Clamp"],
  ["02-29","02-28"],["Take(3)","Take(2)"],["n>=0","n>0"],["Aboard>limit","Aboard>=limit"]
 ],
 studio29:[
  ["<= 8005","< 8005"],["ToUpperInvariant()","Trim()"],["free -","free +"],["== free","< free"],
  ["127.0.0.1","localhost"],[".Trim().Length",".Length"],["Party < free","Party <= free"],
  ["Party>free","Party>=free"],["n<=free","n<free"],["Party<=free","Party<free"]
 ],
 studio30:[
  [">=2",">2"],["Last()","First()"],[".Distinct()",""],["Skip(1)","Skip(2)"],["Skip(1)","Skip(0)"],
  ["snapshot.Select","snapshot.Take(2).Select"],["f.Price+1","f.Price"],[".Trim().Length",".Length"],
  [".Distinct()",""],["People>=2","People>2"]
 ],
 studio31:[
  ["Party > 0","Party >= 0"],["Local.Count","Count()"],["written + second","second + second"],
  ["!ReferenceEquals","ReferenceEquals"],["db.Tickets","other.Tickets"],[" + 1"," + 3"],
  [" - key."," + key."],[" + query.Count()"," + db.Tickets.Count()"],[" - attempted"," - ticket.Party"],
  [" - used"," - ticket.Party"]
 ],
 studio32:[
  ["bean.seats() -","capacity.seats() -"],["body.fits() && ",""],["n <","n <="],["!body.fits","body.fits"],
  ["copy.equals(body)","copy == body"],["other.free() -","body.free() -"],["&& !(","&& ("],
  ["== 409","== 400"],["free() > 0","free() >= 0"],[" - remaining"," - n"]
 ],
 studio35:[
  ["party > 0","party >= 0"],["ticket == same","ticket == copy"],["getAttributes().size()","getAttributes().size() + 1"],
  ["party < trip","party <= trip"],["next.contains(found)","next.contains(ticket)"],[" + count(session)"," + 1"],
  ["isInitialized(row.trip)","isInitialized(row.trip) == false"],["party * 2","party * 1"],
  ["!tx.","tx."],["count(next) * ",""]
 ],
 studio37:[
  ["free.has_value() && ",""],["!live","live"],["matches * 2","matches * 1"],["picked >","picked >="],
  ["/ 3","/ 2"],["tail.front() -","limit -"],["display >","display >="],["total - seen","total - 1"],
  ["twice(n)","n"],["sum - extremes.min","sum - extremes.max"]
 ],
 studio38:[
  ["flags / 2 % 2 == 1 && ",""],["capacity * 2","capacity"],["light() && ",""],[" - start"," - party"],
  [" - saved"," - start"],["canBoard(party,left) && ",""],["events * party","events + party"],
  [" < saved"," <= saved"],[" - 1"," + 1"],["4 - events","3 - events"]
 ],
 studio39:[
  ["30 -","30 +"],["repeat - cached","cached - repeat"],["count * cost","(count - 1) * cost"],
  [" - overhead"," - 2 * overhead"],["25000","25"],["elapsed / runs","elapsed / (runs + warmup)"],
  ["slots -","alloc -"],["2 * bytes","1 * bytes"],["high * 2","high * 3"],["2 * budget","budget"]
 ],
 studio40:[
  [" + 2"," + 1"],["left / 2","left % 2"],["err == nil && ",""],["a[1]","limit"],["(n + 1)","n"],
  ["more *","left *"],[" + service.Price(1)",""],["limit - processed","processed"],["failed * 2","failed * 1"],[" + served"," + 3"]
 ],
 studio41:[
  ["result.is_ok() && ",""],[" * rate"," + rate"],["view[1] - view[0]","view[0] - view[1]"],
  ["shown >= 0 && ",""],["view[1]","view[0]"],["(-1) + 1","(-1) + 0"],["total -","total +"],
  [" - tariff.cost(1)",""],["(-1) - 1","(-1) + 1"],[" + good"," + 4"]
 ],
 studio42:mobile,
 studio43:mobile.map((x,i)=>i===6?[" - 1"," + 1"]:x),
 studio44:mobile.map((x,i)=>i===7?mobile[8]:i===8?["total *","events *"]:x),
 studio45:[
  ["strtoupper","strtolower"],["=== null","== null"],["=== false","== false"],[" - $limit"," + $limit"],
  ["=== 0","== 0"],["<= $limit","< $limit"],["$next->capacity -","$trip->capacity -"],
  [" * 4"," * 3"],["> 0",">= 0"],["=== null","== null"]
 ]
}
exports.nearMiss=(id,j,answer)=>{
 if(!id.startsWith("studio")){
  // Include equality on one strict boundary, or drop it from an inclusive one.
  const changed=answer.replace(/>=|<=|==|(?<!<)<(?!<)|>/,op=>({">=":">","<=":"<","==":"!=",">":">=","<":"<="})[op])
  if(answer===changed)throw Error("No boundary in "+id)
  return id==="lua"?changed.replace("!=","~="):changed
 }
 const [from,to]=mistakes[id][j]
 const wrong=answer.replace(from,to)
 if(wrong===answer)throw Error("Missing mistake in "+id+" chapter "+(j+1))
 return wrong
}

const revisionErrors={
 ts:[
  ["x-3","x+3"],[">=5",">5"],["x.trim()","x"],["x.points*2","x.points"],
  [":null",":0"],["-x[1]","x[1]"],["x.trim()","x"],["??5","||5"],["!x[k]","x[k]"],["Math.min","Math.max"]
 ],
 studio14:[
  ["===best","!==best"],["if(id===x.cancel)return","if(id===-1)return"],["id!==x.cancel","id!==-1"],
  ["id!==x.cancel","id!==-1"],["idle+end-d","idle+end"],["i+x.limit","i+x.limit+1"],
  ["indexOf","lastIndexOf"],['r.status==="fulfilled"?r.value:0','r.status==="fulfilled"?r.value:1'],
  ["!==value","===value"],["run.id!==x.fail","run.id!==-1"]
 ]
}
exports.revisionMiss=(id,j,answer)=>{
 const [before,after]=revisionErrors[id]?.[j]||
  (id==="systems"?[/x\.(workers|queue) \+ \d/,"x.$1"]:
   id==="game"?["s.energy = ","s.energy += "]:["...x, ...x.proposal","...x.proposal, ...x"])
 const wrong=answer.replace(before,after)
 if(wrong===answer)throw Error("Missing revision mistake "+id+" "+j)
 return wrong
}
