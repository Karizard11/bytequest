import {lab,groups,instructions} from "./series-lab"

const line=(goal,code,selector,text,...rules)=>[goal,code,...(text?[["text",selector,text]]:[]),...rules]
const marker=(id,text)=>line("Give p#"+id+" the text “"+text+"”. Set explicit solid foreground and background colors with contrast at least 4.5 to 1.",
 '<p id="'+id+'" style="color:#163453;background-color:white">'+text+'</p>',"p#"+id,text,["contrast","p#"+id])
const action=(id,text,outline=false)=>line("Add button#"+id+" of type button named “"+text+"” in normal keyboard order."+(outline?" For this exercise keep a visible solid outline at least 2px thick.":""),
 '<button id="'+id+'" type="button"'+(outline?' style="outline:3px solid navy"':'')+'>'+text+'</button>',"button#"+id+"[type=button]",text,["focus","#"+id],...(outline?[["outline","#"+id]]:[]))
function field(id,text,problem=""){
 const extra=problem?' aria-invalid="true" aria-describedby="'+id+'-error"':""
 const help=problem?'<p id="'+id+'-error">'+problem+'</p>':""
 return line("Connect a visible “"+text+"” label to input#"+id+" in normal keyboard order."+(problem?" Mark it invalid and use aria-describedby to link it to p#"+id+"-error with text “"+problem+"”.":""),
  '<label for="'+id+'">'+text+'</label><input id="'+id+'"'+extra+'>'+help,"",null,
  ["label","input#"+id,text],["focus","#"+id],...(problem?[["has",'input#'+id+'[aria-invalid=true][aria-describedby="'+id+'-error"]',"Mark the error and link the explanation."],["text","p#"+id+"-error",problem]]:[]))
}
const notice=(id,text,role="status")=>line("Add p#"+id+" with role "+role+" and text “"+text+"”.",'<p id="'+id+'" role="'+role+'">'+text+'</p>',"p#"+id+"[role="+role+"]",text)
const region=(id,text)=>line("Add div#"+id+" with polite live announcements, atomic updates and text “"+text+"”.",'<div id="'+id+'" aria-live="polite" aria-atomic="true">'+text+'</div>',"div#"+id+"[aria-live=polite][aria-atomic=true]",text)
const jump=(id,text)=>line("Add a keyboard link named “"+text+"” to #"+id+" before a section with that id.",
 '<a href="#'+id+'">'+text+'</a><section id="'+id+'"></section>',"a[href='#"+id+"']",text,["focus","a[href='#"+id+"']"],["order","a[href='#"+id+"']","section#"+id])
const readable=(id,text)=>line("Give p#"+id+" text “"+text+"” and an inline rem font size of at least 1. Allow wrapping.",
 '<p id="'+id+'" style="font-size:1.2rem">'+text+'</p>',"p#"+id,text,["scalable","p#"+id])
