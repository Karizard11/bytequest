import {numbers} from "./workshop-common"

// A discrete burst, one queue, all misses with the same service time. Cache
// hits bypass the queue. Retries below are worksheet estimates, not traffic.
export function burst({requests,workers,queue,hits,ms}){
 const misses=requests-hits
 const accepted=Math.min(misses,workers+queue)
 const errors=misses-accepted
 const times=Array(hits).fill(1)
 for(let i=0;i<accepted;i++)times.push((Math.floor(i/workers)+1)*ms)
 return {misses,accepted,errors,times,p95:times[Math.ceil(times.length*.95)-1]??0,cost:workers*4+queue+hits*2}
}
const problems=[
 ["A worker can run one request at a time. Count a partial final wave too.", "waves","waves for all misses if none are refused","Math.ceil(misses/x.workers)","Math.floor(misses/x.workers)",x=>Math.ceil(x.misses/x.workers)],
 ["Each cache hit avoids a trip to a worker. Cache entries cost two credits each in this model.","saved","worker milliseconds saved by hits","x.hits*x.ms","misses*x.ms",x=>x.hits*x.ms],
 ["Only waiting requests use queue slots. Running requests are already being served.","waiting","number admitted but waiting","Math.max(0,accepted-x.workers)","accepted",x=>Math.max(0,x.accepted-x.workers)],
 ["One worker completes a job every ms milliseconds. This is a sustained rate, with no cache or queue effect.","rate","worker completions in a full second, flooring each worker separately","x.workers*Math.floor(1000/x.ms)","Math.floor(1000/x.ms)",x=>x.workers*Math.floor(1000/x.ms)],
 ["Queued requests wait through earlier waves. A cached response takes 1 ms. The slowest successful response determines the tail here.","last","slowest successful response in ms, zero if none","Math.max(x.hits?1:0,Math.ceil(accepted/x.workers)*x.ms)","x.ms",x=>x.times.at(-1)||0],
 ["Distribute consecutive miss IDs from zero in round-robin order. Shard zero receives the first miss, then one for every complete rotation.","shard","misses assigned to shard zero, using one shard per worker before admission","Math.ceil(misses/x.workers)","misses%x.workers",x=>Math.ceil(x.misses/x.workers)],
 ["A worker going offline reduces capacity by one even when the queue is full. Cached replies still succeed. If no workers remain, reject every miss.","outage","misses rejected after losing one worker","x.workers===1?misses:Math.max(0,misses-x.workers+1-x.queue)","errors+1",x=>x.workers===1?x.misses:Math.max(0,x.misses-x.workers+1-x.queue)],
 ["Retry each refused request once in the next interval. This estimate counts attempts before checking whether retries succeed.","attempts","total attempts including one retry per refusal","x.requests+errors","x.requests*2",x=>x.requests+x.errors],
 ["A stricter admission policy refuses work that would finish after two service intervals, even when queue slots remain.","limit","accepted misses that would complete within two waves","Math.min(accepted,x.workers*2)","accepted",x=>Math.min(x.accepted,x.workers*2)],
 ["Find the response at the nearest rank for 95 percent of successful requests. Cache hits come first, followed by worker waves.","p95","successful p95 in ms using rank ceil(0.95 × successes), or zero without successes","rank<=x.hits?(rank?1:0):Math.ceil((rank-x.hits)/x.workers)*x.ms","Math.ceil(accepted/x.workers)*x.ms",x=>x.p95]
]
export function capacityExercise(j,k){
 const [idea,name,rule,expr,broken,calculate]=problems[j]
 const records=[[9,2,5,1],[5,3,0,5],[0,1,2,0],[7,1,0,1],[22,4,20,1],[34,2,6,2],[4,8,1,0]].map(([requests,workers,queue,hits],i)=>({requests,workers,queue,hits,ms:10+j+i}))
 const statements=[
  ["misses","x.requests-x.hits","requests that need workers"],
  ["accepted","Math.min(misses,x.workers+x.queue)","misses admitted to workers or queue"],
  ["errors","misses-accepted","misses refused"],
  ["cost","x.workers*4+x.queue+2*x.hits","cost in credits"],
  [name,expr,rule],
  ["errorPercent","x.requests?Math.round(errors*100/x.requests):0","percentage of requests refused, rounded to the nearest integer, zero for no requests"]
 ]
 const targets=[[0],[1],[2],[3],[4],[1,4],[2,3,4],[3,4,5],[0,4]][k]
 const rules="A burst of x.requests arrives at once. x.hits are cached (1 ms each). Other requests occupy one of x.workers for x.ms milliseconds each. Up to x.queue extra jobs can wait. Refuse the rest. Charge 4 per worker, 1 per waiting slot and 2 per cache hit."
 const topic=rules+"\nWrite JavaScript solve(x). Return an object with these keys.\n"+targets.map(i=>statements[i][0]+" · "+statements[i][2]).join("\n")
 const program=ids=>{
  const lines=statements.map(([key,v])=>"  const "+key+" = "+v+";")
  if(j===9)lines[4]="  const rank = Math.ceil(.95*(accepted+x.hits));\n"+lines[4]
  const use=[0,1,2,3,4,5].filter(i=>ids.includes(i)||i===0&&ids.some(n=>n!==3)||i===1&&ids.some(n=>n>=2&&n!==3)||i===2&&ids.some(n=>n>=4))
  return ["function solve(x) {",...use.map(i=>lines[i]),"  return {"+ids.map(i=>statements[i][0]).join(", ")+"};","}"].join("\n")
 }
 const answer=program(targets)
 const start=k===0?answer.replace("x.requests-x.hits","0"):k===1?answer.replace("x.workers+x.queue","x.queue"):k===4?answer.replace(" = "+expr+";"," = "+broken+";"):""
 const sample=program(k<=1?[3]:[0,1])
 const demo={requests:6,workers:2,queue:1,hits:1,ms:20}
 const trace="Try 6 requests, 1 cache hit, 2 workers and 1 waiting slot. Of 5 misses, 2 run now, 1 waits and 2 are refused. "+(
  k===3?"The workers cost 8 credits, the waiting slot costs 1 and the hit costs 2. That makes 11.":
  k===4?"At 20 ms per job the successful responses take 1, 20, 20 and 40 ms. For this example, "+name+" = "+calculate({...demo,...burst(demo)})+". "+idea:
  "Check the totals by adding the cache hit, the 3 accepted jobs and the 2 refusals.")
 const input=records[(k+j)%records.length],result={...input,...burst(input)}
 const prediction=k>=6?null:[rules+"\n"+JSON.stringify(input)+"\nPredict "+statements[k===5?2:k][2]+".",k===4?calculate(result):result[statements[k===5?2:k][0]],k===4?idea:trace]
 const decision=k===1?[name+" · Which quantity is the admission limit for misses?","Workers plus queue slots","Workers alone","Cache hits plus workers",trace]:
  k===2?[name+" · When does an incoming miss get refused?","Workers and queue both full","An empty queue with workers available","One worker is idle",trace]:
  k===3?[name+" · A worker costs four credits. What costs the same?","Two cache hits","Three waiting slots","Four cache hits","Each hit costs two credits and one waiting slot costs one."]:null
 const probe={...records[0],...burst(records[0])}
 const edge=numbers(name+" · "+JSON.stringify(records[0])+". Predict "+rule+".",calculate(probe),idea)
 return {title:["Count misses","Repair admission","Count rejections","Budget credits","Repair "+name,"Combine two measures","Build the burst report","Report a new service level","Compare misses and performance"][k],topic,idea,sample,trace,prediction,edge,answer,start,debug:k===1||k===4,
  decision,l:{lang:"JavaScript"},spec:{webTest:{kind:"capacity",inputs:records,reference:answer}}}
}
