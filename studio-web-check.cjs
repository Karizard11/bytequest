// Run the actual web export checkers. Use an isolated directory with the
// packages declared by the web downloads, or install each project on demand.
const fs=require("node:fs"),path=require("node:path"),os=require("node:os")
const {spawnSync,execFileSync}=require("node:child_process")
const {buildSync}=require("esbuild")
const m={exports:{}}
const src=buildSync({stdin:{contents:"export {relayItem} from './project-relay';export * from './voyage';export * from './src/curriculum/catalogue';export * from './workshop-batch'",resolveDir:__dirname},platform:"node",bundle:true,write:false,minify:true})
new Function("module","exports","require",src.outputFiles[0].text)(m,m.exports,require)
const {tours,kitFiles,library,plan,workshopFiles}=m.exports
const relay=process.argv.includes("--relay")
const deps=process.env.BYTEQUEST_NODE_TEST_ROOT
const samples=[[21,99],[23,99],[23,59],[23,69],[23,79],[23,89],[24,99],[25,99],[26,99],[27,99]]
const all=[21,23,24,25,26,27].flatMap(i=>Array.from({length:10},(_,j)=>[i,j*10+9]))
for(const [i,position] of (relay||process.env.CHECK_WEB_CHAPTERS?all:samples)){
 const c=library.find(x=>x.id==="studio"+i)
 const tmp=fs.mkdtempSync(path.join(deps||os.tmpdir(),"bytequest-web-"))
 try{
  if(deps)fs.symlinkSync(path.join(deps,"node_modules"),path.join(tmp,"node_modules"),"dir")
  const original=plan(c.ci,position).tasks.at(-1)
  const t=relay?m.exports.relayItem(c,c.lessons[position]).model.tasks[0]:original
  const name="Part-1-Solution."+t.spec.ext
  for(const [key,value] of Object.entries({...workshopFiles(t),[name]:t.answer})){
   const file=path.join(tmp,key)
   fs.mkdirSync(path.dirname(file),{recursive:true})
   fs.writeFileSync(file,value)
  }
  if(!deps)execFileSync("npm",["install","--ignore-scripts","--no-audit","--no-fund"],{cwd:tmp})
  const run=()=>spawnSync(process.execPath,["check.mjs"],{cwd:tmp,timeout:30000,encoding:"utf8"})
  const result=run()
  if(result.status!==0)throw Error(c.name+" "+result.stderr?.slice(-2000))
  if(relay){
   const near=require("./relay-interfaces-errors.cjs").interfaceMiss(c.id,Math.floor(position/10),t.answer)
   for(const version of [original.answer,near]){
    fs.writeFileSync(path.join(tmp,name),version)
    const failed=run()
    if(failed.error||failed.status!==1||/SyntaxError|ERR_MODULE_NOT_FOUND/.test(failed.stderr))
     throw Error(c.name+" "+position+" invalid negative check "+failed.stderr.slice(-500))
   }
   console.log("Relay",c.name,position+1,"accepted solution and rejected both errors")
   continue
  }
  if(i===23&&process.env.CHECK_NEXT_BUILD){
   execFileSync("npm",["run","build"],{cwd:tmp,timeout:120000,env:{...process.env,NEXT_TELEMETRY_DISABLED:"1"},stdio:"inherit"})
  }
  const focused=samples.some(([id,p])=>id===i&&position===p)
  const mutation=i===23?({
   59:["trip.limit-trip.aboard","trip.limit+trip.aboard"],
   69:["load(slug)",'load("bay")'],
   79:["Retry later","No trip"],
   89:["await save(n)",'if(n!==3)await save(n)'],
   99:["setCount(start)","setCount(limit)"]
  })[position]:({
   21:["visible:true","visible:false"],24:["n+used>8","n+used>9"],25:['emit("advance")','emit("change")'],
   26:["rows,d=>d.port","rows"],27:['storage.setItem("draft",field.value)','storage.setItem("draft",x.note)']
  })[i]
  const changed=focused?t.answer.replace(...mutation):plan(c.ci,position-1).tasks.at(-1).answer
  if(changed===t.answer)throw Error("Stale mutation for "+c.name)
  fs.writeFileSync(path.join(tmp,name),changed)
  const broken=run()
  if(broken.error||broken.status!==1)throw Error("Broken solution passed in "+c.name)
  console.log(c.name,position+1,"accepted solution and rejected a wrong implementation")
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
}
if(!relay)for(const [j,[find,bad]] of [["n + 1","n + 2"],["n <= 8","n < 8"],["8 - aboard","9 - aboard"],["0,240","0,200"],["input\", update","change\", update"]].entries()){
 const i=22+j,t=tours[i]
 const tmp=fs.mkdtempSync(path.join(deps||os.tmpdir(),"bytequest-kit-"))
 try{
  if(deps)fs.symlinkSync(path.join(deps,"node_modules"),path.join(tmp,"node_modules"),"dir")
  for(const [key,value] of Object.entries(kitFiles(i,t.script))){
   const file=path.join(tmp,key)
   fs.mkdirSync(path.dirname(file),{recursive:true})
   fs.writeFileSync(file,value)
  }
  if(!deps)execFileSync("npm",["install","--ignore-scripts","--no-audit","--no-fund"],{cwd:tmp})
  const run=()=>spawnSync(process.execPath,["check.mjs"],{cwd:tmp,timeout:30000,encoding:"utf8"})
  const result=run()
  if(result.status!==0)throw Error(t.file+" "+result.stderr?.slice(-2000))
  fs.writeFileSync(path.join(tmp,t.file),t.script.replace(find,bad))
  const broken=run()
  if(!broken.status||!broken.stderr.includes("AssertionError"))throw Error(t.file+" mutation failure "+broken.stderr)
  console.log(t.file,"passed and boundary mutation rejected")
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
}
