import {academyWarmup} from "./academy-warmups"

// Use the brief for the full specification and a short, separately worded
// objective in the course outline. Existing missions keep their original text.
const legacyGoals={
 game:{93:"Decide whether the player wins, retries or keeps playing. Check the exit and crystals before checking the move limit. Test the rule on a full run in Level Studio."},
 php:{93:"Validate a name and a seat count from 1 to 4. Return an error for invalid requests. Otherwise return the trimmed name and the total at five per seat."},
 db:{93:"Create an empty reservations table. Enforce valid seat numbers, existing flight and pilot IDs and one reservation per seat on each flight."},
 back:{31:"Handle requests to /quests. List names, validate new entries and distinguish unknown routes from unsupported methods."},
 three:{93:"Use a loop to centre four evenly spaced supports. Give each support a tilted panel and the specified material."},
 blender:{93:"Build four evenly spaced assemblies in a loop. Set each support on the ground and rotate its panel about the X axis."}
}
const objectGoals={
 33:"Protect the balance inside the object. Allow an exact payment, reject negative or unaffordable amounts and return the balance after each call.",
 93:"Use the pass and its stored balance together. Check each fare before deducting it and keep the updated value between calls."
}
export function missionGoal(id,n){
 return (id.startsWith("obj")?objectGoals:legacyGoals[id])?.[n]
}

