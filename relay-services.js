import {testExercise,handlerExercise} from "./workshop-services"
import {webExercise} from "./workshop-web"
import {chartExercise} from "./chart-workshops"
import {pytestLab} from "./studio-tests"
import {rows} from "./series-lab"

// Each addition includes a new input to reason about after the program runs.
// The final value is independent of the three earlier observations.
const node=rows(`dispatch count plus 10 as a number~Number(process.argv[3])+10~The count argument is "03". What is the fourth result?~13~0310~3~Convert the whole argument before adding the ten extra places.
number of nonempty comma-separated names in crew.txt~require("fs").readFileSync("crew.txt","utf8").split(",").filter(Boolean).length~crew.txt contains Jo,,Kai, with no newline. How many names count?~2~3~4~Two empty fields disappear after splitting and filtering.
number of distinct arrival names~new Set(log).size~The command supplies Kai, then the bus emits Kai. How many distinct names arrive?~1~2~0~Two events can describe one person. Deduplicate the recorded names.
whether /status and /other have the same status code~request(server,"/status").status===request(server,"/other").status~The region happens to be missing, the same text as the error body. Do the statuses match?~false~true~undefined~The route selects the status. Equal body text cannot turn a missing route into a successful one.
number of nonempty lines equal to the supplied name after appending~fs.readFileSync("audit.txt","utf8").split("\\n").filter(s=>s&&s===process.argv[2]).length~The log already contains the line Jo twice and ends with a newline. Jo is appended again. What is the count?~3~2~1~Append keeps the two old entries and creates a third match.
backup path in the same folder with the filename archive.txt~path.dirname(file)+"/archive.txt"~The region is west. What backup path is returned?~/ports/west/archive.txt~/ports/west/crew.txt/archive.txt~/ports/archive.txt~Keep the parent directory and replace only the last path component.
number of two-person vehicles needed for the dispatch count, rounding up~Math.ceil(Number(process.argv[3])/2)~How many two-person vehicles serve five travellers?~3~2~5~Two full vehicles leave one passenger, who needs another vehicle.
sum of amounts after removing duplicate numbers~[...new Set(events)].reduce((s,n)=>s+n,0)~The first event contributes 2 and the second contributes 2. What is the distinct sum?~2~4~1~Equal amounts share one entry in the set. Sum that entry once.
whether the numeric /schedule body is strictly positive~Number(request(server,"/schedule").body)>0~The response body is "0". What does the final boolean say?~false~true~null~The string contains a character, but its numeric value is zero.
sorted unique nonempty crew names in ascending order~[...new Set(crew.split(",").filter(Boolean))].sort()~The roster is Jo,Ada,Jo. What is the sorted unique result?~["Ada","Jo"]~["Jo","Ada"]~["Ada","Jo","Jo"]~Remove repeated names and then sort the copy.`)

const libraries=rows(`sum of distinct readings across all batches~_.sum(_.uniq(_.flatten(x)))~Two batches have [2,2] and [2,3]. What is the distinct sum?~5~9~7~Flatten before removing duplicates so the two from the second batch is also counted only once.
number of distinct items shared by both lists~_.intersection(x[0],x[1]).length~For [1,1,2] and [1,3], how many distinct items are shared?~1~2~3~Only one value belongs to both sets, even though it appears twice in the first list.
alphabetically sorted list of ports occurring more than once~_.sortBy(_.uniq(x).filter(p=>x.filter(v=>v===p).length>1))~Ports arrive in order B, A, B, C, A. Which list is returned last?~["A","B"]~["B","A"]~["A","B","C"]~C occurs only once. Sort the two remaining keys.
largest two distinct times, descending~_.take(_.sortedUniq(_.sortBy(x)).reverse(),2)~For [7,10,10,2], what two times are returned last?~[10,7]~[10,10]~[7,2]~Remove the duplicate before taking the first two in descending numeric order.
sum of the highest score recorded for each distinct name or zero for no players~_.sum(_.uniq(x.map(p=>p.name)).map(name=>Math.max(...x.filter(p=>p.name===name).map(p=>p.score))))~Jo scores 5 then 2 and Sam scores 3. What total survives?~8~5~10~Group by player before taking a maximum. The latest score need not be the best.`)

