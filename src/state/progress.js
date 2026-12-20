import {restoreRewards,sideGame,starXP} from '../../rewards'
import {restoreLearning,restoreRelay} from '../../learning'
const clean=(x,kind=false)=>{
 const out={}
 if(x&&typeof x==='object')for(const [k,v] of Object.entries(x)){
  if(!/^[A-Za-z0-9_-]{1,60}$/.test(k)||k in Object.prototype)continue
  if(kind==='text'&&typeof v==='string'&&v.length<=16000)out[k]=v
  if(!kind&&(v===true||Number.isInteger(v)&&v>=0&&v<100000))out[k]=v
 }
 return out
}
export function restoreVoyage(raw={}){
 const links=Array.isArray(raw.links)?raw.links.filter(x=>typeof x==='string'&&/^(?:project11\/(?:\d{1,2}|10\d)\/[0-4]|study26\/(?:\d{1,2}|10\d|11[0-6])\/\d{1,3}|lesson\/\d{1,2}\/\d{1,2}\/[012]|kit\/\d{1,2}\/\d|cargo\/\d{1,2}\/[01]|(?:arcade|boss|sandbox)\/\d{1,2}|contract\/\d\/[0-5]|city\/[0-7]|rally\/(?:\d|[1-9]\d|1[0-3]\d|14[0-6])|bay|bayJobs|bayLearn|bayBug|bayLab|bayDegree|bayGames|caps|clients|client\/(?:\d|[1-9]\d|1[0-3]\d|14[0-6])|ferry|shift)$/.test(x)).slice(0,8):[]
 const v={links,wins:clean(raw.wins),miss:clean(raw.miss),notes:clean(raw.notes),drafts:clean(raw.drafts,'text'),deployed:clean(raw.deployed,'text'),best:clean(raw.best),gear:[1,2,3].includes(raw.gear)?raw.gear:0,night:!!raw.night,flat:!!raw.flat,district:n(raw.district,8),cargo:n(raw.cargo,20),track:n(raw.track,2),view:['bay','bayJobs','bayLab','bayLearn','bayBug','bayDegree','bayGames','town','city','rally','cargo','jobs','studio','kit','contract','caps','clients','client','boss','ferry','sandbox','shift','bag'].includes(raw.view)?raw.view:'bay',course19:raw.course19===undefined?49:n(raw.course19,50),client19:n(raw.client19,147),contract:n(raw.contract,10),phase:n(raw.phase,6),kit:n(raw.kit,45),unit:n(raw.unit,7),language:n(raw.language,14),party:n(raw.party,10),weather:n(raw.weather,1001),load:n(raw.load,9)}
 v.learning=restoreLearning(raw.learning)
 v.relay=restoreRelay(raw.relay)
 v.rewards=restoreRewards(raw.rewards)
 if(raw.rewards?.sparks===undefined){
  // Convert the story town's old coin balance once. Creative plots never pay.
  try {
   const coins=JSON.parse(v.deployed.story10).credits
   if(Number.isInteger(coins)&&coins>0&&coins<=99999)v.rewards.sparks+=coins
  }catch{/* A profile may predate the island. */}
  v.rewards.collection.music=!!v.notes.music10
 }
 delete v.notes.music10
 v.lessonXP=clean(raw.lessonXP)
 for(const [key,mask] of Object.entries(v.rewards.stars)){
  if(v.wins[key])v.lessonXP[key]=starXP(mask)
  else delete v.rewards.stars[key]
 }
 for(const [key,amount] of Object.entries(v.lessonXP)){
  if(!v.wins[key] || !Number.isInteger(amount) || amount<1 || (amount>25 && !v.rewards.stars[key]))delete v.lessonXP[key]
 }
 v.notes.route20=n(v.notes.route20,147)
 v.notes.sail20=n(v.notes.sail20,6)
 if(raw.weather===undefined)v.weather=750
 if(raw.load===undefined)v.load=3
 if(raw.ferry)v.ferry={round:n(raw.ferry.round,5),solved:clean(raw.ferry.solved),drafts:clean(raw.ferry.drafts,'text')}
 return v
}
function n(x,max){return Number.isInteger(x)&&x>=0&&x<max?x:0}
export function voyageXP(save){
 return Object.entries(save.voyage?.wins||{}).reduce((sum,[k,ok])=>sum+(!ok||sideGame(k)?0:save.voyage.lessonXP?.[k]??(/^project11_\d+_[0-4]$/.test(k)?[30,45,60,80,120][Number(k.slice(-1))]:k.startsWith('finished19_')?100:k.startsWith('delivery18_')?100:k.startsWith('bonus_')?10:k.startsWith('cargo')?25:k.startsWith('b')?100:k.startsWith('p')?60:k.startsWith('r')?15:k.startsWith('q')?5:10)),15*(save.voyage?.rewards?.reviewDays||0)+5*(save.voyage?.rewards?.collection?.explored?.length||0))
}

export function migrateRoutes(v,library){
 if(v.notes.curriculum13)return
 const move=(ci,p)=>library[ci]?.positions12?.[p]??p
 for(const c of library){
  const key='recent26_'+c.ci
  if(v.notes[key])v.notes[key]=1+move(c.ci,v.notes[key]-1)
 }
 v.links=v.links.map(s=>s.replace(/^study26\/(\d+)\/(\d+)$/,(_,id,p)=>'study26/'+id+'/'+move(+id,+p)))
 v.notes.curriculum13=1
}
