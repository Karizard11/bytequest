import {rows} from "./series-lab"

// A final reporting job must survive a failed or skipped predecessor.
// Use actual fixture values so printing a literal sample cannot pass.
const handoffs=rows(`identify~finish~REV~The finish job is skipped. Does the handoff still run?~Yes~Only on success~Only when REV is empty~An always job can report a skipped dependency.
pin~confirm~REGION~A dependency fails and the other passes. Which RESULT is printed?~failed~passed~skipped~One direct failure takes priority over a successful dependency.
test~show~REV~The tests fail and the display job is skipped. What is RESULT?~failed~skipped~passed~A direct failure outranks a skipped job.
approve~report~REGION~Both direct dependencies pass even though another job failed earlier. What is RESULT?~passed~failed~skipped~The lab summarizes only the direct dependencies of this job.
prepare~inspect~REV~Preparation passes but inspection is skipped. What is RESULT?~skipped~failed~passed~Without a direct failure, any skipped dependency marks the combined result skipped.
stage~report~LIVE~The stage job fails. Can a successful reporting job turn that earlier failure into a pass?~No~Yes~Only after a rerun of handoff~Each job retains its own exit status. A later report merely records it.
smoke~ready~REV~Smoke passes and ready fails. What is RESULT?~failed~passed~skipped~A failure in either direct dependency is enough.
pilot~release~LIVE~The pilot deploys but production is skipped. Which value does LIVE describe?~Current production~The pilot artifact~The job name~A canary alone does not replace the live production release.
recover~report~LIVE~A successful rollback restored the previous production version. Which version should the handoff describe?~The restored version~The failed version~The next build~LIVE is read after the recovery dependency finishes.
release~report~REV~The reporting job succeeds after release fails. What RESULT should the new handoff print?~failed~passed~skipped~The report did not erase the failure of its sibling.
trigger~done~REV~A trigger fails and its dependants are skipped. What does this handoff see?~failed~passed~skipped~The trigger is a direct dependency, so its failure remains visible.
runner~inspect~REGION~The region variable is empty. Does echoing it make an otherwise healthy handoff fail?~No~Yes~Only if inspect passed~An empty string is valid output. The print command can still succeed.
checkout~review~REV~The review is skipped but checkout passes. What is RESULT?~skipped~failed~passed~An unmet dependency can skip a step without the step itself failing.
unit~report~REGION~A failing unit job is followed by a passing report. What should the handoff record?~failed~passed~unknown~The handoff waits for both and sees the unit failure.
pin~inspect~REV~A cache hit and both passing jobs give what RESULT?~passed~hit~cached~A cache outcome is separate from a job status.
approval~ship~LIVE~Approval is denied. If production stays unchanged, what should LIVE show?~The earlier release~The staged artifact~An empty file~Only a successful production action can change the production value.
compat~notify~REV~Compatibility fails but notification succeeds. What RESULT should appear?~failed~passed~skipped~Both are direct dependencies. Success on notification cannot hide the compatibility failure.
probe~ship~LIVE~A staging probe fails. Should a handoff with when always skip itself?~No~Yes~Only on a failed probe~The report is useful even when the deployment cannot proceed.
probe~recover~LIVE~The probe fails and recovery succeeds. Which RESULT is printed?~failed~passed~skipped~The original probe is a direct dependency. Its failure still counts after recovery.
watch~ship~REV~The watcher passes and shipping is skipped. What RESULT is recorded?~skipped~passed~failed~A skipped direct dependency changes the aggregate even though nothing failed.`)

function pipeline(id,j,t){
 const [a,b,key,...edge]=handoffs[j+(id==="studio13"?10:0)]
 const topic=t.topic+"\nAdd a final job named handoff. Give it exactly two direct needs in order, "+a+" and "+b+". Run even when one fails or is skipped. Print RESULT and "+key+" separated by a single space. Preserve any line breaks inside the value. Use the supplied environment variables. In this lab direct failures take priority over skips, then success."
 const command='echo "$RESULT" "$'+key+'"'
 const answer=t.answer+'\n  handoff:\n    needs: '+JSON.stringify([a,b])+'\n    when: always\n    run: '+JSON.stringify(command)
 return {topic,answer,edge,hint:"A job can run even when its dependencies did not succeed. Read RESULT at runtime and distinguish the live version from the revision being built."}
}

