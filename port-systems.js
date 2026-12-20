// Explicit, reproducible datasets avoid wall-clock timing and nondeterministic
// scheduling in the browser. Native projects exercise the language primitives.
const data=[[3,8,2],[8,8,1],[9,6,4],[0,5,3],[5,7,3],[4,8,2],[7,8,1]]
const rows=(idea,setup,values,...parts)=>({idea,setup,values,parts})
const CPP=`#include <algorithm>
#include <array>
#include <chrono>
#include <concepts>
#include <iostream>
#include <numeric>
#include <optional>
#include <ranges>
#include <span>
#include <variant>
#include <vector>
template<std::integral T> T twice(T n){return n+n;}
struct Gate { int occupied; int limit;
 bool admit(int n){if(n<=0||occupied+n>limit)return false;occupied+=n;return true;}
};`
function modern(j,i){
 const [n,cap,price]=data[i],values=[n,cap,price],fits=n<=cap
 const intro=`int n = ${n}, limit = ${cap}, price = ${price};
std::array<int,3> seats{n,limit,price};`
 const lab=(idea,extra,v,...parts)=>rows(idea,intro+"\n"+extra,{n,limit:cap,price,...v},...parts)
 if(j===0||j===4){
  const absent=j===4?n>=cap:!fits
  return lab(j===0?"Use optional for a possibly missing result. A remaining count of zero is a real value. value_or supplies a default only when there is no value.":"When listing available departures, exclude full and overbooked trips. A different fallback can identify an unavailable route.",
   'std::optional<int> free = n '+(j===4?'<':'<=')+' limit ? std::optional<int>{limit-n} : std::nullopt;',
   {"free.has_value()":!absent,"free.value_or(-1)":absent?-1:cap-n,"free.value_or(0)":absent?0:cap-n},
   ["Whether a result exists","free.has_value()"],["Free places or minus one","free.value_or(-1)"],["Revenue on available places, zero when absent","free.value_or(0) * price"],["Whether at least two places are offered","free.value_or(0) >= 2"])
 }
 if(j===1)return lab("Capture by value saves the original threshold. A reference capture sees a later change. Both functions receive the same input.",
  "auto original=[limit](int x){return x<=limit;};\nauto live=[&limit](int x){return x<=limit;};\nlimit-=price;",
  {limit:cap-price,"original(n)":fits,"live(n)":n<=cap-price,"seats[1]":cap},
  ["Result of the saved predicate","original(n)"],["Result of the live predicate","live(n)"],["Whether the predicates disagree","original(n) != live(n)"],["Change in the threshold as a positive number","seats[1] - limit"])
 if(j===2)return lab("any_of stops after finding one match. count_if scans the full range. Here the party needs limit seats in a single departure.",
  "auto fits=[limit](int x){return x>=limit;};\nint matches=std::ranges::count_if(seats,fits);\nbool found=std::ranges::any_of(seats,fits);",
  {matches:values.filter(v=>v>=cap).length,found:true,"seats.size()":3},
  ["Number of fitting trips","matches"],["Whether a trip fits","found"],["Trips too small","seats.size() - matches"],["Whether there is more than one option","matches > 1"])
 if(j===3)return lab("find_if preserves the first suitable departure. Compare the iterator with end before dereferencing it. The index records how many earlier trips were skipped.",
  "auto it=std::ranges::find_if(seats,[limit](int x){return x>=limit;});\nint index=int(it-seats.begin());\nint picked=it==seats.end()?-1:*it;",
  {index:n>=cap?0:1,picked:Math.max(n,cap)},
  ["Zero-based position","index"],["Selected count","picked"],["Unused capacity on that trip","picked - limit"],["Whether the first departure was skipped","index > 0"])
 if(j===5)return lab("A span borrows storage. subspan(1) skips the first item. On the remaining view, front() and back() read the first and last items and size() counts them. Changes to the array stay visible while it lives.",
 "std::span<int> all{seats};\nauto tail=all.subspan(1);\nseats[1]+=price;",
 {"tail.front()":cap+price,"tail.back()":price,"tail.size()":2,"all.front()":n},
 ["Size of the borrowed tail","tail.size()"],["Updated first value of the tail","tail.front()"],["Last value of the view","tail.back()"],["Sum of all three values","all.front() + tail.front() + tail.back()"])
 if(j===6)return lab("A variant has one active alternative. Check its index or use a visitor. Index zero is the count and index one is the failure flag.",
 "std::variant<int,bool> result{n};\nif(n>limit)result=false;\nint display=std::holds_alternative<int>(result)?std::get<int>(result):-1;",
 {"result.index()":fits?0:1,display:fits?n:-1},
 ["Active alternative index","result.index()"],["Count or error sentinel","display"],["Whether an integer is stored","result.index() == 0"],["Whether the display is exactly zero","display == 0"])
 if(j===7)return lab("A range view is lazy. Build the view, modify the owner, then iterate. Only positive values reach the doubling transform.",
 "auto selected=seats | std::views::filter([](int x){return x>0;}) | std::views::transform([](int x){return x*2;});\nseats[2]++;\nint total=0, seen=0; for(int x:selected){total+=x;seen++;}",
 {total:(n+cap+price+1)*2,seen:n?3:2},
 ["Number of surviving values","seen"],["Sum after doubling","total"],["Sum before doubling","total / 2"],["Number skipped","3 - seen"])
 if(j===8)return lab("The helper template accepts integral arguments. Check its result on a variable and on a difference before using it in a price calculation.",
 "int difference=limit-n;",{"twice(n)":2*n,"twice(difference)":2*(cap-n),"twice(price)":2*price},
 ["Double the count with twice","twice(n)"],["Twice the signed gap","twice(difference)"],["Cost of two tickets","twice(price)"],["Whether a doubled group fits","twice(n) <= limit"])
 const total=n+cap+price
 return lab("Summarize a borrowed range without sorting its owner. The minimum and maximum are values. Compare their spread and retain the aggregate for reporting.",
 "std::span<const int> view{seats};\nauto extremes=std::ranges::minmax(view);\nint sum=std::accumulate(view.begin(),view.end(),0);",
 {sum:total,"extremes.min":Math.min(n,price),"extremes.max":Math.max(cap,n)},
 ["Smallest trip","extremes.min"],["Largest trip","extremes.max"],["Spread","extremes.max - extremes.min"],["Total potential sales","sum * price"])
}
function gate(j,i){
 const [n,cap,party]=data[i],initial=Math.min(n,cap),fits=initial+party<=cap
 const base=`int start=${initial}, capacity=${cap}, party=${party};
Gate gate{start,capacity};`
 const lab=(idea,setup,extra,...parts)=>rows(idea,base+"\n"+setup,{start:initial,capacity:cap,party,...extra},...parts)
 if(j===0)return lab("In an Unreal header UHT reads reflected metadata. In this portable model a bit mask represents editor visibility, save eligibility and command exposure with weights 1, 2 and 4.",
 "int flags=1+(start>0?2:0)+(start<capacity?4:0);",{flags:1+(initial?2:0)+(initial<cap?4:0)},
 ["Raw flags","flags"],["Whether the lowest bit is set","flags % 2 == 1"],["Save bit as zero or one","flags / 2 % 2"],["Whether command exposure is set","flags >= 4"])
 if(j===1)return lab("Actors have identities and independent state. Copying this portable Gate value creates independent data. Unreal actor instances are spawned through the engine.",
 "Gate peer{0,capacity};\npeer.admit(party);",{"peer.occupied":party,"gate.occupied":initial},
 ["Original occupancy","gate.occupied"],["Peer occupancy","peer.occupied"],["Combined occupancy","gate.occupied + peer.occupied"],["Whether both gates match","gate.occupied == peer.occupied"])
 if(j===2)return lab("A component should be initialized with its actor and reflect later changes. Here a lamp reports remaining capacity rather than storing a second seat count.",
 "auto light=[&](){return gate.occupied<gate.limit;};\nbool before=light();\ngate.admit(party);",
 {before:initial<cap,"light()":initial+(fits?party:0)<cap,"gate.occupied":initial+(fits?party:0)},
 ["Initial lamp state","before"],["Current lamp state","light()"],["Whether the lamp changed","before != light()"],["Free seats after the call","capacity - gate.occupied"])
 if(j===5)return lab("An engine-independent rule is easier to test. Compute eligibility without mutating the actor and include the exact capacity in the valid interval.",
 "auto canBoard=[](int n,int left){return n>0&&n<=left;};\nint left=capacity-start;",
 {left:cap-initial,"canBoard(party,left)":fits,"canBoard(0,left)":false,"canBoard(left,left)":cap>initial},
 ["Free count","left"],["Whether this party fits","canBoard(party,left)"],["Whether a zero party fits","canBoard(0,left)"],["Whether all free seats can be taken in one valid request","canBoard(left,left)"])
 const rule=[
 "","","","An exposed command can fail. Use its result instead of assuming the request changed occupancy.",
 "A full gate must reject a party without changing the count. Repeat the same request to test the boundary.","",
 "Only successful transitions should emit events. Count callbacks after a burst. Blueprint dispatch is represented by a local counter.",
 "A restart restores the initial count. Keep an event history across the reset, but discard previous occupancy changes.",
 "A checkpoint copies the occupancy at a known tick. Loading restores that value without replaying the command.",
 "Combine the rule, accepted events and a saved state. A rejected command must leave both the gate and event count untouched."
 ][j]
 const attempts=[0,0,0,1,2,0,3,2,3,4][j]
 const reset=j===7?"gate.occupied=start;":j===8?"gate.occupied=saved;":""
 let occupied=initial,events=0,saved=initial
 for(let a=0;a<attempts;a++){
  if(occupied+party<=cap){occupied+=party;events++}
  if(a===0)saved=occupied
 }
 if(j===7)occupied=initial
 if(j===8)occupied=saved
 return lab(rule,`int events=0, saved=start;
for(int tick=0;tick<${attempts};++tick){
  if(gate.admit(party))events++;
  if(tick==0)saved=gate.occupied;
}
${reset}`,{events,saved,"gate.occupied":occupied},
 ["Accepted commands","events"],["Free seats now","capacity - gate.occupied"],["Count at the first checkpoint","saved"],["Rejected commands",attempts+" - events"])
}


