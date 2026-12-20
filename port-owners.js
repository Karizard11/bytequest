import {lab} from "./series-lab"
const headers=`#include <iostream>
#include <memory>
#include <utility>
int read(const int& value){return value;}
auto acquire(int n){return n>0 ? std::make_unique<int>(n) : nullptr;}`
// A chapter consists of four state transitions. For a middle exercise the
// harness runs the earlier transitions before handing over the live objects.
const create=(key,value)=>[key+" = std::make_unique<int>("+value+");","Allocate a fresh "+value+" in "+key+" using make_unique."]
const move=(a,b)=>[b+" = std::move("+a+");","Transfer "+a+" into "+b+", replacing any old owner there."]
const borrow=a=>["observed = read(*"+a+");","Borrow the integer in "+a+" through read and store its value in observed."]
const release=a=>[a+".reset();","Release "+a+" without taking a new resource."]
const swap=(a,b)=>[a+".swap("+b+");","Exchange the resources in "+a+" and "+b+" without making a copy."]
const chapters=[
 ["The memory header supplies smart pointers and make_unique. A pointer owns a separate allocation even if another integer has the same value.",create("a","n"),create("b","m"),borrow("b"),release("a")],
 ["read(const int&) accepts a temporary borrow. Dereferencing an empty owner is invalid. A borrow does not take ownership.",create("b","m"),borrow("a"),borrow("b"),release("b")],
 ["A unique pointer cannot be copied. Move its value into an empty destination and check the source before another read.",move("a","b"),create("a","m"),move("b","c"),borrow("c")],
 ["Move assignment releases the destination’s previous object. Use swap when both objects must survive.",create("b","m"),swap("a","b"),move("b","a"),move("a","c")],
 ["Trace the active owner after each transfer. Moving a pointer does not change the underlying integer.",move("a","c"),borrow("c"),swap("b","c"),borrow("b")],
 ["reset ends the owned object's lifetime. The recorded integer is an independent copy that survives the release.",borrow("a"),release("a"),create("c","m"),move("c","b")],
 ["A resource wrapper releases the old object during reassignment. acquire returns an empty pointer if given a nonpositive value.",["b = acquire(m);","Acquire m through the resource wrapper into b."],move("b","c"),swap("a","c"),release("c")],
 ["Acquire into a temporary before replacing a live resource. A failed acquisition leaves the original owner intact.",["b = acquire(n - m);","Attempt to acquire n minus m through acquire into b."],["if (b) a = std::move(b);","Replace a only if b was acquired. Use if (b) before the transfer."],borrow("a"),release("a")],
 ["A weak observer holds no ownership. lock succeeds only while a shared owner is alive. Check expired after releasing the last shared owner.",["watch = shared;","Point the weak observer watch at shared."],["held = watch.lock();","Acquire a shared owner held from watch."],release("shared"),release("held")],
 ["A cache can keep a resource alive while another unique owner is replaced. Only move the selected entry into the active slot.",create("b","m"),move("a","c"),move("b","a"),release("c")]
]
const initial=(chapter,n,m)=>({n,m,a:chapter===0?0:n,b:0,c:0,observed:0,shared:chapter===8?n:0,held:0,watch:false})
function state(s){
 return [s.a,s.b,s.c,s.observed,s.shared,s.held,Number(!s.watch||!(s.shared||s.held))].join(" ")
}
function advance(s,line){
 const code=line.replace(/\s+/g,"")
 let match
 if((match=code.match(/^([abc])=std::make_unique<int>\(([nm])\);$/)))s[match[1]]=s[match[2]]
 else if((match=code.match(/^([abc])=acquire\((m|n-m)\);$/)))s[match[1]]=match[2]==="m"?s.m:Math.max(0,s.n-s.m)
 else if((match=code.match(/^(if\(b\))?([abc])=std::move\(([abc])\);$/))){
  const [,guard,dest,src]=match
  if(dest===src)throw Error("Move between two distinct owners.")
  if(!guard||s.b){s[dest]=s[src];s[src]=0}
 }else if((match=code.match(/^([abc])\.swap\(([abc])\);$/))||(match=code.match(/^std::swap\(([abc]),([abc])\);$/))){
  const [,a,b]=match;[s[a],s[b]]=[s[b],s[a]]
 }else if((match=code.match(/^([abc]|shared|held)\.reset\(\);$/)))s[match[1]]=0
 else if((match=code.match(/^observed=read\(\*([abc])\);$/))){
  if(!s[match[1]])throw Error("Cannot borrow from empty owner "+match[1]+". Follow the previous transfer.")
  s.observed=s[match[1]]
 }else if(code==="watch=shared;")s.watch=!!s.shared
 else if(code==="held=watch.lock();")s.held=s.watch?(s.shared||s.held):0
 else throw Error("Use a single supported owner operation ending in a semicolon.")
}
function execute(code,fixture){
 const s={...fixture},history=[state(s)]
 for(const [i,line] of code.split("\n").entries()){
  if(!line.trim()||line.trim().startsWith("//"))continue
  try{advance(s,line);history.push(state(s))}
  catch(e){throw Error("Line "+(i+1)+" · "+e.message)}
 }
 return history
}
export function checkOwners(code,spec){
 let lifetime
 try{
  for(const [index,[,expected,fixture]] of spec.replay.entries()){
   const history=execute(code,fixture)
   lifetime=history
   const got=history.slice(1)
   if(!spec.practice&&got.join("\n")!==expected){
    const want=expected.split("\n"),at=want.findIndex((v,i)=>v!==got[i])
    const field=at<0?-1:want[at].split(" ").findIndex((v,i)=>got[at]?.split(" ")[i]!==v)
    return {lifetime,error:"Input "+(index+1)+" · "+(at<0?"Remove extra operations.":"At step "+(at+1)+" check "+["a","b","c","observed","shared","held","watch.expired()"][field]+". "+spec.owner[at])}
   }
  }
  return {lifetime,output:"a b c observed shared held expired\n"+lifetime.join("\n")}
 }catch(e){return {error:e.message,lifetime}}
}
const spans=[[0,1],[1,2],[2,3],[0,2],[3,4],[1,3],[0,3],[2,4],[1,4],[0,4],[0,4]]
export function ownerLab(c,j,k,relay=false){
 const [idea,...stages]=chapters[j]
 const [from,to]=spans[k],actions=stages.slice(from,to)
 if(relay){
  const extras=[
   [move("b","c"),borrow("c")],
   [swap("a","b"),release("b")],
   [swap("a","c"),borrow("c")],
   [move("c","a"),borrow("a")],
   [move("b","a"),release("a")],
   [create("a","n"),swap("a","b")],
   [move("a","c"),borrow("c")],
   [create("b","m"),move("b","c")],
   [create("b","m"),borrow("b")],
   [move("a","b"),borrow("b")]
  ]
  if(j===8){
   // Keep one owner alive while the other is released and reacquired.
   actions.splice(2,0,release("held"),stages[1])
  }else actions.push(...extras[j])
 }
 const join=steps=>steps.map(a=>a[0]).join("\n")
 const answer=join(actions)
 const make=([n,m])=>{
  const fixture=initial(j,n,m)
  for(const [code] of stages.slice(0,from))advance(fixture,code)
  const setup=`int n=${n}, m=${m}, observed=0;
std::unique_ptr<int> a,b,c;
std::shared_ptr<int> shared,held;
std::weak_ptr<int> watch;
${j===0?"":"a = std::make_unique<int>(n);"}
${j===8?"shared = std::make_shared<int>(n);":""}
${join(stages.slice(0,from))}`
  return [setup,execute(answer,fixture).slice(1).join("\n"),fixture]
 }
 const replay=(k===10?[[8,11],[5,2],[4,4]]:k===9?[[5,2],[1,4],[9,9]]:[[5,2],[1,4]]).map(make)
 const x=k+4+10*j,y=2+(k%3)
 const [,output]=make([x,y]),last=output.split("\n").at(-1).split(" ")
 const field=j===8?(to===4?6:to===3?5:4):[0,1,2,3].find(i=>last[i]!=="0")??3
 const name=["a","b","c","observed","shared","held","watch.expired()"][field]
 const question="After these operations what value is in "+name+"? An empty owner reads as 0. An expired watcher reads as 1.\n"+make([x,y])[0]+"\n"+answer
 const goal=idea+"\nWrite one C++ operation per step. The starter owns integers through unique_ptr. Use make_unique<int>, std::move, swap, reset, read(*owner), acquire or the shared operations shown. Each line is checked before the next runs. Try a draft to inspect the ownership timeline.\n"+actions.map((a,i)=>(i+1)+". "+a[1]).join("\n")
 const [setup,states]=make([15,7])
 const example=k<9?actions:actions.slice(0,1)
 const value=states.split("\n")[example.length-1].split(" ")[field]
 const trace=example.map(a=>a[1]).join(" ")+" After this example, "+name+" is "+value+"."
 return lab(c,j,k,{lang:"C++",ext:"cpp",idea,goal,answer,sample:setup+"\n"+join(example),trace,
  title:actions.at(-1)[1],start:k>=8?"":actions.length===1?"// Choose the owner and operation.":join(actions.slice(0,-1)),spec:{replay,owner:actions.map(a=>a[1]),port:{lang:"C++",imports:headers},workshopId:c.id,blind:k>=9},
  forecast:[question,last[field],idea],edge:[question,last[field],String(+last[field]+1),String(+last[field]+2)]})
}
export const inspectOwners=`std::cout << (a?*a:0) << " " << (b?*b:0) << " " << (c?*c:0) << " " << observed << " " << (shared?*shared:0) << " " << (held?*held:0) << " " << int(watch.expired()) << std::endl;`
