import {restoreRewards,sideGame,starXP} from './rewards'
import {restoreLearning,restoreRelay} from './learning'
import {zipSync,strToU8} from 'fflate'
import kits from './kits.json'
import {extendKits} from "./studio-export"
import {extendPortKits} from "./port-kits"
extendKits(kits)
extendPortKits(kits)
import {departureTests} from "./series-export"
Object.assign(kits[14].files,{"test_departures.py":departureTests})
kits[14].files["README.md"]+="\nRun `python -m unittest -v test_departures` from the directory containing manage.py after installing the dependencies.\n"
export const tours=kits
export const tiers=['Beginner','Intermediate','Advanced','Professional']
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
 const links=Array.isArray(raw.links)?raw.links.filter(x=>typeof x==='string'&&/^(?:project11\/(?:\d{1,2}|10\d)\/[0-4]|study26\/(?:\d{1,2}|10\d|11[0-3])\/\d{1,3}|lesson\/\d{1,2}\/\d{1,2}\/[012]|kit\/\d{1,2}\/\d|cargo\/\d{1,2}\/[01]|(?:arcade|boss|sandbox)\/\d{1,2}|contract\/\d\/[0-5]|city\/[0-7]|rally\/(?:\d|[1-9]\d|1[0-3]\d|14[0-6])|bay|bayJobs|bayLearn|bayBug|bayLab|bayDegree|bayGames|caps|clients|client\/(?:\d|[1-9]\d|1[0-3]\d|14[0-6])|ferry|shift)$/.test(x)).slice(0,8):[]
 const v={links,wins:clean(raw.wins),miss:clean(raw.miss),notes:clean(raw.notes),drafts:clean(raw.drafts,'text'),deployed:clean(raw.deployed,'text'),best:clean(raw.best),gear:[1,2,3].includes(raw.gear)?raw.gear:0,night:!!raw.night,flat:!!raw.flat,district:n(raw.district,8),cargo:n(raw.cargo,20),track:n(raw.track,2),view:['bay','bayJobs','bayLab','bayLearn','bayBug','bayDegree','bayGames','town','city','rally','cargo','jobs','studio','kit','contract','caps','clients','client','boss','ferry','sandbox','shift','bag'].includes(raw.view)?raw.view:'bay',course19:raw.course19===undefined?49:n(raw.course19,50),client19:n(raw.client19,147),contract:n(raw.contract,10),phase:n(raw.phase,6),kit:n(raw.kit,45),unit:n(raw.unit,7),language:n(raw.language,14),party:n(raw.party,10),weather:n(raw.weather,1001),load:n(raw.load,9)}
 v.learning=restoreLearning(raw.learning)
 v.relay=restoreRelay(raw.relay)
 v.rewards=restoreRewards(raw.rewards)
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
 return Object.entries(save.voyage?.wins||{}).reduce((sum,[k,ok])=>sum+(!ok||sideGame(k)?0:save.voyage.lessonXP?.[k]??(/^project11_\d+_[0-4]$/.test(k)?[30,45,60,80,120][Number(k.slice(-1))]:k.startsWith('finished19_')?100:k.startsWith('delivery18_')?100:k.startsWith('bonus_')?10:k.startsWith('cargo')?25:k.startsWith('b')?100:k.startsWith('p')?60:k.startsWith('r')?15:k.startsWith('q')?5:10)),15*(save.voyage?.rewards?.reviewDays||0))
}
export function archive(files,send,show){
 const valid=Object.entries(files).filter(([,v])=>typeof v==='string')
 const zip=zipSync(Object.fromEntries(valid.map(([k,v])=>[k,strToU8(v)])),{level:6})
 if(window.QUEST_NATIVE){
  window.portfolioSaved=str=>show(str?'Project saved':'Export unavailable',str?new TextDecoder().decode(Uint8Array.from(atob(str),c=>c.charCodeAt(0))):'The game could not write to its local portfolio folder.')
  let blob=''
  for(let i=0;i<zip.length;i+=12000)blob+=String.fromCharCode(...zip.subarray(i,i+12000))
  if(blob.length>4600000)return show('Archive too large','Export a single project instead.')
  send('portfolio',{content:btoa(blob)})
 }else{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([zip],{type:'application/zip'}));a.download='ByteQuest-Portfolio.zip'
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),15000)
 }
}
export const kitFiles=(i,code)=>{
 const t=kits[i]
 return {...t.files,[t.file]:code,['Reference/'+t.file]:t.script}
}
export const langFile=filename=>({py:'Python',cs:'C#',sql:'SQL',cpp:'C++',h:'C++',java:'Java',html:'HTML',jsx:'React',xml:'HTML',mjs:'JavaScript',ts:'TypeScript',css:'CSS'}[filename.split('.').pop()]||'Text')
export const damaged=(u,t)=>t.script.slice(0,u.offset)+u.bad+t.script.slice(u.offset+u.good.length)
// Offline file repairs are constrained patches. Compare tokens, preserving
// literals, compound operators, line boundaries and significant indentation.
export function audit(code,t){
 const lines=code.replace(/\r/g,'').trimEnd().split('\n')
 const reference=t.script.replace(/\r/g,'').trimEnd().split('\n')
 const significant=/\.(py|ya?ml)$/.test(t.file)
 const shell=/\.(sh|ya?ml)$/.test(t.file)
 function tidy(line){
  const quoted=/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|[\w$]+|(?:===|!==|==|!=|<=|>=|\+\+|--|&&|\|\||=>|->|\*\*|\/\/|\+=|-=|\*=|\/=|::|<<|>>|\?\?|\?\.|:=)|\s+|./gu
  return JSON.stringify((line.trim().match(quoted)||[]).flatMap(x=>x.trim()?[x]:shell?[' ']:[]))
 }
 const i=reference.findIndex((v,n)=>lines[n]===undefined||tidy(v)!==tidy(lines[n])||(significant&&v.search(/\S/)!==lines[n].search(/\S/)))
 if(i!==-1)return i+1
 return lines.length===reference.length?0:reference.length+1
}

