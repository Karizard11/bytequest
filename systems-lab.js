// Small offline Rust & Go interpreters. Build closures over parsed statements.
// The only callable operations are those below and student-defined functions.
const priority = new Map(Object.entries({'||':1,'&&':2,'==':3,'!=':3,'<':4,'>':4,'>=':4,'<=':4,'+':5,'-':5,'*':6,'/':6,'%':6}))
const fail = msg=>{throw Error(msg)}
const int=x=>Number.isSafeInteger(x)?x:fail('Use a small whole number here.')
const bool=x=>typeof x==='boolean'?x:fail('A condition must be true or false.')
const value=x=>x?.owned??x
function calc(a,op,b,rust){
 const x=value(a),y=value(b)
 if(op==='=='||op==='!='){
  if(typeof x!==typeof y)fail('Compare two values of the same type.')
  return op==='=='?x===y:x!==y
 }
 if(!rust&&op==='+'&&typeof x==='string'&&typeof y==='string')return x+y
 int(x);int(y)
 if(!y&&(op==='/'||op==='%'))fail('Cannot divide by zero. Check the divisor first.')
 return {'+':x+y,'-':x-y,'*':x*y,'/':Math.trunc(x/y),'%':x%y,'>':x>y,'<':x<y,'>=':x>=y,'<=':x<=y}[op]
}
export function systemsLab(code,lang,exercise){
 const rust=lang==='Rust',tokens=[]
 let line=1,capacityName
 for(const m of code.matchAll(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"|[a-zA-Z_]\w*|\d+|::|:=|->|=>|\.\.=?|\+\+|--|\+=|-=|\*=|<=|>=|==|!=|&&|\|\||\n|\S/g)){
  if(!/^\/[/*]/.test(m[0])&&m[0]!=='\n')tokens.push([m[0],line])
  line+=m[0].split('\n').length-1
 }
 let p=0,frames=[new Map()],output=[],trace=[],fuel=20000
 const peek=(n=0)=>tokens[p+n]?.[0], at=()=>tokens[p]?.[1]??line
 const take=()=>tokens[p++]?.[0], eat=t=>peek()===t&&(p++,true)
 const bad=msg=>fail('Line '+at()+'. '+msg)
 const unsupported=(feature,n=at())=>fail('Line '+n+'. This offline teaching subset of '+lang+' does not support '+feature+' yet. Try the form in the lesson example.')
 const need=t=>eat(t)||bad('Expected '+t+' before '+(peek()||'the end')+'.')
 const name=()=>/^[a-zA-Z_]\w*$/.test(peek()||'')?take():bad('Give this value a name.')
 const end=()=>{if(!eat(';')&&(rust||peek()&&peek()!=='}'&&at()===tokens[p-1]?.[1]))bad(rust?'Finish this instruction with a semicolon.':'Start the next instruction on a new line.')}
 const tick=()=>{if(--fuel<0)fail('Too many steps. Check the stopping condition of your loop.')}
 const record=(n,k,x)=>{if(trace.length<90)trace.push([n,k,JSON.stringify(value(x),(_,v)=>v instanceof Map?Object.fromEntries(v):v)?.slice(0,70)??'function'])}
 const bind=(n,k,x,mut=false)=>{
  if(!rust&&k==='_')return
  if(!rust&&frames.at(-1).has(k))fail(k+' already exists. Update it with = instead.')
  frames.at(-1).set(k,{x,mut});record(n,k,x)
 }
 const lookup=k=>{
  for(let i=frames.length-1;i>=0;i--){
   const e=frames[i].get(k)
   if(e){if(e.moved)fail(k+' was moved. Use the new owner, borrow with &, or clone before moving.');return e}
  }
  fail('Unknown name '+k+'. Check the spelling and declare it before use.')
 }
 function writable(k){
  const e=lookup(k)
  if(!e.mut)fail('Cannot change '+k+'. '+(rust?'Declare it with let mut.':'A constant cannot be updated.'))
  return e
 }
 function nested(f){
  frames.push(new Map())
  try{return f()}finally{frames.pop()}
 }
 function list(close,read=expr){
  const items=[]
  while(!eat(close)){
   items.push(read())
   if(eat(close))break
   need(',')
  }
  return items
 }
 function call(k,args){
  const x=args[0]
  if(!rust){
   if(k==='len')return typeof x==='string'?new TextEncoder().encode(x).length:x instanceof Map?x.size:x.length??fail('Use len on a slice, map or string.')
   if(k==='append'){if(!Array.isArray(x))fail('append expects a slice.');return x.concat(args.slice(1))}
  }else if(k==='Some')return {some:x}
  const fn=lookup(k).x
  if(typeof fn!=='function')fail(k+' is a value. Remove the parentheses.')
  return fn(args)
 }
 function method(x,k,args,owner,n){
  const v=value(x),a=args[0]
  if(k==='len'&&(typeof v==='string'||Array.isArray(v)))return typeof v==='string'?new TextEncoder().encode(v).length:v.length
  if(k==='clone')return structuredClone(x)
  if(k==='to_uppercase'&&typeof v==='string')return {owned:v.toUpperCase()}
  if(k==='trim'&&typeof v==='string')return v.trim()
  if(k==='unwrap_or'&&x&&'some' in Object(x))return x.some??a
  if(k==='abs')return Math.abs(int(v))
  if(k==='min'||k==='max')return Math[k](int(v),int(a))
  if(k==='contains'&&Array.isArray(v))return v.includes(a)
  if(k==='push_str'&&x.owned!==undefined&&typeof value(a)==='string'){writable(owner);x.owned+=value(a);record(n,owner,x);return}
  if(k==='push'&&Array.isArray(v)){writable(owner);v.push(int(a));record(n,owner,v);return}
  if(k==='pop'&&Array.isArray(v)){writable(owner);const some=v.pop();record(n,owner,v);return {some}}
  unsupported('.'+k+'() on this value',n)
 }
 function expr(min=1){
  const n=at(),k=take()
  let f
  if(!k)bad('An expression is missing.')
  if(k==='-'||k==='!'){const a=expr(7);f=()=>k==='-'?-int(a()):!bool(a())}
  else if(k==='&'&&rust){const a=expr(7);f=()=>a()}
  else if(k==='('){const xs=list(')');f=()=>xs.length===1?xs[0]():xs.map(a=>a())}
  else if(k==='true'||k==='false')f=()=>k==='true'
  else if(/^\d+$/.test(k)){
   const suffix=rust&&/^(u8|u32|i32|usize)$/.test(peek())?take():null
   f=()=>typed(int(+k),suffix)
   if(suffix)f.suffix=suffix
  }
  else if(k.startsWith('"')){const x=JSON.parse(k);f=()=>x}
  else if(rust&&k==='String'&&eat('::')){need('from');need('(');const a=expr();need(')');f=()=>({owned:String(value(a()))})}
  else if(rust&&k==='None')f=()=>({some:undefined})
  else if(rust&&k==='match'){
   const subject=expr();need('{')
   const arms=list('}',()=>{const key=eat('_')?null:expr();need('=>');return [key,expr()]})
   f=()=>{const v=subject();return (arms.find(([test])=>!test||test()===v)||fail('Add a default _ arm.'))[1]()}
  }
  else if(rust&&k==='if'){const test=expr();need('{');const a=expr();need('}');need('else');need('{');const b=expr();need('}');f=()=>bool(test())?a():b()}
  else if(!rust&&k==='func')f=func()
  else if(!rust&&k==='map'){
   need('[');need('string');need(']');need('int');need('{')
   const rows=list('}',()=>{const key=expr();need(':');return [key,expr()]})
   f=()=>new Map(rows.map(([a,b])=>[a(),b()]))
  }
  else if(k==='['||rust&&k==='vec'&&eat('!')&&need('[')){
   if(!rust){if(peek()!==']')take();need(']');need('int');need('{')}
   const xs=list(rust?']':'}');f=()=>xs.map(a=>int(a()))
  }
  else if(rust&&/^[A-Z]/.test(k)&&eat('{')){
   const fields=list('}',()=>{const key=name();need(':');return [key,expr()]})
   f=()=>{const def=lookup(k).x;if(def.length!==fields.length||fields.some(([key])=>!def.includes(key)))fail('Check the fields of '+k+'.');return {fields:new Map(fields.map(([key,x])=>[key,int(x())]))}}
  }
  else if(/^[a-zA-Z_]\w*$/.test(k)){
   if(eat('(')){const args=list(')');f=()=>call(k,args.map(a=>a()))}
   else{f=()=>lookup(k).x;f.id=k}
  }else bad('Unexpected '+k+'. Check the expression.')
  while(peek()==='['||peek()==='.'){
   const prev=f
   if(eat('[')){
    const idx=peek()===':'?()=>0:expr(),slice=eat(':'),hi=slice&&peek()!==']'?expr():null;need(']')
    f=()=>{
     const v=prev(),i=idx()
     if(v instanceof Map)return v.get(i)??0
     const j=hi?hi():v.length
     if(!Array.isArray(v)||int(i)<0||(slice?int(j)>v.length||i>j:i>=v.length))fail('Index outside the collection. Start at zero and check the length.')
     return slice?v.slice(i,j):v[i]
    }
   }else{
    need('.');const key=take()
    if(!rust)unsupported(k+'.'+key)
    if(eat('(')){const args=list(')');f=()=>method(prev(),key,args.map(a=>a()),k,n)}
    else f=()=>{const x=prev();return (x.fields?.get(key)??(Array.isArray(x)?x[+key]:undefined))??fail('Unknown field '+key+'.')}
   }
  }
  while(priority.get(peek())>=min){
   const op=take(),a=f,b=expr(priority.get(op)+1)
   f=()=>op==='&&'?bool(a())&&bool(b()):op==='||'?bool(a())||bool(b()):calc(a(),op,b(),rust)
  }
  return f
 }
 function typed(x,t){
  if(!t)return x
  if(t==='bool')return bool(x)
  if(t==='string'||t==='&str'){if(typeof x!=='string')fail('Expected quoted text.');return x}
  if(!['i32','usize','u32','u8','int'].includes(t))unsupported('the type '+t)
  if(t.startsWith('u')&&x<0)fail('An unsigned number cannot be negative.')
  if(t==='u8'&&x>255)fail('The largest value a u8 can hold is 255. Use a wider type such as u32 for '+x+'.')
  if(t==='u32'&&x>4294967295)fail('This value is too large for u32.')
  return int(x)
 }
 function type(){return eat('&')?'&'+name():name()}
 function func(){
  need('(')
  const params=list(')',()=>{const k=name();if(rust)need(':');return [k,type()]})
  if(rust)need('->')
  const result=type(),body=block()
  return ()=>args=>nested(()=>{
   if(args.length!==params.length)fail('Check the number of function arguments.')
   params.forEach(([k,t],i)=>bind(1,k,typed(args[i],t),!rust))
   const r=body()
   if(!r?.returned)fail('Return a value from your function.')
   return typed(r.x,result)
  })
 }
 function block(close=true){
  if(close)need('{')
  const steps=[]
  while(peek()&&peek()!=='}')steps.push(statement())
  if(close)need('}')
  return ()=>nested(()=>{for(const step of steps){tick();const r=step();if(r)return r}})
 }

 function statement(){
  const n=at()
  if((rust?['use','impl','enum','trait','async','mod','pub']:['import','package','defer','go','select','type','switch']).includes(peek()))unsupported(peek())
  if(rust&&peek(1)==='!'&&peek()!=='println'&&peek()!=='vec')unsupported(peek()+'!')
  if(eat(';'))return ()=>{}
  if(rust?eat('println'):eat('fmt')){
   if(rust)need('!')
   else{need('.');if(peek()&&peek()!=='Println')unsupported('fmt.'+peek());need('Println')}
   need('(');const args=list(')');end()
   return ()=>{
    const xs=args.map(a=>value(a()))
    let text=xs.join(' ')
    if(rust){
     const fmt=xs.shift()
     if(typeof fmt!=='string')fail('Start println! with a format string in double quotes.')
     text=fmt.replace(/\{(\w*)\}/g,(_,k)=>k?value(lookup(k).x):xs.shift()??fail('Each {} needs a value.'))
     if(xs.length)fail('Add a {} for each displayed value.')
    }
    if(output.length>100||text.length>3000)fail('Too much output. Shorten the loop or the text.')
    output.push(text);record(n,'Output',text)
   }
  }
  if(rust&&eat('struct')){
   const k=name();need('{');const fields=list('}',()=>{const key=name();need(':');need('i32');return key})
   return ()=>{bind(n,k,fields)}
  }
  if(rust&&eat('fn')){
   const k=name(),f=func()
   return ()=>{bind(n,k,f())}
  }
  if(eat('if')){
   const test=expr(),yes=block(),no=eat('else')?(peek()==='if'?statement():block()):()=>{}
   return ()=>bool(test())?yes():no()
  }
  if(eat('return')){const x=expr();end();return ()=>({returned:true,x:x()})}
  if(eat('break')){end();return ()=>({stop:true})}
  if(eat('continue')){end();return ()=>({skip:true})}
  if(rust&&eat('while')||!rust&&eat('for')){
   if(!rust&&[',',':='].includes(peek(1))){
    const a=name(),b=eat(',')?name():null;need(':=');need('range');const source=expr(),body=block()
    return ()=>{
     const xs=source()
     for(const [i,x] of xs.entries()){
      tick()
      const r=nested(()=>{bind(n,a,i,true);if(b)bind(n,b,x,true);return body()})
      if(r?.stop)break
      if(r?.returned)return r
     }
    }
   }
   const test=expr(),body=block()
   return ()=>{while(bool(test())){tick();const r=body();if(r?.stop)break;if(r?.returned)return r}}
  }
  if(rust&&eat('for')){
   const k=name();need('in');const a=expr(),op=['..','..='].includes(peek())?take():null,b=op?expr():null,body=block()
   return ()=>{
    const src=a(),from=op?int(src):0,to=op?int(b())+(op==='..='?1:0):src.length
    if(!op&&!Array.isArray(src))fail('Loop over a range or a collection.')
    for(let i=from;i<to;i++){
     tick()
     const r=nested(()=>{bind(n,k,op?i:src[i]);return body()})
     if(r?.stop)break
     if(r?.returned)return r
    }
   }
  }
  // Go's comma-ok form distinguishes a missing key from a stored zero.
  if(!rust&&peek(1)===','&&peek(3)===':='){
   const key=name();need(',');const ok=name();need(':=')
   const table=name();need('[');const index=expr();need(']');end()
   return ()=>{
    const map=lookup(table).x,i=index()
    if(!(map instanceof Map)||typeof i!=='string')fail('Use a string key with a map for a two-value lookup.')
    bind(n,key,map.get(i)??0,true);bind(n,ok,map.has(i),true)
   }
  }
  const short=!rust&&peek(1)===':=',constant=eat('const')
  if(short||constant||eat(rust?'let':'var')){
   const mut=!constant&&(!rust||eat('mut')),k=name(),t=rust?(eat(':')?type():null):!short&&peek()!=='='?type():null
   if(rust&&constant&&!t)bad('A const declaration needs a type. Add : u32 after the name for this whole number.')
   need(short?':=':'=')
   const a=expr();end()
   if(t && a.suffix && t!==a.suffix)bad('The number has type '+a.suffix+' but the declaration requires '+t+'.')
   return ()=>{
    let x=typed(a(),t)
    if(exercise && constant && t==='u32' && x===exercise.capacity && !capacityName) {
     capacityName=k
     if(exercise.override!==undefined)x=exercise.override
    }
    if(rust&&a.id&&(x?.owned!==undefined||Array.isArray(x)))lookup(a.id).moved=true
    bind(n,k,x,mut)
   }
  }
  if(['=','+=','-=','*=','++','--'].includes(peek(1))){
   const k=name(),op=take(),inc=['++','--'].includes(op)
   if(rust&&inc)bad('Use += 1 or -= 1 in Rust.')
   const a=inc?()=>1:expr();end()
   return ()=>{
    const e=writable(k),x=op==='='?a():calc(e.x,op[0],a(),rust)
    if(typeof x!==typeof e.x)fail('Keep the same type when updating '+k+'.')
    e.x=x;record(n,k,x)
   }
  }
  if(!rust&&peek(1)==='['){
   const k=name();need('[');const idx=expr();need(']');need('=');const a=expr();end()
   return ()=>{
    const x=writable(k).x,i=idx(),v=int(a())
    if(x instanceof Map)x.set(i,v)
    else if(Array.isArray(x)&&int(i)>=0&&i<x.length)x[i]=v
    else fail('Check the index before updating this slice.')
    record(n,k,x)
   }
  }
  const a=expr()
  if(rust&&peek()==='}')return ()=>({returned:true,x:a()})
  end();return ()=>{a()}
 }
 if(exercise)bind(0,'loaded',exercise.loaded)
 const run=block(false)
 if(peek())bad('Extra closing brace.')
 if(run())fail('Use return inside a function and break or continue inside a loop.')
 if(exercise&&!capacityName)fail('Declare a const with type u32 for the capacity of '+exercise.capacity+'. Choose its name and use it in the calculation.')
 return {output:output.join('\n'),trace}
}
