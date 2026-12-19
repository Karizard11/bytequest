function chapter(mode,idea,demo,trace,...rows){return {mode,idea,sample:demo[2],trace,rows}}
const app="COPY app .",pin="COPY lock .",install="RUN cp lock deps",serve='CMD ["serve","app"]',user="USER app",dir="WORKDIR /app",port="EXPOSE 8080"
const layer={
  [app]:"copy app under its own name",[pin]:"copy lock",[install]:"copy lock to deps during the build",
  [serve]:"start serve with app",[user]:"switch to user app",[dir]:"work in /app",[port]:"document port 8080",
  "COPY . .":"include all build inputs","COPY app web":"copy app as web",'CMD ["serve","web"]':"start serve with web",
  "ENV MODE=live":"set MODE to live","RUN rm lock":"delete lock in a later layer","EXPOSE 9000":"document port 9000",
  "RUN test -s app":"check that app is nonempty at build time",'CMD ["version"]':"run version and exit"
}
function image(title,base,...steps){
  return [title,"Start with "+base+":1. In order, "+steps.map(x=>layer[x]).join(", ")+". Keep one layer per step.",["FROM "+base+":1",...steps].join("\n")]
}
const small=(title,...xs)=>image(title,"slim",...xs)
const normal=(title,...xs)=>image(title,"base",...xs)
const docker=(...args)=>chapter("docker",...args)
const compose=(...args)=>chapter("compose",...args)
const cluster=(...args)=>chapter("cluster",...args)
function stack(title,{store="db",volume,web,check,wait,host,worker,mode}={}){
  const fields=["services:","  "+store+":","    image: db:1"]
  let goal="Run db:1 as "+store+"."
  if(volume){
    fields.push('    volumes: ["'+volume+':/data"]')
    goal+=" Declare "+volume+" and mount it on /data."
  }
  if(check){
    fields.push("    healthcheck: {test: probe}")
    goal+=" Probe "+store+" with a healthcheck."
  }
  if(web){
    fields.push("  api:","    image: web:"+web)
    goal+=" Add api using web:"+web+"."
    if(host){fields.push('    ports: ["'+host+':8080"]');goal+=" Map host "+host+" to container 8080."}
    if(mode){fields.push("    environment: {MODE: "+mode+"}");goal+=" Set MODE to "+mode+"."}
    if(wait){
      fields.push("    depends_on:","      "+store+": {condition: service_"+wait+"}")
      goal+=" Make api wait until "+store+" is "+wait+"."
    }
  }
  if(worker){
    fields.push("  queue:","    image: worker:1","    depends_on:","      "+store+": {condition: service_healthy}")
    goal+=" Add queue using worker:1 after "+store+" is healthy."
  }
  if(volume)fields.push("volumes:","  "+volume+": {}")
  return [title,goal,fields.join("\n")]
}
const durable=(title,volume,extra)=>stack(title,{volume,...extra})
const ready=(title,extra)=>stack(title,{web:1,check:true,wait:"healthy",...extra})
function deploy(title,n,version=1,{name="booking",label=name,probe,mode,site,roll}={}){
  let goal="Declare an apps/v1 Deployment named "+name+" with "+n+" replica(s). Use app label "+label+" and a container named api running web:"+version+"."
  const lines=["apiVersion: apps/v1","kind: Deployment","metadata: {name: "+name+"}","spec:","  replicas: "+n,
    "  selector: {matchLabels: {app: "+label+"}}","  template:","    metadata: {labels: {app: "+label+"}}",
    "    spec:","      containers:","        - name: api","          image: web:"+version]
  if(mode||site){
    lines.push("          env:")
    for(const [k,v] of [["MODE",mode],["SITE",site]])if(v){
      lines.push("            - {name: "+k+", value: "+v+"}")
      goal+=" Set "+k+" to "+v+"."
    }
  }
  if(probe){
    lines.push("          readinessProbe:","            httpGet: {path: /ready, port: "+probe+"}")
    goal+=" Probe /ready over HTTP on "+probe+"."
  }
  if(roll){
    lines.push("  strategy:","    type: RollingUpdate","    rollingUpdate: {maxUnavailable: "+roll[0]+", maxSurge: "+roll[1]+"}")
    goal+=" Set RollingUpdate to at most "+roll[0]+" unavailable and "+roll[1]+" extra."
  }
  return [title,goal,lines.join("\n")]
}
const configured=(title,n,mode,site,probe)=>deploy(title,n,2,{mode,site,probe})
const roll=(title,n,version,unavailable,surge,extra)=>deploy(title,n,version,{probe:8080,roll:[unavailable,surge],...extra})
function service(title,name,app,port,target=8080){
  return [title,"Create a v1 Service named "+name+". Select app "+app+" and map port "+port+" to targetPort "+target+".",
    "apiVersion: v1\nkind: Service\nmetadata: {name: "+name+"}\nspec:\n  selector: {app: "+app+"}\n  ports:\n    - port: "+port+"\n      targetPort: "+target]
}
export const containers=[
docker("FROM selects a versioned base image. COPY reads a build input and writes it into the image. CMD names the process started later. A process that exits leaves a stopped container.",normal("",app,serve),"The image includes app. The serve process keeps running because it can find that file. A port declaration alone starts nothing.",
 normal("Choose a pinned base",app),small("Compare the slim base",app),normal("Carry dependency evidence",pin,app),
 normal("Run a one-shot process",app,'CMD ["version"]'),small("Keep a service running",app,serve),
 normal("Name the application file","COPY app web"),normal("Start the renamed file","COPY app web",'CMD ["serve","web"]'),
 normal("Separate startup and networking",app,port,serve),small("Run without root",app,user,serve),normal("Package a first service",dir,app,user,port,serve)),
docker("RUN executes while the image is built. CMD runs when it starts. WORKDIR labels the working directory for this flat lab. Copy a dependency pin before using it.",normal("",dir,pin,install,app,serve),"The dependency step reads lock, so app can change while the earlier dependency layers stay cached. RUN creates deps in the image.",
 normal("Choose the working directory",dir,app),normal("Prepare dependencies",pin,install),small("Carry installed files",pin,install,app),
 normal("Validate the package",app,"RUN test -s app",serve),normal("Configure a process",app,"ENV MODE=live",serve),
 small("Publish a port hint",app,"EXPOSE 9000",serve),normal("Drop privileges after setup",pin,install,app,user,serve),
 small("Build a live image",dir,app,"ENV MODE=live",user,serve),normal("Check before startup",dir,app,"RUN test -s app",port,serve),
 small("Deliver the booking image",dir,pin,install,app,"ENV MODE=live",user,port,serve)),
docker("The layer model assumes the same recipe ran before with the indicated base and changed inputs. A changed COPY invalidates that layer and every following one. Deleting a file later leaves its earlier layer in the image.",small("",pin,install,"RUN rm lock",app,serve),"The final files omit lock. Its bytes still count toward the total. Compare the cache results for a source edit and a dependency edit.",
 image("Measure the tools image","tools","COPY . .",serve),normal("Measure a broad copy","COPY . .",serve),small("Track unnecessary inputs","COPY . .",serve),
 small("Exclude debug data",app,port,serve),small("Expose a costly order",app,pin,install,serve),
 small("Reuse the install layer",pin,install,app,serve),normal("Keep a deletion visible",pin,install,"RUN rm lock",app,serve),
 small("Inspect a validated build",pin,install,app,"RUN test -s app",serve),small("Move static metadata earlier",port,pin,install,app,serve),
 small("Ship a lean release",dir,port,pin,install,app,user,serve)),
compose("Compose groups services in one YAML document. A named volume mounted at /data keeps notes across a replacement in this simulation. Define the volume at the root and reference it inside the database service.",durable("","ledger"),"The db service uses db:1. The ledger volume survives when the process is replaced. Without it, temporary notes disappear.",
 stack("Launch an ephemeral store"),stack("Use a descriptive service key",{store:"notes"}),durable("Preserve user entries","entries"),
 durable("Bind a named journal","journal",{store:"notes"}),stack("Separate the API",{web:1}),durable("Keep data across API updates","data",{web:2}),
 durable("Expose the API only","data",{web:1,host:8080}),durable("Remap the host port","notes",{web:1,host:9000}),
 durable("Isolate a preview","preview",{store:"store",web:2,mode:"preview"}),durable("Keep a durable notebook","journal",{store:"notes",web:2,mode:"live",host:8090})),
compose("Starting a process does not guarantee it can accept connections. Attach a healthcheck to the dependency. Set depends_on with service_healthy to wait for a successful probe.",ready(""),"A late database makes a start-only dependency unsafe. The health condition lets api wait until db is ready. Both jobs use the same service name.",
 stack("Add a probe",{check:true}),stack("Reproduce the startup race",{web:1,wait:"started"}),ready("Wait on a named store",{store:"store"}),
 ready("Keep a startup record",{volume:"data"}),ready("Warm a new API",{web:2,host:8000}),ready("Schedule a second consumer",{worker:true}),
 ready("Configure the rehearsal",{mode:"preview",volume:"test"}),ready("Coordinate a shared queue",{worker:true,volume:"tasks"}),
 ready("Route an upgraded stack",{worker:true,web:2,host:9000}),ready("Rehearse the cluster",{web:2,host:8080,volume:"data",worker:true,mode:"live"})),
cluster("A Deployment states how many copies should run. The selector must match the labels on its pod template. The lab uses one api container per pod.",deploy("",2),"The booking controller requests two web:1 copies. A mismatch between matchLabels and the template would leave the controller unable to select its own pods.",
 deploy("Start one replica",1),deploy("Scale for a queue",3),deploy("Change the image",2,2),deploy("Separate workload and label",2,1,{label:"api"}),
 deploy("Create a preview workload",1,2,{name:"preview"}),deploy("Route by a stable label",3,2,{name:"green",label:"booking"}),
 deploy("Check initial readiness",2,1,{probe:8080}),deploy("Probe an upgrade",3,2,{probe:8080}),
 deploy("Observe an unhealthy release",2,3,{probe:8080}),deploy("Protect the booking pods",4,2,{name:"harbor",label:"booking",probe:8080})),
cluster("A Service routes to ready pods with matching labels. Clients use port. The process listens on targetPort. The scenarios vary how many matching pods are ready.",service("","tickets","booking",80),"The client connects to tickets on 80. The Service forwards to ready booking pods on 8080. A service can exist with zero endpoints.",
 service("Expose the booking name","booking","booking",80),service("Keep the same port","internal","booking",8080),
 service("Observe a stale selector","old","retired",80),service("Reconnect an old address","old","booking",80),
 service("Trace a wrong target","test","booking",8080,9000),service("Restore the test route","test","booking",8080),
 service("Map an alternate client","mobile","booking",8000),service("Model a separate preview","preview","preview",8080),
 service("Point preview at stable pods","preview","booking",9000),service("Deliver a discovery endpoint","harbor","booking",8090)),
cluster("An env list supplies runtime values without rebuilding the image. Each entry has a name and a string value. Keep configuration separate from the pod selector.",configured("",2,"preview","Pier",8080),"MODE and SITE belong to the api container. Its image stays web:2. The readiness probe still checks the HTTP endpoint.",
 configured("Supply a launch mode",1,"test"),configured("Move to rehearsal",2,"stage"),configured("Set a station",1,null,"Bay"),
 configured("Combine two settings",2,"test","Oak"),configured("Enable a live configuration",2,"live","Bay"),
 configured("Check the configured process",2,"stage",null,8080),configured("Route a second pier",3,"live","Pier",8080),
 configured("Keep the site during scaling",5,"live","Pier",8080),configured("Rehearse a second region",3,"preview","Hill",8080),
 configured("Promote the station settings",4,"live","Hill",8080)),
cluster("A rolling update can temporarily add pods up to maxSurge and allow up to maxUnavailable to fall out of service. A failing readiness probe pauses replacement. To roll back, restore the old image in the declaration.",roll("",3,3,0,1),"The training cluster starts on web:1. When web:3 fails its probe, zero unavailable keeps all three previous copies serving. Check the live version in the result.",
 roll("Protect both copies",2,2,0,1),roll("Trade availability for capacity",3,2,1,0),roll("Rehearse a bad image",2,3,1,1),
 roll("Keep a reserve",4,3,0,2),roll("Restore the old version",4,1,0,2),roll("Limit spare pods",5,2,0,1),
 roll("Check a larger disruption",5,3,2,1),roll("Restrict the loss",5,3,1,1),roll("Recover five copies",5,1,0,1),
 roll("Roll out without losing capacity",6,2,0,2)),
cluster("Combine the deployment, configuration and update policy. Inspect both the desired and live versions. A blocked upgrade can still keep serving the previous timetable.",roll("",4,2,0,1,{mode:"live",site:"Bay"}),"The lab checks the label, version, environment, probe and rollout allowance. The final line tells you which version passengers reach.",
 roll("Launch a test group",2,2,0,1,{mode:"test"}),roll("Rehearse at the pier",3,2,1,1,{mode:"stage",site:"Pier"}),
 roll("Hold the bad release",3,3,0,1,{mode:"stage",site:"Pier"}),roll("Restore the staging image",3,1,0,1,{mode:"stage",site:"Pier"}),
 roll("Separate the green release",4,2,0,2,{name:"green",label:"booking",mode:"live"}),
 roll("Keep one spare per pair",4,2,0,2,{site:"Hill",mode:"live"}),roll("Retain the active selector",5,2,1,1,{name:"harbor",label:"booking",site:"Hill"}),
 roll("Exercise incident capacity",6,3,0,2,{site:"Bay",mode:"live"}),roll("Return to the stable build",6,1,0,2,{site:"Bay",mode:"live"}),
 roll("Deliver the harbor cluster",6,2,0,2,{name:"harbor",label:"booking",site:"Bay",mode:"live"}))
]
export const containerFinals=[
 small("Package a verified API",pin,install,app,"RUN test -s app",user,port,serve),
 ready("Coordinate a late database",{store:"notes",web:2,volume:"records",worker:true}),
 service("Repair a public endpoint","public","booking",8888),
 roll("Recover the live booking desk",5,1,0,2,{mode:"live",site:"Pier"}),
 normal("Serve a renamed file",dir,"COPY app web",user,port,'CMD ["serve","web"]'),
 small("Exclude build records",port,pin,install,"RUN rm lock",app,user,serve),
 ready("Protect a shared queue",{web:2,worker:true,volume:"bookings",host:8081}),
 configured("Publish site configuration",4,"stage","Pier",8080),
 roll("Restore the harbor release",6,1,0,1,{name:"harbor",label:"booking",mode:"live",site:"Bay"})
]
