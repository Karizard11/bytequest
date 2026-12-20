import {designIds} from "./design-course"
import {exerciseIds} from './workshop-common'
import {fieldEdges} from './field-course'
// Extra practice for experienced learners. Build a regression test using
// actual course fixtures. No learner code or native tools run in this mode.
const fmt=x=>JSON.stringify(x)
function examples(l){
 const display=x=>l.lang==='Python'&&typeof x==='boolean'?(x?'True':'False'):l.lang==='Python'&&x===null?'None':fmt(x)
 const t=l.test
 if(t.rows && t.expr)return t.rows.map(([args,out])=>[t.expr+'('+args.map(display).join(', ')+')',display(out)])
 if(t.probes && !t.tests)return t.probes.map(([call,out,setup])=>[(setup?setup+'\n':'')+call,display(out)])
 if(t.swaps && t.output!==undefined)return [[t.swaps[0]?.[0],String(t.output)],...t.swaps.map(([,after,y])=>[after,String(y)])]
 return []
}
export function benchUnits(c) {
 if(!c.base)return []
 const items=[]
 for(const [old,l] of c.base.lessons.entries()){
  const cases=examples(l)
  if(cases.length<3||cases.some(([x,y])=>!x||!y||x.length>125||y.length>62))continue
  // Require two different inputs with equal outcomes and one with a different result.
  // This lets us prove why a plausible test misses an actual regression.
  const pair=cases.find(([x,y])=>cases.some(([a,b])=>a!==x&&b===y))
  if(!pair)continue
  const same=cases.find(([a,b])=>a!==pair[0]&&b===pair[1])
  const diff=cases.find(([,b])=>b!==pair[1])
  if(!diff)continue
  items.push({title:'Test design · '+l.title,id:'test_'+old,old,make(question){
   const [first,second,third]=[pair,same,diff]
   const guide={title:l.title,idea:'A regression is a change that breaks working behaviour. Test this rule in '+l.lang+'. '+l.goal,
    sample:l.answer,trace:'A known case is '+first.join(' → ')+'. Imagine a broken version that always gives '+first[1]+'. This one check would still pass.',
    changes:[['How to catch it',first.join(' → '),'Change the input so the correct result changes too. If the broken version keeps giving the first result, the difference reveals the bug.']]}
   const target=old%2?third:second
   const choices=[...new Set(cases.map(x=>x[1]))]
   const predict=question('Read the implementation. What result should this case produce?\n'+target[0]+'\n\n'+l.answer,target[1],choices.filter(x=>x!==target[1]),target.join(' → ')+' · '+l.why)
   const pairText=(a,b)=>a[0]+' → '+a[1]+'\n'+b[0]+' → '+b[1]
   const correct=pairText(second,third)
   const weak=pairText(first,second)
   const mistaken=pairText(second,[third[0],second[1]])
   const test=question('Choose a pair of tests. Both expectations must be correct and together they must expose a version stuck at '+first[1]+'.\n'+l.goal,correct,[weak,mistaken],third.join(' → ')+'. The stuck version gives '+first[1]+', which exposes the bug. '+second.join(' → ')+' checks a case that should still work.')
   test.feedback={[weak]:'These two results are accurate, but the stuck version passes both. Look for a pair with different results.',[mistaken]:'Check '+third[0]+' against the rule again. A test with the wrong expectation can reject a correct implementation.'}
   test.guide=guide
   predict.guide=guide
   if(Object.hasOwn(fieldEdges,c.id)||exerciseIds.includes(c.id)||designIds.includes(c.id)){
    const answer=target[1]
    const write={lab:true,guide,file:"Prediction.txt",caption:"Trace the input",source:target[0]+"\n\n"+l.answer,
     answer,start:"",why:l.why,hint:"Substitute the given input in the implementation. Follow the branch that runs and preserve the output type.",customHint:"Enter the result using the same notation as the worked example. Include quotes around text values.",
     evaluate(text){
      let ok=text.trim()===answer.trim()
      if(!ok)try{ok=JSON.stringify(JSON.parse(text))===JSON.stringify(JSON.parse(answer))}catch{}
      return {ok,bars:[],preview:ok?"Prediction confirmed.":"Trace the expression with the new input.",error:"Check each operation and use the example’s output format."}
     }}
    return {mode:'Regression lab',revision:"prediction1",lead:guide.idea,meaning:guide.trace,example:guide.sample,focus:l.title,tasks:[write,test]}
   }
   return {mode:'Regression lab',lead:guide.idea,meaning:guide.trace,example:guide.sample,focus:l.title,tasks:[predict,test]}
  }})
 }
 return items
}
