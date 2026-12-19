const fs=require('fs'),build=require('esbuild').buildSync
const bundle=f=>build({entryPoints:[f],bundle:true,write:false,platform:'node',format:'cjs',minify:true}).outputFiles[0].text
const m={}
Function('module',bundle('cargo-lessons.js'))(m)
global.Sk=require('skulpt')
let result
global.self={postMessage:x=>result=x}
Function(bundle('trace-worker.js'))()
async function main(){
 let checks=0
 for(const [i,mn] of m.exports.fleet.entries())for(let l=0;l<2;l++){
  for(const t of [...mn.cases,...remix.exports.newManifest(mn,i,42679).cases,...remix.exports.newManifest(mn,i,9012).cases]){
   result=null
   await self.onmessage({data:{l,source:mn.format(l,mn.solution),args:t.args}})
   if(!result||result.error||!result.frames.length||result.answer!==(!l&&typeof t.want==='boolean'?(t.want?'True':'False'):JSON.stringify(t.want)))throw Error([i,l,JSON.stringify(result)?.slice(0,650)])
   if(i===13&&t===mn.cases[0])console.log(l,JSON.stringify(result.frames))
   checks++
  }
 }
 console.log('Trace checks:',checks)
}

const remix={}
Function('module',bundle('fresh.js'))(remix)
for(let seed=1;seed<100000;seed+=103){
 for(const [i,lesson] of m.exports.fleet.entries()){
  const r=remix.exports.newManifest(lesson,i,seed)
  if(r.cases.length!==5||r.options.length<2||new Set(r.cases.map(c=>JSON.stringify(c.args))).size!==5||[4,5,6,7].includes(i)&&r.cases.every(c=>c.want===r.cases[0].want))throw Error('Invalid set '+i+' '+seed)
 }
}
console.log('Mystery sets verified')
main().catch(e=>{console.error(e);process.exitCode=1})
