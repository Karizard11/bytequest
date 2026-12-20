const fs=require('fs')
const code=require('esbuild').buildSync({entryPoints:['src/curriculum/catalogue.js'],bundle:true,platform:'node',write:false}).outputFiles[0].text
const obj={exports:{}}
new Function('module','exports','require',code)(obj,obj.exports,require)
const {library,plan}=obj.exports
const cases=[],catalog=[]
for(const c of library.slice(100)){
 if(new Set(c.lessons.map(t=>t.title)).size!==c.lessons.length)throw Error('Duplicate '+c.id)
 for(const r of c.lessons){
  const t=plan(c.ci,r.p)
  catalog.push([c.id,'AI',c.name,r.j+1,r.group,r.p+1,r.title,r.kind,t.lead])
  cases.push({ci:c.ci,p:r.p,title:r.title,tasks:t.tasks.map(x=>({choice:x.choices?.indexOf(x.answer),answer:x.answer,lab:x.lab,python:!!x.l}))})
 }
}
fs.writeFileSync('ai-catalog.json',JSON.stringify(catalog))
fs.writeFileSync('ai-cases.json',JSON.stringify(cases))
console.log(cases.length,'activities',cases.flatMap(t=>t.tasks).length,'checks')
