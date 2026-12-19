// ByteQuest's teaching dialect. Examples and solutions use ordinary YAML.
function job(name,run,goal,needs="",options={}){
  const after=needs?" after "+needs.replaceAll(","," and "):""
  return {name,goal:name+after+" — "+goal+".",fields:{...(needs?{needs:needs.split(",")} :{}),...options,...(run?{run}:{})}}
}
function flow(title,...jobs){
  const answer="jobs:\n"+jobs.map(({name,fields})=>"  "+name+":\n"+Object.entries(fields).filter(([,v])=>v!==undefined).map(([k,v])=>"    "+k+": "+JSON.stringify(v)).join("\n")).join("\n")
  return [title,jobs.map(x=>x.goal).join("\n"),answer]
}
function chapter(idea,demo,trace,...rows){return {mode:"pipeline",idea,sample:demo[2],trace,rows}}
const show=(name,v,needs)=>job(name,'echo "$'+v+'"',"print the value of "+v,needs)
const read=(name,file,needs)=>job(name,"cat "+file,"print "+file,needs)
const say=(name,msg,needs,when="success")=>job(name,"echo "+msg,"print "+msg+(when==="always"?" even after a failure":when==="failure"?" only on failure":""),needs,{when})
const gate=(name,key,target="pass",needs)=>job(name,'test "$'+key+'" = '+target,"pass only when "+key+" equals "+target,needs)
const pack=(name="build",needs)=>job(name,"cat source lock > bundle","upload a file containing source then lock",needs,{upload:"bundle"})
const take=(name,from,after=from)=>job(name,"cat artifact","download from "+from+" and print artifact",after,{download:from})
const publish=(name,deploy,after="build",traffic)=>job(name,"","deploy the build download to "+deploy+(traffic?" at "+traffic+"% traffic":""),after,{download:"build",deploy,traffic})
const cache=(name,needs)=>job(name,'if [ ! -s deps ]; then cp lock deps; fi\ncat deps',"cache by lock, copy lock to deps on a miss and print deps",needs,{cache:"lock"})
const result=(name,deps)=>job(name,'echo "$RESULT"',"always print RESULT",deps,{when:"always"})
const back=(deps)=>job("recover","","restore the stable release only on failure",deps,{when:"failure",rollback:true})
const monitor=(limit,needs="pilot")=>job("watch",'test "$ERRORS" -le '+limit,"pass if ERRORS is at most "+limit,needs)
const src=read("read","source"),rev=show("identify","REV"),lock=read("pin","lock")
const build=pack(),unit=gate("test","TEST"),lint=gate("lint","LINT"),approval=gate("approve","APPROVED","yes")
const stage=publish("stage","staging"),smoke=gate("smoke","SMOKE","pass","stage"),legacy=gate("legacy","LEGACY","pass","stage")
const pilot=(n,needs)=>publish("pilot","canary",needs,n)
const live=after=>publish("release","production","build,"+after)
const direct=publish("release","production"),probe=gate("probe","SMOKE","pass","release")
const verify=take("inspect","build"),prepared=cache("prepare")
const combined=pack("build","test,lint"),rehearsal=[build,stage,smoke],incident=[build,direct,probe]
const safe=[...rehearsal,pilot(10,"build,smoke"),monitor(2),live("watch")]
export {job,flow,show,read,say,gate,pack,take,publish,cache,result,back,monitor}
export const pipelines=[
chapter("A workflow is a YAML mapping. Indent each job under jobs and its shell command under run. A job without needs can start immediately.",flow("",say("hello","Ready")),"The job called hello writes Ready to its log. Indent with spaces. Double quotes around a variable preserve spaces in its value.",
 flow("Read the revision",rev),flow("Print the timetable",src),flow("Inspect the dependency pin",lock),flow("Name the region",show("locate","REGION")),
 flow("Separate independent checks",rev,src),flow("Follow an edit",rev,read("read","source","identify")),
 flow("Wait for both inputs",src,lock,say("finish","Ready","read,pin")),flow("Record the handoff",lock,show("record","REV","pin")),
 flow("Trace the delivery path",src,show("target","REGION","read"),say("finish","Sent","target")),
 flow("Publish a delivery map",rev,lock,read("review","source","identify,pin"),say("finish","Ready","review"))),
chapter("Each job starts with fresh files. Redirect output into a file with >. Name it in upload to let another job download those exact bytes as artifact.",flow("",job("save","cp source copy","", "",{upload:"copy"}),take("view","save")),"The save job publishes copy. The view job declares both needs and download. Local files alone never cross a job boundary.",
 flow("Archive the input",job("archive","cp source raw","upload an exact copy of source","",{upload:"raw"})),
 flow("Save a build stamp",job("stamp",'echo "$REV" > rev',"upload a line containing REV","",{upload:"rev"})),
 flow("Include the lock",build),flow("Reproduce from a pin",lock,pack("build","pin")),
 flow("Read a downloaded build",build,verify),flow("Check the candidate exists",build,job("test","test -s artifact","download from build and require a nonempty artifact","build",{download:"build"})),
 flow("Compare input and output",src,build,take("check","build","read,build")),flow("Keep two independent packages",build,pack("backup")),
 flow("Attach the revision",rev,pack("build","identify"),verify),flow("Produce a reproducible package",rev,lock,pack("build","pin,identify"),take("confirm","build"))),
chapter("A shell command returns zero on success. A failed test blocks dependent jobs. A separate job can still run when it has no dependency on that test.",flow("",gate("check","TEST"),say("ok","Green","check")),"The second job prints Green only if TEST equals pass. A red test can be the correct result for a broken change.",
 flow("Run one test",unit),flow("Check formatting",lint),flow("Run checks independently",lint,unit),flow("Stop before packaging",unit,pack("build","test")),
 flow("Test after lint",lint,gate("test","TEST","pass","lint")),flow("Report a passed test",unit,say("report","Passed","test")),
 flow("Check the compiled files",build,gate("test","TEST","pass","build")),flow("Keep provenance visible",rev,unit,pack("build","identify,test")),
 flow("Require both checks",unit,lint,combined),flow("Deliver the first pipeline",unit,lint,combined,take("show","build"))),
chapter("Use a list of dependencies for a join. By default all must pass. Set when to failure for a direct failure or always for a report that must run even after a skip.",flow("",unit,say("notify","Broken","test","failure")),"The test fails when TEST differs from pass. The notify job runs only on that failure. RESULT summarises the immediate dependencies.",
 flow("Flag a lint failure",lint,say("alert","Style","lint","failure")),flow("Keep a test report",unit,result("report","test")),
 flow("Check both platforms",unit,gate("legacy","LEGACY")),flow("Require authorisation",approval,pack("build","approve")),
 flow("Record combined status",unit,lint,result("audit","test,lint")),flow("Protect the build",approval,unit,pack("build","test,approve")),
 flow("Emit a failure report",unit,lint,say("alert","Blocked","test,lint","failure")),flow("See a skipped job",unit,pack("build","test"),result("audit","build")),
 flow("Retain an audit line",unit,approval,say("audit","Checked","test,approve","always")),
 flow("Build a release gate",lint,unit,approval,pack("build","lint,test,approve"),result("report","lint,test,approve"))),
chapter("The lab restores deps only when cached bytes match the named key file. A miss needs a fresh copy. Treat the cache as an optimisation and the artifact as the release record.",flow("",cache("install")),"The first run has a warm cache. A stale lock or empty cache leaves deps absent. test -s checks for nonempty data and cp installs it when missing.",
 flow("Read the warm path",cache("restore")),flow("Prepare before tests",prepared,gate("test","TEST","pass","prepare")),
 flow("Pin before installing",lock,cache("install","pin")),flow("Separate cache and package",prepared,pack("build","prepare")),
 flow("Print the installed version",rev,cache("restore","identify")),flow("Test a cached build",prepared,pack("build","prepare"),verify),
 flow("Skip invalid dependencies",lint,cache("install","lint")),flow("Report setup results",unit,cache("prepare","test"),result("report","prepare")),
 flow("Wait for tests and setup",prepared,unit,pack("build","prepare,test")),flow("Seal the release candidate",prepared,lint,unit,pack("build","prepare,test,lint"),verify)),
chapter("A deployment takes an uploaded artifact through download. Add the producing job to needs even when another job also gates promotion.",flow("",build,publish("preview","staging")),"Preview downloads build and sends its unchanged bytes to staging. Production keeps the previous release.",
 flow("Deploy a staging copy",build,stage),flow("Inspect before deployment",build,verify,publish("stage","staging","build,inspect")),
 flow("Guard a missing region",job("config",'test -n "$REGION"',"require a nonempty REGION"),build,publish("stage","staging","build,config")),
 flow("Gate staging on tests",unit,pack("build","test"),stage),flow("Audit staging",build,stage,result("audit","stage")),
 flow("Require a sign-off",approval,build,publish("stage","staging","approve,build")),flow("Identify the staged revision",build,stage,show("record","REV","stage")),
 flow("Show staging contents",build,stage,take("show","build","build,stage")),flow("Catch a rejected approval",approval,say("warn","Pending","approve","failure"),build,publish("stage","staging","approve,build")),
 flow("Rehearse a verified deploy",unit,lint,combined,verify,publish("stage","staging","inspect,build"),result("report","stage"))),
chapter("A successful deployment tells you the platform accepted a package. Run a smoke test to see whether a basic passenger request succeeds, then check older clients separately.",flow("",...rehearsal),"The smoke job reads SMOKE after staging. Its exit code controls later work. An independent LEGACY check can detect a compatibility break.",
 flow("Test the old client",build,stage,legacy),flow("Warn on smoke failure",...rehearsal,say("warn","Down","smoke","failure")),
 flow("Probe both clients",...rehearsal,legacy),flow("Report rehearsal status",...rehearsal,result("report","smoke")),
 flow("Block incompatible changes",...rehearsal,legacy,say("pass","Safe","legacy,smoke")),flow("Sequence the probes",...rehearsal,gate("legacy","LEGACY","pass","smoke")),
 flow("Inspect after smoke",...rehearsal,take("show","build","build,smoke")),flow("Page on either failure",...rehearsal,legacy,say("page","Check","smoke,legacy","failure")),
 flow("Require staged approval",...rehearsal,gate("approve","APPROVED","yes","smoke")),flow("Hand off a staging rehearsal",...rehearsal,legacy,result("report","legacy,smoke"),say("ready","Go","legacy,smoke"))),
chapter("A canary serves only a small share of traffic. Compare the observed error count with a limit before sending the same package to all users.",flow("",build,pilot(5),monitor(3)),"Five percent of traffic sees the candidate. The watch job uses -le, so exactly three errors still pass. The production label stays unchanged.",
 flow("Start with one percent",build,pilot(1)),flow("Expose a tenth",build,pilot(10)),flow("Measure the pilot",build,pilot(10),monitor(2)),
 flow("Demand zero errors",build,pilot(5),monitor(0)),flow("Pause on a warning",build,pilot(10),monitor(1),say("pause","Hold","watch","failure")),
 flow("Promote after observation",build,pilot(5),monitor(2),live("watch")),flow("Canary after staging",...rehearsal,pilot(10,"build,smoke")),
 flow("Tie rollout to approval",build,approval,pilot(5,"build,approve"),monitor(1)),flow("Report the observed gate",build,pilot(20),monitor(2),result("report","watch")),
 flow("Control a rollout",...safe)),
chapter("A rollback restores the previous stable release. Run recovery only for the direct failing job. Keep an always-run record so success, failure and skips remain distinguishable.",flow("",...incident,back("probe")),"Here the new release is live before the probe. A failed probe restores stable. When the probe passes, recover is skipped.",
 flow("Observe a live release",build,direct,show("observe","LIVE","release")),flow("Test production",...incident),
 flow("Stop a failing pilot",build,pilot(5),monitor(1),back("watch")),flow("Record the failed probe",...incident,result("audit","probe")),
 flow("Name the restored version",...incident,back("probe"),show("confirm","LIVE","recover")),
 flow("Keep an incident trail",...incident,say("page","Incident","probe","failure"),back("probe")),
 flow("Prevent an untested release",unit,pack("build","test"),direct,probe,back("probe")),
 flow("Recover an incompatible client",build,direct,gate("old","LEGACY","pass","release"),back("old")),
 flow("Restore on either failure",...incident,gate("old","LEGACY","pass","release"),back("probe,old")),
 flow("Complete an incident review",...incident,back("probe"),show("confirm","LIVE","recover"),result("report","probe"))),
chapter("A release combines independent checks, one traceable package, a rehearsal, controlled exposure and recovery. Trace the dependency edges from the first failed step.",flow("",...safe,back("watch")),"The production job depends directly on build for bytes and watch for approval. Failed staging skips the pilot. A failing watch instead triggers recovery.",
 flow("Package the approved revision",approval,rev,pack("build","approve,identify"),stage),
 flow("Promote a rehearsed package",...rehearsal,live("smoke")),flow("Include legacy clients",...rehearsal,legacy,live("smoke,legacy")),
 flow("Prepare and deploy",prepared,pack("build","prepare"),stage,smoke),flow("Test before exposing traffic",unit,pack("build","test"),stage,smoke,pilot(5,"build,smoke")),
 flow("Count production errors",...rehearsal,live("smoke"),monitor(2,"release"),back("watch")),
 flow("Restrict pilot traffic",...rehearsal,pilot(2,"build,smoke"),monitor(1),live("watch")),
 flow("Recover and verify",...safe,back("watch"),show("confirm","LIVE","recover")),
 flow("Audit a canary decision",...safe,result("report","watch")),
 flow("Launch the island timetable",unit,lint,combined,stage,smoke,pilot(10,"build,smoke"),monitor(2),live("watch"),back("watch"),result("report","watch")))
]
export const pipelineFinals=[
 flow("Recover missing evidence",rev,unit,pack("build","test,identify"),verify),
 flow("Stage only approved code",approval,lint,pack("build","approve,lint"),stage,smoke),
 flow("Contain the pilot",build,pilot(8),monitor(2),back("watch"),result("report","watch")),
 flow("Restore the timetable",...rehearsal,live("smoke"),gate("probe","LEGACY","pass","release"),back("probe"),show("confirm","LIVE","recover")),
 flow("Trace a reproducible build",rev,prepared,pack("build","identify,prepare"),take("evidence","build")),
 flow("Reject a broken candidate",unit,lint,combined,say("alert","Rejected","lint,test","failure"),result("audit","lint,test")),
 flow("Verify the promoted bytes",...rehearsal,verify,publish("preview","staging","inspect,build"),take("evidence","build","preview,build")),
 flow("Protect first passengers",...rehearsal,pilot(4,"build,smoke"),monitor(1),live("watch"),back("watch")),
 flow("Close a release incident",...safe,probe,back("probe"),show("record","LIVE","recover"),result("audit","probe"))
]
