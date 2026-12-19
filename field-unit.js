// Each row is an observable requirement and a reference expression.
// A prefix can introduce a data source, transformation or reusable algorithm.
export function unit(idea,cases,pre,rows,question){
  const parts=rows.trim().split("\n").map(row=>{
    const at=row.indexOf("|")
    return [row.slice(0,at),row.slice(at+1)]
  })
  const [prompt,answer,a,b]=question.split("|")
  return {idea,cases,pre,parts,edge:[prompt,answer,a,b,idea]}
}
