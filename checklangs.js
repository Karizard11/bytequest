import {courses} from './catalog'
import {walkthrough} from './walkthrough'
import {isLab,wholeProgram} from './languages'
import {runC} from './clab'
import fs from 'fs'
const programs=[]
for(const c of courses)for(const [n,l] of c.lessons.entries()){
 walkthrough(c,n)
 if(!isLab(l.lang)||l.poly)continue
 for(const [src,spec,want] of [['example',null,true],['trial','practice',true],['answer','test',true],['example','practice',false],['start','test',false]]){
  const result=runC(l[src],l.lang,l[spec])
  if(!result.error!==want||(!spec&&result.output!==l.options[0]))console.log(l.key,src,result.error,result.output)
  if(want)programs.push({id:l.key+'_'+src,lang:l.lang,source:wholeProgram(l.lang,l[src],l[spec]),expected:l[spec]?.rows?.map(r=>r[1]).join('\n')??result.output})
 }
}
fs.writeFileSync('programs.json',JSON.stringify(programs));console.log(programs.length+' programs')
