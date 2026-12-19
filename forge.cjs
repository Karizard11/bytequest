// Compile authored lesson sources and solve the instructor examples once, off-line.
// No player-supplied code is evaluated by this build tool.
const fs=require('fs'),ts=require('typescript'),{execFileSync}=require('child_process')
require('esbuild').buildSync({entryPoints:['clab.js'],bundle:true,platform:'node',outfile:'clib.cjs'})
const {runC}=require('./clib.cjs')
const sets={
 n:[5,2,0,1,9,12,4],i:[-3,7,0,-1,2,6],a:[[4,1,4],[3,5],[],[0],[2,7,8,2,4],[2,2],[0,1,2],[1,1]],b:[[3,1,8,1],[6,4,2],[8],[5,2,2,7],[1,1],[0,0,0]],
 s:['Kai','Mia','Jo','nova','', 'Eve',' Sky '],w:[['up','a','up'],['b','sky'],[],['ab'],['map','sea','ice']],t:[' Sky ','jo',' A B ','','a-b-c','Rain'],
 o:[{id:2,name:'Jo',xp:3},{id:1,name:'Sky',xp:0},{id:9,name:'Eva',xp:5}],
 r:[[{id:2,xp:4},{id:1,xp:6}],[{id:1,xp:0}],[],[{id:2,xp:8},{id:4,xp:2},{id:1,xp:1}]],
 p:[[7,3],[2,5],[0,2],[5,5],[8,1],[12,4]],d:[[2,3,2,5],[1,4,7],[0,0,0],[8],[9,4,6,5,1],[1,5,5,8]],
 str:['Bay 27','jet','09','A-19','Bay','', 'Bay 3', 'hey 77!','abc.txt','a_b','bay 15','9:35','AB-14','Ice 5 Ice','Z.'],
 f:[[' up ','a','UP'],[' b','sky'],[],['ab'],[' map ','Sea','ice','ice']]
}
let id,group,pool,params,items=[],pyJobs=[]
const fmt=x=>JSON.stringify(x)
const split=s=>s.replaceAll('\\n','\n')
const {nodeLab}=require('./node-env.cjs')
;(async()=>{
for(let filename of ['programs','applied','designlab','more','typedlab']){
if(!fs.existsSync(filename+'.txt'))continue
let src=fs.readFileSync(filename+'.txt','utf8').replace(/^\uFEFF/,''); if(filename==='typedlab'){let [c,other]=src.split('#ts ');src=['cs','cpp','java'].map((id,i)=>c.replace('cs,cpp,java',id).replace(/%(?! (?:[0-9b%]|i\b))/g,String(i+3))).join('\n')+'#ts '+other}for(let line of src.split(/\r?\n/)){
 if(!line.trim()||line.startsWith('//'))continue
 if(line.startsWith('#')){[id,params,pool]=line.slice(1).split(' ');continue}
 if(line.startsWith('>')){group=line.slice(1);continue}
 if(line.startsWith('$')){const [k,...rest]=line.slice(1).split(' ');sets[k]=JSON.parse(rest.join(' '));continue}
 try{
 let [head,why,goal,bodies,set=pool,args=params,prefix='']=line.split('~')
 let [name,...title]=head.split(' ')
 let py=['py','ds','algo','oop','data'].includes(id),cl=['cs','cpp','java'].includes(id),lang=py?'Python':({node:'Node.js',ts:'TypeScript',cs:'C#',cpp:'C++',java:'Java'})[id]||'JavaScript'
 let multi=set.startsWith('*')
 if(multi)set=set.slice(1)
 let inputs=(sets[set]||JSON.parse(set)).map(x=>multi?x:[x])
 const ab=split(bodies).split('@')
 let demo=ab.length===2?ab[0]:ab[0]+ab[1]+ab.slice(3).join(''),ans=ab.length===2?ab[1]:ab[0]+ab[2]+ab.slice(3).join('')
 if(demo===ans||!ans||ab.length!==2&&ab.length!==4)throw Error('edit')
 let pre=prefix?split(prefix)+'\n':''
 const program=(body,fn)=>{
 const full=body.startsWith(':'),indent=py?'    ':'  ',content=full?body.slice(1):'return '+body+(py?'':';')
 const sig=py?'def '+fn+'('+args+'):':cl?(id==='cpp'?'':'static ')+'int '+fn+'('+args.split(',').map(s=>'int '+s.trim()).join(', ')+') {':(content.includes('await ')?'async ':'')+'function '+fn+'('+args+') {'
 return pre+sig+'\n'+content.split('\n').map(x=>indent+x).join('\n')+(py?'':'\n}')
 }
 const example=program(demo,'sample'),answer=program(ans,name),start=program(': '+(py?'#':'//')+' '+goal,name)
 let it={id,group,title:title.join(' '),why,goal,lang,example,answer,start,inputs,name,params:args,off:pre.split('\n').length}
 if(py){pyJobs.push(it)}
 else{
 const calc=async(src,fn,row)=>{
 if(cl){const cmd=fn+'('+row.join(', ')+')',r=runC(src+'\n'+(id==='cpp'?'std::cout << '+cmd+' << "\\n";':(id==='cs'?'Console.WriteLine':'System.out.println')+'('+cmd+');'),lang)
 if(r.error)throw Error(r.error)
 return +r.output}
 const env=id==='node'?nodeLab():{}
 if(id==='ts')src=ts.transpile(src,{target:ts.ScriptTarget.ES2020})
 const v=await new Function(...Object.keys(env),src+'\nreturn '+fn+';')(...Object.values(env))(...structuredClone(row))
 if(v===undefined||typeof v==='number'&&!Number.isFinite(v))throw Error('bad result '+fmt(row))
 return v}
 it.values=await Promise.all(inputs.map(x=>calc(answer,name,x)))
 it.samples=await Promise.all(inputs.map(x=>calc(example,'sample',x)))
 it.shown=it.samples.map(v=>typeof v==='object'?fmt(v):String(v))
 }
 items.push(it)
 }catch(e){console.log(line);throw e}
}}
let py=JSON.parse(execFileSync('python',['-X','utf8','forgepy.py'],{input:fmt(pyJobs),maxBuffer:8e6}))
pyJobs.forEach((it,i)=>Object.assign(it,py[i]))
const totals={}
for(let it of items){
 totals[it.id]=(totals[it.id]||0)+1
 if(new Set(it.shown).size<2||it.values.every((v,i)=>fmt(v)===fmt(it.samples[i]))||new Set(it.values.map(fmt)).size<2)console.log('CHECK',it.id,it.title,it.shown,it.values)
}
console.log(totals)
fs.writeFileSync('labs.json',fmt(items))
})().catch(e=>{console.error(e);process.exit(1)})






