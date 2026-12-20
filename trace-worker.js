import {parser} from '@lezer/javascript'
// Tracing runs separately from grading. Capture values immediately so a later push
// or append doesn't change earlier frames. Keep the worker message bounded.
function value(x,py=false){
 if(typeof x==='undefined')return 'undefined'
 if(x===null&&py)return 'None'
 if(typeof x==='boolean'&&py)return x?'True':'False'
 if(typeof x==='number'&&!Number.isFinite(x))return String(x)
 try{return (JSON.stringify(x)??String(x)).slice(0,200)}catch{return '…'}
}
function instrument(src,lesson=false){
 const tree=parser.parse(src),names=new Set(),points=[],ends=[]
 let error=false
 tree.iterate({enter(n){
  if(n.type.isError)error=true
  if(n.name==='VariableDefinition'){
   const k=src.slice(n.from,n.to)
   if(/^[a-zA-Z_$][\w$]{0,48}$/.test(k)&&k!=='sortCargo'&&names.size<20)names.add(k)
  }
  if(!/^(VariableDeclaration|ReturnStatement|IfStatement|ForStatement|WhileStatement|BreakStatement|ContinueStatement|ExpressionStatement|ThrowStatement|DoStatement|SwitchStatement)$/.test(n.name))return
  const parent=n.node.parent?.name
  if(parent==='Script'&&!lesson||parent==='ForSpec'||parent==='ForOfSpec'||parent==='ForInSpec')return
  const wrap=/^(IfStatement|ForStatement|WhileStatement|DoStatement)$/.test(parent)
  if(parent!=='Block'&&!wrap&&!(lesson&&parent==='Script'))return
  const line=src.slice(0,n.from).split('\n').length
  points.push([n.from,line,wrap])
  if(wrap)ends.push(n.to)
 }})
 if(error)throw Error('Check the JavaScript syntax with Run belt before tracing.')
 const hook='__byteStep'+Math.random().toString(36).slice(2)
 const fields=Array.from(names,k=>'['+JSON.stringify(k)+',()=>'+k+']').join(',')
 const edits=points.map(([at,line,wrap])=>[at, (wrap?'{':'')+';'+hook+'('+line+',['+fields+']);'])
 for(const at of ends)edits.push([at,'}'])
 let body=src
 for(const [at,part] of edits.sort((a,b)=>b[0]-a[0]))body=body.slice(0,at)+part+body.slice(at)
 return {hook,body}
}
const send=self.postMessage.bind(self)
self.onmessage=async({data:{source,args=[],replies=[],l,lesson=false,target='sortCargo'}})=>{
 const frames=[]
 let clipped=false,answer,printed='',error=''
 const log=x=>printed=(printed+String(x).slice(0,250)).slice(0,600)
 const add=(line,vars)=>{
  if(frames.length>=160){clipped=true;return}
  frames.push({line,vars,printed})
 }
 try{
  if(l){
   const {hook,body}=instrument(source,lesson)
   const step=(line,items)=>{
    if(frames.length>=160){clipped=true;return}
    const vars=[]
    for(const [k,get] of items){
     try{const v=get();if(typeof v!=='function')vars.push([k,value(v)])}catch{}
    }
    add(line,vars)
   }
   if(target&&!/^[a-zA-Z_$][\w$]*$/.test(target))throw Error('Select a named function to trace.')
   const fn=new Function(hook,'console','prompt','"use strict";\n'+body+(target?'\n;return '+target:''))(step,{log:(...a)=>log(a.join(' ')+'\n')},()=>replies.shift())
   if(target)answer=value(await fn(...args))
  }else{
   const lines=source.split('\n').length
   Sk.configure({__future__:Sk.python3,execLimit:1200,debugging:true,inputfun:()=>replies.shift(),breakpoints:()=>true,output:log,
    read:name=>{if(!Sk.builtinFiles.files[name])throw Error('Module unavailable');return Sk.builtinFiles.files[name]}})
   const inspect=susp=>{
    let a=susp
    while(a.child?.child)a=a.child
    const line=a.$lineno
    if(line&&line<=lines&&a.$filename==='<stdin>.py'){
     const vars=[]
     for(const [raw,v] of Object.entries({...a.$gbl,...a.$loc,...a.$tmps})){
      // Skulpt escapes names shared with browser globals (such as name).
      const k=raw.replace(/_\$rw\$$/,"")
      if(!/^[A-Za-z_]\w*$/.test(k)||k.startsWith('__')||v===undefined||v?.tp$call||vars.length>=20)continue
      try{vars.push([k,value(Sk.ffi.remapToJs(v),true)])}catch{}
     }
     add(line,vars)
    }
    return Promise.resolve(susp.resume())
   }
   if(target&&!/^[a-zA-Z_]\w*$/.test(target))throw Error('Choose a named function to trace.')
   const literal=x=>Array.isArray(x)?'['+x.map(literal).join(',')+']':x===null?'None':x===true?'True':x===false?'False':typeof x==='object'?'{'+Object.entries(x).map(([k,v])=>JSON.stringify(k)+':'+literal(v)).join(',')+'}':JSON.stringify(x)
   const script=source+(target?'\n\nbyte_result = '+target+'('+args.map(literal).join(', ')+')':'')
   const mod=await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<stdin>',false,script,true),{'Sk.debug':inspect,'Sk.delay':inspect})
   if(target)answer=value(Sk.ffi.remapToJs(mod.$d.byte_result),true)
  }
 }catch(e){error=String(e).slice(0,350)}
 send({frames,answer,error,printed,clipped})
}
