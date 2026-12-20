import {numbers} from "./workshop-common"

// The five language paths share chapter contracts and keep separate drafts.
// The introductory OOP path uses the same sequence with a different domain.
export const objectTracks={oop:"Python",objpy:"Python",objjava:"Java",objjs:"JavaScript",objcs:"C#",objcpp:"C++"}
const contracts=[
 ["Parcel","weight","weigh","pack","Add the packaging weight to the parcel.","An instance owns its starting weight. Reading a value should leave it unchanged."],
 ["Basket","items","count","remove","Remove n items, stopping at zero.","A basket owns its count. A second basket must stay unchanged when the first is emptied."],
 ["Timer","ticks","time","advance","Advance by two ticks per beat.","A constructor runs for each timer. Use the receiving instance to advance the correct clock."],
 ["Wallet","credit","balance","spend","Deduct n only if there is enough credit. Otherwise leave the wallet unchanged.","Validate a whole purchase before changing the balance. A failed payment must preserve the earlier value."],
 ["Rack","slots","free","reserve","Take n free slots only if at least one slot will remain.","The last slot is reserved for repairs. A guard inside the object protects that rule wherever it is called."],
 ["Profile","level","read","restore","Set the new level to n. The largest stored level is 10.","Restoring a setting replaces the old value. Reusing a profile should not add to the previous setting."],
 ["Meter","peak","highest","record","Keep the largest reading seen, including the initial reading.","Reporting a high point needs one stored value. A lower reading cannot erase an earlier peak."],
 ["Fare","cents","total","charge","A trip of up to four stops costs 3 cents per stop. A longer trip costs 10 cents total.","A caller supplies the trip length. The fare object owns the rule for switching prices."],
 ["Quota","left","available","consume","Charge n units and one service unit. If the full charge is unavailable, change nothing.","A read must report the same remaining quota to every caller. Budget for the fee before accepting a request."],
 ["Dock","bikes","stock","arrive","Accept up to n more bikes without exceeding 12 bikes.","A full dock can accept part of a delivery. Applying the capacity rule on every arrival prevents overflow."]
]
const intro=[["Cargo","load","weight","add"],["Bin","boxes","count","unload"],["Carrier","miles","distance","drive"],["Hold","space","room","store"],["Collection","vacancies","free","place"],["Price","rate","current","setRate"],["Booking","peak","largest","observe"],["TravelCard","cost","total","ride"],["Allowance","credit","balance","pay"],["Cart","units","count","pack"]]
const introRules=[
 "Add n kilograms.","Unload n boxes, stopping at zero.","Drive two miles per unit.","Store n units only if the whole load fits.",
 "Place n items only if at least one space will remain.","Set the rate to n, capped at 10.","Keep the largest party size seen.",
 "A ride of up to four stops costs 3 per stop. A longer ride costs 10 total.","Charge n plus 1 only when fully covered.","Add n items, capped at 12."
]
const lessons=[
 "Store the constructor argument on the instance. Every later read should retrieve the same load.",
 "Each bin has a separate count. Emptying one must leave the others alone.",
 "The public drive method accepts units. The carrier converts those units into miles.",
 "Check the space before storing anything. A failed delivery must leave the hold intact.",
 "The collection reserves its final place. The test at exactly one remaining place matters.",
 "Changing a rate replaces the old rate. Limit the incoming value before storing it.",
 "The peak is a summary of earlier calls. A small new party cannot reduce the maximum.",
 "Apply the price rule to each ride, then update the running cost once.",
 "Check the full cost, including the fee, before touching the balance.",
 "The cart accepts a partial delivery. Once full it remains full on a second request."
]
const evaluate=(j,s,n)=>[s+n,Math.max(0,s-n),s+n*2,n>s?s:s-n,n>=s?s:s-n,Math.min(10,n),Math.max(s,n),s+(n>4?10:n*3),n+1>s?s:s-n-1,Math.min(12,s+n)][j]
function expression(j,s,n,py){
 const choose=(condition,yes,no)=>py?"("+yes+" if "+condition+" else "+no+")":"("+condition+" ? "+yes+" : "+no+")"
 return [s+" + "+n,choose(n+" > "+s,"0",s+" - "+n),s+" + "+n+" * 2",choose(n+" > "+s,s,s+" - "+n),
  choose(n+" >= "+s,s,s+" - "+n),choose(n+" > 10","10",n),choose(n+" > "+s,n,s),
  s+" + "+choose(n+" > 4","10",n+" * 3"),choose(n+" + 1 > "+s,s,s+" - "+n+" - 1"),choose(s+" + "+n+" > 12","12",s+" + "+n)][j]
}
export function objectExercise(id,j,k,pair=false){
 const lang=objectTracks[id],py=lang==="Python",cpp=lang==="C++",js=lang==="JavaScript",typed=!py&&!js
 const [name,field,read,update]=id==="oop"?intro[j]:contracts[j]
 const [rule,idea]=id==="oop"?[introRules[j],lessons[j]]:contracts[j].slice(4,6)
 const member=(py?"self._":js?"this.#":cpp?"this->":"this.")+field
 const fieldName=py?"_"+field:js?"#"+field:field
 const decl=py?"":js?"  #"+field+";\n":cpp?"private:\n  int "+field+";\npublic:\n":"  private int "+field+";\n"
 const pub=cpp||js?"":"public ",integer=typed?"int ":""
 const head=py?"class "+name+":\n    def __init__(self, initial):\n        "+member+" = initial":
  "class "+name+" {\n"+decl+"  "+(js?"constructor":pub+name)+"("+integer+"initial) {\n    "+member+" = initial;\n  }"
 function method(label,arg,expr,mutate){
  const lines=mutate?[member+" = "+expr,"return "+member]:["return "+expr]
  return py?"\n\n    def "+label+"(self"+(arg?", "+arg:"")+"):\n        "+lines.join("\n        "):
   "\n  "+pub+integer+label+"("+(arg?integer+arg:"")+") {\n    "+lines.join(";\n    ")+";\n  }"
 }
 const look=method(read,"",member,false),act=method(update,"n",expression(j,member,"n",py),true)
 const preview=method("preview","n",expression(j,member,"n",py),false)
 const reset=method("reset","",String(j%3),true)
 const twice=method("repeat","n",(py?"self.":cpp?"this->":"this.")+update+"(n)",true)
 const tail=py?"":cpp?"\n};":"\n}"
 const actions=[look,look,look+preview,look+act,look+reset,look+act+preview,look+act+reset+preview,look+act+preview+twice,look+preview+reset]
 const active=[3,5,6,7].includes(k),forecast=[2,5,6,7,8].includes(k),clear=[4,6,8].includes(k)
 // A relay client needs a quote for two consecutive operations. Calling
 // preview for the first step reuses its rule without touching the receiver.
 const proposed=(py?"self.":cpp?"this->":"this.")+"preview(n)"
 const pairMethod=pair?method("previewPair","n, "+integer+"m",expression(j,proposed,"m",py),false):""
 const answer=head+actions[k]+pairMethod+tail
 const start=k===0?answer.replace("= initial","= 0"):k===1?answer.replace("return "+member,"return 1"):k===2?head+look+tail:k===3?head+look+method(update,"n",expression(j,member,"n",py),false)+tail:""
 const promises=[
  "Write class "+name+" with constructor parameter initial. Store it on each instance in "+(py?"the internal field ": "the private field ")+fieldName+". "+read+"() returns that value.",
  active||forecast?rule+" Inputs are nonnegative integers.":"",
  active?update+"(n) changes the stored value and returns its new value.":"",
  forecast?"preview(n) returns the proposed value without changing anything.":"",
  pair?"Add previewPair(n, m). Apply the rule to n, then to m using the proposed result of the first step. Return the final proposal without changing this instance. Evaluate each request separately, even if one is refused.":"",
  clear?"reset() stores "+j%3+" and returns it.":"",
  k===7?"repeat(n) delegates one update to "+update+"(n) and returns that result.":""
 ]
 const probes=[]
 const instance=n=>(py?"":"new ")+name+"("+n+")"
 const statement=(key,n)=>(py?"":"const ")+key+" = "+instance(n)+(py?"":";")
 for(const [i,[x,n,m]] of [[4,3,2],[0,1,4],[7,7,12],[10,0,3],[3,12,1],[6,5,5]].entries()){
  const a="a"+i,b="b"+i
  let s=x
  probes.push([a+"."+read+"()",s,statement(a,x)+"\n"+statement(b,m)])
  if(forecast)probes.push([a+".preview("+n+")",evaluate(j,s,n)],[a+"."+read+"()",s])
  if(pair){
   probes.push([a+".previewPair("+n+", "+m+")",evaluate(j,evaluate(j,s,n),m)],[a+"."+read+"()",s])
   probes.push([b+".previewPair("+m+", "+n+")",evaluate(j,evaluate(j,m,m),n)],[b+"."+read+"()",m])
  }
  if(active){
   s=evaluate(j,s,n)
   probes.push([a+"."+update+"("+n+")",s],[a+"."+read+"()",s])
   s=evaluate(j,s,m)
   probes.push([a+"."+(k===7?"repeat":update)+"("+m+")",s],[a+"."+read+"()",s])
  }
  if(pair)probes.push([a+".previewPair(2, 5)",evaluate(j,evaluate(j,s,2),5)],[a+"."+read+"()",s])
  if(clear)probes.push([a+".reset()",j%3],[a+"."+read+"()",j%3])
  if(k===8)probes.push([a+".preview("+m+")",evaluate(j,j%3,m)],[a+"."+read+"()",j%3])
  probes.push([b+"."+read+"()",m])
 }
 const requirements=py?"\\bself\\._"+field+"\\b":js?"#"+field+"\\s*[;=]":"\\bclass\\s+"+name+"\\b"
 const need=k===7?"(?=[\\s\\S]*"+requirements+")(?=[\\s\\S]*(?:self\\.|this\\.|this->)"+update+"\\s*\\()":requirements
 const sample=(head+(k<3||k===8?look:k===4?look+preview:look+act)+tail).replaceAll(name,"Example").replaceAll(field,"stored")
 const x=2+(j+k)%7,n=k+2,after=evaluate(j,x,n)
 const title=["Build an instance","Repair a read","Offer a preview","Remember a change","Reset one instance","Separate preview and commit","Protect two instances","Delegate an update","Preview again after a reset"][k]
 const trace="Track each receiver separately. A preview calculates a possible next value. Only a committed change or a reset should replace the stored value."
 const prediction=k>=6?null:[rule+"\nA starts at "+x+", B at "+n+". "+[
  "Read A twice. What is its second value?","Change A once using n = 1. What does B report?","Preview n = "+n+" on A. What does A still store?",
  "Apply n = "+n+" to A. What does it store?","Reset A to "+j%3+". What does B report?","Apply n = "+n+" to A, then preview n = 1. What is stored?"
 ][k],[x,n,x,after,n,after][k],trace]
 const decision=[
  null,
  ["The "+name+" reader always returns 1. Which check is enough to expose it?","Construct with 4 and call "+read+"()","Construct with 1 and call "+read+"()","Construct twice without reading","A test has to observe a different result from the faulty constant."],
  ["How can you test that preview leaves "+field+" alone?","Read before and after a preview that proposes a change","Inspect only the preview result","Preview once without checking anything","A preview may return the right number and still accidentally commit it."],
  ["A "+name+" returns a new value from "+update+" but forgets to store it. What should a test do next?","Call "+read+"() on the same instance","Create a different instance","Check only the first returned number","A later read through the same receiver reveals whether the change persisted."],
  ["Which test catches a reset that accidentally changes every "+name+"?","Reset A while B holds 8, then read B","Reset only one instance and read it","Read both before the reset","Test isolation with another live instance whose value differs from the reset value."],
  null
 ][k]
 // Two separate receivers make shared-state mistakes visible before
 // the first scored prediction. Use values outside that prediction.
 const updated=String(evaluate(j,5,3)),receiver=j%2?'A':'B'
 const warmup=k===0?{
  rule:"An instance is one object made from a class. A and B each keep their own "+field+". "+rule,
  question:"A starts at 5, B at 6. Call "+update+"(3) on A. What does "+read+"() on "+receiver+" give?",
  right:receiver==="A"?updated:"6",options:j%3?[updated,"6"]:["6",updated],
  why:"Only A received the call. A now holds "+updated+" and B still holds 6."
 }:undefined
 const edge=pair?pairPrediction(name,read,j,rule):numbers(lang+" · "+name+" starts at 6. Apply "+update+"(5) twice. What is stored?",evaluate(j,evaluate(j,6,5),5),rule+" "+trace)
 return {title,idea,warmup,decision,topic:promises.filter(Boolean).join(" "),start,answer,prediction,edge,sample,trace,debug:k===1||k===3,
  l:{lang,...typed?{poly:{name,privateField:field}}:{}},spec:{probes,need}}
}

function pairPrediction(name,read,j,rule){
 const initial=j===6?2:6,n=4,m=3
 const first=evaluate(j,initial,n),last=evaluate(j,first,m)
 const correct=last+", "+initial
 const options=[first+", "+initial,last+", "+last,evaluate(j,initial,n+m)+", "+initial,
  initial+", "+initial,last+", "+first].filter(x=>x!==correct)
 const [a,b]=new Set(options)
 return [name+" starts at "+initial+". What do previewPair("+n+", "+m+") and then "+read+"() return, in that order?",
  correct,a,b,rule+" The first proposal is "+first+" and the second is "+last+". A preview leaves the stored value at "+initial+"."]
}
