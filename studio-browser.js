import {groups,lab,instructions} from "./series-lab"
const chapter=(idea,parts,...edge)=>[idea,parts,...edge]
const controls=[
 chapter("Query inside the supplied root so two copies of the same component stay independent. Set DOM properties on the returned elements.",[
  ["Set #dock value to x.port.","field.value=x.port"],["Set #echo text to x.note.","out.textContent=x.note"],["Set #save text to Save followed by a space and x.port.",'button.textContent="Save "+x.port'],["Set root.dataset.route to x.port.","root.dataset.route=x.port"]
 ],"Which query searches this component only?","root.querySelector","window.open","document.title"),
 chapter("Storage returns strings or null. Use ?? for a missing key so a saved empty string stays empty.",[
  ["Set the field to stored port, falling back to x.port.",'field.value=storage.getItem("port")??x.port'],["Show stored note, default No note.",'out.textContent=storage.getItem("note")??"No note"'],["Set dataset.mode on root to new for a missing port and saved otherwise.",'root.dataset.mode=storage.getItem("port")===null?"new":"saved"'],["Disable the button only when no port was saved.",'button.disabled=storage.getItem("port")===null']
 ],"An empty string was saved. What does getItem return?","An empty string","null","undefined"),
 chapter("Display text using textContent. The note can include angle brackets that must remain literal. A title can provide supplementary context.",[
  ["Show x.note exactly as text, with no child markup.","out.textContent=x.note"],["Use x.port for the output title.","out.title=x.port"],["Set the field placeholder to x.note.","field.placeholder=x.note"],["Name the button using x.port followed by a space and notes.",'button.textContent=x.port+" notes"']
 ],"Which property displays markup characters literally?","textContent","innerHTML","outerHTML"),
 chapter("Register a callback to save the current edit on click. Read the field at the time of the click so later edits are included.",[
  ["On click save field.value to port.",'button.onclick=()=>storage.setItem("port",field.value)'],["On click show Saved followed by a space and field.value.",'button.addEventListener("click",()=>out.textContent="Saved "+field.value)'],["On click store x.note under note.",'button.addEventListener("click",()=>storage.setItem("note",x.note))'],["On click copy the field value into root.dataset.last.",'button.addEventListener("click",()=>root.dataset.last=field.value)']
 ],"When must a click callback read the latest edit?","During the click","At installation","Before the page loads"),
 chapter("The input event fires for each edit. Use a fresh value every time, including when the field is cleared.",[
  ["On input show the current uppercase field text.",'field.oninput=()=>out.textContent=field.value.toUpperCase()'],["On input disable Save for blank or whitespace-only text.",'field.addEventListener("input",()=>button.disabled=!field.value.trim())'],["On input store the current text length in root.dataset.length.",'field.addEventListener("input",()=>root.dataset.length=field.value.length)'],["On input save trimmed text under draft.",'field.addEventListener("input",()=>storage.setItem("draft",field.value.trim()))']
 ],"Which event observes each typed edit?","input","load","submit"),
 chapter("A quota error should leave an edit available. storage.setItem can throw in this sandbox. Wrap each write, including writes from callbacks.",[
  ["On click try to store field.value under port. Show Saved on success or Retry on failure.",'button.onclick=()=>{try{storage.setItem("port",field.value);out.textContent="Saved"}catch{out.textContent="Retry"}}'],["On click try to save x.note under note. Set root.dataset.state to ok or failed.",'button.addEventListener("click",()=>{try{storage.setItem("note",x.note);root.dataset.state="ok"}catch{root.dataset.state="failed"}})'],["On click try to save draft using field.value. Set button text to Done or Try again.",'button.addEventListener("click",()=>{try{storage.setItem("draft",field.value);button.textContent="Done"}catch{button.textContent="Try again"}})'],["On click try to write x.port under backup. Set field.title to Stored or Unsaved.",'button.addEventListener("click",()=>{try{storage.setItem("backup",x.port);field.title="Stored"}catch{field.title="Unsaved"}})']
 ],"A quota error interrupts a save. Which action preserves work?","Keep the field value","Clear the field","Remove every key"),
 chapter("The simulator calls a ResizeObserver callback with a contentRect. Read each new width. Observe root, since other elements can have different sizes.",[
  ["Set root.dataset.layout to narrow below 480 and wide otherwise.",'new ResizeObserver(([r])=>root.dataset.layout=r.contentRect.width<480?"narrow":"wide").observe(root)'],["Show the width followed by px without spaces.",'new ResizeObserver(([r])=>out.textContent=r.contentRect.width+"px").observe(root)'],["Change button text to Go below 320 and Save otherwise.",'new ResizeObserver(([r])=>button.textContent=r.contentRect.width<320?"Go":"Save").observe(root)'],["Set field.size to width divided by 20, rounded down.",'new ResizeObserver(([r])=>field.size=Math.floor(r.contentRect.width/20)).observe(root)']
 ],"At 480 pixels which layout is selected?","wide","narrow","hidden"),
 chapter("A fetch can finish after the user has left. Connect one AbortController to the supplied local fetch. Aborting its signal stops the pending request. No request leaves the preview.",[
  ["On stop abort a controller and display its signal.aborted flag.",'signal.addEventListener("abort",()=>out.textContent=signal.aborted)'],["Set root.dataset.cancel to yes when a signal aborts on stop.",'signal.addEventListener("abort",()=>root.dataset.cancel="yes")'],["Disable the button on the abort signal following stop.",'signal.addEventListener("abort",()=>button.disabled=true)'],["Clear the field on the abort signal following stop.",'signal.addEventListener("abort",()=>field.value="")']
 ],"Which property becomes true on cancellation?","signal.aborted","signal.complete","signal.active"),
 chapter("Use JSON.parse on the stored session string. A missing or malformed record should fall back to a usable object.",[
  ["Restore the field from state.port or x.port.","field.value=state.port??x.port"],["Restore output from state.note or an empty string.",'out.textContent=state.note??""'],["Use root.dataset.count for state.count with zero as default.","root.dataset.count=state.count??0"],["Disable the button when no state.port is present.","button.disabled=!state.port"]
 ],"What can happen to JSON.parse with an incomplete record?","It throws","It returns zero","It removes the key"),
 chapter("An offline note editor should restore the last saved draft, preview edits immediately and save only on an explicit click.",[
  ["Restore the field from draft or x.note.",'field.value=storage.getItem("draft")??x.note'],["On input mirror the exact field text in the output.",'field.oninput=()=>out.textContent=field.value'],["On click store the latest field value under draft.",'button.onclick=()=>storage.setItem("draft",field.value)'],["On click mark root.dataset.saved with the length of the field text.",'button.addEventListener("click",()=>root.dataset.saved=field.value.length)']
 ],"Which event commits a draft in this design?","click","input","resize")
]
export const browserFixture='<label>Dock <input id="dock"></label><button id="save">Save</button><output id="echo"></output>'
export function browserLab(c,j,k){
 const [idea,parts,...edge]=controls[j],ids=groups[k]
 const common='const field=root.querySelector("#dock"), out=root.querySelector("#echo"), button=root.querySelector("#save")'
 const load=j===7?'\n  const controller=new AbortController()\n  const signal=controller.signal\n  fetch("/trips",{signal}).catch(error=>{if(error.name!=="AbortError")throw error})\n  root.addEventListener("stop",()=>controller.abort())':j===8?'\n  let state={}\n  try{state=JSON.parse(storage.getItem("session")??"{}")}catch{}':''
 const program=is=>'function install(root,storage,x){\n  '+common+load+'\n  '+is.map(i=>parts[i][1]).join("\n  ")+'\n}'
 const answer=program(ids)
 const goal='Implement install(root,storage,x). root contains '+browserFixture+'. Use field for #dock, out for #echo and button for #save. x contains port and note. The in-memory storage API provides getItem, setItem and removeItem. '+(j===7?'Start one local request with fetch("/trips",{signal}) using an AbortController signal. Catch the AbortError. Abort that request when root receives stop. Use signal.addEventListener("abort", ...) for each effect. ':j===8?"Read state from session, falling back to {}. ":"")+"\n"+instructions(parts,ids)
 const n=k+2
 const prompts=[
  ["The first matching button says Stop "+n+". The next one says Stop "+(n+1)+". What is the text of root.querySelector('button')?","Stop "+n],
  ["The missing key uses ?? "+n+". What number is returned?",n],
  ["How many characters are displayed by textContent with "+n+" angle brackets?",n],
  ["There are "+(n+3)+" input events and "+n+" clicks. How many writes does a single click handler make if it saves once per click?",n],
  ["A user types "+n+" characters and deletes one. What length remains?",n-1],
  ["Of "+n+" saves, one throws. How many succeeded?",n-1],
  ["A "+(301+n*20)+"px panel fits how many whole 20px slots?",15+n],
  ["You abort "+n+" different controllers. How many signals become aborted?",n],
  ["A session contains "+JSON.stringify({count:n})+". Give state.count after parsing.",n],
  ["After saving "+n+" characters you append three without clicking. What is the saved length?",n]
 ]
 return lab(c,j,k,{lang:"JavaScript",ext:"js",view:true,idea,sample:program([(ids.at(-1)+1)%4]),trace:idea,goal,answer,title:parts[ids.at(-1)][0],start:k<8?program(ids.slice(0,-1)):"",
  spec:{workshopId:c.id,studioFrame:{engine:"browser",reference:answer,fixture:browserFixture,chapter:j}},forecast:[...prompts[j],idea],edge})
}
