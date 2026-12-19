import {predict} from "./workshop-common"

export const groups=[[0],[1],[2],[0,1],[3],[0,2],[1,3],[2,3],[0,1,2],[0,1,2,3],[1,2,3]]
export function lab(c,j,k,{lang,ext,spec,view=false,idea,sample,trace,goal,answer,start="",forecast,edge,title}){
 const chapter=c.units[j].title
 const caption=k>=9?(k===9?chapter:"Delivery check · "+chapter):chapter+" · "+title
 const guide={title:caption,idea,sample,trace}
 const l={lang,view,...(lang==="SQL"?{answer}:{})}
 const task={l,spec:{...spec,ext},answer,start:k>=9?"":start,topic:goal,caption,guide,hint:trace,why:idea,application:true}
 return {guide,task,mode:k===9?"Mini-project":task.start?"Adapt the example":"Practice",
  forecast:k<9&&forecast?predict(guide,forecast):null,edge:k===9?[chapter+" · "+edge[0],...edge.slice(1),idea]:null}
}
export function rows(text){
 return text.split("\n").map(row=>row.split("~"))
}
export function instructions(parts,ids){
 return ids.map((i,n)=>(n+1)+". "+parts[i][0]).join("\n")
}
