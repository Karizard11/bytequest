import {parseDocument} from "yaml"
import {runShell} from "./shell"
import {infrastructure,reliability} from "./ops-models"

function ensure(ok,why){if(!ok)throw Error(why)}
const record=x=>x&&typeof x==="object"&&!Array.isArray(x)
function fields(obj,allowed,path){
  ensure(record(obj),path+" needs a mapping. Check the indentation.")
  for(const key of Object.keys(obj))ensure(allowed.split(" ").includes(key),path+" · unknown field "+key+".")
}
function yaml(text){
  const doc=parseDocument(text,{schema:"core",uniqueKeys:true})
  const issue=doc.errors[0]||doc.warnings[0]
  ensure(!issue,issue?.message)
  return doc.toJS({maxAliasCount:0})
}
function list(x){
  const a=x==null?[]:Array.isArray(x)?x:[x]
  ensure(a.every(y=>typeof y==="string")&&new Set(a).size===a.length,"Give each dependency name once.")
  return [...a].sort()
}
function schedule(jobs,dependencies,run){
  ensure(record(jobs)&&Object.keys(jobs).length&&Object.keys(jobs).length<=25,"Define between 1 and 25 named jobs or services.")
  const done={},visiting=new Set()
  function visit(name){
    ensure(Object.hasOwn(jobs,name),"Missing dependency “"+name+"”. Check the name.")
    ensure(/^[a-z][a-z0-9_-]*$/.test(name),"Use simple lower-case names.")
    ensure(!visiting.has(name),"Dependency cycle at "+name+". No job can wait for itself.")
    if(Object.hasOwn(done,name))return
    visiting.add(name)
    const job=jobs[name]
    ensure(record(job),"Indent the settings under "+name+".")
    const deps=list(dependencies(job))
    deps.forEach(visit)
    done[name]=run(name,job,deps,done)
    visiting.delete(name)
  }
  Object.keys(jobs).forEach(visit)
  return done
}
function pipeline(text,f){
  const config=yaml(text)
  fields(config,"jobs","Workflow")
  const releases={production:f.stable},events=[]
  const jobs=schedule(config.jobs,j=>j.needs,(name,j,needs,done)=>{
    fields(j,"needs run cache download upload when deploy traffic rollback",name)
    const when=j.when??"success",dep=needs.map(n=>done[n].status)
    ensure(["success","failure","always"].includes(when),name+" · when must be success, failure or always.")
    ensure(j.run||j.deploy||j.rollback,name+" needs a run command or release action.")
    if(j.deploy)ensure(["staging","canary","production"].includes(j.deploy)&&j.download&&!j.rollback,name+" · deploy needs a destination and a downloaded artifact.")
    if(j.deploy==="canary"||j.traffic!=null)ensure(j.deploy==="canary"&&Number.isInteger(j.traffic)&&j.traffic>0&&j.traffic<100,"Use traffic from 1 to 99 with a canary.")
    if(j.rollback!=null)ensure(j.rollback===true,"Use rollback: true to restore the last stable version.")
    const result=dep.includes("failed")?"failed":dep.includes("skipped")?"skipped":"passed"
    if(when==="failure"&&result!=="failed"||when==="success"&&result!=="passed"){
      events.push(name+" · skipped after "+needs.join(", "))
      return {needs,when,status:"skipped"}
    }
    const files={...f.files},row={needs,when}
    if(j.download){
      ensure(needs.includes(j.download)&&done[j.download].artifact!=null,name+" needs a direct dependency on the job that uploaded the file.")
      files.artifact=done[j.download].artifact
      row.from=j.download
    }
    if(j.cache){
      ensure(Object.hasOwn(files,j.cache),"Choose an existing file for the cache key.")
      row.cache=f.cached===files[j.cache]?"hit":"miss"
      if(row.cache==="hit")files.deps=f.cached
    }
    const env={...f.env,RESULT:result,LIVE:releases.production.trim()}
    ensure(!j.run||typeof j.run==="string",name+" · quote your shell command.")
    const r=runShell(j.run||"true",{files,env})
    ensure(!r.err,name+" · "+r.err)
    row.status=r.code?"failed":"passed"
    row.exit=r.code
    row.output=r.out.trimEnd()
    if(!r.code){
      if(j.cache)row.dependencies=r.files["/work/deps"]??null
      if(j.upload){
        row.artifact=r.files["/work/"+j.upload]
        ensure(row.artifact!=null,name+" · no file named "+j.upload+" to upload. Check the redirect.")
      }
      if(j.deploy){
        ensure(r.files["/work/artifact"]===files.artifact,"Promote the original download without editing it.")
        releases[j.deploy]=files.artifact
        row.destination=j.deploy
        if(j.deploy==="canary")releases.traffic=j.traffic
        if(j.deploy==="production")delete releases.traffic
      }
      if(j.rollback){
        releases.production=f.stable
        delete releases.traffic
        delete releases.canary
        row.restored=f.stable
      }
    }
    events.push([name,row.status+" (exit "+r.code+")",row.cache&&"cache "+row.cache,row.output,row.artifact&&"uploaded "+row.artifact.trim(),row.destination&&"→ "+row.destination,row.restored&&"restored "+row.restored].filter(Boolean).join(" · "))
    return row
  })
  return {state:{jobs,releases},events}
}
function docker(text,f){
  const events=[],files={},env={}
  const sizes={"base:1":40,"slim:1":12,"tools:1":85}
  let image,size=0,user="root",port,command,cache=true,hits=0,workdir="/",layers=0
  for(const line of text.split("\n").map(s=>s.trim()).filter(x=>x&&!x.startsWith("#"))){
    const [op,...args]=line.split(/\s+/),value=args.join(" "),[a,b]=args
    ensure(image||op==="FROM","Start the image with FROM.")
    const before=size
    switch(op){
      case "FROM":
        ensure(!image&&Object.hasOwn(sizes,value),"Use one pinned base image from the guide.")
        size=sizes[image=value];cache=image===f.base;break
      case "WORKDIR":ensure(/^\/\w+$/.test(value),"Choose an absolute directory like /app.");workdir=value;break
      case "COPY":{
        ensure(args.length===2&&(a==="."||Object.hasOwn(f.files,a)),"COPY needs a build input and a destination.")
        const inputs=a==="."?Object.keys(f.files):[a]
        for(const key of inputs){
          const dest=b==="."?key:b
          ensure(!dest.includes("/")&&dest!=="__proto__"&&(a!=="."||b==="."),"Use simple destinations or COPY . .")
          files[dest]=f.files[key]
          size+=f.mb[key]
          if(f.changed.includes(key))cache=false
        }
        break
      }
      case "RUN":{
        const result=runShell(value,{files,env})
        // On the empty-app scenario, a nonzero command is the intended
        // outcome. A shell error must still be reported as a mistake.
        if(f.emptyApp&&!result.err&&result.code){
          events.push("Build stopped on the empty app")
          return {state:{rejected:true},events}
        }
        ensure(!result.err&&!result.code,"Build command failed. Check which files have been copied.")
        for(const key of Object.keys(files))if(!Object.hasOwn(result.files,"/work/"+key))delete files[key]
        for(const [path,data] of Object.entries(result.files)){
          const key=path.slice(6)
          if(files[key]!==data)size++
          files[key]=data
        }
        break
      }
      case "ENV":{
        const pair=/^([A-Z]+)=(\w+)$/.exec(value)
        ensure(pair,"Use ENV KEY=value.");env[pair[1]]=pair[2];break
      }
      case "USER":ensure(["app","root"].includes(value),"Choose app or root.");user=value;break
      case "EXPOSE":ensure(/^\d+$/.test(value)&&+value>0&&+value<65536,"Give one valid port.");port=+value;break
      case "CMD":
        try{command=JSON.parse(value)}catch{throw Error('Use JSON form, such as CMD ["serve","app"].')}
        ensure(Array.isArray(command)&&command.length&&command.every(x=>typeof x==="string"),"CMD needs a list of words.")
        break
      default:throw Error("Unknown image instruction "+op+". See the Dockerfile guide.")
    }
    layers++
    if(cache)hits++
    events.push(op+" · "+(cache?"cached":"rebuilt")+" · +"+(size-before)+" MB")
  }
  ensure(image,"Choose an image.")
  ensure(!f.emptyApp,"This build accepted an empty app. Check the copied file with a RUN command.")
  const running=command?.[0]==="serve"&&!!files[command[1]]
  events.push(size+" MB · "+hits+" of "+layers+" layers reused · "+(running?"serving":"stopped"))
  return {state:{image,workdir,files,env,user,port,command,running,size,layers,hits},events}
}
function compose(text,f){
  const config=yaml(text),events=[]
  fields(config,"services volumes","Compose")
  if(config.volumes)for(const name of Object.keys(config.volumes))ensure(config.volumes[name]==null||record(config.volumes[name]),"Declare named volumes as mappings.")
  const ports=new Set()
  const services=schedule(config.services,j=>Object.keys(j.depends_on||{}),(name,j,needs,done)=>{
    fields(j,"image depends_on volumes ports environment healthcheck",name)
    ensure(["db:1","web:1","web:2","worker:1"].includes(j.image),"Choose a pinned lab image for "+name+".")
    const row={image:j.image,needs,ready:true}
    if(j.environment){
      ensure(record(j.environment),"Use a mapping for environment.")
      row.env=j.environment
    }
    if(j.healthcheck){
      ensure(j.healthcheck.test==="probe","Set healthcheck.test to probe.")
      row.probe=true
    }
    for(const dep of needs){
      const policy=j.depends_on[dep]?.condition
      ensure(["service_started","service_healthy"].includes(policy),"Give "+dep+" a startup condition.")
      row[dep+" condition"]=policy
      if(policy==="service_healthy")ensure(done[dep].probe,"Add a healthcheck to "+dep+" before waiting for it.")
      if(!done[dep].ready||f.slow&&policy==="service_started")row.ready=false
    }
    if(j.volumes){
      ensure(Array.isArray(j.volumes)&&j.volumes.length===1,"Mount one named volume at /data.")
      const [v,path]=String(j.volumes[0]).split(":")
      ensure(path==="/data"&&Object.hasOwn(config.volumes||{},v),"Declare the named volume and mount it at /data.")
      row.volume=v;row.afterReplacement=f.notes
    }
    if(j.ports){
      ensure(Array.isArray(j.ports)&&j.ports.length===1&&/^\d+:\d+$/.test(j.ports[0]),"Use one quoted host:container port mapping.")
      const [host,dest]=j.ports[0].split(":").map(Number)
      ensure(Math.min(host,dest)>0&&Math.max(host,dest)<=65535&&!ports.has(host),"Host ports must be valid and unique.")
      ports.add(host);row.port=j.ports[0]
    }
    events.push(name+" · "+(row.ready?"ready":"dependency still starting")+" · "+(row.volume?"notes retained":"temporary data"))
    return row
  })
  return {state:{services},events}
}
function cluster(text,f){
  const {kind,apiVersion,metadata,spec}=yaml(text)||{}
  ensure(metadata?.name&&record(spec),"Set metadata.name and define spec.")
  if(kind==="Service"){
    ensure(apiVersion==="v1"&&spec.selector?.app&&spec.ports?.length===1,"A v1 Service needs a selector and a port mapping.")
    const {port,targetPort}=spec.ports[0]
    ensure([port,targetPort].every(x=>Number.isInteger(x)&&x>0&&x<=65535),"Use numeric port and targetPort.")
    const endpoints=spec.selector.app===f.app&&targetPort===f.port?f.ready:0
    return {state:{name:metadata.name,selector:spec.selector.app,port,targetPort,endpoints},events:[endpoints+" ready endpoints · "+port+" → "+targetPort]}
  }
  ensure(kind==="Deployment"&&apiVersion==="apps/v1","Use an apps/v1 Deployment or v1 Service.")
  const label=spec.template?.metadata?.labels?.app,c=spec.template?.spec?.containers
  ensure(label&&spec.selector?.matchLabels?.app===label,"The selector must match the pod template’s app label.")
  ensure(c?.length===1&&c[0].name&&/^web:[123]$/.test(c[0].image),"Supply one named web container with version 1, 2 or 3.")
  const {image,name,env=[],readinessProbe}=c[0],replicas=spec.replicas??1
  ensure(Number.isInteger(replicas)&&replicas>=1&&replicas<=12,"Choose 1–12 replicas for this lab.")
  ensure(Array.isArray(env)&&env.every(v=>typeof v.name==="string"&&typeof v.value==="string"),"Use env entries with a name and string value.")
  const config=Object.fromEntries(env.map(v=>[v.name,v.value]))
  ensure(Object.keys(config).length===env.length,"Each environment variable needs a unique name.")
  const probe=readinessProbe?.httpGet
  if(readinessProbe)ensure(probe?.path&&Number.isInteger(probe.port),"Provide an HTTP readiness path and port.")
  const rolling=spec.strategy?.rollingUpdate
  if(spec.strategy)ensure(spec.strategy.type==="RollingUpdate"&&[rolling?.maxUnavailable,rolling?.maxSurge].every(x=>Number.isInteger(x)&&x>=0)&&rolling.maxUnavailable+rolling.maxSurge>0,"Set non-negative surge and unavailable counts. At least one must allow progress.")
  const healthy=image!==f.failing&&(!probe||probe.path==="/ready"&&probe.port===f.port)
  const paused=!!probe&&!healthy,retained=paused?Math.max(0,replicas-(rolling?.maxUnavailable??0)):0
  const state={name:metadata.name,label,replicas,container:name,image,config,probe,rolling,retained,
    serving:paused?retained:healthy?replicas:0,live:paused?f.previous:image}
  return {state,events:[replicas+" desired · "+image,paused?"Readiness failed · rollout paused":healthy?"Rollout completed":"Unhealthy pods received traffic",state.serving+" serving · "+state.live]}
}
const models={pipeline,docker,compose,cluster,infrastructure,reliability}
function difference(want,got,path=""){
  if(Object.is(want,got))return ""
  if(want&&got&&typeof want==="object"&&typeof got==="object"){
    for(const k of new Set([...Object.keys(want),...Object.keys(got)])){
      const reason=difference(want[k],got[k],path?path+" → "+k:k)
      if(reason)return reason
    }
    return ""
  }
  const fmt=v=>v===undefined?"absent":JSON.stringify(v).slice(0,90)
  return path+" · expected "+fmt(want)+", got "+fmt(got)
}
export function simulate(mode,src,f){
  ensure(src.length<=16000&&src.trim(),"Enter a solution of up to 16,000 characters.")
  return models[mode](src,f)
}
export function checkOps(src,{mode,fixtures,answer,practice}){
  const runs=[]
  for(const [i,f] of fixtures.entries()){
    try{
      const input=practice&&f.numeric&&!src.trim().startsWith("answer ")?{...f,numeric:false}:f
      const result=simulate(mode,src,input)
      runs.push(result)
      if(practice)break
      const reason=difference(simulate(mode,answer,f).state,result.state)
      if(reason)return {runs,error:"Scenario "+(i+1)+" · "+(f.numeric?"Recount the selected rows. Check the denominator and keep the scenarios in order.":reason)}
    }catch(e){return {runs,error:"Scenario "+(i+1)+" · "+e.message}}
  }
  return {runs,error:"",output:practice?"Practice only":runs.map((_,i)=>"✓ Scenario "+(i+1)).join("\n")}
}
