// Kept self-contained so exports can replay the same checks with a local DOM.
export async function inspectFrame(code,frame,window,d3,vue){
 const {document,Event}=window
 const {createApp,computed,h,ref,nextTick}=vue
const ensure=(ok,why)=>{if(!ok)throw Error(why)}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
async function server(code,frame){
 const {React,transform,createRoot,flushSync}=window.jsxLab
 const j=frame.server
 ensure(!/^\s*['"]use client['"]/.test(code),"Keep this module on the server.")
 if(j===8)ensure(/async\s+function\s+reserve\s*\([^)]*\)\s*\{\s*['"]use server['"]/.test(code),'Begin reserve with "use server".')
 const compile=source=>new Function("React","load","save","revalidatePath",'"use strict";\n'+transform(source,{transforms:["jsx"],production:true}).code+"\nreturn "+(j===8?"{reserve}":j===7?"{Page,Loading}":"{Page}"))
 const actual=compile(code),target=compile(frame.reference)
 const host=document.createElement("div")
 document.body.replaceChildren(host)
 const root=createRoot(host)
 async function run(build,input){
  const events=[]
  const load=async slug=>{
   events.push(["load",slug])
   if(input.slug==="offline")throw Error("Offline")
   return input.slug==="missing"?null:{...input}
  }
  const save=async n=>{
   events.push(["start",n])
   await Promise.resolve()
   if(input.reject)throw Error("Write failed")
   events.push(["saved",n])
  }
  const invalidate=path=>events.push(["refresh",path])
  const {Page,Loading,reserve}=build(React,load,save,invalidate)
  if(j===8){
   const form=new window.FormData()
   if(input.party!==null)form.set("party",input.party)
   try{return {value:await reserve(form),events}}
   catch(error){return {error:error.message,events}}
  }
  const ui=input.loading?React.createElement(Loading):await Page({params:Promise.resolve({slug:input.slug}),trip:{...input}})
  flushSync(()=>root.render(ui))
  ensure(host.children.length===1&&host.firstElementChild.localName==="main","Return one main element.")
  const inspect=el=>[el.localName,el.textContent.trim(),[...el.children].map(inspect)]
  return {view:inspect(host.firstElementChild),events}
 }
 const samples=j===8?[...(frame.parties||["1","8","9","0","-1","1.5","abc",null]).map(party=>({party})),{party:"3",reject:true}]:
  j===7?[{loading:true},{slug:"missing"},{slug:"offline"},...frame.inputs]:frame.inputs
 for(const input of samples){
  const want=await run(target,input),got=await run(actual,input)
  const title=j===8?"party "+JSON.stringify(input.party)+(input.reject?" with a failed write":""):input.slug||"Loading"
  ensure(same(want.events,got.events),title+" · check call order and arguments. Expected "+JSON.stringify(want.events)+", received "+JSON.stringify(got.events))
  ensure(same(want,got),title+" · expected "+JSON.stringify(want)+", received "+JSON.stringify(got))
 }
 if(j===8)flushSync(()=>root.render(React.createElement("p",null,"Validation and refresh checks passed.")))
}
async function controls(code,frame){
 const vue=frame.engine==="vue"
 const {React,useState,createRoot,flushSync,transform}=window.jsxLab||{}
 if(!vue)ensure(/^\s*['"]use client['"]\s*;?/.test(code),'Put "use client" at the beginning of this interactive file.')
 const compiled=vue?code:transform(code,{transforms:["jsx"],production:true}).code
 const build=vue?new Function("ref","computed","h",'"use strict";\n'+code+"\nreturn make")(ref,computed,h):
  new Function("React","useState",'"use strict";\n'+compiled+"\nreturn App")(React,useState)
 const {ids,move,show,blocked,label}=frame
 if(frame.childDisplay||frame.childButton){
  const component=name=>new Function("ref","computed","h",'"use strict";\n'+code+"\nreturn "+name)(ref,computed,h)
  const host=document.createElement("div")
  if(frame.childDisplay){
   const Reading=component("Reading")
   for(const value of [37,0]){
    const root=createApp(Reading,{value})
    root.mount(host)
    ensure(host.querySelector("output#value")?.textContent===String(value),"Reading must display its value prop independently.")
    root.unmount()
   }
  }
  if(frame.childButton){
   const Step=component("Step")
   for(const blocked of [false,true]){
    let changes=0
    const root=createApp(Step,{blocked,onAdvance:()=>changes++})
    root.mount(host)
    const button=host.querySelector("button#step")
    ensure(button?.disabled===blocked,"Step must reflect its blocked prop.")
    button.click()
    await nextTick()
    ensure(changes===(blocked?0:1),"Only an enabled Step may emit advance, once per click.")
    root.unmount()
   }
  }
 }
 // Author-supplied arithmetic is evaluated in the same isolated frame.
 const evaluate=expr=>new Function("n","start","limit","return "+expr)
 const advance=evaluate(move),value=evaluate(show),disabled=evaluate(blocked)
 async function mount(start,limit,check){
  const host=document.createElement("div")
  document.body.replaceChildren(host)
  const root=vue?createApp({setup:()=>build({start,limit})}):createRoot(host)
  if(vue)root.mount(host)
  else flushSync(()=>root.render(React.createElement(build,{start,limit})))
  if(!check)return
  const get=key=>host.querySelector("main "+key)
  let n=start
  function inspect(){
   const where="At count "+n+" with limit "+limit+" · "
   if(ids.includes(0))ensure(get("output#value")?.textContent.trim()===String(value(n,start,limit)),where+"show "+value(n,start,limit)+" in output#value.")
   if(ids.includes(1)){
    const step=get("button#step")
    ensure(step?.textContent.trim()===label,where+"add button#step named "+label+".")
    ensure(step.disabled===disabled(n,start,limit),where+"check when to disable "+label+".")
   }
   if(ids.includes(2))ensure(get("span#count")?.textContent.trim()===String(n),where+"check span#count.")
   if(ids.includes(3))ensure(get("button#reset")?.textContent.trim()==="Reset",where+"add button#reset named Reset.")
  }
  async function click(b){
   if(vue){b.click();await nextTick()}
   else flushSync(()=>b.click())
  }
  inspect()
  if(ids.includes(1))for(let i=0;i<(frame.trace?.clicks??(limit+1));i++){
   await click(get("button#step"))
   if(!disabled(n,start,limit))n=advance(n,start,limit)
   inspect()
  }
  if(frame.trace)ensure(get("span#count")?.textContent===frame.trace.expected,"Check the predicted count after "+frame.trace.clicks+" clicks.")
  if(ids.includes(3)){
   await click(get("button#reset"))
   n=start
   inspect()
  }
  root.unmount()
 }
 for(const pair of frame.inputs)await mount(...pair,true)
 await mount(...frame.inputs[0],false)
}
function browser(code,frame){
 const samples=[["Bay","<b>East</b>",{port:"",note:"Old",session:'{"count":2,"port":"Bay","note":"late"}'}],["Dock","South",{}],["Hill","Go",{port:"East",session:"broken",draft:"saved"}]]
 function run(source,[port,note,old],broken,live=false){
  const root=document.createElement("section")
  root.innerHTML=frame.fixture
  const field=root.querySelector("input"),out=root.querySelector("output"),btn=root.querySelector("button")
  const store=new Map(Object.entries(old)),observers=[]
  const storage={
   getItem:k=>store.get(k)??null,removeItem:k=>store.delete(k),
   setItem:(k,v)=>{if(broken)throw Error("Storage quota reached");store.set(k,String(v))}
  }
  class Observer{
   constructor(cb){this.cb=cb}
   observe(el){if(el===root)observers.push(this.cb)}
  }
  let signal,requests=0
  const fetch=(path,options)=>{
   ensure(path==="/trips"&&options?.signal,"Pass an AbortController signal when requesting /trips.")
   signal=options.signal
   requests++
   return new Promise((_,reject)=>signal.addEventListener("abort",()=>reject(new window.DOMException("Stopped","AbortError")),{once:true}))
  }
  const install=new Function("ResizeObserver","fetch","AbortController",'"use strict";\n'+source+"\nreturn install")(Observer,fetch,window.AbortController)
  install(root,storage,{port,note})
  if(frame.chapter===7)ensure(requests===1&&signal.aborted===false,"Start exactly one active request with a fresh signal.")
  if(live){document.body.replaceChildren(root);return}
  const states=[]
  const capture=()=>states.push([field.value,field.size,field.title,field.placeholder,out.textContent,out.title,out.children.length,btn.disabled,btn.textContent,JSON.stringify(Object.fromEntries(Object.entries(root.dataset).sort())),JSON.stringify([...store].sort())])
  capture()
  for(const [edit,width] of [[" New ",250],["",480],["<i>Trip</i>",620]]){
   field.value=edit;field.dispatchEvent(new Event("input"));capture()
   btn.click();capture()
   observers.forEach(cb=>cb([{target:root,contentRect:{width}}]));capture()
   root.dispatchEvent(new Event("stop"));capture()
   if(frame.chapter===7)ensure(requests===1&&signal.aborted,"Cancel the pending request when the panel stops.")
  }
  return states
 }
 for(const [i,sample] of samples.entries()){
  const broken=frame.chapter===5&&i===1
  const expected=run(frame.reference,sample,broken),actual=run(code,sample,broken)
  for(const [step,row] of expected.entries()){
   const field=row.findIndex((x,k)=>actual[step][k]!==x)
   const label=["input value","input size","input title","placeholder","output text","output title","output markup","disabled state","button text","root data","saved values"][field]
   if(field!==-1)throw Error("Scenario "+(i+1)+" · "+(step?["edit","click","resize","stop"][(step-1)%4]:"initial render")+" · check "+label+". Expected "+JSON.stringify(row[field])+".")
  }
 }
 run(code,samples[0],false,true)
}

function draw(code,frame){
 const create=source=>new Function("d3",'"use strict";\n'+source+"\nreturn draw")(d3)
 const solution=create(code),reference=create(frame.reference)
 const svg=()=>d3.select(document.createElementNS("http://www.w3.org/2000/svg","svg"))
 function marks(node){
  return [node.localName,[...node.attributes].map(a=>[a.name,a.value]).sort(),node.children.length?"":node.textContent,[...node.children].map(marks)]
 }
 let el,expected,prior
 for(const [i,rows] of frame.inputs.entries()){
  if(!frame.keyed||!el){el=svg();expected=svg()}
  solution(el,structuredClone(rows))
  reference(expected,structuredClone(rows))
  const actual=marks(el.node()),target=marks(expected.node())
  if(!same(actual,target)){
   const idx=target[3].findIndex((m,n)=>!same(actual[3][n],m))
   const describe=(row,j)=>j<0?row[1]:row[3][j]||"missing"
   throw Error("Dataset "+(i+1)+" · check "+(idx<0?"the root or mark count":"mark "+(idx+1))+". Expected "+JSON.stringify(describe(target,idx))+". Received "+JSON.stringify(describe(actual,idx))+".")
  }
  if(frame.keyed){
   const next=new Map(el.selectAll("rect").nodes().map((node,n)=>[rows[n].port,node]))
   for(const [key,node] of next)if(prior?.has(key))ensure(node===prior.get(key),"Reuse the rectangle for "+key+" when its row moves. Join with a port key.")
   prior=next
  }
 }
 document.body.replaceChildren(el.node())
}
function canonical(x){
 if(Array.isArray(x))return x.map(canonical)
 if(x&&typeof x==="object")return Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])]))
 return x
}
async function plot(code,frame){
 const create=source=>new Function('"use strict";\n'+source+"\nreturn chart")()
 const solution=create(code),reference=create(frame.reference)
 let preview
 for(const [i,x] of frame.inputs.entries()){
  const got=solution(structuredClone(x)),want=reference(x)
  for(const key of ["data","layout","table"])ensure(same(canonical(got?.[key]),canonical(want[key])),"Dataset "+(i+1)+" · check "+key+". Expected "+JSON.stringify(want[key]))
  if(!i)preview=got
 }
 const host=document.createElement("div")
 document.body.replaceChildren(host)
 if(window.Plotly)await window.Plotly.newPlot(host,preview.data,{height:250,margin:{l:48,r:12,t:46,b:48},...preview.layout},{displayModeBar:false,responsive:true})
 if(preview.table.length){
  const grid=document.createElement("table")
  for(const row of [["Hour","Load","Solar"].slice(0,preview.table[0].length),...preview.table]){
   const tr=grid.insertRow()
   for(const v of row){
    const cell=document.createElement(tr.rowIndex?"td":"th")
    cell.textContent=v
    tr.append(cell)
   }
  }
  document.body.append(grid)
 }
}

 if(frame.engine==="browser")return browser(code,frame)
 if(frame.engine==="d3")return draw(code,frame)
 if(frame.engine==="plotly")return plot(code,frame)
 if(frame.server)return server(code,frame)
 return controls(code,frame)
}
