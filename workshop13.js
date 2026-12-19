import books from './practice13.json'
const labels={py:'Python',js:'JavaScript',cs:'C#',java:'Java',cpp:'C++'}
function literal(x,py){
 if(!py)return JSON.stringify(x)
 if(Array.isArray(x))return '['+x.map(v=>literal(v,true)).join(', ')+']'
 if(x===null)return 'None'
 if(typeof x==='object')return '{'+Object.entries(x).map(([k,v])=>JSON.stringify(k)+': '+literal(v,true)).join(', ')+'}'
 return x===true?'True':x===false?'False':JSON.stringify(x)
}
function lesson(c,book,entry,idx){
 const {name,inputs,context,chapter}=book
 const {title,task,body,demo,explain,expect}=entry
 const py=c.id==='py',js=c.id==='js',nameOf=c.id==='cs'?'Solve':'solve'
 const wrap=s=>py?'def solve(x):\n    '+s.replaceAll('\n','\n    '):(js?'function solve(x) {':entry.head)+'\n  '+s.replaceAll('\n','\n  ')+'\n}'
 const answer=wrap(body),start=wrap(entry.bug||(py?'pass':js?'// Your implementation':'return ___;'))
 const rows=inputs.map((x,n)=>[[x],expect[n]])
 const display=n=>nameOf+'('+literal(inputs[n],py)+')\n→ '+literal(expect[n],py)
 return {title,id:'build_'+books.indexOf(book)+'_'+idx,objective:explain,goal:task,chapter,practical:idx===book.exercises.length-1,make(){
  const guide={title,idea:explain,sample:demo,trace:context,changes:[['Try a case',display(0),task],['Edge case',display(1),explain]]}
  const t={guide,l:{lang:labels[c.id]},spec:{expr:nameOf,rows,keepInputs:true},start,answer,caption:task,topic:context+' Keep '+nameOf+'(x). Return your result without changing the input.',why:explain,project13:true}
  return {mode:name,focus:title,lead:explain,meaning:context,example:demo,tasks:[t]}
 }}
}
export function workshops(c){
 return books.filter(b=>b.lang===c.id).map(b=>({track:b.track,kind:'Implementation',title:b.name,items:b.exercises.map((e,i)=>lesson(c,b,e,i))}))
}

