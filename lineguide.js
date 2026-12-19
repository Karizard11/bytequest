// Explain the role of a line in the example before its output is revealed.
export function explainBody(body,first,action,why){
 const steps=[]
 let used=false
 const seen=new Set()
 body.split('\n').forEach((s,i)=>{
  const line=first+i,t=s.trim()
  if(!t||/^[}\]);]+$/.test(t)||/^#/.test(t))return
  const say=message=>{
   if(!seen.has(message)){steps.push([line,message]);seen.add(message)}
  }
  let m
  if((m=t.match(/^class (\w+)(?:\((\w+)\))?/)))say('Define '+m[1]+(m[2]?' as a specialized version of '+m[2]+'. Methods it leaves unchanged come from the base class.':'. This creates a blueprint. Look below its methods for the line that creates an instance.'))
  else if(t.startsWith('def __init__'))say('Python calls this initializer for a new object. The first parameter, self, refers to that particular instance.')
  else if(t.startsWith('def '))say('This names a method. Its indented instructions run when the method is called. Look for which attributes of self it reads or changes.')
  else if((m=t.match(/^(?:const |let |int |bool )?(\w+) *= *([^=].*?);?$/))&&!t.includes('=>'))say('Evaluate '+m[2]+' first, then store that result under '+m[1]+'. Look for the next use of '+m[1]+' to see what depends on it.')
  else if(/^for /.test(t)||/^for\(/.test(t))say('This loop visits the values one at a time. Note the first value, which instructions belong to the loop and when it stops. With no iterations those instructions are skipped.')
  else if(/^while/.test(t))say('Test this condition before every pass. Follow the assignments below to see how the next pass gets closer to stopping.')
  else if(/^if\b/.test(t))say('Evaluate the condition before running the guarded code. Try equality at the boundary. If this branch returns, the rest of the function will be skipped.')
  else if(t.includes('.append(')||t.includes('.push('))say('Append one entry after the existing entries. Inspect the list just before this line and just after it to see which earlier values stay intact.')
  else if((m=t.match(/^([\w.]+)\s*([+*-])=/)))say('Read the old value of '+m[1]+', apply the '+m[2]+' operation with the value on the right, then save the result back into '+m[1]+'.')
  else if(t.startsWith('return ')&&i>0)say('This is the value passed back to the caller. Trace where the names in this expression got their most recent values.')
  else if(!used){say(action);used=true}
 })
 if(!used)steps.push([first,action])
 const last=body.split('\n').findLastIndex?body.split('\n').findLastIndex(x=>x.includes('return ')):0
 steps.push([first+Math.max(0,last),why])
 return steps
}
