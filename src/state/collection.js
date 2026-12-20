// Only stable identifiers go into a save. Display text, markup and colours come from here.
export const shop=[
  ["hat","🎩","Captain",4],["hat","👑","Star crown",9],
  ["visor","◉ ◉","Moon goggles",5],["visor","★ ★","Star visor",8],
  ["paint","#ffa6cd","Bubblegum",4],["paint","#ffc45a","Marigold",6],
  ["emote","🎸","Air guitar",6],["emote","🪩","Disco",8],
  ["pet","🛸","Scout drone",5],["pet","🦀","Pip’s crab",7],["pet","🦉","Mini owl",10],
  ["hat","🌱","Sprout",3],["emote","🎆","Sky rockets",10],["pet","beacon","Golden beacon",null]
].map(([slot,value,name,cost])=>({slot,value,name,cost}));

export function restoreCollection(raw={}){
  const ids=(xs,valid)=>Array.from(new Set(Array.isArray(xs)?xs.filter(valid):[]));
  const owned=ids(raw?.owned,i=>Number.isInteger(i)&&!!shop[i]);
  const equipped=owned.filter(i=>raw?.equipped?.[shop[i].slot]===i);
  const keys=xs=>ids(xs,k=>typeof k==="string"&&/^[\w-]{1,70}$/.test(k));
  return {owned,equipped:Object.fromEntries(equipped.map(i=>[shop[i].slot,i])),
    cards:keys(raw?.cards),explored:keys(raw?.explored),chapters:keys(raw?.chapters),music:raw?.music===true};
}
export function equipment(r,gear=0){
  const base=gear===3?{pet:shop[8].value}:gear?{paint:gear===1?"#ffdf79":"#dfbaff"}:{};
  return {...base,...Object.fromEntries(Object.entries(r.collection.equipped).map(([slot,i])=>[slot,shop[i].value]))};
}
export function purchase(r,i){
  const item=shop[i], {owned,equipped}=r.collection;
  if(!Number.isInteger(i)||!item)return false;
  if(!owned.includes(i)){
    if(item.cost===null||r.sparks<item.cost)return false;
    r.sparks-=item.cost;
    owned.push(i);
    r.badges.style=true;
  }
  if(equipped[item.slot]===i)delete equipped[item.slot];
  else equipped[item.slot]=i;
  return true;
}
export const rank=xp=>["Deckhand","Tinkerer","Bug Hunter","Code Alchemist","Island Architect"][[100,300,700,1500].filter(n=>n<=xp).length];
export function explore(r,key){
  if(r.collection.explored.includes(key))return 0;
  r.collection.explored.push(key);
  r.badges.explorer=true;
  return 5;
}
export function collect(r,key,chapter,random=Math.random){
  const {cards,owned,chapters}=r.collection;
  if(cards.includes(key))return "";
  cards.push(key);
  r.sparks+=2;
  if(chapter&&!chapters.includes(chapter))chapters.push(chapter);
  for(const [i,id] of [[1,"start"],[3,"tinker"],[5,"treasure"],[10,"ten"],[25,"quarter"],[50,"fifty"],[100,"hundred"]])
    if(cards.length>=i)r.badges[id]=true;
  if(chapter)r.badges.boss=true;
  if(chapters.length>=3)r.badges.builder=true;
  if(cards.length%5)return "";
  const pool=shop.map((_,i)=>i).filter(i=>shop[i].cost!==null&&!owned.includes(i));
  if(!pool.length){r.sparks+=10;return "+10 Sparks"}
  const i=pool[Math.floor(random()*pool.length)];
  owned.push(i);
  return shop[i].name;
}
