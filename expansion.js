import science from './science/lessons.json'
import {otherCourses} from './studio'
const topics=[
 ['science','Scientific Python','Analyze real arrays with NumPy, clean tables with pandas and calculate trends with SciPy.','table-properties','#76def6','After Python and Data Analysis','Energy audit'],
 ['ml','Machine Learning','Learn features, training, test sets and evaluation. Train scikit-learn models on small datasets.','brain-circuit','#ffa9c6','After Scientific Python','Forecast audit'],
 ['solar','Solar Energy · pvlib','Use pvlib and pandas for solar position, panel orientation, temperature and energy yield.','orbit','#ffcc76','After Scientific Python','Solar yield model'],
 ...otherCourses
]
function teach(tag,add){
 for(const l of science.filter(x=>x.tag===tag)){
 const {title,group,tip,why,goal,inputs,values,samples,example,answer,start,shown}=l
 const j=shown.findIndex(x=>x!==shown[0]),k=values.findIndex((x,i)=>JSON.stringify(x)!==JSON.stringify(samples[i]))
 const label=x=>JSON.stringify(x)
 const source=example+'\n\nprint(sample(@'+label(inputs[0])+'@'+label(inputs[j])+'@))'
 const lines=source.split('\n'),top=lines.findIndex(x=>x.startsWith('def '))+1,focus=example.split('\n').length
 const lib=example.split('\n')[0].split(' ')[1].split('.')[0]
 const intro={numpy:'NumPy calculates across whole arrays. The short name np comes from the import line.',pandas:'The name pd refers to pandas, a library that gives rows and columns labels.',scipy:'SciPy supplies numerical algorithms. The import line selects the tool used below.',sklearn:'The Python package scikit-learn is imported as sklearn. The first line names the specific tool we need.',pvlib:'pv is the local name for pvlib. The part after the first dot selects the model family.'}[lib]
 const pivot='For x = '+label(inputs[k])+', the example returns '+label(samples[k])+'. Your function should return '+label(values[k])+'. '+tip
 const explain='The call uses x = '+label(inputs[0])+'. The result is '+shown[0]+'. '+tip
 const steps=[[1,intro],[lines.length,'Begin at the bottom. The value '+label(inputs[0])+' goes into sample as x.'],[top+1,why],[focus,tip],[lines.length,explain]]
 const options=[...new Set([...shown,...values.map(label),'No output','An error'])].slice(0,3)
 add(title,why,intro+'|'+tip+'|Read the last line first. Pass ~'+label(inputs[0])+'~ into sample and predict what comes back.',source,options,explain,{output:shown[j],hint:tip},'Write ~solve(x)~. '+goal,start,answer,{rows:inputs.map((x,i)=>[[x],values[i]]),expr:'solve',hint:pivot},{lang:'Python',group,science:tag,samples,contrast:pivot,tour:steps.map(([n,t])=>n+'|'+t.replaceAll(' / ',' ÷ ')).join(' / '),changed:'With x = '+label(inputs[j])+', this rule produces '+shown[j]+'. '+tip})
 }
}
export const expanded=topics.map(([id,name,desc,icon,color,prior,project,build])=>[id,name,desc,icon,color,build||((add)=>teach(id,add)),prior,project])
