const {scan}=require("./sequence-audit.cjs")
const rawData=/\{"[\w.-]+":/
const robotic=/You can explain how the example in|The lab adds the supplied declaration/i
function measure(c,api){
 const m={id:c.id,whyDistinct:0,hintDistinct:0,goalConcise:0,titleCase:0,noRoboticGoal:0,chapterLeadVariety:0,noPermuteFactory:0,solutionPrereq:scan(c,api).length,noRawJsonPred:0}
 const chapters=new Map()
 for(const r of c.lessons.slice(0,c.mainCount)){
  const p=api.plan(c.ci,r.p),lead=p.lead?.trim()
  const goal=r.skill?.goal||""
  if(/^[a-z]/.test(r.title))m.titleCase++
  if(goal.split(/\n/).some(line=>line.length>240))m.goalConcise++
  if(robotic.test(goal)||p.tasks?.some(t=>robotic.test(t.topic)))m.noRoboticGoal++
  if(p.anchorIndex!=null)continue
  if(lead&&r.p<100){
   const rows=chapters.get(r.j)||[]
   rows.push(lead)
   chapters.set(r.j,rows)
  }
  for(const t of p.tasks){
   if(lead&&t.why?.trim()===lead)m.whyDistinct++
   if(lead&&t.hint?.includes(lead))m.hintDistinct++
   if(t.file==="Prediction.txt"&&rawData.test(t.source))m.noRawJsonPred++
   if(t.l&&/(?:def|function)\s+solve\s*\(\s*x\b|(?:println|WriteLine|std::cout).*\n(?:.*(?:println|WriteLine|std::cout))/i.test(t.answer))m.noPermuteFactory++
  }
 }
 for(const rows of chapters.values())if(rows.length>=2&&new Set(rows).size===1)m.chapterLeadVariety++
 return m
}
exports.report=(api,args)=>{
 const rows=api.library.filter(c=>!args.course||args.course===c.id).map(c=>measure(c,api))
 let strict=args["strict-pedagogy"]?.split(",")||[]
 if(strict.includes("all"))strict=rows.map(r=>r.id)
 if(!rows.length||strict.some(id=>!rows.some(r=>r.id===id)))throw Error("Unknown course for pedagogy audit")
 const names=Object.keys(rows[0]).slice(1)
 if("json" in args)console.log(JSON.stringify(rows,null,1))
 else{
  console.table(rows)
  for(const key of names)console.log(key,rows.reduce((n,r)=>n+r[key],0),"flags across",rows.filter(r=>r[key]).length,"courses")
  console.log("Review candidates. The syntax and template checks are conservative heuristics.")
 }
 for(const row of rows)if(strict.includes(row.id)&&names.some(k=>row[k])){
  console.error(row.id,names.filter(k=>row[k]).join(", "))
  process.exitCode=1
 }
}