const chapters=[
 ["Make information readable without depending on color alone. Use inline colors and test a 4.5 to 1 ratio for normal text. The check assumes opaque flat colors.",
 [marker("route","Bay service"),marker("price","Fare R20"),marker("open","Boarding now"),marker("delay","Delayed 5 min")],
 "Which contrast clears the target?","5 to 1","3 to 1","2 to 1"],
 ["Keep native controls in keyboard order. A persistent outline demonstrates its dimensions. In a full stylesheet, use :focus-visible for a keyboard-specific indicator.",
 [action("back","Go back",true),action("next","Next trip",true),action("choose","Select route",true),action("help","Get help",true)],
 "Which style makes the outline visible?","3px solid navy","0 solid navy","none"],
 ["A field needs a visible, persistent label. The for value matches its id exactly. A placeholder disappears when typing begins.",
 [field("port","Departure port"),field("party","Passengers"),field("day","Travel date"),field("contact","Contact name")],
 "A label uses for=party. What must equal party?","Input id","Input type","Input value"],
 ["A native button supports keyboard activation without custom scripting. Give it a specific action name. Set type explicitly to avoid accidental form submission.",
 [action("minus","Remove seat"),action("plus","Add seat"),action("reset","Clear seats"),action("review","Review seats")],
 "Which element provides native keyboard activation?","button","span","div"],
 ["Use status for routine updates and reserve alert for urgent interruptions. This preview checks markup. Test real announcements with assistive technology too.",
 [notice("availability","Seats available"),notice("count","Two selected"),notice("expiry","Hold expired","alert"),notice("saved","Draft saved")],
 "What role fits a routine save confirmation?","status","alert","heading"],
 ["Describe how to recover. Connect each invalid field to its own visible message. A red border alone cannot explain a correction.",
 [field("seats","Seats","Choose 1 to 8"),field("name","Name","Enter your name"),field("email","Email","Include an at sign"),field("code","Booking code","Enter six letters")],
 "Which attribute points to a correction message?","aria-describedby","aria-invalid","placeholder"],
 ["Give keyboard users a route past repeated content. A same-page link needs an existing target and a meaningful name. Keep source order logical.",
 [jump("routes","Skip to routes"),jump("times","Skip to times"),jump("prices","Skip to fares"),jump("booking","Skip to booking")],
 "Which href targets the element with id times?","#times","times",".times"],
 ["Relative units follow the root text size. Keep text free to wrap. Check browser zoom and reflow on a small display after automated checks.",
 [readable("title","Afternoon crossing"),readable("time","Departure at noon"),readable("dock","Central pier"),readable("access","Ramp available")],
 "If the root is 20px, what size is 1.5rem?","30px","15px","20px"],
 ["A polite live region avoids interrupting the current announcement. Atomic updates ask for the full message when only one value changes.",
 [region("stop","Next stop East"),region("left","Three seats left"),region("fare","Total R60"),region("gate","Gate four")],
 "Which attribute requests a complete announcement?","aria-atomic","aria-hidden","aria-invalid"],
 ["Combine readable details, a named field, a keyboard action and a status region in a small booking kiosk. Test each part again in reading order.",
 [marker("trip","Ferry to East"),field("quantity","Seat count"),action("reserve","Reserve seats",true),notice("result","Ready to book")],
 "What should follow Reserve seats in reading order?","Booking status","The quantity field","The trip heading"]
]
// Keep the markup in each question so browser checks exercise the learner's example.
function keyboardPreview(k){
 const [attrs,tabs,answer,why]=[
  [["",""],1,"port","With no overrides, Tab follows document order."],
  [["disabled",""],1,"day","A disabled field is skipped."],
  [['tabindex="-1"',"",""],2,"party","A negative tabindex skips port, so the two stops are day and party."],
  [["readonly",""],1,"port","Read-only text can still receive keyboard focus."],
  [["",'tabindex="0"',""],2,"day","Zero keeps the field in normal order."],
  [["hidden","",""],1,"day","The hidden field has no place in the Tab sequence."],
  [["","disabled",""],2,"party","The disabled middle field is skipped."],
  [['tabindex="0"','tabindex="-1"',"",""],3,"email","The three stops are port, party and email."],
  [["disabled","readonly","hidden",""],2,"email","Read-only day remains in the order. Hidden party and disabled port do not."]
 ][k]
 const html=attrs.map((a,i)=>'<input id="'+["port","day","party","email"][i]+'"'+(a?" "+a:"")+">").join("\n")
 return ["Start before these text fields. Press Tab "+tabs+" time"+(tabs===1?"":"s")+". Enter the focused id without #.\n"+html,answer,why]
}
function buttonPreview(k){
 const [attrs,clicks,answer,why]=[
  ['type="button"',1,0,"A plain action button has no default submit action."],
  ['type="submit"',1,1,"An enabled submit button requests submission."],
  ["",2,2,"Inside this form the omitted type defaults to submit."],
  ['type="submit" disabled',2,0,"A disabled control ignores clicks."],
  ['type="reset"',1,0,"Reset restores the fields without submitting."],
  ['type="submit" tabindex="-1"',3,3,"Leaving the Tab sequence does not block pointer clicks."],
  ['type="button" name="submit"',2,0,"The name does not change the button type."],
  ['type="submit" aria-disabled="true"',2,2,"ARIA alone does not suppress native clicks. Use disabled or implement the behavior."],
  ['type="submit" aria-label="Save"',1,1,"An accessible name does not change the default action."]
 ][k]
 return ["Count submit events. The form prevents navigation on every submit. Try "+clicks+" pointer click"+(clicks===1?"":"s")+" on Save. Enter the number of submits.\n<form><button"+(attrs?" "+attrs:"")+">Save</button></form>",answer,why]
}
function noticePreview(k){
 const [event,role,reason]=[
  ["A draft was saved in the background.","status","The user can keep typing."],
  ["The reservation just expired. Stop payment immediately.","alert","Continuing now could charge for an expired hold."],
  ["The filter finished and found four trips.","status","A search result can wait for a pause."],
  ["The selected sailing was cancelled during checkout. Choose again immediately.","alert","The current purchase cannot continue."],
  ["A passenger was added to the list.","status","An expected count change needs no interruption."],
  ["Autosave failed and unsaved work will be lost on exit. Act now.","alert","The risk of data loss is urgent."],
  ["A receipt was sent as requested.","status","The confirmation is routine."],
  ["Payment failed and the last seat releases in ten seconds. Retry now.","alert","There is an immediate deadline."],
  ["The fare was recalculated after removing a seat.","status","This update follows the user's own action."]
 ][k]
 return ["Choose the role for this message. Type status for a routine update or alert for an urgent interruption.\n"+event,role,reason]
}
function announcementPreview(k){
 const [prefix,old,next,suffix,whole]=[
  ["Gate ","B","C","",true],["Seats ","5","3","",false],
  ["","2","1"," left",true],["Stop ","Bay","East","",false],
  ["Total R","40","60","",true],["","4","7"," min",false],
  ["Pier ","3","4"," open",true],["Board at ","11","12","",false],
  ["Next ","East","Bay"," ferry",true]
 ][k]
 const html='<div aria-live="polite" aria-atomic="'+whole+'">'+prefix+'<span>'+old+'</span>'+suffix+'</div>'
 return ['In this simulation, true reads the whole region and false reads just the changed span. Replace “'+old+'” with “'+next+'”. Type the resulting announcement exactly.\n'+html,
  whole?prefix+next+suffix:next,(whole?"Keep the surrounding words when the span changes.":"Only the new span text is requested in this model.")+" Check real behavior with a screen reader."]
}

