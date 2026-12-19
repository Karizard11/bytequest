function ensure(ok,message){if(!ok)throw Error(message)}
const count=n=>Number.isInteger(n)&&n>0&&n<=1000
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const lines=s=>s.split("\n").map(x=>x.trim()).filter(x=>x&&!x.startsWith("#"))

// Deliberately small declaration language. Plans are previews over fixture data.
export function infrastructure(text,f){
  const desired={},policy={},modules=[],events=[]
  let rest=lines(text).join("\n"),hasPolicy=false
  const add=(name,kind,size,depends,protectedFlag=false)=>{
    ensure(!Object.hasOwn(desired,name),"Duplicate resource name "+name+".")
    ensure(count(size),"Give "+name+" a positive integer size.")
    ensure(!depends||typeof depends==="string","Use a resource name for depends.")
    ensure(typeof protectedFlag==="boolean","Use true or false for protect.")
    desired[name]={kind,size,depends:depends||"",protect:protectedFlag}
  }
  while(rest){
    const block=/^(resource|module|policy)\s+"([a-z]\w*)"(?:\s+"([a-z]\w*)")?\s*\{([^{}]*)\}/.exec(rest)
    ensure(block,'Expected a block such as resource "service" "web" { size = 2 }. Check quotes and braces.')
    let [,type,key,name,body]=block
    rest=rest.slice(block[0].length).trim()
    const values={}
    const allowed={policy:["lock","budget","snapshot","revision","allow_destroy"],module:["source","size"],resource:["size","depends","protect"]}
    while(body.trim()){
      const pair=/^([a-z_]+)\s*=\s*("[a-zA-Z0-9_-]+"|\d+|true|false|var\.\w+)(?:\s+|$)/.exec(body.trim())
      ensure(pair,"Use key = value. Quote names and leave numbers unquoted.")
      const [,attr,value]=pair
      ensure(allowed[type].includes(attr)&&!Object.hasOwn(values,attr),"Unknown or duplicate "+type+" property "+attr+".")
      const resolved=value.startsWith("var.")?f.variables[value.slice(4)]:JSON.parse(value)
      ensure(resolved!==undefined,"No value supplied for "+value+".")
      values[attr]=resolved
      body=body.trim().slice(pair[0].length)
    }
    if(type==="resource"){
      ensure(name&&["service","store","network","worker"].includes(key),"Choose a resource kind and a separate stable name.")
      add(name,key,values.size,values.depends,values.protect)
    }else if(type==="module"){
      ensure(!name&&values.source==="station",'Use source = "station" inside a named module.')
      modules.push(key)
      add(key+"_net","network",1)
      add(key+"_web","service",values.size,key+"_net")
    }else{
      ensure(!hasPolicy&&key==="release"&&!name,'Use one policy "release" block.')
      hasPolicy=true
      for(const [k,v] of Object.entries(values)){
        ensure(k==="lock"?typeof v==="string":["budget","revision"].includes(k)?count(v):typeof v==="boolean","Check the type of "+k+".")
        policy[k]=v
      }
    }
  }
  const seen=new Set(),visiting=new Set(),changes=[],blocked=[],drift=[]
  let cost=0
  function visit(name){
    ensure(Object.hasOwn(desired,name),"Missing dependency "+name+". Declare it or revise depends.")
    if(seen.has(name))return
    ensure(!visiting.has(name),"Dependency cycle at "+name+".")
    visiting.add(name)
    const next=desired[name],old=f.live[name]
    if(next.depends)visit(next.depends)
    const op=!old?"create":old.kind!==next.kind||old.kind==="store"&&old.size!==next.size?"replace":same(old,next)?"keep":"update"
    cost+=next.size*({network:1,worker:2,service:3,store:4})[next.kind]
    changes.push(op+" "+name)
    visiting.delete(name);seen.add(name)
  }
  Object.keys(desired).sort().forEach(visit)
  for(const name of new Set([...Object.keys(f.live),...Object.keys(f.saved)])){
    if(!same(f.live[name],f.saved[name]))drift.push(name)
    if(f.live[name]&&!desired[name])changes.push("destroy "+name)
  }
  if(f.owner&&policy.lock!==f.owner)blocked.push("workspace lock")
  if(f.revision&&policy.revision!==f.revision)blocked.push("stale revision")
  if(policy.budget!=null&&cost>policy.budget)blocked.push("over budget")
  for(const entry of changes){
    const [op,name]=entry.split(" "),old=f.live[name]
    if(op!=="replace"&&op!=="destroy")continue
    if(old.protect)blocked.push("protected "+name)
    if(old.kind==="store"&&!policy.snapshot)blocked.push("snapshot required for "+name)
    if(!policy.allow_destroy)blocked.push("review deletion of "+name)
  }
  if(drift.length)events.push("Drift · "+drift.join(", "))
  events.push(...changes,cost+" credits · "+(blocked.length?"blocked · "+blocked.join(", "):"plan ready"))
  return {state:{desired,modules:modules.sort(),policy,changes,drift,cost,blocked},events}
}

