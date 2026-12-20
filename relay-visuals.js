import {rows} from "./series-lab"

// These summaries are additional observations. Keep the chapter's full
// chart or installed control, including its existing listeners and labels.
const plot=rows(`the demand minus solar at each hour, keeping negative values~v-x.other[i]~Load 4 and solar 7 give which signed reading?~-3~3~0~Subtract solar at the same index. A surplus gives a negative result.
unmet demand at each hour, floored at zero~Math.max(0,v-x.other[i])~Load 2 is covered by 5 solar. How much is unmet?~0~-3~3~A surplus cannot make unmet demand negative.
change from the preceding load with zero for the first reading~i?v-x.load[i-1]:0~For loads [5,3,7] what is the second change entry?~-2~2~4~Compare the second value with the first and keep the sign.
a string consisting of the hour, a slash and the load with no spaces~x.hours[i]+"/"+v~Hour 9 has load 0. Which text represents the point?~9/0~0/9~9/~A zero reading is a value. Attach it after the slash.
the load converted from kW to watts~v*1000~How many watts does a load of 2.5 kW represent?~2500~250~0.0025~One kilowatt contains a thousand watts.
the largest load observed so far including the current point~Math.max(...x.load.slice(0,i+1))~Given [4,1,8], what goes in the second position?~4~1~8~The prefix ends before the future peak. Four is the largest reading so far.
true if solar covers the entire load and false otherwise~x.other[i]>=v~Load and solar both equal 3. Is the reading covered?~true~false~null~Equality means there is no shortfall.
the number of units above six, floored at zero~Math.max(0,v-6)~Which value accompanies a load of exactly six?~0~6~1~The marker can highlight a threshold reading without any excess.
the one-based position of each reading in the original dataset~i+1~The third point moves into a zoomed view by itself. What position does it retain?~3~1~2~A viewport change leaves the source order intact.
solar surplus at each hour, floored at zero~Math.max(0,x.other[i]-v)~Load 1 and solar 6 give what surplus?~5~-5~7~Only solar above the load becomes surplus.`)

const drawing=rows(`total of all n values~d3.sum(rows,d=>d.n)~The counts are 4, 0 and 3. What total goes on the root?~7~4~3~Include every observation in the sum.
number of ports with positive n~rows.filter(d=>d.n>0).length~Three of five ports have zero counts. What is the summary?~2~3~5~Count only records above zero.
comma-separated port names in data order with no extra spaces~rows.map(d=>d.port).join(",")~Rows arrive as Oak then Bay. What text should be stored?~Oak,Bay~Bay,Oak~Oak Bay~The data order determines the list. Alphabetical order could mislabel a row.
height of the row area at 24 pixels per row~24*rows.length~How many pixels are needed for three rows?~72~48~54~The last row starts at 48 and still needs its own allocation.
total people at three per arrival~3*d3.sum(rows,d=>d.n)~Two ports report 4 and 2 arrivals. How many people are represented?~18~6~12~Combine the arrivals across ports and convert to people.
largest count in the current dataset~d3.max(rows,d=>d.n)~Counts drop from [7,8] to [1,4]. What is the new maximum?~4~8~1~Recompute the domain from the current rows.
number of readings at or above the midpoint of the 0 to 10 domain~rows.filter(d=>d.n>=5).length~Counts are 4, 5 and 10. How many reach the midpoint?~2~1~3~The midpoint itself satisfies the inclusive comparison.
comma-separated keys sorted alphabetically without spaces, preserving drawing order~rows.map(d=>d.port).sort().join(",")~The same two keys Bay and Oak exchange positions. What summary follows?~Bay,Oak~Oak,Bay~Bay,Oak,Bay,Oak~Sorting a separate key list changes neither the bound rows nor node identity.
first port with a zero count, or the word none if all counts are positive~rows.find(d=>d.n===0)?.port??"none"~Oak and Bay are both zero in that order. Which name is reported?~Oak~Bay~none~Find stops at the first match.
number of bars tied at the maximum count~rows.filter(d=>d.n===d3.max(rows,r=>r.n)).length~The counts are 5, 1, 5. How many bars reach the maximum?~2~1~5~Find the largest number before counting every occurrence.`)