// Each course has a way to check progress, a question for a stuck learner
// and a follow-up that explains how the skill transfers to another input.
const prompts={
 ds:["Draw a box for each item. Keep the original order visible while you mark the items that move or leave.","Were you asked for a position, the item at that position or a collection of items? Try a repeated value to tell them apart.","If an item appears twice, its position can still distinguish the two occurrences."],
 algo:["Make a trace table. Write down what must be true before the next step, then update just the values that change.","Try the smallest allowed input. Does the rule still work when the answer is at the first or last position?","Use the line counter to compare a short input with a longer one. Which step repeats as the input grows?"],
 regex:["Pick one string that should match and one that should fail. Underline only the characters you want to keep.","Does the highlight stop in the right place? Check whether a repeat sign applies to a single character or a whole group.","Inspect the highlighted span and any captured groups separately. The text you recognise and the text you extract can differ."],
 fp:["Write down the input before the call. Build a separate result so another caller can still use the original.","Try the same input twice. A changing result suggests shared state. A failed write suggests that an operation mutates its input.","The checks freeze the input and repeat the call. That lets two callers reuse the same data without interfering with one another."],
 data:["Inspect one row before summarising the file. In this lab d holds the whole table. The series v contains only recorded values.","Try an input containing zero and a missing value. Which one is excluded from your calculation?","A result is easier to check if you can name which rows contributed. Keep that list handy when comparing summaries."],
 science:["Label each column and its unit. Work through the first observation by hand before applying the rule to a whole array.","Check the shape after each step. A single number, a row and a column can contain similar values but combine differently.","Compare your first result with its physical unit. A plausible number can still be wrong by a factor of minutes or hours."],
 ml:["Separate the examples used to learn from those used to measure performance. Mark the first row that must stay unseen during training.","Which values would be available when a prediction is made? Check that fitting and scoring read the intended rows.","A useful comparison keeps the evaluation rows fixed when you change the model."],
 solar:["Label the time, angle and units of the quantity you need. Check one reading before combining several.","Are the inputs in degrees, watts or watt-hours? Follow the quantity through each operation and check what unit comes out.","A power reading describes an instant. Combining readings over a time interval is a separate step."],
 pi:["Follow one simulated tick from the input row to the LED, the brightness control or the serial output.","Compare the second and third ticks. Was the switch already pressed, or did it just change state?","Move the simulated switch and rerun the example. The input can change while the program stays the same."],
 arduino:["Track one tick at a time. Mark the switch state, sensor reading and elapsed milliseconds in separate columns.","Which output should change if you move only the sensor slider? Check that you read from the intended simulated pin.","Try two adjacent readings around a threshold. They are useful tests of equality and rounding."],
 stm32:["Separate the simulated clock, input pin and sensor value. Decide which one controls the requested output.","Inspect the register display one tick at a time. Does the intended bit change while unrelated bits stay the same?","The timeline lets you distinguish a level held over several ticks from a single change of level."],
 i2c:["Trace a single transfer. Keep the device address, register number and returned byte in separate columns.","Compare the bus events in order. Did you read from the required register? A returned zero still counts as a response.","The event log checks which requests produced the values. Matching a number alone cannot verify the transfer."],
 rs485:["Mark the two endpoints of the measurement. Label them in millivolts, milliseconds or metres before subtracting.","Which direction did you subtract? For a time gap, compare the next start with the previous finish.","Keep the sign of a difference until you know whether the question needs direction or distance."],
 modbus:["Separate the meter number, starting register and requested count. Compare the request bytes with the reply before decoding a value.","Check the requested range and word order. Scale each reading once and only after you have decoded it.","An absent reply and a reply containing zero describe different situations. The bus log makes that difference visible."],
 netplus:["Write down the address and prefix separately. Then label the part of the scenario you need to inspect.","Separate address membership from service health. A local address alone cannot tell you whether a request succeeded.","Check which observation supports each conclusion before suggesting a change to the network."],
 devops:["Follow a single revision through the jobs. Draw an arrow from each prerequisite to the job that depends on it.","Find the first job whose outcome differs from your expectation. Check its inputs and required jobs before changing later steps.","Compare the normal run with a failed check. Which later jobs still have permission to run?"],
 containers:["List what belongs to the image, what is supplied at startup and what must survive a restart.","Compare the final files, running services and saved data separately. Which step first produces the wrong state?","A successful build is one observation. Check the running service as well before deciding it is ready."],
 iac:["Place the saved, live and requested resources side by side. Mark each resource that needs to change.","Compare a resource by name before comparing its size. A renamed resource may look like one removal and one addition.","A plan is a forecast of changes. Read the proposed removals before applying a plan outside this simulator."],
 sre:["Pick the requests that belong in your calculation. Write the number of matching rows beside the total.","Are you counting attempts, successful requests or failures? Recheck which rows remain after the filter.","In an incident, say what you measured and over which time window. That makes the result reproducible."],
 front:["Start with the page before the first click. Then follow one event to the value a visitor can see.","Does the event change the stored value, the visible text or both? Check the element selected by your code.","Compare the initial page and the page after one action. This helps isolate a rendering problem from an event problem."],
 react:["Read the initial values and sketch what the component should show. Then change just one value.","Which part of the display can be calculated from existing state? Check that each update reaches the component that reads it.","A useful test checks what a visitor sees before an action and after the next render."],
 db:["Write a row that must be accepted. Change one field to make a row that must be rejected.","Test one restriction at a time. Distinguish the identity of the row from a value that must be unique across rows.","A good schema allows valid rows as well as rejecting invalid ones. A rule that rejects every row would fail the positive examples."],
 back:["Read the method and path first. Then identify which submitted fields the handler needs.","Trace a single request through the branches. Check the response status separately from its body.","A client uses both the status and the response body. Check them together when you add another route."],
 qa:["Choose a case where a plausible mistake would change the result. Work out the expected result before calling the candidate.","Would your test fail on a broken implementation? Try values just below, exactly at and just above a boundary.","The working implementation passed and the required faulty versions were caught. A new bug can still require a new case."],
 three:["In this scene Y points up. Mark the ground and the centre of one part before placing the next one.","Compare the centre height with half the scaled height. Does the bottom land on its support?","Rotate the preview to look for a gap or overlap hidden from the front."],
 blender:["In this scene Z points up. Sketch the centre and outside edges of one piece before writing its coordinates.","Check which object is active before changing its scale or colour. Then compare the centre and bottom heights.","Look at the scene from another angle. Objects can line up from the front and still be separated in depth."]
}
const objectPractice=[
 "Give each object its own column. Record the starting value, the method called and what a second read should show.",
 "Did a preview accidentally save its calculation? Check the same object twice and then read a second object.",
 "A later read tells you what the object kept. The result of a single call alone cannot show whether the change was stored."
]
const stages={
 "Debug":"Repair the draft","Mini-project":"Build and test","Practice":"Write independently",
 "Adapt the example":"Adapt the example","Operations lab":"Check the outcome"
}
export function teachAcademy(c){
 const object=c.id==="oop"||c.id.startsWith("obj")
 const cues=object?objectPractice:prompts[c.id]
 if(!cues)return
 const [coach,hint,transfer]=cues
 const counts=new Map()
 for(const r of c.lessons.slice(0,c.mainCount)){
  const work=r.foundation
  if(!work)continue
  const {guide,task,mode,forecast}=work
  const index=counts.get(r.j)||0
  counts.set(r.j,index+1)
  const chapter=c.units[r.j].title
  const focus=task.caption.startsWith(chapter+" · ")?task.caption.slice(chapter.length+3):task.caption
  const stage=stages[mode]||"Practise"
  const goal=stage+" · "+focus
  work.goal=goal.length>195?stage+" · "+chapter:goal
  const concept=guide.idea
  guide.idea=work.goal.replace(/\.$/,"")+". "+concept
  guide.coach=coach
  guide.warmup=guide.warmup||academyWarmup(c.id,r.j,index)
  const {fieldLab:lab,ops,probes,tests,page,webTest,model}=task.spec
  const keys=lab?.reportKeys
  task.nextStep=coach
  if(keys){
   task.nextStep="Start with "+keys[0]+". Work out its value on the first input. Then put each calculation beside its key, as in "+(c.id==="fp"?'{count: 2, total: 8}.':'{"count": 2, "total": 8}.')
   task.hint="Read the value under "+keys[0]+" and compare it with "+keys[1]+". Did you put the right calculations under the right names? "+hint
   task.why="Your "+lab.entry+" function returned "+keys.join(", ")+" across the test inputs. Each result can now be read by name, in any order."
  }else{
   if(lab?.entry)task.nextStep="The lab calls "+lab.entry+"(x). Inspect the first input and decide what “"+focus+"” should produce. You can run the worked example without changing your draft."
   if(ops?.numeric)task.nextStep="Work through one scenario at a time. Write down one result per table and keep the same order."
   if(probes){
    const [call]=probes[0]
    task.nextStep="Follow the first check, "+call+". Which object receives the call? Keep track of its stored value separately from the value it returns."
   }
   const clue=ops?task.hint:guide.trace
   task.hint=clue&&clue!==concept?clue+"\n"+hint:hint
   let result=""
   if(probes?.length){
    const [call,value]=probes.at(-1)
    result="In the last check, "+call+" returned "+value+"."
   }else if(page?.expected?.length){
    result="The visible output followed the expected sequence, "+page.expected.join(" → ")+"."
   }else if(tests?.length){
    result="Your table passed “"+tests[0].label+"” and “"+tests.at(-1).label+"”."
   }else if(webTest?.kind==="qa"){
    result="Your tests caught "+webTest.bugs.map(([name])=>name).join(", ")+"."
   }else if(webTest?.kind==="back"){
    const session=webTest.inputs[0]
    result="You handled "+session.map(req=>req.method&&req.path?req.method+" "+req.path:Object.entries(req).map(([field,value])=>field+" = "+JSON.stringify(value)).join(", ")).join(" → ")+" in one session."
   }else if(Array.isArray(model)){
    result=model.length===1?"Your shape matched the scene.":"The scene matched all "+model.length+" requested shapes."
   }else if(ops?.numeric){
    result="The three scenarios gave "+ops.answer.slice(7).split(" ").join(", ")+", in order."
   }else if(lab?.entry){
    result="The lab called "+lab.entry+" on "+lab.cases.length+" inputs and checked each returned value."
   }
   task.why=(result?result+" ":"")+transfer
  }
  if(forecast?.why===concept)forecast.why="The result is "+forecast.answer+". "+transfer
  if(work.recall?.why===concept)work.recall.why=transfer
 }
}
