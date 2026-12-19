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
export function accessSeries(c,j,k){
 const [idea,parts,...edge]=chapters[j],ids=groups[k],selected=ids.map(i=>parts[i])
 const html=selected.flatMap(row=>row.slice(2))
 const code=list=>list.map(row=>row[1]).join("\n")
 const sample=parts[(ids.at(-1)+1)%4][1]
 const trace="Check the visible text, the exact id and the control’s native behaviour. "+idea
 const n=k+1
 const forecasts=[
  ["At a contrast of "+n+" to 1, does normal text meet 4.5 to 1? Enter yes or no.",n>=4.5?"yes":"no"],
  ["Which tabindex keeps a button in normal order, 0 or "+n+"?",0],
  ['<label for="trip'+n+'">Port</label> Which input id connects it?',"trip"+n],
  ["Of "+(n+2)+" native buttons, "+n+" are disabled. How many remain available?",2],
  ["A routine update reports "+n+" seats. Enter the appropriate role, status or alert.","status"],
  ['aria-describedby="fix'+n+'" needs which message id?',"fix"+n],
  ['<section id="stop'+n+'"> needs what same-page href?',"#stop"+n],
  ["The root size is "+(12+n)+"px. Enter the pixel count for 2rem.",2*(12+n)],
  ["Only the digit "+n+" changes. Which aria-atomic value asks for the entire phrase?","true"],
  ['The label uses for="count'+n+'". Enter the matching input id.',"count"+n]
 ]
 const start=k<3?sample:k<8?code(selected.slice(0,-1)):""
 if(j===9&&ids.length>1)html.push(["order",...ids.map(i=>["#trip","#quantity","#reserve","#result"][i])])
 return lab(c,j,k,{lang:"HTML",ext:"html",view:true,idea,sample,trace,title:parts[ids.at(-1)][0],goal:"Write an HTML fragment. Use inline styles for this preview.\n"+instructions(parts,ids)+(j===9?"\nPreserve this reading order.":""),
  answer:code(selected),start,spec:{html,workshopId:c.id},forecast:[...forecasts[j],trace],edge})
}
