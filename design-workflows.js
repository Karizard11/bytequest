import {artifact,experiment} from "./ai-labs"
import {codeTask} from "./ai-code"
import {predict} from "./workshop-common"

export const workflows=["workai","promptai","vibeai","engai","skillai"]
// Short cases are assessments of the decision, separate from the file.
const dilemmas={
 workai:[
  ["Which step must stay with the editor?","Approving a public statement","Counting entries","Sorting numbers"],
  ["What supports a factual answer?","An approved record","A confident tone","The longest answer"],
  ["What should a draft-only request exclude?","Sending the message","Editing the wording","Checking the length"],
  ["A gate is absent from the source. What should appear?","An explicit gap","Yesterday’s gate","The most common gate"],
  ["Which field belongs in a public delay notice?","Route","Passenger number","Private email"],
  ["The time may change. Which detail must survive summarisation?","The uncertainty","The first draft’s greeting","The original line breaks"],
  ["How do you compare a 90-minute and a 2-hour service?","Convert both to minutes","Compare the numbers alone","Choose the shorter description"],
  ["What provides evidence of learning?","Solve a new case alone","Read the answer again","Copy a finished explanation"],
  ["What can an overall success rate hide?","A subgroup with frequent errors","The total if all counts are given","The selected scoring rule"],
  ["A published time is wrong. What should the next notice include?","A correction tied to the source","A silent change of subject","The unverified original time"]
 ],
 promptai:[
  ["What narrows the expected result?","Name the audience and format","Ask for quality twice","Leave the audience implicit"],
  ["Where should a missing gate come from?","A clarification or unknown marker","An example in the template","An unrelated route"],
  ["Two hard limits conflict. What should happen first?","Resolve the conflict","Silently ignore one","Add a third limit"],
  ["Which example tests the boundary of a classifier?","A plausible near miss","A duplicate positive","An example without a label"],
  ["What allows a program to parse each record?","Fixed keys and value types","Changing prose","Several different delimiters"],
  ["When should extraction be checked?","Before using the extracted values","Only after publication","Before reading any source"],
  ["The request says Friday. What resolves a week ambiguity?","Ask for a date","Assume this week","Assume next week"],
  ["How do you isolate one wording change?","Reuse the same test cases","Change the rubric too","Use a different audience"],
  ["Which examples provide a fresh quality estimate?","Held-out inputs","Solved demonstrations","The last failed draft alone"],
  ["What helps reproduce an earlier result?","A versioned template and inputs","Only the current output","A file modified in place"]
 ],
 vibeai:[
  ["How do you explore a waiting screen safely?","Mock the delay","Collect real passenger records","Deploy before reviewing"],
  ["What makes a button test observable?","A visible change after activation","A hidden note","A larger hit area alone"],
  ["What should be legible first on an arrivals board?","The current status","The revision ID","The internal field name"],
  ["After clearing the search what should return?","The baseline list","The last filter","An unrelated warning"],
  ["Which state needs a retry action?","A failed load","A valid empty result","An ongoing load"],
  ["What helps reproduce a fault?","Inputs and actual result","A new colour scheme","A different test on each run"],
  ["What isolates the effect of a button label?","Hold layout and task fixed","Also move the button","Use different routes"],
  ["How can a learner test keyboard reachability?","Tab to the control and activate it","Click with a mouse","Read the colour values"],
  ["What enables a clean revert?","A saved working revision","Only an error screenshot","An overwritten file"],
  ["What belongs in a handoff?","A reproducible known gap","Only successful screenshots","A list of unused ideas"]
 ],
 engai:[
  ["Where do you look for a caller’s expectations?","A test of the public entry point","A colour token","An unrelated dependency"],
  ["Which example tests capacity exactly?","3 seats and 3 guests","3 seats and 1 guest","5 seats and 2 guests"],
  ["When should a regression test fail?","On the original defect","Only after a correct fix","On unrelated changes"],
  ["What should happen to an unrelated rewrite?","Review separately","Hide in the fix","Skip its tests"],
  ["How do you catch a constant answer?","Vary inputs with different expected results","Retry the same input","Rename the result"],
  ["What must a pure refactor preserve?","Observable behaviour","Every local variable name","All line breaks"],
  ["What must a rejected purchase preserve?","The original balance","The unverified request","A partial charge"],
  ["Which check spans two components?","An integration test","A single isolated function","A formatting rule"],
  ["An early rollout fails its checks. What next?","Restore the known working release","Expand the rollout","Change the success rule"],
  ["What helps trace a regression?","A release ID and failing input","Only a user count","Only the current date"]
 ],
 skillai:[
  ["Which work benefits from a reusable skill?","A repeated verified procedure","One casual greeting","A single free-form opinion"],
  ["What path can move with the package?","references/routes.md","A personal desktop path","A build machine path"],
  ["Where should the activation condition appear?","The description","The release date","The sample output alone"],
  ["Which example tests an exclusion?","A booking request for a notice skill","Another valid notice","An exact copy of the demo"],
  ["What should the first step identify?","The required inputs","An unrelated export","The last release date"],
  ["Where should a long optional glossary go?","A linked reference","The short skill name","Every output header"],
  ["Before using an optional script what should you inspect?","Dependencies and side effects","Only its filename","Only its size"],
  ["What is activation on an excluded task?","A false positive","A false negative","A correct rejection"],
  ["What makes two skill runs comparable?","Shared cases and assertions","Different grading rules","Different input sets"],
  ["How do you check that an export is portable?","Rehearse it in the destination client","Reread its title","Count the screenshots"]
 ]
}
const scenarios={
 workai:["notice","route","time","status","source"],
 promptai:["extract","route","gate","time","source"],
 vibeai:["kiosk","route","status","button","time"],
 engai:["review","change","expected","observed","test"],
 skillai:["trigger","request","action","exclude","source"]
}
function fixtures(id,j){
 const [action,...fields]=scenarios[id]
 const route=["Harbor","East","Coral","Reef","Market","West","Bay","North","Lagoon","Island"][j]
 const ref="R"+(j+14)
 const values={
  workai:[route,(8+j)+":15","delayed",ref],
  promptai:[route,j+2,(8+j)+":15",ref],
  vibeai:[route,"delayed","Details",(8+j)+":15"],
  engai:["group limit",j+2,j+1,"boundary-"+j],
  skillai:[route+" notice","draft","booking",ref]
 }[id]
 const record=Object.fromEntries(fields.map((key,i)=>[key,values[i]]))
 return {action,fields,record}
}
// A small instruction interpreter, deliberately deterministic. Neither the
// instruction nor the supplied example is sent to an outside model.
export function simulate(input,source){
 const rules={}
 for(const line of source.trim().split(/\n/)){
  const [key,...args]=line.trim().toLowerCase().split(/\s+/)
  if(!key)continue
  if(!["task","keep","missing","format"].includes(key))return {error:"Start each line with task, keep, missing or format."}
  if(Object.hasOwn(rules,key))return {error:"Two lines start with "+key+". Combine them into one instruction."}
  if(!args.length)return {error:"Add a value after "+key+" on the same line."}
  rules[key]=args
 }
 for(const key of ["task","keep","missing","format"])if(!rules[key])return {error:"Add a "+key+" line. The simulator needs all four instructions."}
 if(rules.format.length!==1||!["json","line"].includes(rules.format[0]))return {error:"Choose json for named fields or line for a single line of values."}
 if(rules.missing.length!==1)return {error:"Use a single word on the missing line."}
 const fields=rules.keep
 if(new Set(fields).size!==fields.length)return {error:"A field appears twice on the keep line. List each field once."}
 const output=fields.map(key=>Object.hasOwn(input,key)?input[key]:rules.missing?.[0]??"guess")
 const body=rules.format?.join(" ")==="json"?JSON.stringify(Object.fromEntries(fields.map((key,i)=>[key,output[i]]))):output.join(" · ")
 return {text:rules.task.join(" ")+" → "+body,rules}
}
function assistantTask(id,j,k){
 const {action,fields,record}=fixtures(id,j)
 const n=k===0?1:k===1?2:k===2?3:4
 const keys=fields.slice(0,n),format=k===3?"line":"json"
 const answer=["task "+action,"keep "+keys.join(" "),"missing unknown","format "+format].join("\n")
 const starting=answer.replace("missing unknown","missing guess").replace("keep "+keys.join(" "),"keep "+keys.concat("internal").join(" "))
 const source="Offline assistant · This simulator follows four lines literally. Use task followed by "+action+", keep followed by the ordered field names, missing followed by unknown, and format followed by "+format+". Keep only "+keys.join(", ")+". A second record is incomplete. Exclude internal notes in both.\n"+JSON.stringify({...record,internal:"private note"})
 const inputs=[{...record,internal:"private note"},{...record,internal:"review only"}]
 delete inputs[1][keys.at(-1)]
 return {lab:true,file:"instructions.txt",caption:"Direct the simulated assistant",source,topic:source,start:k<2?starting:"",answer,
  hint:"Look at the second record. What should appear when "+keys.at(-1)+" is absent? Check the keep line for fields the audience must not see.",
  why:"Both records kept "+keys.join(", ")+". The incomplete one marked "+keys.at(-1)+" as unknown. The internal note stayed private in both.",
  evaluate(value){
   const outputs=inputs.map(input=>simulate(input,value))
   const bars=outputs.map((out,i)=>[i?"Incomplete":"Complete",Number(out.text===simulate(inputs[i],answer).text),out.error?"Parse error":out.text===simulate(inputs[i],answer).text?"Match":"Check"])
   const {rules,error}=outputs[0]
   function diagnose(){
    if(error)return error
    if(rules.keep.includes("internal"))return "The keep line shares the internal note. Remove private fields before checking the format."
    if(rules.task.join(" ")!==action)return "Check the action after task. It labels both replies."
    const missing=keys.find(key=>!rules.keep.includes(key))
    if(missing)return "The keep line leaves out "+missing+". Compare the requested fields to the first record."
    if(rules.keep.length>keys.length)return "Your keep line includes an extra field. Check which fields this audience needs."
    if(rules.keep.some((key,i)=>key!==keys[i]))return "The fields are present but in a different order. Read the keep line from left to right."
    if(rules.missing[0]!=="unknown")return "The second record has no "+keys.at(-1)+". Check the missing line so a reader knows that value is unavailable."
    if(rules.format[0]!==format)return "Check the format line. Named fields and a plain line of values look different."
    return ""
   }
   const message=diagnose()
   if(message&&bars.every(([,v])=>v===1))bars.push(["Instructions",0,"Check"])
   return {ok:!message&&bars.every(([,v])=>v===1),bars,preview:outputs.map(row=>row.error||row.text).join("\n"),error:message}
  }}
}
// A public record must survive reordering, but fail on a missing,
// altered or unexpected field. Test each possible omission separately.
const exactExample="function solve(x) {\n  return Object.keys(x).length === 1 && x.zone === 'A';\n}"
const exactTrace="Object.keys(x) lists the field names. Its length counts them, even if a value is empty. With just zone set to 'A', both tests pass. Add a note field and the count becomes two, so the check fails."
export function recordReview(id,j){
 const {fields,record,action}=fixtures(id,j)
 const inputs=[record,Object.fromEntries(Object.entries(record).reverse()),
  {...record,internal:""},{...record,note:"extra"}]
 for(const key of fields){
  const {[key]:value,...rest}=record
  inputs.push(rest,{...record,[key]:typeof value==="number"?String(value):"changed"})
 }
 const checks=fields.map(key=>"x."+key+" === "+JSON.stringify(record[key]))
 const answer="function solve(x) {\n  return Object.keys(x).length === "+fields.length+" &&\n    "+checks.join(" &&\n    ")+";\n}"
 const idea="A public copy must preserve each approved value and leave out every extra field. Key order can change."
 const sample=exactExample
 const trace=exactTrace+" Compare each required value with ===. A numeric string differs from a number."
 const topic="Write JavaScript solve(x). Check this "+action+" record. Return true only for the same keys with the same values and types in any order. Reject missing keys and all additional keys, even if empty.\n"+JSON.stringify(record)
 return {topic,answer,start:"",l:{lang:"JavaScript"},why:idea,hint:trace,
  guide:{idea,sample,trace},spec:{workshopId:id,ext:"js",blind:true,webTest:{kind:"js",inputs,reference:answer}},application:true}
}

