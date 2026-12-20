import {migrateProgress,migrateWallet} from './migrations'
import {restoreRewards,sideGame,starXP} from './rewards'
import {restoreLearning,restoreRelay,stageXP} from './learning'
import {taskKey} from './lesson-keys'

const fieldKey=/^[\w-]{1,96}$/
const linkPattern=/^(?:project11\/(?:\d{1,2}|10\d)\/[0-4]|study26\/(?:\d{1,2}|10\d|11[0-6])\/\d{1,3}|lesson\/\d{1,2}\/\d{1,2}\/[012]|kit\/\d{1,2}\/\d|cargo\/\d{1,2}\/[01]|(?:arcade|boss|sandbox)\/\d{1,2}|contract\/\d\/[0-5]|city\/[0-7]|rally\/(?:\d|[1-9]\d|1[0-3]\d|14[0-6])|bay|bayJobs|bayLearn|bayBug|bayLab|bayDegree|bayGames|caps|clients|client\/(?:\d|[1-9]\d|1[0-3]\d|14[0-6])|ferry|shift)$/
const views=new Set([
 'bay','bayJobs','bayLab','bayLearn','bayBug','bayDegree','bayGames','town','city',
 'rally','cargo','jobs','studio','kit','contract','caps','clients','client','boss',
 'ferry','sandbox','shift','bag'
])

function clean(input,text=false){
 const out={}
 if(!input || typeof input!=='object')return out
 for(const [key,value] of Object.entries(input)){
  if(key in Object.prototype || (!fieldKey.test(key) && !(text && taskKey.test(key))))continue
  if(text ? typeof value==='string' && value.length<=200000 :
    value===true || Number.isInteger(value) && value>=0 && value<100000)out[key]=value
 }
 return out
}

export function restoreFerry(raw){
 if(raw)return {round:n(raw.round,5),solved:clean(raw.solved),drafts:clean(raw.drafts,true)}
}

export function restoreVoyage(raw={}){
 const links=Array.isArray(raw.links)?raw.links.filter(x=>typeof x==='string'&&linkPattern.test(x)).slice(0,8):[]
 const v={
  links,view:views.has(raw.view)?raw.view:'bay',
  wins:clean(raw.wins),miss:clean(raw.miss),notes:clean(raw.notes),best:clean(raw.best),
  drafts:clean(raw.drafts,true),deployed:clean(raw.deployed,true),
  gear:[1,2,3].includes(raw.gear)?raw.gear:0,night:!!raw.night,flat:!!raw.flat,
  district:n(raw.district,8),cargo:n(raw.cargo,20),track:n(raw.track,2),
  course19:raw.course19===undefined?49:n(raw.course19,50),client19:n(raw.client19,147),
  contract:n(raw.contract,10),phase:n(raw.phase,6),kit:n(raw.kit,45),unit:n(raw.unit,7),
  language:n(raw.language,14),party:n(raw.party,10),
  weather:raw.weather===undefined?750:n(raw.weather,1001),load:raw.load===undefined?3:n(raw.load,9)
 }
 v.learning=restoreLearning(raw.learning)
 v.relay=restoreRelay(raw.relay)
 v.rewards=restoreRewards(raw.rewards)
 if(raw.rewards?.sparks===undefined || v.notes.music10!==undefined)migrateWallet(v,raw)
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
 if(raw.ferry)v.ferry=restoreFerry(raw.ferry)
 return v
}
function n(x,max){return Number.isInteger(x)&&x>=0&&x<max?x:0}
// Projects and world activities record a win flag instead of lesson XP.
const activityRates=[["finished19_",100],["delivery18_",100],["bonus_",10],["cargo",25],["b",100],["p",60],["r",15],["q",5]]
function activityXP(key){
 const project=/^project11_\d+_([0-4])$/.exec(key)
 if(project)return [30,45,60,80,120][project[1]]
 for(const [prefix,xp] of activityRates){
  if(key.startsWith(prefix))return xp
 }
 return 10
}
export function voyageXP({voyage:v}){
 if(!v)return 0
 let total=15*(v.rewards?.reviewDays||0)+5*(v.rewards?.collection?.explored?.length||0)
 for(const key in v.wins){
  if(v.wins[key]&&!sideGame(key))total+=v.lessonXP?.[key]??activityXP(key)
 }
 return total
}
export function schoolXP(save){
 let total=voyageXP(save)
 for(const key in save.academy?.marks)total+=stageXP(save.academy.marks[key])
 return total
}

export function rememberLesson(v,ci,p){
 delete v.notes['building_'+ci]
 v.notes.active26=ci+1
 v.notes['recent26_'+ci]=p+1
}

export function openProgress(save,library,cleared){
 const fresh=!save.voyage && !save.academy
 const state=save.academy??={marks:{},drafts:{},recent:{}}
 const v=save.voyage=restoreVoyage(save.voyage)
 if(!fresh && !v.notes.taskDrafts)migrateProgress(state,v,library,cleared)
 v.notes.taskDrafts=true
 return {state,v}
}
