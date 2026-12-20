import {nextServer} from "./studio-next"
import {lab,instructions} from "./series-lab"

// Each row defines a transition and the view derived from its result.
// Tests inspect the actual mounted controls before and after actions.
const next=[
 ["Interactive state belongs inside a client boundary. Put the directive before the component. Browser checks mount React locally. Server rendering requires the exported Next app.","Board","n+1","add one","limit-n","seats left","n>=limit"],
 ["Keep one source of truth. A functional update receives the most recent passenger count.","Leave","n-1","subtract one","n","people aboard","n<=0"],
 ["The server can supply initial values as serializable props. Read start on first render and derive the ticket cost at three credits each.","Sell","n+1","add one","n*3","total credits at three per person","n>=limit"],
 ["A disabled button communicates that another pair would exceed capacity. Leave the last single place free.","Pair","n+2","add two","limit-n","remaining places","n+2>limit"],
 ["Bound each update inside the state transition. Stop at the limit even if fewer than three places remain.","Group","Math.min(limit,n+3)","add three capped at limit","n","people aboard","n>=limit"],
 null,null,null,null, // Server exercises live in studio-next.js.
 ["Compose a client control under a server page. Keep the starting occupancy available for undo. Charge two credits per seat booked during this session.","Book","n+1","add one","2*(n-start)","credits for new bookings at two each","n>=limit"]
]
const vue=[
 ["ref wraps a value. Read or update its .value inside a render function. Vue tracks that read and schedules a repaint.","Add","n+1","add one","n","current count","n>=limit"],
 ["Derive remaining seats with computed. A ref stays connected to the view as long as the renderer reads it on each update.","Board","n+1","add one","limit-n","remaining seats","n>=limit"],
 ["An undo releases one reserved seat. Prevent the count from becoming negative.","Undo","n-1","subtract one","n*4","cost at four per seat","n<=0"],
 ["Bind the disabled property to the actual capacity condition. A pair cannot take the final single seat.","Pair","n+2","add two","n","people aboard","n+2>limit"],
 ["A click listener is a function. Calling the transition during render would advance the counter before the first click.","Return","Math.max(0,n-2)","subtract two floored at zero","limit-n","available places","n<=0"],
 ["Read the latest value in computed. Apply the group discount of one credit for each complete group of three.","Issue","n+1","add one","3*n-Math.floor(n/3)","price at three each less one per complete group of three","n>=limit"],
 ["A child component can render a derived number from props. Use a pure function for the display and let the parent own the count.","Next","n+1","add one","10+n","platform number offset by ten","n>=limit"],
 ["A child signals intent through a callback. Pass an event handler to the button and keep the state mutation in the parent.","Request","Math.min(limit,n+3)","add three capped at limit","limit-n","places left","n>=limit"],
 ["Test the initial render and the next tick after each event. Repeating the same decrement must leave a sold-out counter at zero.","Use","n-1","subtract one","n","remaining vouchers","n<=0"],
 ["Derive the original value and latest total separately. A reset should restore the starting passenger count supplied by the parent.","Confirm","n+1","add one","(n-start)*5","new charges at five per passenger","n>=limit"]
]
// Step and reset exercises always have a display to make each click observable.
const stages=[[0],[1,2],[2],[0,1],[0,1,3],[0,2],[1,2,3],[0,1,2,3],[0,1,2],[0,1,2,3],[1,2,3]]
function program(isVue,meta,ids,j){
 const [_,label,move,,show,,blocked]=meta
 const snippets=isVue?[
  'h("output",{id:"value"},String(value.value))',
  'h("button",{id:"step",disabled:'+blocked+',onClick:()=>count.value='+move+'},"'+label+'")',
  'h("span",{id:"count"},String(n))',
  'h("button",{id:"reset",onClick:()=>count.value=start},"Reset")'
 ]:[
  '<output id="value">{'+show+'}</output>',
  '<button id="step" disabled={'+blocked+'} onClick={()=>setCount(n=>'+move+')}>'+label+'</button>',
  '<span id="count">{n}</span>',
  '<button id="reset" onClick={()=>setCount(start)}>Reset</button>'
 ]
 let children=""
 if(isVue&&j>=6&&ids.includes(0)){
  children+='function Reading({value}){return h("output",{id:"value"},String(value))}\n'
  snippets[0]='h(Reading,{value:value.value})'
 }
 if(isVue&&j>=7&&ids.includes(1)){
  children+='const Step={\n  props:{blocked:Boolean},emits:["advance"],\n  setup(props,{emit}){\n    return ()=>h("button",{id:"step",disabled:props.blocked,onClick:()=>emit("advance")},"'+label+'")\n  }\n}\n'
  snippets[1]='h(Step,{blocked:'+blocked+',onAdvance:()=>count.value='+move+'})'
 }
 if(isVue)return children+'function make({start,limit}){\n  const count=ref(start)\n  const value=computed(()=>{const n=count.value; return '+show+'})\n  return ()=>{\n    const n=count.value\n    return h("main",[\n      '+ids.map(i=>snippets[i]).join(",\n      ")+'\n    ])\n  }\n}'
 return '"use client";\nfunction App({start,limit}){\n  const [n,setCount]=useState(start)\n  return <main>\n    '+ids.map(i=>snippets[i]).join("\n    ")+'\n  </main>\n}'
}
export function controls(c,j,k,revision=null){
 if(c.id==="studio23"&&j>=5&&j<=8)return nextServer(c,j,k)
 const isVue=c.id==="studio25",meta=(isVue?vue:next)[j].slice()
 if(revision)[meta[4],meta[5]]=revision
 const [idea,label,move,operation,show,measure,blocked]=meta
 const requirements=[["output#value shows "+measure+" as a number."],["button#step named "+label+" must "+operation+". Disable when "+blocked+"."],["span#count shows the current count n."],["button#reset named Reset restores start."]]
 const ids=stages[k],bug=!isVue&&j===0&&k===2
 const answer=program(isVue,meta,ids,j)
 const sample=program(isVue,meta,[0,1],j)
 const childDisplay=isVue&&j>=6&&ids.includes(0)
 const childButton=isVue&&j>=7&&ids.includes(1)
 const contract=(childDisplay?" Define and use a separate function Reading({value}) that returns the output element for that number.":"")+
  (childButton?" Define and use a separate Vue component Step with a Boolean blocked prop. Render button#step, disable it when blocked and emit advance once per click. Update n in the parent.":"")
 const title=["Derived display","Bounded action","Current state","Restore initial state"][ids.at(-1)]
 const goal=(isVue?"Write function make({start,limit}) returning a Vue render function. Use the supplied ref, computed and h.":"Begin with \"use client\" and write function App({start,limit}) using JSX. React and useState are supplied.")+
  contract+" Start n at start. Render a main element. Each listed control must work on its own, including at the boundary. Use only numbers in the displays.\n"+instructions(requirements,ids)
 const frame={childDisplay,childButton,engine:isVue?"vue":"next",ids,label,move,show,blocked,inputs:[[1,5],[0,2],[4,4],[2,3]]}
 const forecastValue=[k+1,2,k+1,3,4,1,2,4,2][k]||1
 // Include partial returns, exact exhaustion and clicks after exhaustion.
 const returns=[[3,1],[1,2],[5,2],[0,1],[8,3],[2,2],[7,1],[9,4],[11,2]]
 const [start,clicks]=blocked==="n<=0"&&k<9?returns[k]:[k%4,k+1]
 const limit=forecastValue+start
 const prompt="Start with n = "+start+" and limit = "+limit+". Click "+label+" "+clicks+(clicks===1?" time.":" times.")+" Each enabled click must "+operation+". Disable when "+blocked+". What is n now?"
 let n=start
 for(let t=0;t<clicks;t++){
  if(blocked==="n<=0")n=Math.max(0,n-(move.includes("2")?2:1))
  else if(blocked==="n+2>limit"){if(n+2<=limit)n+=2}
  else n=Math.min(limit,n+(move.includes("3")?3:1))
 }
 const forecast=bug?null:[prompt,n,"Evaluate the disabled condition before every click. "+idea]
 const controlTrace=forecast&&k<9?{start,limit,clicks,code:program(isVue,meta,[1,2],j)}:null
 const draft=bug?answer.replace("use client","use server"):k===7?answer.replace(isVue?"count.value=start":"setCount(start)",isVue?"count.value=limit":"setCount(limit)"):k<8?program(isVue,meta,ids.slice(0,-1),j):""
 const result=lab(c,j,k,{lang:isVue?"JavaScript":"React",ext:isVue?"js":"jsx",view:true,spec:{studioFrame:frame,controlTrace,workshopId:c.id},
  idea,sample,trace:idea,title,goal,answer,start:draft,forecast,edge:["Start at "+start+" with limit "+limit+". After "+(k+1)+" clicks on "+label+", what is n? The rule is "+operation+" unless "+blocked+".",String(n),String(n+1),String(n+2)]})
 if(k===7){
  result.mode="Debug"
  result.task.topic+="\nThe reset button restores the limit. Fix the value it restores."
 }
 if(bug){
  result.mode="Debug"
  result.task.repair={units:[{line:1,lesson:"An interactive component needs the client directive."}]}
  result.task.file="Counter.jsx"
 }
 return result
}
