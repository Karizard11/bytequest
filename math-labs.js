import {pairs,rule} from "./discrete"

const el=id=>document.getElementById(id)
const show=(id,value)=>el(id).textContent=value
function logic(host,r){
 const code=r.model.tasks[0].l
 host.innerHTML=`<p>Use the words NOT, AND, XOR and OR. Parentheses group instructions. Otherwise apply the words in that order.</p>
 ${code?"<p>The table follows your answer as you type.</p>":'<label>Test a rule <input id="rule" maxlength="150" spellcheck="false" value="A AND B"></label>'}
 <div class="truth"><table><thead><tr><th>A</th><th>B</th><th>AND</th><th>OR</th><th>XOR</th><th>Rule</th></tr></thead>
 <tbody>${pairs.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td><td>${a&b}</td><td>${a|b}</td><td>${a^b}</td><td></td></tr>`).join("")}</tbody></table></div>
 <output id="ruleInfo"></output>`
 const input=el(code?"visualAnswer":"rule")
 function draw(){
  let run
  try{
   run=rule(input.value)
   show("ruleInfo","Rows that pass   "+pairs.filter(args=>run(...args)).length+" / 4")
  }catch(e){show("ruleInfo",input.value.trim()?e.message:"Type your rule to see the results.")}
  host.querySelectorAll("tbody tr").forEach((row,i)=>{
   const value=run?run(...pairs[i]):"–"
   row.lastChild.textContent=value
   row.classList.toggle("live",value===1)
  })
 }
 input.addEventListener("input",draw);draw()
}
function sets(host){
 host.innerHTML=`<label>List A <input id="setA" maxlength="80" value="Jo, Sam, Jo"></label>
 <label>List B <input id="setB" maxlength="80" value="Sam, Ada"></label><output id="setInfo"></output>`
 const names=id=>el(id).value.split(",").map(x=>x.trim()).filter(Boolean)
 host.oninput=()=>{
  const left=names("setA"),right=names("setB"),a=[...new Set(left)],b=[...new Set(right)]
  const list=(label,items)=>label+" ("+items.length+")   "+(items.join(", ")||"∅")
  const product=a.flatMap(x=>b.map(y=>"("+x+", "+y+")"))
  show("setInfo",[
   list("A",a),list("B",b),list("Union",[...new Set([...a,...b])]),
   list("Intersection",a.filter(x=>b.includes(x))),list("A minus B",a.filter(x=>!b.includes(x))),
   "A subset of B?   "+(a.every(x=>b.includes(x))?"yes":"no"),
   "All distinct pairs   "+product.length,product.slice(0,10).join(" ")+(product.length>10?" …":""),
   "Matching rows including repeats   "+left.reduce((n,x)=>n+right.filter(y=>x===y).length,0)
  ].join("\n"))
 }
 host.oninput()
}
function clock(host){
 host.innerHTML=`<label>Total <input type="number" min="0" max="10000" id="total" value="11"></label>
 <label>Group size <input type="number" min="1" max="100" id="group" value="4"></label>
 <button id="tickMath">Add one</button> <button id="dayMath">Use 24 hours</button>
 <div class="cycle"></div><output id="remainders"></output>`
 const total=el("total"),group=el("group")
 function draw(){
  const n=total.valueAsNumber,k=group.valueAsNumber,ring=host.querySelector(".cycle")
  ring.replaceChildren()
  if(!Number.isInteger(n)||!Number.isInteger(k)||n<0||n>10000||k<1||k>100)
   return show("remainders","Use a whole total from 0 to 10000 and a group size from 1 to 100.")
  const rem=n%k
  ring.innerHTML=Array.from({length:k},(_,i)=>`<span class="${i===rem?"chosen":""}">${i}</span>`).join("")
  show("remainders",n+" = "+Math.floor(n/k)+" × "+k+" + "+rem+"\n"+n+" % "+k+" = "+rem+
   "\nComplete groups   "+Math.floor(n/k)+"\nPages needed   "+Math.ceil(n/k))
 }
 el("tickMath").onclick=()=>{total.stepUp();draw()}
 el("dayMath").onclick=()=>{group.value=24;draw()}
 host.oninput=draw;draw()
}
function growth(host){
 host.innerHTML=`<label>Input size <b id="sizeRead"></b><input type="range" min="1" max="16" value="4" id="size"></label>
 <p>Compare exact counts. Each bar shows the fraction of the largest count at this size.</p>
 <div id="bars"></div><output id="halves"></output>`
 host.oninput=()=>{
  const n=+el("size").value,chain=[n]
  while(chain.at(-1)>1)chain.push(Math.ceil(chain.at(-1)/2))
  show("sizeRead",n)
  const data=[["Halve to one",chain.length-1],["Single loop",n],["Nested loops",n*n],["Binary patterns",2**n]]
  const max=Math.max(...data.map(([,v])=>v))
  el("bars").innerHTML=data.map(([label,v])=>`<p>${label} · ${v}<meter value="${v}" min="0" max="${max}"></meter></p>`).join("")
  show("halves","Keep the larger half when uneven\n"+chain.join(" → "))
 }
 host.oninput()
}
function graph(host){
 const labels=["A","B","C","D"]
 const options=labels.map(s=>"<option>"+s+"</option>").join("")
 const edges=new Set(["AB","BC","CD"])
 host.innerHTML=`<div class="ram"><label>Start<bq-picker id="startNode">${options}</bq-picker></label><label>Goal<bq-picker id="endNode">${options}</bq-picker></label></div>
 <p>Toggle arrows to change the map. Each button is one possible move.</p>
 <div class="graphMap">${labels.map(a=>labels.filter(b=>b!==a).map(b=>`<button data-edge="${a+b}">${a} → ${b}</button>`).join("")).join("")}</div>
 <output id="routeLab"></output>`
 el("endNode").value="D"
 function draw(){
  host.querySelectorAll("[data-edge]").forEach(b=>b.setAttribute("aria-pressed",String(edges.has(b.dataset.edge))))
  const queue=[el("startNode").value],goal=el("endNode").value,seen=new Set()
  let shortest
  for(const path of queue){
   const a=path.at(-1)
   if(seen.has(a))continue
   seen.add(a)
   if(a===goal)shortest=path
   for(const b of labels)if(edges.has(a+b)&&!seen.has(b))queue.push(path+b)
  }
  show("routeLab",(shortest?"Shortest route   "+[...shortest].join(" → ")+"\nMoves   "+(shortest.length-1):"No route to "+goal)+"\nReachable including start   "+[...seen].join(", "))
 }
 host.querySelectorAll("[data-edge]").forEach(b=>b.onclick=()=>{
  const e=b.dataset.edge
  if(!edges.delete(e))edges.add(e)
  draw()
 })
 host.onchange=draw;draw()
}
function recursion(host){
 host.innerHTML=`<label>Starting input <b id="sumN"></b><input id="depth" type="range" min="0" max="12" value="3"></label>
 <button id="nextCall">Step</button> <button id="rewind">Reset</button>
 <output id="stackRead"></output><div id="frames"></div>`
 const stack=[]
 let result,returning
 function draw(msg){
  show("stackRead",msg)
  el("frames").innerHTML=stack.slice().reverse().map((n,i)=>`<div class="frameRow">sum(${n}) · ${i?"waiting":n===0?"base case":returning?"add "+result:"active"}</div>`).join("")
 }
 function start(){
  result=0;returning=false
  const n=+el("depth").value
  show("sumN",n);stack.splice(0,stack.length,n)
  el("nextCall").disabled=false
  draw("Start with sum("+n+"). The active call is on top.")
 }
 el("nextCall").onclick=()=>{
  const n=stack.at(-1)
  if(n&&!returning){
   stack.push(n-1)
   return draw("Pause sum("+n+"). Ask for sum("+(n-1)+").")
  }
  stack.pop();returning=true
  const old=result
  result+=n
  el("nextCall").disabled=!stack.length
  draw((n?n+" + "+old+" = "+result:"Base case returns 0")+(stack.length?"\nReturn to sum("+stack.at(-1)+")":"\nFinished. Total   "+result))
 }
 el("rewind").onclick=el("depth").oninput=start;start()
}
export const mathTools={logic,sets,clock,growth,graph,recursion}
