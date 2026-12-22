// All learner-supplied text goes through DOM properties, including simulator output.
export function panel(host,fields,run,actions={}){
 const data={},controls={}
 for(const [name,label,start] of fields){
  const row=document.createElement("label")
  row.textContent=label
  const input=document.createElement(Array.isArray(start)?"bq-picker":typeof start==="string"&&start.includes("\n")?"textarea":"input")
  if(Array.isArray(start))for(const x of start)input.add(new Option(x,x))
  else if(typeof start==="number"){input.type="number";input.value=start}
  else if(typeof start==="boolean"){input.type="checkbox";input.checked=start}
  else{input.maxLength=500;input.value=start;input.spellcheck=false;input.rows=5}
  input.id="sim-"+name
  controls[name]=input
  row.append(input)
  host.append(row)
 }
 const answer=document.getElementById("visualAnswer")
 const out=document.createElement("output")
 out.id="labResult"
 function draw(action){
  for(const [name,input] of Object.entries(controls)){
   data[name]=input.type==="checkbox"?input.checked:input.type==="number"?input.valueAsNumber:input.value
  }
  data.answer=answer.value
  try{out.textContent=run(data,action,controls)}catch(e){out.textContent=e.message}
 }
 for(const [name,label] of Object.entries(actions)){
  const b=document.createElement("button")
  b.textContent=label;b.id="sim-"+name;b.onclick=()=>draw(name)
  host.append(b," ")
 }
 host.append(out)
 host.oninput=()=>draw()
 answer.addEventListener("input",()=>draw("answer"))
 draw()
}
export function objectCheck(text,expected){
 let value
 try{value=JSON.parse(text)}catch{return "Check the braces, double quotes and commas in this JSON."}
 if(!value||typeof value!=="object"||Array.isArray(value))return "Use one JSON object."
 for(const [key,v] of Object.entries(expected)){
  if(!Object.hasOwn(value,key))return "Missing field “"+key+"”. Check its spelling."
  if(typeof value[key]!==typeof v)return "Check the type of “"+key+"”."
  if(value[key]!==v)return "Check the value of “"+key+"”."
 }
 return Object.keys(value).length===Object.keys(expected).length?"":"Remove extra fields."
}
export const jsonTask=answer=>({lang:"JSON",check:text=>objectCheck(text,JSON.parse(answer))})