const capacity=rows(`network~dock~2~net~A network costs one per size unit. What is the cost of this extra network?~2~1~4~Multiply the fixed size by one.
worker~loader~var.size~web~The size input becomes five. A worker costs two per unit. How much does loader cost?~10~5~2~Resolve the variable before computing the cost.
service~status~1~db~Which resource must be ready before status?~db~queue~No dependency~Follow the explicit dependency even if the blocks appear in another order.
worker~audit~2~db~A worker costs two credits per unit. How many extra credits are requested?~4~2~8~The audit worker has size two. Multiply by the worker rate.
worker~notify~1~web~The service web already depends on db. Which one must come first in the dependency chain for notify?~db~web~notify~A dependency of a dependency must also be ready.
service~preview~var.size~test_net~Which resource supplies the network for preview?~test_net~live_net~live_web~The module name prefixes its generated network.
worker~exporter~1~east_web~Does adding a worker let a stale revision skip the lock checks?~No~Yes~Only for an empty plan~Workspace policies still apply to the entire proposal.
service~reader~2~next~The replacement store must exist before which new service?~reader~next~queue~The new read service names next as its dependency.
worker~monitor~2~live_web~The old plan costs 20 credits. This worker costs two per size unit. Is the budget of 23 exceeded?~Yes, the total is 24~No, the total is 22~No, the total stays 20~Add the cost of both worker units before checking the policy.
worker~backup~var.size~db~The size input is 3. How much does backup add at two credits per unit?~6~3~0~A variable size is resolved for each plan. Protection does not waive the worker cost.`)
function infrastructure(j,t){
 const [kind,name,size,depends,...edge]=capacity[j]
 const topic=t.topic.replace("Declare only the following.","Start with these declarations.")+"\nAdd exactly one more "+kind+" named "+name+" at "+(size==="var.size"?"the size input":size)+" depending on "+depends+". Keep existing policy limits unchanged and inspect the resulting cost."
 const answer=t.answer+'\nresource "'+kind+'" "'+name+'" { size = '+size+' depends = "'+depends+'" }'
 return {topic,answer,edge,hint:"A dependency is a resource name. Resolve a supplied size on each run, then check the plan and its budget."}
}

const incidents=rows(`requests | where service = api | bad~the number of API requests that were not OK~The API has two OK, one partial and one error. How many are bad?~2~1~4~Both partial and error count against availability.
requests | where service = db | count~the total number of database requests~Three API rows and two database rows arrive. What count should the last query return?~2~3~5~Filter the service before counting.
requests | where service = api | max~the largest API latency~API latencies are 80 and 210. The database reaches 500. What peak belongs to the API?~210~500~80~Keep the database observation outside this service report.
requests | where service = db | p50~the database p50 latency~Sorted database latencies are 10, 20, 50 and 100. Which is the nearest-rank p50?~20~35~50~The ceiling of half of four gives the second observation.
requests | where service = api | slo 90~the API error budget at a 90 percent target~With 20 API requests and 3 bad, how many errors remain in the budget?~-1~2~1~Two are allowed. Three have already occurred.
page 3 2~the first page after two consecutive windows with at least three errors each~For windows [3,1,3,4], which one-based window first triggers this page?~4~3~1~The dip to one resets the streak.
capacity 5 2~capacity with five workers and two unavailable~Each worker handles 30 and demand is 100. What is spare capacity?~-10~50~10~Three workers provide ninety, ten short of demand.
requests | where service = api | latest~the latest recorded API status by timestamp~An OK at time 9 precedes an error at time 4 in the file. Which status is latest?~ok~error~unknown~Use the largest timestamp regardless of file order.
requests | where service = db | availability~database availability as a percentage~Three of four database requests succeed. What is availability?~75~25~3~Divide good requests by the total for that service and multiply by a hundred.
requests | where time >= 5 | count~the number of requests at time five or later~The times are 4, 5, 6 and 8. How many observations are included?~3~2~4~The threshold includes time five itself.`)
function reliability(j,t){
 const [line,goal,...edge]=incidents[j]
 const topic=t.topic+"\nAfter the existing steps, add one line reporting "+goal+". Use the supplied scenario data."
 return {topic,answer:t.answer+"\n"+line,edge,hint:"Keep the earlier results in order. Apply any service or time filter before computing the new metric."}
}