function verifier(id,j,k){
 const {fields,record}=fixtures(id,j)
 const key=fields[(j+(k===6?1:0))%4]
 const value=record[key]
 const example=JSON.stringify(record)
 const inputs=[record,{...record,[key]:"incorrect"},{...record,internal:"private"},Object.fromEntries(Object.entries(record).filter(([field])=>field!==key)),{...record,internal:""}]
 const cross=fields[key===fields[0]?k===6?2:3:0]
 const expr="x."+key+" === "+JSON.stringify(value)+" && x."+cross+" === "+JSON.stringify(record[cross])
 inputs.push({...record,[cross]:"other"})
 const answer="function solve(x) {\n  return "+expr+" && !('internal' in x);\n}"
 const topic="Write JavaScript solve(x) to check a generated "+scenarios[id][0]+". Return true only if "+key+" exactly equals "+JSON.stringify(value) +", "+cross+" exactly equals "+JSON.stringify(record[cross])+", and the property internal is absent, even if empty. Return false otherwise. Use === for an exact comparison and && to require both tests.\nExample record\n"+example
 return {caption:"Automate the acceptance check",topic,answer,start:k===5?"function solve(x) {\n  return "+expr+";\n}":"",why:"A reply can contain a correct fact and still expose an internal field. Test the two requirements together.",l:{lang:"JavaScript"},spec:{webTest:{kind:"js",inputs,reference:answer}}}
}
export function workflowExercise(c,j,k){
 const id=c.id,index=c.ci-100,u=c.units[j]
 const [ask,correct,other,third]=dilemmas[id][j]
 const [term,meaning,sample]=u.facts[k%3]
 const guide={title:u.title,idea:meaning+" "+u.why,sample,trace:term+" · "+meaning}
 const checks=k===5||k===6
 const draft=index===3?(k===9?releaseTask(j):codeTask(index,j,k===7)):null
 const task=k===4?experiment(index,j):checks?verifier(id,j,k):k>=7?draft||artifact(index,j,k===9):assistantTask(id,j,k)
 if(k===8&&draft)task.start=""
 if(k===8&&id==="workai")task.start=""
 if(k===9){
  task.start=""
  if(!draft)requireHandoff(task,id,j)
 }
 if(checks){
  guide.sample="function solve(x) {\n  return x.zone === 'A' && !('private' in x);\n}"
  guide.trace="The in operator checks whether a key exists. ! negates that check. A private field with an empty value is still present."
  if(k===6){
   guide.trace+=" To reject every extra field, count the names. Object.keys(x).length is 2 for a record containing zone and note."
   guide.changes=[["Reject any extra field",exactExample,exactTrace]]
  }
 }else if(k<=3){
  guide.sample="task summary\nkeep name place\nmissing unknown\nformat json"
  guide.trace="For the input {\"name\":\"Jo\"} this returns summary → {\"name\":\"Jo\",\"place\":\"unknown\"}. The simulator reads these four instructions and shows both results as you type."
  if(k===1)guide.trace+=" Keep only approved fields. For example, a public name and a private note leave one public field."
  if(k===2)guide.trace+=" A missing field marked unknown still needs review. Only complete records can proceed automatically."
 }
 if(id==="workai"&&k===9){
  guide.idea="A passenger needs the route, departure time, gate and current status. Keep the record ID so staff can check the source."
  guide.sample="Bay · 10:30 · Gate 2 · Delayed · Record B17"
  guide.trace="This notice fits on one line. A staff email or a customer name would add private information that passengers do not need."
 }
 if(k===7&&!draft){
  const candidate=task.answer.split("\n")
  task.start=id==="workai"?task.answer+" · Dana@demo.invalid":id==="skillai"?task.answer.replace("Mark missing values as unknown. Never invent times.","Assume every route departs at noon."):candidate.slice(0,-1).join("\n")
 }
 if(!draft&&k>=7){
  task.source+="\n"+({
   workai:"Use the approved facts. Do not include the personal address from the draft.",
   vibeai:"Use one line per label. Route, Time, Status and Button each take a colon followed by the value.",
   promptai:"Write one labelled line per instruction. Use a colon after each label. Required labels are "+task.answer.split("\n").map(s=>s.split(":")[0]).join(", ")+".",
   skillai:"Start and end the header with ---. Place name and description on separate lines with a colon after each label. Follow with three numbered steps."
  })[id]
 }
 const topic=task.lab?task.caption+"\n"+task.source:task.caption+"\n"+task.topic
 const ext=task.lab?task.file?.split(".").at(-1)||"txt":task.l.lang==="Python"?"py":"js"
 const spec={...task.spec,workshopId:id,ext,blind:k===9}
 const mode=k===9?"Mini-project":k===7||k===5?"Debug":task.lab?"Offline AI workshop":"Practice"
 const decision=k===3?[u.prompt,u.good,u.bad,[
  "Publish the first plausible reply before checking its evidence",
  "Add a second unrelated example in place of the source",
  "Test only the mockup’s opening state",
  "Use a single successful run as the only acceptance criterion",
  "Activate the same procedure for every possible request"
 ][workflows.indexOf(id)],u.why]:null
 const forecast=k===1||k===2?predict(guide,[
  k===1?"A reply includes "+(j+2)+" approved fields and two internal fields. How many fields should the public copy keep?":"There are "+(j+3)+" complete records and two missing records. If missing inputs require review, how many can proceed without review?",
  k===1?j+2:j+3,"Count only the approved or complete entries."]):null
 const item={...task,topic,hint:task.hint||task.why,spec,guide,application:true}
 return {guide,task:item,mode,forecast,decision,requires:[],edge:[ask,correct,other,third,u.why+" "+meaning]}
}

