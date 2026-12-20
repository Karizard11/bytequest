import forecasts from "./design-forecasts.json"
import {combinations} from "./workshop-common"

// Each change request adds a behaviour. Earlier rules still have to pass.
// Columns are the name of the input, the starting rule and four independent
// changes in execution order. Fields prefixed with @ read the current result.
const cards={
 arch:[
 ["tickets","price","Calculate the fare at 5 per ticket","x.tickets*5","cap the subtotal at 40","Math.min(@,40)","take off 2 for members if positive","x.member&&@>0?@-2:@","double the current fare at night","x.night?@*2:@","return zero for a cancelled trip","x.cancel?0:@"],
 ["stage","transition","Keep the current stage unless an event applies","x.stage","turn held into paid on payment","x.pay&&@==='held'?'paid':@","turn paid into used on boarding","x.board&&@==='paid'?'used':@","cancel any unused booking on request","x.cancel&&@!=='used'?'void':@","turn an expired hold into void","x.expired&&@==='held'?'void':@"],
 ["kg","shipping","Start at 2 per kg","x.kg*2","charge at least 6","Math.max(6,@)","add 4 overseas","x.abroad?@+4:@","add 8 for express","x.fast?@+8:@","waive all fees for collection","x.pickup?0:@"],
 ["seats","confirm","Return the number of seats requested","x.seats","round negatives up to zero","Math.max(@,0)","limit to the available seats","Math.min(@,x.free)","require a name for any booking","x.name?@:0","hold back the entire request if unpaid","x.paid?@:0"],
 ["name","adapt","Read the client name","x.name","remove outer spaces","@.trim()","use Guest when empty","@||'Guest'","uppercase for the partner API","@.toUpperCase()","hide all names on private accounts","x.private?'***':@"],
 ["times","timeline","Copy the departure times","x.times.slice()","discard times below zero","@.filter(t=>t>=0)","remove repeated times","[...new Set(@)]","sort numerically, earliest first","@.slice().sort((a,b)=>a-b)","return only the first two entries","@.slice(0,2)"],
 ["rows","importRows","Copy the raw rows","x.rows.slice()","trim each row","@.map(s=>s.trim())","discard empty strings","@.filter(Boolean)","discard rows starting with #","@.filter(s=>!s.startsWith('#'))","convert text to lowercase","@.map(s=>s.toLowerCase())"],
 ["percent","approve","Read the requested percent","x.percent","reject negative requests with zero","Math.max(0,@)","cap at 20 without manager approval","x.manager?@:Math.min(@,20)","cap any request at 50","Math.min(@,50)","suspend all discounts during a freeze","x.freeze?0:@"],
 ["free","ledger","Start with free capacity","x.free","release the returned seats","@+x.returns","deduct the reservations","@-x.booked","stop the balance at zero","Math.max(0,@)","never exceed the physical limit of 12","Math.min(12,@)"],
 ["awards","deliver","Copy the award IDs","x.awards.slice()","reject nonpositive IDs","@.filter(n=>n>0)","skip IDs already sent","@.filter(n=>!x.sent.includes(n))","send each ID once","[...new Set(@)]","limit each batch to three","@.slice(0,3)"]
 ],
 solid:[
 ["price","discount","Start at list price","x.price","remove 3 for a member","x.member?@-3:@","halve during a sale, rounding down","x.sale?Math.floor(@/2):@","never charge below zero","Math.max(0,@)","waive for invited guests","x.guest?0:@"],
 ["name","receipt","Read the customer name","x.name","trim the name","@.trim()","use Anonymous for empty text","@||'Anonymous'","append a space and the currency code","@+' '+x.currency","prefix a refunded receipt with VOID and a space","x.void?'VOID '+@:@"],
 ["qty","quantity","Read the requested quantity","x.qty","round down fractional amounts","Math.floor(@)","convert negatives to zero","Math.max(0,@)","cap at stock on hand","Math.min(@,x.stock)","reject all quantities if the shop is closed","x.closed?0:@"],
 ["km","dispatch","Charge 2 per kilometre","x.km*2","use a minimum of 5","Math.max(5,@)","add 6 for overnight","x.fast?@+6:@","subtract 2 for a subscription","x.sub?@-2:@","charge zero for a local pickup","x.pickup?0:@"],
 ["rules","register","Copy the rule names","x.rules.slice()","remove empty names","@.filter(Boolean)","normalize to lowercase","@.map(s=>s.toLowerCase())","keep the first copy of each rule","[...new Set(@)]","apply the requested rule limit","@.slice(0,x.limit)"],
 ["value","substitute","Use the supplied value","x.value","replace null with 0","@??0","double a premium score","x.premium?@*2:@","never exceed 20","Math.min(20,@)","block suspended accounts with zero","x.blocked?0:@"],
 ["items","catalog","Copy the product list","x.items.slice()","hide archived names","@.filter(s=>!x.hidden.includes(s))","sort by ordinary string order","@.slice().sort()","take the first two","@.slice(0,2)","prepend the label Item and a space to each","@.map(s=>'Item '+s)"],
 ["channels","notify","Copy the destinations","x.channels.slice()","omit sms without consent","@.filter(s=>x.consent||s!=='sms')","discard offline ports","@.filter(s=>!x.down.includes(s))","contact each destination once","[...new Set(@)]","drop the list if muted","x.muted?[]:@"],
 ["keys","replay","Copy booking keys","x.keys.slice()","drop empty keys","@.filter(Boolean)","skip processed keys","@.filter(k=>!x.done.includes(k))","keep only the first occurrence","[...new Set(@)]","suspend all processing on hold","x.hold?[]:@"],
 ["points","grant","Read earned points","x.points","add the participation bonus of 3","@+3","double on a streak","x.streak?@*2:@","cap at 25","Math.min(@,25)","a duplicate event awards zero","x.seen?0:@"]
 ],
 patterns:[
 ["units","strategy","Charge 3 per unit","x.units*3","charge 2 per unit for bulk","x.bulk?x.units*2:@","add insurance of 5","x.insured?@+5:@","add 4 for priority","x.fast?@+4:@","waive the total for a replacement","x.replace?0:@"],
 ["history","undo","Copy the log","x.history.slice()","append the new event","@.concat(x.event)","undo the last entry when requested","x.undo?@.slice(0,-1):@","limit history to its last three entries","@.slice(-3)","discard all entries on clear","x.clear?[]:@"],
 ["units","order","Read the requested units","x.units","reserve only available units","Math.min(@,x.stock)","do not reserve for unpaid orders","x.paid?@:0","require positive units","Math.max(0,@)","return zero if already sent","x.sent?0:@"],
 ["tone","theme","Read the base tone","x.tone","override with night in dark mode","x.dark?'night':@","append -large when requested","x.large?@+'-large':@","prefix hc- in contrast mode","x.contrast?'hc-'+@:@","force plain for print","x.print?'plain':@"],
 ["ids","assets","Copy the asset IDs","x.ids.slice()","discard null IDs","@.filter(v=>v!==null)","deduplicate in insertion order","[...new Set(@)]","skip cached IDs","@.filter(v=>!x.cached.includes(v))","limit to the first two","@.slice(0,2)"],
 ["nodes","composite","Copy the node list","x.nodes.slice()","expand one level of nesting","@.flat()","remove hidden labels","@.filter(v=>v!=='hidden')","remove null values","@.filter(v=>v!==null)","reverse the draw order","@.slice().reverse()"],
 ["cost","refund","Start at purchase cost","x.cost","take off a 2 unit return fee","@-2","round refunds up to zero","Math.max(0,@)","deny requests after 30 days","x.days>30?0:@","deny already refunded claims","x.paid?0:@"],
 ["panels","snapshot","Copy open panels","x.panels.slice()","append the selected panel","@.concat(x.next)","go back one on a back event","x.back?@.slice(0,-1):@","keep the last two states","@.slice(-2)","a home event resets to just Home","x.home?['Home']:@"],
 ["approved","eligible","Start with the approval flag","x.approved","require positive stock","@&&x.stock>0","require payment","@&&x.paid","block duplicate orders","@&&!x.seen","allow a manager override at the end","@||Boolean(x.manager)"],
 ["versions","versions","Copy the version numbers","x.versions.slice()","discard versions above the restore point","@.filter(n=>n<=x.limit)","append the incoming version","@.concat(x.next)","remove duplicates","[...new Set(@)]","keep the last three versions","@.slice(-3)"]
 ]
}

