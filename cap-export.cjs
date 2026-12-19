
const fs=require('fs'),{zipSync,strToU8}=require('fflate')
require('esbuild').buildSync({entryPoints:['cap-files.js'],bundle:true,platform:'node',format:'cjs',outfile:'cap18.cjs'})
const {contracts,projectFiles,brief}=require('./cap18.cjs')
fs.writeFileSync('cap18.json',JSON.stringify(contracts))
const head=`# ByteQuest · Real-world capstones

In Projects, open 10 field capstones. Choose a client. Build four components, then integrate them into a working program. Test a new case, investigate an incident and write a handover. Passing a component earns 10 XP and a first delivery earns 100 XP. Your Portfolio holds the last accepted build when you start a revision.

The separate practice ZIP includes a Starter and a Reference implementation for each brief. Extract it first. Start in Starter and read README.md. The initial tests are meant to fail. Use Reference after attempting your own implementation. To take your in-game solution home, use Export delivery after acceptance.
`
let files={'README.md':strToU8(head)}
for(const p of contracts){
 for(const kind of ['Starter','Reference']){
  const bundle=projectFiles(p,p.steps.map(s=>kind==='Starter'?s.starter:s.answer),null,kind==='Starter'?'Test and expected result\n\nIncident response\n\nDesign choice and limitation\n':p.incident+'\n'+p.choices[0]+'\n\n'+p.steps.map(s=>s.hint).join('\n'))
  for(const [name,body] of Object.entries(bundle))files[p.id+'/'+kind+'/'+name]=strToU8(body)
 }
}
fs.writeFileSync('../outputs/ByteQuest-Capstones.zip',zipSync(files))
fs.writeFileSync('../outputs/ByteQuest-Capstones.md',head+'\n'+contracts.map(brief).join('\n---\n\n'))