export function workflowCheck(id,j){
 const {fields,record}=fixtures(id,j)
 const partial={...record,internal:"private"}
 delete partial[fields[1]]
 const inputs=[{...record,internal:"private"},partial,{},Object.fromEntries(fields.map((key,i)=>[key,[0,"",false,"new"][i]]))]
 const answer="function solve(x) {\n  const result = {};\n  for (const key of "+JSON.stringify(fields)+") {\n    result[key] = key in x ? x[key] : 'unknown';\n  }\n  return result;\n}"
 const topic="Write JavaScript solve(x). Return a new object containing only "+fields.join(", ")+". Preserve existing values, including empty text, false and zero. Fill every absent field with the string \"unknown\". Use a loop to copy a safe list of fields, checking key in x."
 return {title:"Protect the exported fields",topic,idea:"Keep missing fields separate from real zero or false values. The output should exclude any private notes.",
  sample:"const available = 'name' in x;\nconst label = available ? x.name : 'unknown';",trace:"Build a new object from allowed names. Never copy a private note first.",answer,start:"",l:{lang:"JavaScript"},spec:{webTest:{kind:"js",inputs,reference:answer}}}
}

// New requirement after the guided Python repair. Fixtures include both
// ordinary calls and inputs where reusing the earlier patch would fail.
function releaseTask(j){
 const [signature,brief,expression,rows]=[
  ["board(seats,group)","Leave an oversized or negative group at the dock. Return seats left.","seats-group if 0<=group<=seats else seats",[[[4,2],2],[[4,5],4],[[1,-3],1],[[5,5],0]]],
  ["fits(seats,group,held)","Held seats are unavailable. Return whether a positive group fits.","0<group<=seats-held",[[[5,3,2],true],[[4,3,2],false],[[4,0,0],false],[[7,6,0],true]]],
  ["allowed(group,limit)","Replace the fixed limit with a parameter. Return whether the group is between one and the limit inclusive.","1<=group<=limit",[[[1,1],true],[[9,9],true],[[5,4],false],[[0,8],false]]],
  ["invoice(group,cents,free)","Charge for the group after subtracting free tickets. Never charge a negative amount.","max(0,group-free)*cents",[[[4,10,2],20],[[1,90,3],0],[[4,20,0],80]]],
  ["quote(group,rate)","Add a fixed fee of three to the group fare only for a positive group. Otherwise return zero.","group*rate+3 if group>0 else 0",[[[0,9],0],[[2,4],11],[[-1,6],0],[[1,0],3]]],
  ["discount(count,price,coupon)","Subtract the coupon from the total, never below zero. All inputs are nonnegative.","max(0,count*price-coupon)",[[[2,40,30],50],[[1,10,30],0],[[5,7,0],35]]],
  ["reserve(free,group,paid)","Only a paid positive group that fits may consume seats. Return seats left.","free-group if paid and 0<group<=free else free",[[[3,3,true],0],[[4,2,false],4],[[3,4,true],3],[[5,-2,true],5]]],
  ["reconcile(held,new,cancelled)","Return confirmed seats after adding new bookings and subtracting cancellations. Use zero as the floor.","max(0,held+new-cancelled)",[[[3,4,1],6],[[1,0,2],0],[[0,3,0],3]]],
  ["promote(passed,errors,slow)","Require at least five passing checks, no errors and no slow checks.","passed>=5 and errors==0 and slow==0",[[[5,0,0],true],[[4,0,0],false],[[6,1,0],false],[[9,0,1],false]]],
  ["dispatch(free,group,seen,paid)","Return [seats left, seats sold]. Reject unpaid, repeated, nonpositive and oversized bookings without changing seats.","[free-group,group] if paid and not seen and 0<group<=free else [free,0]",[[[4,2,0,true],[2,2]],[[4,2,0,false],[4,0]],[[5,2,1,true],[5,0]],[[2,3,0,true],[2,0]],[[1,1,0,true],[0,1]],[[4,-1,0,true],[4,0]]]]
 ][j]
 return {caption:"Implement the revised requirement",topic:"Write Python "+signature+". "+brief,why:"Check what changed since the earlier patch, then run a case where it would have given a different result.",answer:"def "+signature+":\n    return "+expression,start:"",l:{lang:"Python"},spec:{expr:signature.split("(")[0],rows}}
}

