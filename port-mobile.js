// The three paths compare the same bad input, valid zero and exact capacity.
// Each language uses its own option types and collection / async primitives.
const inputs=[["3",8,4],["oops",5,2],["0",7,3],["6",6,5],["12",9,2],["7",5,1],["4",8,2]]
const imports={
 Kotlin:`data class Trip(val seats:Int, val fare:Int)
sealed class Outcome { data class Ok(val left:Int):Outcome()
    object Invalid:Outcome() }
suspend fun readSeats(trip:Trip):Int = trip.seats`,
 Swift:`protocol Capacity { var seats: Int { get } }
struct Trip: Capacity { var seats: Int; let fare: Int }
enum Failure: Error { case invalid }
func remaining(_ n: Int, _ trip: Trip) throws -> Int {
    guard (0...trip.seats).contains(n) else { throw Failure.invalid }
    return trip.seats - n
}
func load(_ trip: Trip) async -> Int { trip.seats }`,
 Dart:`class Trip {
  final int seats;
  final int fare;
  const Trip({required this.seats, required this.fare});
}
Future<int> load(Trip trip) async => trip.seats;`
}
function build(lang,j,i){
 const [raw,cap,fare]=inputs[i],n=Number(raw),missing=!Number.isInteger(n),count=missing?-1:n
 const kotlin=lang==="Kotlin",swift=lang==="Swift"
 const q=JSON.stringify(raw)
 const base=kotlin?'val raw = '+q+'\nval trip = Trip('+cap+', '+fare+')':
  swift?'let raw = '+q+'\nlet trip = Trip(seats: '+cap+', fare: '+fare+')':
   'final raw = '+q+';\nconst trip = Trip(fare: '+fare+', seats: '+cap+');'
 const parse=kotlin?"val parsed = raw.toIntOrNull()":swift?"let parsed = Int(raw)":"final parsed = int.tryParse(raw);"
 const binding=kotlin?"val count = parsed ?: -1":swift?"let count = parsed ?? -1":"final count = parsed ?? -1;"
 const rule=kotlin?"val valid = count in 0..trip.seats":swift?"let valid = (0...trip.seats).contains(count)":"final valid = count >= 0 && count <= trip.seats;"
 const valid=count>=0&&count<=cap
 const seats={"trip.seats":cap,"trip.fare":fare}
 const nil=swift?"nil":"null"
 const length=kotlin?"raw.length":swift?"raw.count":"raw.length"
 const basic={...seats,[length]:raw.length}
 const values={...basic,["parsed == "+nil]:missing,count,valid}
 const pre=[base,parse,binding,rule].join("\n")
 const add=(idea,extra,atoms,...parts)=>({idea,setup:pre+"\n"+extra,values:{...values,...atoms},parts})
 if(j===0)return {idea:(kotlin?"A val property has no setter. Read it from the instance that owns it.":swift?"A let binding fixes this value. Reading the stored property does not change it.":"A final binding is assigned once. Named fields keep price and capacity distinct.")+" Compute the full fare from the capacity and unit price.",
  setup:base,values:basic,parts:[["Capacity in seats","trip.seats"],["Fare for two seats","trip.fare * 2"],["Sales at full capacity","trip.seats * trip.fare"],["Capacity after reserving one seat","trip.seats - 1"]]}
 if(j===1){
  const source=kotlin?"val supplied: Int? = raw.toIntOrNull()":swift?"let supplied: Int? = Int(raw)":"final supplied = int.tryParse(raw);"
  const empty="supplied == "+nil
  return {idea:(kotlin?"toIntOrNull() parses integer text or returns null if it fails.":swift?"Int(raw) parses integer text or gives nil when parsing fails.":"int.tryParse(raw) returns an integer or null if parsing fails.")+" Missing input differs from a parsed zero. The route retains capacity when parsing fails.",
   setup:base+"\n"+source,values:{...basic,[empty]:missing},parts:[["Whether parsing failed",empty],["Characters in the input",length],["Fare field of the constructed trip","trip.fare"],["Revenue if one seat is held back","(trip.seats - 1) * trip.fare"]]}
 }
 if(j===2)return {idea:"Read text as an integer before doing arithmetic. Use -1 as a sentinel for failed parsing and check it before billing. A parsed integer may still exceed capacity.",setup:[base,parse,binding].join("\n"),
  values:{...basic,["parsed == "+nil]:missing,count},parts:[["Parsed count or sentinel","count"],["Whether the optional is missing","parsed == "+nil],["Whether the count is exactly zero","count == 0"],["Whether count exceeds capacity","count > trip.seats"]]}
 if(j===3)return add("Both zero and the exact capacity are permitted. A sentinel must fail the lower bound. Compare the combined check with its separate conditions.","",{},
  ["Whether the count satisfies both bounds","valid"],["Whether the lower bound fails","count < 0"],["Whether the trip would be full","count == trip.seats"],["Whether a valid count leaves space","valid && count < trip.seats"])
 const accepted=valid?count:0
 if(j===4)return add("An absent value and a rejected value both need a display fallback. Guard the count before computing cost so the sentinel never becomes a discount.",
  kotlin?"val accepted = parsed?.takeIf { it in 0..trip.seats } ?: 0":swift?"let accepted = valid ? (parsed ?? 0) : 0":"final accepted = valid ? (parsed ?? 0) : 0;",{accepted},
  ["Safe count","accepted"],["Amount due","accepted * trip.fare"],["Seats still free","trip.seats - accepted"],["Whether the safe count differs from the raw count","accepted != count"])
 if(j===5)return add((kotlin?"A data class supports copy with named overrides.":swift?"Copy a struct into a variable before changing a field.":"An immutable model can be revised by constructing a new instance.")+" Keep the original trip for comparison.",
  kotlin?"val revised = trip.copy(seats=trip.seats+2)":swift?"var revised = trip\nrevised.seats += 2":"final revised = Trip(seats: trip.seats+2, fare: trip.fare);",{"revised.seats":cap+2,"revised.fare":fare},
  ["Revised seat count","revised.seats"],["Additional capacity","revised.seats - trip.seats"],["Whether the price stayed the same","trip.fare == revised.fare"],["Potential revenue on the revised trip","revised.seats * revised.fare"])
 if(j===6&&swift)return add("A protocol can expose a read-only property without revealing the implementation. Ask the Capacity value for seats and calculate price from the concrete trip.",
  "let published: any Capacity = trip",{"published.seats":cap},
  ["Advertised capacity","published.seats"],["Whether the published capacity matches","published.seats == trip.seats"],["Half the advertised capacity, rounded down","published.seats / 2"],["Published value at full sales","published.seats * trip.fare"])
 if(j===6){
  const rows=[count,0,cap,cap+1,2].filter(x=>x>=0&&x<=cap)
  const size=kotlin?"clean.size":"clean.length",first=kotlin?"clean.first()":"clean.first"
  return add("Filter invalid records before mapping prices. Preserve order and keep zero, which denotes an empty trip. The collection always includes at least two valid records.",
   kotlin?"val clean = listOf(count,0,trip.seats,trip.seats+1,2).filter { it in 0..trip.seats }\nval sales = clean.map { it * trip.fare }.sum()":"final clean = [count,0,trip.seats,trip.seats+1,2].where((n) => n>=0 && n<=trip.seats).toList();\nfinal sales = clean.map((n)=>n*trip.fare).reduce((a,b)=>a+b);",
   {[size]:rows.length,[first]:rows[0],sales:rows.reduce((a,b)=>a+b)*fare},
   ["Number of valid records",size],["First surviving count",first],["Total sales","sales"],["Number of rejected records","5 - "+size])
 }
 if(j===7&&!kotlin&& !swift||j===8&&(kotlin||swift)){
  return add((kotlin?"Call a suspend function from a coroutine.":swift?"Await the asynchronous capacity lookup.":"Await the Future before reading capacity.")+" The local source returns the published capacity. Make the acceptance decision after the result arrives.",
   kotlin?"val fetched = readSeats(trip)":swift?"let fetched = await load(trip)":"final fetched = await load(trip);",{fetched:cap},
   ["Fetched capacity","fetched"],["Whether it can accept the requested count","count >= 0 && count <= fetched"],["Maximum revenue after loading","fetched * trip.fare"],["Whether the request would use every place","count == fetched"])
 }
 if(j===7)return add((kotlin?"A sealed result makes both success and rejection explicit. Handle each branch with when.":"A throwing function can reject an impossible count. try? converts that failure to an optional.")+" A successful full trip has zero places left. Only failure produces -1.",
  kotlin?"val result:Outcome = if(valid) Outcome.Ok(trip.seats-count) else Outcome.Invalid\nval left = when(result){is Outcome.Ok -> result.left; Outcome.Invalid -> -1}":"let left = (try? remaining(count, trip)) ?? -1",{left:valid?cap-count:-1},
  ["Result or failure sentinel","left"],["Whether the request failed","left < 0"],["Whether the boat is full after success","left == 0"],["Whether a pair could still board","left >= 2"])
 if(j===8)return add("A stream can deliver several values. An await-for loop updates a running total until the stream closes. Distinguish the event count from the sum.",
  "var events=0, total=0;\nawait for(final n in Stream.fromIterable([1,2,valid?count:0])){events++;total+=n;}",{events:3,total:3+accepted},
  ["Number of events consumed","events"],["Total arrivals","total"],["Whole seats per event, rounded down","total ~/ events"],["Whether arrivals exceed capacity","total > trip.seats"])
 return add("Compose the view model only after validating the text. Keep an invalid request distinct from a successful reservation of zero. Recompute prices and remaining seats from the accepted count.",
  kotlin?"val booked = if(valid) count else 0":swift?"let booked = valid ? count : 0":"final booked = valid ? count : 0;",{booked:accepted},
  ["Whether to display an input error","!valid"],["Remaining seats","trip.seats - booked"],["Cost of the accepted booking","booked * trip.fare"],["Whether at least two places remain","trip.seats - booked >= 2"])
}
export const mobile=Object.fromEntries([["Kotlin","kt"],["Swift","swift"],["Dart","dart"]].map(([lang,ext],i)=>["studio"+(42+i),
 {lang,ext,heading:"Build on your computer · "+lang+". In the browser inspect a local Trip(seats, fare) model with a small expression subset.",imports:imports[lang],build:(j,i)=>build(lang,j,i)}]))
