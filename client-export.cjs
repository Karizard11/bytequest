
const fs=require('fs'),assert=require('node:assert/strict'),{zipSync,strToU8}=require('fflate')
require('esbuild').buildSync({entryPoints:['client-files.js'],platform:'node',bundle:true,outfile:'export19.cjs'})
const {clients,sourceFiles,summary}=require('./export19.cjs')
assert.equal(clients.length,147)
assert.equal(new Set(clients.map(p=>p.title)).size,147)
const intro=`# ByteQuest · Course capstones

Each of the 49 courses has three projects. Open Projects → Browse course capstones or use the course outline. Choose a brief, build your solution, run the client trial and write your handover. You can run the full trial at any time. An accepted handover earns 100 XP once per project. Your portfolio retains the last delivery while you revise your draft. Tests run automatically. The extra test proposal and design notes are self-assessed.

The standalone ZIP uses course folders with three numbered projects each. Start with Starter. Compare your solution against Reference after an attempt. Read the included README for dependencies and testing instructions. Projects are individual modules, pages, scenes and programs. The game supplies the teaching runtimes. Separate field capstones cover larger multi-component assignments.
`
const index=['| Course | Project 1 | Project 2 | Project 3 |','| --- | --- | --- | --- |']
let files={}
const write=(path,s)=>files[path]=strToU8(s)
clients.forEach((p,i)=>{
 assert.equal(p.ci,Math.floor(i/3))
 assert.equal(p.number,i%3)
 assert(!summary(p).includes('undefined\n\n### Delivery'))
 if(!p.number)index.push('| '+p.course+' | '+clients.slice(i,i+3).map(x=>x.title).join(' | ')+' |')
 for(const kind of ['Starter','Reference']){
  const path=p.id+'/'+(p.number+1)+'-'+p.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'/'+kind+'/'
  const src=sourceFiles(p,kind==='Starter'?p.start:p.answer)
  for(const [file,s] of Object.entries(src))write(path+file,s)
  if(kind==='Reference')write(path+'review.txt',p.hint)
  else write(path+'handover.txt','Additional test and predicted result\n\nDesign choice and limitation\n')
 }
})
const overview=intro+'\n'+index.join('\n')+'\n'
write('README.md',overview)
fs.writeFileSync('clients19.json',JSON.stringify(clients))
fs.writeFileSync('../outputs/ByteQuest-Course-Capstones.zip',zipSync(files))
fs.writeFileSync('../outputs/ByteQuest-Course-Capstones.md',overview+'\n'+clients.map(p=>summary(p)).join('\n'))
module.exports=overview

