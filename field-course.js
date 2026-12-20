import {openings} from "./field-openings"
import {fieldContract} from "./field-contracts"
import {boards,ledPrediction} from "./field-board"
import {buses} from "./field-bus"
import {analysis} from "./field-data"
import {techniques,patternReviews} from "./field-tech"

const courses={...boards,...buses,...analysis,...techniques}
export const fieldEdges=Object.fromEntries(Object.entries(courses).map(([id,units])=>
 [id,units.map(u=>[id.toUpperCase()+" · "+u.edge[0],...u.edge.slice(1)])]))
export const fieldExtension=lab=>!lab?null:lab.kind==="regex"?"txt":lab.kind==="fp"?"js":["arduino","stm32"].includes(lab.kind)?"cpp":"py"
import {figureFiles} from "./studio-plots"
import {portfolioFiles} from "./portfolio-runtime"
import {seriesFiles} from "./series-export"
export function fieldFiles(lab){
 return {...(lab.kind==="portfolio"?portfolioFiles(lab):lab.series?seriesFiles(lab):lab.kind==="figure"?figureFiles(lab):{}),"Lab guide.txt":lab.instructions,"Scenarios.json":JSON.stringify(lab.cases,null,2)}
}
// Reserve a fresh input for transfer. Even if a learner rehearsed all
// three workshop runs, the project should require the rule to generalise.
function transfer(kind,j,u,cap){
 const n=cap?3:1
 const x=u.cases[2]
 if(u.board)return [[0,1,512,0],[250+n,0,999,1],[500,1,255,0],[1250,1,1023-n,1]]
 switch(kind){
  case "data":return "site,day,value,forecast\nB,1,6,3\nB,2,4,5\nA,3,10,9\nA,4,,4\nA,5,"+n+",2\n"
  case "science":return [[0,4],[1,n],[2,8],[4,0],[7,2]]
  case "solar":return ["2025-09-21 14:00",35,315,610+n,23,2]
  case "ml":return [[0,1,2,3,4,5],[2,n,3,5,7,8],[6,7,8],[10,9,12+n]]
  case "netplus":return ["10.10.0.33/27","10.10.0.40",12,0,10+n]
  case "i2c":return [65+n,[0,128,8,192]]
  case "modbus":return [10+n,[2390,50,450,20]]
  case "rs485":return j===0?[500,300-n]:j===1?[3,6,4,2]:j===2?[1,12,14,21+n]:j===5?[4800,6,n%2]:[[0,2],[5,6+n]]
  case "regex":return [...x,...u.cases[0].map(s=>s.repeat(2)),"Z9","id","XX99","ID-1A","Q:3 ok","ID-1234","A>B:17"]
  case "ds":return j===2?["root","a","..","b","..","..","..","z"]:j>=8?{A:["D","C"],B:["A"],C:[],D:["B"]}:[n,2,1,1,4,2]
  case "algo":return [
    [[0,1,3,4],2],[n,0,1,7,2],{A:["D","B"],B:["C"],C:[],D:["A"]},[1,1,0,0],[2,4,9,n,5],[[0,4],[0,4,6]],[8,8,n,7],[[1,3,3,4,6],7],[48,18],[6,2,7,3]
  ][j]
  case "fp":return j===2?[{volume:0},{volume:n,light:true}]:j===5?[[0,2,4],[3,n]]:j===7?[25,[17,n,99]]:j===8?{name:"Jo",stats:{score:n,level:4},active:true}:[n,1,6,10,2]
 }
}
// Keep the field setup and transaction rules. Revisit a workshop input
// plus the independent check instead of replaying the three project runs.
export function reportInputs(kind,j,lab){
 const u=courses[kind][j]
 const third=lab.budget?lab.cases[2]:transfer(kind,j,u,true)
 return {u,cases:[u.cases[2],u.cases[0],third]}
}
const stages=[[0],[1],[2],[0,1],[3],[1,2],[0,2,3],[0,1,2],[0,3]]
// Each fault is a runnable misconception or a deliberate write to frozen
// input. Keep the target behaviour identical to the ordinary lesson.
const repairs={
 "data/0":["len(v)","len(d)","The draft counts every row, including rows with a missing reading."],
 "data/3":["g.size()","g.count()","One site is missing a reading. Check whether the draft counts that row."],
 "data/4":["v.median()","v.mean()","An unusually high value changes the fill value too much."],
 "data/7":["v.rolling(3)","v.rolling(2)","The first complete sum appears one observation too early."],
 "science/2":["np.diff(v)","np.diff(t)","The draft measures changes in the wrong column."],
 "science/5":["v-v.mean()","v-v.min()","The smallest centred value is always zero. Check the reference level."],
 "ml/1":["fit(X,y)","fit(Z,actual)","The baseline has seen the answers it should predict. Find the leak."],
 "ml/2":["fit(X)","fit(Z)","The draft learns its scale from the later sample. Remove this leak."],
 "ml/3":["fit(X,y)","fit(Z,actual)","Inspect the rows used for fitting. Future observations must stay out."],
 "ml/4":["y.mean()","actual.mean()","The baseline has access to later targets. Compare both models fairly."],
 "ml/7":["n_splits=2","n_splits=3","The validation report contains an extra fold."],
 "ml/9":["fit(X,y)","fit(Z,actual)","Only training rows should determine the pipeline parameters."],
 "solar/0":["return az","return z","The draft swaps the horizontal bearing and the angle from overhead."],
 "solar/1":["ts.tz_convert('UTC')","ts","The clock label is still local."],
 "solar/5":["poa_diffuse","poa_sky_diffuse","The draft misses the light reflected from the ground."],
 "fp/0":["[9,...x]","(x.unshift(9),x)","The draft tries to change a frozen queue. Construct a new one."],
 "fp/3":["n,1)","n,0)","The accumulator never recovers from its starting value."],
 "fp/6":["[...x].sort","x.sort","The sort writes directly to the caller’s array. Preserve the input."],
 "fp/8":["{...x.stats,score:x.stats.score+1}","(++x.stats.score,x.stats)","Updating the child object would also change the original profile."],
 "ds/1":["x[2:]","x[:-2]","The queue removes customers from the wrong end."],
 "ds/2":["elif stack:","else:","The editor crashes when the first instruction tries to leave the root."],
 "ds/6":["out[-1][0]==node","node in x","Separated runs should stay separate."],
 "algo/0":["lo<len(a) and ","","Try a target larger than every manifest item. Check the bound before indexing."],
 "algo/1":["x[i-2]","x[i-1]","The running sum subtracts the wrong outgoing item."],
 "algo/9":["node-lo","lo-node","The draft rewards a fall in price."],
 "netplus/0":["net.prefixlen","32-net.prefixlen","The draft reports the number of host bits."],
 "netplus/1":["net.num_addresses-2","net.num_addresses","The count still includes two reserved addresses."],
 "i2c/0":["x[0]*2+1","x[0]*2","The direction bit still asks for a write."],
 "i2c/2":["x[0],1","x[0],0","The controller selects the same register twice."],
 "rs485/3":["x[1][0]-x[0][1]","x[1][0]-x[0][0]","Measure idle time from the first driver’s release."],
 "modbus/1":["f[-2:]","f[:2]","The draft takes the checksum from the wrong end of the frame."],
 "modbus/2":["w[1]/10","w[1]/100","Compare the current scale to the units on the meter."]
}
function lesson(c,j,k){
 const kind=c.id,u=courses[kind][j],project=k===6,cap=k===7
 const regex=kind==="regex",js=kind==="fp",cpp=kind==="arduino"||kind==="stm32"
 const review=k===8,pattern=regex&&review?patternReviews[j]:null
 const ids=regex?[k]:stages[k],parts=pattern?[pattern]:ids.map(i=>u.parts[i]),multi=parts.length>1
 const header=(u.pre?u.pre+"\n":"")
 const {entry,reportKeys}=fieldContract(kind,j,ids)
 function program(expressions,keys){
   if(u.board||regex)return expressions.join("\n")
   const indent=js?"  ":"    "
   const expr=keys?"{\n"+expressions.map((v,i)=>indent+JSON.stringify(keys[i])+": "+v).join(",\n")+"\n}":expressions[0]
   const body=(header+"return "+expr).replaceAll("\n","\n"+indent)
   return js?"function "+entry+"(x) {\n  "+body+";\n}":"def "+entry+"(x):\n    "+body
 }
 const answer=program(parts.map(p=>p[1]),reportKeys)
 const intro=(u.intro||"")+(kind==="algo"&&j===6?" The midpoint is the length divided by two, rounded down.":"")
 const independent=(cap||project)&&["ds","algo","science"].includes(kind)
 const repair=k===1&&repairs[kind+"/"+j]
 const setup=u.pre&&!independent&&!repair?"\nSetup you can use in "+entry+"(x)\n"+u.pre:""
 const goal=parts.map(([label],index)=>(reportKeys?JSON.stringify(reportKeys[index])+" — ":multi?(index+1)+". ":"")+label).join("\n")
 const action=u.board?"Set these outputs":regex?"Write a pattern to match":(js?"Write JavaScript":"Write Python")+" "+entry+"(x). Return "+(multi?"a"+(js?"n object":" dictionary")+" with these exact keys, in any order":"the following value")
 const instructions=intro+setup+"\n"+action+"\n"+goal
 const debug=k===1||k===3
 const title=project?c.units[j].title:cap?"Independent check · "+c.units[j].title:
  (debug?"Repair · ":multi?"Combine · ":"")+parts[0][0]+(multi?" + "+parts[1][0]:"")
 const [expression,walkthrough]=openings[kind]?.[j]||[]
 const demo=u.demo||program([expression])
 const prior=project?1:cap?3:Math.min(k-1,2)
 const sample=k===0?demo:program([u.parts[prior][1]])
 const opening=u.board?"Follow the raw input through each tick. The serial monitor should show 0, 511, 512 and 1023.":
  regex?"The two anchors meet only in an empty string. Try the third input set and find the zero-width highlight.":
  walkthrough
 const trace=k===0?opening:"The example handles "+u.parts[prior][0]+". Check what must change for the new request."
 const guide={title:regex&&!project&&!cap?c.units[j].title+" · "+title:title,idea:u.idea,sample,trace}
 if(reportKeys){
  const example=js?'function describe(items) {\n  return {count: items.length, first: items[0]};\n}\ndescribe([7, 2, 9])':'def describe(items):\n    return {"count": len(items), "first": items[0]}\n\ndescribe([7, 2, 9])'
  guide.changes=[["Name each result",example,"The caller can look up count to get 3 or first to get 7. Each key names one value. You can write the two pairs in either order."]]
 }
 const start=repair?answer.replaceAll(repair[0],repair[1]):k===0?demo:debug?k===1?program([u.parts[0][1]]):regex?sample:u.board?program([parts[1][1]]):program([parts[1][1],parts[0][1]],reportKeys):""
 const blind=project||cap||review
 const cases=pattern?[pattern[2],u.cases[0],u.cases[2]]:review?[u.cases[2],u.cases[1],transfer(kind,j,u,false)]:
   blind?[...u.cases.slice(0,2),transfer(kind,j,u,cap)]:u.cases
 const fieldLab={kind,entry,reportKeys,resultLabels:reportKeys&&parts.map(([label])=>label),cases,answer,transaction:u.transaction,instructions,blind}
 if(kind==="algo"&&j===9){
   fieldLab.cases=[...u.cases.slice(0,2),Array.from({length:96},(_,i)=>(i*17+(cap?5:project?4:3))%47)]
   fieldLab.budget=1400
   fieldLab.instructions+="\nThe last input has 96 prices. Stay within 1,400 executed Python lines per input. Compare one forward scan with nested loops."
 }
 const l=cpp?{lang:"C++"}:js||regex?{lang:regex?"Regex":"JavaScript"}:{lang:"Python",science:({data:"science",science:"science",solar:"solar",ml:"ml"})[kind]||"core"}
 const topic=(repair?repair[2]+"\n":debug?"Repair the draft. ":"")+fieldLab.instructions
 const task={l,answer,start,workedRun:!regex,caption:guide.title,topic,guide,spec:{fieldLab},hint:u.idea+"\n"+trace,why:u.idea,application:true}
 return {task,guide,forecast:k===1&&u.board?ledPrediction(kind,j,guide):null,mode:project?"Mini-project":debug?"Debug":k===0?"Adapt the example":"Practice"}
}
export function installField(c){
 if(!Object.hasOwn(courses,c.id))return
 for(let j=0;j<10;j++){
   const slots=c.lessons.slice(j*10,j*10+10).filter(r=>r.kind!=="Existing")
   slots.forEach((r,i)=>{
     const k=slots.length===5?[0,1,2,4,6][i]:i
     const work=lesson(c,j,k)
     if(j>0&&r.p%10===6){
       const previous=lesson(c,j-1,8).task
       const caption="Revisit chapter "+j+" · "+c.units[j-1].title
       const refs=courses[c.id][j-1].parts.map(([name],i)=>(i+1)+". "+name)
       work.recall={...previous,caption,priorChapter:j,
        guide:{...previous.guide,title:caption},
        context:["Earlier chapter requirements",refs.join("\n")]}
     }
     r.title=work.guide.title
     // Preserve JavaScript regex examples for the syntax reference and its audit.
     if(c.id!=="regex")r.info=[work.guide.sample,work.guide.trace]
     r.foundation={...work,requires:r.p?[r.p]:[]}
   })
 }
}
export function fieldCapstone(c,j){
 if(!Object.hasOwn(courses,c.id))return []
 const {task}=lesson(c,j,7)
 return [{...task,type:"code",title:task.caption,caption:task.topic,file:"Check."+fieldExtension(task.spec.fieldLab),files:()=>fieldFiles(task.spec.fieldLab)}]
}