function timing(j,i){
 const [n,cap,price]=data[i],count=n+4,begin=1000+100*i,elapsed=count*price+cap
 const basic=`int count=${count}, cost=${price}, overhead=${cap};`
 const lab=(idea,setup,extra,...parts)=>rows(idea,basic+"\n"+setup,{count,cost:price,overhead:cap,...extra},...parts)
 if([0,3,4].includes(j)){
  const factor=j===4?1000:1
  return lab(["A duration measures an interval, not an absolute timestamp. Use fixed microsecond readings here so every run is reproducible.","","","Subtract the earlier tick from the later one. Remove setup overhead only if both measurements include the same setup.","A millisecond is 1,000 microseconds. Integer conversions discard the fractional part. Keep the remainder when reporting short frames."][j],
   `using namespace std::chrono;
microseconds start{${begin}}, stop{${begin+elapsed*factor}};
auto elapsed=stop-start;
auto ms=duration_cast<milliseconds>(elapsed);`,
   {"start.count()":begin,"stop.count()":begin+elapsed*factor,"elapsed.count()":elapsed*factor,"ms.count()":Math.floor(elapsed*factor/1000)},
   ...(j===0?[["Start reading","start.count()"],["End reading","stop.count()"],["Duration in microseconds","elapsed.count()"],["Sum of two identical durations","elapsed.count() * 2"]]:
   j===3?[["Forward interval","stop.count() - start.count()"],["Reverse interval","start.count() - stop.count()"],["Net interval","elapsed.count() - overhead"],["Whole microseconds per item after overhead","(elapsed.count() - overhead) / count"]]:
   [["Whole milliseconds","ms.count()"],["Microseconds","elapsed.count()"],["Nanoseconds","elapsed.count() * 1000"],["Microseconds left after conversion","elapsed.count() % 1000"]]))
 }
 if(j===1||j===6){
  let moves=0,alloc=0,size=0
  for(let x=0;x<count;x++)if(x===size){moves+=size;size=size?size*2:1;alloc++}
  return lab(j===1?"Compare doing a lookup once with repeating it for each item. Keep the useful work constant.":"Model a buffer that doubles at capacity. Count both allocations and copied elements. This is a specified model, not a guaranteed vector growth rule.",
  j===1?"int repeat=count*(cost+overhead);\nint cached=overhead+count*cost;":
  "int slots=0, alloc=0, copied=0;\nfor(int i=0;i<count;i++)if(i==slots){copied+=slots;slots=slots?slots*2:1;alloc++;}",
  j===1?{repeat:count*(price+cap),cached:elapsed}:{slots:size,alloc,copied:moves},
  ...(j===1?[["Repeated lookup cost","repeat"],["Cached lookup cost","cached"],["Units saved","repeat - cached"],["Work excluding setup","cached - overhead"]]:
   [["Allocation count","alloc"],["Elements copied","copied"],["Unused slots","slots - count"],["Allocations saved by reserving once","alloc - 1"]]))
 }
 if(j===2)return lab("Keep a checksum visible so removing the loop would change the program. Check the same workload before comparing timings.",
 "int checksum=0;\nfor(int i=0;i<count;i++)checksum+=i*cost;",{checksum:count*(count-1)/2*price},
 ["Last index","count - 1"],["Last contribution","(count - 1) * cost"],["Checksum","checksum"],["Whether it matches the arithmetic series","checksum == count * (count - 1) / 2 * cost"])
 if(j===5)return lab("Measure several repetitions after warming up. Compare like-for-like totals by excluding warmup samples and accounting for iterations.",
 "int warmup=2, runs=5;\nint elapsed=runs*(overhead+cost*count);",{warmup:2,runs:5,elapsed:5*elapsed},
 ["Iterations including warmup","(warmup + runs) * count"],["Timed iterations","runs * count"],["Time per timed run","elapsed / runs"],["Net time per item","(elapsed / runs - overhead) / count"])
 if(j===7)return lab("Compare array-of-structures and structure-of-arrays for a scan using one field. This byte model assumes four bytes per field and ignores padding and caching.",
 "int fields=cost+2, bytes=4;",{fields:price+2,bytes:4},
 ["Bytes in one full record","fields * bytes"],["All record bytes","fields * bytes * count"],["Bytes in a single column","bytes * count"],["Bytes skipped by reading a single column","(fields - 1) * bytes * count"])
 if(j===8)return lab("One slow sample can shift the mean. Inspect median and range. The three samples are ordered by construction. Use whole-number averages.",
 "int low=count, mid=count+cost, high=count+cost+overhead;",{low:count,mid:count+price,high:count+price+cap},
 ["Median sample","mid"],["Average rounded down","(low + mid + high) / 3"],["Range","high - low"],["Squared deviation of the slowest sample from the median","(high - mid) * (high - mid)"])
 return lab("A frame has a fixed time budget. Compare the full cost including setup against that budget. Negative headroom means the deadline was missed.",
 "int budget=16;\nint elapsed=cost*count+overhead;",{budget:16,elapsed},
 ["Total frame time","elapsed"],["Signed headroom","budget - elapsed"],["Whether the deadline was met","elapsed <= budget"],["Maximum whole items within budget","(budget - overhead) / cost"])
}
const goImports=`import ("fmt";"errors";"context")
var _ = context.Background
func book(n,limit int)(int,error){
 if n<0 || n>limit{return 0,errors.New("invalid")}
 return limit-n,nil
}
type Cost interface { Price(int) int }
type Rate int
func (r Rate) Price(n int) int{return int(r)*n}`
function go(j,i){
 const [n,cap,rate]=data[i],ok=n<=cap,left=ok?cap-n:0
 const lab=(idea,extra,v,...parts)=>rows(idea,`n, limit, rate := ${n}, ${cap}, ${rate}
_, _, _ = n, limit, rate
${extra}`,{n,limit:cap,rate,...v},...parts)
 if(j===0)return lab("A Go executable starts in package main. Short declarations inside main infer the integer type. Use fmt.Println once per line.","",{},
  ["Arrival count","n"],["Fare for all arrivals","n * rate"],["Signed seats left","limit - n"],["Whether arrivals exceed capacity","n > limit"])
 if(j===1||j===2||j===4||j===5){
  const idea={1:"A caller can bind both return values. book returns a count and an error. The count alone cannot tell an error from a full trip.",
  2:"A nil error signals success. If the request exactly fills the trip the result is zero and the error is still nil.",
  4:"Inspect the error before consuming the result. Invalid counts return zero plus an error. A rejected booking must leave the previous capacity intact.",
  5:"Separate the function that decides capacity from main. In a package the public entry point would begin with a capital letter. Call the same rule with two different limits."}[j]
  return lab(idea,"left, err := book(n,limit)\n_, _ = left,err"+(j===5?"\nmore, other := book(n,limit+rate)\n_, _ = more,other":""),
  {left,"err == nil":ok,"err != nil":!ok,...(j===5?{more:n<=cap+rate?cap+rate-n:0,"other == nil":n<=cap+rate}:{})},
  ...({1:[["First returned value","left"],["Whether an error exists","err != nil"],["Whether left equals zero","left == 0"],["Value of unsold seats after success, zero on error","left * rate"]],
  2:[["Whether booking succeeded","err == nil"],["Whether the boat is successfully full","err == nil && left == 0"],["Whether a successful trip has spare room","err == nil && left > 0"],["Whether a request needs a retry","err != nil"]],
  4:[["Invalid count flag","err != nil"],["Count to retain if rejected","limit"],["Whether the return count is zero regardless of success","left == 0"],["Cost of all originally available places","limit * rate"]],
  5:[["Free count at original capacity","left"],["Free count at expanded capacity","more"],["Whether the larger trip succeeds","other == nil"],["Whether only the larger trip works","err != nil && other == nil"]]}[j]))
 }
 if(j===3)return lab("A slice can share its backing array with another slice. Replacing an element through the tail changes the original sequence.",
 "a := []int{n,limit,rate}\ntail := a[1:]\ntail[0]++",
 {"len(a)":3,"len(tail)":2,"a[1]":cap+1,"tail[1]":rate},
 ["Original length","len(a)"],["Length after slicing","len(tail)"],["Changed element in the original","a[1]"],["Sum of the tail","a[1] + tail[1]"])
 if(j===6)return lab("An interface describes behavior. Inject a Rate through Cost. Callers ask for a quote without knowing its concrete representation.",
 "var service Cost = Rate(rate)\n_ = service",{"service.Price(n)":n*rate,"service.Price(limit)":cap*rate,"service.Price(1)":rate},
 ["Quote per seat","service.Price(1)"],["Group quote","service.Price(n)"],["Full trip quote","service.Price(limit)"],["Signed unused revenue","service.Price(limit) - service.Price(n)"])
 if(j===7)return lab("WithCancel returns a context and a cancel function. Calling cancel makes ctx.Err() non-nil. The loop checks it before counting a task. The deferred call runs when the function exits.",
 "ctx, cancel := context.WithCancel(context.Background())\ndefer cancel()\nprocessed:=0\nfor t:=0;t<limit;t++{if t==n{cancel()}; if ctx.Err()!=nil{break};processed++}\n_ = processed",
 {processed:Math.min(n,cap),"ctx.Err() != nil":n<cap},
 ["Processed tasks","processed"],["Whether cancellation was observed","ctx.Err() != nil"],["Skipped tasks","limit - processed"],["Cost of processed tasks","processed * rate"])
 if(j===8)return lab("A table-driven test loops through several cases. Include an exact fit, an overbooking and invalid negative input. Track rejected cases separately.",
 "cases:=[]int{n,limit,limit+1,-1}\nfailed:=0\nfor _,x:=range cases{if _,err:=book(x,limit);err!=nil{failed++}}\n_=failed",
 {"len(cases)":4,failed:ok?2:3},
 ["Cases run","len(cases)"],["Rejections","failed"],["Accepted rows","len(cases) - failed"],["Whether the input added a third failure","failed > 2"])
 let rem=cap,served=0
 for(const x of [n,rate,1])if(x<=rem){rem-=x;served++}
 return lab("Dispatch each request against the remaining seats. A rejected request does not change the queue state. Compute sales from confirmed seats.",
 "free, served:=limit,0\nfor _,x:=range []int{n,rate,1}{if r,e:=book(x,free);e==nil{free=r;served++}}\n_,_=free,served",
 {free:rem,served},["Requests accepted","served"],["Seats remaining","free"],["Tickets sold","limit - free"],["Total sales","(limit - free) * rate"])
}


