// Extra cases make a tempting shortcut observable on top of the chapter data.
const typed=[
 ["Return twice the score after deducting three, flooring the adjusted score at zero before doubling.",
 "Math.max(0,x-3)*2",3,"Subtract first. Scores below the deduction cannot create a debt."],
 ["Return the uppercase names of players scoring at least five, retaining input order and ties.",
 "x.filter(p=>p.score>=5).map(p=>p.name.toUpperCase())",[{name:"Bo",score:5},{name:"Jo",score:5}],"Filter while scores are still present. Then project the matching names."],
 ["Return the exact text paid followed by a space and the number for any numeric payment, including zero. Otherwise return the trimmed reason in uppercase.",
 'typeof x==="number"?"paid "+x:x.trim().toUpperCase()'," 0 ","Narrow by type before calling a string method. Text containing a digit is still text."],
 ["Return a two-item array. For a join use the uppercase name and zero. For a score use null and twice the points.",
 'x.kind==="join"?[x.name.toUpperCase(),0]:[null,x.points*2]',{kind:"score",points:-3},"Use kind to narrow the union before reading a field unique to a variant."],
 ["Return the range (maximum minus minimum) or null for an empty list.",
 "x.length?Math.max(...x)-Math.min(...x):null",[-4,-1,-4],"Check length before computing extrema. A single entry has a range of zero."],
 ["Rotate the point a quarter turn counterclockwise about the origin. Return a new pair with the old vertical value negated first, followed by the old horizontal value.",
 "[-x[1],x[0]]",[0,-3],"Swap the axes and negate only the new horizontal coordinate."],
 ["Return the length of trimmed text or the number of elements in an array. For every other input return null.",
 'typeof x==="string"?x.trim().length:Array.isArray(x)?x.length:null',[],"Handle strings before arrays. A length of zero differs from a missing length."],
 ["Return the player name, a dash and the score as one string. Use five only when the score is missing.",
 'x.name+"-"+(x.score??5)',{name:"P",score:-2},"Compute the fallback before concatenation. A recorded zero must survive."],
 ["Return an alphabetically sorted list of the disabled flag names. Include only keys actually present in the dictionary.",
 "Object.keys(x).filter(k=>!x[k]).sort()",{z:false,b:false,a:true},"Enumerate existing keys before testing their values. Omitted keys do not belong in the list."],
 ["Return {saved, due} in cents. Apply off once, defaulting to zero. Cap the saving at the gross charge, then subtract that saving from gross. All inputs are nonnegative.",
 "{saved:Math.min(x.qty*x.price,x.off??0), due:Math.max(0,x.qty*x.price-(x.off??0))}",{qty:1,price:4,off:12},"Compute gross before applying the discount. An oversized discount cannot create a negative bill or savings larger than gross."]
]
export function typedRevision(j,w){
 const [goal,expr,extra,hint]=typed[j]
 const program=annotation=>"function "+w.entry+"(x"+annotation+") {\n  return "+expr+";\n}"
 return {answer:program(": "+w.type),reference:program(""),inputs:[...w.inputs,extra],hint,
  topic:"Write a strict TypeScript function "+w.entry+"(x). Give x the type "+w.type+". Preserve the input. "+goal}
}

