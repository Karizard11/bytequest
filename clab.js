// A deliberately small interpreter for classroom examples, isolated in a worker.
// It evaluates syntax trees built from known operations only. It never starts a host compiler.
const prec={'||':1,'&&':2,'==':3,'!=':3,'<':4,'>':4,'>=':4,'<=':4,'+':5,'-':5,'*':6,'/':6,'%':6}
function fail(msg){throw Error(msg)}
function expect(value,type){
 const ok=type==='int'?Number.isInteger(value):type==='bool'?typeof value==='boolean':type==='list'?Array.isArray(value):typeof value==='string'
 if(!ok)fail('Expected '+type+', found '+JSON.stringify(value)+'. Check the declared type and the expression.')
 return value
}
function binary(x,op,y,cs){
 if(op==='&&'||op==='||'){expect(x,'bool');expect(y,'bool');return op==='&&'?x&&y:x||y}
 if(op==='=='||op==='!='){if(typeof x!==typeof y)fail('Compare values of matching types.');return op==='=='?x===y:x!==y}
 if(op==='+'&&(typeof x==='string'||typeof y==='string')){
  const text=v=>cs&&typeof v==='boolean'?(v?'True':'False'):String(v)
  return text(x)+text(y)
 }
 expect(x,'int');expect(y,'int')
 if(!y&&['/','%'].includes(op))fail('Division by zero. Check the divisor first.')
 return {'+':x+y,'-':x-y,'*':x*y,'/':Math.trunc(x/y),'%':x%y,'>':x>y,'<':x<y,'>=':x>=y,'<=':x<=y}[op]
}
export function runC(source,lang,spec,device){
 const cpp=lang==='C++',cs=lang==='C#',java=lang==='Java'
 // Use a new environment for each example. The program cannot remember the previous test.
 if(spec?.inputs){
  let first
  for(const [setup,output] of spec.inputs){
   const res=runC(setup+'\n'+source,lang,{output,need:spec.need})
   first??=res
   if(res.error)return {...res,error:'With '+setup+'\n'+res.error}
  }
  return first
 }
 if(spec?.arrays){
  const init=/\bint\s*\[\s*\]\s+values\s*=\s*\{\s*8\s*,\s*3\s*,\s*6\s*,\s*1\s*\}/
  if(!init.test(source))return {error:'Keep the supplied values array so the next check can change the readings.'}
  for(const numbers of [[9],[0,7,2],[11,0]]){
   const res=runC(source.replace(init,'int[] values = {'+numbers+'}'),lang,{output:numbers[0]+'\n'+numbers.length})
   if(res.error)return {...res,error:'For ['+numbers+'], print values[0] and values.Length. '+res.error}
  }
 }
 const pieces=[...source.matchAll(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"|[a-zA-Z_]\w*|\d+|=>|::|<<|\+\+|--|\+=|-=|\*=|<=|>=|==|!=|&&|\|\||\S/g)].filter(m=>!/^\/[/*]/.test(m[0]))
 let i=0,budget=30000,logs=[],trace=[],methods=new Map(),vars=new Map(),depth=0
 if(device)for(const [name,value] of Object.entries(device.constants))vars.set(name,{type:"int",value,fixed:true})
 const peak=()=>pieces[i]?.[0],at=()=>source.slice(0,pieces[i]?.index??source.length).split('\n').length
 const take=()=>pieces[i++]?.[0],eat=s=>peak()===s&&(i++,true)
 const unsupported=feature=>fail('Line '+at()+' · This offline teaching subset of '+lang+' does not support '+feature+' yet. Try the form in the lesson example.')
 const need=s=>{if(!eat(s))fail('Line '+at()+' needs '+s+' before '+(peak()||'the end')+'.')}
 const ident=()=>{if(!/^[a-zA-Z_]\w*$/.test(peak()||''))fail('Expected a name on line '+at()+'.');return take()}
 const read=k=>vars.get(k)||fail('Unknown name '+k+'. Declare it before using it and check capitalization.')
 const record=(line,k,v)=>{if(trace.length<90)trace.push([line,k,JSON.stringify(v).slice(0,70)])}
 function tick(){if(--budget<0)fail('Too many steps. Check that the loop approaches its stopping condition.')}
 const growable=new WeakSet()
 function type(){
  if(cs&&eat('long'))return 'int'
  if(eat('int')){if(!cpp&&eat('[')){need(']');return 'list'}return 'int'}
  if(eat(java?'boolean':'bool'))return 'bool'
  if(!cpp&&eat(cs?'string':'String'))return 'string'
  if(cpp&&eat('std')){
   need('::')
   if(eat('string'))return 'string'
   need('vector');need('<');need('int');need('>');return 'list'
  }
  if(!cpp&&eat(cs?'List':'ArrayList')){need('<');need(cs?'int':'Integer');need('>');return 'list'}
  unsupported('the type '+(peak()||'at the end of the line'))
 }
 function sequence(close){
  const xs=[]
  if(!eat(close)){do{xs.push(expr())}while(eat(','));need(close)}
  return ()=>xs.map(f=>f())
 }
 function expr(min=1){
  const name=take()
  if(!name)fail('An expression is missing at the end.')
  let get
  if(cs&&name==='int'&&eat('.')){
   const line=at()
   need('TryParse');need('(');const input=expr();need(',');need('out')
   const declare=eat('int')||eat('var'), key=ident()
   need(')')
   get=()=>{
    const text=expect(input(),'string').trim(),value=Number(text)
    const ok=/^[+-]?\d+$/.test(text)&&value>=-2147483648&&value<=2147483647
    if(declare){
     if(vars.has(key))fail('Use out '+key+' without int for an existing variable.')
     vars.set(key,{type:'int'})
    }
    const target=read(key)
    if(target.type!=='int'||target.fixed)fail('out needs a writable int.')
    target.value=ok?value:0
    record(line,key,target.value);record(line,'parsed',ok)
    return ok
   }
  }else if(cs&&name==='$'){
   const raw=take()
   if(!raw?.startsWith('"'))fail('Put the text in double quotes after $.')
   const template=JSON.parse(raw)
   if(/[{}]/.test(template.replace(/\{\s*\w+(?:\.(?:Length|Count))?\s*\}/g,'')))fail('This lab supports {name}, {values.Length} and {items.Count} inside the quotes.')
   get=()=>template.replace(/\{\s*(\w+)(?:\.(Length|Count))?\s*\}/g,(_,key,member)=>{
    const v=read(key).value
    if(member){
     if(!(typeof v==='string'||Array.isArray(v))||growable.has(v)!==(member==='Count'))fail('Use Length for arrays or strings and Count for a list.')
     return v.length
    }
    return typeof v==='boolean'?(v?'True':'False'):String(v)
   })
  }else if(name==='('){get=expr();need(')')}
  else if(name==='-'||name==='!'){const arg=expr(7);get=()=>name==='!'?!expect(arg(),'bool'):-expect(arg(),'int')}
  else if(name==='true'||name==='false')get=()=>name==='true'
  else if(/^\d+$/.test(name)){if(cs&&/^L$/i.test(peak()))take();get=()=>Number(name)}
  else if(name.startsWith('"')){const s=JSON.parse(name);get=()=>s}
  else if(name==='{')get=sequence('}')
  else if(name==='new'&&!cpp){
   if(type()!=='list')fail('Only integer collections use new in this lab.')
   if(eat('(')){need(')');get=()=>{const v=[];growable.add(v);return v}}
   else {need('{');get=sequence('}')}
  }else if(eat('(')){
   const args=sequence(')')
   get=()=>invoke(name,args())
  }else if(/^\w+$/.test(name))get=()=>read(name).value
  else fail('Unexpected '+name+' on line '+at()+'.')
  while(peak()==='.'||peak()==='['){
   const prev=get
   if(eat('[')){const index=expr();need(']');get=()=>element(prev(),index())}
   else{
    need('.');const op=ident(),called=eat('('),args=called?sequence(')'):()=>[]
    get=()=>{
     const v=prev(),xs=args(),isString=typeof v==='string'
     if(!isString&&!Array.isArray(v))fail('This member needs text or an integer collection.')
     if(cs&&((op==='Count'&&!growable.has(v))||(op==='Length'&&growable.has(v))||(op==='Add'&&!growable.has(v))))fail(growable.has(v)?'Lists use .Count.':isString?'Strings use .Length.':'An array has a fixed .Length. To add items, use a List<int>.')
     if((cs&&!called&&['Length','Count'].includes(op)&&!(isString&&op==='Count'))||(java&&((op==='length'&&!!called===isString)||(op==='size'&&called&&!isString)))||(cpp&&called&&(op==='size'||(isString&&op==='length'))))return v.length
     if(!called)fail('Unknown property '+op+'. Check its spelling and whether it needs parentheses.')
     if(!isString&&op===(cpp?'push_back':cs?'Add':'add')){v.push(expect(xs[0],'int'));return java?true:undefined}
     if(!isString&&((java&&op==='get')||(cpp&&op==='at')))return element(v,xs[0])
     if(isString&&((java&&op==='toUpperCase')||(cs&&op==='ToUpper')))return v.toUpperCase()
     if(isString&&((java&&op==='equals')||(cs&&op==='Equals')))return v===xs[0]
     if(isString&&cpp&&op==='substr')return v.slice(xs[0],xs[1]===undefined?undefined:xs[0]+xs[1])
     unsupported('.'+op+'()')
    }
   }
  }
  if(cs&&eat('switch')){
   const input=get,arms=[]
   need('{')
   while(!eat('}')){
    const match=eat('_')?null:expr()
    need('=>');const result=expr()
    arms.push({match,result})
    if(!eat(',')){need('}');break}
   }
   get=()=>{const v=input();for(const arm of arms)if(!arm.match||arm.match()===v)return arm.result()
    fail('No matching arm. Use _ for a fallback.')}
  }
  while(Object.hasOwn(prec,peak())&&prec[peak()]>=min){
   const op=take(),next=expr(prec[op]+1),prev=get
   get=()=>{const v=prev();if(op==='&&'&&v===false||op==='||'&&v===true)return v;return binary(v,op,next(),cs)}
  }
  if(min===1&&eat('?')){const yes=expr();need(':');const no=expr();const prev=get;get=()=>expect(prev(),'bool')?yes():no()}
  return get
 }
 function element(xs,index){expect(index,'int');if(index<0||index>=xs.length)fail('Index '+index+' is outside the collection of length '+xs.length+'. Start counting at zero.');return xs[index]}
 function invoke(name,args){
  if(device&&Object.hasOwn(device.calls,name)){
   const fn=device.calls[name]
   if(args.length!==fn.length)fail(name+' needs '+fn.length+' arguments.')
   return fn(...args)??0
  }
  const m=methods.get(name)||fail('Define '+name+' before calling it.')
  if(++depth>60)fail('Too many nested calls. Check your stopping case.')
  const old=vars;vars=new Map()
  if(m.params.length!==args.length)fail(name+' expects '+m.params.length+' inputs.')
  m.params.forEach(([t,n],j)=>vars.set(n,{type:t,value:expect(args[j],t)}))
  const result=m.body()
  vars=old;depth--
  if(!result)fail('A path through '+name+' reached the end without returning a value.')
  return expect(result.value,m.ret)
 }
 function method(){
  if(!cpp){eat('public');need('static')}
  const ret=type(),name=ident(),params=[]
  need('(')
  if(!eat(')')){do{params.push([type(),ident()])}while(eat(','));need(')')}
  if(peak()!=='{')fail('Use braces around the function body.')
  methods.set(name,{ret,params,body:statement()})
  return ()=>{}
 }
 function assign(){
  const line=at(),key=ident(),op=take()
  if(!['++','--','=','+=','-=','*='].includes(op))fail('Expected an assignment to '+key+'.')
  const rhs=op==='++'||op==='--'?()=>1:expr()
  return ()=>{const v=read(key);if(v.fixed)fail(key+' is a constant.');v.value=expect(op==='='?rhs():binary(v.value,op[0],rhs(),cs),v.type);record(line,key,v.value)}
 }
 function statement(){
  const line=at()
  if(['class','interface','namespace','using','import','package','try','throw','async','await','double','float','decimal','char','enum','struct','#'].includes(peak())&&/^[a-zA-Z_#]/.test(pieces[i+1]?.[0]||''))unsupported(peak()==='#'?'preprocessor directives':peak())
  if(cpp&&peak()==='std'&&pieces[i+1]?.[0]==='::'&&!['cout','vector','string'].includes(pieces[i+2]?.[0]))unsupported('std::'+pieces[i+2]?.[0])
  if(eat('{')){
   const block=[]
   while(!eat('}')){if(!peak())fail('Close the block with }.');block.push(statement())}
   return ()=>{const old=vars;vars=new Map(vars);for(const s of block){const result=s();if(result){vars=old;return result}}vars=old}
  }
  if(eat('if')){
   need('(');const cond=expr();need(')');const yes=statement(),no=eat('else')?statement():()=>{}
   return ()=>{const flag=expect(cond(),'bool');record(line,'condition',flag);return flag?yes():no()}
  }
  if(eat('return')){const v=expr();need(';');return ()=>{const value=v();record(line,'return',value);return {value}}}
  if(peak()==='for'||peak()==='while'||peak()==='foreach'){
   const kind=take();need('(')
   if(kind!=='while'&&(!cs||kind==='foreach')&&[':', 'in'].includes(pieces[i+2]?.[0])){
    if(!cs||!eat('var'))need('int');const key=ident();need(cs?'in':':');const source=expr();need(')');const body=statement()
    return ()=>{const old=vars;vars=new Map(vars);for(const x of expect(source(),'list')){tick();vars.set(key,{type:'int',value:x});record(line,key,x);const v=body();if(v){vars=old;return v}}vars=old}
   }
   const init=kind==='for'?statement():()=>{},cond=expr()
   if(kind==='for')need(';')
   const step=kind==='for'?assign():()=>{};need(')');const body=statement()
   return ()=>{const old=vars;vars=new Map(vars);init();while(true){const passes=expect(cond(),'bool');record(line,'condition',passes);if(!passes)break;tick();const v=body();if(v){vars=old;return v}step()}vars=old}
  }
  if((cs&&peak()==='Console')||(java&&peak()==='System')||(cpp&&pieces[i+2]?.[0]==='cout')){
   if(cpp){need('std');need('::');need('cout');need('<<')}
   else if(java){need('System');need('.');need('out');need('.');if(['print','printf'].includes(peak()))unsupported('System.out.'+peak());need('println');need('(')}
   else{need('Console');need('.');if(peak()==='Write')unsupported('Console.Write');need('WriteLine');need('(')}
   const display=[expr()]
   if(cpp){while(eat('<<')){if(eat('std')){need('::');need('endl');display.push(()=>'\n')}else display.push(expr())}}
   else need(')')
   need(';')
   return ()=>{const str=display.map(f=>{const x=f();return typeof x==='boolean'?(cs?x?'True':'False':cpp?Number(x):x):x}).join('');logs.push(str+(cpp?'':'\n'));record(line,'output',str)}
  }
  if(peak()==='static'||peak()==='public')return method()
  const fixed=eat(java?'final':'const')
  if((cs&&['var','long'].includes(peak()))||['int','bool','boolean','string','String','List','ArrayList','std'].includes(peak())){
   const start=i,t=cs&&eat('var')?null:type(),name=ident()
   if(cpp&&peak()==='('){i=start;return method()}
   if(!eat('=')&&!(cpp&&peak()==='{'))fail('Initialize '+name+' with = and a starting value.')
   const right=expr();need(';')
   return ()=>{if(vars.has(name))fail('A variable named '+name+' already exists.');const v=t?expect(right(),t):right();if(t==='list')v.forEach(n=>expect(n,'int'));vars.set(name,{type:t??(Array.isArray(v)?'list':typeof v==='string'?'string':typeof v==='boolean'?'bool':'int'),value:v,fixed});record(line,name,v)}
  }
  if(['++','--','=','+=','-=','*='].includes(pieces[i+1]?.[0])){const a=assign();need(';');return a}
  const run=expr();need(';');return ()=>{run()}
 }
 let error=''
 try{
  while(peak()){const op=statement();op()}
  if(spec?.rows){
   for(const [args,want] of spec.rows){
    const value=invoke(spec.expr,args),label=spec.expr+'('+args.map(x=>JSON.stringify(x)).join(', ')+')'
    logs.push(label+' → '+value+'\n')
    if(value!==want){error=label+' should return '+want+'. Got '+value+'.';break}
   }
  }
  const printed=logs.join('').replace(/\n$/,'')
  if(spec?.output!==undefined&&printed!==String(spec.output))error='Expected '+JSON.stringify(spec.output)+'. Got '+JSON.stringify(printed)+'.'
  if(!error&&spec?.need&&!new RegExp(spec.need).test(pieces.map(x=>x[0]).join(' ')))error='The output matches. Include the technique from this lesson.'
 }catch(e){error=e.message}
 return {output:logs.join('').replace(/\n$/,'').slice(0,2500),error,trace}
}
