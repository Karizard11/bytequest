// Each line describes two independent preparations and the action that
// depends on the first, then a joint acceptance check. No shell commands are run.
const playbooks={}
function add(id,source){
 const rows=source.trim().split('\n').map(line=>line.split('|'))
 if(rows.length!==10||rows.some(x=>x.length!==5))throw Error(id+' incomplete runbook')
 playbooks[id]=rows
}
add('linux',`
Locate the station files|record the working directory|resolve the relative path|list the expected file names from the brief|compare names at that location
Check a report pipeline|capture the example output|filter the captured lines|write the expected match count|compare the count with the filtered result
Test a missing setting|start a fresh test session|inspect its default launch settings|record the documented default|compare observed and documented values
Diagnose a stalled job|identify the simulated job ID|read the status of that ID|find the expected duration in the runbook|report whether this job is late
Verify an argument|prepare a sample filename containing spaces|run the report with that name|write the expected report heading|check output against that heading
Check an error summary|choose a sample log|group errors in that log|read the alert threshold from policy|flag groups over the threshold
Rehearse a scheduled job|list the required environment settings|run the job with those settings|locate the schedule agreement|compare the finish time with its deadline
Investigate a failed health report|locate the service log|read the latest entry in that log|obtain a separate sample request result|compare the request with the logged failure
Test a restore|select the practice archive|restore it in a scratch folder|retrieve the trusted file manifest|compare restored files with the manifest
Approve a daily report|capture a sample run|inspect the captured exit status|list the files required by the recipient|confirm success and all required outputs
`)
add('gitops101',`
Record an initial change|review the changed text|stage the reviewed lines|prepare the change description|create a snapshot with the description
Separate two changes|identify the relevant lines|select those lines for the staged change|write the expected scope|compare the staged diff with the scope
Plan parallel work|choose a base revision|create a feature branch at that revision|record the owner of the second feature|share the branch name with that owner
Synchronise a pair|fetch the shared history|inspect the fetched branch tip|record the current local tip|compare the two tips
Submit a change for review|run the proposed checks|record the observed results|describe the intended behaviour|submit the description with evidence
Resolve competing edits|identify both changed entries|construct the combined manifest|collect the two contributors’ requirements|check the combined manifest against both
Review an integration|build the merged result|run the combined feature test|retrieve the release criteria|compare test results with the criteria
Reverse a shared mistake|locate the faulty change|prepare a reversing change|define the expected old behaviour|test that the reversal restores it
Backport a fix|select the maintenance base|apply the proposed fix there|prepare a reproduction of the reported bug|run the reproduction against the patched base
Publish a joint release|identify the agreed revision|generate release notes for that revision|collect contributor approvals|publish the approved notes with the revision
`)
add('devops',`
Map a delivery|identify the source revision|trace it to a build artifact|list the user acceptance criteria|check the artifact against those criteria
Reproduce a build|check out the locked revision|build that checkout in a clean environment|retrieve the expected checksum|compare the artifact checksum
Interpret a CI result|trigger a practice build|inspect that run’s failing step|locate the team contact list|send the failure details to the correct simulated owner
Set a quality gate|run the test suite|count failures in the result|read the permitted failure count|decide whether the build may proceed
Identify a release candidate|build a candidate|record its digest|fetch the approved revision list|link the digest to an approved revision
Validate staging|deploy the candidate to staging|exercise a staging request|retrieve the expected response|compare the staged response
Rehearse rollback|record the last working revision|restore that revision in the simulator|prepare a known-good request|check the restored service with the request
Evaluate a pilot|begin the pilot|measure pilot failures|read the previous release baseline|compare pilot failures with the baseline
Review a regression|collect deployment timestamps|map revisions onto the timeline|collect incident timestamps|compare the timelines without assuming cause
Release a timetable|select a candidate timetable|generate its staging preview|obtain the approved timetable|verify departures before promotion
`)
add('containers',`
Explain a running instance|select an image|create a practice container from it|retrieve the expected service name|identify the running instance by name
Validate an image|choose the build context|build from the selected context|obtain the expected start command|check that the image has that command
Compare image sizes|build the smaller candidate|measure the new image|retrieve the baseline size|compute the difference
Test note persistence|save a note on the practice volume|replace the writing container|fetch the original note text from the test case|compare the surviving note with the original
Rehearse a stack|resolve the stack configuration|start the resolved services|list expected endpoints|compare running endpoints with the list
Verify a replica plan|apply a desired count|inspect ready replicas after the change|find the minimum required count|compare the ready count with the minimum
Diagnose service discovery|identify the service name|look up that name in the simulation|retrieve the intended service address|compare the lookup with the address
Review runtime settings|load a practice configuration|start the app with that configuration|read the required public setting|check the effective value in the running app
Observe a rolling update|start the simulated rollout|record the lowest ready count during rollout|retrieve the availability target|compare the minimum with the target
Verify the booking stack|start the practice stack|submit a sample reservation|obtain the expected confirmation|check the response against the confirmation
`)
add('iac',`
Create a resource inventory|select the environment|enumerate resources in it|read the intended resource list|compare observed and intended resources
Preview an environment|choose the variable set|produce the plan using those variables|obtain the approved resource budget|compare planned counts with the budget
Review a proposed change|select the proposed configuration|generate its resource diff|find the requested change ticket|compare the diff with the ticket
Investigate drift|capture a simulated environment snapshot|extract the current setting|read the setting in version control|compare the two values
Map a dependency|identify a service resource|trace its network reference|retrieve the approved network ID|check the reference against that ID
Verify a reusable module|choose test inputs|instantiate the module in a sandbox|read the output contract|check the instance against the contract
Inspect a team workspace|select a practice workspace|inspect its state location|retrieve the team’s environment map|confirm that the state belongs to the selected team
Rehearse a storage migration|copy sample records|count the destination records|obtain the source count independently|compare the counts before deeper verification
Check a policy|generate a sample plan|identify proposed replacements|obtain the protected resource list|flag protected replacements
Review repeatability|apply a plan in the simulator|plan again with identical inputs|write the expected no-change result|compare the second plan with that expectation
`)
add('sre',`
Establish a baseline|choose a measurement window|count successful requests in that window|read the objective from the agreement|compare observed success against the objective
Investigate missing requests|capture sample logs|extract unique request IDs|retrieve the independent request list|compare the IDs across sources
Inspect the slow tail|collect sample durations|sort the sample by duration|read the percentile target|locate the target in the sorted sample
Localise a delay|select the slow booking trace|find its longest operation|retrieve a normal trace|compare that operation with a normal booking
Review error budget use|count eligible requests|calculate permitted failures from that count|obtain the actual failure count|compute the remaining allowance
Route an alert|identify the affected service|look up its on-call owner|record the visible customer impact|prepare a handoff for that owner
Measure headroom|run a simulated load rehearsal|record the largest stable throughput|read the forecast peak|compare stable throughput with forecast demand
Check a mitigation|apply a simulated mitigation|measure post-change errors|obtain the pre-incident baseline|compare recovery with the baseline
Verify an incident timeline|retrieve event timestamps|order events by time|collect responder observations|check the timeline against the observations
Close the incident|identify the affected user path|test that path after recovery|retrieve the incident closure criteria|verify the result against those criteria
`)