function number(n){return Math.round(n*100)/100}
export function metric(command,rows){
  const [stat,arg,extra]=command.split(/\s+/)
  ensure(rows.length,"No matching requests. Check your filter.")
  ensure(!extra&&(stat==="slo"?arg&&+arg>0&&+arg<=100:!arg),"Check the metric arguments.")
  const latencies=rows.map(x=>x.ms).sort((a,b)=>a-b)
  const good=rows.filter(x=>x.status==="ok").length
  switch(stat){
    case "count":return rows.length
    case "good":return good
    case "bad":return rows.length-good
    case "availability":return number(100*good/rows.length)
    case "mean":return number(latencies.reduce((a,b)=>a+b)/rows.length)
    case "p50":case "p95":case "max":
      return latencies[Math.ceil(latencies.length*({p50:.5,p95:.95,max:1})[stat])-1]
    case "slowest":return rows.find(r=>r.ms===latencies.at(-1)).service
    case "latest":return rows.reduce((a,b)=>a.time>b.time?a:b).status
    case "slo":{
      const allowed=Math.floor(rows.length*(100-Number(arg))/100+1e-9)
      return {allowed,remaining:allowed-(rows.length-good)}
    }
    default:throw Error("Unknown metric "+command+". Check the query guide.")
  }
}
export function reliability(text,f){
  const events=[],results=[]
  if(f.numeric)ensure(text.trim().startsWith("answer "),"Calculate the three numbers and use answer followed by the values.")
  let cause=f.cause,healthy=0,owner,verified=false
  for(const line of lines(text)){
    let result
    const [op,a,b,c]=line.split(/\s+/)
    if(op==="requests"){
      const parts=line.split("|").map(x=>x.trim())
      ensure(parts.shift()==="requests"&&parts.length,"Separate the source and metric with |.")
      let rows=f.requests
      for(const step of parts.slice(0,-1)){
        const m=/^where (status|ms|service|time) (=|!=|>|<|>=|<=) (\w+)$/.exec(step)
        ensure(m,"Use a filter like where ms > 200.")
        const [,k,sign,v]=m
        const numeric=["ms","time"].includes(k)
        ensure(numeric?/^\d+$/.test(v):["=","!="].includes(sign),"Check your comparison and value.")
        rows=rows.filter(r=>{
          const x=r[k],y=numeric?Number(v):v
          return {"=":x===y,"!=":x!==y,">":x>y,"<":x<y,">=":x>=y,"<=":x<=y}[sign]
        })
      }
      result=metric(parts.at(-1),rows)
    }else if(op==="answer"){
      ensure(f.numeric&&line.split(/\s+/).length===4&&[a,b,c].every(n=>Number.isFinite(+n)),"Use answer and three numbers in scenario order.")
      result=Number([a,b,c][f.index])
    }else if(op==="page"){
      ensure(!c&&count(+a)&&count(+b)&&+b<=f.windows.length,"Use page threshold consecutiveWindows.")
      let streak=0,first=null
      f.windows.forEach((value,i)=>{
        streak=value>=+a?streak+1:0
        if(streak>=+b&&first===null)first=i+1
      })
      result={threshold:+a,consecutive:+b,first}
    }else if(op==="capacity"){
      ensure(!c&&count(+a)&&b!=null&&Number.isInteger(+b)&&+b>=0&&+b<=+a,"Use capacity totalWorkers unavailableWorkers.")
      const available=(+a-Number(b))*f.perWorker
      result={available,spare:available-f.demand}
    }else if(op==="lead"){
      ensure(a&&!b&&/^[A-Za-z]+$/.test(a),"Name one incident lead.")
      owner=a;result="lead "+a
    }else if(op==="inspect"){
      ensure(!a,"Use inspect alone.")
      result=cause||"healthy"
    }else if(op==="mitigate"||op==="respond"){
      const remedies={release:"rollback",load:"scale",database:"failover",network:"reroute"}
      let action
      if(op==="respond"){
        const rules=new Map()
        for(const rule of line.split(/\s+/).slice(1)){
          const [fault,remedy,extra]=rule.split("=")
          ensure(Object.hasOwn(remedies,fault)&&Object.values(remedies).includes(remedy)&&extra===undefined&&!rules.has(fault),"Use distinct cause=action pairs after respond.")
          rules.set(fault,remedy)
        }
        ensure(rules.size===4,"Route all four causes with respond, even if a cause is absent from this run.")
        action=rules.get(cause)
        results.push(Object.fromEntries(rules))
      }else{
        ensure(!b&&["rollback","scale","failover","reroute","auto"].includes(a),"Choose rollback, scale, failover, reroute or auto.")
        action=a==="auto"?remedies[cause]:a
      }
      const remedy=remedies[cause]
      ensure(action,"No active incident to mitigate.")
      if(action===remedy)cause=null
      healthy=0;verified=false
      result=action+" · "+(cause?"impact remains":"mitigated")
    }else if(op==="verify"){
      ensure(!a,"Use verify alone to probe the booking path.")
      healthy=cause?0:healthy+1
      verified=healthy>=2
      result=cause?"booking failed":verified?"recovery confirmed":"one good booking"
    }else if(op==="close"){
      ensure(verified&&owner,"Assign a lead and confirm two good bookings before closing.")
      ensure(a&&!b,"Supply a one-word prevention action.")
      result="closed · "+owner+" · "+a
    }else throw Error("Unknown desk command "+op+". Open the lab guide.")
    results.push(result)
    events.push(line+" → "+(typeof result==="object"?JSON.stringify(result):result))
  }
  ensure(results.length,"Enter a query or action.")
  return {state:{results},events}
}
