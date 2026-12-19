import kit from './tools-course.json'
export function toolbox(add){
 for(const [i,row] of kit.entries()){
  const {title,why,goal,expr,answer,inputs,shown,values,examples}=row
  const lib=i<15?'_':'d3',name=lib==='_'?'Lodash':'d3-array'
  const whyLib=lib==='_'?'The lab supplies Lodash as ~_~. The name after the dot selects a utility.':'The lab supplies d3-array as ~d3~. It works on ordinary JavaScript arrays. Check what shape the function returns.'
  const j=shown.findIndex(x=>x!==shown[0]),idx=values.findIndex((x,i)=>JSON.stringify(x)!==shown[i])
  const js=JSON.stringify
  const example='const xs = @'+js(inputs[0])+'@'+js(inputs[j])+'@;\nconst result = '+expr+';\nconsole.log(result);'
  const practice={output:shown[j],hint:why}
  const hint='Compare the call with '+js(inputs[idx])+'. The example gives '+shown[idx]+' and the target is '+js(values[idx])+'.'
  const options=[...new Set([...shown,...values.map(x=>js(x)),'No output','Error'])].slice(0,3)
  add(title,why,whyLib+'|Read the input list in order. Try following one element to the result.|'+why,example,options,'Applying '+expr+' gives '+shown[0]+'. '+why,practice,'Use '+name+' inside ~solve(xs)~. '+goal,'function solve(xs) {\n  \n}','function solve(xs) {\n  return '+answer+';\n}',{rows:inputs.map((x,i)=>[[x],values[i]]),expr:'solve',need:'\\b'+lib+'\\.',hint},{toolbox:true,samples:examples,contrast:hint,group:i<15?'Lodash · collections':'D3 · data and statistics',tour:'1|The lab supplies '+name+' as '+lib+'. The input contains '+inputs[0].length+' elements. / 2|'+why+' / 3|The console receives '+shown[0]+'. Change the input next and compare the two results.'})
 }
}
