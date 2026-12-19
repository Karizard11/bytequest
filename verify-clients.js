
import {clients} from './clients'
import {executeLesson} from './runner'
window.verifyClients=async starters=>{
 const el=document.createElement('section')
 document.body.append(el)
 const errors=[]
 for(const p of clients){
  for(const source of starters?[p.answer,p.start]:[p.answer]){
   const job=executeLesson(el,p,source,p.test)
   const r=await job.result
   if(!!r.error===(source===p.answer)){
    const msg=p.key+' '+p.title+' '+(r.error||'bad starter accepted')
    console.log('CLIENTERROR '+msg)
    errors.push(msg)
   }
   job.cancel()
  }
  if(p.number===2)console.log('CLIENTS '+p.id)
 }
 el.remove()
 return errors
}

