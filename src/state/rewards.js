import {restoreCollection} from './collection'
import {projectKeys} from "../curriculum/catalogue"

// Use local calendar days, including days that are 23 or 25 hours long.
export function dayNumber(now = Date.now()) {
  const d = new Date(now);
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
}
const monday = day => day - (day + 3) % 7;
export const badges = {
  start:"First landing",tinker:"Tinkerer · 3 cards",treasure:"Treasure finder · 5 cards",
  ten:"Ten tricks",quarter:"25 discoveries",fifty:"50 discoveries",hundred:"100 discoveries",
  boss:"Bug Boss Slayer",builder:"Light three beacons",explorer:"Explorer · remix an example",
  style:"Dress up Byte",arcade:"Arcade ace",combo:"Combo master · 3 in a row",
  island:"Island engineer",survivor:"Infinite loop survivor",rescue:"Rescue the ferry",
  blank: "Write a program from an empty editor",
  debug: "Fix your first bug",
  chain: "Solve 10 new tasks in a row on the first try",
  input: "Try your own input",
  chapter: "Finish a chapter without opening solutions",
  return: "Complete a lesson after a week away"
};
export const outfits = ["Original suit","Gold shell","Violet shell","Scout drone"];
export const outfitLevels = [1,3,6,10];
export function canEquip(v,xp,i) {
  const restored=Array.from({length:8},(_,n)=>v.wins["b"+n]).filter(Boolean).length;
  return i>=0 && i<outfits.length && (restored>=i*2 || level(xp)>=outfitLevels[i]);
}
export const themes = [
  {name:"Midnight", level:1}, {name:"Lagoon", level:2},
  {name:"Mulberry", level:4}, {name:"Ember", cost:5}, {name:"Aurora", cost:10}
];

export function restoreRewards(raw) {
  const r = {badges:{},stars:{},owned:{},collection:restoreCollection(raw?.collection)};
  const read = (k,max) => Number.isInteger(raw?.[k]) && raw[k]>=0 && raw[k]<=max ? raw[k] : 0;
  for (const field of ["bountyDay","supplyDay","deliveries","stamps","blitzBest","relaxedBest","today","lastGoal","frozenWeek","reviewDay","week","playDay",
    "reviewDays","lessons","best","streak"]) r[field]=read(field,1000000);
  for (const field of ["bugs","goal","playCount"]) r[field]=read(field,3);
  r.sparks=read("sparks",10099999);
  r.project=raw?.project===true;
  r.chain=read("chain",10);
  r.theme=read("theme",themes.length-1);
  for(const key of Object.keys(badges)) if(raw?.badges?.[key]===true) r.badges[key]=true;
  for(const [i,t] of themes.entries()) if(t.cost && raw?.owned?.[i]===true) r.owned[i]=true;
  for(const [key,mask] of Object.entries(raw?.stars||{})){
    if(projectKeys.has(key) && [1,3,5,7].includes(mask)) r.stars[key]=mask;
  }
  return r;
}
export function unlock(r,key) {
  if(r.badges[key]) return "";
  r.badges[key]=true;
  return "Badge earned · "+badges[key];
}
export function trackAnswer(r,event,row) {
  if(!r || row.credit) return "";
  if(event!=="pass" || row.attempts || row.pending) { r.chain=0; return ""; }
  r.chain=Math.min(10,r.chain+1);
  return r.chain===10 ? unlock(r,"chain") : "";
}
export const level = xp => 1+Math.floor(xp/100);
export function levelNotice(total,gain) {
  if(!gain || level(total)===level(total-gain)) return "";
  const n=level(total);
  const item=themes.find(t=>t.level===n)?.name || outfits[outfitLevels.indexOf(n)] || (n===5?"Festival flags":"");
  return "Level "+n+" reached"+(item?" · "+item+" unlocked":"");
}
export function selectTheme(r,xp,i) {
  const option=themes[i];
  if(!option || option.level>level(xp)) return;
  if(option.cost && !r.owned[i]){
    if(r.sparks<option.cost) return;
    r.sparks-=option.cost;
    r.owned[i]=true;
  }
  r.theme=i;
}
function canBridge(r,day) {
  return day-r.lastGoal===2 && r.frozenWeek!==monday(day-1);
}
export function status(r,day=dayNumber()) {
  const current=r.week===monday(day);
  const live=day-r.lastGoal<=1 || canBridge(r,day);
  return {
    streak: live ? r.streak : 0, met: r.lastGoal===day,
    lessons: r.today===day ? r.lessons : 0,
    freeze: r.frozenWeek!==monday(day),
    bugs: current ? r.bugs : 0, project: current && r.project,
    playCount: r.playDay===day ? r.playCount : 0
  };
}
export function setGoal(r,goal,day=dayNumber()) {
  if(![0,1,2,3].includes(goal)) return "";
  r.goal=goal;
  if(!goal || r.today!==day || r.lessons<goal || day<=r.lastGoal) return "";
  const bridge=canBridge(r,day);
  if(bridge) r.frozenWeek=monday(day-1);
  r.streak=day-r.lastGoal===1 || bridge ? r.streak+1 : 1;
  r.best=Math.max(r.best,r.streak);
  r.lastGoal=day;
  return "Daily goal reached"+(bridge?" · Weekly freeze used":"");
}
export function reviewReward(r,day=dayNumber()) {
  if(day<=r.reviewDay) return 0;
  r.reviewDay=day;
  r.reviewDays++;
  return 15;
}
export const sideGame = key => /^(?:tide20_|cache20_|sprint20$|sunrise_game)/.test(key);
export function gameReward(r,day=dayNumber()) {
  if(day<r.playDay) return 0;
  if(day!==r.playDay){ r.playDay=day; r.playCount=0; }
  if(r.playCount===3) return 0;
  r.playCount++;
  r.sparks++;
  return 1;
}

