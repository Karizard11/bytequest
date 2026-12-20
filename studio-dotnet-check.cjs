// Native parity check for every Studio C# expression, including predictions.
const fs=require("node:fs"),path=require("node:path"),os=require("node:os")
const {spawnSync}=require("node:child_process")
const {buildSync}=require("esbuild")
const m={exports:{}}
const src=buildSync({stdin:{contents:"export * from './project-relay';export * from './voyage';export * from './src/curriculum/catalogue';export * from './studio-dotnet';export * from './project-checks'",resolveDir:__dirname},platform:"node",bundle:true,write:false})
new Function("module","exports","require",src.outputFiles[0].text)(m,m.exports,require)
const {relayItem,tours,kitFiles,library,plan,projectChecks,netImports,declarations,netProject,nativeRun,nativeSolution}=m.exports
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"bytequest-dotnet-"))
function run(program,shouldPass){
 fs.writeFileSync(path.join(tmp,"Program.cs"),program)
 const check=spawnSync("dotnet",["run","--project","Checks.csproj","--verbosity","quiet"],{
  cwd:tmp,encoding:"utf8",timeout:180000,env:{...process.env,DOTNET_CLI_TELEMETRY_OPTOUT:"1",DOTNET_CLI_HOME:tmp}})
 if(check.error)throw check.error
 if(shouldPass?check.status!==0:!check.stderr.includes("input 1 returned")){
  console.error(check.stdout.split("\n").filter(s=>!s.includes("warning")).slice(-20).join("\n"),check.stderr)
  throw Error("Native checks failed")
 }
}
try{
 fs.writeFileSync(path.join(tmp,"Checks.csproj"),netProject)
 fs.writeFileSync(path.join(tmp,"NuGet.Config"),"<configuration><packageSources><clear/></packageSources></configuration>")
 for(const c of library.filter(c=>["studio28","studio29","studio30"].includes(c.id))){
  let tests=[],count=0
  for(let p=0;p<105;p++){
   const task=p<100?plan(c.ci,p).tasks.at(-1):projectChecks(c,p-100).at(-1)
   tests.push(nativeSolution(c.id,task.spec.replay,task.answer,c.id+" lesson "+p,task.spec.reportFields))
   count+=task.spec.replay.length
   if(task.spec.prediction){
    const {setup,sample,want}=task.spec.prediction
    tests.push(nativeRun([[setup,want]],sample,c.id+" prediction "+p))
    count++
   }
  }
  for(const r of c.lessons.slice(0,c.mainCount).filter(r=>r.foundation?.mode==="Mini-project")){
   const t=relayItem(c,r).model.tasks[0]
   if(!t.spec.decision)throw Error("Missing relay decision "+r.key)
   tests.push(nativeSolution(c.id,t.spec.replay,t.answer,c.id+" relay "+r.j))
   for(const wrong of [plan(c.ci,r.p).tasks[0].answer,require("./relay-errors.cjs").nearMiss(c.id,r.j,t.answer)]){
    // A compiler failure is not a useful negative control. Require the
    // well-formed program to fail specifically on a wrong output.
    const check=nativeSolution(c.id,t.spec.replay,wrong,"Incorrect")
    tests.push('try {\n'+check+'\n} catch (Exception e) when (e.Message.StartsWith("Incorrect input ")) { return; } throw new Exception("Missed incorrect output");')
   }
   count+=t.spec.replay.length
  }
  // Separate local functions keep the generated IL methods small.
  let program=netImports+tests.map((body,i)=>"void Case"+i+"(){\n"+body+"\n}\nCase"+i+"();").join("\n")+"\n"+declarations[c.id]
  run(program,true)
  const t=projectChecks(c,0).at(-1)
  run(t.files(t.answer)['Program.cs'],true)
  run(t.files('Console.WriteLine("wrong");')["Program.cs"],false)
  console.log(c.name,count,"native checks passed and incorrect export rejected")
 }
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
for(const [j,[find,bad]] of [["8 -","9 -"],["aboard > 8","aboard >= 8"],["Item2 > 0","Item2 >= 0"]].entries()){
 const i=27+j,t=tours[i]
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),"bytequest-netkit-"))
 try{
  for(const [key,value] of Object.entries(kitFiles(i,t.script))){
   const file=path.join(dir,key)
   fs.mkdirSync(path.dirname(file),{recursive:true})
   fs.writeFileSync(file,value)
  }
  fs.writeFileSync(path.join(dir,"NuGet.Config"),"<configuration><packageSources><clear/></packageSources></configuration>")
  const check=()=>spawnSync("python3",["check_project.py"],{cwd:dir,encoding:"utf8",timeout:90000,
   env:{...process.env,DOTNET_CLI_TELEMETRY_OPTOUT:"1",DOTNET_CLI_HOME:dir}})
  const result=check()
  if(result.status!==0)throw Error(result.stdout+" "+result.stderr)
  fs.writeFileSync(path.join(dir,t.file),t.script.replace(find,bad))
  const broken=check()
  if(!broken.status||!broken.stderr.includes("AssertionError"))throw Error("Expected a failed assertion "+broken.stderr)
  console.log("Studio",i+1,"passed and boundary mutation rejected")
 }finally{fs.rmSync(dir,{recursive:true,force:true})}
}
