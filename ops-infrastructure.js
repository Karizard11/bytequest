function resource(kind,name,size,depends,protect=false){
  const amount=size==="var.size"?"the size input":size
  return [kind+" "+name+" at "+amount+(depends?" depending on "+depends:"")+(protect?" with protection":""),
    'resource "'+kind+'" "'+name+'" { size = '+size+(depends?' depends = "'+depends+'"':"")+(protect?" protect = true":"")+" }"]
}
const web=(n,d,name="web")=>resource("service",name,n,d)
const net=(name="net")=>resource("network",name,1)
const disk=(n,p=false,name="db")=>resource("store",name,n,null,p)
const worker=(n,d,name="queue")=>resource("worker",name,n,d)
const station=(name,n)=>["station module "+name+" using "+(n==="var.size"?"the size input":n),'module "'+name+'" { source = "station" size = '+n+" }"]
function policy(values){
  const attrs=Object.entries(values)
  return ["release policy with "+attrs.map(([k,v])=>k+" set to "+(typeof v==="string"?"the "+v.slice(4)+" input":v)).join(", "),
    'policy "release" { '+attrs.map(([k,v])=>k+" = "+v).join(" ")+" }"]
}
const size="var.size",lock={lock:"var.owner"},team={...lock,revision:"var.revision"},safe={snapshot:true,allow_destroy:true}
const limit=budget=>policy({budget})
function plan(title,...blocks){return [title,"Declare only the following.\n"+blocks.map(b=>"• "+b[0]).join("\n"),blocks.map(b=>b[1]).join("\n")]}
function unit(idea,demo,trace,...rows){return {mode:"infrastructure",idea,sample:demo[2],trace,rows}}
const service=web(2),store=disk(2),base=[net(),web(2,"net")]
export const infrastructureCourse=[
unit("An infrastructure plan compares a desired inventory with live resources. Give each resource a kind, stable name and positive size. This training language borrows block syntax from HCL.",plan("",web(1,null,"kiosk")),"The planner proposes create kiosk with size 1. Names are unique across kinds in this lab. Costs depend on both kind and size.",
 plan("Declare the first service",web(1)),plan("Reserve one network",net()),plan("Register durable data",store),plan("Add a queue worker",worker(1)),
 plan("Separate storage and process",web(1),disk(1)),plan("Name two services",service,web(1,null,"admin")),
 plan("Separate worker sizes",worker(2),worker(1,null,"mail")),plan("Inventory an edge network",net("edge"),web(3)),
 plan("Give stores distinct names",disk(1,false,"audit"),store),plan("Map the first station",net(),service,store,worker(1))),
unit("An input is read with var followed by a dot and a name. The runner supplies a different size in each workspace. Quoted numbers are text and cannot determine capacity.",plan("",web(size)),"The service scales with var.size. Check each scenario to see why replacing it with a literal only works for the first workspace.",
 plan("Use a capacity input",worker(size)),plan("Parameterise a data disk",disk(size)),plan("Leave the network fixed",net(),web(size)),
 plan("Share a single input",web(size),worker(size)),plan("Fix the service size only",web(2),disk(size)),
 plan("Isolate the preview",net("test"),web(size,null,"preview")),plan("Carry a static queue",net(),web(size),worker(1)),
 plan("Use variable storage and compute",net(),disk(size),web(size)),plan("Keep a spare worker",worker(size),worker(1,null,"spare")),
 plan("Build a reusable environment",net(),web(size),worker(size),disk(2))),
unit("The live inventory starts with web and db. An unchanged resource is kept. A service size change updates it in place. A store size change requires replacement in this simulation.",plan("",web(3),store),"The planner updates web and keeps db. Omitting db would request destruction. The plan is a preview and never touches a real account.",
 plan("Keep both resources",service,store),plan("Shrink compute only",web(1),store),plan("Add a consumer",service,store,worker(1)),
 plan("Inspect a replacement",service,disk(4)),plan("Observe an omission",service),plan("Model a renamed service",web(2,null,"api"),store),
 plan("Move to variable compute",web(size),store),plan("Add a protected copy",service,store,disk(2,true,"copy")),
 plan("Spot a kind change",worker(2,null,"web"),store),plan("Scale without replacing data",web(size),store,worker(2))),
unit("Drift means the observed resource differs from the saved record. Inspect saved and live before deciding whether to restore the original intent or describe a manual change.",plan("",service,store),"The saved service size is 2. The live size follows the scenario input. A restore plan changes it back while leaving data alone.",
 plan("Adopt live capacity",web(size),store,net("lan")),plan("Set a lower target",web(1),store,net("edge")),plan("Protect the existing data",service,disk(2,true)),
 plan("Keep an extra worker",web(size),store,worker(1)),plan("Review a missing service",store,worker(1)),
 plan("Record a fixed reserve",web(4),store,worker(2)),plan("Match the temporary team",web(size),store,worker(size)),
 plan("Remove an unmanaged worker",web(3),store),plan("Add protection after drift",web(size),disk(2,true),worker(1)),
 plan("Reconcile the station",service,disk(2,true),worker(size))),
unit("A depends field names a prerequisite. The planner visits prerequisites first, regardless of block order. Renaming a resource also requires changing the references to it.",plan("",...base),"Even if web is written first, the network must be ready before web. A cycle has no valid starting point.",
 plan("Wire the database",store,web(2,"db")),plan("Start workers after storage",disk(1),worker(2,"db")),
 plan("Build a network chain",net(),resource("store","db",2,"net"),web(2,"db")),
 plan("Split two consumers",net(),web(2,"net"),worker(1,"net")),plan("Reference a renamed network",net("lan"),web(size,"lan")),
 plan("Queue after the service",...base,worker(1,"web")),plan("Attach a protected store",disk(2,true),web(size,"db")),
 plan("Use two network segments",net(),net("edge"),web(1,"edge"),worker(1,"net")),
 plan("Replace a dangling dependency",disk(2,false,"ledger"),web(2,"ledger"),worker(1,"ledger")),
 plan("Define the service graph",net(),resource("store","db",2,"net",true),web(size,"db"),worker(2,"db"))),
unit("A station module expands into two resources. Its name prefixes a network called _net and a service called _web. The service depends on that network. Supply a source and size for each instance.",plan("",station("pier",2)),"The planner creates pier_net before pier_web. Each station has a separate resource identity even when two sizes match.",
 plan("Instantiate a test site",station("test",1)),plan("Parameterise the pier",station("pier",size)),
 plan("Build twin stations",station("east",2),station("west",2)),plan("Keep a smaller rehearsal",station("test",1),station("live",size)),
 plan("Attach a consumer",station("bay",2),worker(1,"bay_web")),plan("Share a module network",station("port",3),web(1,"port_net","admin")),
 plan("Keep storage independent",station("pier",size),disk(3,true)),plan("Scale two stations together",station("a",size),station("b",size)),
 plan("Isolate two queues",station("a",1),station("b",2),worker(1,"a_web"),worker(2,"b_web","mail")),
 plan("Deliver the station module",station("test",1),station("live",size),worker(2,"live_web"),disk(2,true))),
unit("The workspace has an owner and a current revision. A release policy must present both before changes are allowed. A stale revision blocks even a correctly locked proposal.",plan("",service,policy(team)),"var.owner supplies the lock name and var.revision selects the latest saved plan. Compare the blockers when either check is missing.",
 plan("Preview without ownership",web(3)),plan("Supply only the lock",service,policy(lock)),plan("Present only the revision",web(2),policy({revision:"var.revision"})),
 plan("Recognise a stale plan",web(3),policy({...lock,revision:1})),plan("Refresh a resize",web(size),policy(team)),
 plan("Review team storage",service,store,policy(team)),plan("Claim a module change",station("test",1),policy(team)),
 plan("Coordinate a dependency",...base,policy(team)),plan("Limit a team plan",web(size),policy({...team,budget:12})),
 plan("Prepare a shared handoff",station("east",size),worker(1,"east_web"),policy(team))),
unit("Store replacement removes the old disk. The lab requires both a snapshot and explicit permission to destroy it. Protected live resources remain blocked regardless of permission.",plan("",disk(4),policy(safe)),"The proposed replacement requests a restore point and acknowledges data removal. Compare the protected workspace. The simulator records a plan only.",
 plan("Keep existing storage with a reader",store,web(1,"db")),plan("Preview a larger store",disk(5)),plan("Request just the snapshot",disk(4),policy({snapshot:true})),
 plan("Identify missing recovery evidence",disk(3),policy({allow_destroy:true})),plan("Rehearse a safe resize",disk(3),policy(safe)),
 plan("Retain the original during migration",store,disk(4,true,"next")),plan("Point a reader to the copy",store,disk(4,true,"next"),web(1,"next")),
 plan("Protect the replacement",disk(4,true),policy(safe)),plan("Check a variable migration",disk(size),policy(safe)),
 plan("Design a storage cutover",disk(5,true,"next"),web(2,"next"),policy(safe))),
unit("Each size unit costs 1 credit for a network, 2 for a worker, 3 for a service and 4 for a store. The release budget is a hard ceiling. A plan equal to the ceiling is allowed.",plan("",web(3),limit(8)),"Three service units cost 9 credits. A budget of 8 blocks this plan even when the dependencies are valid.",
 plan("Test an exact boundary",service,limit(6)),plan("Price a store",store,limit(7)),plan("Budget a network",...base,limit(7)),
 plan("Guard a variable service",web(size),limit(10)),plan("Include the worker cost",service,worker(2),limit(10)),
 plan("Count module resources",station("east",3),limit(10)),plan("Include shared data",station("east",size),store,limit(18)),
 plan("Check a protected store",disk(3,true),worker(1,"db"),limit(14)),
 plan("Compare twin footprints",station("test",1),station("live",size),limit(17)),
 plan("Bound a complete proposal",station("live",size),disk(2,true),worker(1,"live_web"),limit(23))),
unit("A partly applied plan can leave only some resources present. Declare the complete target again, inspect drift and use current workspace metadata. A second plan against the completed target should contain only keep actions.",plan("",...base,store,policy({...team,budget:18})),"The existing network is reused. The service is attached to it and the existing store remains. The lock, revision and budget are evaluated together.",
 plan("Resume a partial setup",...base,store,policy(team)),plan("Scale the missing service",net(),web(size,"net"),store,policy(team)),
 plan("Guard resumed data",...base,disk(2,true),policy(team)),plan("Budget the resumed graph",net(),web(size,"net"),store,policy({...team,budget:20})),
 plan("Add a consumer after recovery",...base,store,worker(1,"db"),policy(team)),plan("Rehearse a store replacement",...base,disk(4),policy({...team,...safe})),
 plan("Reject an expensive migration",...base,disk(5,true),policy({...team,...safe,budget:20})),
 plan("Keep the spare environment",...base,store,station("test",1),policy({...team,budget:22})),
 plan("Expand only the worker",...base,store,worker(size,"web"),policy({...team,budget:24})),
 plan("Deliver a repeatable environment",net(),web(size,"net"),disk(2,true),worker(1,"web"),policy({...team,budget:26})))
]
export const infrastructureFinals=[
 plan("Separate two application identities",web(1,null,"north"),web(size,null,"south"),worker(1)),
 plan("Inspect live data before repair",web(size),disk(2,true),worker(2)),
 plan("Restore a team workspace",station("yard",size),worker(2,"yard_web"),policy(team)),
 plan("Reconcile an interrupted migration",net(),web(3,"net"),disk(3,true),policy({...team,...safe,budget:24})),
 plan("Inventory both stations",web(size,null,"pier"),web(1,null,"bay"),disk(1,true)),
 plan("Reconcile a drifted inventory",web(size),store,worker(1),net()),
 plan("Connect two station modules",station("main",size),station("spare",1),worker(1,"main_web")),
 plan("Migrate with a restore point",disk(6,true),web(1,"db"),policy(safe)),
 plan("Hand off the reviewed environment",net(),web(size,"net"),disk(3,true),worker(2,"web"),policy({...team,...safe,budget:32}))
]
