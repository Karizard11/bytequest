// A record is a technical question, a concrete example, the three observations
// available to the engineer, a decision policy and a rationale. Values are
// Boolean facts about a local exercise. Native language tasks use the public
// compiler interface, never evaluate a submitted formula on the host page.
export const policies={
 all:['All three facts must hold.',(a,b,c)=>a&&b&&c,'a && b && c'],
 any:['At least one of the three facts must hold.',(a,b,c)=>a||b||c,'a || b || c'],
 or:['Require A together with at least one of B and C.',(a,b,c)=>a&&(b||c),'a && (b || c)'],
 alt:['Require both A and B, or accept C on its own.',(a,b,c)=>a&&b||c,'(a && b) || c'],
 veto:['Both A and B are required. C blocks the result.',(a,b,c)=>a&&b&&!c,'a && b && !c'],
 either:['A or B is enough, including both. C blocks either route.',(a,b,c)=>(a||b)&&!c,'(a || b) && !c'],
 only:['Require A. Either B or C blocks it.',(a,b,c)=>a&&!b&&!c,'a && !b && !c'],
 xor:['Require A with exactly one of B and C.',(a,b,c)=>a&&b!==c,'a && (b != c)'],
 none:['Approve only if all three warning signs are absent.',(a,b,c)=>!a&&!b&&!c,'!a && !b && !c'],
 two:['Require two or more independent confirmations.',(a,b,c)=>a+b+c>=2,'(a && b) || (b && c) || (a && c)'],
 cond:['A must hold. If B holds, C is also required.',(a,b,c)=>a&&(!b||c),'a && (!b || c)'],
 bypass:['A alone is enough. Otherwise require B without C.',(a,b,c)=>a||b&&!c,'a || (b && !c)']
}
export const catalog={}
export function subject(id,text){
 const entries=text.trim().split(/\n+/).map(row=>{
  const fields=row.trim().split('|')
  const [key,title,sample,flags,idea]=fields
  const names=flags?.split('/')
  if(fields.length!==5||names.length!==3||!policies[key]||!idea)throw Error(id+' broken entry '+row)
  return {key,title,sample:sample.replaceAll('¦','|'),names,idea}
 })
 if(catalog[id]||entries.length%2)throw Error('Check track '+id)
 catalog[id]=entries
}

