import {lab,groups,rows} from "./series-lab"

const inputs=[
 {jobs:[3,1,2],limit:2,cancel:1,fail:2,events:["Ar","Br","Aw","Bw"]},
 {jobs:[1,5,1,3],limit:1,cancel:3,fail:0,events:["Ar","Aw","Br","Bw"]},
 {jobs:[4,4],limit:3,cancel:-1,fail:-1,events:["Br","Ar","Bw","Aw"]},
 {jobs:[2,3,1,6,2],limit:2,cancel:0,fail:3,events:["Br","Bw","Ar","Aw"]}
]
const pool=`const clocks = Array(x.limit).fill(0)
const runs = x.jobs.map((duration,id)=>{
  const worker = clocks.indexOf(Math.min(...clocks))
  const start = clocks[worker]
  clocks[worker] += duration
  return {worker,start,end:clocks[worker],id}
})`
const race=`let value=0
const local={}
const log=x.events.map(e=>{
  if(e[1]==="r") local[e[0]]=value
  else value=local[e[0]]+1
  return value
})`
const settle=`const tasks=x.jobs.map(async (d,i)=>{
  if(i===x.fail) throw new Error("job "+i)
  return d
})
const results=await Promise.allSettled(tasks)`
const chapters=[
 ["IDs describe submission order. Completion order can differ. Break a tie by the smaller ID.",
 "const ids=x.jobs.map((d,i)=>i)\nconst done=[...ids].sort((a,b)=>x.jobs[a]-x.jobs[b]||a-b)",
 `submitted IDs~ids
completion IDs when all start at zero~done
ID of the first completion~done[0]
pairs of ID and duration in completion order~done.map(i=>[i,x.jobs[i]])`,
 "Durations are [4,1,1]. Which ID finishes first?",1,0,2],
 ["At await, the rest of the current async function can wait while other synchronous work continues. Queue every start before awaiting the combined promise.",
 `const log=[]
const tasks=x.jobs.map(async (d,i)=>{
  log.push("start"+i)
  await Promise.resolve()
  log.push("end"+i)
  return d
})
const early=log.slice()
const values=await Promise.all(tasks)`,
 `snapshot of start messages before the first yield completes~early
final log of start and end messages~log
durations returned by Promise.all~values
number of entries added after the snapshot~log.length-early.length`,
 "For two tasks that each log start, await once, then log end, what appears second?","start1","end0","end1"],
 ["Cooperative cancellation here checks a flag before work starts. Skipping a queued job does not undo a completed side effect.",
 "const ids=x.jobs.map((d,i)=>i)\nconst live=ids.filter(i=>i!==x.cancel)",
 `IDs allowed to start in order~live
sum of durations that still run~live.reduce((s,i)=>s+x.jobs[i],0)
number skipped~ids.length-live.length
duration for each original ID, using null for a cancelled slot~ids.map(i=>i===x.cancel?null:x.jobs[i])`,
 "If cancel is −1, how many jobs get skipped?",0,1,2],
 ["The jobs are increments. A stale writer that always starts from zero loses earlier updates. Serialising the additions preserves every increment.",
 "let count=0\nconst balances=x.jobs.map(d=>count+=d)",
 `running balances for serial increments~balances
final serial balance~count
final balance if each job read zero then wrote in index order~x.jobs.at(-1)
amount lost by those stale writes~count-x.jobs.at(-1)`,
 "Two jobs both read zero. They write 3 then 5. How much is lost?",3,5,8],
 ["Promise.all keeps submission order. Elapsed time in the ideal parallel model is the longest duration. We model time without sleeping.",
 "const values=await Promise.all(x.jobs.map(async d=>d))\nconst total=values.reduce((s,d)=>s+d,0)",
 `resolved durations in submission order~values
parallel completion time with unlimited workers~Math.max(...values)
sequential completion time~total
time saved by ideal parallelism~total-Math.max(...values)`,
 "Unlimited workers start jobs of length 3 and 7 together. When do both finish?",7,10,3],
 ["A single producer sends IDs in order. A FIFO consumer takes one at a time until the queue is empty. Use a copy when the original order is needed.",
 "const queue=x.jobs.map((d,i)=>i)\nconst delivered=queue.splice(0,x.limit)",
 `first batch of at most limit IDs~delivered
IDs still queued after that batch~queue
next queued ID or -1~queue[0]??-1
sum of durations in the first batch~delivered.reduce((s,i)=>s+x.jobs[i],0)`,
 "Send 0, 1, 2 then take two. Which ID is next?",2,1,0],
 ["Give each waiting job to the first free worker. Break ties by the lowest worker number. A clock records the instant a worker becomes available.",
 pool,
 `assigned worker IDs in submission order~runs.map(r=>r.worker)
start times in submission order~runs.map(r=>r.start)
finish times in submission order~runs.map(r=>r.end)
time when every worker is free~Math.max(...clocks)`,
 "Two workers start jobs of length 4 and 1. When can a third job start?",1,4,5],
 ["Promise.allSettled preserves the result of every job after one fails. Throw Error with message job followed by a space and the ID for the one failing request.",
 settle,
 `status strings for each settled task~results.map(r=>r.status)
successful durations only, in submission order~results.filter(r=>r.status==="fulfilled").map(r=>r.value)
failure messages in submission order~results.filter(r=>r.status==="rejected").map(r=>r.reason.message)
number of fulfilled requests~results.filter(r=>r.status==="fulfilled").length`,
 "Which status does allSettled use for a thrown error?","rejected","failed","fulfilled"],
 ["Replay the schedule exactly. Ar means A reads the shared counter into its own slot. Aw writes that saved value plus one. B follows the same rules. Start at zero.",
 race,
 `shared counter after each event~log
final shared counter~value
pair of values saved by A and B in that order~[local.A,local.B]
number of lost increments compared with two serial increments~2-value`,
 "Ar, Br, Bw, Aw runs from zero. What is the final counter?",1,2,0],
 ["Discard a cancelled request before scheduling. A failed job still consumes its full time slot. Assign the first free worker, breaking ties by lower worker ID. Keep original request IDs.",
 pool.replace("  const worker","  if(id===x.cancel)return null\n  const worker")+".filter(Boolean)",
 `attempted IDs in submission order~runs.map(r=>r.id)
pairs of original ID and worker in submission order~runs.map(r=>[r.id,r.worker])
successful IDs in completion order, breaking ties by ID~runs.filter(r=>r.id!==x.fail).sort((a,b)=>a.end-b.end||a.id-b.id).map(r=>r.id)
time when the last worker finishes, counting failed work~Math.max(...clocks)`,
 "A single worker runs jobs [4,2,1]. ID 0 is cancelled and ID 1 fails. When is the worker free after all work?",3,1,7]
]
function forecast(j,k){
 const n=k+2,a=k%3+1,b=n+2
 return [
  ["IDs start at zero. Which is the final ID among "+n+" submissions?",n-1],
  [n+" tasks log before and after one await. How many entries exist before any continuation runs?",n],
  ["Of "+n+" jobs one is cancelled before launch. How many start?",n-1],
  ["Both read zero. The first adds "+n+" and writes, then the second adds "+a+" to its stale copy and writes. What remains?",a],
  ["Durations "+n+" and "+b+" run together. How long until both finish?",b],
  ["A FIFO queue contains IDs 0 through "+n+". After "+(n-1)+" takes, what is the next ID?",n-1],
  ["Two workers start jobs of length "+n+" and "+b+". When does the third job start?",n],
  ["One of "+n+" submitted promises rejects. How many results does allSettled return?",n],
  ["A and B read "+n+" before either writes. Each writes the saved value plus one. What remains?",n+1],
  ["One worker skips a cancelled first job and then runs a failing job of duration "+n+" and a successful job of duration "+a+". When does work finish?",n+a]
 ][j]
}
const scheduleFields=[
 "submitted completed first durations","beforeAwait log durations added",
 "allowed work skipped durations","balances serial stale lost",
 "durations parallel serial saved","batch waiting next duration",
 "workers starts finishes elapsed","statuses successes failures fulfilled",
 "timeline finalValue snapshots lost","attempted assignments completed elapsed"
]
export function concurrencySeries(c,j,k){
 const [idea,pre,text,...edge]=chapters[j],parts=rows(text),ids=groups[k]
 const keys=scheduleFields[j].split(" ")
 const solve=is=>{
  const fields=is.map(i=>"    "+keys[i]+": "+parts[i][1])
  return ("async function solve(schedule){\n  "+pre.replaceAll("\n","\n  ")+"\n  return {\n"+fields.join(",\n")+"\n  }\n}").replace(/\bx\./g,"schedule.")
 }
 const answer=solve(ids),sample=solve([(ids.at(-1)+1)%4])
 const goal=idea+"\nWrite async function solve(schedule). Keep schedule unchanged. schedule.jobs contains positive durations with zero-based IDs. limit is the worker or batch count, cancel and fail are IDs or -1. Only use the rules in this exercise. Return an object with these exact property names. For example, {elapsed: 7} labels a completion time of seven.\n"+ids.map(i=>keys[i]+" — "+parts[i][0]).join("\n")
 const trace="Trace the first job before following the rest. "+idea
 const scenarios=k>=9?[inputs[0],inputs[2],inputs[3]]:inputs.slice(0,3)
 return lab(c,j,k,{lang:"JavaScript",ext:"js",idea,sample,trace,goal,answer,start:k<3?sample:k<8&&ids.length>1?solve(ids.slice(0,-1)):"",
  spec:{webTest:{kind:"js",inputs:scenarios,reference:answer},blind:k>=9,workshopId:c.id},title:parts[ids.at(-1)][0],forecast:[...forecast(j,k),trace],edge})
}
