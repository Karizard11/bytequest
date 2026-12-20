export {restoreVoyage,voyageXP} from './src/state/progress'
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

