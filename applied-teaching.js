import {goalSentence} from "./goal-text"
import {pythonLiteral} from "./python-values"
import {chapterClue} from "./applied-clues"
import {nameFunction} from "./applied-contracts"

// Each introduction models one decision, then changes the input. The final
// question doubles as a useful check on a learner's first draft.
const lessons={
 node:["Command line arguments start as text. Adding 1 to the text '4' joins the pieces into '41'. Number('4') converts it to a number.","What is Number('6') + 1?","7","61","Conversion happens first, so the plus sign adds two numbers.","Trace the argument, file or event that supplies the value. Which inputs change between runs?","A second run starts in a fresh virtual environment. Check what the program reads before it writes anything."],
 ts:["A union allows several types. A length belongs to a string, but a number has no length property.","A value can be a string or a number. When can you read its length?","After checking it is a string","Before checking its type","The check narrows the possible types to one that has the property.","Read the parameter type aloud. Name a legal input that would break your first approach.","Checking the type handles a whole family of inputs. Test both sides of each decision."],
 jslibs:["A chunk groups consecutive items. A final group can be shorter than the others. Four items grouped in threes give two groups.","How many groups do seven items make in threes?","3","2","Two groups take six items. The remaining item needs its own group.","Track one item through each transformation. Does it move, disappear or join a group?","A transformed list can have a different length from the source. Check the last group and any repeated values."],
 game:["A pickup awards points on the first visit. A stored flag remembers the visit after the player leaves.","Start on zero points. Visit a one-point pickup twice. What is the score?","1","2","The second visit finds the flag already set.","Write down the old tile, requested tile and final tile. Which rule can change each one?","Replay a blocked move and a repeat visit. Both can reveal a state change that a single successful move hides."],
 arch:["Calculate a base fare first. Then cap the total at 12. A fare of 15 becomes 12 and a fare of 8 stays 8.","Three tickets cost 5 each. What is due after the same cap?","12","15","The cap applies to the combined fare, once.","Start at the original field. Write down the value after each policy runs and check which policy runs last.","Try a record that triggers two rules. The order matters when the second rule reads the first result."],
 solid:["A caller can pass in a rule. Applying a rule that adds two to 5 gives 7. Changing the rule changes the answer without changing the caller.","What happens to 5 if the replacement rule doubles its input?","10","7","Only the active rule runs. The old rule no longer adds two.","Separate what the caller does from what its helper decides. Which part should change when a requirement changes?","A small policy can be checked on its own. A second check verifies how the caller uses it."],
 patterns:["A strategy is a rule you can exchange. A regular rate of 3 and a bulk rate of 2 produce different prices for the same order.","The bulk rate applies to four items. Which price should appear?","8","12","Only the selected rate applies, so multiply four by two.","Mark the decision that selects a behaviour. Which object or function owns the result?","Run the same input under a different rule. Keep the rest of the example fixed to isolate that choice."],
 systems:["Two workers can each take one job now. Extra jobs wait if the queue has space. Once the queue fills, further arrivals fail.","Five jobs arrive at once. Two workers are free and one job can wait. How many fail?","2","3","Two run now, one waits and the remaining two fail.","Divide arrivals into groups. Count the requests served immediately, the ones waiting and the ones turned away.","Reconcile the counts against the arrivals. Cached replies never enter the worker queue."],
 workai:["A timetable lists departures. An assistant may invent details when a field is missing. Check every claim against the timetable.","The gate is blank. The draft says gate 4. What belongs in the notice?","Gate unconfirmed","Gate 4","The number came from the draft alone. Mark the omission so a person can check it.","Underline each factual claim. Find its source or mark the information as missing.","The local check can recognise required fields. Read the notice once more to check whether a passenger could act on it safely."],
 promptai:["A useful request names the action, source and output format. A source tells the assistant where the facts come from.","Which instruction supplies evidence?","Use the attached timetable","Answer in two lines","The two-line limit controls the format. The timetable supplies the facts.","Separate the action, evidence and output format. Which instruction handles missing evidence?","Test the same request on an incomplete record. Check whether its missing information stays visible."],
 vibeai:["A prototype can show a button without performing its action. An interaction test observes a change after a click.","Which check tests the interaction?","The saved item appears after a click","The button is blue","A visible change after the click tests behaviour.","Describe the screen before one action and what must change afterwards.","Repeat the action when the data is empty. A good prototype gives the visitor a useful next step."],
 engai:["An acceptance test states a concrete input and its expected result before you edit the code.","The rule accepts up to three people. Which input exposes a mistaken limit of two?","3","1","One passes both versions. Three distinguishes them.","Write one case that should pass and one that should fail. Trace the proposed change on both.","A fix should preserve ordinary behaviour and cover the case that exposed the bug."],
 trainai:["Training examples set a rule. A held-out example stays separate so you can measure the rule on a new case.","You train on 4 and 8, reserving 30 for evaluation. What is the training mean?","6","14","Only 4 and 8 contribute to the fitted value. Save 30 to measure the miss.","Draw a line between training and evaluation rows before computing a statistic.","Check the model on examples it did not use for fitting. Compare it against a simple baseline."],
 llmai:["A token is one unit of text. In this exercise each space separates words. Repeated words still occupy positions.","How many tokens are in red bay red?","3","2","There are three positions but only two distinct words.","Write one token per box. Keep repeated occurrences visible before counting distinct words or neighbours.","A frequent continuation reflects the training text. Frequency alone cannot verify a fact."],
 ragai:["A retrieval system finds evidence before drafting a reply. Access and freshness decide which records may be used.","A private file matches best. A public file also answers the question. Which may a visitor see?","The public file","The private file","A high match score cannot grant permission.","Cross out ineligible records before ranking. Keep each original document ID beside its score.","Check whether the cited text actually supports the claim. If nothing supports it, leave the question unanswered."],
 agentai:["A proposed tool call describes an action. The host must check permission before carrying it out.","A booking is proposed but permission is absent. How many seats should change?","0","1","The proposal alone creates no booking.","Track each request, its permission and the resulting state. Which attempts can change a record?","A successful request and a verified change are separate observations. Check both before reporting completion."],
 skillai:["A trigger says when to start a procedure. A near miss resembles a valid request but should leave it inactive.","A skill checks published timetables. Should a request to design a logo activate it?","No","Yes","A logo request needs a different procedure.","Compare one intended request with a similar request outside the scope. Which words distinguish them?","Check both activation and output. Correct steps still cause errors when applied to the wrong request."],
 evalai:["Decide what counts as success before grading. If accuracy and speed are both required, meeting just one fails.","The limit is 2 seconds. A correct answer takes 3. Does it pass?","No","Yes","Both requirements apply to each trial.","Write the pass rule next to each row. Count successes before dividing by the number of trials.","Look at the failures behind an average. A fast result can still violate a required condition."]
}

