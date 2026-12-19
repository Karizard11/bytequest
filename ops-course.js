import {pipelines,pipelineFinals} from "./ops-pipelines"
import {containers,containerFinals} from "./ops-containers"
import {infrastructureCourse,infrastructureFinals} from "./ops-infrastructure"
import {reliabilityCourse,reliabilityFinals} from "./ops-reliability"
import {metric} from "./ops-models"

const courses={
  devops:[pipelines,pipelineFinals,"Build a workflow, test a release and recover from a failed rollout."],
  containers:[containers,containerFinals,"Package a service, coordinate a database and roll out healthy pods."],
  iac:[infrastructureCourse,infrastructureFinals,"Preview changes to a station, reconcile drift and protect stored data."],
  sre:[reliabilityCourse,reliabilityFinals,"Query booking logs, calculate reliability and lead recovery drills."]
}
const languages={pipeline:"Workflow YAML",docker:"Dockerfile",compose:"Compose YAML",cluster:"Kubernetes YAML",infrastructure:"Station HCL",reliability:"Reliability"}
export const extensions={pipeline:"yaml",docker:"Dockerfile",compose:"yaml",cluster:"yaml",infrastructure:"hcl",reliability:"txt"}
function inventory(j,i){
  const size=[3,5,4][i],owner=["crew","station","ops"][i],revision=4+i
  const item=(kind,size,protect=false)=>({kind,size,depends:"",protect})
  const saved={},live={}
  if([2,3,6].includes(j))saved.web=item("service",2)
  if([2,3,7,9].includes(j))saved.db=item("store",2)
  Object.assign(live,saved)
  if(j===3){
    live.web=item("service",size)
    if(i!==1)live.queue=item("worker",1)
  }
  if(j===7&&i===2)live.db=item("store",2,true)
  if(j===9){
    live.net=item("network",1)
    if(i===1)live.web=item("service",1)
  }
  return {saved,live,variables:{size,owner,revision},...([6,9].includes(j)?{owner,revision}:{})}
}
function traffic(i,j){
  const statuses=["oopooxoooo","oxpooxooox","oopooooooo"][i]
  const requests=[3,9,5,1,8,2,7,6,10,4].map(time=>({
    time,service:(time%2||i===1&&time===8)?"api":"db",status:({o:"ok",p:"partial",x:"error"})[statuses[time-1]],
    ms:[70,200,110,210,55,350,92,180,140,80][time-1]+(time===[6,3,7][i]?300+i*100:0)
  }))
  // A ten-row nearest-rank p95 equals max. Include enough requests in
  // each service to distinguish those metrics on the latency dashboard.
  if((j===2||j===3)&&i===1){
    for(let time=11;time<=44;time++)requests.push({
      time,service:time%2?"api":"db",status:time%4===0?"error":"ok",ms:60+(time*47)%310
    })
  }
  return {requests,windows:[[3,0,2,2,3],[0,1,0,4,0],[1,3,4,5,2]][i],perWorker:[40,30,50][i],
    demand:[85,120,105][i],cause:[["release","load","database"],["network","release","load"]][j%2][i]}
}
export function fixture(mode,j,i){
  if(mode==="infrastructure")return inventory(j,i)
  if(mode==="reliability")return traffic(i,j)
  if(mode==="docker")return {base:i===2?"base:1":"slim:1",files:{app:["pier","oak","hill"][i],lock:"v"+(i+1),debug:"trace"},
    changed:[["app"],["lock"],["debug"]][i],mb:{app:3+i,lock:1,debug:18}}
  if(mode==="compose")return {slow:i!==0,notes:["Pier","Hill","Bay"][i]}
  if(mode==="cluster")return {app:"booking",ready:[3,1,0][i],port:8080,previous:"web:1",failing:["web:3","web:2","none"][i]}
  const lock="pin-"+(i+1)+"\n",verdict=bad=>bad?"fail":"pass"
  return {files:{source:["Bay","Hill","Pier"][i]+"\n",lock},stable:"old-"+i,cached:[lock,"obsolete\n",null][i],
    env:{REV:"r"+(14+i),REGION:["South","West",""][i],TEST:verdict(i===1&&j<7),LINT:verdict(i===2&&j<7),
      APPROVED:i===2?"no":"yes",LEGACY:verdict(i===1),SMOKE:verdict(i===2),ERRORS:[0,4,2][i]+""}}
}
const examUnits=[1,3,7,9]
const projectUnits={devops:[1,3,6,7,9],containers:[1,2,4,7,9],iac:[1,3,5,7,9],sre:[1,3,5,7,9]}
// Seed a plausible wrong result so a repair starts with something observable.
function broken(mode,answer){
  switch(mode){
    case "pipeline":return answer.includes("    needs:")?answer.replace(/^    needs: .*\n/m,""):answer.replace(/^    run: .*/m,'    run: "echo Skipped"')
    case "docker":return answer.replace(/^FROM .*/,"FROM "+(answer.startsWith("FROM slim")?"base:1":"slim:1"))
    case "compose":return answer.includes("service_healthy")?answer.replace("service_healthy","service_started"):answer.replace("image: db:1","image: web:1")
    case "cluster":return answer.includes("replicas:")?answer.replace(/replicas: \d+/,"replicas: 9"):answer.replace(/targetPort: \d+/,"targetPort: 9999")
    case "infrastructure":return answer.replace(/size = (var.size|\d+)/,"size = 9")
    case "reliability":return answer.split("\n").slice(0,-1).concat(answer.endsWith("count")?"requests | bad":"requests | count").join("\n")
  }
}
function lesson(id,p,capstone=false){
  const [units,finals]=courses[id]
  const j=capstone?projectUnits[id][p]:p>=100?examUnits[p-100]:Math.floor(p/10)
  const unit=units[j],k=p%10
  const row=capstone?finals[4+p]:p>=100?finals[p-100]:unit.rows[k]
  const [title,goal,expected,numeric]=row
  const {mode,idea,trace}=unit
  const fixtures=[0,1,2].map(i=>({...fixture(mode,j,i),...(numeric?{numeric:true,index:i}:{})}))
  let answer=expected
  if(numeric){
    const values=fixtures.map(f=>{
      const selected=expected.includes("time >= 5")?f.requests.filter(r=>r.time>=5):f.requests
      return metric(expected.split(" | ").at(-1),selected)
    })
    answer="answer "+values.join(" ")
  }
  const project=!capstone&&p<100&&k===9
  const previous=!capstone&&p<100&&k>0?unit.rows[k-1]:null
  const example=previous&&!previous[3]?previous:null
  const guide={title,idea,sample:example?.[2]||unit.sample,trace:example?"Worked example · "+example[0]+"\n"+example[1]:trace}
  const partial=!project&&!capstone&&p<100&&[0,1,2,3,6,7].includes(k)&&!numeric
  const debug=partial&&(k===3||k===7)
  const start=debug?broken(mode,answer):partial?guide.sample:""
  const ops={mode,fixtures,answer,numeric:!!numeric,blind:project||capstone||p>=100,predict:partial&&k<2}
  const hint=numeric?"Read the three scenario tables. Use one value per table in the order shown.":"Run the example first. Inspect the simulated outcome, then change one setting at a time.\n"+trace
  const topic=(debug?"Repair the draft. ":partial&&k===6?"Review earlier skills. ":"")+goal
  const task={l:{lang:languages[mode]},spec:{ops},start,answer,topic,caption:title,guide,hint,why:idea,application:true}
  return {task,mode:project?"Mini-project":debug?"Debug":partial?"Adapt the example":"Operations lab",guide,unit:j}
}
export function installOperations(c){
  if(!Object.hasOwn(courses,c.id))return
  c.desc=courses[c.id][2]
  for(let i=0;i<104;i++){
    const r=c.lessons[i],{task,mode,guide}=lesson(c.id,i)
    r.title=guide.title
    if(i>=100){
      if(r.kind!=="Final review")r.kind="Operations assessment"
      r.group=c.units[r.j].title=guide.title
    }
    r.info=[guide.sample,guide.trace]
    r.foundation={task,guide,mode,requires:mode==="Mini-project"?[i-4,i-1,i]:i?[i]:[]}
  }
}
export function operationsCapstone(c,n){
  if(!Object.hasOwn(courses,c.id))return null
  const {task}=lesson(c.id,n,true)
  const {ops}=task.spec
  return [{...task,type:"code",title:task.caption,caption:task.topic,file:ops.mode==="docker"?"Dockerfile":"Submission."+extensions[ops.mode],files:()=>operationsFiles(ops)}]
}
export function operationsFiles(ops){
  return {"Scenarios.json":JSON.stringify(ops.fixtures,null,2),"Lab-guide.txt":"ByteQuest offline simulation. Use the editor in the game. No live deployment or remote system is connected.\n\n"+guides[ops.mode]}
}
export const guides={
  pipeline:'Use jobs with indented job names. Use run for one shell script. Use single quotes around commands that contain double quotes. Example: run: \'echo "$REV"\'. Variables and files are shown below. test "$TEST" = pass succeeds with exit 0. Use && to stop a chain on failure. Each job starts fresh. needs: [test, lint] waits for both. when accepts success (default), failure or always. RESULT summarises immediate dependencies. upload names a file. download names a direct dependency and creates artifact. cache: lock restores deps on a matching key. deploy accepts staging, canary or production with download. Set traffic for canary. rollback: true restores stable. This is ByteQuest workflow syntax.',
  docker:'The base images are base:1 (40 MB), slim:1 (12 MB) and tools:1 (85 MB). Use FROM first. COPY app . keeps its name. COPY . . includes debug. RUN executes in the Linux lab. Use WORKDIR /app, ENV MODE=live, USER app and EXPOSE 8080. CMD ["serve","app"] starts a service. CMD ["version"] exits. This simplified layer model counts each instruction, adds input sizes and 1 MB per generated file. Files are flat. Cache assumes a previous build with the same recipe.',
  compose:'Use services with named entries. Supported images are db:1, web:1, web:2 and worker:1. Use volumes: ["notes:/data"] in a service and volumes: {notes: {}} at the root. Set ports: ["8000:8080"] or environment: {MODE: live}. To wait for a probe, give db a healthcheck: {test: probe} and api a depends_on: {db: {condition: service_healthy}}. service_started only waits for startup.',
  cluster:'Use apps/v1 Deployment or v1 Service. The pod selector must match the app label. One named container runs web:1, web:2 or web:3. Use env: [{name: MODE, value: live}] inside it. For HTTP readiness use readinessProbe: {httpGet: {path: /ready, port: 8080}}. Inside spec use strategy: {type: RollingUpdate, rollingUpdate: {maxUnavailable: 0, maxSurge: 1}}. A Service uses selector: {app: booking} and ports: [{port: 80, targetPort: 8080}]. This model covers selected fields and simulated outcomes.',
  infrastructure:'Use resource "service" "web" { size = 2 depends = "db" }. Available kinds are service, store, worker and network. Names must be unique. Optional protect = true prevents later loss. Use var.size for an input. module "site" { source = "station" size = 2 } creates site_net and site_web. policy "release" accepts lock = var.owner, revision = var.revision, budget = 18, snapshot = true and allow_destroy = true. The plan compares saved, live and desired resources. No changes are applied.',
  reliability:'One operation per line. Try requests | where service = db | p95. Filter status, service, ms or time with =, != or numeric comparisons. Metrics include count, good, bad, availability, mean, max, p50, p95, latest, slowest and slo 90. For a calculation use answer 1 2 3 with your three numbers. page 2 3 requires two failures for three windows. capacity 4 1 models one loss in four workers. Use lead Jo, inspect, mitigate auto (or rollback, scale, failover, reroute). You can also write respond followed by four cause=action pairs for release, load, database and network. Use verify twice and close review. The log is historical. Only verify checks live bookings.'
}