const inputs={
 arch:[
 [{tickets:0},{tickets:3,member:true},{tickets:10,night:true},{tickets:12,member:true,night:true,cancel:true}],
 [{stage:"held",pay:true,board:true},{stage:"paid",board:true,cancel:true},{stage:"held",expired:true},{stage:"paid",cancel:true}],
 [{kg:0,abroad:true},{kg:2,fast:true},{kg:5,pickup:true},{kg:6,abroad:true,fast:true}],
 [{seats:3,free:2,name:"Jo",paid:true},{seats:-3,free:4,name:"Li",paid:true},{seats:2,free:3,name:"",paid:true},{seats:3,free:5,name:"Bo",paid:false}],
 [{name:" Jo "},{name:""},{name:"  "},{name:"Li",private:true}],
 [[10,2,10,-1],[],[4,4,9,0],[-1,2,-2,0]].map(times=>({times})),
 [["","#old"," A "],["  "," #test","Jo"],[],[" B","LI","","#"]].map(rows=>({rows})),
 [{percent:-3},{percent:24},{percent:70,manager:true},{percent:8,freeze:true}],
 [{free:0,returns:2,booked:3},{free:12,returns:3,booked:0},{free:4,returns:0,booked:2},{free:3,returns:9,booked:6},{free:15,returns:0,booked:4}],
 [[1,0,1,4,3,6,7],[],[-2,1,5,5],[4,2,9,8,3]].map(awards=>({awards,sent:[2,4]}))
 ],
 solid:[
 [{price:1,member:true},{price:13,member:true,sale:true},{price:10,guest:true},{price:3,sale:true}],
 [{name:" Li ",currency:"EUR"},{name:"",currency:"USD"},{name:" R ",currency:"ZAR",void:true},{name:"  ",currency:"GBP"}],
 [{qty:-1,stock:2},{qty:2.5,stock:4},{qty:9,stock:7},{qty:3,stock:4,closed:true}],
 [{km:0,sub:true},{km:1,fast:true},{km:10,fast:true,sub:true},{km:8,pickup:true}],
 [["","A","a","b","c"],[],["b","b","a"],["AA","C","b"]].map(rules=>({rules,limit:2})),
 [{value:null},{value:14,premium:true},{value:3,premium:true},{value:25,blocked:true}],
 [["z","a","d","c"],[],["d","d","a"],["x","b","a"]].map(items=>({items,hidden:["d"]})),
 [["sms","mail","mail","push"],["mail","sms"],[],["push","sms"]].map((channels,i)=>({channels,down:["push"],consent:i===1,muted:i===3})),
 [["a","a","","b"],["b","c"],[],["a","d"]].map((keys,i)=>({keys,done:["b"],hold:i===3})),
 [{points:1,streak:true},{points:23},{points:6,seen:true},{points:30,streak:true}]
 ],
 patterns:[
 [{units:2,bulk:true},{units:3,insured:true},{units:11,fast:true},{units:6,bulk:true,replace:true}],
 [[1,2,3,4],[],[2,4],[1,2]].map((history,i)=>({history,event:5,undo:i===2,clear:i===3})),
 [{units:2,stock:1,paid:true},{units:4,stock:4},{units:-1,stock:2,paid:true},{units:1,stock:5,paid:true,sent:true}],
 [{tone:"sand",dark:true},{tone:"sky",large:true},{tone:"sea",contrast:true},{tone:"ice",dark:true,large:true,print:true}],
 [[null,2,3,3,5,7],[],[2,2],[0,null,1,2]].map(ids=>({ids,cached:[2]})),
 [["a",["b",null],"hidden"],["hidden",null],[],[["hidden","a"],"b"]].map(nodes=>({nodes})),
 [{cost:1,days:30},{cost:8,days:31},{cost:6,days:9,paid:true},{cost:9,days:1}],
 [["A","B","C"],[],["D","E"],["F"]].map((panels,i)=>({panels,next:"Map",back:i===2,home:i===3})),
 [{approved:true,stock:0,paid:true},{approved:true,stock:2,paid:false},{approved:true,stock:4,paid:true,seen:true},{approved:false,manager:true,stock:2,paid:true},{approved:true,stock:1,paid:true}],
 [[1,2,2,4,5],[],[0,1,2],[4,3,7,8]].map(versions=>({versions,limit:4,next:3}))
 ]
}
const focus={
 arch:[
 "Separate the base price from later adjustments. Round or cap at the specified step, since order changes a bill.",
 "A transition reads the current stage. If a payment is followed by boarding in one call, boarding sees the paid stage.",
 "Keep delivery options in the quote layer. Collection overrides all earlier fees.",
 "Treat validation and reservation as separate decisions. An unpaid request can be valid and still reserve nothing.",
 "An adapter translates external data at the boundary. Downstream code should receive one agreed name format.",
 "A history belongs to the caller. Sort a copy with a numeric comparator so 10 follows 2.",
 "An import pipeline processes rows in order. Trimming before filtering can expose a hidden comment.",
 "A manager can override one limit while an absolute ceiling still protects the account.",
 "Reconcile releases before subtracting bookings. Clamping too early can throw away capacity.",
 "Batch size applies to actual deliveries. Ignore old and duplicate events before counting the current batch."
 ],
 solid:[
 "Separate a discount rule from the checkout that calls it. A new discount should not duplicate the whole pricing function.",
 "Formatting has one responsibility. Keep the underlying transaction unchanged while presenting a refund.",
 "Validate incoming quantities once at the boundary so other components can rely on the result.",
 "Extend the shipping policy by adding a step. The dispatcher must still work with the original inputs.",
 "Register policies by normalized names. Case variants may represent the same behaviour.",
 "A substitute must preserve the contract on null, zero and ordinary inputs. Test every one.",
 "A reader only needs a projection. Giving it a copy prevents sorting from mutating shared state.",
 "Decide who receives a message separately from how a transport sends it. The result here is a delivery plan.",
 "A retry can repeat an earlier order. The dispatch list must respect prior work and duplicates within this batch.",
 "Separate scoring from delivery. Replayed events must respect the same no-duplicate contract even on a streak."
 ],
 patterns:[
 "A strategy can replace the pricing calculation. Decorators add costs after the chosen strategy runs.",
 "An undo command applies to the latest action. Preserve the old history for callers that still need it.",
 "A facade can present one order decision while hiding multiple checks. The order of checks is part of that contract.",
 "A theme factory turns a small group of options into a consistent style name. Print mode can override the composition.",
 "An asset registry avoids loading the same resource twice. Keys can include zero, so filter null explicitly.",
 "A composite stores both leaves and groups. Expanding a single level changes which labels are visible to later filters.",
 "A returns pipeline combines adjustments with vetoes. A refusal should survive later processing.",
 "An undo history needs snapshots. Shared arrays would let a later edit rewrite an earlier state.",
 "Combine independent predicates. The final override has a different effect from the earlier requirements.",
 "A restore point discards newer versions. An incoming edit creates a new branch from that state."
 ]
}
export function changeExercise(id,j,k){
 const [field,fn,goal,base,...rules]=cards[id][j]
 const chosen=(k===6?[0,1,2,3]:k===7?[0,2,3]:combinations[k]).slice().sort()
 const records=inputs[id][j]
 const idea=focus[id][j]
 const describe=ids=>ids.map(i=>rules[i*2]).join(", then ")
 const program=ids=>{
  const steps=ids.map(i=>"  value = "+rules[2*i+1].replaceAll("@","value")+";")
  return ["function "+fn+"(x) {","  let value = "+base+";",...steps,"  return value;","}","function solve(x) {","  return "+fn+"(x);","}"].join("\n")
 }
 const answer=program(chosen)
 const start=k===0?program([]):k===1?program([0]):k===3?program([1]):k===4?program([]):""
 // Contrast the base rule with a composition whose second step matters.
 const payment=id==="arch"&&j===1&&k===4
 const duplicate=id==="patterns"&&j===8&&k===4
 const sample=program(payment?[0,1]:duplicate?[1,2]:k<2?[]:k===6?[1,2]:[0])
 const note=goal+". In this order, "+describe(chosen)+"."
 const topic="Write solve(x) in JavaScript. Keep the rule in a separate function "+fn+"(x). Call that function from solve. Preserve the input. "+note+" An omitted flag means false."
 const check=forecasts[id][j][2][k-1]
 const decision=check?[
  fn+" · "+note+" What should the revised policy return for "+JSON.stringify(records[check[0]])+"?",
  check[1],check[2],check[3]??(Number.isFinite(Number(check[1]))?String(Number(check[1])+1)===check[2]?String(Number(check[1])-1):String(Number(check[1])+1):"undefined"),idea
 ]:null
 const title=["Extend the rule","Replace a stale rule","Add a new policy","Restore the earlier requirement","Introduce the final override","Combine two changes","Accept the full change request","Retire the second policy","Combine the first and final rules"][k]
 const trace="Start at x."+field+". Track value after each line. Retest an ordinary input and one that activates the new rule."
 const row=records[duplicate?2:k%records.length]
 const prediction=k>=6?null:[sample+"\nWhat does solve("+JSON.stringify(row)+") return? Use compact JSON, including quotes around text.",forecasts[id][j][0][k],
  payment?"The boarding check reads the updated stage, so a single call can move the booking twice.":
  duplicate?"An order can be approved and paid yet still fail the duplicate check. Follow the last assignment.":trace]
 const [example,correct,other,third]=forecasts[id][j][1]
 const edge=[fn+" · Apply the full policy to "+JSON.stringify(records[example])+". What is returned?",correct,other,third??String(Number(correct)+2),idea]
 return {title,idea,decision,answer,topic,sample,trace,start,prediction,edge,debug:k===1||k===3,l:{lang:"JavaScript"},
  spec:{webTest:{kind:"change",fn,inputs:records,reference:answer,baseline:start||sample}}}
}
