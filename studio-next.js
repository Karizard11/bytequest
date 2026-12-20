import {lab,groups,instructions} from "./series-lab"

// Server code never runs on a network in the game. The checks inject local
// adapters and mount the JSX result. Downloads supply a Next route as well.
const server=[
 ["A server component can read a record and return JSX without hooks. Keep the number separate from the human-readable label. Escape untrusted text by placing it in JSX braces.",
  "Write function Page({trip}) returning a main element. trip contains port, aboard, limit and hour. Use only the listed children in order.",
  [["An h1 with the port.","<h1>{trip.port}</h1>"],["An output with the number of available places.","<output>{trip.limit-trip.aboard}</output>"],
   ["A time element containing the hour followed by :00.","<time>{trip.hour}:00</time>"],["A p containing Full at capacity or Open otherwise.",'<p>{trip.aboard>=trip.limit?"Full":"Open"}</p>']],
  "Which value is safe to pass from a server page into a client component?","A numeric seat count","A database connection","A server-only object with methods"],
 ["Dynamic route parameters arrive as a promise. Await params, take its slug and await load(slug). Loading a second copy wastes a request and can mix different snapshots.",
  "Write async function Page({params}). Read slug from the promised params and call the supplied load(slug) exactly once. It resolves to {port, aboard, limit, hour}. Return main with only these children in order.",
  [["A small element containing the route slug.","<small>{slug}</small>"],["An h1 containing the loaded port.","<h1>{trip.port}</h1>"],
   ["A p with the number aboard followed by a slash and the limit, without spaces.","<p>{trip.aboard}/{trip.limit}</p>"],["An output with the number of free places.","<output>{trip.limit-trip.aboard}</output>"]],
  "How many calls are necessary for a heading and a price from the same record?","One","Two","Zero"],
 ["A loading fallback covers work in progress. An absent record and a rejected request call for different messages. Catch expected failures here. In the exported project, loading.jsx is the route fallback.",
  "Write function Loading() and async function Page({params}). Return main elements with plain text and no children other than text. Page must await load((await params).slug) once. Use an empty main for any unlisted state.",
  [["Loading returns Loading trips.","Loading trips"],["For a loaded trip show its port.","trip.port"],["For a null result show No trip.","No trip"],["For a rejected promise show Retry later.","Retry later"]],
  "The request resolves to null. Which state is this?","Missing record","Loading","Rejected promise"],
 ["Keep the write and cache refresh in order. A server action reads submitted strings. Validate the party before writing and await the write before refreshing any route. The lab records each call.",
  'Write async function reserve(form) with "use server" as the first statement. Read the numeric party using Number(form.get("party")). Always return "invalid" for non-integers and values outside 1–8. For valid input, perform only the listed steps in order. Return "ok" unless directed otherwise.',
  [["Call and await save(n) once with the valid number n. Let failures propagate.",'await save(n)'],['Call revalidatePath("/trips") once.','revalidatePath("/trips")'],
   ['Call revalidatePath("/board") once.','revalidatePath("/board")'],['Return the number of seats left after the party as a string instead of "ok".','return String(8-n)']],
  "A write rejects. When should the route be refreshed?","After a successful retry","Before validating the form","While the write is pending"]
]
function solution(j,parts,ids){
 const selected=ids.map(i=>parts[i][1])
 if(j===8)return 'async function reserve(form){\n  "use server"\n  const n=Number(form.get("party"))\n  if(!Number.isInteger(n)||n<1||n>8)return "invalid"\n  '+selected.concat(ids.includes(3)?[]:['return "ok"']).join("\n  ")+"\n}"
 if(j===7)return 'function Loading(){return <main>'+(ids.includes(0)?"Loading trips":"")+'</main>}\nasync function Page({params}){\n  try{\n    const trip=await load((await params).slug)\n    if(!trip)return <main>'+(ids.includes(2)?"No trip":"")+'</main>\n    return <main>'+(ids.includes(1)?"{trip.port}":"")+'</main>\n  }catch{\n    return <main>'+(ids.includes(3)?"Retry later":"")+'</main>\n  }\n}'
 const head=j===5?"function Page({trip}){":"async function Page({params}){\n  const {slug}=await params\n  const trip=await load(slug)"
 return head+"\n  return <main>\n    "+selected.join("\n    ")+"\n  </main>\n}"
}
export function nextServer(c,j,k){
 const [idea,contract,parts,...edge]=server[j-5],ids=groups[k]
 const make=selected=>solution(j,parts,selected),answer=make(ids)
 const port=["Bay","Port","South","East","West","Island","Pier","Harbor","Jetty"][k]
 const n=[0,1,3,8,9,1.5,-1,6,7][k]
 const forecast=[
  ["A boat to "+port+" has "+k+" passengers and a limit of 8. What number does <output>{trip.limit-trip.aboard}</output> show?",8-k],
  ['params resolves to {slug:"'+port?.toLowerCase()+'-express"}. What exact string is passed to load((await params).slug)?',port?.toLowerCase()+"-express"],
  ["The request for "+port+" "+["resolves to null","rejects","succeeds"][k%3]+". A missing trip shows No trip, failures show Retry later, and success shows the port. What text appears?",["No trip","Retry later",port][k%3]],
  ["A complete reservation action returns invalid unless the party is an integer from 1 to 8 and returns 8 minus the party otherwise. With party "+n+", what string comes back?",Number.isInteger(n)&&n>=1&&n<=8?8-n:"invalid"]
 ][j-5]
 const frame={engine:"next",server:j,reference:answer,inputs:[
  {slug:"bay",port:"Bay Point",hour:8,aboard:3,limit:8},
  {slug:"north",port:"<North>",hour:14,aboard:3,limit:3},
  {slug:"dock",port:"Dock",hour:9,aboard:0,limit:12}
 ]}
 return lab(c,j,k,{lang:"React",ext:"jsx",view:true,spec:{studioFrame:frame,workshopId:c.id},
  idea,sample:make([0,1]),trace:idea,title:parts[ids.at(-1)][0],
  goal:"Build on your computer · Next.js. The offline check uses local data and records calls. React is supplied. Omit imports, exports and client directives.\n"+contract+"\n"+instructions(parts,ids),
  answer,start:k<8?make(ids.slice(0,-1)):"",forecast:[...forecast,idea],edge})
}

