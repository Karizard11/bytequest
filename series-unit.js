// Each row pairs a testable requirement with its reference expression.
// Four fixtures let the project introduce a fresh input at submission.
export function unit(idea,cases,pre,rows,options={}){
 const parts=rows.trim().split("\n").map(row=>{
  const n=row.indexOf("|")
  if(n<1)throw Error("Missing requirement in "+row)
  return [row.slice(0,n),row.slice(n+1)]
 })
 if(parts.length!==4||cases.length!==4)throw Error("Incomplete chapter "+idea)
 return {idea,cases,pre,parts,...options}
}
export function functionFor(u,ids,entry='solve',keys){
 const body=ids.map(i=>u.parts[i][1])
 const result=keys?"{\n"+body.map((expr,i)=>'    "' + keys[i] + '": '+expr).join(",\n")+"\n}":
  ids.length===1?body[0]:"["+body.join(", ")+"]"
 return "def "+entry+"(x):\n    "+((u.pre?u.pre+"\n":"")+"return "+result).replaceAll("\n","\n    ")
}