// Only the transition from unfinished to finished calls this, in either lesson format.
export function completeLesson(r,{blank,debug,project,guided,chapter},day=dayNumber()) {
  const notes=[];
  if(!guided && blank) notes.push(unlock(r,"blank"));
  if(debug) notes.push(unlock(r,"debug"));
  if(chapter) notes.push(unlock(r,"chapter"));
  if(day<r.today) return notes.filter(Boolean);
  if(r.today!==day){
    if(r.today && day-r.today>=7) notes.push(unlock(r,"return"));
    r.today=day;
    r.lessons=0;
  }
  r.lessons++;
  notes.push(setGoal(r,r.goal,day));
  if(r.week!==monday(day)){
    r.week=monday(day);
    r.bugs=0;
    r.project=false;
  }
  if(!guided && debug && r.bugs<3 && ++r.bugs===3){
    r.sparks+=3;
    notes.push("Three bugs fixed · +3 Sparks");
  }
  if(!guided && project && !r.project){
    r.project=true;
    r.sparks+=3;
    notes.push("Independent project · +3 Sparks");
  }
  return notes.filter(Boolean);
}
export const starCount = mask => 1+Number(!!(mask&2))+Number(!!(mask&4));
export const starXP = mask => 70+10*Number(!!(mask&4));
export function workshopBonus(v,key,{project,guided,blank,debug}) {
  if(project){
    v.rewards.stars[key]=guided?1:3;
    v.lessonXP[key]=starXP(v.rewards.stars[key]);
  } else if(blank || debug) v.lessonXP[key]+=10;
  return v.lessonXP[key];
}
export function earnBonus(v,key) {
  const mask=v.rewards.stars[key];
  if(!mask || mask&4 || !v.wins[key]) return false;
  v.rewards.stars[key]=mask|4;
  v.lessonXP[key]=starXP(mask|4);
  return true;
}
