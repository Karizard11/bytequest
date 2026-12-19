function nodeLab(){
 const files=new Map([['note.txt','Ready'],['crew.txt','Jo,Kai']])
 function readFileSync(name){if(!files.has(name))throw Error('No lab file named '+name);return files.get(name)}
 class EventEmitter {
  constructor(){this.listeners=new Map()}
  on(key,fn){this.listeners.set(key,[...this.listeners.get(key)||[],fn]);return this}
  emit(key,...args){for(const fn of this.listeners.get(key)||[])fn(...args);return this.listeners.has(key)}
 }
 const modules=new Map(Object.entries({
  events:{EventEmitter},http:{createServer:fn=>fn},path:{basename:s=>s.split('/').filter(Boolean).pop()||'',dirname:s=>s.includes('/')?s.slice(0,s.lastIndexOf('/'))||'/':'.'},
  fs:{readFileSync,writeFileSync:(name,x)=>{files.set(name,String(x))},appendFileSync:(name,x)=>{files.set(name,(files.get(name)||'')+x)}},
  'fs/promises':{readFile:async name=>readFileSync(name)}
 }))
 return {module:{exports:{}},process:{argv:['node','app.js','Sky','4'],env:{REGION:'east'}},
 require:name=>{const m=modules.get(name.replace(/^node:/,''));if(!m)throw Error('Module unavailable in this simulation.');return m},
 request:(server,url)=>{let response; server({url,method:'GET'},{statusCode:200,end(body){if(response)throw Error('The response already ended.');response={status:this.statusCode,body}}});return response}}
}
module.exports={nodeLab}