export function accessSeries(c,j,k){
 const [idea,parts,...edge]=chapters[j],ids=groups[k],selected=ids.map(i=>parts[i])
 const html=selected.flatMap(row=>row.slice(2))
 const code=list=>list.map(row=>row[1]).join("\n")
 const sample=parts[(ids.at(-1)+1)%4][1]
 const trace="Check the visible text, the exact id and the control’s native behaviour. "+idea
 const n=k+1
 const forecasts=[
  ["At a contrast of "+n+" to 1, does normal text meet 4.5 to 1? Enter yes or no.",n>=4.5?"yes":"no"],
  k<9&&keyboardPreview(k),
  ['<label for="trip'+n+'">Port</label> Which input id connects it?',"trip"+n],
  k<9&&buttonPreview(k),
  k<9&&noticePreview(k),
  ['aria-describedby="fix'+n+'" needs which message id?',"fix"+n],
  ['<section id="stop'+n+'"> needs what same-page href?',"#stop"+n],
  ["The root size is "+(12+n)+"px. Enter the pixel count for 2rem.",2*(12+n)],
  k<9&&announcementPreview(k),
  ['The label uses for="count'+n+'". Enter the matching input id.',"count"+n]
 ]
 const start=k<3?sample:k<8?code(selected.slice(0,-1)):""
 if(j===9&&ids.length>1)html.push(["order",...ids.map(i=>["#trip","#quantity","#reserve","#result"][i])])
 return lab(c,j,k,{lang:"HTML",ext:"html",view:true,idea,sample,trace,title:parts[ids.at(-1)][0],goal:"Write an HTML fragment. Use inline styles for this preview.\n"+instructions(parts,ids)+(j===9?"\nPreserve this reading order.":""),
  answer:code(selected),start,spec:{html,workshopId:c.id},forecast:k<9?[forecasts[j][0],forecasts[j][1],forecasts[j][2]||trace]:null,edge})
}

// Recombine earlier techniques in a new flow. Validate the reading order
// as well as the semantics of every part, including keyboard destinations.
export function accessibleRevision(j){
 const [hint,parts]=[
  ["High contrast and text size solve different problems. Keep the message readable without color cues.",[marker("pier","North pier"),readable("departure","Leaves at noon"),marker("fare","Ticket R40"),notice("delay","Route delayed")]],
  ["Make the search field and both actions reachable. The outline needs to remain visible on its background.",[field("search","Find a route"),action("find","Search",true),action("reset","Clear search",true),notice("hits","Two routes")]],
  ["A label names the field. The error explanation needs a separate connection.",[field("from","Starting port"),field("to","Destination","Choose another port"),action("swap","Swap ports"),notice("route","Check destination","alert")]],
  ["A keyboard user should reach reserve before cancel. Preserve the requested order in the markup.",[field("party","Group size"),action("hold","Hold places",true),action("cancel","Release hold",true),region("held","Hold updated")]],
  ["Reserve urgent interruption for a failed save. A normal update should be less disruptive.",[action("save","Save trip"),notice("saving","Saving trip"),notice("error","Save failed","alert"),action("again","Retry save",true)]],
  ["Associate each error with the field it explains. Do not point two fields to the same error.",[field("date","Travel date","Choose a future day"),field("time","Departure time","Enter a time"),action("check","Check times"),notice("review","Fix two fields","alert")]],
  ["Place the skip link before the destination and keep the action in the ordinary tab sequence.",[jump("results","Skip to matches"),readable("heading","Search results"),action("choose","Choose crossing",true),notice("picked","No selection")]],
  ["Use scalable text for the route details. Do not rely on a fixed pixel size to convey emphasis.",[readable("dock","Oak pier"),readable("when","Arrive by nine"),marker("warning","Gate closing"),action("more","Show map",true)]],
  ["A complete announcement should include the label as well as the new value. Keep the separate failure urgent.",[action("renew","Extend time"),region("time","Five minutes left"),region("price","New total R40"),notice("denied","Extension denied","alert")]],
  ["Check the flow from explanation to correction, action and confirmation. Each error needs its own accessible description.",[marker("summary","Change booking"),field("code","Booking code","Enter six digits"),action("submit","Update booking",true),region("reply","Awaiting correction")]]
 ][j]
 const ids=parts.map(([,code])=>"#"+code.match(/\bid="([^"]+)"/)[1])
 return {topic:"Write an HTML fragment with inline styles. Put these parts in reading order.\n"+instructions(parts,[0,1,2,3]),
  answer:parts.map(p=>p[1]).join("\n"),hint,html:[...parts.flatMap(p=>p.slice(2)),["order",...ids]]}
}
