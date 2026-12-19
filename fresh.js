// Deterministic input sets make the same shipment available after a reload.
export function newManifest(m,i,seed){
 let state=seed
 const pick=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return Math.floor(state*n/4294967296)}
 const letter=()=>String.fromCharCode(65+pick(26))
 const make=()=>{
  const a=pick(22)+1,b=pick(18),p=letter(),q=letter(),n=pick(6)+1
  const arr=()=>Array.from({length:n},()=>pick(14))
  switch(i){
   case 0:case 1:return [a+10]
   case 2:return [a+b,b]
   case 3:return [a,b]
   case 4:case 6:return [a]
   case 5:return [[-a,0,b,b+1,a][pick(5)],b]
   case 7:return [a,['glass','fruit','cable','shoes'][pick(4)]]
   case 8:return [p+q+a]
   case 9:return [' '.repeat(pick(3))+p.toLowerCase()+' '+q.toLowerCase()+' '.repeat(pick(3))]
   case 10:return [p+q+'-0'+a]
   case 11:return [p+q,a]
   case 12:case 13:case 14:case 15:return [arr()]
   case 16:return [{zone:p+q,weight:a}]
   case 17:return [{weight:a,speed:pick(2)?'rush':'normal'}]
   case 18:{const labels=Array.from({length:n},letter);labels.push(labels[0]);return [labels,pick(3)?labels[pick(labels.length)]:q]}
   case 19:{const w=arr().map(z=>z+1);return [w,pick(2)?a:w.slice(0,1+pick(w.length)).reduce((s,z)=>s+z,0)]}
  }
 }
 const used=new Set(m.cases.map(c=>JSON.stringify(c.args))),cases=[]
 for(let attempt=0;attempt<200&&cases.length<5;attempt++){
  const args=make(),key=JSON.stringify(args)
  if(used.has(key))continue
  used.add(key)
  cases.push({args,want:m.rule(...args),why:m.trace(...args)})
 }
 // A yes/no decision should require both outcomes, including in a bonus round.
 if([4,5,6,7].includes(i)&&cases.every(c=>c.want===cases[0].want)){
  const other=m.cases.find(c=>c.want!==cases[0].want)
  for(let j=0;j<120;j++){
   const args=make()
   if(!used.has(JSON.stringify(args))&&m.rule(...args)===other.want){
    cases[4]={args,want:other.want,why:m.trace(...args)}
    break
   }
  }
 }
 const right=cases[0].want
 let options=[right]
 if(typeof right==='boolean')options.push(!right)
 else if(typeof right==='number')options.push(right+1,right>0?right-1:right+2)
 else for(const x of [...cases,...m.cases]){
  if(options.length===3)break
  if(!options.some(a=>JSON.stringify(a)===JSON.stringify(x.want)))options.push(x.want)
 }
 for(let j=options.length-1;j>0;j--){
  const k=pick(j+1)
  ;[options[j],options[k]]=[options[k],options[j]]
 }
 return {cases,options}
}
