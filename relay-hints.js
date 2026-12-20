// Strategy only. The answer and worked explanation stay in the debrief.
const groups=[
 ["py js","Follow assignments in order. Keep the stored values separate from what actually appears on the screen."],
 ["html","Read the page as a tree. Identify the parent, the element's job and any relationship it must preserve."],
 ["css","Check which declaration applies to the element, then identify the size or state that the property depends on."],
 ["front react","Trace the initial render, the update and the reset separately. Check which of those states the question asks about."],
 ["node","Separate the runtime setup, the input supplied by the caller and the final value returned by the handler."],
 ["back","Run each guard in order. A response that ends the request prevents the later handlers from changing it."],
 ["sql","Write down the rows that survive the conditions before comparing the columns in the requested output."],
 ["db studio6","Test a row exactly at the boundary and another just beyond it. Check which constraint or statement applies first."],
 ["arch solid patterns","Write the intermediate value beside each policy. Pass it to the next policy, including any override."],
 ["qa studio22","Try to find an input on which the intended behavior and the faulty version give different results."],
 ["ts","List the possible input shapes. Check which ones the guard excludes before using the value."],
 ["ds","Sketch the collection before and after the operation. Identify the end or key being accessed."],
 ["algo","Do one iteration by hand and note what can be discarded. Check whether an endpoint is included."],
 ["systems","Set aside cache hits before counting work. Keep running, queued and refused requests separate."],
 ["data studio4 studio8 studio9","Mark missing entries first. Distinguish rows in the table from observations included in a measurement."],
 ["regex","Try the shortest matching string and one near miss. Check where the match starts and what each group captures."],
 ["fp","Keep a copy of the original input on paper. Check whether the operation changes it or returns a separate value."],
 ["science studio10","Label the axes and units of the input. Check which dimension or interval the calculation uses."],
 ["ml studio11","Draw a line between training and evaluation records. Check which rows can influence the fitted result."],
 ["solar","Write the units alongside each measurement. Check whether the reference direction, time or conversion changes."],
 ["three blender studio12","Mark the relevant axis and the centre of the part. A surface or child can be offset from that point."],
 ["jslibs","Sketch the collection after each operation. Count entries at the level that the next operation receives."],
 ["game","Replay one move at a time. Carry the flags from the previous frame and check whether a reward can trigger again."],
 ["pi arduino stm32","Trace one tick. Keep the raw reading, logical state and output range in separate columns."],
 ["i2c modbus","Write the fields of the transaction in transmission order. Separate the address and control information from the data."],
 ["rs485","Mark the exact threshold or time interval on a line. Check which side includes the boundary."],
 ["netplus","Separate the network portion from the hosts. Check which addresses or observations the decision covers."],
 ["linux studio2","Track the current directory, arguments, output and exit status separately. Only the requested observation counts."],
 ["gitops101 studio3","Draw the branch pointers and distinguish the working files from the staged snapshot and recorded commits."],
 ["devops studio13","Draw the dependencies. Identify what is available before each stage and what would stop the next stage."],
 ["containers","Separate what belongs to an image, a running process and persistent storage. Identify which part changes."],
 ["iac","Compare the declared resources with what already exists. Track which identities survive the plan."],
 ["sre","Identify the exact time window and what counts as a successful request. Check the units before computing."],
 ["studio5 studio15 studio16 studio17","Trace the incoming request through routing, validation and response generation. Check the specific field being read."],
 ["studio7","Consider how the page is navigated, which text supplies the name and when an update should be announced."],
 ["studio14","Mark when each operation starts, waits and finishes. Starting first need not mean finishing first."],
 ["studio18 studio19 trainai","Track feature values, targets and predictions separately. Check the requested dimension before combining entries."],
 ["studio20 studio21 studio26","Separate the source data from the scale, axes and drawing that display it. Check which object owns the change."],
 ["studio23 studio25","Test the disabled condition before each click. Distinguish the stored count from any derived display."],
 ["studio24","Follow the method and path before inspecting the handler. Keep constructing an app separate from running it."],
 ["studio27","Identify the component that owns the event or element. Trace the search or update from that boundary."],
 ["studio28 studio29 studio30","Read the input type, apply each transformation and check what type or value the caller receives."],
 ["studio31 studio35","Track the in-memory object and persisted rows separately. Check when the session observes the change."],
 ["studio32","Follow the supplied application context and request. Distinguish the configured object from the value returned."],
 ["studio33","Identify which part of the project configuration the command reads and which settings are active."],
 ["studio34","Start with a fresh fixture. Decide whether the call returns normally before comparing the expected result."],
 ["studio36","Draw an arrow from each owner to its object. Move or erase arrows in statement order before reading a value."],
 ["studio37 studio38 studio39 studio40 studio41 studio42 studio43 studio44 studio45","Substitute the supplied observations into the final expression. Check defaults and boundary comparisons before printing."],
 ["workai promptai vibeai engai skillai","Separate the information supplied, the requested format and the human decision. Test one missing or unexpected field."],
 ["llmai ragai agentai evalai studio1","Follow the operation on each input in order. Check whether the question wants the full result, a count or one entry."]
]
const cues=Object.fromEntries(groups.flatMap(([ids,text])=>ids.split(" ").map(id=>[id,text])))
const pairs=[
 "Keep the starting amount separate. Add the two proposals in sequence without committing either.",
 "After the first removal, check what remains available. The second removal cannot take the amount below the floor.",
 "Convert each input to the correct units before adding it to the proposed amount.",
 "Check affordability again for the second request. A refused request leaves the previous proposal intact.",
 "Remember the reserved space when testing each request, including a request that exactly fills the remaining places.",
 "A replacement uses the new input. Apply the cap to each proposal instead of accumulating them.",
 "Compare the starting value with each reading. The second reading may be smaller than the first.",
 "Price each journey separately. Combining the distances before applying the fare rule can change the charge.",
 "Include a separate fee for each request. Retest the available balance after the first proposal.",
 "Apply the capacity limit after each arrival. The second delivery might fit only in part."
]
const objects=new Set("oop objpy objjava objcpp objcs objjs".split(" "))
const languages=new Set("cs cpp java rust go lua ruby php".split(" "))
export function relayHint(id,j,edge,wrong){
 const [prompt,answer]=edge
 const [,stored]=String(answer).split(", ")
 let hint=cues[id]
 if(objects.has(id)){
  hint=String(wrong).split(", ")[1]!==stored?
   "Look at the second number. Which call actually writes to the instance? Compare a preview with an update.":pairs[j]
 }else if(languages.has(id)){
  hint=/group|pack|remain|left over/i.test(prompt)?
   "Separate the whole groups from the remainder. Check whether you need a count of groups, items or extra space.":
   "Write down the supplied values and follow the requested operation. Check the order and units before calculating."
 }else if(/result\[0\]/.test(prompt)){
  hint="Work through the records in order. After filtering or transforming them, identify the first entry in the resulting list."
 }else if(/len\(result\)/.test(prompt)){
  hint="Count entries in the outer result. A nested collection occupies a single position."
 }
 if(!hint)return ""
 const key=String(answer).toLowerCase().trim()
 if(key.length>=3&&hint.toLowerCase().includes(key)){
  return "Compare the initial conditions with the final observation. Find the first operation that changes your prediction."
 }
 return hint
}
