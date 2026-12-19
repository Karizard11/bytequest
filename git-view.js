import {executeLesson} from "./runner"

function append(parent,tag,text,cls){
  const el=document.createElement(tag)
  if(cls)el.className=cls
  el.textContent=text
  parent.append(el)
  return el
}
// Layout one lane per open chain. A second parent opens a lane until the
// histories meet. All labels and file contents are learner-controlled text.
function graph(host,s){
  const lanes=[],positions=new Map(),labels=new Map()
  for(const [name,id] of Object.entries({...s.refs,...s.tags})){
    if(!labels.has(id))labels.set(id,[])
    labels.get(id).push(name)
  }
  let width=0
  s.graph.forEach(({oid,parents},i)=>{
    let lane=lanes.indexOf(oid)
    if(lane<0)lane=lanes.findIndex(x=>!x)
    if(lane<0)lane=lanes.length
    lanes[lane]=null
    for(const p of parents)if(!lanes.includes(p)){
      const free=lanes.indexOf(null)
      lanes[free<0?lanes.length:free]=p
    }
    positions.set(oid,[10+18*lane,16+32*i])
    width=Math.max(width,lane*18+24)
  })
  const wrap=append(host,"div","","gitGraph")
  const draw=(parent,tag,attrs)=>{
    const el=document.createElementNS("http://www.w3.org/2000/svg",tag)
    for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v)
    parent.append(el)
    return el
  }
  const svg=draw(wrap,"svg",{width,height:s.graph.length*32,"aria-hidden":"true"})
  for(const row of s.graph){
    const [x,y]=positions.get(row.oid)
    for(const id of row.parents){
      const [a,b]=positions.get(id)
      draw(svg,"path",{d:"M"+x+" "+y+" C"+x+" "+(y+17)+" "+a+" "+(b-17)+" "+a+" "+b,stroke:"#679bbf","stroke-width":2,fill:"none"})
    }
  }
  const list=append(wrap,"div","")
  for(const row of s.graph){
    const [cx,cy]=positions.get(row.oid),active=row.oid===s.head
    draw(svg,"circle",{cx,cy,r:active?6:4,fill:active?"#7ce9c7":"#a3c6ff"})
    const line=append(list,"div","")
    if(active)append(line,"b","HEAD")
    for(const name of labels.get(row.oid)||[])append(line,"span",name)
    append(line,"small",row.oid.slice(0,7))
    append(line,"strong",row.message)
    if(row.parents.length>1)append(line,"small","2 parents")
  }
}
function render(host,s){
  host.replaceChildren()
  append(host,"b",s.branch?"On "+s.branch:"Detached HEAD")
  if(s.merge)append(host,"p",s.conflicts.length?"Resolve and stage · "+s.conflicts.join(", "):"Resolution staged · commit to finish the merge","shellError")
  if(s.remote)append(host,"small","Simulated origin · main at "+s.remote.slice(0,7))
  if(s.firstBad)append(host,"small","First bad commit · "+s.firstBad.slice(0,7))
  graph(host,s)
  const files=s.graph.find(r=>r.oid===s.head).files
  const table=append(host,"table","","gitFiles")
  const header=append(table,"tr","")
  for(const label of ["File","HEAD","Staged","Working"])append(header,"th",label)
  const trees=[files,s.index,s.files]
  for(const name of new Set(trees.flatMap(Object.keys))){
    const tr=append(table,"tr","")
    append(tr,"th",name)
    trees.forEach((t,i)=>{
      const missing=!Object.hasOwn(t,name),unmerged=i===1&&s.conflicts.includes(name)
      const changed=i&&t[name]!==trees[i-1][name]
      append(tr,"td",unmerged?"Conflict":missing?"—":t[name].replace(/\n$/,"")||"(empty)",unmerged||changed?"changed":"")
    })
  }
}
export function gitResult(host,res){
  if(!res.state)return
  const details=append(host,"details","","shellBox gitBox")
  append(details,"summary","Checked repository")
  render(append(details,"div",""),res.state)
  details.open=!!res.error
}
export function gitTerminal(spec,copy,busy){
  const box=document.createElement("section")
  box.className="shellBox gitBox"
  box.innerHTML='<div class="shellTop"><b>Practice repository</b><span>Offline · no XP</span></div>'+
    '<small>Try one command at a time. Copy the successful steps to your editor to submit them.</small>'+
    '<div class="gitState">Loading repository…</div><pre class="shellLog" role="log" hidden></pre>'+
    '<form><label><span>$</span><input aria-label="Practice command" autocapitalize="off" spellcheck="false" autocomplete="off" placeholder="git status --short"></label><button>Run</button></form>'+
    '<div class="shellTools"><button class="link">Copy to editor</button><button class="link">Reset practice</button></div>'+
    '<details class="shellHelp"><summary>Git lab guide</summary>'+
    '<p>Read across each row from the latest commit (HEAD) to the staging area (index) to your files. Highlighted cells differ from the column to their left. A dash means absent. Follow graph lines down to earlier commits.</p>'+
    '<p><b>Inspect</b> · ls, cat file, git status --short, git diff [--staged | HEAD | branch branch], git show HEAD~1:file, git log --oneline [branch], git branch, git tag, git merge-base main topic.</p>'+
    '<p><b>Edit</b> · echo text &gt; file, cp, mv, rm, touch, git add file, git restore [--staged] file, git commit [--amend] -m "Message". Use exact subjects. Replace conflict markers with agreed text, then add and commit.</p>'+
    '<p><b>Integrate</b> · git branch name [base], git switch [-c] name, git merge [--ff-only | --no-ff] branch, git merge --abort, git rebase main, git tag name [ref], git cherry-pick ref, git revert ref, git fetch origin, git push origin main.</p>'+
    '<p><b>Investigate</b> · git bisect start badRef goodRef, cat check.txt, git bisect good or git bisect bad, git bisect reset.</p>'+
    '<p>This training subset uses real local Git objects, simplified output, whole-file merges, linear replay and a simulated remote. Brackets indicate optional parts. Use one command per line, up to 48 lines. No network or access to your files.</p></details>'
  const input=box.querySelector("input"),log=box.querySelector(".shellLog")
  const [submit,transfer,reset]=box.querySelectorAll("button")
  let script="",previous="",job
  async function run(line){
    const next=[script,line].filter(Boolean).join("\n")
    input.disabled=submit.disabled=transfer.disabled=true
    job?.cancel()
    const current=job=executeLesson(document.createElement("div"),{lang:"Git"},next||"# start",{git:{practice:true,fixtures:[spec.fixtures[0]]}})
    const res=await current.result
    if(current!==job||res.canceled)return
    job=null
    if(line||res.error){
      log.hidden=false
      log.textContent+="$ "+line+"\n"+(res.error?res.error+"\n":res.output.slice(previous.length).trim()||"✓")+"\n"
      log.scrollTop=log.scrollHeight
    }
    if(!line&&res.error)box.querySelector(".gitState").textContent="Could not start this repository. Try Reset practice."
    if(!res.error){
      render(box.querySelector(".gitState"),res.state)
      script=next
      previous=res.output
      input.value=""
    }
    input.disabled=submit.disabled=false
    transfer.disabled=!script
    if(line)input.focus({preventScroll:true})
  }
  function clear(){
    script=previous=log.textContent=input.value=""
    log.hidden=true
    run("")
  }
  box.querySelector("form").onsubmit=e=>{
    e.preventDefault()
    if(input.value.trim()&&!busy()&&!job)run(input.value.trim())
  }
  transfer.onclick=()=>{if(!busy())copy(script)}
  reset.onclick=()=>{if(!busy())clear()}
  clear()
  return {box,clear,cancel(){job?.cancel();job=null}}
}
