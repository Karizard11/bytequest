import {dataset,shifts,seed,schedule} from "./sqlcourse"
const esc=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
const cell=value=>value===null?"<i>NULL</i>":
 typeof value==="string" && (!value.trim() || value==="NULL" || Number.isFinite(Number(value))) ?
  "<span title=\"Text\">"+esc(JSON.stringify(value))+"</span>" : esc(value)
export function gridHTML(grid,highlight){
 if(!grid)return ""
 const {columns,values,size=values.length}=grid
 return '<div class="gridScroll"><table class="sqlGrid"><thead><tr>'+columns.map(col=>'<th scope="col">'+esc(col)+'</th>').join('')+
  '</tr></thead><tbody>'+values.map((row,i)=>'<tr'+(i+1===highlight?' class="sqlOrder"':'')+'>'+row.map(v=>'<td>'+cell(v)+'</td>').join('')+'</tr>').join('')+
  '</tbody></table></div>'+(size===0?'<p class="emptyGrid">No matching rows</p>':size>values.length?'<p class="emptyGrid">First '+values.length+' of '+size+' rows shown</p>':'')
}
export function sqlTables(spec){
 const tables=spec?.workshop?[...dataset,shifts]:dataset
 return '<details class="review sqlTables"><summary>Starting tables · '+tables.map(t=>t[0]).join(", ")+'</summary>'+
 tables.map(([name,columns,values])=>'<h3>'+name+'</h3>'+gridHTML({columns,values})).join("")+
 '<p>pilots.base_id links to bases.id. flights.pilot_id'+(spec?.workshop?' and shifts.pilot_id link':' links')+' to pilots.id. Italic NULL means missing. Quoted numbers are text.</p></details>'
}
export const sqlSeed=spec=>"PRAGMA foreign_keys=ON;\n"+seed+(spec?.workshop?"\n"+schedule:"")+"\n"
// Write labs always snapshot a complete table ordered by its first column, id.
// Describe differences by key so a deletion never shifts unrelated rows.
function changes(from,to){
 if(!from || !to)return ""
 const initial=new Map(from.values.map(row=>[row[0],row]))
 const items=[]
 for(const row of to.values){
  const old=initial.get(row[0]),key="ID "+cell(row[0])
  if(!old)items.push(key+" · added")
  else row.forEach((value,i)=>{
   if(old[i]!==value)items.push(key+" · "+esc(to.columns[i])+" changed from "+cell(old[i])+" to "+cell(value))
  })
  initial.delete(row[0])
 }
 for(const id of initial.keys())items.push("ID "+cell(id)+" · removed")
 return '<ul class="sqlChanges">'+(items.length?items:["No rows changed"]).map(item=>"<li>"+item+"</li>").join("")+"</ul>"
}
export function sqlResult({grid,goal,plan,originalPlan,inputs,diff,before,pending,wrongPending,set,error}){
 const part=(title,data,mark)=>data?'<h3>'+title+'</h3>'+gridHTML(data,mark):""
 const delta=diff&&!diff.order?'<div class="sqlDelta">'+
  (diff.missing.size?part("Missing rows · "+diff.missing.size,diff.missing):"")+
  (diff.extra.size?part("Extra rows · "+diff.extra.size,diff.extra):"")+'</div>':""
 const results=part("Before",before)+changes(before,pending)+part("Inside transaction",pending,wrongPending?diff?.order:null)+
  changes(pending||before,grid)+part(before?(error&&!goal?"State at stop":"After"):"Your rows",grid,!wrongPending?diff?.order:null)+
  delta+part(wrongPending?"Expected inside transaction":"Expected rows",goal,diff?.order)+
  (inputs?'<details class="review"><summary>Inspect the records for this check</summary>'+
   inputs.map(([table,records])=>part(table,records)).join("")+'</details>':"")+
  (originalPlan?'<section class="indexComparison"><h3>Compare the lookup</h3>'+
    '<p>Read the detail column. SCAN visits entries in turn. SEARCH uses a key to narrow the rows. SQLite can still prefer a scan for some queries. These plans describe a strategy, not a timing measurement.</p>'+
    part("Before the new index",originalPlan)+part("After the new index",plan)+'</section>':plan?'<details class="review"><summary>Query plan</summary><p>SEARCH uses a lookup. SCAN walks through records. A temporary B-tree can help sort or group rows.</p>'+gridHTML(plan)+'</details>':"")
 return results?'<section class="sqlReport">'+(set?'<b>'+esc(set)+'</b>':"")+results+'</section>':""
}