export function operations(c,j){
 const [title,...steps]=playbooks[c.id][j]
 const order=['CBDA','DACB','BADC','ACDB','DBAC','BDCA','CADB','DCAB','ABDC','CDAB'][(c.ci+j)%10]
 const code=i=>order[i]
 const listing=steps.map((s,i)=>code(i)+' · '+s).sort().join('\n')
 const task='Arrange all four steps. Enter their letters in order, one per step. Any order that respects the dependencies is valid.'
 const rules=code(1)+' needs '+code(0)+'. '+code(3)+' needs both '+code(1)+' and '+code(2)+'.'
 const guide={title,idea:'A dependency means one step needs something another step produces. Independent steps can happen in either order.',
  sample:'Read a timetable → find the last departure\nCheck the clock → note the current time',
  trace:'You can check the clock first or read the timetable first. You need both times before deciding whether the last trip has left.',
  changes:[['Apply the idea',listing,'To '+steps[1]+', you must first '+steps[0]+'. You can '+steps[2]+' independently. Use both results for the final check.']]}
 function evaluate(s){
  const seq=Array.from(s.toUpperCase().replace(/[\s,→>-]/g,''))
  const done=new Set(),lines=[]
  let error=''
  for(const letter of seq){
   const i=order.indexOf(letter)
   if(i<0||done.has(i)){error='Use A, B, C and D once each.';break}
   const needs=[[],[0],[],[1,2]][i].find(n=>!done.has(n))
   if(needs!==undefined){error='Before you '+steps[i]+', first '+steps[needs]+'.';break}
   lines.push(letter+' ✓ '+steps[i])
   done.add(i)
  }
  if(!error&&done.size<4)error='Your plan still needs '+steps.map((_,i)=>i).filter(i=>!done.has(i)).map(code).join(', ')+'.'
  return {ok:!error,error,preview:[...lines,error].join('\n'),bars:[['Ready steps',done.size,done.size+' of 4']]}
 }
 return {lab:true,runbook:true,caption:title,source:task+'\n'+listing,guide,why:rules,start:'',answer:order.split('').join(' '),evaluate,file:'Plan.txt',customHint:'Spaces, commas and arrows are optional. The preview shows how far your plan can run.'}
}

