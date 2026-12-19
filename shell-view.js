import {runShell} from "./shell"
import {executeLesson} from "./runner"

function line(parent,tag,text,cls=""){
  const element=document.createElement(tag)
  element.className=cls
  element.textContent=text
  parent.append(element)
  return element
}
function filesView(parent,state,fixture,label){
  parent.replaceChildren()
  const details=line(parent,"details","","shellTree")
  line(details,"summary",label+" · "+Object.keys(state.files).length+" files")
  line(details,"small","Folders · "+state.dirs.join("  "))
  for(const [path,body] of Object.entries(state.files).sort(([a],[b])=>a.localeCompare(b))){
    const entry=line(details,"details","")
    line(entry,"summary",state.modes[path]+"  "+path)
    line(entry,"pre",body||"(empty)")
  }
  if(state.processes && Object.keys(state.processes).length)
    line(details,"pre",Object.entries(state.processes).map(([id,cmd])=>id+"  "+cmd+(fixture.jobs?.includes(+id)?"  · job":"")).join("\n"))
  const values=[...(fixture.args?["Arguments · "+(fixture.args.map(x=>JSON.stringify(x)).join("  ")||"none")]:[]),
    ...Object.entries(fixture.env||{}).map(([k,v])=>k+"="+JSON.stringify(v))]
  if(values.length)line(parent,"code",values.join("   "))
}
export function shellResult(host,res,spec){
  host.replaceChildren()
  if(!res.shell)return
  const state=res.shell
  const panel=line(host,"section","","shellBox")
  line(panel,"b","Run "+(res.index+1)+" · "+state.cwd+" · Exit "+state.code)
  line(panel,"pre",state.out||"(no standard output)")
  if(state.err)line(panel,"pre",state.err,"shellError")
  filesView(line(panel,"div",""),state,spec.fixtures[res.index],"After this run")
}

export function terminal(spec,copy,busy){
  const box=document.createElement("section")
  box.className="shellBox"
  box.innerHTML='<div class="shellTop"><b>Practice terminal</b><small>Simulation · No XP</small></div>'+
    '<div class="shellFiles"></div><pre class="shellLog" role="log" hidden></pre>'+
    '<form><label><span></span><input autocomplete="off" spellcheck="false" aria-label="Practice command" placeholder="Try ls" maxlength="1200"></label><button class="subtle">Run</button></form>'+
    '<div class="shellTools"><button type="button" class="link">Copy to script</button><button type="button" class="link">Reset terminal</button></div>'+
    '<details class="shellHelp"><summary>Command guide &amp; limits</summary>'+
    '<p>Try help for a list of commands. Enter one line at a time. Use ; between commands. Practice changes stay here. Copy your commands into the script editor, then check against three fresh workspaces. Reset terminal clears this session.</p>'+
    '<p><b>Explore</b> · pwd, whoami, cd, ls [-a], cat, find folder -type f or d. Start at /work. Use quotes for paths with spaces.</p>'+
    '<p><b>Text</b> · echo [-n], head or tail -n 2, grep [-i, -v, -F or -c] text, wc -l or -w, sort [-u, -r or -n], uniq [-c], cut -d , -f 2. Filters accept a file or piped input.</p>'+
    '<p><b>Files</b> · mkdir [-p], touch, cp, mv, rm [-f], chmod 750 or +x or -x. Modes are recorded only. Use one * in an unquoted filename to match visible files.</p>'+
    '<p><b>Scripts</b> · name=value, "$name", "$1", "$#", "$@", "$?", shift, exit, true, false, &amp;&amp;, ||, |, &lt;, &gt;, &gt;&gt;, 2&gt;. Use if … then … else … fi, for … in … do … done, while … do … done and name() { …; }. Tests include -f, -s, -d, -x, -z, -n, =, != and numeric comparisons.</p>'+
    '<p><b>Simulation</b> · ps [-ef], jobs [-l] and kill PID act on fictional processes. Cron entries are checked only. This subset uses plain-text grep and simplified paths, sorting and process output. No operating system, network, installed programs or command substitution. Runs stop at 1,000 steps.</p></details>'
  const input=box.querySelector("input"),prompt=box.querySelector("label span")
  const [submit,transfer,reset]=box.querySelectorAll("button")
  const log=box.querySelector(".shellLog")
  const fixture=spec.fixtures[0]
  let script="",job,previous
  function paint(state){
    prompt.textContent=state.cwd+" $"
    filesView(box.querySelector(".shellFiles"),state,fixture,"Workspace")
    transfer.disabled=!script
    if(state.exited){
      input.disabled=submit.disabled=true
      log.textContent+="Session ended. Reset the terminal to start again.\n"
    }
    previous=state
  }
  function clear(){
    job?.cancel()
    job=null
    input.disabled=submit.disabled=false
    script=input.value=log.textContent=""
    log.hidden=true
    paint(runShell("",fixture))
  }
  reset.onclick=clear
  transfer.onclick=()=>{if(!busy() && script)copy(script)}
  box.querySelector("form").onsubmit=async event=>{
    event.preventDefault()
    const cmd=input.value.trim()
    if(!cmd||job)return
    const source=script?script+"\n"+cmd:cmd
    input.disabled=submit.disabled=true
    const task=job=executeLesson(document.createElement("div"),{lang:"Shell"},source,{shell:{fixtures:[fixture],practice:true}})
    const res=await task.result
    if(task!==job || !box.isConnected)return
    job=null
    input.disabled=submit.disabled=false
    const state=res.shell
    log.hidden=false
    log.textContent+=prompt.textContent+" "+cmd+"\n"
    if(res.error)log.textContent+=res.error+"\n"
    else{
      const out=state.out.slice(previous.out.length),err=state.err.slice(previous.err.length)
      log.textContent+=out+(out && !out.endsWith("\n")?"\n":"")+err+"Exit "+state.code+"\n"
      script=source
      input.value=""
      paint(state)
    }
    log.textContent=log.textContent.slice(-8000)
    log.scrollTop=log.scrollHeight
    input.focus({preventScroll:true})
  }
  clear()
  return {box,clear,cancel:()=>{job?.cancel();job=null}}
}
