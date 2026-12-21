// The Pier and main app are separate bundles in one document. Share a session
// so loading the app cannot discard queued Pier events or add a second observer.
const KEY="bytequest-playtest-log", ON="bytequest-playtest-on", LIMIT=3000
const short=value=>String(value??"").replace(/\s+/g," ").trim().slice(0,140)
const session=()=>document[Symbol.for("bytequest.playtest")]
export function logEvent(type,detail=""){
  const s=session()
  if(!s)return
  if(type==="view")s.view=short(detail)
  if(!s.enabled)return
  s.rows.push({t:new Date().toISOString(),type,view:s.view,detail:short(detail)})
  if(s.rows.length>LIMIT)s.rows.shift()
  s.update?.()
  s.dirty=true
  s.timer??=setTimeout(s.flush,250)
}
export function startPlaytestLog(){
  if(session())return
  const s=document[Symbol.for("bytequest.playtest")]={rows:[],enabled:false,view:document.title}
  try {
    s.enabled=localStorage.getItem(ON)==="1"
    const rows=JSON.parse(localStorage.getItem(KEY)||"[]")
    if(Array.isArray(rows))s.rows=rows.filter(r=>r&&typeof r.t==="string").slice(-LIMIT)
  }catch{s.warning="Could not read the saved log. New events may only last until this page closes."}
  s.flush=()=>{
    clearTimeout(s.timer)
    s.timer=null
    if(!s.dirty)return
    try{
      localStorage.setItem(ON,s.enabled?"1":"0")
      localStorage.setItem(KEY,JSON.stringify(s.rows))
      s.dirty=false
      s.warning=""
    }catch{s.warning="Storage unavailable. Copy or export this log before you leave."}
    s.update?.()
  }
  window.addEventListener("pagehide",s.flush)
  document.addEventListener("visibilitychange",()=>{if(document.hidden)s.flush()})
  window.addEventListener("error",()=>logEvent("error","Page error"))
  window.addEventListener("unhandledrejection",()=>logEvent("error","Unhandled operation"))
  document.addEventListener("click",event=>{
    const el=event.target.closest?.("button, summary, [role=button]")
    if(!el||el.closest(".cm-editor,#phoneKeys,.playtestPanel"))return
    logEvent("press",el.getAttribute("aria-label")||el.innerText||el.textContent||el.title)
  },true)
  // Only watch known game status labels. Console output, previews and error
  // traces can include learner input and are deliberately excluded.
  new MutationObserver(records=>{
    if(!s.enabled)return
    const changed=new Set()
    for(const r of records){
      const node=r.target.nodeType===1?r.target:r.target.parentElement
      const host=node?.closest("#statusText,.runState,.verdict,.pier p[role=status]")
      if(host)changed.add(host)
    }
    for(const host of changed){
      const text=short(host.innerText||host.textContent)
      if(text)logEvent("feedback",text)
    }
  }).observe(document.body,{childList:true,subtree:true,characterData:true})
  logEvent("session","Page opened")
}
export function playtestCSV(rows){
  const cell=v=>'"'+String(v??"").replace(/"/g,'""')+'"'
  return ["time,event,screen,detail",...rows.map(r=>[r.t,r.type,r.view,r.detail].map(cell).join(","))].join("\r\n")
}
export function addPlaytestPanel(host){
  startPlaytestLog()
  const s=session(),panel=document.createElement("section")
  panel.className="moveProgress playtestPanel"
  panel.innerHTML=`<h3>Playtest log</h3>
    <p>Record screens, buttons and results on this device across profiles. Code and keystrokes stay out of the log. Only the latest 3,000 events are kept.</p>
    <div class="moveActions">
      <button class="subtle" data-play="toggle"></button>
      <button class="subtle" data-play="export">Export CSV</button>
      <button class="subtle" data-play="view" aria-expanded="false">View / Copy log</button>
      <button class="subtle" data-play="clear">Clear log</button>
    </div><p class="logCount" role="status"></p>
    <div hidden><textarea readonly aria-label="Playtest CSV" rows="8" wrap="off" style="width:100%;max-height:30vh;overflow:auto"></textarea>
    <button class="subtle" data-play="copy">Copy CSV</button><span role="status"></span></div>`
  const button=name=>panel.querySelector('[data-play="'+name+'"]')
  const preview=panel.querySelector("textarea")
  host.append(panel)
  s.update=()=>{
    if(!panel.isConnected){s.update=null;return}
    button("toggle").setAttribute("aria-pressed",s.enabled)
    button("toggle").textContent=s.enabled?"Turn off":"Turn on"
    for(const name of ["view","export","clear"])button(name).disabled=!s.rows.length
    panel.querySelector(".logCount").textContent=[s.enabled?"Recording":"Off",s.rows.length+" events",s.warning].filter(Boolean).join(" · ")
    if(!preview.parentElement.hidden)preview.value=playtestCSV(s.rows)
  }
  button("toggle").onclick=()=>{
    s.enabled=!s.enabled
    logEvent("session","Playtest log turned on")
    s.dirty=true
    s.flush()
  }
  button("view").onclick=()=>{
    preview.parentElement.hidden=!preview.parentElement.hidden
    button("view").setAttribute("aria-expanded",!preview.parentElement.hidden)
    s.update()
  }
  button("copy").onclick=async()=>{
    const status=panel.querySelector("span")
    try{await navigator.clipboard.writeText(preview.value);status.textContent=" Copied"}
    catch{
      preview.focus()
      preview.select()
      status.textContent=" Selected. Use Copy on your device."
    }
  }
  button("export").onclick=()=>{
    s.flush()
    const link=document.createElement("a")
    link.download="ByteQuest-playtest-"+new Date().toISOString().slice(0,16).replace(":","")+".csv"
    const url=URL.createObjectURL(new Blob([playtestCSV(s.rows)],{type:"text/csv;charset=utf-8"}))
    link.href=url
    panel.append(link)
    link.click()
    link.remove()
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  button("clear").onclick=()=>{
    s.rows=[]
    preview.value=""
    preview.parentElement.hidden=true
    button("view").setAttribute("aria-expanded",false)
    s.dirty=true
    s.flush()
  }
  s.update()
  return panel
}
