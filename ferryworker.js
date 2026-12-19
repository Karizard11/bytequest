self.onmessage=async({data:{code,round,tests}})=>{
 try{
  const results=[]
  for(let [seats,aboard,party] of tests){
   let log=''
   Sk.configure({__future__:Sk.python3,execLimit:600,output:s=>{log=(log+s.slice(0,250)).slice(0,250)}})
   for(const [key,n] of Object.entries({seats,aboard,party}))Sk.builtins[key]=new Sk.builtin.int_(n)
   let script=code
   if(round>=3)script+='\n\nferry_result = can_board(aboard, party, seats)'
   const mod=await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<stdin>',false,script,true))
   if(round>=3){
    const answer=Sk.ffi.remapToJs(mod.$d.ferry_result)
    results.push({got:typeof answer==='boolean'?answer?'True':'False':answer==null?'None':'Not a boolean',log:log.trim()})
   }else results.push({got:log.trim(),log:''})
  }
  self.postMessage({results})
 }catch(e){self.postMessage({error:String(e).slice(0,300)})}
}
