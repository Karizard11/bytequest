import books from '../../practice13.json'
const labels={py:'Python',js:'JavaScript',cs:'C#',java:'Java',cpp:'C++'}
function literal(x,py){
 if(!py)return JSON.stringify(x)
 if(Array.isArray(x))return '['+x.map(v=>literal(v,true)).join(', ')+']'
 if(x===null)return 'None'
 if(typeof x==='object')return '{'+Object.entries(x).map(([k,v])=>JSON.stringify(k)+': '+literal(v,true)).join(', ')+'}'
 return x===true?'True':x===false?'False':JSON.stringify(x)
}
// The empty input and the first nonempty one are visible in the guide.
// Contrast them after success to show which starting state the learner used.
const strategies={
 "Instrument display controller":"Mark readings outside 0 through 100 as faults. Keep their positions visible even when skipping them.",
 "Audit a kiosk till":"Draw a line at each zero. Track sales and refunds separately before calculating a shift balance.",
 "Validate a compact packet format":"Label the length, payload and final check byte. Check that a position exists before reading it.",
 "Reconstruct asynchronous jobs":"Keep one row per event and record whether the worker was busy before the event arrived.",
 "Protect a stored fare":"Write a balance beside each transaction. Distinguish the amount requested from the amount actually deducted.",
 "Compare fare strategies":"Mark each day boundary. Check whether rounding or a fare cap applies per journey or per day.",
 "Validate journey pairs":"Group entries in twos. Test an unmatched final station before reading its ticket number.",
 "Recover a ticket journal":"Keep a list of active tickets. A repeated issue changes the journal without adding a second copy.",
 "Balance station demand":"Write down the passenger count after each stop. Check a departure that asks more people to leave than are present.",
 "Reconstruct a sensor ring":"Draw four slots and a write pointer. Mark a failed read separately from a reading of zero.",
 "Budget a grayscale row":"Draw a divider whenever the pixel value changes. Check the last run even when no new colour follows.",
 "Model a bounded transfer queue":"Separate bytes offered from bytes accepted. A queue holding three has room for just one more.",
 "Interpret a route command log":"Keep a column for each coordinate. Distinguish an invalid command from a checkpoint.",
 "Audit a chain of route costs":"Mark closed legs before adding costs. A free leg still connects two stops."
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
  if(strategies[name]){
   t.nextStep=strategies[name]
   t.hint="Trace the smallest nonempty case first. "+strategies[name]
   t.why="An empty input gives "+literal(expect[1],py)+". On "+literal(inputs[0],py)+" the result is "+literal(expect[0],py)+". "+(JSON.stringify(expect[0])===JSON.stringify(expect[1])?"These inputs agree. Which change would make them differ?":"Follow the first event that moves the result away from its starting value.")
  }
  return {mode:name,focus:title,lead:explain,meaning:context,example:demo,tasks:[t]}
 }}
}
export function workshops(c){
 return books.filter(b=>b.lang===c.id).map(b=>({track:b.track,kind:'Implementation',title:b.name,items:b.exercises.map((e,i)=>lesson(c,b,e,i))}))
}

