import {logEvent} from "./playtest-log"
import {stage,goalPeek} from "./src/play/stage"
import {isBoss} from "./src/adventure/trail"
import {openGuide,reviewExamples} from "./visual-review"
import {finishLesson,chapterCard} from "./src/adventure/rewards"
import {safetyTools} from "./safety-labs"
import {devTools} from "./dev-labs"
import {osTools} from "./os-labs"
import {interpreter} from "./interpreter"
import {webTools} from "./web-labs"
import {mathTools} from "./math-labs"
import {machine,fixtures} from "./visual-courses"

const el=id=>document.getElementById(id)
const hex=n=>n.toString(16).padStart(2,"0").toUpperCase()
const binary=n=>n.toString(2).padStart(8,"0")
const buttons=(ids,fn)=>ids.forEach((id,i)=>el(id).onclick=()=>fn(i))
const display=(id,text)=>el(id).textContent=text
function switches(host,r){
 const numbers=r.j===2
 let n=numbers?255:0
 host.innerHTML=`<p>Tap a switch. Its label shows its value when on.</p>
  <div class="bitRow">${Array.from({length:8},(_,i)=>`<button aria-label="Switch ${128>>i}"><small>${128>>i}</small><b></b></button>`).join("")}</div>
  <output id="reading"></output>
  <button id="less">−1</button> <button id="more">+1</button> <button id="zero">All off</button>
  ${numbers?`<hr><label>First number <input id="one" type="number" step="any" value="0.1"></label>
  <label>Second number <input id="two" type="number" step="any" value="0.2"></label>
  <output id="sum"></output>`:""}`
 function draw(){
  host.querySelectorAll(".bitRow button").forEach((b,i)=>{
   const bit=(n>>7-i)&1
   b.setAttribute("aria-pressed",String(!!bit))
   b.lastChild.textContent=bit
   b.onclick=()=>{n^=128>>i;draw()}
  })
  display("reading",binary(n)+"\nTotal "+n+"   ·   Hex "+hex(n)+(numbers?"\nSigned "+(n>127?n-256:n):""))
 }
 buttons(["less","more","zero"],i=>{n=i===2?0:(n+(i?1:255))%256;draw()})
 if(numbers){
  const sum=()=>{
   const a=el("one").valueAsNumber,b=el("two").valueAsNumber
   display("sum",Number.isFinite(a+b)?"JavaScript sum   "+(a+b)+"\nRounded to 2 places   "+(a+b).toFixed(2):"Enter two small numbers.")
  }
  el("one").oninput=el("two").oninput=sum
  sum()
 }
 draw()
}
function media(host){
 host.innerHTML=`<label>Encode a word <input id="word" maxlength="32" value="Aé"></label><output id="bytes"></output>
  <div class="mixer"><div>${["Red","Green","Blue"].map((name,i)=>`<label>${name} <span></span><input aria-label="${name}" type="range" min="0" max="255" value="${[68,220,199][i]}"></label>`).join("")}
  <output id="colour"></output></div>
  <div><p>Tap to paint</p><div class="pixels">${Array.from({length:64},(_,i)=>`<button aria-label="Pixel ${1+i%8}, ${1+(i>>3)}" aria-pressed="false"></button>`).join("")}</div>
  <span id="lit"></span></div></div>`
 const encode=()=>{
  const bytes=[...new TextEncoder().encode(el("word").value)]
  display("bytes",bytes.length+" bytes\nDecimal   "+bytes.join(" ")+"\nHex   "+bytes.map(hex).join(" "))
 }
 function mix(){
  const rgb=[...host.querySelectorAll("input[type=range]")].map(s=>{
   s.previousElementSibling.textContent=s.value
   return +s.value
  })
  const color="#"+rgb.map(hex).join("")
  display("colour",color)
  host.style.setProperty("--paint",color)
 }
 host.oninput=()=>{encode();mix()}
 host.oninput()
 const count=()=>display("lit",host.querySelectorAll('[aria-pressed=true]').length+" / 64 lit")
 host.querySelectorAll("button").forEach((b,i)=>{
  if([10,13,25,30,34,35,36,37].includes(i))b.setAttribute("aria-pressed","true")
  b.onclick=()=>{b.setAttribute("aria-pressed",String(b.getAttribute("aria-pressed")!=="true"));count()}
 })
 count()
}
function gates(host){
 let a=0,b=1
 const ops={AND:(a,b)=>a&b,OR:(a,b)=>a|b,XOR:(a,b)=>a^b}
 const choices=Object.keys(ops).map(s=>"<option>"+s+"</option>").join("")
 host.innerHTML=`<button id="a"></button> <button id="b"></button><div class="truth"><table>
 <thead><tr>${["A","B","NOT A","AND","OR","XOR"].map(s=>"<th>"+s+"</th>").join("")}</tr></thead>
 <tbody>${[0,1].flatMap(x=>[0,1].map(y=>"<tr>"+[x,y,1-x,x&y,x|y,x^y].map(v=>"<td>"+v+"</td>").join("")+"</tr>")).join("")}</tbody></table></div>
 <p>Build a half-adder. Choose gates that add the two inputs correctly for all four rows.</p>
 <label>Carry <bq-picker id="carry">${choices}</bq-picker></label>
 <label>Low bit <bq-picker id="low">${choices}</bq-picker></label>
 <output id="pair"></output>`
 function draw(){
  display("a","A = "+a);display("b","B = "+b)
  host.querySelectorAll("tbody tr").forEach((row,i)=>row.classList.toggle("live",i===2*a+b))
  const sum=(x,y)=>2*ops[el("carry").value](x,y)+ops[el("low").value](x,y)
  const correct=[0,1,2,3].filter(n=>sum(n>>1,n%2)===(n>>1)+n%2)
  display("pair","Output   "+binary(sum(a,b)).slice(-2)+"   ·   "+correct.length+" / 4 sums correct")
 }
 buttons(["a","b"],i=>{if(i)b^=1;else a^=1;draw()})
 host.onchange=draw;draw()
}
function cpu(host,r){
 const program=!!r.model.tasks[0].l
 host.innerHTML=`<p>Each line is one instruction. Positions start at 0. Edit the starting RAM and watch the register change.</p>
 <details><summary>Instruction guide</summary><p>SET n puts a number in the register. LOAD n reads cell n. STORE n writes the register into cell n. ADD n and SUB n add or subtract that cell, wrapping at 256.</p><p>JMP n goes to position n. JZ n goes there if the register is zero. HALT ends the run. Use up to eight lines.</p></details>
 <div class="ram">${(r.j===7?fixtures[0]:[3,5,8,9]).map((n,i)=>`<label>${r.j===7?["Letter","Red","Green","Blue"][i]:"Cell "+i}<input type="number" min="0" max="255" value="${n}"></label>`).join("")}</div>
 ${program?"<p>Step through your solution in the answer box.</p>":'<label>Program<textarea id="listing" rows="4" spellcheck="false">SET 2\nADD 1\nHALT</textarea></label>'}
 <button id="stepCPU">Step</button> <button id="runCPU">Run</button> <button id="resetCPU">Reset</button>
 <output id="register"></output><div id="trace"></div>`
 const src=el(program?"visualAnswer":"listing")
 let steps=0
 function run(limit){
  const ram=[...host.querySelectorAll("input")].map(b=>b.valueAsNumber)
  steps=0;display("trace","")
  if(!ram.every(n=>Number.isInteger(n)&&n>=0&&n<256))return display("register","Each cell needs a whole number from 0 to 255.")
  const m=limit?machine(src.value,ram,limit):{pc:0,value:0,ram,steps:[]}
  steps=m.steps.length
  display("register","PC "+m.pc+"   ·   Register "+m.value+"   ·   "+(m.halted?"Halted":"Steps "+steps)+"\nRAM   "+m.ram.join("   ")+(m.error?"\n"+m.error:""))
  display("trace",m.steps.map(s=>s.at+"  "+s.line+" → "+s.value+"   ["+s.ram.join(", ")+"]").join("\n"))
  el("trace").scrollTop=el("trace").scrollHeight
 }
 buttons(["stepCPU","runCPU","resetCPU"],i=>run([steps+1,64,0][i]))
 src.addEventListener("input",()=>run(0))
 host.oninput=()=>run(0);run(0)
}
function files(host){
 let saved="A",wait=false,next=0
 host.innerHTML=`<label>Working copy in RAM <input id="copy" value="A" maxlength="30"></label>
 <label><input type="checkbox" id="write" checked> Allow writing</label>
 <button id="storeFile">Save file</button> <button id="boot">Restart</button>
 <output id="disk"></output><hr><p>Two processes share a processor. Give one of them a turn.</p>
 <button id="pauseA">Make A wait</button> <button id="tick">Next turn</button><output id="schedule">Ready · A and B</output>`
 const draw=msg=>display("disk","/bay/log/day.txt   ·   "+saved+"\n"+msg)
 buttons(["storeFile","boot"],i=>{
  if(i){el("copy").value=saved;return draw("Reopened from storage.")}
  if(!el("write").checked)return draw("Write permission denied.")
  saved=el("copy").value;draw("Saved to storage.")
 })
 let history=[]
 buttons(["pauseA","tick"],i=>{
  if(!i){wait=!wait;display("pauseA",wait?"Resume A":"Make A wait")}
  else{const job=wait?1:next;history.push(job?"B":"A");next=1-job}
  display("schedule",(wait?"A is waiting":"Both ready")+"\nLast turns   "+history.slice(-12).join(" "))
 })
 draw("Edit, save, edit again and restart.")
}
function source(host){
 let built=2
 host.innerHTML=`<p>Try a tiny language with one command, print(n). Use a whole number from 0 to 255. Compare running the source directly with building a copy.</p>
 <label>Source <input id="sourceCode" value="print(5)" maxlength="30"></label>
 <button id="interpret">Interpret</button> <button id="buildCode">Build</button> <button id="execute">Run build</button><output id="built"></output>`
 const draw=msg=>display("built","Built instructions   SET "+built+" → PRINT\n"+msg)
 buttons(["interpret","buildCode","execute"],i=>{
  const match=/^print\((\d{1,3})\)$/.exec(el("sourceCode").value.trim())
  if(i!==2&&!match)return draw("Syntax error. Try print(7).")
  if(i===1){built=Number(match[1]);return draw("Build saved. Edit the source and run the build.")}
  const n=i===2?built:Number(match[1])
  draw(n>255?"Runtime error. Value exceeds one byte.":"Output   "+n)
 })
 draw("The old build prints 2. What happens when you edit the source?")
}
function packet(host){
 host.innerHTML=`<label>Four bytes in hex <input id="packet" value="41 10 99 FF" maxlength="32"></label>
 <output id="decoded"></output>`
 const draw=()=>{
  const text=el("packet").value.trim()
  host.style.setProperty("--paint","transparent")
  if(!/^[a-f\d]{2}(?:\s+[a-f\d]{2}){3}$/i.test(text))return display("decoded","Use four pairs of hex digits separated by spaces.")
  const [n,...rgb]=text.split(/\s+/).map(s=>parseInt(s,16))
  if(!/[a-z]/i.test(String.fromCharCode(n)))return display("decoded","The first byte must be an ASCII letter.")
  const colour="#"+rgb.map(hex).join("")
  host.style.setProperty("--paint",colour)
  display("decoded",String.fromCharCode(n)+"   ·   "+colour+"\nRAM   "+[n,...rgb].join("   ")+"\n"+[n,...rgb].map(binary).join(" "))
 }
 el("packet").oninput=draw;draw()
}
const tools={...devTools,...osTools,interpreter,...safetyTools,...webTools,...mathTools,bits:switches,numbers:switches,media,gates,cpu,files,source,packet}

