// Derive the backlog from the unchanged full audit. A path must appear once.
const {execFileSync}=require("node:child_process")
const fs=require("node:fs")
const rows=JSON.parse(execFileSync(process.execPath,["course-quality-audit.cjs","--json"],{encoding:"utf8"}))
const missing=r=>Object.keys(r.results).filter(k=>!r.results[k].pass)
const passing=rows.filter(r=>!missing(r).length)
const groups=[
  ["Core route","py js html css sql"],
  ["Operations","linux gitops101 devops containers iac sre"],
  ["Boards and embedded systems","pi arduino stm32"],
  ["Buses and networking","i2c rs485 modbus netplus"],
  ["Data and science","data science ml solar"],
  ["Web interfaces and libraries","front react ts jslibs"],
  ["Server development and testing","node back db qa"],
  ["Compiled languages","cs cpp java rust go"],
  ["Scripting languages","lua ruby php"],
  ["Algorithms and programming techniques","ds algo regex fp"],
  ["Design and architecture","oop solid patterns systems arch"],
  ["Object design practice","objpy objjava objjs objcs objcpp"],
  ["Graphics and games","three blender game"],
  ["AI workflows","workai promptai vibeai engai skillai"],
  ["AI systems","trainai llmai ragai agentai evalai"],
  ...["Developer tools and full stack","Data and accessibility","Production and frameworks","Python frameworks and plotting","Testing and web frameworks","Browser and .NET","Persistence and JVM","C++ and Go","Systems and mobile"].map((label,i)=>
    ["Studio · "+label,Array.from({length:5},(_,j)=>"studio"+(5*i+j+1)).join(" ")])
]
const left=new Map(rows.map(r=>[r.id,r]))
const reports=groups.map(([title,ids])=>{
  const paths=ids.split(" ").map(id=>{
    const row=left.get(id)
    if(!row)throw Error("Duplicate or unknown course "+id)
    left.delete(id)
    return row
  })
  const open=paths.filter(r=>missing(r).length)
  return {title,paths,open}
})
if(left.size)throw Error("Assign the new paths to a work group · "+[...left.keys()].join(", "))
const lines=[
  "# Course quality tracker","",
  "**"+passing.length+" of "+rows.length+" paths meet all eight automated targets."+(passing.length===rows.length?"":" "+(rows.length-passing.length)+" need work.")+"**",
  "",
  "A phase groups related engineering work. Each course keeps its own audit result across phases. The groups below are proposed batches for sharing teaching tools and tests. A group can take multiple deliveries.",
  "",
  "A pass covers the audit’s structural measures. It does not certify every lesson, native build or learning outcome. The audit counts a path with no code exercises as 0% blank starts. Creative subjects also need appropriate artifact checks and learner observation.",
  "",
  "Regenerate with `npm run progress:courses`. See [the roadmap](COURSE_ROADMAP.md) and [the original targets](COURSE_REVIEW.md#8-quality-gates).","",
  "## Work groups","","| Group | Paths | Passing | Need work |","| --- | ---: | ---: | ---: |",
  ...reports.map(({title,paths,open})=>"| "+title+" | "+paths.length+" | "+(paths.length-open.length)+" | "+open.length+" |"),
  "","## Remaining gaps","","A path may miss more than one target. Percentages use the same denominators and rounding as the audit.","",
  "| Target | Rule | Paths missing it |","| --- | --- | ---: |"
]
const rules={
  choiceOnly:"At most 10% choice-only generated lessons",
  matching:"At most 20% term-matching questions",
  reveals:"At most 5% answer-revealing feedback",
  twoOption:"At most 10% two-option questions",
  maxRepeat:"The same question appears in at most three lessons",
  goalIsTitle:"No objectives identical to the title",
  blankStart:"At least 10% of code tasks start empty",
  textDefects:"No flagged text defects"
}
for(const [key,rule] of Object.entries(rules)){
  lines.push("| `"+key+"` | "+rule+" | "+rows.filter(r=>!r.results[key].pass).length+" |")
}
for(const {title,paths} of reports){
  lines.push("","## "+title,"","| Path | ID | Lessons | Targets still missed |","| --- | --- | ---: | --- |")
  for(const r of paths){
    const gaps=missing(r).map(k=>k+" "+r.results[k].value+(["maxRepeat","goalIsTitle","textDefects"].includes(k)?"":"%"))
    lines.push("| "+r.name.replaceAll("|","\\|")+" | `"+r.id+"` | "+r.main+" | "+(gaps.join(", ")||"**Pass**")+" |")
  }
}
const path="COURSE_PROGRESS.md",content=lines.join("\n")+"\n"
if(process.argv.includes("--check")){
  if(fs.readFileSync(path,"utf8")!==content)throw Error("Course tracker is stale. Run npm run progress:courses.")
}else fs.writeFileSync(path,content)
console.log(lines[2].replaceAll("*",""))
