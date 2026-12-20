import {shop} from "./collection";
export const cargo=[2,3,4,5,6,7,10];
export function supply(r,day){
  if(day<=r.supplyDay)return "";
  const i=r.deliveries%7,bag=r.collection.owned;
  r.supplyDay=day;r.deliveries++;
  r.sparks+=cargo[i];
  const prizes=shop.map((_,k)=>k).filter(k=>!bag.includes(k)&&shop[k].cost!==null);
  const gift=i===6?13:i===2?prizes[day%prizes.length]:undefined;
  if(gift!==undefined&&!bag.includes(gift)){
    bag.push(gift);
    return cargo[i]+" Sparks and "+shop[gift].name+"!";
  }
  return cargo[i]+" Sparks!";
}
export function settle(r,mode,day,score,hits){
  if(mode==="daily"){
    if(!hits||day<=r.bountyDay)return 0;
    r.bountyDay=day;r.stamps++;
    r.sparks+=4;
    return 4;
  }
  const key=mode==="relaxed"?"relaxedBest":"blitzBest";
  r[key]=Math.max(score,r[key]);
  const bonus=Math.min(5,Math.ceil(hits/2));
  r.sparks+=bonus;
  return bonus;
}
