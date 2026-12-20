import {syntax,tracks} from "./workshop-languages"

// Include equality, either side of the boundary and zero. Keep the oracle
// independent of the generated statements so native execution can verify it.
function task(type,k,j){
 const ordered=[[k,7],[2,2],[1,2],[0,3],[3,1],[9,4],[k+3,3]]
 switch(type){
 case "add":return [
  "total if the second count doubles","n + 2 * m",
  "1 if the first count is at least as large as the second, otherwise 0","?n >= m",
  (n,m)=>[n+m+m,+(n>=m)],
  "Only the second count changes in the projection. Compare the original values for the flag.",ordered]
 case "rate":return [
  "total for two extra units at the same rate","(n + 2) * m",
  "1 if the original total reaches "+k+", otherwise 0","?n * m >= "+k,
  (n,m)=>[n*m+2*m,+(n*m>=k)],
  "A unit increase happens before multiplying. The threshold uses the original quantity.",
  [[3,2],[k,1],[0,2],[k-1,1],[k+1,1],[2,k],[1,k]]]
 case "offset":return [
  "balance after subtracting the second amount and reserving "+k+" more, keeping the sign","n - m - "+k,
  "1 if that reserve can be set aside without a negative balance, otherwise 0","?n >= m + "+k,
  (n,m)=>[n-(m+k),+(n-m>=k)],
  "Start with the signed difference. A balance of exactly zero after the reserve qualifies.",
  [[2,5],[k+2,2],[k+3,2],[1,4],[0,3],[k,1],[k+7,4]]]
 case "limit":if(j===3)return [
  "signed headroom if the limit doubles","2 * m - n",
  "1 if the count reaches or exceeds the new limit, otherwise 0","?n >= 2 * m",
  (n,m)=>[m+m-n,+(n>=m+m)],
  "Double the limit before using it. Exactly zero headroom triggers the warning.",
  [[3,4],[6,3],[8,3],[0,1],[7,4],[4,2],[3,1]]]
  return [
  "signed headroom after lowering the limit by "+k,"m - "+k+" - n",
  "1 if the original value still fits under the lowered limit, including equality, otherwise 0","?n <= m - "+k,
  (n,m)=>[m-n-k,+(n+k<=m)],
  "Reduce the limit and keep the request fixed. Negative headroom should remain visible.",
  [[3,k+5],[1,k+1],[3,k+2],[0,k],[9,k+4],[5,k+7],[4,k+4]]]
 case "pack":if(j===8)return [
  "items in complete groups if each group now holds one more item","n - n % (m + 1)",
  "1 if a partial group remains under that new rule, otherwise 0","?n % (m + 1) > 0",
  (n,m)=>[Math.floor(n/(m+1))*(m+1),+(n%(m+1)!==0)],
  "Change the group size before finding the remainder. Subtract leftovers to count fully packed items.",
  [[2*k,k],[k+1,k],[0,3],[9,3],[8,3],[2,1],[16,5]]]
  return [
  "leftovers if one more item arrives","(n + 1) % m",
  "1 if that extra item completes a group, otherwise 0","?(n + 1) % m == 0",
  (n,m)=>[(n+1)%m,+((n+1)%m===0)],
  "Add the item before taking the remainder. An already complete group can have a new leftover.",
  [[2*k,k],[k-1,k],[0,3],[7,4],[6,4],[4,1],[13,5]]]
 case "form":return [
  "subtotal after adding one more registration, with no handling fee",'((int) $_POST["count"] + 1) * (int) $_POST["price"]',
  "1 when the original subtotal reaches "+k+" cents, otherwise 0",'?(int) $_POST["count"] * (int) $_POST["price"] >= '+k,
  (n,m)=>[n*m+m,+(n*m>=k)],
  "Convert both form fields to numbers. Add one to the quantity only for the first line.",
  [[2,3],[0,5],[k,1],[1,k+1],[1,k-1],[4,0],[12,3]]]
 case "scan":case "trend":{
  const scan=type==="scan"
  if(j>=7)return [
   "number of entries at or above "+k,">"+k,
   "sum of entries strictly below "+k,"~"+k,
   (...values)=>[values.filter(v=>v>=k).length,values.reduce((s,v)=>s+(v<k?v:0),0)],
   "Place equality in the upper bucket. For the smaller readings add each value, rather than counting rows.",
   [[k-1,k+1,0],[k],[0],[k,k,k+1],[k+1,k+2,k+1],[0,1,2,k],[k+4,0,k,k-1,1]]]
  const first=scan?"number of entries strictly below "+k:"sum of entries strictly above "+k
  const second=scan?"sum of entries strictly above "+k:"number of entries strictly below "+k
  return [first,(scan?"<":"!")+k,second,(scan?"!":"<")+k,
   (...values)=>{
    const small=values.filter(v=>v<k).length
    const high=values.reduce((s,v)=>s+(v>k?v:0),0)
    return scan?[small,high]:[high,small]
   },
   "Keep two running totals. Add one to count a qualifying reading or its value to sum it. An exact boundary changes neither.",
   [[k-1,k+1,0],[k],[0],[k,k,k+1],[k+1,k+2,k+1],[0,1,2,k],[k+4,0,k,k-1,1]]]
 }
 }
}

export function languageTask(c,j,original){
 if(!Object.hasOwn(tracks,c.id))return null
 const [type,a,b,k]=tracks[c.id][j]
 const [one,x,two,y,calculate,hint,inputs]=task(type,k,j)
 const {setup,source}=syntax(c.id)
 const list=type==="scan"||type==="trend",form=type==="form"
 const replay=inputs.map(row=>[setup(row,list,form),calculate(...row).join("\n")])
 const name=s=>c.id==="php"?"$"+s:s
 const context=list?name("values")+" contains "+a+". The "+b+" threshold is "+k+".":
  form?"The offline form supplies count ("+a+") and price ("+b+") in $_POST. Omit opening tags.":
  name("n")+" is "+a+". "+name("m")+" is "+b+"."
 const topic=context+"\nUse the supplied declarations. Print two results on separate lines without labels. Your code runs on seven inputs.\n1. "+one+"\n2. "+two
 const labels=[one,two],answer=source([{expr:x},{expr:y}])
 const why=hint+"\nFirst input\n"+labels.map((label,i)=>label+" → "+replay[0][1].split("\n")[i]).join("\n")
 return {...original,caption:"Revised rule · "+c.units[j].title,topic,answer,hint,why,spec:{...original.spec,readout:undefined,fields:undefined,replay,decision:labels}}
}