const rustImports=`fn free(n:i32,limit:i32)->Result<i32,&'static str>{
 if n<0 || n>limit {Err("count")} else {Ok(limit-n)}
}
fn read(raw:&str,limit:i32)->Result<i32,&'static str>{
 let n=raw.parse::<i32>().map_err(|_|"parse")?;
 free(n,limit)
}
trait Charge { fn cost(&self,n:i32)->i32; }
struct Price(i32);
impl Charge for Price {fn cost(&self,n:i32)->i32{self.0*n}}`
function rust(j,i){
 const [n,cap,rate]=data[i],valid=n<=cap
 const base=`let n:i32=${n}; let limit:i32=${cap}; let rate:i32=${rate};`
 const lab=(idea,more,v,...parts)=>rows(idea,base+"\n"+more,{n,limit:cap,rate,...v},...parts)
 if(j===0||j===1||j===3){
  const x=j===1?n-rate:n,ok=x>=0&&x<=cap
  return lab(["Result separates success from a typed error. Inspect is_ok before using a fallback. Zero is a valid number of free seats.",
   "Validate a signed adjustment. Negative counts and counts above capacity return Err. Avoid unsigned subtraction before the check.","",
   "A match must cover both Ok and Err. Use a sentinel for display only. Never bill the sentinel."][j],
  "let result=free("+(j===1?"n-rate":"n")+",limit);"+(j===3?"\nlet shown=match result {Ok(v)=>v, Err(_)=>-1};":""),
  {"result.is_ok()":ok,"result.is_err()":!ok,"result.unwrap_or(0)":ok?cap-x:0,...(j===3?{shown:ok?cap-x:-1}:{})},
  ...(j===0?[["Success flag","result.is_ok()"],["Free seats or zero","result.unwrap_or(0)"],["Value of unsold seats","result.unwrap_or(0) * rate"],["Whether the trip filled without an error","result.is_ok() && result.unwrap_or(0) == 0"]]:
  j===1?[["Adjusted count","n - rate"],["Whether the count became negative","n - rate < 0"],["Whether free returned an error","result.is_err()"],["Free places or zero after adjustment","result.unwrap_or(0)"]]:
  [["Display value","shown"],["Whether an error sentinel is visible","shown < 0"],["Whether a booking succeeded with no places left","shown == 0"],["Whether at least two seats remain","shown >= 2"]]))
 }
 if(j===2||j===4){
  const a=j===2?[n,cap]:[cap,rate]
  return lab(j===2?"Borrow the first two elements with a half-open range. The owner remains available after the shared borrow.":"A slice starting at one skips the first element. Indices in the view begin at zero and refer to the original storage.",
   "let counts=[n,limit,rate];\nlet view=&counts["+(j===2?"..2":"1..")+"];",
   {"view.len()":2,"counts.len()":3,"view[0]":a[0],"view[1]":a[1],"counts[1]":cap},
   ["Length of the slice","view.len()"],["First borrowed element","view[0]"],["Sum of the borrowed elements","view[0] + view[1]"],["Whether the first element matches the middle of the owner","view[0] == counts[1]"])
 }
 if(j===5||j===8){
  const raw=(j===5?["3","x","9","-1","7","4","7"]:["0","8","","5","no","4","9"])[i]
  const parsed=raw!==""&&Number.isInteger(Number(raw)),ok=parsed&&+raw>=0&&+raw<=cap
  return lab(j===5?"The question-mark operator exits early on parse failure. A number outside the permitted range is a different error.":"Test borrowed text without consuming the string. Separate the empty string, the exact fit and nonnumeric input from the zero case.",
   'let raw="'+raw+'";\nlet result=read(raw,limit);',
   {'result == Err("parse")':!parsed,'result == Err("count")':parsed&&!ok,"result.is_ok()":ok,"result.unwrap_or(-1)":ok?cap-Number(raw):-1},
   ["Whether parsing failed",'result == Err("parse")'],["Whether the count failed bounds",'result == Err("count")'],["Whether read succeeded","result.is_ok()"],["Free seats or minus one","result.unwrap_or(-1)"])
 }
 if(j===6)return lab("Iterator adapters are lazy. filter_map keeps only successful values, and collecting makes the result available for a second pass.",
  "let counts=[n,limit+1,0,limit];\nlet left:Vec<i32>=counts.iter().filter_map(|&x|free(x,limit).ok()).collect();\nlet total:i32=left.iter().sum();",
  {"left.len()":valid?3:2,"counts.len()":4,total:cap+(valid?cap-n:0),"left[0]":valid?cap-n:cap},
  ["Accepted entries","left.len()"],["Entries dropped","counts.len() - left.len()"],["First retained result","left[0]"],["Total free places","total"])
 if(j===7)return lab("A trait describes a shared fee calculation. Its method borrows the price and can be called repeatedly without moving the value.",
 "let price=Price(rate);\nlet tariff:&dyn Charge=&price;",{"tariff.cost(n)":rate*n,"tariff.cost(limit)":rate*cap,"tariff.cost(1)":rate},
 ["Single-seat cost","tariff.cost(1)"],["Price for n seats","tariff.cost(n)"],["Full trip cost","tariff.cost(limit)"],["Whether the quote exceeds full-trip cost","tariff.cost(n) > tariff.cost(limit)"])
 const booked=(valid?n:0)+rate
 return lab("Read a manifest of independent trips. Ignore rejected rows, count accepted rows separately and charge only for booked seats.",
 'let entries=[n,-1,rate,limit+1];\nlet mut good=0;\nlet mut booked=0;\nfor &v in &entries{if free(v,limit).is_ok(){good+=1;booked+=v;}}',
 {good:valid?2:1,booked,"entries.len()":4},["Accepted rows","good"],["Rejected rows","entries.len() - good"],["Booked passengers","booked"],["Revenue","booked * rate"])
}
const heading="The browser checks a limited set of native expressions. Download to compile the full example."
const cpp=build=>({lang:"C++",ext:"cpp",imports:CPP,build,heading})
export const systems={
 studio37:cpp(modern),
 studio38:{...cpp(gate),heading:"Build on your computer · Unreal Engine. Test the portable C++ gate rule here. Actors, reflection and Blueprint events require Unreal. Gate.admit(n) adds a positive group if it fits, returning true only on success."},
 studio39:cpp(timing),
 studio40:{lang:"Go",ext:"go",build:go,imports:goImports,heading:heading+" book(n, limit) returns remaining seats and nil for 0 through limit, or zero and an error. Rate.Price multiplies count by the rate."},
 studio41:{lang:"Rust",ext:"rs",build:rust,imports:rustImports,heading:heading+' free(n, limit) returns Ok(limit-n) for 0 through limit and Err("count") otherwise. read parses first and returns Err("parse") for bad text. Price.cost multiplies by the rate.'}
}
