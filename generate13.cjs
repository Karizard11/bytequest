// Compile authored fixtures offline. No learner content is executed here.
const fs=require('node:fs'),esbuild=require('esbuild')
const {books}=JSON.parse(fs.readFileSync(0,'utf8'))
const m={exports:{}}
const src=esbuild.buildSync({entryPoints:['clab.js'],platform:'node',bundle:true,write:false}).outputFiles[0].text
new Function('module','exports',src)(m,m.exports)
for(const b of books)for(const e of b.exercises){
 if(b.lang==='js'){
  const run=new Function('x',e.body)
  const copy=structuredClone(b.inputs)
  e.expect=copy.map(x=>run(x))
  if(JSON.stringify(copy)!==JSON.stringify(b.inputs))throw Error(e.title+' mutates input')
 }
 if(['cs','java','cpp'].includes(b.lang)){
  const lang={cs:'C#',cpp:'C++',java:'Java'}[b.lang]
  const signature=b.lang==='cpp'?'int solve(std::vector<int> x)':b.lang==='java'?'static int solve(int[] x)':'static int Solve(int[] x)'
  e.head=signature+' {'
  e.expect=b.inputs.map(x=>{
   const run=m.exports.runC(e.head+'\n'+e.body+'\n}',lang,{expr:b.lang==='cs'?'Solve':'solve',rows:[[[x],null]]})
   const match=run.output.match(/→ (-?\d+)$/)
   if(!match)throw Error(e.title+' '+run.error)
   return Number(match[1])
  })
 }
 if(e.expect?.length!==b.inputs.length||e.expect.some(x=>typeof x==='undefined'))throw Error(e.title)
}
fs.writeFileSync('practice13.json',JSON.stringify(books))
console.log(books.length,'units',books.flatMap(x=>x.exercises).length,'programs')

