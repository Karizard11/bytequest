import {experiment} from './field-bugs'
import {packs} from './field-cases'
const functions={
 ceil:(x,k)=>Math.ceil(x/k),floor:(x,k)=>Math.floor(x/k),rem:(x,k)=>x%k,
 scale:(x,k)=>x*k,plus:(x,k)=>x+k,over:(x,k)=>Math.max(0,x-k),left:(x,k)=>Math.max(0,k-x),
 step:(x,k)=>Number(x>=k),cap:(x,k)=>Math.min(x,k),sum:(x,k)=>Number(x===k),
 sentinel:(x,k)=>x===k?-1:x,window:(x,k)=>x-k,round:(x,k)=>Math.ceil(x/k)*k,
 mirror:(x,k)=>k-1-x%k,burst:(x,k)=>x+Math.ceil(x/k),every:(x,k)=>Number(x>0&&x%k===0),pad:(x,k)=>(k-x%k)%k
}
const concepts={
 ceil:'Round up because a leftover still needs a place. With whole numbers, add one less than the group size before dividing and dropping the fraction.',
 floor:'Divide by the group size and drop the fractional part. The unfinished group is still waiting.',
 rem:'Divide into full groups and keep only the leftover. In code the % operator gives this remainder for nonnegative integers.',
 scale:'A rate is an amount per item. Multiply the number of items by that rate. Zero items cost nothing.',
 plus:'Add the fixed amount just once. Double the variable part and the fixed part stays the same.',
 over:'Subtract the allowance from the measurement. If the result would be negative, report zero.',
 left:'Start with the allowance and subtract what was used. Stop at zero after it runs out.',
 step:'Compare with the threshold, including equality. A flag is a number representing a yes or no answer.',
 cap:'Compare the request with the ceiling. Keep the smaller of the two. The ceiling only changes larger requests.',
 sum:'Use equality rather than a minimum. A result one above the target fails just like a result one below it.',
 sentinel:'A sentinel is a value reserved to mean something special. Check for that exact value before treating the rest as ordinary data.',
 window:'Subtract the reference from the observation. Keep the sign, because it tells you which side of the reference you landed on.',
 round:'First count complete blocks, adding one for any leftover. Then multiply that count by the block size to get the allocated amount.',
 mirror:'Use the remainder to find your position in the current cycle. Subtract it from the last index, which is one less than the cycle length.',
 burst:'One part grows with the input. The other rises once per nonempty group. Add the input to the number of groups rounded up.',
 every:'A positive multiple divides exactly, leaving a remainder of zero. Explicitly exclude zero because it also divides exactly.',
 pad:'Find the remainder after division. When it is zero nothing is missing. Otherwise subtract the remainder from the group size.'
}
function explain(op,x,k){
 const y=functions[op](x,k),groups=Math.floor(x/k),rest=x%k
 const trace={
  ceil:groups+' full groups and '+rest+' left over. '+(rest?'Add one more group.':'No extra group is needed.'),
  floor:groups+' × '+k+' = '+groups*k+'. That leaves '+rest+' outside full groups.',
  rem:x+' − ('+groups+' × '+k+') = '+rest+'.',
  plus:x+' + '+k+' = '+y+'.',scale:x+' × '+k+' = '+y+'.',window:x+' − '+k+' = '+y+'.',
  over:x+' − '+k+' = '+(x-k)+'. '+(x<k?'Keep the result at zero.':'There is no negative result to correct.'),
  left:k+' − '+x+' = '+(k-x)+'. '+(k<x?'Keep the result at zero.':'This much remains.'),
  cap:x+' and '+k+' have minimum '+y+'.',
  step:x+(x>=k?' reaches ':' falls below ')+k+'. The flag is '+y+'.',
  sum:x+(x===k?' equals ':' differs from ')+k+'. The flag is '+y+'.',
  sentinel:x===k?'This is the reserved code. Translate it to −1.':'This differs from the reserved code, so keep '+x+'.',
  round:Math.ceil(x/k)+' blocks × '+k+' = '+y+'.',
  mirror:k+' − 1 − '+rest+' = '+y+'.',
  burst:x+' plus '+Math.ceil(x/k)+' extra units gives '+y+'.',
  every:x===0?'The starting tick is excluded.':x+' leaves remainder '+rest+'. The flag is '+y+'.',
  pad:rest?k+' − '+rest+' = '+y+' missing.':'An exact fit means zero extra.'
 }
 return trace[op]
}
const names={py:'Python',js:'JavaScript',ts:'TypeScript',cs:'C#',cpp:'C++',java:'Java',rust:'Rust',go:'Go',lua:'Lua',php:'PHP',ruby:'Ruby'}
const syntax={py:['def solve(x):','    return ',''],js:['function solve(x) {','  return ',';\n}'],ts:['function solve(x: number): number {','  return ',';\n}'],cpp:['int solve(int x) {','  return ',';\n}'],cs:['static int Solve(int x) {','  return ',';\n}'],java:['static int solve(int x) {','  return ',';\n}']}
function program(id,op,k,x,blank=false){
 const py=id==='py',lua=id==='lua',ruby=id==='ruby',php=id==='php',v=php?'$x':'x'
 const div=q=>py?'('+q+' // '+k+')':lua?'math.floor('+q+' / '+k+')':php?'intdiv('+q+', '+k+')':['ts','js'].includes(id)?'Math.floor('+q+' / '+k+')':'('+q+' / '+k+')'
 const up=div('('+v+' + '+(k-1)+')')
 const mod=v+' % '+k
 const direct={ceil:up,floor:div(v),rem:mod,scale:v+' * '+k,plus:v+' + '+k,window:v+' - '+k,round:up+' * '+k,mirror:(k-1)+' - '+mod,burst:v+' + '+up,pad:'('+k+' - '+mod+') % '+k}
 const branch={
  sum:[v+' == '+k,1,0],sentinel:[v+' == '+k,-1,v],over:[v+' > '+k,v+' - '+k,0],left:[v+' < '+k,k+' - '+v,0],
  cap:[v+' > '+k,k,v],step:[v+' >= '+k,1,0],every:[v+' > 0'+(lua||py?' and ':' && ')+mod+' == 0',1,0]
 }[op]
 if(syntax[id]){
  const [head,out,tail]=syntax[id]
  if(blank)return head+'\n'+out+'___'+tail
  if(!branch)return head+'\n'+out+direct[op]+tail
  const [cond,a,b]=branch
  return head+'\n'+(py?'    if '+cond+':\n        return '+a+'\n':'  if ('+cond+') return '+a+';\n')+out+b+tail
 }
 const line={rust:'let mut x = '+x+';',go:'x := '+x,lua:'local x = '+x,ruby:'x = '+x,php:'$x = '+x+';'}[id]
 const print=t=>({rust:'println!("{}", '+t+');',go:'fmt.Println('+t+')',lua:'print('+t+')',ruby:'puts '+t,php:'echo '+t+';'})[id]
 let body=print(blank?'___':direct[op])
 if(!blank&&branch){
  const [cond,a,b]=branch
  body=lua||ruby?'if '+cond+(lua?' then':'')+'\n  '+print(a)+'\nelse\n  '+print(b)+'\nend':
   'if '+(php?'('+cond+')':cond)+' {\n  '+print(a)+'\n} else {\n  '+print(b)+'\n}'
 }
 return line+'\n'+body
}
function codeTask(id,d,guide){
 const {op,b:k}=d
 const values=[...new Set([k+1,0,k-1,k,1,2*k,2*k+3,3*k-1])]
 const rows=values.map(x=>[[x],functions[op](x,k)])
 const answer=program(id,op,k,values[0]),start=program(id,op,k,values[0],true)
 const given=x=>program(id,op,k,x,true).split('\n')[0]
 const spec=syntax[id]?{expr:id==='cs'?'Solve':'solve',rows}:{output:String(rows[0][1]),swaps:rows.slice(1).map(([[x],y])=>[given(values[0]),given(x),String(y)])}
 const varName=id==='php'?'$x':'x'
 return {guide,l:{lang:names[id]},spec,answer,start,application:true,caption:d.brief.replace('@',k),
  topic:varName+' = '+d.input+' (whole number, zero or more). '+(syntax[id]?'Keep the supplied function name. Return ':'Keep the first line so the other cases can run. Print ')+d.output+'. You can replace the whole body.',
  why:concepts[op]}
}
// A diagnosis requires a control where the two models agree and a
// counterexample that separates them. Accept any valid pair in either order.
function fieldTask(d,diagnose,guide){
 const {b:k,op}=d,fn=x=>functions[op](x,k)
 const {reason,control,counter,broken}=experiment(op,k,functions[op])
 const samples=[k-1,k,k+2,0]
 const rows=diagnose?[control,counter]:samples
 const answer=rows.map(x=>x+' '+fn(x)).join('\n')
 const start=diagnose?'':rows.map(x=>x+' ___').join('\n')
 const source=d.brief.replace('@',k)+'\n'+d.input+' → '+d.output+'\n'+(diagnose?reason+' Enter two rows, each an input followed by its correct output. Find one passing case and one that exposes the bug.':'Fill in the output for each given input. Keep one input and its output together on each line.')
 const evaluate=s=>{
  const lines=s.trim().split(/\r?\n/).filter(x=>x.trim().length)
  let error='',pass=false,fail=false
  const seen=new Set(),bars=[]
  const preview=[]
  for(const line of lines.slice(0,rows.length)){
   const m=line.trim().match(/^(\d+)(?:\s+|\s*(?:,|→|->|:)\s*)(-?\d+)$/)
   if(!m){error||='Enter two numbers on each line, separated by a space.';continue}
   const x=Number(m[1]),y=Number(m[2])
   if(x>99999||!Number.isSafeInteger(y)){error||='Use whole inputs from 0 to 99999 and a whole result.';continue}
   if(seen.has(x)||!diagnose&&!samples.includes(x)){error||=diagnose?'Choose two different inputs.':'Use each of the supplied inputs once.';continue}
   seen.add(x)
   const right=fn(x)===y,exposes=broken(x)!==fn(x)
   if(!right)error||='Recheck '+x+'. '+explain(op,x,k)
   if(right){if(exposes)fail=true;else pass=true}
   bars.push([String(x),right?1:0,right?(diagnose?(exposes?'Caught':'Control'):'Correct'):'Review'])
   preview.push(x+' → '+y+(diagnose?'   Candidate '+broken(x):''))
  }
  if(!error&&lines.length!==rows.length)error='Supply exactly '+rows.length+' lines.'
  if(!error&&diagnose&&(!pass||!fail))error=pass?'Both tests pass the broken model. '+reason:'Both cases expose the bug. Add a case where both versions agree.'
  return {ok:!error,error,preview:preview.join('\n')||'Enter your test cases to compare the results.',bars}
 }
 return {lab:true,field:true,caption:diagnose?'Design a test pair':'Complete the field report',source,answer,start,evaluate,guide,file:'observations.txt',why:diagnose?'A control confirms behaviour that should stay intact. A counterexample exposes a broken result.':concepts[op]}
}
export function fieldLessons(pack,language){
 const out=[]
 for(const [i,d] of packs[pack].rows.entries()){
  const {a,b,op}=d,fn=functions[op]
  const show=(x,k)=>d.input+' → '+d.output+'\n'+x+' → '+fn(x,k)
  for(const test of [false,true]){
   const title=(test?'Test · ':'')+d.title
   const make=ask=>{
    const coding=language&&!test
    const sample=x=>show(x,a)+(coding?'\n\n'+program(language,op,a,x):'')
    const guide={title,idea:d.brief.replace('@',a)+' '+concepts[op],sample:sample(a+1),trace:explain(op,a+1,a),
     changes:[['At the boundary',sample(a),explain(op,a,a)],['Try zero',sample(0),explain(op,0,a)]]}
    const demo=experiment(op,a,fn),trial=experiment(op,b,fn)
    if(test){
     const {control,counter,broken,reason}=demo
     guide.idea='A control checks behaviour that should stay intact. A counterexample exposes a bug. '+d.brief.replace('@',a)+' '+reason
     guide.sample=show(control,a)+'\nCandidate → '+broken(control)
     guide.trace='At '+control+' the candidate agrees with the rule. Keep this control, then look for an input that tells the versions apart.'
     guide.changes=[['Expose the bug',show(counter,a)+'\nCandidate → '+broken(counter),explain(op,counter,a)+' The candidate gives '+broken(counter)+' instead of '+fn(counter,a)+'.']]
    }
    const q=test?ask(d.brief.replace('@',b)+' '+trial.reason+'\nWhich input reveals the fault?',String(trial.counter),[String(trial.control)],explain(op,trial.counter,b)+' Compare the incorrect '+trial.broken(trial.counter)+' with '+fn(trial.counter,b)+'.'):
      ask(d.brief.replace('@',b)+'\nFor '+(b+2)+' '+d.input+', what is the result in '+d.output+'?',String(fn(b+2,b)),[String(fn(b+2,b)+1),String(fn(b+2,b)-1)],explain(op,b+2,b))
    q.guide=guide
    return {mode:test?'Design a test':'Field lab',focus:title,lead:guide.idea,meaning:guide.trace,example:guide.sample,tasks:[q,coding?codeTask(language,d,guide):fieldTask(d,test,guide)]}
   }
   out.push({title,id:'field_'+pack+'_'+i+(test?'t':'a'),make})
  }
 }
 return out
}