const browser=rows(`the current field text in uppercase~field.value.toUpperCase()~Type Bay after installation. Which value goes in dataset.review?~BAY~Bay~bay~The new value is derived from the edited field.
the word blank for whitespace-only or empty text and present otherwise~field.value.trim()?"present":"blank"~What value should three spaces produce?~blank~present~missing~Trim before checking for content.
the trimmed field length~field.value.trim().length~Type “ Jo ”. Which length goes into the dataset?~2~4~3~Remove spaces at both ends before counting.
the word saved when the field exactly equals the port in storage, otherwise edited~field.value===storage.getItem("port")?"saved":"edited"~A saved port is Bay. The user types bay. What is recorded before saving?~edited~saved~blank~Equality includes letter case. The typed value differs from the last save.
the remaining character allowance out of eight, floored at zero~Math.max(0,8-field.value.length)~A user enters ten characters. How many remain?~0~-2~2~The budget cannot fall below zero.
the number of ordinary spaces in the field~field.value.split(" ").length-1~How many spaces appear in “A  B ” including the last one?~3~2~1~Each separating space adds one more split, including adjacent and trailing spaces.
the field length capped at four~Math.min(4,field.value.length)~Resizing leaves a seven-character field unchanged. What is its capped length?~4~7~3~Resizing the view does not change the field text.
the word empty if the field is empty and ready otherwise~field.value.length?"ready":"empty"~The user clears the field before cancelling. What value was set by the edit?~empty~ready~cancelled~An input event and a later cancellation are separate events.
the field text in lowercase with outside whitespace removed~field.value.trim().toLowerCase()~A loaded name is “  OAK Bay ”. What text is stored in the review attribute?~oak bay~OAK Bay~oakbay~Keep the space between words when normalizing the case.
the word same if the current field equals the last saved draft and different otherwise~field.value===storage.getItem("draft")?"same":"different"~The draft is saved as Oak. The user types Oak twice in succession without another save. Which word describes the last edit?~same~different~empty~Compare the current text against storage rather than counting events.`)

export function visualRevision(id,j,t){
 const bank={studio21:plot,studio26:drawing,studio27:browser}[id]
 if(!bank)return null
 const [goal,expr,...edge]=bank[j]
 const frame=t.spec.studioFrame
 let request,answer,inputs=frame.inputs
 if(id==="studio21"){
  request="Also set customdata on the first trace. Return one entry per original hour giving "+goal+"."
  answer=t.answer.replace("return {data,layout,table}","t.customdata=x.load.map((v,i)=>"+expr+")\n  return {data,layout,table}")
  inputs=[...inputs,{hours:[6,7,9,15],load:[0,6,3,6],other:[0,2,7,6]}]
 }else if(id==="studio26"){
  request="Also set the data-summary attribute on the SVG root on every draw. Use the "+goal+". Inputs are nonempty."
  answer=t.answer.slice(0,-1)+'  svg.attr("data-summary",'+expr+')\n}'
  inputs=[...inputs,[{port:"North",n:5},{port:"Bay",n:5},{port:"Dock",n:0}]]
 }else{
  request="Also set root.dataset.review once after setup and again on every input event. Store "+goal+". Only those events update this attribute. Do not replace the other handlers."
  answer=t.answer.slice(0,-1)+'  function review(){root.dataset.review='+expr+'}\n  review()\n  field.addEventListener("input",review)\n}'
 }
 return {topic:t.topic+"\n"+request,answer,hint:edge[4],edge,spec:{studioFrame:{...frame,inputs,reference:answer}}}
}
