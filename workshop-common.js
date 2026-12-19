// The first three independent requirements can be combined in a later
// exercise. The final challenge transfers them to a fresh input.
export const combinations=[[0],[1],[2],[0,1],[3],[1,2],[0,2,3],[0,1,3],[0,3],[1,3],[2,3],[0,1,2,3]]
export const exerciseIds="js front react ts jslibs node back db qa cs cpp java rust go lua ruby php".split(" ")
export function numbers(prompt,value,idea){
 const n=Number(value)
 return [prompt,String(n),String(n+1),String(n===0?2:n-1),idea]
}
export function predict(guide,[source,answer,why]){
 const exact=String(answer)
 return {lab:true,guide,caption:"Trace the example",file:"Prediction.txt",source,answer:exact,start:"",
  customHint:"Type the predicted result. Use a new line for each printed line.",hint:why,why,
  evaluate(value){
    const guess=value.trim().replace(/\r\n/g,"\n"),ok=guess===exact
    return {ok,preview:ok?"Prediction confirmed.":"Follow each operation before submitting.",bars:[],error:ok?"":why}
  }}
}
