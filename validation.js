import {walkthrough} from './walkthrough'
import {courses} from './catalog'
import {executeLesson} from './runner'
export async function validate(log=console.log,first=0,filter="all"){
 let n=0,bad=0
 const queue=courses.slice(first)
 async function lane(){
  const root=document.createElement('div')
  root.style.cssText="position:fixed;left:0;top:0;pointer-events:none;opacity:0;width:580px;height:300px"
  document.body.append(root)
  try{
   while(queue.length){
    const course=queue.shift()
    for(const [index,lesson] of course.lessons.entries()){
     if(filter==='labs'&&course.ci<25)continue
     if(filter==='ui'&&!lesson.view&&lesson.lang!=='SQL'||filter==='new'&&!lesson.contrast||filter==='web'&&!lesson.view||filter==='db'&&lesson.lang!=='SQL')continue
     walkthrough(course,index)
     if(new Set(lesson.options.map(String)).size!==3)log('CHOICES '+lesson.key+' '+JSON.stringify(lesson.options))
     for(const [src,spec,pass] of [['example',null,true],['trial','practice',true],['answer','test',true],['start','test',false],['example','practice',false]]){
      const job=executeLesson(root,lesson,lesson[src],lesson[spec])
      const res=await job.result
      job.cancel()
      if(!!res.error===pass){bad++;log('FAIL '+lesson.key+' '+src+' '+JSON.stringify(res))}
      if(src==='example'&&!spec&&!lesson.view&&lesson.lang!=='SQL'&&String(lesson.options[0])!==res.output?.replaceAll("\n"," then "))log('COMPARE '+lesson.key+' '+JSON.stringify([lesson.options[0],res.output]))
      n++
     }
    }
    log('Verified '+course.name+' '+n+' so far, '+bad+' issues')
   }
  }finally{root.remove()}
 }
 await Promise.all(Array.from({length:4},lane))
 log('Suite finished '+n+' checks, '+bad+' issues')
 return bad
}