function requireHandoff(task,id,j){
 if(id==="workai")return
 const evaluate=task.evaluate
 let test,why
 if(id==="skillai"){
  task.source+="\nThe description must explicitly exclude booking requests. Include the words Exclude booking in that sentence."
  test=s=>/^description:.*\bexclude booking\b/im.test(s)
  why="Check the activation boundary. Booking requests should never start a notice."
 }else if(id==="promptai"){
  task.source+="\nUse only the supplied trip record as the source. In Unknown, ask for missing facts. Include the words supplied, ask and missing in the relevant fields."
  test=s=>/^source:.*\bsupplied\b/im.test(s)&&/^unknown:.*\bask\b.*\bmissing\b/im.test(s)
  why="Check which source is allowed and what the assistant should ask when data is missing."
 }else{
  const expected=["Open details","Show route","Check delay","Find another trip","Select date","Try again","View timetable","Change route","Show delay","Boarding info"][j]
  const oldAction=task.answer.split("Button: ")[1]
  task.source=task.source.replace(oldAction,expected)
  task.answer=task.answer.replace("Button: "+oldAction,"Button: "+expected)
  task.evaluate=s=>{
   const actual=s.split(/\r?\n/).find(line=>/^button:/i.test(line.trim()))?.split(":").slice(1).join(":").trim()
   const result=evaluate(s.replace(/^button:.*$/im,"Button: "+oldAction))
   if(result.kiosk)result.kiosk[3]=actual||"…"
   const ok=actual?.toLowerCase()===expected.toLowerCase()
   result.bars[3]=["Button",ok?1:0,ok?"Ready":"Check"]
   return {...result,ok:!!ok&&result.ok,error:ok?result.error:"Use the new action in the handoff brief."}
  }
  return
 }
 task.evaluate=s=>{
  const result=evaluate(s)
  return test(s)?result:{...result,ok:false,error:result.error||why,bars:[...result.bars,["Handoff",0,"Check"]]}
 }
}