const extras=[[[2,2],[2,3]],[[1,1,2],[1,3]],["B","A","B","C","A"],[7,10,10,2],[{name:"Jo",score:5},{name:"Jo",score:2},{name:"Sam",score:3}]]
import {nameFunction} from "./applied-contracts"
function utility(id,j){
 if(id==="jslibs"&&j>=5){
  const exercise=chartExercise(j,6,true)
  const chart=exercise.spec.chart,n=[7,4,2,5,3][j-5]
  return {...exercise,hint:exercise.idea,edge:["A "+chart.title+" bar represents "+n+" units. At "+chart.scale+" pixels per unit, which y puts the bottom at 100?",String(100-chart.scale*n),String(chart.scale*n),String(100-n),exercise.idea]}
 }
 const [goal,expr,...edge]=(id==="node"?node:libraries)[j]
 const task=webExercise(id,j,6,[goal,expr]),w=task.spec.webTest
 const extra=id==="node"?{args:["Kai","03"],region:"north",files:{"crew.txt":"Jo,,Kai,Jo","note.txt":"north","audit.txt":"Kai\nKai\n"}}:extras[j]
 w.inputs=[...w.inputs,extra]
 nameFunction(id,j,task)
 return {...task,hint:edge[4],edge}
}

const quality=rows(`Which input tests the very first positive order?~1~0~49~The free empty order ends at zero. The smallest positive integer exercises the fee immediately after it.
Which input can expose a bug that loses duplicate names only on a long list?~["B","A","A"]~["A","A"]~["B","A","C"]~The bug needs three entries and a duplicate. A test covering only one condition cannot expose it.
A cancelled booking is unpaid and opted out. Should a notification be sent?~false~true~null~Each prerequisite must hold even when several conditions fail at once.
How much remains after a credit of 99?~119~99~120~Add the opening balance to the accepted credit. The maximum applies to the credit itself.
What does a parcel of 501 grams cost?~6~3~10~The first band ends at 500 and the second includes 501.
A label has two spaces between Jo and Li. What does trimming do to those spaces?~Keeps both~Removes both~Collapses them to one~Trimming affects the ends. Uppercasing keeps internal spaces intact.
Which string tests both case handling and a match at the beginning of a longer word?~Bayfront~bay~East bay~The capital B requires normalization and the rest tests a match shorter than the whole string.
What count should a,,b produce?~3~2~4~The two delimiters surround an empty field. It still counts.
Which name has only two letters after trimming despite a longer raw length?~“  Li ”~“ Liz ”~“ Anne ”~Validate the length after removing the surrounding spaces.
An overseas order has total zero. What shipping cost should a test expect?~12~8~0~The base fee of four and the overseas fee of eight both apply.`)
const suites=rows(`The fare service accidentally doubles instead of tripling a party of 7. What value must the test expect?~21~14~7~Specify the correct price independently of the faulty implementation.
Which input is inside the valid interval and is neither endpoint?~7~8~0~Checking an interior point exposes a service that accepts only the two endpoints.
Which input exposes a full check written as n == 8 instead of n >= 8?~9~8~0~Both checks agree at eight. A larger number separates them.
A reservation of one raises ValueError. What should a correct test have expected?~7~ValueError~8~One is the first allowed party size and consumes one of eight seats.
After saving 105, which value should path.read_text() equal?~The string "105"~The integer 105~The string "15"~Read the file as text. Preserve the zero in the middle of the number.
Two crew and seven visitors claim eight places. What does room return?~0~-1~1~The raw difference is negative but free space has a lower bound of zero.
The price rule changes at four. Which input distinguishes doubling from adding four just below that change?~3~4~6~At four both formulas give eight. At three they yield six and seven.
The patched clock returns 0. How long is the wait to 18?~18~0~17~Midnight is a valid clock reading, so subtract zero.
Which new input checks whether the converter adds a minimum fee of one hour to an empty duration?~0 minutes~60 minutes~120 minutes~At zero duration a forced minimum changes the result. At a whole hour it does not.
A service returns zero places left for every party of at least seven. Which party exposes the mistake while staying within capacity?~7~8~9~Seven should leave one place. Eight really does fill the service.`)

export function serviceRevision(c,j){
 const id=c.id
 if(id==="node"||id==="jslibs")return utility(id,j)
 if(id==="back"){
  const task=handlerExercise(j,6,true),inputs=task.spec.webTest.inputs
  const first=j%2===0
  const sample=first?inputs[0][1]:inputs[0][2]
  const prefix=!first&&[6,7,9].includes(j)?"After accepting "+JSON.stringify(inputs[0][0])+", ":"With a fresh store, "
  return {...task,hint:task.trace,edge:[prefix+"which X-Result value does "+JSON.stringify(sample)+" receive?",first?"first":"second",first?"second":"first","accepted",task.idea]}
 }
 if(id==="qa"){
  const task=testExercise(j,6,true)
  return {...task,hint:task.trace,edge:quality[j]}
 }
 if(id==="studio22")return {...pytestLab(c,j,9,true).task,edge:suites[j]}
}