export function routeFiles(frame,source){
 const [trip]=frame.inputs
 const pre='import React from "react"\n'
 const load='const trips='+JSON.stringify(frame.inputs,null,2)+'\nasync function load(slug){\n  if(slug==="offline")throw Error("Offline")\n  return trips.find(t=>t.slug===slug)??null\n}\n'
 const module=pre+load+source
 const files={}
 if(frame.server===5){
  files["app/page.jsx"]=pre+source+'\nexport default function Home(){return <Page trip={'+JSON.stringify(trip)+'}/>}\n'
 }else if(frame.server===8){
  files["app/page.jsx"]=pre+'import {revalidatePath} from "next/cache"\nasync function save(n){console.log("Demo party",n)}\n'+source+
  '\nexport default function Home(){return <form action={reserve}><label>Party <input name="party" type="number" min="1" max="8" /></label><button>Book</button></form>}\n'
 }else{
  const links=frame.inputs.map(t=>t.slug)
  if(frame.server===7)links.push("offline","missing")
  files["app/page.jsx"]=pre+'export default function Home(){return <nav>'+links.map(slug=>'<p><a href="/trips/'+slug+'">'+slug+'</a></p>').join("")+'</nav>}'
  files["app/trips/[slug]/route-view.jsx"]=module+"\nexport {Page"+(frame.server===7?",Loading":"")+"}\n"
  files["app/trips/[slug]/page.jsx"]='export {Page as default} from "./route-view"\n'
  if(frame.server===7)files["app/trips/[slug]/loading.jsx"]='export {Loading as default} from "./route-view"\n'
 }
 return files
}
