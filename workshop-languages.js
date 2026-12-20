import {combinations,numbers} from "./workshop-common"

const dialects={
 cs:["C#","int @ = #;","Console.WriteLine(@);","int[] values = {@};","values.Length","foreach (int v in values) {"],
 cpp:["C++","int @ = #;","std::cout << (@) << std::endl;","std::vector<int> values = {@};","values.size()","for (int v : values) {"],
 java:["Java","int @ = #;","System.out.println(@);","int[] values = {@};","values.length","for (int v : values) {"],
 rust:["Rust","let @ = #;",'println!("{}", @);',"let values = [@];","values.len()","for v in values {"],
 go:["Go","@ := #","fmt.Println(@)","values := []int{@}","len(values)","for _, v := range values {"],
 ruby:["Ruby","@ = #","puts @","values = [@]","values.length","values.each do |v|"],
 lua:["Lua","local @ = #","print(@)","local values = {@}","#values","for _, v in ipairs(values) do"],
 php:["PHP","$@ = #;",'echo (@), PHP_EOL;',"$values = [@];","count($values)","foreach ($values as $v) {"]
}
export const languages=Object.keys(dialects)
const sum=a=>a.reduce((s,n)=>s+n,0)
// Each chapter names the domain values, the rule to explore and the
// parameters of its specific worked problem.
export const tracks={
 cs:[
 ["add","beacon pulses","missed pulses",3],["limit","mode number","highest supported mode",2],["scan","beacon readings","alarm",6],
 ["limit","retry count","retry limit",2],["rate","supply units","unit price in cents",15],["offset","raw sensor count","calibration correction",10],
 ["rate","charging minutes","charge per minute",4],["scan","station readings","warning",12],["pack","configuration fields","fields per record",3],["trend","response times","latency",8]
 ],
 cpp:[
 ["add","telemetry bytes","header bytes",2],["pack","route characters","characters per label",4],["scan","rover samples","radiation",5],
 ["limit","command number","last allowed command",1],["rate","pixels in a row","bytes per pixel",8],["offset","sensor reading","target reading",3],
 ["rate","terrain steps","cost per step",5],["scan","buffer lengths","capacity",7],["pack","log bytes","bytes per page",8],["trend","route costs","budget",9]
 ],
 java:[
 ["rate","zones travelled","fare per zone",3],["limit","ticket code","highest valid ticket code",1],["scan","coach seats taken","capacity",8],
 ["offset","card balance","fare",5],["pack","tickets","tickets per envelope",5],["limit","purchase cost","wallet balance",2],
 ["rate","journeys","cost per journey",7],["scan","station queues","crowding",9],["pack","journey fields","fields per row",4],["trend","waiting times","delay",6]
 ],
 rust:[
 ["add","rover mass","equipment mass",4],["rate","crates","mass per crate",5],["offset","charge","motor draw",2],["limit","mode","last safe mode",1],
 ["scan","payload readings","maximum load",7],["scan","manifest quantities","stock",4],["pack","callsign bytes","bytes per group",3],
 ["scan","sample IDs","minimum ID",12],["pack","telemetry bytes","bytes per reading",2],["trend","battery levels","reserve",9]
 ],
 go:[
 ["add","departures","late additions",2],["rate","delivery distance","rate per kilometre",7],["limit","cargo","vehicle capacity",3],["offset","hours available","scheduled hours",1],
 ["pack","orders","orders per batch",4],["scan","route durations","target time",8],["trend","arrival gaps","delay",5],
 ["scan","bookings per route","seat limit",6],["rate","reservations","price per seat",2],["trend","worker queue lengths","backlog",4]
 ],
 lua:[
 ["add","coins","bonus coins",5],["rate","items","coin price",3],["limit","backpack weight","carry limit",1],["offset","health","damage",2],
 ["pack","enemies","enemies per wave",4],["scan","item weights","slot limit",7],["scan","armour values","defence",10],
 ["rate","gems","reward per gem",6],["trend","combo scores","bonus",5],["trend","treasure values","rare item",12]
 ],
 ruby:[
 ["add","team points","bonus points",3],["rate","wins","points per win",4],["limit","player age","junior cutoff",1],["offset","points","penalty",2],
 ["pack","players","players per round",3],["scan","player ratings","starter",6],["trend","training results","fitness",8],
 ["scan","round scores","qualification",9],["rate","badges","credit per badge",10],["trend","team totals","promotion",15]
 ],
 php:[
 ["add","adults","children",1],["rate","tickets","price per ticket",8],["limit","requested seats","available seats",2],["offset","paid cents","required cents",5],
 ["pack","attendees","group size",6],["scan","party sizes","group",5],["rate","registrations","deposit",7],
 ["scan","confirmation counts","capacity",8],["form","tickets","ticket price",5],["form","attendees","registration fee",10]
 ]
}
function scalar(type,a,b,k){
 const unit=(label,expr,calc)=>({label,expr,calc:([x,y])=>calc(x,y)})
 switch(type){
  case "add":return [
   unit("total before any adjustment","n + m",(x,y)=>x+y),
   unit(a+" minus "+b,"n - m",(x,y)=>x-y),
   unit("twice the total","2 * (n + m)",(x,y)=>2*(x+y)),
   unit("total with "+k+" extra","n + m + "+k,(x,y)=>x+y+k)]
  case "rate":return [
   unit("base cost or quantity","n * m",(x,y)=>x*y),
   unit("total including a fixed "+k,"n * m + "+k,(x,y)=>x*y+k),
   unit("total if one more unit is added","(n + 1) * m",(x,y)=>(x+1)*y),
   unit("total after a "+k+" per-unit increase","n * (m + "+k+")",(x,y)=>x*(y+k))]
  case "offset":return [
   unit("signed balance after subtracting "+b,"n - m",(x,y)=>x-y),
   unit("balance after restoring "+k,"n - m + "+k,(x,y)=>x-y+k),
   unit("balance after applying the deduction twice","n - 2 * m",(x,y)=>x-2*y),
   unit("twice the original signed balance","(n - m) * 2",(x,y)=>(x-y)*2)]
  case "limit":return [
   unit("remaining capacity, negative when over","m - n",(x,y)=>y-x),
   unit("1 when within the inclusive limit, else 0","?n <= m",(x,y)=>+(x<=y)),
   unit("1 at the exact limit, else 0","?n == m",(x,y)=>+(x===y)),
   unit("1 if "+k+" more still fit, else 0","?n + "+k+" <= m",(x,y)=>+(x+k<=y))]
  case "pack":return [
   unit("leftover count","n % m",(x,y)=>x%y),
   unit("items in complete groups","n - n % m",(x,y)=>x-x%y),
   unit("1 if everything fits exactly, else 0","?n % m == 0",(x,y)=>+(x%y===0)),
   unit("items needed to finish the last group, zero for an exact fit","(m - n % m) % m",(x,y)=>(y-x%y)%y)]
  case "form":return [
   unit("quantity from the form",'(int) $_POST["count"]',x=>x),
   unit("unit fee from the form",'(int) $_POST["price"]',(_,y)=>y),
   unit("subtotal in cents",'(int) $_POST["count"] * (int) $_POST["price"]',(x,y)=>x*y),
   unit("subtotal plus "+k+" cents handling",'(int) $_POST["count"] * (int) $_POST["price"] + '+k,(x,y)=>x*y+k)]
 }
}
function collection(type,k,length,lua){
 const total={label:"sum of all entries",expr:"+v",calc:sum}
 const count={label:"count at or above "+k,expr:">"+k,calc:a=>a.filter(x=>x>=k).length}
 const first=lua?1:0
 return type==="scan"?[
  {label:"first entry",expr:"values["+first+"]",calc:a=>a[0]},
  {label:"number of entries",expr:length,calc:a=>a.length},
  total,count
 ]:[
  {label:"last entry",expr:"values["+length+(lua?"":" - 1")+"]",calc:a=>a.at(-1)},
  {label:"last minus first",expr:"values["+length+(lua?"":" - 1")+"] - values["+first+"]",calc:a=>a.at(-1)-a[0]},
  count,{label:"sum of entries above "+k,expr:"!"+k,calc:a=>sum(a.filter(x=>x>k))}
 ]
}
export function syntax(id){
 const [lang,decl,out,arr,length,loop]=dialects[id]
 const php=id==="php",lua=id==="lua",ruby=id==="ruby",go=id==="go",rust=id==="rust"
 const print=e=>out.replace("@",e)
 const block=(cond,yes,no)=>ruby||lua?"if "+cond+(lua?" then":"")+"\n  "+yes+(no?"\nelse\n  "+no:"")+"\nend":
  "if "+(go||rust?cond:"("+cond+")")+" {\n  "+yes+"\n}"+(no?" else {\n  "+no+"\n}":"")
 function statement(expr,i){
  if(expr.startsWith("?"))return block(expr.slice(1),print("1"),print("0"))
  if(!/^[+>!<~]/.test(expr))return print(expr)
  const name="total"+i
  const init=decl.replace("@",name).replace("#","0").replace(/^let /,"let mut ")
  const term=expr[0]===">"||expr[0]==="<"?"1":"v"
  let add=lua?name+" = "+name+" + "+term:name+" += "+term+(go||ruby?"":";")
  if(expr[0]!=="+")add=block("v "+(expr[0]===">"?">= ":"<~".includes(expr[0])?"< ":"> ")+expr.slice(1),add)
  return init+"\n"+loop+"\n  "+add.replaceAll("\n","\n  ")+"\n"+(ruby||lua?"end":"}")+"\n"+print(name)
 }
 return {lang,length,source:parts=>parts.map(({expr},i)=>{
  const s=statement(expr,i)
  return php?s.replace(/(?<!\$)\b(n|m|v|total\d+|values)\b/g,"$$$1"):s
 }).join("\n"),
 setup:(a,list,form)=>list?arr.replace("@",a.join(", ")):form?'$_POST = ["count"=>"'+a[0]+'", "price"=>"'+a[1]+'"];':
  a.map((v,i)=>decl.replace("@",i?"m":"n").replace("#",v)).join(go||ruby||lua?"\n":" ")}
}
const ideas={
 add:"Add the two counts before scaling a combined total. Parentheses keep the sum together.",
 rate:"Multiply a count by the rate for one item. A fixed charge applies once, while a rate change affects every item.",
 limit:"Equality matters at a boundary. Test the value just below, exactly on and just above the limit.",
 offset:"A negative balance means the deduction exceeded the starting amount. Subtract in the order the story gives.",
 pack:"Remainder measures the unfinished part of a group. When the remainder is zero, no extra items are needed.",
 scan:"A collection can change length. Read its size from the collection and visit each item once to accumulate a total.",
 trend:"The last item is at the final valid index. A one-element run has the same first and last item. Check whether equality should count.",
 form:"A submitted form contains strings. Read the two named fields and convert them to integers before calculating a cost."
}
const resultNames={
 add:"combined difference doubled adjusted",rate:"base fixedFee extraUnit raisedRate",
 offset:"balance restored twiceDeducted doubled",limit:"remaining withinLimit exact fitsExtra",
 pack:"leftover grouped exact needed",scan:"first count total qualifying",trend:"last change qualifying aboveSum"
}
// Multi-value jobs expose named variables to the caller, which reads them
// after the learner's code. They may be declared in any dependency-safe order.
function report(id,type,ids,parts,source){
 const [,decl,out]=dialects[id]
 const fields=ids.map(i=>resultNames[type].split(" ")[i])
 function program(values){
  return values.map((part,i)=>{
   const key=fields[i],expr=part.expr
   if(expr.startsWith("?")){
    const init=decl.replace("@",key).replace("#","0").replace(/^let /,"let mut ")
    const cond=id==="go"||id==="rust"?expr.slice(1):"("+expr.slice(1)+")"
    return init+"\nif "+cond+" {\n  "+key+" = 1"+(id==="go"?"":";")+"\n}"
   }
   if(/^[+>!<~]/.test(expr)){
    const code=source([part])
    return code.slice(0,code.lastIndexOf("\n")).replaceAll("total0",key)
   }
   return decl.replace("@",key).replace("#",expr)
  }).join("\n")
 }
 return {fields,answer:program(parts),swapped:program([...parts].reverse()),
  readout:fields.map(name=>out.replace("@",name)).join("\n"),
  example:decl.replace("@","stock").replace("#","3")+"\n"+decl.replace("@","afterSale").replace("#","stock - 1")}
}
export function languageExercise(id,j,stage){
 const [type,a,b,k]=tracks[id][j]
 const {lang,length,source,setup}=syntax(id)
 const list=type==="scan"||type==="trend",form=type==="form",project=stage===6||stage===7
 const parts=list?collection(type,k,length,id==="lua"):scalar(type,a,b,k)
 const ids=combinations[stage],chosen=ids.map(i=>parts[i])
 const fresh=stage+2*j+1
 const data=list?[[k+1,0,k],[k],[1,k+2,k-1,4],[k+3,k,k+1,fresh,0]]:
  [[k+4,k],[k,k],[0,k+1],[fresh+4,3]]
 const replay=data.map(row=>[setup(row,list,form),chosen.map(p=>p.calc(row)).join("\n")])
 const labels=chosen.map(p=>p.label).join(" • ")
 const context=list?"values contains "+a+". It is never empty. "+(id==="lua"?"Lua starts at index 1.":"Indexing starts at zero."):
  form?"The offline form supplies count ("+a+") and price ("+b+") in $_POST. Use PHP without opening tags.":
  (id==="php"?"$n":"n")+" is "+a+". "+(id==="php"?"$m":"m")+" is "+b+"."
 const idea=ideas[type]
 const demo=parts[[1,0,1,2,2,3,1,2,2,0,0,1][stage]]
 // Contrast an incomplete group, an exact fit and topping up a short group.
 // Keep the test fixtures independent from the worked input.
 const exampleRow=type==="pack"&&stage<6?
  [[2*k+1,k],[2*k-1,k],[3*k,k],[k-1,k],[2*k,k],[k+1,k]][stage]:data[stage%3]
 const sample=source([demo])
 const workedRow=list?[k+2,1,k,0]:[k+7,k+1]
 const trace="Start with "+setup(workedRow,list,form)+" The example calculates "+demo.label+" and displays "+demo.calc(workedRow)+". "+idea
 const debug=stage===1||stage===3
 const named=ids.length>1&&stage!==7&&["cs","cpp","java","rust","go"].includes(id)?report(id,type,ids,chosen,source):null
 const answer=named?.answer||source(chosen)
 const start=stage===0?sample:stage===1?source([parts[0]]):stage===3?named?.swapped||source(chosen.slice().reverse()):""
 const edgeRow=list?[k,1,k+2]:[k+1,k]
 const spec=named?{rule:type,replay,readout:named.readout,fields:named.fields}: {rule:type,replay}
 const reportBrief=named&&context+"\nStore each result in the named integer variable below. The lab reads them after your code, so omit print statements.\n"+chosen.map((part,i)=>named.fields[i]+" — "+part.label).join("\n")
 return {l:{lang},spec,answer,start,debug,idea,sample,trace,reportExample:named?.example,
  title:labels,topic:reportBrief||context+"\nByteQuest sets up the starting values for you. Print "+(ids.length>1?"these results in order, one per line":"this result")+".\n"+labels,
  prediction:project?null:[setup(exampleRow,list,form)+"\n"+sample,demo.calc(exampleRow),idea],
  edge:numbers(lang+" · "+a+" · "+setup(edgeRow,list,form)+" What is the "+parts[3].label+"?",parts[3].calc(edgeRow),idea)}
}
