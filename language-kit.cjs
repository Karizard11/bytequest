const fs=require('fs'),es=require('esbuild'),{zipSync,strToU8}=require('fflate')
function load(entry,define={}){
 const outfile=entry+'.test.cjs'
 es.buildSync({entryPoints:[entry],bundle:true,outfile,format:'cjs',define})
 return require('./'+outfile)
}
let result
global.self=global
global.postMessage=x=>result=x
load('language-worker.js',{process:'undefined','process.env.FENGARICONF':'false'})
const {programText,extension}=load('island-languages.js')
const {walkthrough}=load('walkthrough.js')
const {courses}=require('./library.cjs')
let errors=0,count=0,cases=[],out={}
function check(lang,code,spec={},ok=true,key=''){
 self.onmessage({data:{lang,code,spec}})
 count++
 if(!!result.error===ok){errors++;console.log('FAIL',lang,key,code,result)}
}
for(const c of courses.slice(36,41)){
 const lang=c.name,ext=extension[lang]
 const cmd={Rust:'rustc solution.rs && ./solution',Go:'go run solution.go',Lua:'lua solution.lua',Ruby:'ruby solution.rb',PHP:'php solution.php'}[lang]
 for(const [i,l] of c.lessons.entries()){
  walkthrough(c,i)
  const folder=lang+'/'+String(i+1).padStart(2,'0')+'/'
  out[folder+'README.md']=strToU8('# '+l.title+'\n\n'+l.why+'\n\n'+l.read.replaceAll('|','\n\n').replaceAll('~','')+'\n\nRun the example and predict the result. '+l.because+'\n\n## Mission\n\n'+l.goal.replaceAll('~','')+'\n\nExpected output is '+l.test.output+'.'+l.test.swaps.map(([,input,expected])=>'\n\nTry '+input+' and expect '+expected+'.').join('')+'\n\nRun the worked program in this directory using `'+cmd+'`. Replace solution with example to run the example.\n')
  for(const [stage,src,expected] of [['example',l.example,l.options[0]],['practice',l.trial,l.practice.output],['solution',l.answer,l.test.output],...l.test.swaps.map(([before,after,w],j)=>['case'+j,l.answer.replace(before,after),w])]){
   const code=programText(lang,src)
   cases.push([l.key+stage,lang,src,String(expected)])
   if(!stage.startsWith('case'))out[folder+stage+'.'+ext]=strToU8(code)
   if(!['PHP','Ruby'].includes(lang))check(lang,src,stage==='solution'?l.test:{output:expected},true,l.key+stage)
  }
  if(['PHP','Ruby'].includes(lang))continue
  check(lang,l.start,l.test,false,l.key+' starter')
  check(lang,l.example,l.practice,false,l.key+' trial')
 }
}
check('Rust','let x = 3; x += 2;',{},false)
check('Rust','let s = String::from("Sky"); let t = s; println!("{}", s);',{},false)
check('Go','x := 1\nx := 2',{},false)
check('Lua','print(os.time())',{},false)
out['README.md']=strToU8('# ByteQuest Language Kit\n\nEach course has 30 numbered folders. Start with the example, make the practice change in the game and try the mission before opening the solution. Each source file is an independent program. Run one at a time. Use rustc, Go, Lua 5.3+, Ruby 3.3 or PHP 8.3 on your computer. ByteQuest itself runs offline without any additional tools.\n\nFurther reading\n\n- [The Rust Book](https://doc.rust-lang.org/book/)\n- [A Tour of Go](https://go.dev/tour/)\n- [Lua reference](https://www.lua.org/manual/5.3/)\n- [Ruby documentation](https://docs.ruby-lang.org/en/3.3/)\n- [PHP manual](https://www.php.net/manual/en/)\n')
fs.writeFileSync('language-tests.json',JSON.stringify(cases))
console.log({count,errors,programs:cases.length})
if(errors)process.exitCode=1
else fs.writeFileSync('../outputs/ByteQuest-Language-Kit.zip',zipSync(out))
