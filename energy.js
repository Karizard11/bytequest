// Fictional training maps. All requests and replies stay inside this module.
const dec=(value,k=1)=>Number((value/k).toFixed(2))
const signed=w=>w>=32768?w-65536:w
const hex=n=>n.toString(16).toUpperCase().padStart(2,'0')
const word=w=>[w>>8,w&255]
const tables=[
 [11,'PV inverter',4,100,'The solar inverter converts DC from panels into AC power. Zero watts can be a valid reading at night.',[
 ['AC power',4820,0,w=>w===65535?'Missing':w+' W','Unsigned W · 65535 means missing'],
 ['AC voltage',2304,2301,w=>w===65535?'Missing':dec(w,10)+' V','Divide by 10 for V'],
 ['Frequency',5001,4999,w=>w===65535?'Missing':dec(w,100)+' Hz','Divide by 100 for Hz'],
 ['State',2,0,w=>['Idle','Starting','Running','Fault'][w]||'Unknown','0 idle · 1 starting · 2 running · 3 fault']]],
 [12,'BESS • PCS',3,200,'A battery energy storage system (BESS) includes a power conversion system (PCS). This converter reports the AC power flowing into or out of storage.',[
 ['AC power',64336,1650,w=>signed(w)+' W · '+(signed(w)<0?'charging':signed(w)>0?'discharging':'idle'),'Signed W · negative means charging'],
 ['Discharged Wh · high',1,1,w=>w+' high','First word of a 32-bit total'],
 ['Discharged Wh · low',34464,35564,w=>w+' low','Second word of the total']]],
 [13,'Rack BMS',4,300,'The battery management system (BMS) reports pack health and cell measurements. SOC estimates how full the battery is. SOH here compares its capacity to the original rating.',[
 ['Charge (SOC)',735,680,w=>w>1000?'Missing':dec(w,10)+'% SOC','Tenths of a percent · 0–1000'],
 ['Health (SOH)',960,960,w=>w>1000?'Missing':dec(w,10)+'% SOH','Tenths of a percent · 0–1000'],
 ['Lowest cell',3330,3288,w=>w+' mV','Minimum cell voltage in mV'],
 ['Highest cell',3355,3307,w=>w+' mV','Maximum cell voltage in mV'],
 ['Pack temperature',250,212,w=>w===32768?'Missing':dec(signed(w),10)+' °C','Signed tenths of °C · 32768 unavailable'],
 ['Flags',5,1,w=>'Bit 2 · '+(w&4?'service notice':'clear'),'Check bit 2 using mask 4']]],
 [14,'Site EMS',3,400,'The energy management system (EMS) gathers readings at the site. It mirrors the grid meter and an independent measurement of demand.',[
 ['Grid exchange',64716,450,w=>signed(w)+' W · '+(signed(w)<0?'export':signed(w)>0?'import':'balanced'),'Signed W · positive means import'],
 ['Site load',2800,2100,w=>w+' W','Independent AC demand in W']]],
 [15,'Weather',4,500,'This weather station measures sunlight. A quality flag helps distinguish a missing sample from real darkness.',[
 ['Irradiance',810,0,w=>w===65535?'Missing':w+' W/m²','Sunlight per square metre'],
 ['Quality',1,1,w=>w===1?'Good':'Invalid','1 good · other values invalid']]]
].map(([unit,name,fc,base,intro,rows])=>({unit,name,fc,base,intro,rows}))
export const energyJobs=[
 ['PV','Read daytime AC generation from the solar inverter. Look for watts, not volts.',[0,0,101,1,3,0],31,'Choose daytime, unit 11 and input register 100. Function 04 reads inputs. Request one word.',[0,0,100,1,4,0]],
 ['PCS','Find out which way power flows at midday. Read the storage converter’s signed AC power.',[0,1,201,1,4,0],35,'Read one holding register at 200 on unit 12. A word above 32767 represents negative power here.',[0,1,200,1,3,0]],
 ['Energy','Read the complete daytime discharge counter. It spans two consecutive holding registers.',[0,1,201,1,3,0],37,'Start at 201 on the PCS and request two words in one read. This map puts the high word first.',[0,1,201,2,3,0]],
 ['BMS','Recover the rack’s state of charge at night. One byte of the incoming frame is damaged.',[1,2,301,1,4,1],39,'Use unit 13 and one input register at 300. Restore an intact reply. SOC and SOH use different offsets.',[1,2,300,1,4,0]],
 ['Cells','Find the daytime cell voltage spread from one read of the lowest and highest cell voltages.',[0,2,302,1,4,0],41,'Offsets 302 and 303 are adjacent. Read two input words starting at 302. Subtract minimum from maximum.',[0,2,302,2,4,0]],
 ['Grid','Read the signed grid exchange at night from the site controller. Is the site buying or exporting power?',[0,3,401,1,3,0],44,'Use Night. Select the EMS holding word at 400. Positive grid power means import.',[1,3,400,1,3,0]],
 ['Weather','Is zero sunlight at night a real reading? Read irradiance and quality together. Recover the link first.',[1,4,500,1,4,2],45,'Use an intact two-word read from input offset 500 at unit 15. A quality of 1 confirms the sample.',[1,4,500,2,4,0]],
 ['Site','Compare all four devices. Predict the daytime site demand in watts. Read the EMS load to verify your prediction.',[0,3,400,1,3,3],50,'Add PV watts, signed PCS watts and signed grid watts. Choose Day, restore a fresh frame and read holding offset 401 on unit 14.',[0,3,401,1,3,0]]
]
export const energyIndex=i=>i<30?undefined:i<34?2:i<36?3:i<38?4:i<40?5:i<43?6:i<44?7:i<46?8:9
export function exchange(state,crc16){
 const [time,index,start,count,fc,link]=state,dev=tables[index]
 const packet=arr=>[...arr,...crc16(arr)]
 const req=packet([dev.unit,fc,...word(start),...word(count)])
 const slot=start-dev.base,fields=dev.rows.slice(slot,slot+count)
 const code=fc!==dev.fc?1:slot<0||slot+count>dev.rows.length?2:0
 const data=fields.flatMap(r=>word(r[1+time]))
 const bytes=link===2?[]:packet(code?[dev.unit,fc+128,code]:[dev.unit,fc,2*count,...data])
 const fail=(result,why)=>({req,bytes,result,why,valid:false})
 if(!bytes.length)return fail('TIMEOUT','No reply arrived. The sample is unavailable. Keep it separate from a real zero.')
 if(link===1)bytes[bytes.length-1]^=1
 if(crc16(bytes.slice(0,-2)).some((x,i)=>x!==bytes[bytes.length-2+i]))return fail('CRC ERROR','The received checksum differs from the one computed from the reply. Discard the whole frame before interpreting its values.')
 if(bytes[1]&128)return fail('EXCEPTION 0'+code,code===1?'This simulated unit supports only FC 0'+dev.fc+'. The high bit of the reply function marks an exception.':'The requested range is outside this unit’s map. Check the start offset and the last register in your request.')
 if(link===3)return fail('STALE · 42 s','The reply passed its checksum but the capture is 42 seconds old. Our dashboard rejects samples older than 15 seconds. Age is metadata kept by the app.')
 const values=fields.map((_,i)=>bytes[3+2*i]*256+bytes[4+2*i])
 const [a,b]=values
 let result=fields.map((field,i)=>field[3](values[i])).join(' · ')
 let why=fields.map((field,i)=>bytes[3+2*i]+' × 256 + '+bytes[4+2*i]+' = '+values[i]+'. '+field[4]+'.').join(' ')
 if(start===201&&count===2){
  result=(a*65536+b)+' Wh'
  why='High word '+a+' × 65536 + low word '+b+' = '+result+'. Read both words together to reconstruct the cumulative counter.'
 }else if(start===302&&count===2){
  result=b-a+' mV spread'
  why='The lowest cell reads '+a+' mV and the highest reads '+b+' mV. Subtract the minimum from the maximum. This tells us the difference, not its cause.'
 }else if(start===500&&count===2){
  result=b===1&&a!==65535?a+' W/m² · good':'Missing'
  why='The second word is '+b+'. A value of 1 validates the first word, even when the measured sunlight is zero.'
 }else if([200,400].includes(start)&&a>=32768)why+=' Subtract 65536 from '+a+' to get '+signed(a)+' W.'
 return {req,bytes,result,why,values,valid:true}
}
export function energyModel(j,crc16){
 const [label,task,initial,number,hint,answer]=energyJobs[j-2],final=j===9
 let predicted=''
 const html=`<div id="energy22">
  <div class="switch17">${['Day','Night'].map((s,i)=>`<button data-time22="${i}">${s}</button>`).join('')}</div>
  <label>Device and unit<bq-picker id="unit22">${tables.map((d,i)=>`<option value="${i}">${d.unit} · ${d.name}</option>`).join('')}</bq-picker></label>
  <div class="inputs22"><label>Function<bq-picker id="fc22"><option value="3">03 · Holding</option><option value="4">04 · Input</option></bq-picker></label><label>Offset<input id="start22" type="number" min="0" max="65535" step="1"></label><label>Words<bq-picker id="words22"><option>1</option><option>2</option></bq-picker></label></div>
  <label>Received frame<bq-picker id="link22"><option value="0">Intact · fresh</option><option value="1">Damaged CRC</option><option value="2">No reply</option><option value="3">Cached · 42 s old</option></bq-picker></label>
  ${final?'<label>Predicted site demand (W)<input id="load22" type="number" placeholder="Add the three signed powers"></label>':''}
 </div>`
 function connect(el,state,update){
  const input=i=>el.querySelector('#'+i+'22')
  const fields=['unit','start','words','fc','link']
  const change=()=>{
   state.splice(1,5,...fields.map(k=>input(k).value===''?NaN:Number(input(k).value)))
   predicted=input('load')?.value||''
   update()
  }
  fields.forEach(k=>input(k).oninput=change)
  if(final)input('load').oninput=change
  el.querySelectorAll('[data-time22]').forEach(b=>b.onclick=()=>{state[0]=+b.dataset.time22;update()})
  function sync(){
   fields.forEach((k,i)=>input(k).value=state[i+1])
   if(final){predicted='';input('load').value=''}
  }
  sync()
  return sync
 }
 function draw(state){
  const [t,d,start,count,fc]=state,device=tables[d],at=(i,n)=>tables[i].rows[n][1+t]
  const pv=at(0,0),pcs=signed(at(1,0)),grid=signed(at(3,0)),soc=at(2,0)/10
  document.querySelectorAll('[data-time22]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.time22===t))
  const ok=Number.isInteger(start)&&start>=0&&start<=65535
  const {req,bytes,result,why,valid}=ok?exchange(state,crc16):{req:[],bytes:[],result:'Check offset',why:'Enter a whole register offset from 0 through 65535.',valid:false}
  const line=(a,y)=>a.map((x,i)=>`<text x="${250+(i-(a.length-1)/2)*49}" y="${y}" fill="${i<2?'#ffd478':i>=a.length-2?'#63e4ce':'#edf4ff'}" font-size="19" text-anchor="middle">${hex(x)}</text>`).join('')
  const note=(s,y)=>`<text text-anchor="middle" x="250" y="${y}" fill="#a8c0e4" font-size="15">${s}</text>`
  const diagram=note('REQUEST · HEX · '+count+' WORD'+(count===1?'':'S'),27)+line(req,57)+note('REPLY · HEX',95)+(bytes.length?line(bytes,126):note('—',126))+note('UNIT '+device.unit+'   /   FC 0'+fc+'   /   OFFSET '+(ok?start:'—'),163)+`<text x="250" y="203" font-size="${result.length>30?14:19}" text-anchor="middle" fill="${valid?'#61edcd':'#ff9a87'}">${result}</text>`
  document.getElementById('grid22').innerHTML=`<div class="flow22">${[['PV',pv+' W'],['PCS',pcs+' W'],['BMS',soc+'%'],['Grid',grid+' W'],['Sun',at(4,0)+' W/m²']].map(([name,val],i)=>`<div class="${d===i?'lit22':''}">${name}<b>${val}</b></div>`).join('')}</div><small>${t?'Night':'Day'} · independent site log · fictional values</small>`
  document.getElementById('map22').innerHTML=`<b>${device.name} · FC 0${device.fc} · zero-based offsets</b><p>${device.intro}</p>${device.rows.map(([name],i)=>`<div class="${device.base+i>=start&&device.base+i<start+count?'marked22':''}"><code>${device.base+i}</code> ${name}</div>`).join('')}`
  const match=valid&&answer.every((x,i)=>state[i]===x)
  return [diagram,device.name+' · '+result,why+(final&&match&&Number(predicted)!==pv+pcs+grid?' Add all three signed watt readings from the site log.':' Take the scale and meaning from this device’s map.'),match&&(!final||Number(predicted)===pv+pcs+grid)]
 }
 return {name:'Microgrid · '+label,parts:[],html,connect,draw,task,initial,number,hint,
  note:'These are separate fictional, read-only RTU units. The upper log is an independent reference. Corrupting your frame does not change it. The last two bytes are CRC, low byte first. The maps are for this game only.',
  code:'Request   Unit | FC | Offset | Words | CRC\nReply     Unit | FC | Bytes | Data  | CRC\nException Unit | FC + 128 | Code | CRC\n\n'+tables.map(x=>x.unit+' '+x.name+' · FC 0'+x.fc+'\n'+x.rows.map((field,i)=>(x.base+i)+' '+field[0]+' · '+field[4]).join('\n')).join('\n\n')}
}
