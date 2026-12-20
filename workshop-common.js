// The first three independent requirements can be combined in a later
// exercise. The final challenge transfers them to a fresh input.
export const combinations=[[0],[1],[2],[0,1],[3],[1,2],[0,2,3],[0,1,3],[0,3],[1,3],[2,3],[0,1,2,3]]
export const exerciseIds="js front react ts jslibs node back db qa cs cpp java rust go lua ruby php".split(" ")
export function numbers(prompt,value,idea){
 const n=Number(value)
 return [prompt,String(n),String(n+1),String(n===0?2:n-1),idea]
}
// Never use the worked explanation as failure feedback. It may contain
// the output. Diagnose formatting before asking for a fresh trace.
function traceHint(source){
 if(/\bgit\b/i.test(source))return "Track the branch, staged snapshot and working files separately. Check which version the command reads."
 if(/\b(SELECT|CREATE TABLE|INSERT INTO)\b/.test(source))return "Follow the affected rows first. Then apply the filters, grouping and final selection."
 if(/\b(aria-|tabindex|role|label for|href)\b/i.test(source))return "Check which element receives focus, supplies a name or announces a change. Match identifiers exactly."
 if(/\b(status|request|response)\b/i.test(source))return "Match the request to its handler. Separate the response body from the status."
 if(/\b(click|render|prop|state)\b/i.test(source))return "Write down the initial state and apply each event once, in order. Check which value the view reads."
 if(/\b(len|size|count|many)\b/i.test(source))return "Mark the entries the rule keeps. Check whether the question asks for a count, a value or a position."
 if(/\b(x|solve)\b/.test(source))return "Substitute the supplied input. Trace one expression at a time and check which result the question asks for."
 return "Start with the given values. Apply the operations in order and check the final output format."
}
function retry(guess,exact,hint){
 if(!guess)return "Enter your guess before checking it."
 if(guess.toLowerCase()===exact.toLowerCase())return "Check capitalization. The result is case-sensitive."
 if(guess.replace(/\s/g,"")===exact.replace(/\s/g,""))return "Check internal spaces and line breaks against the requested format."
 if(guess.replace(/^(['"])(.*)\1$/,"$2")===exact||exact.replace(/^(['"])(.*)\1$/,"$2")===guess)
  return "Check whether the output includes quotation marks."
 if(exact.includes("\n")){
  const lines=guess.split("\n"),expected=exact.split("\n")
  const i=expected.findIndex((x,n)=>x!==lines[n])
  return i<0?"Remove the extra output at the end.":"Recheck line "+(i+1)+". "+hint
 }
 if(/^-?\d+(\.\d+)?$/.test(exact)&&!Number.isFinite(Number(guess)))return "Enter just the numeric result. Leave out labels, code and units."
 return hint
}
export function predict(guide,[source,answer,why]){
 const exact=String(answer),hint=traceHint(source)
 return {lab:true,guide,caption:"Trace the example",file:"Prediction.txt",source,answer:exact,start:"",
  customHint:"Type the predicted result. Use a new line for each printed line.",hint,why,
  evaluate(value){
    const guess=value.trim().replace(/\r\n/g,"\n"),ok=guess===exact
    return {ok,preview:ok?"Prediction confirmed.":"Follow each operation before submitting.",bars:[],error:ok?"":retry(guess,exact,hint)}
  }}
}