const releases=rows(`What does a nonempty-file test do when the copied app is empty?~Stops the build~Starts the app~Switches users~The shell test returns a failing exit status before the image is ready.
Only the app changes. Which file can the earlier dependency layer still reuse?~deps~app~Neither~Dependency installation runs before the changed application is copied.
Does documenting the port earlier make an empty file pass the build check?~No~Yes~Only for port 8080~EXPOSE describes a port. It cannot change file contents.
A client runs on the host. Which port should it use for the API?~9080~8080~8090~The first port in the mapping belongs to the host.
Which service needs the new SITE variable?~api~queue~db~Each service has a separate environment even when it shares dependencies.
All five replicas pass readiness. How many are serving?~5~4~3~Healthy replicas can all receive traffic.
The Service listens on 9090. Which port receives traffic inside each selected pod?~8080~9090~8090~The targetPort is the destination inside the pod.
Which SITE does a newly started web:3 container read?~Hill~Bay~The image tag~Updating a tag does not replace the explicitly configured environment.
With seven desired and a surge of two, what is the maximum total during a normal rollout?~9~7~5~Surge permits additional pods above the desired count.
None of the replacement pods is ready. How many old pods does this lab retain?~7~5~9~A zero unavailability limit protects the whole desired count until the replacements pass.`)
function packaging(j,t){
 let {answer,topic}=t
 if(j<3){
  topic=topic.replace("copy app under its own name","copy app under its own name, test that app is nonempty with test -s during the build, set SITE to Bay")
  topic+=" A fourth build supplies an empty app. Stop that build at the check."
  answer=answer.replace("COPY app .","COPY app .\nRUN test -s app\nENV SITE=Bay")
 }else if(j<5){
  topic=topic.replace(/Map host \d+/,"Map host 9080").replace("Set MODE to live.","Set MODE to live and SITE to East on api.")
  answer=answer.replace(/\d+:8080/,"9080:8080").replace("MODE: live","MODE: live, SITE: East")
 }else if(j===6){
  topic=topic.replace("port 8090","port 9090")
  answer=answer.replace("port: 8090","port: 9090")
 }else{
  const count=j<8?5:7
  topic=topic.replace(/\d+ replica\(s\)/,count+" replicas").replace("web:2","web:3")
  answer=answer.replace(/replicas: \d+/,"replicas: "+count).replace("web:2","web:3")
 }
 const hint=j<3?"Check the file in a RUN layer after copying it. Give each environment variable its own layer.":j<5?"Read host and container ports from left to right. Put the two variables in the API environment.":j===6?"The Service port faces clients. The target port must still match the application.":"Set the desired count on the Deployment and the version in its pod template. Check both a healthy and a paused rollout."
 return {topic,answer,hint,edge:releases[j]}
}

export function operationRevision(id,j,t){
 if(!t.spec.ops)return null
 const row=id==="containers"?packaging(j,t):id==="sre"?reliability(j,t):id==="iac"?infrastructure(j,t):pipeline(id,j,t)
 const ops={...t.spec.ops,answer:row.answer}
 if(ops.mode==="docker"){
  const base=ops.fixtures[0]
  ops.fixtures=[...ops.fixtures,{...base,files:{...base.files,app:""},changed:["app"],emptyApp:true}]
 }
 return {...row,spec:{ops}}
}
