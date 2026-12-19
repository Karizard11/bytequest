// Translate the limited class grammar taught by these lessons into a worker-local test harness.
export function classLab(source,lang,field){
 const comments=source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,'')
 const cpp=lang==='C++'
 // Check the exercise contract before lowering this small class grammar to JavaScript.
 if(field){
  const flat=comments.replace(/"(?:\\.|[^"\\])*"/g,'""')
  const decl=new RegExp('\\bint\\s+'+field+'\\s*;').exec(flat)
  const before=decl?flat.slice(0,decl.index):''
  const scope=before.slice(before.lastIndexOf('class '))
  const section=[...scope.matchAll(/\b(private|public|protected)\s*:/g)].at(-1)?.[1]||'private'
  const privateMember=cpp?section==='private':/\bprivate\s*$/.test(before)||(lang==='C#'&&!/\b(public|protected|internal)\s*$/.test(before))
  if(!decl||!privateMember)throw Error('Encapsulation: keep '+field+' private so other code cannot bypass the method. '+(cpp?'Place it under private: before public:.':'Use private int '+field+';'))
  if(new RegExp('(?:\\.|->)\\s*'+field+'\\b').test(flat.replace(/\bthis\s*(?:\.|->)\s*/g,'')))
   throw Error('Encapsulation: use the public operation instead of accessing '+field+' on another object in this exercise.')
 }
 let body=comments,call=''
 if(cpp){
  const start=body.search(/int\s+main\s*\(/)
  if(start>=0){call=body.slice(start).match(/std::cout\s*<<\s*([\s\S]*?)\s*<</)?.[1];body=body.slice(0,start)}
 }else{
  const start=body.search(/class\s+(Program|Main)\b/)
  if(start>=0){call=body.slice(start).match(/(?:Console\.WriteLine|System\.out\.println)\s*\((.*)\)\s*;/)?.[1];body=body.slice(0,start)}
 }
 if(call===undefined)throw Error('Keep the example output statement intact.')
 const classes=[...body.matchAll(/\bclass\s+(\w+)/g)].map(m=>m[1])
 if(!classes.length)throw Error('Define a class first.')
 if(cpp&&call)call='new '+call
 body=body.replace(/#include\s*<iostream>|using System\s*;/g,'')
 .replace(/:\s*rule\(initial\)\s*\{\s*\}/g,'{this.rule = new Rule(initial);}')
 .replace(/:\s*(public\s+)?Policy/g,'extends Policy')
 .replace(/\b(public|private|protected|override|virtual)\s*:?\s*/g,'')
 .replace(/\b(int|Rule)\s+(\w+)\s*;/g,'$2;')
 .replace(/\bint\s+/g,'')
 .replace(/this->/g,'this.')
 .replace(/Policy::|\bbase\./g,'super.')
 for(const name of classes)body=body.replace(new RegExp('\\b'+name+'\\s*\\(initial\\)\\s*\\{','g'),'constructor(initial) {')
 return body+(call?'\nconsole.log('+call+');':'')
}
