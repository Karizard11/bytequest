import {warmup} from "./studio-warmups"
// Keep the first objective short. The complete contract and sample input
// stay next to the editor, including code whose spacing matters.
const habits={
 2:"Check your current folder before and after each command. A relative path starts wherever the previous command left you.",
 3:"Separate files you edited from changes you staged. Only the staged snapshot goes into a commit.",
 4:"Read one record by hand. Compare its original text with the value after cleaning, especially if it contains spaces.",
 5:"Follow one request from the route to the response. Keep what the caller sent separate from what the service returns.",
 6:"Test one row that should be accepted and one that should be rejected. Check which constraint explains the difference.",
 7:"Use the keyboard to follow the page. Compare what receives focus with what a reader can identify by name.",
 8:"Work out which observations belong in the calculation. A missing reading and a reading of zero mean different things.",
 9:"Draw a line at the prediction time. Look to its left for available evidence and to its right for what you are trying to predict.",
 10:"Write down each quantity and its unit. Power describes a rate. Energy depends on how long that rate lasts.",
 11:"Keep training data separate from the rows used to evaluate a prediction. A good training score can hide a poor fit on new data.",
 12:"Follow one object from its local position to its position in the scene. Check which coordinate changes when it moves.",
 13:"Identify the event that starts the job. Then follow the same revision through the checks and the release.",
 14:"Keep a separate list of jobs that have started and jobs that have finished. Those lists can have different orders.",
 15:"Read the method, path and submitted values separately. Trace the value a view will pass back to the caller.",
 16:"Follow a single request through its route. Check both the response data and which request supplied it.",
 17:"Check the declared input types before running the handler. Compare a missing field with a supplied but invalid value.",
 18:"Sketch the shape of the input. Track which dimension represents examples and which represents features.",
 19:"Start with one example. Check what the layer receives and what shape it sends to the next layer.",
 20:"A figure holds the whole picture. An Axes object holds one plotting area. Check which one owns the setting you change.",
 21:"Separate the data traces from layout settings. A correct title cannot fix values attached to the wrong axis.",
 22:"Try a normal case and a boundary case. Make sure a broken implementation would actually fail your assertion.",
 23:"Identify what arrives before the first render. Then trace which user action or completed request can change the screen.",
 24:"Trace one request from the method and path to the first matching handler. Check what that handler sends back.",
 25:"Start with the displayed value. Follow one event to the state change and check which part of the page reads it.",
 26:"Pair each data row with its element. Compare the value in the row with the position or size produced by the scale.",
 27:"Check which element the selector finds. Then follow one event through its handler and inspect the updated page.",
 28:"Name the value you have and the type you need. Text that contains a number still needs converting before arithmetic.",
 29:"Read the method, route and body separately. Identify the first condition that determines the response.",
 30:"Track a single record through each operation. Check whether that operation removes rows, changes them or combines them.",
 31:"Distinguish the object in memory from the row in the database. Check when the tracker sees a change and when that change is saved.",
 32:"Trace where the object comes from. Check whether the framework supplies it or the example creates a new one.",
 33:"Read each XML element inside its parent. A dependency and a build plugin have different jobs even when their names look alike.",
 34:"Read the implementation before choosing the expected value. An exception and a returned error code require different assertions.",
 35:"Track one entity through its session. Decide which values are in memory and which have actually reached the database.",
 36:"Draw one arrow from each owner to its allocation. Moving an owner changes the arrow. Reading a value leaves it in place.",
 37:"Check whether a value is present before using it. A missing value and a present value of zero can require different decisions.",
 38:"Trace the rule on a single game event. Check the state before the event, the condition that allows it and the resulting state.",
 39:"Choose a unit for the work you count. Keep the cost of one operation separate from the number of times it runs.",
 40:"Check the error result before interpreting the returned number. Zero can be a valid result as well as a fallback.",
 41:"Identify which outcome the result contains. Trace a success separately from an error before choosing a fallback.",
 42:"Check the value before the update. Distinguish a missing value from a present value that happens to be zero.",
 43:"Follow one value through the example. When a value is optional, check whether it is present before reading its contents.",
 44:"Check which computation has finished before you use its value. A future represents work whose answer may arrive later.",
 45:"Check the input type before converting it. In PHP, the string 0 and the number 0 can behave differently under strict comparison."
}
const steps=[
 ["Identify the input","Change just one starting value and follow it through the example."],
 ["Adapt the example","Keep the working part of the example and identify which expression needs to change."],
 ["Check a boundary","Compare two inputs on opposite sides of the rule. Find the first place where their results differ."],
 ["Combine two requirements","Check the first requirement on its own, then add the second and make sure the first still holds."],
 ["Try a new case","Describe the result in words before writing code. Check it with one small input."],
 ["Compare results","Use the same input when comparing both results. Make a note of the first point where the calculations differ."],
 ["Connect earlier work","Work through the earlier example first. When the new task starts, check which assumptions have changed."],
 ["Test the draft","Compare one expected result with the draft. Change the first incorrect step before adjusting later ones."],
 ["Rebuild independently","Start with the smallest working part. Add one requirement at a time and check again."],
 ["Finish the project","Try a different input before submitting. Check that each result still follows from the data."]
]
export function teachStudio(c,r,lesson){
 const n=Number(c.id.slice(6))
 if(!habits[n])return
 const {guide,task}=lesson
 const [stage,action]=steps[r.k]
 const title=c.units[r.j].title
 const focus=task.caption.startsWith(title+" · ")?task.caption.slice(title.length+3):task.caption
 const repairing=task.reproduce||lesson.mode==="Debug"
 const verb=repairing?"Repair the draft":stage
 const goal=verb+" · "+focus
 // Keep the full technical wording on the activity, even for long signatures.
 lesson.goal=(goal.length<=195?goal:verb+" · "+title).replace(/[.]$/,"")
 const concept=guide.idea
 guide.idea=lesson.goal+". "+concept
 guide.coach=habits[n]
 if(!r.p)guide.warmup=warmup(n)
 const fields=task.spec?.reportFields||task.spec?.fieldLab?.reportKeys
 const requirements=task.topic.split("\n").filter(line=>/^\d+\. /.test(line))
 const first=requirements[0]?.replace(/^\d+\. /,"")
 const last=requirements.at(-1)?.replace(/^\d+\. /,"")
 if(fields){
  const [firstName]=fields
  task.nextStep??="Find "+firstName+" in the brief. Work out its value on the first input, then write the calculation that produces it."
  task.hint="Check the name "+firstName+" first. If the value belongs to "+fields.at(-1)+" instead, trace each calculation separately. "+habits[n]
  task.why="Your code supplied "+fields.join(", ")+" on every test input. A caller can now look up "+firstName+" without knowing which result you calculated first."
 }else{
  task.nextStep??=repairing?"Run the draft once. Find the first result that differs from the brief and trace it back to the line that produced it.":action
  if(task.hint===guide.trace||task.hint===concept){
   task.hint=first&&first!==last?"Check the first requirement on its own (“"+first+"”). Add the last one (“"+last+"”) and check both again.":habits[n]
  }
  if(task.why===concept){
   const result=repairing?"Your correction passed the checks.":r.k===9?"Your project passed the checks.":"Your solution passed the checks."
   task.why=result+" "+(first&&last!==first?"You kept the first requirement working while adding “"+last+"”.":habits[n])
  }
 }
 const f=lesson.forecast
 if(f&&f.why===concept)f.why="The example in the question gives "+f.answer+". "+concept
}
