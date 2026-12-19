import {incidents} from './incidents13'
import {policies,catalog} from './policies13'
import './language13'

const modes={
 py:['Python','def decide(a, b, c):','    if @:\n        return 1\n    return 0','    pass'],
 js:['JavaScript','function decide(a, b, c) {'],
 ts:['TypeScript','function decide(a: number, b: number, c: number): number {'],
 cs:['C#','static int Decide(int a, int b, int c) {'],
 java:['Java','static int decide(int a, int b, int c) {'],
 cpp:['C++','int decide(int a, int b, int c) {']
}
const inputs=Array.from({length:8},(_,i)=>[i>>2,(i>>1)%2,i%2])
const letters='ABC'
const invert=(xs,k)=>xs.map((x,i)=>i===k?1-x:x)
const describe=(names,x)=>x.map((v,i)=>names[i]+' = '+(v?'yes':'no')).join('\n')
function code(id,policy,brief,guide,rows){
 const [lang,head,body='  if (@) return 1;\n  return 0;\n}',blank='  return ___;\n}']=modes[id]
 const expr=policy.replace(/!?[abc]\b/g,x=>'('+x.at(-1)+' == '+(x.length===2?'0':'1')+')')
 const condition=id==='py'?expr.replaceAll('&&','and').replaceAll('||','or'):expr
 return {l:{lang},caption:'Implement this decision as a function',topic:brief+'\nThe three lower-case arguments are 1 for yes and 0 for no. Return the number 1 for approval or 0 otherwise.',
  spec:{expr:id==='cs'?'Decide':'decide',rows},start:head+'\n'+blank,answer:head+'\n'+body.replace('@',condition),
  guide,why:'Test each requirement on its own, then put the alternatives inside parentheses. Check every permitted combination.'}
}
function build(entry,id,i){
 const {title,names,idea,sample,key}=entry
 const [rule,decide,expr]=policies[key]
 const marker=(x)=>Number(decide(...x))
 const breakdown=names.map((s,j)=>letters[j]+' · '+s).join('\n')
 const brief=breakdown+'\n'+rule
 const j=i%3,bit=letters[j]
 const faulty=x=>marker(x.map((v,k)=>k===j?0:v))
 const witness=inputs.find(x=>faulty(x)!==marker(x))
 if(!witness)throw Error('Inactive fact '+title)
 const control=invert(witness,j)
 const rows=inputs.map(xs=>[xs,marker(xs)])
 const example=inputs[(inputs.indexOf(witness)+3)%8]
 const observe=xs=>describe(names,xs)+'\nDecision → '+(marker(xs)?'Yes':'No')
 const guide={title,idea,sample,trace:'You are testing a project rule. A, B and C are facts you can change. Try switching one at a time and watch the decision.\n'+brief,changes:[['Example',observe(example),rule],['Flip one fact',observe(invert(example,j)),'Change only '+bit+'. If another condition already decides the outcome, changing this fact may have no effect.']],
  decision:{names,marker,rule,example}}
 const problem='A regression test catches a mistake if it comes back. In this version the program always reads '+bit+' as no. Find two cases that differ only in '+bit+' and should produce different decisions. This proves that '+bit+' matters.'
 const why='A useful regression test would fail on the old build. Keep the other two facts fixed so the cause of the change is clear.'
 function evaluate(text){
  const lines=text.trim().split(/\r?\n/).filter(s=>s.trim())
  const xs=[],bars=[],preview=[]
  let error=''
  for(const [k,line] of lines.slice(0,2).entries()){
   const values=line.trim().split(/[\s,]+/)
   if(values.length!==4||!values.every(v=>/^[01]$/.test(v))){error||='Use four separate digits on line '+(k+1)+'. Each must be 0 or 1.';continue}
   const x=values.slice(0,3).map(Number),expected=+values[3]
   const observed=faulty(x)
   xs.push(x)
   if(expected!==marker(x))error||='Check the expected result on line '+(k+1)+'. '+rule
   bars.push(['Test '+(k+1),Number(observed!==expected),observed===expected?'Agrees':'Differs'])
   preview.push('Case '+(k+1)+' · old build '+observed+' · you expect '+expected)
  }
  if(!error&&lines.length!==2)error='Supply exactly two lines.'
  if(!error&&xs[0].some((v,k)=>k===j?xs[1][k]===v:xs[1][k]!==v))error='Change only column '+bit+' between your cases.'
  if(!error&&marker(xs[0])===marker(xs[1]))error='These cases give the same decision. A different fact is masking '+bit+'. Try changing what stays fixed.'
  return {ok:!error,error,bars,preview:preview.join('\n')||'The preview shows the faulty build. Your test needs to disagree with it once.'}
 }
 const test={lab:true,file:'Regression.txt',caption:'Expose a missing check',source:brief+'\n'+problem+'\nEnter A B C expected on each line. Use 1 for yes and 0 for no.',answer:[control,witness].map(x=>[...x,marker(x)].join(' ')).join('\n'),start:'',guide,why,evaluate,customHint:'Use a space or comma between values. Try both values of '+bit+'.'}
 return {id:'case_'+i,title,chapter:Math.floor((i%10)/2),objective:idea,goal:problem,practical:i%2===1,make:ask=>{
  // Predict a change to a different fact from the one tested in the repair.
  // Vary the direction and include cases where the other facts mask the change.
  const column=(j+1)%3
  const seed=i+id.charCodeAt(0)+key.length
  const delta=seed%3-1
  const candidates=inputs.filter(x=>marker(invert(x,column))-marker(x)===delta)
  if(!candidates.length)throw Error('No example for '+title+' when changing '+letters[column])
  const before=candidates[Math.floor(seed/3)%candidates.length]
  const after=invert(before,column)
  const answers=['Yes → No','No change','No → Yes']
  const correct=answers[delta+1]
  const flip=letters[column]+' changes from '+(before[column]?'yes to no':'no to yes')
  const prompt='How does the decision change when only '+flip+'?\n'+rule+'\n'+
    before.map((v,k)=>letters[k]+' · '+names[k]+' = '+(v?'yes':'no')).join('\n')
  const decision=x=>marker(x)?'Yes':'No'
  const q=ask(prompt,correct,answers.filter(x=>x!==correct),
    'Before → '+decision(before)+'. After → '+decision(after)+'. '+rule+'\n'+
    (delta===0?'The other two facts already settle the decision.':letters[column]+' makes the difference with the other two facts fixed.'))
  q.feedback={
   'Yes → No':marker(before) ? 'Which requirement would have to stop holding after the switch?' : 'Check the original facts first. Is the rule satisfied before the switch?',
   'No → Yes':marker(before) ? 'Check the starting decision before considering the new value.' : 'Look for a requirement that might still block approval after the switch.',
   'No change':'Evaluate the rule twice. Which requirement could depend on '+letters[column]+' in this situation?'
  }
  q.guide=guide
  const tasks=[q]
  if(modes[id]&&i%3===1)tasks.push(code(id,expr,brief,guide,rows))
  else tasks.push(test)
  return {mode:'Case investigation',revision:'compare1',focus:title,lead:idea,meaning:brief,example:sample,tasks}
 }}
}
export function caseUnits(c){
 const list=catalog[c.id]||[]
 const units=[]
 const pair=incidents[c.id]
 if(pair)pair.forEach(([key,title,sample,facts,idea],track)=>{
  const names=facts.split('/')
  if(names.length!==3)throw Error('Check facts in '+title)
  const item=build({key,title,sample:sample.replaceAll(String.fromCodePoint(166),'|'),names,idea},c.id,track*10+3)
  item.id='incident_'+track
  item.practical=true
  item.chapter=2
  units.push({title:c.design.branches[track].name+' / Incident',track,kind:'Case investigation',items:[item]})
 })
 for(let track=0;track<2;track++){
  const entries=list.slice(track*10,track*10+10)
  if(entries.length)units.push({title:c.design.branches[track].name+' · Casebook',track,kind:'Case investigation',items:entries.map((entry,i)=>build(entry,c.id,track*10+i))})
 }
 return units
}
export function controls(root,d){
 const panel=document.createElement('details')
 panel.className='review sandbox13'
 const h=document.createElement('summary')
 h.textContent='Try different inputs'
 panel.append(h)
 const xs=d.example.slice()
 const buttons=xs.map((_,i)=>{
  const b=document.createElement('button')
  b.type='button';b.className='subtle'
  b.onclick=()=>{xs[i]=1-xs[i];paint()}
  panel.append(b)
  return b
 })
 const verdict=document.createElement('output')
 verdict.setAttribute('aria-live','polite')
 panel.append(verdict)
 function paint(){
  buttons.forEach((b,i)=>{b.textContent=letters[i]+' · '+d.names[i]+' · '+(xs[i]?'Yes':'No');b.setAttribute('aria-pressed',!!xs[i])})
  verdict.textContent=(d.marker(xs)?'Yes':'No')+' · '+d.rule
 }
 paint()
 root.querySelector('.variants26').after(panel)
}

