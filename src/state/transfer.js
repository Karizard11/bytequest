import {checkProfile,completedDrafts} from './profile'
import {catalogue as library,earned} from '../curriculum/catalogue'
import {restoreVoyage} from './progress'
import {courses} from '../../catalog'
const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
const valid=(ok)=>{if(!ok) throw Error('This file is not a supported ByteQuest save. Your progress has not changed.')}
const within=(i,n)=>Number.isInteger(i)&&i>=0&&i<n
let lessons
const limit=12*1024*1024
function dict(data,check){
 valid(record(data))
 const result=Object.create(null)
 for(const [k,v] of Object.entries(data)){valid(check(k,v));result[k]=v}
 return result
}
// Read the length-prefixed FString in UQuestSave. Never execute a draft.
function unreal(bytes){
 const marker=new TextEncoder().encode('Progress\0\x0c\0\0\0StrProperty\0')
 const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
 for(let i=4;i<Math.min(bytes.length-42,65536);i++){
  if(bytes[i]!==80||!marker.every((v,j)=>bytes[i+j]===v))continue
  const p=i+marker.length+9
  const n=view.getInt32(p,true),width=n<0?2:1,size=Math.abs(n)*width
  valid(size>width&&p+4+size<=bytes.length)
  const str=bytes.subarray(p+4,p+4+size-width)
  return new TextDecoder(width===2?'utf-16le':'windows-1252').decode(str)
 }
 valid(false)
}
export function readProgress(bytes,levelCount){
 valid(bytes.length>0&&bytes.length<=limit)
 const isUE=new TextDecoder().decode(bytes.subarray(0,4))==='GVAS'
 const root=JSON.parse(isUE?unreal(bytes):new TextDecoder().decode(bytes))
 valid(record(root)&&(isUE||root.format==='ByteQuest-1'))
 const raw=checkProfile(isUE?root:root.progress,levelCount)
 const string=v=>typeof v==='string'&&v.length<=200000
 const result={version:raw.version,idx:raw.idx,done:[...new Set(raw.done)],language:raw.language,
   drafts:dict(raw.drafts,(k,v)=>/^\d{1,2}[a-zA-Z+#.]{1,16}$/.test(k)&&string(v)),
   speed:[.5,1,2].includes(raw.speed)?raw.speed:1,
   size:['14px','16px','18px','20px'].includes(raw.size)?raw.size:'',
   haptics:raw.haptics!==false,codeKeyboard:raw.codeKeyboard!==false,sound:raw.sound!==false,reduce:raw.reduce===true}
 if(raw.voyage)result.voyage=restoreVoyage(raw.voyage)
 const a=raw.academy
 if(a){
  valid(record(a))
  lessons??=new Set(courses.flatMap(c=>c.lessons.map(l=>l.key)))
  const academy=result.academy={
   marks:dict(a.marks,(k,v)=>lessons.has(k)&&within(v,8)),
   drafts:dict(a.drafts,(k,v)=>lessons.has(k.slice(0,-2))&&/-[012]$/.test(k)&&string(v)),
   reviews:dict(a.reviews||{},(k,v)=>/^(sql|db|arch|qa)[0-2]$/.test(k)&&typeof v==='boolean'),
   recent:dict(a.recent,(k,v)=>courses.some(c=>c.id===k&&within(v,c.lessons.length))),
   page:['adventure','home','lesson','arcade','world','study26','project11'].includes(a.page)?a.page:'home'
  }
  if(within(a.course,courses.length)){
   academy.course=a.course
   academy.step=within(a.step,3)?a.step:0
  }
  if(academy.page==='lesson')valid(academy.recent[courses[academy.course]?.id]!==undefined)
 }
 return result
}
function download(save,host,raw){
 const content=raw??JSON.stringify({format:'ByteQuest-1',progress:save})
 const link=document.createElement('a')
 link.download='ByteQuest-'+new Date().toISOString().slice(0,10)+'.json'
 link.href=URL.createObjectURL(new Blob([content],{type:'application/json'}))
 host.append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
export function saveNotice(save,{message,raw},retry){
 const box=document.createElement('aside')
 box.className='saveNotice'
 box.setAttribute('role','alert')
 const label=document.createElement('p')
 label.textContent=message
 box.append(label)
 function action(title,fn){
  const button=document.createElement('button')
  button.className='subtle'
  button.textContent=title
  button.onclick=fn
  box.append(button)
  return button
 }
 if(raw!==undefined)action('Download original',()=>download(save,box,raw))
 action('Export save',()=>download(save,box))
 if(retry){
  action('Retry save',retry)
  const clear=action('Clear completed lesson drafts',()=>{
   const a=save.academy,course=courses[a?.course]
   const active=a?.page==='lesson'&&course?.lessons[a.recent[course.id]]?.key
   const drafts=completedDrafts(save,active)
   if(!drafts.length){
    label.textContent='No completed lesson drafts to clear. Export your save and free up browser storage.'
    return
   }
   label.textContent='Delete '+drafts.length+' saved drafts from completed lessons? Your XP and progress will stay. Export first to keep a copy.'
   clear.textContent='Delete drafts'
   clear.onclick=()=>{
    for(const [dict,key] of drafts)delete dict[key]
    box.remove()
    retry()
   }
  })
 }
 action('Dismiss',()=>box.remove())
 document.body.append(box)
 return box
}
export function addTransfer({save,key,levelCount,discard}){
 const panel=document.createElement('section')
 panel.className='moveProgress'
 panel.innerHTML='<h3>Take your progress with you</h3><p>Back up your XP, lessons and code drafts. Import a ByteQuest backup or your Windows Adventure.sav file.</p><div class="moveActions"><button class="subtle" id="backupQuest">Export save</button><button class="subtle" id="loadQuest">Import save</button></div><input hidden type="file" id="pickQuest" accept=".json,.sav"><p id="importNote" role="status"></p><button id="applyQuest" class="primary" hidden>Replace progress and reopen</button>'
 const el=id=>panel.querySelector('#'+id)
 const note=el('importNote'),apply=el('applyQuest'),pick=el('pickQuest')
 document.querySelector('#content .setting:last-of-type').after(panel)
 el('backupQuest').onclick=()=>download(save,panel)
 let staged
 el('loadQuest').onclick=()=>{apply.hidden=true;note.textContent='';pick.value='';pick.click()}
 pick.onchange=async()=>{
  apply.hidden=true
  const file=pick.files?.[0]
  if(!file)return
  try{
   valid(file.size<=limit)
   staged=readProgress(new Uint8Array(await file.arrayBuffer()),levelCount)
   const drafts=Object.keys(staged.academy?.drafts||{}).length+Object.keys(staged.drafts).length+Object.keys(staged.voyage?.drafts||{}).length
   note.textContent=library.reduce((sum,c)=>sum+earned(staged.academy||{marks:{}},staged.voyage||{wins:{}},c),0)+' activities complete · '+staged.done.length+' Arcade wins · '+drafts+' drafts. This replaces the progress on this device. Export the current save first if you want to keep both.'
   apply.hidden=false
   apply.scrollIntoView({block:'nearest'})
  }catch{note.textContent='Could not read that save. Choose a ByteQuest JSON backup or a Windows Adventure.sav. Your progress has not changed.'}
 }
 apply.onclick=async()=>{
  try{
   if(apply.hidden||!staged)return
   discard()
   await window.questStore.write(JSON.stringify(staged))
   location.reload()
  }catch{note.textContent='Could not store the new save. Check available space. Your existing save is unchanged.'}
 }
}
