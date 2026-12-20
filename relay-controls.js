import {pageExercise} from "./workshop-pages"
import {controls} from "./studio-controls"
import {rows} from "./series-lab"

export function panelRevision(id,j){
 const task=pageExercise(id,j,7,true)
 const {expected,typed,label,button}=task.spec.page
 const hint="Reset the stored value and the display together. After any further edit, Escape should restore the same state as Reset."
 task.spec.page.ignoreKey=true
 task.topic+=" Other keys like ArrowRight must leave the stored value intact."
 const actions=typed?'Type " Jo ", press Escape, then type "Kai".':"Click "+button+" once, press Escape, then click "+button+" once."
 const answer=expected[typed?2:1]
 const wrong=typed?expected[1]:button==="Toggle"?expected[1].split(" · ")[1]:expected[2]
 return {...task,hint,edge:[label+" · "+actions+" What does the full output say?",answer,expected[0],wrong,
  "Escape restores "+expected[0]+". "+(typed?"The new text replaces the fallback and is shown in lowercase.":"The next click operates on the starting value.")]}
}

// Keep each component's action and change the value derived from the state.
// The checker evaluates show separately from the learner's component.
const next=[
 ["Math.floor((limit-n)/2)","complete pairs that still fit","An empty seat without a partner cannot fit a pair."],
 ["start-n","passengers who have left since starting","Subtract the current occupancy from the original count."],
 ["n*3-Math.floor(n/2)","total cost at three each with one credit off per complete pair","The number of complete pairs determines the discount."],
 ["(n-start)/2","pairs added since starting","Each successful click adds exactly two and a disabled click adds nothing."],
 ["Math.max(0,3-(limit-n))","extra seats needed for one more group of three, or zero if it fits","First compute free capacity. The shortage cannot be negative."],
 null,null,null,null,
 ["Math.max(0,n-start-1)*2","charges at two each for new bookings after the first free booking","The first additional booking is free. Existing bookings never incur a charge."]
]
const vue=[
 ["2*n+1","next odd ticket number, starting at one when n is zero","Double the current count before adding one."],
 ["Math.ceil((limit-n)/3)","vehicles of capacity three needed for the unoccupied places","A partly filled vehicle is still required."],
 ["(start-n)*4","credits refunded since starting at four per seat released","Only the difference between initial and current occupancy has been refunded."],
 ["(limit-n)%2","single seats left after setting aside all possible pairs","Divide the remaining seats into pairs and keep the remainder."],
 ["Math.ceil(n/2)","further two-seat returns needed to reach zero","A final single place still takes one action."],
 ["3*n-2*Math.floor(n/3)","price at three each with two credits off per complete triple","Discount full triples only."],
 ["20+2*n","platform number starting at twenty and advancing by two per count","Use the current absolute count to compute the platform."],
 ["Math.min(3,limit-n)","size of the next group that can fit, up to three","Compare the group limit with the available seats."],
 ["start-n","vouchers used since the start","The difference from the starting balance counts redemptions."],
 ["(n-start)*5+(n>start?2:0)","five per new booking plus a single fee of two if any were added","Reset removes both the new bookings and the one-time fee."]
]
// Start at three with a limit of eight. Compare the display after two clicks
// with the raw count and a plausible off-by-one result.
const displayed={studio23:[1,2,13,2,3,null,null,null,null,2],studio25:[11,1,8,1,0,13,30,0,2,12]}
export function controlRevision(c,j,t){
 if(c.id==="studio23"&&j>=5&&j<=8)return server(j,t)
 const [show,measure,hint]=(c.id==="studio25"?vue:next)[j]
 const task=controls(c,j,9,[show,measure]).task
 const frame=task.spec.studioFrame
 frame.inputs.push([3,8],[0,1])
 const n=displayed[c.id][j]
 return {...task,hint,edge:["Start at 3 with limit 8 and click "+frame.label+" twice. What number should output#value show?",String(n),String(n+1),String(n===0?2:n-1),hint]}
}

const states=rows(`A trip has one place left before the crew reservation. What does output show?~0~1~-1~The last place is held for crew. Clamp the passenger capacity at zero.
The route loader returns four free places. How many complete pairs fit?~2~4~3~Each pair occupies two seats. Compute remaining capacity before dividing.
The loader resolves to null. What should Page show?~No crossing~Try again~Checking crossings~A fulfilled promise with no record is distinct from a rejected request.
A valid party of six is saved. Which path is refreshed second?~/capacity~/trips~/board~Only a successful save triggers refreshes. Refresh the trips list before the capacity view.`)
function server(j,t){
 const [topic,answer]=[
  ["Write function Page({trip}). Return main containing h1 with trip.port, output with free passenger seats after reserving one crew seat (minimum zero), time with trip.hour followed by :00 and p with Full if no passenger seats remain or Open otherwise. trip also has limit and aboard.",
   `function Page({trip}){
  const free=Math.max(0,trip.limit-trip.aboard-1)
  return <main><h1>{trip.port}</h1><output>{free}</output><time>{trip.hour}:00</time><p>{free?"Open":"Full"}</p></main>
}`],
  ["Write async function Page({params}). Await params and await load(slug) once. In main show small with the slug, h1 with trip.port, p with trip.aboard and trip.limit separated by / and output with the number of complete pairs that can still fit.",
   `async function Page({params}){
  const {slug}=await params
  const trip=await load(slug)
  return <main><small>{slug}</small><h1>{trip.port}</h1><p>{trip.aboard}/{trip.limit}</p><output>{Math.floor((trip.limit-trip.aboard)/2)}</output></main>
}`],
  ["Write Loading() returning main with Checking crossings. Write async Page({params}) that awaits load((await params).slug) exactly once. Return main with just the port in uppercase on success, No crossing on null, or Try again on rejection.",
   `function Loading(){return <main>Checking crossings</main>}
async function Page({params}){
  try{
    const trip=await load((await params).slug)
    return <main>{trip?trip.port.toUpperCase():"No crossing"}</main>
  }catch{return <main>Try again</main>}
}`],
  ['Write async function reserve(form) with "use server" as the first statement. Convert form.get("party") with Number. Accept integers 1 through 6 only. Otherwise return "invalid" without side effects. Await save(n) once and propagate failure. Then call revalidatePath on "/trips" followed by "/capacity". Return the remaining seats out of six as a string.',
   `async function reserve(form){
  "use server"
  const n=Number(form.get("party"))
  if(!Number.isInteger(n)||n<1||n>6)return "invalid"
  await save(n)
  revalidatePath("/trips")
  revalidatePath("/capacity")
  return String(6-n)
}`]
 ][j-5]
 const edge=states[j-5],frame=t.spec.studioFrame
 const inputs=[...frame.inputs,{slug:"last",port:"Bay",hour:3,limit:7,aboard:6}]
 return {topic:"Offline server exercise. React and the named helpers are supplied. Omit imports, exports and client directives. "+topic,answer,edge,hint:edge[4],
  spec:{studioFrame:{...frame,reference:answer,inputs,parties:j===8?["1","3","6","7","8","0","-1","2.5","abc",null]:undefined}}}
}
