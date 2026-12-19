import {explainBody} from './lineguide'
import {newTests} from './testing'
import labs from './labs.json'
import {web} from './web'
import {database} from './database'
const techniques=[
 [/\.reduce\(/,'Read the initial value at the end first. Each callback returns the value that the next iteration will receive.'],
 [/\.filter\(/,'Test each item separately. Keep the original item when the test succeeds, then pass the smaller collection to the next step.'],
 [/\.map\(/,'Imagine an empty result list. Run the arrow function once per input and place its return value at the same position in that list.'],
 [/\.sort\(/,'A negative comparator result puts the first item earlier. Test the order with a pair of unequal values, then consider a tie.'],
 [/\.test\(/,'Read between the slashes as a pattern. The test method returns a boolean. A partial match counts unless anchors require the whole input.'],
 [/\.replace\(/,'Find the matching part first. Assemble the unmatched prefix, replacement and suffix into a new string. A global pattern repeats that process.'],
 [/\.match\(/,'Locate the first match before inspecting the returned array. With a global pattern the array holds whole matches. Check the case where there is no match.'],
 [/await /,'The expression on the right gives a promise. Execution of this function pauses at await and resumes with the resolved value or a thrown error.'],
 [/\.get\(/,'Look up the key using its current value. Decide what should happen on the first visit, before the key has ever been stored.'],
 [/ for \w+ in /,'Start by reading the for clause. Substitute one element at a time into the expression on the left. A trailing if decides which elements contribute.'],
 [/while /,'Write down the initial state. Before each repetition check the condition, then update the state. Locate the update that will eventually stop the loop.'],
 [/for[\s(]/,'Make a small table with one row per iteration. Copy the previous values down, then apply just the changes inside the loop.'],
 [/\?\?/,'Only null and undefined select the fallback. Check whether a zero, empty string or false must survive unchanged.'],
 [/\?/,'Evaluate the condition before the question mark. A true result chooses the first alternative and a false result chooses the second.'],
 [/if[ (]/,'Read the condition as a yes or no question. Trace each path separately. A return immediately ends that call.'],
 [/\.\.\./,'Spread expands values into the surrounding collection. For objects, later properties with the same name take precedence.'],
 [/\[.*:.*\]/,'A slice copies part of a sequence. Mark the start and stop positions before extracting values. The stop is excluded.'],
 [/=>/,'An arrow defines a function. Track each argument as it is passed in and follow the returned value back to the caller.'],
 [/class /,'Follow the object from construction to the method call. Track what belongs to this instance between those two moments.'],
 [/%/,'Work out the whole groups before looking for the remainder. Try both an exact multiple and one unit beyond it.'],
 [/.*/,'Start with the innermost operation. Substitute its result into the next operation and keep going until only the return value remains.']
]
const val=(x,py)=>py&&typeof x==='boolean'?(x?'True':'False'):JSON.stringify(x)
const args=row=>row.map(x=>JSON.stringify(x)).join(', ')
const note=t=>t.replaceAll('|',' or ').replaceAll(' / ',' ÷ ')
export function workshop(id,add){
 for(const l of labs.filter(x=>x.id===id)){
 const {group,title,why,goal,lang,example,answer,start,inputs,name,params,off,shown,values,samples}=l
 const py=lang==='Python',cpp=lang==='C++'
 const show=x=>val(x,py)
 const diff=shown.findIndex((x,i)=>x!==shown[0]&&JSON.stringify(samples[i])!==JSON.stringify(samples[0]))
 if(diff<0)throw Error('Need contrasting case '+title)
 const old=args(inputs[0]),edit=args(inputs[diff])
 const call='sample(@'+old+'@'+edit+'@)'
 const src=example+'\n\n'+(py?'print('+call+')':cpp?'std::cout << '+call+' << "\\n";':(lang==='Java'?'System.out.println':lang==='C#'?'Console.WriteLine':'console.log')+'('+(example.includes('async function sample')?'await ':'')+call+');')
 const body=example.split('\n').slice(off,py?undefined:-1).join('\n')
 const action=techniques.find(([re])=>re.test(body))?.[1]||techniques.at(-1)[1]
 const label=(row)=>row.map((v,i)=>(params.split(',')[i]||'input').split(':')[0].trim()+' = '+show(v)).join(', ')
 const before=label(inputs[0]),after=label(inputs[diff])
 const because='With '+before+', sample returns '+shown[0]+'. '+why
 const changed='With '+after+', the same code returns '+shown[diff]+'. Compare the two calls and explain which operation caused the change.'
 const j=values.findIndex((v,i)=>JSON.stringify(v)!==JSON.stringify(samples[i]))
 const pivot='Compare the same input in both versions. For '+label(inputs[j])+', sample gives '+show(samples[j])+'. The new rule needs '+show(values[j])+'.'
 const opts=[...new Set([shown[0],shown[diff],...shown,...values.map(show),'No output','Error'])].slice(0,3).map(s=>s===''?'Empty string':s)
 const read='Start with the example rule. The mission will change it. The last line calls ~sample~. Inside the function the starting values are ~'+before+'~.|'+action+'|A return hands the result to the caller. The last line displays it. Predict the result before you run it.'
 const line=src.split('\n').length
 const tour=[[line,'Begin at this call. It passes '+old+' into sample.'],[off,'Bind the inputs in order. For this call, '+before+'.'],...explainBody(body,off+1,action,why),[line,because+' '+changed]].map(([n,t])=>n+'|'+note(t)).join(' / ')
 const rows=inputs.map((a,i)=>[a,values[i]])
 const test={expr:name,rows,keepInputs:id==='fp'||name==='effect'||name==='snapshot',...(id==='oop'?{need:'class\\s+\\w+'}:id==='regex'?{need:'/[^\\n]+/'}:id==='node'?{need:/process\.|module\./.test(answer)?'(process|module)\\.':'require\\s*\\('}:{}),hint:pivot+' '+why}
 add(title,why,read,src,opts,because,{output:shown[diff],hint:changed},'Implement ~'+name+'~. '+goal+' Return the result for each call. The lab supplies the inputs.',start,answer,test,{lang,tour,group,contrast:pivot,changed,samples})
 }
 newTests(id,add)
 web(id,add)
 database(id,add)
}

