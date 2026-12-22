// The small Pier bundle and the main app share one toolbar and focus listener.
const fields='.cm-content[contenteditable="true"], #line, #pattern, #own11, #sourceCode, #listing, [data-code-field]'
const helpers={Python:"print()",Lua:"print()",JavaScript:"console.log()","Node.js":"console.log()",TypeScript:"console.log()",React:"console.log()",
  "C#":"Console.WriteLine()",Java:"System.out.println()","C++":"std::cout << ",Go:"fmt.Println()",Rust:"println!()",
  Ruby:"puts ",PHP:"echo ",SQL:"SELECT ",HTML:"<p></p>",CSS:"color: ",Shell:"echo ",Git:"git "}
export function identifiers(source){
  const names=new Set()
  const code=source.replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|(?:#|\/\/).*$/gm," ")
  const pattern=/(?:^|[;{(]\s*)\s*(?:(?:async\s+)?(?:def|function)\s+([a-zA-Z_$][\w$]*)\s*\(|(?:(?:let(?:\s+mut)?|local|const|var|int|float|double|long|string|String|bool|boolean|auto)\s+)?([a-zA-Z_$][\w$]*)\s*(?::\s*\w+\s*)?:?=(?!=|>))/gm
  for(const hit of code.matchAll(pattern))names.add(hit[1]||hit[2])
  return [...names].slice(-4)
}
export function typingAttributes(on){
  return {autocapitalize:on?"off":"sentences",autocorrect:on?"off":"on",autocomplete:"off",spellcheck:"false","data-gramm":"false","data-code-keyboard":on?"on":"off"}
}
export function installKeyboard(enabled=true){
  if(document.getElementById("phoneKeys")){
    document.dispatchEvent(new CustomEvent("keyboardPreference",{detail:enabled}))
    return
  }
  const keys=document.createElement("div")
  keys.id="phoneKeys"
  keys.hidden=true
  keys.setAttribute("role","toolbar")
  keys.setAttribute("aria-label","Code shortcuts")
  document.body.append(keys)
  const narrow=matchMedia("(max-width:900px), (pointer:coarse)")
  const viewport=window.visualViewport
  let field,frame
  const history=new WeakMap()
  const controller=node=>node.closest(".cm-editor")?.codeController
  function configure(node){
    const cm=controller(node)
    if(cm)cm.configure(enabled)
    else for(const [key,value] of Object.entries(typingAttributes(enabled)))node.setAttribute(key,value)
  }
  document.addEventListener("keyboardPreference",e=>{
    enabled=e.detail
    document.querySelectorAll(fields).forEach(configure)
  })
  let timer;
  function scheduleChips(){
    clearTimeout(timer)
    timer=setTimeout(chips,250)
  }
  function chips(){
    if(!field?.isConnected)return
    const names=identifiers(controller(field)?.text()??field.value??"")
    if(keys.dataset.names===names.join(" "))return
    keys.dataset.names=names.join(" ")
    const pos=keys.scrollLeft
    keys.querySelectorAll(".nameKey").forEach((button,i)=>{
      button.hidden=!names[i]
      button.textContent=names[i]||""
    })
    keys.scrollLeft=pos
  }
  function reveal(){
    if(!field)return
    cancelAnimationFrame(frame)
    frame=requestAnimationFrame(()=>{
      if(!field)return
      if(!field.isConnected)return hide()
      const top=viewport?.offsetTop||0,bottom=top+(viewport?.height||innerHeight)
      keys.style.bottom=Math.max(0,innerHeight-bottom)+"px"
      const rect=controller(field)?.cursor()||field.getBoundingClientRect()
      const dialog=field.closest("dialog")
      const upper=dialog?dialog.getBoundingClientRect().top+12:
        Math.max(top,document.querySelector('.reactive.dock')?.getBoundingClientRect().bottom||0,innerHeight>innerWidth?document.querySelector('#arcade:not([hidden])[data-panel="1"] #scene')?.getBoundingClientRect().bottom||0:0)+12
      const lower=bottom-keys.offsetHeight-16
      const scroller=dialog||window
      if(rect.bottom>lower)scroller.scrollBy(0,rect.bottom-lower)
      else if(rect.top<upper&&upper<lower-30)scroller.scrollBy(0,rect.top-upper)
    })
  }
  function hide(){
    clearTimeout(timer)
    keys.hidden=true
    if(keys.parentElement!==document.body)document.body.append(keys)
    field=null
  }
  function runTarget(){
    const root=field?.closest("dialog[open]")||document
    for(const id of ["#execute","#check26","#run26","#run","#ignite","#fire"]){
      const b=root.querySelector(id)
      if(b&&!b.hidden&&!b.disabled&&b.offsetParent!==null)return b
    }
    return null
  }
  function edit(symbol,identifier=false){
    if(!field?.isConnected)return hide()
    if(identifier){
      const cm=controller(field)
      if(cm)cm.insertText(symbol)
      else {field.setRangeText(symbol,field.selectionStart,field.selectionEnd,"end");field.dispatchEvent(new Event("input",{bubbles:true}))}
      return scheduleChips()
    }
    if(symbol==="Done"){field.blur();hide();return}
    if(symbol==="▶ Run"){
      const target=runTarget()
      field.blur();hide()
      target?.click()
      return
    }
    const cm=controller(field),text=symbol==="Indent"?"    ":symbol
    if(cm){
      if(symbol==="Undo")cm.undo()
      else cm.insertText(text)
    }else{
      const stack=history.get(field)||[]
      if(symbol==="Undo"){
        const saved=stack.pop()
        if(!saved||field.value!==saved.after)return
        field.value=saved.value
        field.setSelectionRange(saved.from,saved.to)
      }else{
        const {selectionStart:from,selectionEnd:to,value}=field
        if(field.maxLength>=0&&value.length+text.length-to+from>field.maxLength)return
        field.setRangeText(text,from,to,"end")
        stack.push({value,from,to,after:field.value})
        history.set(field,stack.slice(-100))
      }
      field.dispatchEvent(new Event("input",{bubbles:true}))
    }
    scheduleChips()
  }
  function show(node){
    if(!node?.matches(fields)||node.readOnly||node.disabled)return hide()
    if(node===field&&narrow.matches)return
    configure(node)
    if(!narrow.matches)return hide()
    field=node
    // A modal makes the rest of the document inert, including body toolbars.
    const dialog=node.closest("dialog")
    if(dialog)dialog.append(keys)
    const helper=helpers[controller(node)?.lang||node.dataset.language]
    const runnable=runTarget()?"▶ Run":""
    delete keys.dataset.names
    keys.replaceChildren()
    for(let i=0;i<4;i++){
      const b=document.createElement("button")
      b.type="button";b.className="nameKey"
      b.onclick=()=>edit(b.textContent,true)
      keys.append(b)
    }
    chips()
    for(const symbol of ["Indent",helper,"(",")",":","=",'"',"'", "[","]","{","}",";","<",">","+","-","/","_","Undo",runnable,"Done"].filter(Boolean)){
      const button=document.createElement("button")
      button.type="button"
      button.textContent=symbol
      if(symbol==="▶ Run")button.className="runKey"
      button.onmousedown=e=>e.preventDefault()
      button.onclick=()=>edit(symbol)
      keys.append(button)
    }
    keys.hidden=false
    keys.scrollLeft=0
    reveal()
  }
  document.addEventListener("focusin",e=>show(e.target),true)
  document.addEventListener("focusout",hide,true)
  keys.onmousedown=e=>e.preventDefault()
  keys.onpointerdown=e=>{if(e.target.closest("button"))e.preventDefault()}
  document.addEventListener("input",e=>{if(e.target===field)scheduleChips()})
  document.addEventListener("click",e=>{
    if(field&&!keys.contains(e.target)&&e.target.closest("button,summary,a"))field.blur()
  },true)
  narrow.addEventListener("change",()=>show(document.activeElement))
  viewport?.addEventListener("resize",reveal)
  if(!viewport)window.addEventListener("resize",reveal)
}
