import {checkPort} from "./port-runner"
import {checkOwners} from "./port-owners"
import {checkJUnit} from "./port-junit"
import {checkPom} from "./port-maven"
import {checkDotnet} from "./studio-csharp"
import {checkWeb} from './web-exercises'
import {replayProgram} from './scenario-runner'
import {fieldRun} from './field-runtime'
import {checkShell} from './shell'
import {pythonLiteral,assignment} from './python-values'
import {classLab} from './objectlab'
import {runC} from './clab'
function nodeLab(input){
 const files=new Map([['note.txt','Ready'],['crew.txt','Jo,Kai']])
 if(input)for(const key of Object.keys(input.files||{}))files.set(key,input.files[key])
 function readFileSync(name){if(!files.has(name))throw Error('No lab file named '+name);return files.get(name)}
 class EventEmitter {
  constructor(){this.listeners=new Map()}
  on(key,fn){this.listeners.set(key,[...this.listeners.get(key)||[],fn]);return this}
  emit(key,...args){for(const fn of this.listeners.get(key)||[])fn(...args);return this.listeners.has(key)}
 }
 const modules=new Map(Object.entries({
  events:{EventEmitter},http:{createServer:fn=>fn},path:{basename:s=>s.split('/').filter(Boolean).pop()||'',dirname:s=>s.includes('/')?s.slice(0,s.lastIndexOf('/'))||'/':'.'},
  fs:{readFileSync,writeFileSync:(name,x)=>{files.set(name,String(x))},appendFileSync:(name,x)=>{files.set(name,(files.get(name)||'')+x)}},
  'fs/promises':{readFile:async name=>readFileSync(name)}
 }))
 return {module:{exports:{}},process:{argv:['node','app.js',...(input?.args||['Sky','4'])],env:{REGION:input?.region??'east'}},
 require:name=>{const m=modules.get(name.replace(/^node:/,''));if(!m)throw Error('This offline simulation does not include the Node.js module '+name+'. Try fs, fs/promises, path, events or http.');return m},
 request:(server,url)=>{let response; server({url,method:'GET'},{statusCode:200,end(body){if(response)throw Error('The response already ended.');response={status:this.statusCode,body}}});return response}}
}
const show=v=>(JSON.stringify(v)??'no value').slice(0,240)
const ordered=v=>Array.isArray(v)?v.map(ordered):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,ordered(v[k])])):v
import _ from 'lodash'
import * as d3 from 'd3-array'
self.onmessage=async({data:{lang,code,spec={},poly,toolbox}})=>{
 if(spec.owner)return postMessage(checkOwners(code,spec))
 if(spec.junit)return postMessage(checkJUnit(code,spec.junit))
 if(spec.pom)return postMessage(checkPom(code,spec.pom))
 if(spec.port)return postMessage(checkPort(code,spec))
 if(spec.dotnet)return postMessage(checkDotnet(code,spec))
 if(spec.webTest)return postMessage(await checkWeb(code,spec.webTest,nodeLab,{_,d3}))
 if(spec.replay)return postMessage(await replayProgram(s=>runC(s,lang),code,spec))
 if(spec.fieldLab)return postMessage(fieldRun(code,spec.fieldLab))
 if(lang==='Shell')return postMessage(checkShell(code,spec.shell))
 if(['C#','Java','C++'].includes(lang)){
  if(!poly)return postMessage(runC(code,lang,spec))
  try{
   code=classLab(code,lang,poly.privateField)
   if(lang==='C++'&&spec.probes)spec.probes=spec.probes.map(([expr,...rest])=>[expr.startsWith(poly.name+'(')?'new '+expr:expr,...rest])
  }catch(e){return postMessage({error:e.message})}
 }
 const literal=lang==='Python'?pythonLiteral:x=>JSON.stringify(x)
 const tasks=spec.loader?.cases.map(([reply,args,want])=>[
  (reply===null?'Request rejected':'Reply '+reply)+(args.length?' · minimum '+args[0]:''),want
 ])||spec.probes||spec.rows?.map(([args,want])=>[spec.expr+'('+args.map(literal).join(', ')+')',want])||[]
 let offset=0, context=''
 let printed='',error='',checks=[],observations=[],evidence=[],binding
 const write=x=>{printed=(printed+String(x).slice(0,3000)).slice(0,3000)}
 const display=lang==='Python'?x=>(pythonLiteral(x)??'no value').slice(0,240):show
 function assess(i,value){
  const [expr,want,init,label]=tasks[i]
  const pass=JSON.stringify(ordered(value))===JSON.stringify(ordered(want))
  observations.push({ok:pass,value:display(value)})
  if(spec.observe)evidence.push({pass,got:display(value),index:i})
  checks.push((pass?'✓ ':'× ')+(label?label+' → '+(value===true?'accepted':value===false?'rejected':'no boolean'):(init&&lang==='Python'?init+' → ':'')+expr+' → '+display(value)))
  if(!pass&&!error)error=label?(label+(want?' should pass your test.':' should fail your test.')):'Expected '+display(want)+' from '+expr+'. Got '+display(value)+'.'
 }
 const reader=lang==='Python'?'input()':'prompt()'
 let replies=[]
 function readReply(){
  if(!replies.length)throw Error('There are no more input lines. Check how many times you call '+reader+'.')
  return replies.shift()
 }
 async function runInputs(run){
  if(spec.previewInput){
   replies=spec.previewInput.slice()
   await run()
  }else if(spec.stdin){
   for(const [lines,want] of spec.stdin){
    replies=lines.slice()
    printed=''
    context='Input · '+lines.map(show).join(' / ')
    await run()
    const got=printed.replace(/\n$/,'')
    const ok=got===want&&!replies.length
    observations.push({ok,value:got})
    checks.push((ok?'✓ ':'× ')+context+' → '+(printed?(got.replaceAll('\n',' ↵ ')||'blank line'):'no output'))
    if(!ok&&!error)error=context+(replies.length?' · '+replies.length+(replies.length===1?' unread line.':' unread lines.')+' Read each reply with '+reader+'.':
      '\nExpected\n'+want+'\nYour output\n'+(printed?got:'(nothing)'))
   }
   printed=''
  }
 }
 try{
  if(lang==='Python'){
   Sk.configure({output:write,inputfun:readReply,inputfunTakesPrompt:true,__future__:Sk.python3,execLimit:1000,read:name=>{if(!Sk.builtinFiles.files[name])throw Error('Module unavailable');return Sk.builtinFiles.files[name]}})
   Sk.builtins.quest_probe=new Sk.builtin.func((i,value)=>{assess(Sk.ffi.remapToJs(i),Sk.ffi.remapToJs(value));return Sk.builtin.none.none$})
   const execute=source=>Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<stdin>',false,source+'\n',true))
   if(spec.previewInput||spec.stdin)await runInputs(()=>execute(code))
   else if(spec.crewAssignment){
    const module=await execute(code)
    const names=Object.entries(module.$d).filter(([key])=>!['__name__','__doc__','__file__','__package__'].includes(key))
    const count=names.find(([,value])=>value instanceof Sk.builtin.int_ && value.v===3)
    if(count){
     binding=count[0].replace(/_\$r[wn]\$$/,'')
     observations.push({ok:true,value:binding+' = 3'})
     checks.push('✓ '+binding+' holds the integer 3.')
     if(binding==='print')checks.push('Naming tip · print also names a built-in function. Using it for a count hides that function.')
     if(binding.length<3 || /^(_+|x|n|num|data|value|count|three|temp|thing)$/i.test(binding))
       checks.push('Naming tip · '+binding+' works. A name like people_aboard also tells a teammate what you counted.')
     if(!/\s=\s/.test(code))checks.push('Style tip · Spaces around = can make the assignment easier to scan. They do not change the value.')
    }else if(!names.length) error=printed?'The console showed '+show(printed.trim())+'. Give the number a name so the next step can reuse it.':'The program ran without storing the count. Put a name before = and a value after it.'
    else {
     const [key,value]=names[0]
     error=value instanceof Sk.builtin.str ? key+' stores text. The crew size needs an integer so we can add people. Try removing the quotes.' :
       key+' needs to hold the whole number 3. Check the value on the right of =.'
    }
   }else if(spec.crewInput || spec.inputPrint || spec.flags){
    const [name,pairs]=spec.crewInput?[spec.crewInput,[[3,5],[0,2],[7,9]]]:
      spec.flags?['paid, ready',[[[true,true],'True'],[[true,false],'False'],[[false,true],'False'],[[false,false],'False']]]:spec.inputPrint
    for(const [input,want] of pairs){
     const setup=assignment(name,input)
     context=setup
     offset=1
     printed=''
     await execute(setup+'\n'+code)
     const got=printed.replace(/\n$/,'')
     const ok=want==='' ? printed===(spec.blankLine?'\n':'') : got===String(want)
     observations.push({ok,value:got,setup})
     checks.push((ok?'✓ ':'× ')+setup+' → '+(got.replaceAll('\n',' ↵ ')||(printed?'blank line':'no output')))
     if(!ok&&!error)error='With '+setup+', expected '+show(want)+', got '+(printed?show(got):'no output')+'. '+(spec.crewInput?'Use the starting value each time. A fixed total only works for one crew.':'Check how this input changes the result.')
    }
    printed=''
   }else{
    const probes=tasks.map(([expr,,init],i)=>(init||'')+'\nquest_probe('+i+', '+expr+')').join('\n')
    await execute((spec.setup?spec.setup+'\n':'')+code+'\n\n'+probes)
   }
  }else{
   const env={...(toolbox?{_,d3}:{}),console:{log:(...args)=>write(args.map(v=>typeof v==='object'?show(v):String(v)).join(' ')+'\n')},quest_probe:assess,...(lang==='Node.js'?nodeLab():{})}
   const AsyncFunction=(async()=>{}).constructor
   const probes=spec.loader ? "" : tasks.map(([expr,,init],i)=>{
    if(spec.keepInputs&&spec.rows){
     const input=JSON.stringify(spec.rows[i][0])
     return '\n;{const questArgs='+input+'; const beforeCall=JSON.stringify(questArgs); const reply=await '+spec.expr+'(...questArgs); if(JSON.stringify(questArgs)!==beforeCall)throw Error("Your function changed its input. Try making a copy before modifying it."); quest_probe('+i+',reply);}'
    }
    return (init||'')+'\n;quest_probe('+i+', await ('+expr+'));'
   }).join('\n')
   if(lang==='JavaScript' && (spec.previewInput||spec.stdin)){
    const run=new AsyncFunction('console','prompt','"use strict";\n'+code)
    await runInputs(()=>run(env.console,readReply))
   }else if(spec.loader){
    const run=new AsyncFunction("console",'"use strict";\n'+code+'\n;return '+spec.loader.name+';')
    const fn=await run(env.console)
    for(const [i,[reply,args]] of spec.loader.cases.entries()){
     context=tasks[i][0]
     const load=async()=>{if(reply===null)throw Error("Offline");return reply}
     assess(i,await fn(load,...args))
    }
   }else if(spec.logCases){
    const {names,rows}=spec.logCases
    const run=new AsyncFunction('console',...names,'"use strict";\n'+code)
    for(const [args,want] of rows){
     const setup=names.map((name,n)=>name+' = '+show(args[n])).join(', ')
     printed=''
     await run(env.console,...args)
     const got=printed.replace(/\n$/,'')
     const ok=got===String(want)
     observations.push({ok,value:got,setup})
     checks.push((ok?'✓ ':'× ')+setup+' → '+(got||'no output'))
     if(!ok&&!error)error='With '+setup+', expected '+show(want)+', got '+(got?show(got):'no output')+'. Check what you pass to console.log.'
    }
    printed=''
   }else if(spec.scoreChange){
    for(const score of [4,0,11]){
     const want=spec.scoreChange==='reset'?0:score+2
     const got=await new AsyncFunction('score','"use strict";\n'+code+'\n;return score')(score)
     observations.push({ok:got===want,value:String(got)})
     checks.push((got===want?'✓ ':'× ')+'score starts at '+score+' → '+show(got))
     if(got!==want&&!error)error='Starting at '+score+', expected '+want+' but got '+show(got)+'.'
    }
   }else await new AsyncFunction(...Object.keys(env),'"use strict";\n'+(lang==='TypeScript'?self.compileLesson(code):code)+'\n;\n'+probes)(...Object.values(env))
  }
  printed=printed.replace(/\n$/,'')
  if(!error&&tasks.length&&tasks.length!==checks.length)error='Finish the function so each check can run.'
  if(!error&&spec.output!==undefined&&printed!==String(spec.output))error='Expected '+show(spec.output)+'. '+(printed?'Got '+show(printed)+'. Compare spelling, spaces and line breaks.':'Nothing was displayed. Send a value to '+(lang==='Python'?'print':'console.log')+'.')
  if(!error&&spec.need&&!new RegExp(spec.need).test(spec.need.startsWith('#')?code:code.replace(lang==='Python'?/^\s*#.*$/gm:/\/\*[\s\S]*?\*\/|\/\/.*$/gm,'')))error='The result looks right. Try using the technique from this lesson too.'
 }catch(e){
  error=String(e).slice(0,350).replace(/ on line (\d+)/,(s,n)=>n-offset>code.split('\n').length||n<=offset?'':' on line '+(n-offset))
  if(lang==='Python'){
   const line=Number(error.match(/on line (\d+)/)?.[1])
   const statement=code.split('\n')[line-1]?.trim()||''
   if(/SyntaxError|ParseError/.test(error)&&/^match\s+.+:\s*(?:#.*)?$/.test(statement))
    error='Line '+line+' · This offline teaching subset does not support Python match/case yet. Try if, elif and else.'
   else if(/^(?:ImportError|NotImplementedError):/.test(error)&&/^(?:from|import)\s/.test(statement)){
    const module=error.match(/(?:No module named |NotImplementedError: )([\w.]+)/)?.[1]||statement.split(/\s+/)[1]
    error='Line '+line+' · This offline lab could not load '+module+'. Check the spelling. Only part of the Python standard library is available here.'
   }
  }else if(lang==='Node.js'&&/Cannot use import statement/.test(error)){
   error='This offline simulation uses require() for Node.js modules. ES module imports are unavailable here.'
  }
  if(context)error=context+'\n'+error
 }
 postMessage({error,binding,observations,...(spec.observe?{evidence,printed}:{}),output:[printed,...checks].filter(Boolean).join('\n')})
}
