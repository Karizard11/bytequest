// Shared by the C-family, Go, Rust, Ruby, Lua and PHP workers.
// The course supplies declarations. Learner code never needs a marker or a
// fixed variable assignment for us to replace.
export function decisionError(labels,expected,actual){
 const got=actual.split("\n"),want=expected.split("\n")
 const n=want.findIndex((v,j)=>v!==got[j])
 if(n<0)return "Remove extra output after line "+want.length+"."
 return "Line "+(n+1)+" · "+labels[n]+". Expected "+want[n]+", received "+(got[n]||"no value")+"."
}
export async function replayProgram(run,code,spec){
 const results=[]
 let trace
 for(const [i,[setup,expected]] of spec.replay.entries()){
  try{
   const r=await run(setup+"\n"+code+(spec.readout?"\n"+spec.readout:""))
   if(r.error)throw Error(r.error)
   trace??=r.trace
   const actual=r.output.replace(/\r\n/g,"\n").trimEnd()
   if(!spec.practice&&actual!==expected){
    if(spec.decision||spec.fields)throw Error(decisionError(spec.decision||spec.fields,expected,actual))
    const got=actual.split("\n"),want=expected.split("\n")
    const n=want.findIndex((v,j)=>v!==got[j])
    throw Error(n<0?"Remove extra output after line "+want.length+".":"Output line "+(n+1)+" should show "+want[n]+". Your program showed "+(got[n]||"nothing")+".")
   }
   const display=spec.fields?actual.split("\n").map((v,n)=>(spec.fields[n]||"Extra output")+" → "+v).join("\n"):actual
   results.push((spec.practice?"Preview":"✓ Test "+(i+1))+" · "+setup+"\n"+display)
  }catch(e){
   return {error:"Test "+(i+1)+" · "+setup+"\n"+(e.message||String(e)),output:results.join("\n"),trace}
  }
 }
 return {output:results.join("\n"),trace}
}
