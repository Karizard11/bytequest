// Finite teaching traces for the Algorithms course. Independent from the learner's Python.
export function simulate(which,variant){
 const steps=[]
 const add=(values,focus,note,detail)=>steps.push({values:[...values],focus,note,detail})
 const sorted=[1,3,5,7,9,11,13],target=variant?6:11
 if(which<=1){
  let lo=0,hi=sorted.length-1,checks=0
  while(lo<=hi){
   const mid=which?Math.floor((lo+hi)/2):lo
   const v=sorted[mid],found=v===target
   checks++
   add(sorted,[mid],found?'Found '+target+' at index '+mid+'.':which?(v<target?'The middle value is too small. Remove it and everything to its left.':'The middle value is too large. Remove it and everything to its right.'):'This entry is not '+target+'. Move one position to the right.','Find '+target+'   ·   '+checks+' comparisons   ·   indices '+lo+'–'+hi)
   steps.at(-1).bounds=[lo,hi]
   if(found)break
   if(which&&v>target)hi=mid-1
   else lo=mid+1
  }
  if(lo>hi)add(sorted,[],'There are no candidates left. Return −1.','Missing '+target+'   ·   '+checks+' comparisons')
 }else if(which===2){
  const s=variant?'aabcb':'level',counts={}
  for(let i=0;i<s.length;i++){
   counts[s[i]]=(counts[s[i]]||0)+1
   add(s,[i],'Increment the count for '+s[i]+'.',Object.entries(counts).map(([k,v])=>k+' × '+v).join('    '))
  }
  for(let i=0;i<s.length;i++){
   const v=counts[s[i]]
   add(s,[i],v===1?'This is the first unique letter. Return '+s[i]+'.':'Skip this repeated letter.','Second pass   ·   '+s[i]+' occurs '+v+' times')
   if(v===1)break
  }
 }else if(which===3){
  const goal=variant?7:16
  for(let i=0,j=sorted.length-1;i<j;){
   const sum=sorted[i]+sorted[j]
   add(sorted,[i,j],sum===goal?'A matching pair. Return true.':sum<goal?'Too low. Increase the left value.':'Too high. Decrease the right value.','Goal '+goal+'   ·   '+sorted[i]+' + '+sorted[j]+' = '+sum)
   if(sum===goal)break
   if(sum<goal)i++;else j--
   if(i===j)add(sorted,[],'The pointers met. No pair can use the same entry twice.','Return false')
  }
 }else if(which===4){
  const a=variant?[-4,-3,-8,-1,-2]:[2,5,4,1,6],k=variant?3:2
  let best=-Infinity
  for(let i=0;i<=a.length-k;i++){
   const win=a.slice(i,i+k),sum=win.reduce((a,b)=>a+b)
   best=Math.max(best,sum)
   add(a,win.map((_,j)=>i+j),i?'Remove '+a[i-1]+' and add '+a[i+k-1]+'.':'Sum the first '+k+' entries to start.','Current '+sum+'   ·   best so far '+best)
  }
 }else if(which===5){
  const a=variant?[1,2,3,4]:[5,3,7,2]
  for(let i=1;i<a.length;i++){
   const key=a[i]
   let j=i
   add(a,[i],'Save '+key+' before shifting larger entries.','Sorted prefix   ·   '+i+' items')
   while(j>0&&a[j-1]>key){
    a[j]=a[j-1];a[j-1]='·';j--
    add(a,[j,j+1],'Shift '+a[j+1]+' to the right. The dot marks the gap.','Held value   ·   '+key)
   }
   a[j]=key
   add(a,[j],'Insert '+key+' in the gap.','Sorted prefix   ·   '+(i+1)+' items')
  }
 }else if(which===6){
  const stack=[],n=variant?3:5
  for(let i=n;i>=0;i--){stack.push(i);add(stack,[stack.length-1],i?'Wait for factorial('+(i-1)+') before multiplying.':'Return 1 for the base case.','Call stack   ·   factorial('+i+')')}
  let value=1
  while(stack.length>1){
   stack.pop();const i=stack[stack.length-1]
   value*=i
   add(stack,[stack.length-1],'Multiply the returned value by '+i+'.','factorial('+i+') = '+value)
  }
 }else if(which===7){
  const a=[1,1]
  add(a,[0,1],'One way to climb no steps and one way to climb one.','Ways by stair number')
  for(let i=2;i<=(variant?7:5);i++){
   a.push(a[i-2]+a[i-1])
   add(a,[i-2,i-1,i],'Arrive from the previous step or two steps below.','Stair '+i+'   ·   '+a[i-2]+' + '+a[i-1]+' = '+a[i])
  }
 }else{
  const graph={A:['B','C'],B:['D'],C:variant?['A']:['A','E'],D:['E'],E:[]}
  const q=[['A',0]],seen=new Set(['A']),done=[]
  while(q.length){
   const [node,d]=q.shift();done.push(node)
   for(const next of graph[node])if(!seen.has(next)){q.push([next,d+1]);seen.add(next)}
   add(Object.keys(graph),[node.charCodeAt(0)-65],which===9&&node==='E'?'E reached in '+d+' hops. All shorter paths were explored first.':'Visit '+node+' at distance '+d+'. Add only unseen neighbors.','Queue   '+(q.map(([n])=>n).join(' ')||'empty')+'    ·    visited   '+done.join(' '))
   steps.at(-1).edges='A → B, C     B → D     C → A'+(variant?'':', E')+'     D → E'
  }
 }
 return steps
}
export function explorer(open,lesson,index,icon,variant=false,at=0){
 const steps=simulate(index,variant),step=steps[at]
 const boxes=step.values.map((v,i)=>'<span class="'+(step.focus.includes(i)?'hot':step.bounds&&(i<step.bounds[0]||i>step.bounds[1])?'off':'')+'"><i>'+i+'</i>'+v+'</span>').join('')
 open('<div class="overline">'+icon('binary')+' Algorithm lab</div><h2>'+lesson.title+'</h2><div class="labToggle"><button id="labA" class="'+(!variant?'selected':'')+'">Example A</button><button id="labB" class="'+(variant?'selected':'')+'">Example B</button></div><div class="demoDiagram">'+(step.edges?'<p>'+step.edges+'</p>':'')+'<div class="cells">'+boxes+'</div><strong>'+step.detail+'</strong></div><p class="stepNote" aria-live="polite">'+step.note+'</p><div class="row"><button class="subtle" id="labBack" '+(!at?'disabled':'')+'>Back</button><div class="stretch"></div>'+(at+1)+' / '+steps.length+'<div class="stretch"></div><button class="primary" id="labNext">'+(at+1===steps.length?'Replay':'Next step')+icon('arrow-right')+'</button></div>')
 const $=id=>document.getElementById(id)
 const go=(v,n=0)=>explorer(open,lesson,index,icon,v,n)
 $('labA').onclick=()=>go(false)
 $('labB').onclick=()=>go(true)
 $('labBack').onclick=()=>go(variant,at-1)
 $('labNext').onclick=()=>go(variant,(at+1)%steps.length)
}