const dispatch=`const clocks=Array(x.limit).fill(0)
const assigned=[]
for(const [id,d] of x.jobs.entries()){
  const worker=clocks.indexOf(Math.min(...clocks))
  clocks[worker]+=d
  assigned.push({id,worker,end:clocks[worker]})
}`
const asyncJobs=[
 ["All jobs start together. Return the IDs of every job tied for the fastest time, in submission order.",
 `const best=Math.min(...x.jobs)
return x.jobs.map((d,id)=>id).filter(id=>x.jobs[id]===best)`,
 "Find the minimum once. A tie should retain all matching indices."],
 ["Start each task in order, skipping the cancelled ID. Log start followed by the ID before awaiting a resolved promise and end followed by the ID afterwards. Return the complete log after all tasks finish.",
 `const log=[]
await Promise.all(x.jobs.map(async (d,id)=>{
  if(id===x.cancel)return
  log.push("start"+id)
  await Promise.resolve()
  log.push("end"+id)
}))
return log`,
 "Skip the cancelled task before the first log message. Launch the others before awaiting the whole group."],
 ["Cancel one job before work starts. Return the surviving [original ID, duration] pairs in submission order.",
 `return x.jobs.map((d,id)=>[id,d]).filter(([id])=>id!==x.cancel)`,
 "Attach IDs before filtering. Removing a job must not renumber later tasks."],
 ["Treat each duration as a deposit. Starting at zero, return the running balances if the cancelled deposit never happens. Omit its entry entirely.",
 `let balance=0
return x.jobs.filter((d,id)=>id!==x.cancel).map(d=>balance+=d)`,
 "Drop the cancelled deposit before adding to the balance. Never use a stale total."],
 ["Model one simultaneous start with unlimited workers. Await all durations. Return total idle time across these workers until the last job finishes, counting one worker per job.",
 `const durations=await Promise.all(x.jobs.map(async d=>d))
const end=Math.max(...durations)
return durations.reduce((idle,d)=>idle+end-d,0)`,
 "Each worker is idle for the difference between the longest duration and its own."],
 ["Drain a FIFO queue in batches of at most limit jobs. Return a list of batch totals, including an incomplete last batch.",
 `const batches=[]
for(let i=0;i<x.jobs.length;i+=x.limit){
  batches.push(x.jobs.slice(i,i+x.limit).reduce((sum,d)=>sum+d,0))
}
return batches`,
 "Advance by the batch width. The last slice may contain just one job."],
 ["Assign jobs in submission order to the earliest free worker, breaking ties by smaller worker ID. Return a list of final busy times in worker ID order. Idle workers contribute zero.",
 dispatch+"\nreturn clocks",
 "Maintain one clock per worker. Increase only the clock chosen for that job."],
 ["Start all jobs. Reject the failing ID and resolve every other job with its duration. Use Promise.allSettled to return the sum of successful durations, or zero if none succeeded.",
 `const results=await Promise.allSettled(x.jobs.map(async (d,id)=>{
  if(id===x.fail)throw Error("failed")
  return d
}))
return results.reduce((sum,r)=>sum+(r.status==="fulfilled"?r.value:0),0)`,
 "A rejected result lacks a value. Check its status before adding."],
 ["Start a counter at zero and follow x.events. Ar means A saves the current value. Aw writes A’s saved value plus one. B works the same way. Return a list of actor letters whose writes were stale, meaning the saved value differed from the live counter just before the write.",
 `let value=0
const saved={}, stale=[]
for(const event of x.events){
  const actor=event[0]
  if(event[1]==="r")saved[actor]=value
  else {
    if(saved[actor]!==value)stale.push(actor)
    value=saved[actor]+1
  }
}
return stale`,
 "Test the saved value just before writing. Compare each actor with the shared counter, not the other actor’s saved value."],
 ["Discard the cancelled ID first. Assign each other job in order to the earliest free worker, breaking ties by smaller worker ID. Failures consume time but contribute no successful work. Return one successful duration total per worker, in worker ID order.",
 dispatch.replace("  const worker","  if(id===x.cancel)continue\n  const worker")+`
const totals=Array(x.limit).fill(0)
for(const run of assigned){
  if(run.id!==x.fail)totals[run.worker]+=x.jobs[run.id]
}
return totals`,
 "Maintain separate worker clocks and successful totals. Omit the cancellation before scheduling. Exclude failures only when counting useful work."]
]

export function asyncRevision(j,w){
 const [goal,body,hint]=asyncJobs[j]
 const inputs=[...w.inputs,
  {jobs:[1,5,1,3],limit:1,cancel:3,fail:0,events:["Ar","Aw","Br","Bw"]},
  {jobs:[5,2,3,1,5],limit:2,cancel:1,fail:2,events:["Ar","Br","Bw","Aw"]},
  {jobs:[3],limit:3,cancel:0,fail:0,events:["Ar","Aw","Br","Bw"]}]
 return {inputs,hint,answer:"async function solve(x) {\n  "+body.replaceAll("\n","\n  ")+"\n}",
  topic:"Write async function solve(x). Keep the input unchanged. Jobs have positive durations and zero-based IDs. x.limit gives the number of workers or batch size. x.cancel and x.fail are IDs or -1. Ignore fields unless requested. Model time without sleeping.\n"+goal}
}