const languageRules={
 add:["A fixed bonus is added once after combining the counts. Two plus three plus a bonus of one gives six.","Two groups of 4 get one shared bonus of 2. What is the total?","10","12","Add the groups first. Only one bonus applies."],
 rate:["A fee per item repeats, but a booking fee applies once. Two items at 3 plus a booking fee of 1 cost 7.","Three items at 3 plus one booking fee of 1 cost how much?","10","12","Multiply only the rate by the quantity."],
 limit:["An inclusive limit accepts equality. A bag holding up to 5 items can hold exactly 5.","At a limit of 8, does a request for 8 fit?","Yes","No","The boundary is allowed. Try 9 to check the other side."],
 offset:["A signed balance is the starting amount minus the deduction. Spending 4 from 3 leaves −1.","A balance starts at 5 and falls by 7. What remains?","−2","2","A negative result records the shortfall."],
 pack:["The remainder counts what is left after making complete groups. Seven in threes leaves one.","What remains after packing 11 items in threes?","2","3","Three full groups use nine items and leave two."],
 scan:["Indices tell you where an item sits. Counts tell you how many items exist. Repeated values each occupy a position.","How many entries does [4, 4, 1] contain?","3","2","The two copies of 4 are separate entries."],
 trend:["Change is the last value minus the first. A fall from 7 to 4 gives −3.","What is the change across [8, 10, 6]?","−2","2","Use the endpoints, even when an intermediate reading rises."],
 form:["A form supplies text. Convert quantities to numbers before computing a subtotal.","A form sends quantity 3 and unit price 4. What subtotal should appear?","12","34","Multiplication uses the numeric values."]
}
export const appliedIds="node ts jslibs cs cpp java rust go lua ruby php game arch solid patterns systems workai promptai vibeai engai trainai llmai ragai agentai skillai evalai".split(" ")
const stages=["Follow the example","Repair a draft","Apply the rule","Check a change","Handle a new case","Combine two rules","Build the project"]
const workflow=["Select the requested fields","Keep only approved information","Handle a missing value","Choose a response using the evidence","Order and test the steps","Repair the acceptance check","Reject an unexpected field","Find the fault in a draft","Write an independent solution","Deliver and check the result"]
function shortGoal(c,r,work,n){
 const {task:t}=work,chapter=c.units[r.j].title
 if(c.ai&&!work.series)return goalSentence(workflow[r.k],chapter)
 if(work.series){
  const lab=t.spec.fieldLab
  if(lab?.reportKeys)return work.mode==="Debug"?"Match each calculation to its report field: "+lab.reportKeys.join(", ")+".":"Build a report with the fields "+lab.reportKeys.join(", ")+"."
  if(lab?.labels)return (work.mode==="Debug"?"Correct the calculation for ":"Calculate ")+lab.labels.join(" and ")+"."
  if(r.k===7||r.k===8)return goalSentence(r.k===7?"Debug the function":"Write the function",t.caption.replace(/^Repair the suggested function\. /,""),chapter)
  if(r.k===4)return "Test a change in the simulator for "+chapter+"."
  return goalSentence(work.mode==="Debug"?"Find and correct the mistake":"Check the result",t.caption,chapter)
 }
 const focus=t.caption.startsWith(chapter+" · ")?t.caption.slice(chapter.length+3):t.caption
 const action=work.mode==="Mini-project"?"Build the project":work.mode==="Debug"?"Repair the draft":stages[n]
 return goalSentence(action,focus,chapter)
}
export function teachApplied(c){
 if(!appliedIds.includes(c.id))return
 const counts=new Map()
 for(const r of c.lessons.slice(0,100)){
  const w=r.foundation
  if(!w)continue
  const {task:t,guide:g,recall,forecast}=w
  const n=counts.get(r.j)||0
  counts.set(r.j,n+1)
  const {replay,fields,rule,fieldLab:lab}=t.spec
  const advice=lessons[c.id]
  const card=advice||languageRules[rule]
  if(!n&&card&&(!advice||!r.j)){
   const [rule,question,right,wrong,why]=card
   g.warmup={rule,question,right,why,options:(r.j+c.ci)%2?[right,wrong]:[wrong,right]}
  }
  w.goal=shortGoal(c,r,w,n)
  if(!c.ai)g.idea=w.goal+" "+g.idea
  if(w.forecast&&replay){
   const question=w.forecast
   question.why="The new input gives "+question.answer+". "+g.trace
  }
  const coach=advice?.[5]||"Substitute the first set of supplied values on paper. Which quantity is a count and which is a limit, rate or measurement?"
  const clue=chapterClue(c.id,r.j,n)
  if(c.id==="game"&&n===0)g.trace="The board runs from 0 to 6. A move left from 0 requests −1. The lower bound brings it back to 0. A move right from 6 stays at 6 too."
  if(c.id==="game"&&[2,3,5].includes(n))g.trace="Pressing left from tile 0 leaves the player at 0. The counter measures inputs, so it rises from 4 to 5 even on that blocked move."
  if(c.id==="game"&&n===4)g.trace="Energy cannot fall below zero. With 1 unit left, two moves leave 0 after the first move and 0 again after the second."

  const transfer=advice?.[6]||"Try changing just one input. Which results should stay fixed?"
  g.coach=coach
  t.nextStep=t.nextStep||coach
  if(nameFunction(c.id,r.j,t)){
   t.workedRun=true
   const entry=t.spec.webTest.entry
   const rename=s=>s?.replace(/\bsolve\b/g,entry)
   g.sample=rename(g.sample)
   g.trace=rename(g.trace)
   if(forecast)forecast.source=rename(forecast.source)
   t.nextStep="Start with "+entry+"(x). "+coach
   const web=t.spec.webTest
   t.why="The lab checked "+entry+" on "+web.inputs.length+" inputs. "+transfer
   if(web.fn)t.why="The "+web.fn+" rule and its caller "+entry+" both passed the checks. "+transfer
   if(c.ai){
    const record=web.inputs[0],key=Object.keys(record).find(k=>record[k]!==web.inputs[1][k])
    t.hint="Change just "+key+" in a valid record. Then restore it and add an empty internal field. Should either record pass?"
    t.why="The check rejected a changed "+key+" and also rejected an empty internal field. An empty value still exposes the field name."
   }
   if(c.ai&&r.k===5){
    g.changes=[["Require two facts", 'function ready(row) {\n  return row.city === "Bay" && row.open === true;\n}\nready({city:"Bay", open:false});',"Each === checks both the value and its type. The && requires both tests to pass. Bay matches but open is false, so the whole expression returns false."]]
   }
   if(g.changes)g.changes=g.changes.map(([label,code,note])=>[label,rename(code),note])
  }
  if(recall&&nameFunction(c.id,r.j-1,recall)){
   const entry=recall.spec.webTest.entry
   recall.guide.sample=recall.guide.sample.replace(/\bsolve\b/g,entry)
   recall.nextStep="The earlier rule belongs in "+entry+"(x). "+coach
   recall.why="You reapplied the earlier rule to different inputs. "+transfer
  }
  if(replay){
   t.workedRun=true
   const [setup,result]=replay[0]
   const labels=fields||[t.caption.split(" · ").at(-1)]
   t.nextStep=fields?"Start with "+fields[0]+". Declare each requested name once. The lab reads the final values in the order shown.":"Start with "+setup+" Work out one result by hand before writing your code."
   t.hint=languageRules[rule][0]+" "+(fields?"Check "+fields[0]+" by itself. Trace the next value separately and confirm its name before combining the code.":"Compare the first input with the next one. Which part of the calculation changes?")
   if(!fields&&result.includes("\n"))labels.splice(0,1,...labels[0].split(" • "))
   t.why="For "+setup+" the first run gave "+result.split("\n").map((v,i)=>(labels[i]||"line "+(i+1))+" = "+v).join(", ")+". "+transfer

  }
  if(lab?.reportKeys){
   t.why="The caller can now read "+lab.reportKeys.join(", ")+" by name. "+transfer

  }
  if(clue){
   const step=w.mode==="Debug"?"Find the first line where the starter breaks the rule. ":w.mode==="Mini-project"?"Check each requirement separately before combining them. ":""
   t.hint=step+clue
   if(recall?.spec?.webTest)recall.hint=chapterClue(c.id,r.j-1)
  }
  if(c.ai&&lab?.reportKeys){
   t.hint="Calculate "+lab.labels[0]+" separately. The caller reads it under "+lab.reportKeys[0]+". Then check the value under "+lab.reportKeys[1]+"."
  }else if(c.ai&&t.spec.expr&&t.spec.rows){
   const [args,value]=t.spec.rows[0]
   const call=t.spec.expr+"("+args.map(pythonLiteral).join(", ")+")"
   t.hint="Trace "+call+". Which argument changes the result? Compare with the next test before editing."
   t.why=call+" returned "+pythonLiteral(value)+". "+transfer
  }else if(c.ai&&t.hint===t.why){
   t.hint=r.k===4?"Run through the steps in order. What evidence does the first step supply to the next? "+coach:coach
  }
  if(forecast&&!forecast.why)forecast.why=g.trace
  if(!c.ai&&w.decision?.[4])w.decision=[...w.decision.slice(0,4),w.decision[4]+" "+transfer]
  if(r.info)r.info=[g.sample,g.trace]
 }
}
