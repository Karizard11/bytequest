// Derive the backlog from the unchanged full audit. A path must appear once.
const {execFileSync}=require("node:child_process")
const fs=require("node:fs")
const rows=JSON.parse(execFileSync(process.execPath,["course-quality-audit.cjs","--json"],{encoding:"utf8"}))
const missing=r=>Object.keys(r.results).filter(k=>!r.results[k].pass)
const passing=rows.filter(r=>!missing(r).length)
const groups=[
  ["Computing foundations","cs0 discrete webnet security localdev os langbuild"],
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
// Teaching diagnostics, independent of the eight pass/fail targets. Repeated
// outputs can be intentional, for example when demonstrating invariants.
function predictionReview(){
  const bundle=require("esbuild").buildSync({
    stdin:{contents:"export * from './src/curriculum/catalogue';export * from './project-relay';export * from './edge-cases'",resolveDir:process.cwd()},
    platform:"node",bundle:true,write:false,
  }).outputFiles[0].text
  const target={exports:{}}
  new Function("module","exports","require",bundle)(target,target.exports,require)
  const {library,plan,relayItem,cases}=target.exports
  let projects=0,changed=0,complete=0,distinct=0
  const findings=[],samePrompts=[]
  const typedPaths=new Set(),codingPaths=new Set()
  let eligible=0,flagged=0,total=0,recalls=0,coding=0
  for(const course of library){
    let count=0,changes=0
    const questions=new Set()
    const chapters=Array.from({length:10},()=>new Map())
    for(const row of course.lessons.slice(0,course.mainCount)){
      if(row.foundation?.mode==="Mini-project"){
        count++
        const project=relayItem(course,row)
        questions.add(project.edge[0])
        if(project.model.mode==="New brief")changes++
        if(project.edge[0]===cases[course.id][row.j][0])samePrompts.push(course.id)
      }
      if(row.kind==="Existing")continue
      for(const task of plan(course.ci,row.p).tasks){
        if(task.priorChapter&&task.application){
          coding++
          codingPaths.add(course.id)
        }
        if(task.file!=="Prediction.txt")continue
        total++
        if(task===row.foundation?.recall){recalls++;typedPaths.add(course.id);continue}
        const frequencies=chapters[row.j]
        if(!frequencies)continue
        const key=task.answer.trim()
        frequencies.set(key,(frequencies.get(key)||0)+1)
      }
    }
    projects+=count
    changed+=changes
    if(count&&changes===count)complete++
    if(count&&questions.size===count)distinct++
    const hits=[]
    chapters.forEach((frequencies,j)=>{
      const counts=[...frequencies.values()]
      const n=counts.reduce((a,b)=>a+b,0)
      if(n<6)return
      eligible++
      const peak=Math.max(...counts)
      if(peak*3>=n*2){
        hits.push((j+1)+" ("+peak+"/"+n+")")
        flagged++
      }
    })
    if(hits.length)findings.push({course,hits})
  }
  return [
    "## Mixed practice","",
    "Lesson seven brings back previous chapters in "+new Set([...typedPaths,...codingPaths]).size+" paths. Across "+codingPaths.size+" paths, "+coding+" exercises ask learners to write code using an earlier skill. Another "+recalls+" exercises in "+typedPaths.size+" paths ask learners to predict a result. These are steps inside existing lessons. The count excludes other review activities.","",
    "## Project Relay","",
    "**"+changed.toLocaleString("en-US")+" of "+projects.toLocaleString("en-US")+" practice projects have a new brief.** Every chapter has a changed requirement in "+complete+" of "+library.length+" paths."+(projects>changed?" The remaining "+(projects-changed)+" ask for a rebuild from memory with the original requirements.":"")+" These optional rounds do not affect the course audit or lesson credit.","",
    "**"+(projects-samePrompts.length).toLocaleString("en-US")+" of "+projects.toLocaleString("en-US")+" closing questions differ from the original chapter question.** All closing prompts within a course are distinct in "+distinct+" of "+library.length+" paths. This comparison checks the prompt text only. It does not measure difficulty or confirm that a learner can solve the exercise independently.","",
    ...(samePrompts.length?["The "+samePrompts.length+" reused prompts are in "+new Set(samePrompts).size+" paths. Review these next.","",[...new Set(samePrompts)].map(id=>"`"+id+"`").join(", "),""]:[]),
    "## Prediction variety","",
    "The "+total.toLocaleString("en-US")+" typed predictions include "+recalls+" explicit recalls from earlier chapters. This diagnostic looks for a learner shortcut. Can one repeated answer pass most of a chapter?","",
    (flagged?"**"+flagged+" of "+eligible+" eligible chapters across "+findings.length+" paths need a closer look.**":"**No chapter reached the repetition threshold out of "+eligible+" eligible chapters.**")+" This is separate from the eight targets. A repeated answer can be useful when a rule stays true despite changing inputs.","",
    "For each of the first ten chapters, count main-path Prediction.txt tasks excluding explicit recalls. Include chapters with at least six such tasks. Flag a chapter when one exact answer, after trimming, occurs at least two thirds of the time. Each flagged entry gives the chapter number and the most frequent answer’s count over the chapter total.","",
    "Inspect the source and reasoning before editing. Try a boundary input that changes the result or ask for a different observation from the same run. Keep the examples executable and verify the wrong answer fails.","",
    ...(flagged?["| Course | ID | Chapters to inspect |","| --- | --- | --- |"]:[]),
    ...findings.sort((a,b)=>b.hits.length-a.hits.length).map(({course,hits})=>
      "| "+course.name.replaceAll("|","\\|")+" | `"+course.id+"` | "+hits.join(", ")+" |"),
    ""
  ]
}


const lines=[
  "# Course quality tracker","",
  "**"+passing.length+" of "+rows.length+" paths meet all "+Object.keys(rows[0].results).length+" automated targets."+(passing.length===rows.length?"":" "+(rows.length-passing.length)+" need work.")+"**",
  "",
  "A phase groups related engineering work. Each course keeps its own audit result across phases. The groups below are proposed batches for sharing teaching tools and tests. A group can take multiple deliveries.",
  "",
  "A pass covers the audit’s structural measures. It does not certify every lesson, native build or learning outcome. The audit counts a path with no code exercises as 0% blank starts. Creative subjects also need appropriate artifact checks and learner observation.",
  "",
  "Regenerate with `npm run progress:courses`. See [the roadmap](COURSE_ROADMAP.md) and [the original targets](COURSE_REVIEW.md#8-quality-gates).","",
  "The relay and prediction review below covers the original long-form courses. The new visual courses use interactive experiments and separate program checks.","",
  ...predictionReview(),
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
  textDefects:"No flagged text defects",
  labelGoal:"Objectives are sentences, not “Stage · focus” labels",
  goalRepeat:"No objective is shared by more than three lessons",
  leadLabel:"Lesson text does not open with a label",
  genericText:"No generic “Apply the worked example” filler"
}
for(const [key,rule] of Object.entries(rules)){
  lines.push("| `"+key+"` | "+rule+" | "+rows.filter(r=>!r.results[key].pass).length+" |")
}
for(const {title,paths} of reports){
  lines.push("","## "+title,"","| Path | ID | Lessons | Targets still missed |","| --- | --- | ---: | --- |")
  for(const r of paths){
    const gaps=missing(r).map(k=>k+" "+r.results[k].value+(["maxRepeat","goalIsTitle","textDefects","labelGoal","goalRepeat","leadLabel","genericText"].includes(k)?"":"%"))
    lines.push("| "+r.name.replaceAll("|","\\|")+" | `"+r.id+"` | "+r.main+" | "+(gaps.join(", ")||"**Pass**")+" |")
  }
}
const path="docs/COURSE_PROGRESS.md",content=lines.join("\n")+"\n"
if(process.argv.includes("--check")){
  if(fs.readFileSync(path,"utf8")!==content)throw Error("Course tracker is stale. Run npm run progress:courses.")
}else fs.writeFileSync(path,content)
console.log(lines[2].replaceAll("*",""))
