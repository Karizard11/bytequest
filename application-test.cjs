// Exercise the same Python and JavaScript workers used by the game.
const esbuild = require("esbuild"), assert = require("node:assert/strict");
function bundle(entry) {
  return esbuild.buildSync({entryPoints:[entry],bundle:true,write:false,platform:"node",format:"cjs"}).outputFiles[0].text;
}
const mod={exports:{}};
new Function("module","exports","require",bundle("application.js"))(mod,mod.exports,require);
const {application,crewPlan,crewArrival}=mod.exports;
const courses=require("./courses26.json");
const worker={};
const Skulpt=require("skulpt");
let result;
new Function("self","Sk","postMessage","require",bundle("sandbox.js"))(worker,Skulpt,r=>result=r,require);
async function test(task,code,pass){
  result=null;
  await worker.onmessage({data:{lang:task.l.lang,spec:task.spec,code}});
  assert.equal(!result.error,pass,task.caption+"\n"+code+"\n"+JSON.stringify(result));
  return result;
}
(async()=>{
 let count=0;
 for(const ci of [0,1]){
  for(const [p,r] of courses[ci].units.flatMap(u=>u.items).entries()){
    if(!r[3] || ci===0 && p===5)continue;
    const task=application(ci,p);
    assert(task,ci+":"+p);
    if(task.l.science)continue;
    await test(task,task.answer,true);
    await test(task,task.start,false);
    count++;
  }
 }
 const task=crewPlan(()=>null).tasks[1];
 for(const [name,src] of [["crew_count","crew_count=3"],["aboard","aboard = 1+2 # crew"],["x","x= 3"],["name","name=3"],["length","length=3"],["crewSize","crewSize = int('3')"]]){
   const r=await test(task,src,true);
   assert.equal(r.binding,name);
   const follow=crewArrival(name);
   await test(follow,"print(2+"+name+")",true);
   await test(follow,"print(5)",false);
   await test(follow,"print("+name+"+1)",false);
 }
 for(const src of ["3",'people = "3"',"print(3)","x = 4","x == 3","x = True","x = 3.0","# crew_count = 3","not valid!"])await test(task,src,false);
 const textError=await test(task,"crew = '3'",false);
 assert.match(textError.error,/stores text/);
 await test(application(1,5),"console.log(2 + hearts);",true);
 await test(application(1,5),"console.log(6);",false);
 await test(application(0,45),"def unload(left,right):\n    return right+left",true);
 await test(application(0,45),"def unload(a,b):\n    return 5",false);
 console.log(count,"starter/solution pairs and crew, output, reaction and function variants passed");
})().catch(err=>{console.error(err);process.exitCode=1});
