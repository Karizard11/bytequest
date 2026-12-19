const fs=require('fs'),es=require('esbuild'),assert=require('assert')
function load(name){
 const outfile=name+'.guide.cjs'
 es.buildSync({entryPoints:[name+'.js'],bundle:true,format:'cjs',outfile})
 return require('./'+outfile)
}
module.exports=(out,courses)=>{
 const {profiles,keys,profileID,sources}=load('field-guide'),{briefs}=load('briefs')
 const course=Object.fromEntries(courses.map(c=>[c.id,c]))
 const title=id=>id==='solar'?'pvlib':course[id].name
 const lines=['# ByteQuest · Choosing a language or tool','','Start with what people need to do, where the code will run and what the team already maintains. Choose the simplest approach that meets those needs. Measure real workloads before assuming speed is the deciding factor.','','In ByteQuest, open **Courses → Which language?** to compare two tools. Open **Challenges** to make the decisions before reading the worked examples below. Each correct decision earns 10 XP once.','','## Field guide','']
 for(const c of courses)assert(profiles[profileID(c)],c.name)
 assert.equal(keys.length,19)
 assert.equal(new Set(keys).size,keys.length)
 for(const id of keys){
  const [kind,role,good,limit,example,practice,i,question]=profiles[id],c=course[practice]
  assert(c.lessons[i]&&sources[id]&&briefs[id],id)
  lines.push('### '+title(id)+' · '+kind,'','**'+role+'**','','**Strength** — '+good,'','**Limitation** — '+limit,'','**In practice** — '+example,'','Try **'+c.name+' → '+(i+1)+'. '+c.lessons[i].title+'**. '+question,'','[Read the '+title(id)+' documentation]('+sources[id]+')','')
 }
 lines.push('## Worked project decisions','','These are fictional briefs modeled on real development work. Each answer depends on the stated constraints. Other approaches may work if those constraints change.','')
 for(const id of keys){
  const [titleText,kind,stages]=briefs[id]
  lines.push('### '+titleText+' · '+kind,'')
  assert.equal(stages.length,2)
  for(const [n,[question,a,why,b,alt,c,more]] of stages.entries()){
   assert.equal(new Set([a,b,c]).size,3)
   for(const k of [a,b,c])assert(profiles[k],k)
   assert([question,why,alt,more].every(x=>x?.length>15))
   lines.push('**'+(n?'Changed requirement':'First job')+'** — '+question,'','**'+title(a)+'** — '+why,'','Other approaches','','- **'+title(b)+'** — '+alt,'- **'+title(c)+'** — '+more,'')
  }
 }
 fs.writeFileSync('../outputs/ByteQuest-Field-Guide.md',lines.join('\n'))
 out.push('',...lines.slice(2))
 console.log('Field guide checked',courses.length,'course links and',keys.length*2,'decisions')
}
