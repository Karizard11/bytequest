// Each mutation mistakes a different aspect of the contract. Show both
// behaviours before asking learners for their own distinguishing inputs.
export const mutations={
 ceil:['The allocator discards the final partial group.',(x,k)=>Math.floor(x/k)],
 floor:['The counter includes an unfinished group.',(x,k)=>Math.ceil(x/k)],
 rem:['The counter returns a full group instead of zero on a positive exact multiple.',(x,k)=>x>0&&x%k===0?k:x%k],
 over:['The excess calculation can go negative.',(x,k)=>x-k],
 left:['The remaining balance can drop below zero.',(x,k)=>k-x],
 cap:['The limiter lets one extra unit through.',(x,k)=>Math.min(x,k+1)],
 step:['The flag changes strictly above the threshold. Equality is missed.',(x,k)=>Number(x>k)],
 scale:['The calculation adds the rate once even for an empty order.',(x,k)=>Math.max(1,x)*k],
 plus:['The fixed cost is skipped when the input is zero.',(x,k)=>x?x+k:0],
 sum:['The checker accepts any value at or above the exact target.',(x,k)=>Number(x>=k)],
 sentinel:['The reader treats a valid zero as missing too.',(x,k)=>x===0||x===k?-1:x],
 window:['The comparison loses the sign of a negative difference.',(x,k)=>Math.abs(x-k)],
 round:['The allocator reserves one unnecessary block for an exact fit.',(x,k)=>(Math.floor(x/k)+1)*k],
 mirror:['The timer gets stuck at zero after its first cycle.',(x,k)=>Math.max(k-1-x,0)],
 every:['The trigger also fires at the starting value zero.',(x,k)=>Number(x%k===0)],
 burst:['The calculation forgets overhead for an incomplete final group.',(x,k)=>x+Math.floor(x/k)],
 pad:['The planner reports a whole block of padding for an exact fit.',(x,k)=>k-x%k]
}
export function experiment(op,k,fn){
 const [reason,wrong]=mutations[op]
 const values=[k-1,k,k+1,0,k*2,k*2+1,1]
 const differs=x=>wrong(x,k)!==fn(x,k)
 const control=values.find(x=>!differs(x)),counter=values.find(differs)
 return {reason,control,counter,broken:x=>wrong(x,k)}
}