// An independent change request after a lab. Use fresh specifications and
// require both a working result and evidence distinguishing two behaviours.
export function fieldRelease(pack,language,n){
 const {title,rows}=packs[pack]
 const lessons=[rows[1],rows[4],rows[2],rows[5]].slice(0,Math.min(4,n+2))
 const scopes=lessons.map((d,i)=>({...d,b:d.b+2+i}))
 return {title:'Delivery · '+title,id:'ship_'+pack,release:true,make(){
  const tasks=scopes.map((d,i)=>{
   const diagnostic=i===scopes.length-1
   const g={title:d.title,idea:'The specification changed. Rebuild this part independently and use the new value in the brief. '+d.brief.replace('@',d.b),
    sample:d.input+' → '+d.output+'\nOld version · '+d.brief.replace('@',d.a),trace:'With the old rule and input '+(d.a+1)+', the result was '+functions[d.op](d.a+1,d.a)+'. '+explain(d.op,d.a+1,d.a)+' Check the new boundary, then values on both sides.'}
   return language&&!diagnostic?codeTask(language,d,g):fieldTask(d,diagnostic,g)
  })
  return {mode:'Independent delivery',focus:title,example:tasks[0].guide.sample,lead:tasks[0].guide.idea,meaning:tasks[0].guide.trace,tasks}
 }}
}

