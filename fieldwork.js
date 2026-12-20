import {sites,key,phase,samples} from './src/island/simulation'
import {guideFor} from './src/island/guide'
import {scene} from './lesson-scene'

export const concepts=['Adding inputs','Repeated groups','Capacity limits','Choosing a maximum','Lower bounds','Combining rules','Whole averages','Batch sizes','Matching pairs','Repeating cycles']
const lessons=[
 ['How many crates are on board?','The bow is the front of a boat. The stern is the back. Count the yellow crates, then keep counting the green ones.','Use + to add the two names. A fixed answer only works for one load.',[4,2],[0,3]],
 ['How many beams can we cut?','Each yellow sheet makes as many pieces as you see in green. Repeat that group once for every sheet.','Use * for multiplication. A sheet count of zero must give zero beams.',[2,4],[4,0]],
 ['How many parcels can the robot take?','One yellow parcel needs one green space. Stop as soon as either group runs out.','Use @min to pick the smaller input. With equal counts the robot can take them all.',[2,5],[4,1]],
 ['How many channels can we use?','We can switch to either link, but only one at a time. Pick the row with more free channels.','Use @max to pick the larger input. A tie gives the same capacity either way.',[2,4],[5,0]],
 ['How many sales remain?','Each green return cancels one yellow order. Extra returns can belong to yesterday, so today’s total stops at zero.','Subtract returns from orders with -. Compare the difference with 0 using @max.',[5,2],[2,4]],
 ['How many cells can we store?','Each panel gives us two cells. Reserve one cell for each lightning bolt. If we run out, the battery gets nothing.','Multiply panels by 2 with *, then subtract load. Use @max to keep the result at least zero.',[3,4],[1,5]],
 ['What whole reading should we report?','Pool the dots and share them evenly between two sensors. Discard a single leftover dot.','Put the sum in parentheses. #2',[2,4],[4,3]],
 ['How many batches can start now?','Join the yellow and green jobs. Take groups of three until there are fewer than three jobs left.','Add live and delayed inside parentheses. #3',[2,4],[1,1]],
 ['How many checks belong to complete pairs?','Match a yellow check to a green check. Count both checks in every pair and leave out unmatched ones.','Use @min for the pair count, then multiply by 2 with *.',[2,5],[3,3]],
 ['Which frame lights up?','Start at frame zero. Move forward by the beat, then by the offset. The step after frame 7 takes you back to 0.','Group the sum inside parentheses. Use % 8 to keep the remainder after complete cycles.',[5,4],[4,4]]
]
export const ruleTip=(i,js)=>lessons[i][2].replace('@',js?'Math.':'').replace(/#(\d)/,(_,d)=>js?'Divide by '+d+' with / and wrap the calculation in Math.floor(…) to round down.':'Use // '+d+' to divide and round down.')
export function explain(p,[a,b]){
 const x=p.rule(a,b),sum=a+b,m=Math.min(a,b),d=a-b,e=a*2-b
 return [
  [a+' + '+b+' = '+x,'The crew unloads both holds. Each crate counts once.'],
  [a+' × '+b+' = '+x,a?'Add '+b+' for each of the '+a+' sheets.':'No sheets means there is nothing to cut.'],
  ['min('+a+', '+b+') = '+x,(a-m)+' waiting, '+(b-m)+' spaces left.'],
  ['max('+a+', '+b+') = '+x,a===b?'Either link carries the same amount.':(a>b?'East':'West')+' has '+Math.abs(d)+' more available.'],
  [a+' − '+b+' = '+d,d<0?'Below zero, so count 0 sales.':'Keep the difference. There are '+x+' sales.'],
  [a+' × 2 − '+b+' = '+e,e<0?'Demand exceeds supply. Store 0 cells.':'The panels made '+a*2+' cells. Store the remaining '+x+'.'],
  ['('+a+' + '+b+') ÷ 2 = '+sum/2,sum%2?'Round down to '+x+'.':'The average is already a whole number.'],
  [sum+' ÷ 3 → '+x+' full',sum%3+' jobs wait for another batch.'],
  [m+' × 2 = '+x,m+' pairs. '+Math.abs(d)+' unmatched checks stay out.'],
  [sum+' % 8 = '+x,Math.floor(sum/8)+' full cycles, then '+x+' steps from zero.']
 ][p.i]
}
export function inputs(p,args,edit=false){
 const g=guideFor(p.i)
 return '<div class="pair24">'+p.args.split(', ').map((name,j)=>`<div><span>${j?g.right:g.left}</span><div>${edit?`<button data-dial="${j}" aria-label="Decrease ${name}" ${args[j]?'':'disabled'}>−</button>`:''}<code>${name} = ${args[j]}</code>${edit?`<button data-dial="${j+2}" aria-label="Increase ${name}" ${args[j]===7?'disabled':''}>+</button>`:''}</div></div>`).join('')+'</div>'
}
export function coaching(p,js,src,miss){
 const [a,b]=p.args.split(', ')
 if(!new RegExp('\\b'+(js?'function':'def')+'\\s+'+p.fn+'\\s*\\(').test(src))return 'Keep the first line of the starter code. The island calls a function named '+p.fn+'. Use Reset to restore it.'
 if(!/\breturn\s+\S/.test(src))return 'Use return followed by a calculation. Printing shows text on screen, but the workshop needs a number back.'
 if(!js&&/\nreturn\b/.test(src))return 'Indent return by four spaces so Python knows it belongs inside the function.'
 if(!js&&src.includes('Math.'))return 'In Python you can call min and max directly. '+ruleTip(p.i,js)
 if(js&&/\breturn\s+(?:min|max|floor)\(/.test(src))return 'JavaScript groups these helpers under Math. '+ruleTip(p.i,js)
 if(!miss)return 'Check the spelling of '+a+' and '+b+'. '+ruleTip(p.i,js)
 if(/\breturn\s+\d+\s*;?\s*}?\s*$/.test(src))return 'That returns the same number every time. Use the names '+a+' and '+b+' so your answer changes with the inputs.'
 return explain(p,miss)[1]+' '+ruleTip(p.i,js)
}
export function learn({s,id,n,enter,btn,link,primary,over,bind,select,saveNow,tone,win}){
 const p=sites[id],k=key(s,id)+'try', [question,intro,,one,two]=lessons[id]
 let stage=(n[k]===1||n[k]===2)?n[k]:0
 const pair=samples[phase(s,id)].slice()
 let solved=false,attempt=null
 enter(`<section id="learn24"><div class="bar24">${link('site:'+id,p.name,'arrow-left')}${over('Step 2 of 4 · Try it',p.ic)}${link('lab:'+id,'Open editor','code-2')}</div><div class="bench24"><div class="view24" id="view24"></div><article class="panel10" id="guide24"></article></div></section>`)
 const $=x=>document.getElementById(x)
 bind($('learn24'))
 function draw(){
  const args=stage===1?one:stage===2?two:pair,answer=p.rule(...args),[calc,why]=explain(p,args)
  const options=[...new Set([answer,...[args[0]+args[1],Math.max(...args),Math.min(...args),answer+1,answer+2,0]])].slice(0,3).sort((a,b)=>a-b)
  const reveal=!stage||solved,final=stage===2&&solved
  $('view24').innerHTML=scene(p,args)+inputs(p,args,!stage)+`<div class="math24"><span>${reveal?calc:'Your prediction'}</span><strong>${reveal?answer:'?'} ${p.unit}</strong></div>`
  $('guide24').innerHTML=`<div class="stages24">${['Explore','Practice','Challenge'].map((x,j)=>'<span class="'+(j<=stage?'lit24':'')+'">'+x+'</span>').join('')}</div>${over(p.npc+' · '+concepts[id],p.ic)}<h1>${question}</h1>
  <p>${intro}</p>
  ${stage&&!solved?`<div class="choices24">${options.map(x=>btn('choose:'+x,x.toString(),null,attempt===x?'wrong24':'subtle')).join('')}</div>`:''}
  <div role="status" class="teach24">${!stage?why+' Try changing either number with + or −.':solved?'<b>Correct! </b>'+calc+'. '+why:attempt===null?'Choose the result. You can try as many times as you like.':'You chose '+attempt+'. '+calc+'. '+why+' Try once more.'}</div>
  ${final?`<p>Now teach the ${p.name} to do this for any two inputs. Use <code>${p.args.split(', ').join('</code> and <code>')}</code> in your code.</p>`:''}
  <div class="actions24">${!stage?primary('advance','Try a prediction','arrow-right'):solved?final?primary('lab:'+id,'Write the code','code-2'):primary('advance','One more challenge','arrow-right'):''}${stage?link('explore','Explore again','rotate-ccw'):''}</div>`
  $('view24').querySelectorAll('button').forEach(el=>el.onclick=()=>{
   let j=+el.dataset.dial
   pair[j%2]+=j<2?-1:1;draw()
   $('view24').querySelector('[data-dial="'+j+'"]').focus({preventScroll:true})
  })
  bind($('guide24'),action=>{
   const [op,value]=action.split(':')
   if(op==='choose'){
    attempt=+value;solved=attempt===answer
    tone(solved?740:220)
    if(solved&&stage===2&&n[k]!==3){win('practice'+id);tone(980,.2,.12)}
   }else if(op==='advance'||op==='explore'){stage=op==='explore'?0:stage+1;solved=false;attempt=null}
   else return select(action)
   if(n[k]!==3)n[k]=stage+Number(solved)
   saveNow();draw()
   const target=$('guide24').querySelector('.primary')||$('guide24').querySelector('[data-bay="choose:'+attempt+'"]')||$('guide24').querySelector('button')
   target?.focus({preventScroll:true})
  })
 }
 draw()
}


// Each flawed implementation agrees with the reference at its starting inputs.
// The player creates a counterexample, then can run it against their own draft.
const bugs=[
 [[3,2],'5',()=>5,'Change just one count.','A constant can pass one example. A calculation adapts to the next boat.'],
 [[2,2],'sheets + cuts',(a,b)=>a+b,'Try a sheet count of zero.','Two plus two happens to equal two times two. Test with unequal counts as well.'],
 [[2,3],'queue',a=>a,'Give the robot fewer slots than parcels.','The queue alone ignores the physical limit. Test both sides of the limit.'],
 [[4,2],'east',a=>a,'Make the west link stronger.','A rule that always chooses east misses a faster west link. Swap the inputs to check both directions.'],
 [[3,2],'orders - returns',(a,b)=>a-b,'Return more items than were sold.','Sales cannot be negative. Test what happens just below zero.'],
 [[2,0],'panels * 2',a=>a*2,'Give the town some demand.','Ignoring demand only worked when load was zero. A nonzero input exposes the missing step.'],
 [[2,4],'(north + south) / 2',(a,b)=>(a+b)/2,'Make the sum odd.','A plain division leaves a fraction. Both even and odd totals belong in your tests.'],
 [[3,3],'live // 3 + delayed // 3',(a,b)=>Math.floor(a/3)+Math.floor(b/3),'Try two live jobs and one delayed job.','Two partial queues can fill one batch together. Combine them before dividing.'],
 [[2,2],'unit + system',(a,b)=>a+b,'Leave one test without a partner.','An unmatched check cannot count. Try a balanced pair and then add one test.'],
 [[4,3],'beat + offset',(a,b)=>a+b,'Move one step beyond frame 7.','A complete cycle wraps to zero. Test the last frame and the first step after it.']
]
export function hunt({s,id,n,enter,link,primary,over,bind,select,saveNow,tone,win,lab}){
 const p=sites[id],k=key(s,id)+'bug',[start,bug,wrong,hint,lesson]=bugs[id],pair=start.slice()
 let tried=false,showHint=false
 const $=x=>document.getElementById(x)
 enter(`<section id="learn24"><div class="bar24">${link('site:'+id,p.name,'arrow-left')}${over('Bonus · Find the bug',p.ic)}${link('learn:'+id,'Practice','play')}</div><div class="bench24"><div id="view24" class="view24"></div><article class="panel10" id="guide24"></article></div></section>`)
 bind($('learn24'))
 function draw(){
  const good=p.rule(...pair),got=wrong(...pair),caught=tried&&good!==got
  $('view24').innerHTML=scene(p,pair)+inputs(p,pair,true)+`<div class="math24"><span>Expected ${good}</span><strong>Buggy rule · ${got}</strong></div>`
  $('guide24').innerHTML=`${over(p.name+' · '+concepts[id],p.ic)}<h1>Can you break this rule?</h1><p>${guideFor(id).meaning}</p><pre>return ${id===7&&n.js10?'Math.floor(live / 3) + Math.floor(delayed / 3)':bug}</pre><p>Use + or − to make the buggy rule give a different result from the one the workshop needs.</p>
  <div class="teach24" role="status">${caught?'<b>Bug caught! </b>'+lesson:showHint?hint:tried?'Both answers are '+got+'. Try another pair.':'A test that catches a mistake can prevent it coming back later.'}</div>
  <div class="actions24">${caught?primary('bring','Test my code with this pair','flask-conical'):primary('catch','Check this pair','play')+link('hint','Hint','lightbulb')}</div>`
  $('view24').querySelectorAll('button').forEach(el=>el.onclick=()=>{
   const j=+el.dataset.dial
   pair[j%2]+=j<2?-1:1;tried=false;draw()
   $('view24').querySelector('[data-dial="'+j+'"]').focus({preventScroll:true})
  })
  bind($('guide24'),action=>{
   if(action==='bring'&&caught)return lab(id,false,pair)
   if(action==='hint')showHint=true
   if(action==='catch'){
    tried=true;showHint=false
    if(good!==got){if(!n[k])win('bug'+id);n[k]=1;saveNow();tone(820)}
    else tone(250)
   }
   draw()
   $('guide24').querySelector('.primary').focus({preventScroll:true})
  })
 }
 draw()
}
