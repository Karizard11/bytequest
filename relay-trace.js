// The opening worked example uses replay[0]. Hold the other six cases for
// tracing after submission. Rotate only when the learner commits a choice.
const pair=output=>output.split("\n").join(" · ")
export function decisionTrace(task,previous){
 const {decision,replay}=task.spec
 const index=1+(previous?.trace||0)%6
 const [input,output]=replay[index]
 const correct=pair(output),values=output.split("\n")
 const others=new Set()
 for(let step=1;step<replay.length;step++){
  const candidate=pair(replay[(index+step)%replay.length][1])
  if(candidate!==correct)others.add(candidate)
 }
 // A two-outcome rule still has variation on both lines. Combine one
 // result from each outcome to represent getting just one line wrong.
 if(others.size===1)others.add(values[0]+" · "+[...others][0].split(" · ")[1])
 const [a,b]=others
 const prompt="What does this run print? Read the two outputs in order.\n1. "+decision[0]+"\n2. "+decision[1]
 const why=task.hint+"\n"+decision.map((label,i)=>label+" → "+values[i]).join("\n")
 return {index,input,edge:[prompt,correct,a,b,why]}
}

export function traceHint(review,value){
 const [first,second]=review.edge[1].split(" · ")
 const [a,b]=value.split(" · ")
 if(a===first)return "Recheck the second line. Does its rule use the original data or the result you calculated first?"
 if(b===second)return "Recheck the first line. Trace each operation on the supplied input and keep the requested output format."
 return "Start over with the new input. Trace the first output, then apply the second rule separately."
}