export function visualOutline(c,v,open,esc,show,start,trail){
 const count=c.lessons.filter(r=>v.wins[r.key]).length
 open(`<div class="overline">Interactive labs · ${count} / ${c.mainCount} complete</div>
  <h2>${esc(c.name)}</h2><p>${esc(c.desc)}</p>
  <button class="primary" id="startVisual">${count?"Continue":"Start"} · ${esc(c.lessons[start].title)}</button>
  <button id="courseTrail" class="subtle">Adventure map</button>
  ${c.units.map((unit,j)=>{
   const rows=c.lessons.filter(r=>r.j===j)
   return `<details class="visualUnit" ${j===c.lessons[start].j?"open":""}><summary>${j+1}. ${esc(unit.title)} · ${rows.filter(r=>v.wins[r.key]).length} / ${rows.length}</summary>
   <div class="optionsReview">${rows.map(r=>`<button class="option" data-pos26="${r.p}"><span class="num">${r.p+1}</span>${esc(r.title)} ${v.wins[r.key]?"✓":""}</button>`).join("")}</div></details>`
  }).join("")}`)
 el("courseTrail").onclick=trail
 el("startVisual").onclick=()=>show(c.ci,start)
 document.querySelectorAll("[data-pos26]").forEach(b=>b.onclick=()=>show(c.ci,+b.dataset.pos26))
}
export function visualLesson({c,r,v,state,send,mount,refresh,show,outline,saveDraft,esc,open}){
 const u=c.units[r.j],t=r.model.tasks[0],last=r.p===c.mainCount-1
 const tool=t.l?.lang==="Byte machine"?"cpu":u.tool
 const guided="guided_"+r.key
 mount(`<div class="visualLab">
  <div class="labNav"><button id="outline">${esc(c.name)} ▾</button>
  <button id="backLab" aria-label="Previous lesson" ${r.p?"":"disabled"}>←</button>
  <span>${r.p+1} / ${c.mainCount}</span>
  <button id="aheadLab" aria-label="Next lesson" ${last?"disabled":""}>→</button>
  <button id="labGuide">Guide</button><span id="labScore"></span></div>
  <div class="labColumns">
  <section><div class="overline">${r.j+1} · ${esc(u.title)}</div><h1>${esc(r.title)}</h1>
  <p>${esc(u.summary)}</p><p class="labDemo">${esc(t.guide.sample)}</p>
  <div id="labReview"></div><div id="labTool"></div></section>
  <section><div class="overline">Your turn · ${t.l?"Program":"Experiment"}</div>
  <h2 id="labPrompt">${esc(t.topic)}</h2>
  ${t.l?goalPeek(r.title,esc(t.topic)):""}
  ${t.l?'<textarea data-code-field id="visualAnswer" rows="8" maxlength="500" spellcheck="false" aria-labelledby="labPrompt"></textarea>':'<input id="visualAnswer" aria-labelledby="labPrompt" autocomplete="off" spellcheck="false" maxlength="120">'}
  <p><button id="checkLab" class="primary">Check ${t.l?"program":"answer"}</button>
  <button id="hintLab">Free hint</button>
  <button id="revealLab" hidden>Show solution · full XP</button></p>
  <p id="labHint" hidden></p>
  <output id="labFeedback" role="status"></output>
  <pre id="labSolution" hidden></pre>
  <button class="primary" id="continueLab" hidden>${last?"Course outline":"Next lesson →"}</button>
  <div id="labChapter"></div></section></div></div>`)
 const input=el("visualAnswer"),feedback=el("labFeedback")
 const play=stage(document.querySelector(".visualLab"),v,r,[t],0,isBoss(c,r))
 input.dataset.language=t.l?.lang||""
 input.value=v.drafts[r.key]||""
 const score=()=>display("labScore",v.wins[r.key]?"✓ "+v.lessonXP[r.key]+" XP":(10)+" XP available")
 score()
 el("continueLab").hidden=!v.wins[r.key]
 el("outline").onclick=()=>outline(c)
 reviewExamples(el("labReview"),c,r,esc)
 el("labGuide").onclick=()=>openGuide(c,r,open,esc)
 buttons(["backLab","aheadLab"],i=>show(c.ci,r.p+(i?1:-1)))
 el("continueLab").onclick=()=>last?outline(c):show(c.ci,r.p+1)
 input.oninput=()=>{
  feedback.textContent=""
  v.drafts[r.key]=input.value
  saveDraft()
 }
 el("hintLab").onclick=()=>{
  el("labHint").hidden=!el("labHint").hidden
  display("labHint",t.hint)
  display("hintLab",el("labHint").hidden?"Free hint":"Hide hint")
 }
 el("revealLab").onclick=()=>{
  if(!v.wins[r.key]){v.notes[guided]=true;refresh();score()}
  el("labSolution").hidden=false
  display("labSolution",t.answer+"\n\n"+t.why)
  el("revealLab").hidden=true
 }
 el("checkLab").onclick=()=>{
  logEvent("run",r.title)
  const result=t.evaluate(input.value)
  logEvent(result.ok?"complete":"error",r.title)
  if(result.ok)play.win("Correct")
  else play.error("Try again")
  if(!result.ok){
   feedback.textContent=!el("labHint").hidden&&result.error.endsWith(t.hint)?"Try again. Check each step in the hint.":result.error
   if(input.value.trim()&&el("labSolution").hidden){
    el("revealLab").hidden=false
    if(v.wins[r.key])display("revealLab","Show solution")
   }
   return
  }
  let message="Correct. "
  if(!v.wins[r.key]){
   v.wins[r.key]=true
   v.lessonXP[r.key]=10
   const completion=finishLesson(c,r,state,v,{guided:!!v.notes[guided],blank:!!t.l,project:last&&!!t.l})
   if(completion.rows)chapterCard(el("labChapter"),c,completion.rows,v,send,open,esc)
   message="+"+v.lessonXP[r.key]+" XP · "+completion.notes.map(note=>note+" · ").join("")
   refresh();score()
  }
  feedback.textContent=message+t.why+(c.lessons.every(x=>v.wins[x.key])?" Course complete!":"")
  el("continueLab").hidden=false
  el("revealLab").hidden=true
 }
 input.onkeydown=e=>{if(e.key==="Enter"&&(!t.l||e.ctrlKey||e.metaKey)){e.preventDefault();el("checkLab").click()}}
 return tools[tool](el("labTool"),r)
}
