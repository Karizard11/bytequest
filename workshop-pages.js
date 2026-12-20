const vanilla=[
 ["switch","Berth","Free","Taken","A status sign needs a visible label and a value. Change the value without replacing the button that owns the click handler."],
 ["count","Passengers",0,1,"A click handler runs once per click. Store the running count outside the handler so each click starts from the previous total."],
 ["input","Booking","Guest","Passenger","An input event fires while a visitor types. Read the current value from the event target, then trim surrounding spaces."],
 ["list","Packing",["Map","Hat","Bag"],"Pack","A list with a selected item needs both the underlying array and a position. Wrap the position without losing the items."],
 ["input","Words","Empty","Draft","Whitespace can separate words without adding content. Trim before deciding whether a field is empty."],
 ["input","Files","No file","Result","File lookup in this exercise is local. Treat a file name as text and render it with textContent."],
 ["count","Quantity",1,2,"An increment of two means the first quantity matters. Keep the original quantity for a later reset."],
 ["list","Arrivals",["Bay","Pier","Hill"],"Arrival","Keep a status region in the page while changing its text. A native button can receive keyboard focus."],
 ["switch","Route","Open","Closed","A toggle needs one source of truth. Derive the button state and the visible value from the same boolean."],
 ["list","Board",["East","North","West","South"],"Gate","Separate a route index from its display text. A cyclic index can never exceed the last valid position."]
]
const components=[
 ["switch","Harbour","Morning","Evening","JSX places a value inside braces. Returning a component gives React a description of the view for each state."],
 ["list","Crew",["Ada","Kai","Bo"],"Member","Keep the crew collection unchanged. Change the selected index when cycling through names."],
 ["input","Search","All","Query","A controlled input reads its value from state. Update it on every change so React can render the latest query."],
 ["input","Passenger","Anonymous","Name","One piece of state can drive an editable field and a separate passenger preview."],
 ["switch","Profile","Public","Private","The state setter schedules a render. Derive the preview from the latest boolean and avoid storing a second copy."],
 ["input","Manifest","Everyone","Filter","The raw input and the formatted search term are different. Keep the raw value editable and derive the preview."],
 ["count","Cargo",2,3,"Use a functional state update for a change based on the previous count. React can queue several updates before the next render."],
 ["list","Duty",["Jo","Sam","Li","Ari"],"Shift","An index that reaches the list length must wrap to zero. Use the previous index inside the state setter."],
 ["switch","Boarding","Waiting","Ready","The same state controls the accessible button description and the visible boarding status."],
 ["count","Dashboard",5,2,"One state value can drive a stepper and its summary. Reset to the initial value rather than subtracting one step."]
]
function interaction([mode,label,a,b],k){
 const input=mode==="input",list=mode==="list",toggle=mode==="switch"
 const title=["Show the starting value","Connect the control","Add a label","Restore the initial state","Announce changes","Format the summary","Complete the panel","Add keyboard feedback","Review interaction"][k]
 const labelled=[2,5,6,7].includes(k),reset=[3,6,7,8].includes(k),live=[4,5,6,7,8].includes(k)
 const active=k!==0
 const aria=live?' aria-live="polite"':""
 const start=input?'""':toggle?"false":list?"0":String(a)
 const button=input?null:toggle?"Toggle":list?"Next":"Add"
 const step=toggle?"!v":list?"(v + 1) % "+a.length:"v + "+b
 let expr=input?'(v.trim() || '+JSON.stringify(a)+')':toggle?'(v ? '+JSON.stringify(b)+' : '+JSON.stringify(a)+')':list?JSON.stringify(a)+"[v]":"v"
 let value=input?s=>s.trim()||a:toggle?s=>s?b:a:list?s=>a[s]:s=>s
 let formatting=""
 if(input&&[4,5,6,7].includes(k)){
  const upper=k===4||k===6
  const original=value
  value=s=>upper?original(s).toUpperCase():original(s).toLowerCase()
  expr+=upper?".toUpperCase()":".toLowerCase()"
  formatting=upper?" Uppercase the whole result including its fallback.":" Lowercase the whole result including its fallback."
 }else if(!input&&k===4){
  formatting=" Show the result inside square brackets."
  expr='"[" + '+expr+' + "]"'
  const original=value
  value=s=>"["+original(s)+"]"
 }
 const initial=input?"":toggle?false:list?0:a
 const prefix=k===8?value(initial)+" → ":labelled?label+(k===5?" = ":" · "):""
 const display=s=>prefix+value(s)
 const steps=input?[" Jo ","Kai"," ","<A>"]:Array.from({length:list?a.length+1:3},(_,i)=>toggle?i%2===0:list?(i+1)%a.length:a+b*(i+1))
 const goal=(input?"Preview the trimmed input, using "+a+" for blank text.":toggle?"Start with "+a+" and alternate with "+b+" on each click.":list?"Cycle through "+a.join(", ")+" starting with the first and wrapping after the last.":"Start at "+a+" and add "+b+" per click.")+formatting
 const caption=k===0?"Initial text must be "+JSON.stringify(display(initial))+".":goal+(k===8?" Show the original value on the left and the current value on the right. After Reset both sides should agree.":"")+(prefix?" Prefix the displayed text with "+JSON.stringify(prefix)+".":"")
 const trigger=input?'input aria-label="'+label+'"':'button'
 const control=active?(input?'<'+trigger+'>':"<button>"+button+"</button>"):""
 const resetButton=reset?"<button id=\"reset\">Reset</button>":""
 const output="<output"+aria+"></output>"
 const instructions=(active?input?'Use one input with aria-label="'+label+'" and respond to input events. ':'Use a button labelled '+button+'. ':"")+"Show the value in one output element. "+caption+(live?' Give output aria-live="polite".':"")+(reset?" A second button labelled Reset with id reset restores the initial state.":"")+(k===7?" Pressing Escape anywhere in the panel should reset it too.":"")
 return {title,steps,active,input,initial,display,reset,live,control,resetButton,output,instructions,button,start,step,expr:JSON.stringify(prefix)+" + "+expr}
}
// Use the same event sequence in the question and in the browser replay.
// Learners can type the answers on a keyboard without a middle dot key.
function pagePrediction(demo,react,k,row){
 const {u,page,fixture}=demo
 const [mode,,items]=row
 const visits=mode==="list"?items.length:3
 const texts=[" Jo ",null,"  Ada Li  ","   "," Pier 2 ","  Ada Bay "]
 const count=[1,0,2,visits,1,2][k]
 const typed=u.input&&u.active?[texts[k]]:null
 const states=typed||u.steps.slice(0,count)
 const expected=[u.initial,...states].map(v=>u.display(v).replaceAll(" · "," - "))
 const actions=!u.active?"on first render":typed?"after entering "+JSON.stringify(typed[0]):"after "+count+" "+u.button+" click"+(count===1?"":"s")
 const ask=u.reset?"Give two output lines. First report the display "+actions+", then the display after Reset.":"What does output show "+actions+"? Include any label or punctuation."
 const results=u.reset?[expected.at(-1),expected[0]]:[expected.at(-1)]
 const why=!u.active?"No event has run. Read the starting value through the output expression.":
  u.reset?"Reset restores the original state. Check how that state is displayed after the handler runs.":
  typed?"Trim first. A field containing only spaces uses the fallback. Apply any case conversion after the fallback.":
  mode==="list"?"Each click advances the index. Taking the remainder wraps the last position back to the first.":
  mode==="switch"?"Each click flips the Boolean once. An even number of flips restores its initial value.":
  "Each click adds the step to the previous total. Format the display after applying the last change."
 return {question:["Read this example"+(react?"":" with "+fixture)+"\n"+demo.answer+"\n"+ask,results.join("\n"),why],
  replay:{fixture,page:{...page,typed,expected}}}
}
export function pageExercise(kind,j,k,revision=false){
 const react=kind==="react",original=(react?components:vanilla)[j]
 const [mode,name,a,b,lesson]=original
 // The prior chapter solution cannot pass by adding a key listener alone.
 const row=!revision?original:
  mode==="list"?[mode,name,[...a].reverse(),b,lesson]:
  mode==="switch"?[mode,name,b,a,lesson]:
  mode==="count"?[mode,name,a+1,b+1,lesson]:
  [mode,name,"Not set",b,lesson]
 const [,label,,,idea]=row
 function render(stage){
  const u=interaction(row,stage)
  const {control,resetButton,output,step,expr,start,input,reset,active}=u
  const fixture='<section>'+control+resetButton+output+'</section>'
  let answer
  if(react){
   const main=!active?"":input?'<input aria-label="'+label+'" value={v} onChange={e=>set(e.target.value)} />':'<button onClick={()=>set(v=>'+step+')}>'+u.button+'</button>'
   answer='function App(){\n  '+(active?'const [v,set]=useState('+start+');':'const v='+start+';')+'\n  return <section'+(stage===7?' onKeyDown={e=>{if(e.key==="Escape") set('+start+')}}':'')+'>\n    '+main+(reset?'\n    <button id="reset" onClick={()=>set('+start+')}>Reset</button>':'')+'\n    '+output.replace('></output>','>{'+expr+'}</output>')+'\n  </section>;\n}'
  }else{
   answer='let v = '+start+';\nconst out = document.querySelector("output");\nfunction draw(){ out.textContent = '+expr+'; }\ndraw();'
   if(active)answer+='\nconst control = document.querySelector("'+(input?"input":"button")+'");\ncontrol.addEventListener("'+(input?"input":"click")+'", e=>{\n  v = '+(input?'e.target.value':step)+';\n  draw();\n});'
   if(reset)answer+='\nfunction reset(){ v = '+start+'; '+(input?'control.value = ""; ':'')+'draw(); }\ndocument.querySelector("#reset").addEventListener("click",reset);'
   if(stage===7)answer+='\ndocument.addEventListener("keydown", e=>{ if(e.key==="Escape") reset(); });'
  }
  const page={expected:[u.display(u.initial),...u.active?u.steps.map(u.display):[]],typed:input&&active?u.steps:null,reset,keyboard:stage===7,live:u.live,button:u.button,label}
  return {u,fixture,answer,page}
 }
 const {u,fixture,answer,page}=render(k)
 const demo=render([1,0,1,2,3,4,4,3,1][k])
 if(k===3)demo.answer=demo.answer.replaceAll(" · "," - ")
 const debug=k===1||k===3
 let start=k===0?answer.replace('"" + ','"old" + '):""
 if(k===1)start=react?answer.replace(u.input?"set(e.target.value)":"set(v=>"+u.step+")",u.input?'set("")':'set(v=>v)'):answer.replace(u.input?"v = e.target.value;":"v = "+u.step+";","v = v;")
 if(k===3)start=react?answer.replace('onClick={()=>set('+u.start+')}','onClick={()=>{}}'):answer.replace('"click",reset','"click",draw')
 const title=u.title+" · "+label
 const trace="Read the initial value, follow one event and check the next render. "+(react?"The setter should receive a different value.":"Update the stored value before writing it into output.")
 const topic=(react?"Write function App() using JSX and useState for changing values. ":"Write JavaScript for this supplied HTML.\n"+fixture+"\n")+u.instructions
 const edge=[label+" · After Reset, what should the plain display show?",render(3).page.expected[0],render(3).page.expected[1],"undefined",idea]
 const probe=k<6?pagePrediction(demo,react,k,row):null
 const prediction=probe?.question
 return {title,idea,topic,answer,start,debug,sample:demo.answer,trace,edge,prediction,l:{lang:react?"React":"JavaScript",view:true,fixture:react?"":fixture},spec:{page,pageTrace:probe?.replay}}
}
