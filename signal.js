import {energyModel,energyJobs} from './energy'
import {deviceInfo} from './devices'
const ids=Object.keys(deviceInfo),$=id=>document.getElementById(id)
const mint='#58e6c2',gold='#ffd57b',rose='#ff907e',faint='#8093b5'
const hex=n=>n.toString(16).toUpperCase().padStart(2,'0')
const binary=n=>n.toString(2).padStart(8,'0')
const escapeCode=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const text=(x,y,s,color='#d1dff9',size=15)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle">${s}</text>`
function trace(label,values,y,color=mint){
 const w=400/values.length
 return text(42,y+6,label,color,14)+`<path d="${values.map((v,i)=>(i?'V':'M76 ')+(y+(v?-12:12))+'h'+w).join(' ')}" stroke="${color}" stroke-width="2.5" fill="none" stroke-linejoin="round"/>`
}
function node(x,label,sub,active){
 const color=active===null?faint:active?mint:rose
 return `<g transform="translate(${x},0)"><rect x="-68" y="24" width="136" height="91" rx="12" fill="#17263d" stroke="${color}"/><circle cx="0" cy="47" r="8" fill="${color}" class="glow17"/>${text(0,76,label,'white',16)}${text(0,99,sub,color,14)}</g>`
}
function chain(nodes,tail){
 return '<path d="M74 69H426" stroke="#55799b" stroke-width="3" stroke-dasharray="6 4"/>'+nodes.map((x,i)=>node(80+170*i,...x)).join('')+tail
}
function crc16(bytes){
 let crc=65535
 for(const byte of bytes){
  crc^=byte
  for(let n=0;n<8;n++)crc=crc&1?(crc>>>1)^0xa001:crc>>>1
 }
 return [crc&255,crc>>>8]
}
const row=(label,...values)=>[label,values]
const introductions={
 pi:'A GPIO pin is a connection that software reads or controls. The upper trace is the input pin. The lower one shows the lamp. High means 1 and low means 0.',
 arduino:'An analog-to-digital converter (ADC) turns a reading into a number. Pulse-width modulation (PWM) changes brightness by adjusting how long a pin stays high.',
 stm32:'A timer counts clock pulses. The prescaler slows the count. The reload setting decides when the count starts again and generates an update.',
 i2c:'SCL is the clock. Read one SDA data bit during each high clock pulse. Seven bits select a sensor, one selects direction and the ninth reports acknowledgement (ACK).',
 rs485:'A driver sends a signal. A listener receives it. These devices share one pair of wires, so they take turns. 8E1 means eight data bits, even parity and one stop bit.',
 modbus:'A client requests a numbered value from a meter. FC 03 means read holding registers. A cyclic redundancy check (CRC) lets the receiver detect a damaged reply.',
 netplus:'A subnet groups nearby addresses. A gateway connects different subnets. DNS looks up a name to find an IP address. The display needs both the route and the lookup.'
}
const labs={
 pi:{
  name:'A button that lights a lamp',parts:[row('Switch','Released','Pressed'),row('Logic','Active high','Active low')],
  jobs:[
   ['Use a pull-up switch. Make the lamp light when the button is pressed.',[0,0],3,'A pull-up holds an idle input high. Pressing connects the input to the low state.'],
   ['Release the button and turn the lamp off without changing the active-low design.',[1,1],4,'Check which pin level the idle switch produces.']
  ],
  draw([push,invert],j){
   const level=1-push,lit=invert?!level:!!level
   return [chain([['Switch',push?'pressed':'released',null],['GPIO 2',level?'HIGH · 1':'LOW · 0',!!level],['GPIO 17',lit?'LED on':'LED off',lit]],trace('PIN',[1,1,level,level,level,level],154,gold)+trace('LED',[1-invert,1-invert,lit,lit,lit,lit],200)),
    `GPIO 2 = ${level}   →   pressed = ${lit?'True':'False'}   →   LED ${lit?'ON':'OFF'}`,
    invert?'The program interprets a low pin as a press. The logical button state now matches the physical switch.':'The program treats a high level as a press. That reverses this pull-up switch.',
    invert&&push===1-j]
  },
  note:'Raspberry Pi OS · Python / GPIO Zero. Button uses a pull-up by default. The library gives your program the logical pressed state. The diagram models logic only.',
  code:'from gpiozero import Button, LED\nfrom signal import pause\n\nbutton = Button(2, pull_up=True)\nlamp = LED(17)\nbutton.when_pressed = lamp.on\nbutton.when_released = lamp.off\nlamp.value = button.is_pressed\npause()'
 },
 arduino:{
  name:'Turn a reading into brightness',parts:[row('ADC reading','0','256','512','1023'),row('Scale','÷ 2','÷ 4','÷ 8')],
  jobs:[
   ['With a reading of 512, produce a PWM command of 128.',[1,0],16,'A ten-bit ADC has four times as many codes as an eight-bit output.'],
   ['Use the same scale to reach full brightness at the top of the sensor range.',[0,2],17,'Find a command of exactly 255 without clipping.']
  ],
  draw([r,d],j){
   const raw=[0,256,512,1023][r],div=[2,4,8][d],pwm=Math.floor(raw/div),valid=pwm<=255
   const bars=Array.from({length:16},(_,i)=>`<rect x="${18+i*29}" y="58" width="23" height="42" rx="4" fill="${!valid?rose:i<Math.round(pwm/255*16)?gold:'#263957'}"/>`).join('')
   return [text(250,32,'UNO R3   /   A0  →  PWM 9',gold,17)+bars+text(250,133,valid?Math.round(pwm/255*100)+'% duty':'Command outside range',valid?mint:rose,18)+(valid?trace('PWM',Array.from({length:64},(_,i)=>i%16<Math.round(16*pwm/255)),185):text(250,187,'Choose a larger divisor',rose)),
    `analogRead(A0) = ${raw}    →    ${raw} / ${div} = ${pwm}`,
    !valid?'The value exceeds the supported command range. Reject it before calling the output driver.':'The yellow bar shows the output duty. The digital pin alternates between high and low for intermediate commands. The trace rounds to 16 time slots.',
    raw===(j?1023:512)&&pwm===(j?255:128)]
  },
  note:'Arduino Uno R3 · C++ sketch. setup runs once. loop repeatedly samples A0 and sends a duty command to a PWM-capable pin. The desktop C++ exercise checks the math separately.',
  code:'const int sensor = A0;\nconst int lamp = 9;\n\nvoid setup() {\n  pinMode(lamp, OUTPUT);\n}\n\nvoid loop() {\n  int raw = analogRead(sensor);\n  analogWrite(lamp, raw / 4);\n}'
 },
 stm32:{
  name:'Set the timer update rate',parts:[row('Prescaler · PSC','0','3','7'),row('Reload · ARR','9','99','999')],
  jobs:[
   ['Divide the 8 kHz input into a 1 kHz counter, then generate ten updates per second.',[0,0],10,'The divider is one more than the prescaler. A 100-tick period counts from zero to 99.'],
   ['Keep a 1 kHz counter and make exactly one update per second.',[1,1],9,'A 1 kHz counter needs one thousand ticks for a full second.']
  ],
  draw([p,r],j){
   const prescale=[1,4,8][p],length=[10,100,1000][r],ticks=8000/prescale,hz=ticks/length
   return [chain([['Timer in','8000 Hz',null],['Counter',ticks+' Hz',ticks===1000],['Update',hz+' Hz',hz===(j?1:10)]],text(250,159,'One period · '+length+' counter ticks',gold,17)+text(250,201,'0   →   1   →   …   →   '+(length-1)+'   →   0',mint,18)),
    `8000 / (${prescale-1} + 1) / (${length-1} + 1) = ${hz} Hz`,
    'The timer counts through zero. Toggling a light on every update would produce '+(hz/2)+' full blink cycles per second.',
    ticks===1000&&hz===(j?1:10)]
  },
  note:'STM32Cube HAL · illustrative application fragment. A generated project must initialize the selected TIM2, clock, interrupt and GPIO before use. The 8 kHz input here is a teaching value. Check the actual timer clock in the board project.',
  code:'// After timer and pin initialization\nHAL_TIM_Base_Start_IT(&htim2);\n\n// In the timer callback section\nvoid HAL_TIM_PeriodElapsedCallback(TIM_HandleTypeDef *htim) {\n  if (htim->Instance == TIM2) {\n    HAL_GPIO_TogglePin(LD2_GPIO_Port, LD2_Pin);\n  }\n}'
 },
 i2c:{
  name:'Decode the ninth clock',parts:[row('7-bit address','0x47','0x48','0x49'),row('Direction','Write','Read'),row('Sensor','Offline','Ready')],
  jobs:[
   ['Ask the ready sensor at 0x48 for data. Get an ACK for a read header.',[0,0,1],8,'The read bit is one. The sensor pulls SDA low on the ninth clock if its address matches.'],
   ['Select the same ready sensor for a register write. Check the last bit before ACK.',[1,1,0],7,'Clear only the read bit. The write header should be even.']
  ],
  draw([a,d,s],j){
   const address=71+a,header=address*2+d,ack=s&&a===1,bits=[...binary(header)].map(Number).concat(ack?0:1)
   const wave=trace('SCL',bits.flatMap(()=>[0,1,1,0]),90,gold)+trace('SDA',bits,150)
   return [text(231,29,'7 address bits','#94adcb',15)+text(409,29,'R/W',gold,14)+text(454,29,'ACK',mint,14)+bits.map((v,i)=>text(98+i*400/9,57,v,i===8?(ack?mint:rose):i===7?gold:'white',19)).join('')+wave+text(250,204,'0x'+hex(header)+'   ·   '+(ack?'ACK':'NACK')+'   ·   9 clocks',ack?mint:rose,18),
    `0x${hex(address)} × 2 + ${d} = ${header}    →    ${binary(header)}`,
    !s?'The sensor is offline. No receiver pulled SDA low on the ninth clock.':a!==1?'No target matches this address. The sensor is configured for decimal 72.':'The target acknowledges the address. The '+(d?'target sends data next.':'controller can now send a register pointer.'),
    ack&&d===1-j]
  },
  note:'A combined register read often starts with a write of the register number. A repeated START allows a read without first giving up the bus. This trace shows the two address phases and one example data byte.',
  code:'START   90   ACK   01   ACK\nRESTART 91   ACK   2A   NACK   STOP\n\n90, 91 and 2A are hexadecimal.\nThe final NACK ends the one-byte read.'
 },
 rs485:{
  name:'Hand over a shared pair',parts:[row('Gateway driver','Off','On'),row('Meter driver','Off','On'),row('Meter format','8N1','8E1')],
  jobs:[
   ['The gateway uses 8E1. Let it send a request to the listening meter without a collision.',[1,1,0],12,'Only one driver may speak. Match the two serial formats as well.'],
   ['Hand the pair to the meter for its reply. Keep the gateway listening and match its 8E1 format.',[1,0,1],14,'Free the line before the other endpoint sends a reply.']
  ],
  draw([g,m,format],j){
   const state=g&&m?'Conflict':g?'Request':m?'Reply':'Idle',one=g+m===1
   const x=one?(g?[1,0,1,1,0,0,1,0]:[0,1,0,0,1,0,1,1]):[]
   return [chain([['Gateway',g?'Driving':'Listening',g?one:null],['Pair',state,one?true:g?false:null],['Meter',m?'Driving':'Listening',m?one:null]],one?trace('V+',x,154)+trace('V−',x.map(v=>1-v),202,gold):text(250,173,g?'Two active drivers':'No active driver',g?rose:faint,20)),
    `Gateway · 8E1    ${one?(g?'→':'←'):'—'}    Meter · ${format?'8E1':'8N1'}`,
    !one?(g?'Both transmitters are enabled. Release one to end contention.':'Both transmitters are off. The line is available.'):!format?'There is activity but the parity settings differ. RS-485 carries the signal. The UART must agree on the character format.':'Exactly one driver is enabled. The receiver sees the voltage difference. The sketch shows relative polarity, not measured voltages.',
    format&&one&&m===j]
  },
  note:'Two-wire half-duplex · conceptual sequence. Some adapters control direction automatically. The higher-level protocol determines when a reply is allowed.',
  code:'Gateway       Pair         Meter\nTransmit      request  →   Listen\nRelease       quiet        Listen\nListen        ←  reply     Transmit\nListen        quiet        Release'
 },
 modbus:{
  name:'Read a virtual energy meter',parts:[row('Unit','6','7','8'),row('Register offset','0','1','2'),row('Receive CRC','Damaged','Intact')],
  jobs:[
   ['Recover a valid reading of 23.5 °C. The meter is unit 7 and its temperature label is 40001.',[0,1,0],5,'This manual starts holding-register labels at 40001. The data is in tenths.'],
   ['Read the voltage at label 40002 and validate the frame. Expect 230.4 V.',[1,0,0],16,'A second register has offset one. The response includes a two-byte value and two CRC bytes.']
  ],
  draw([u,off,valid],j){
   const unit=u+6,request=[unit,3,0,off,0,1],data=off===0?235:2304
   const reply=off===2?[7,131,2]:[7,3,2,data>>8,data&255]
   const crc=crc16(reply),bytes=[...reply,crc[0],valid?crc[1]:crc[1]^1]
   const packet=(values,y)=>values.map((b,i)=>text(48+56*i,y,hex(b),i<2?gold:i>=values.length-2?mint:'white',20)).join('')
   const status=u!==1?'TIMEOUT':!valid?'CRC ERROR':off===2?'EXCEPTION 02':off?'230.4 V':'23.5 °C'
   return [text(250,28,'Request   ·   FC 03   ·   one register')+packet([...request,...crc16(request)],65)+text(250,110,'Reply   ·   hexadecimal')+(u===1?packet(bytes,146):text(250,146,'No reply',faint))+text(250,202,status,u===1&&valid&&off<2?mint:rose,23),
    `Unit ${unit}   ·   Label ${40001+off}   ·   Offset ${off}   ·   ${status}`,
    u!==1?'This bus has only unit 7. A timeout means no reply arrived.':!valid?'The last CRC byte was altered. The computed CRC bytes should be '+crc.map(hex).join(' ')+'. Discard the reply.':off===2?'Function 83 hex signals an exception. Code 02 means the meter has no register at this offset.':`High × 256 + low gives ${data}. Divide by 10 using this meter’s scale. The final green pair represents the CRC field.`,
    u===1&&off===j&&valid]
  },
  note:'Read-only Modbus RTU model. Both frames have computed CRC-16 values. The damage control changes the last received byte. The start address is a zero-based offset in this fictional map.',
  code:'Unit 7   ·   holding registers\n40001    offset 0    235 × 0.1 °C\n40002    offset 1   2304 × 0.1 V\n\nRequest fields\nunit | function | offset | quantity | CRC'
 },
 netplus:{
  name:'Restore a dashboard connection',parts:[row('Prefix','/24','/26'),row('Gateway','Absent','Available'),row('DNS','Down','Ready')],
  jobs:[
   ['Keep the /26 plan. Reach the display by IP through the gateway while DNS is down.',[1,0,0],9,'The addresses are in different blocks of 64. An IP address already identifies the destination without a name lookup.'],
   ['Keep /26 and restore the display by name. Check the route before changing DNS.',[0,0,0],27,'Name resolution and a usable IP path must both work.']
  ],
  draw([prefix,gateway,dns],j){
   const path=!prefix||gateway,ok=path&&dns
   return [chain([['Sensor','.12',true],[prefix?'Gateway':'Switch',prefix?(gateway?'route OK':'no route'):'local',path],['Display','.70',path]],text(250,155,prefix?'192.0.2.0/26   →   192.0.2.64/26':'Same network · 192.0.2.0/24',gold,16)+text(250,201,ok?'display.test resolves':'Name access unavailable',ok?mint:rose,17)),
    `By IP · ${path?'OK':'DOWN'}    |    By name · ${ok?'OK':'DOWN'}`,
    !prefix?'Both hosts are local under /24. This changes the assigned network plan.':!gateway?'A /26 puts .12 and .70 in separate subnets. The gateway must route between them.':!dns?'IP delivery works. A failed name lookup now points to DNS in this model.':'Both the route and the name lookup work. Verify the dashboard and document the change.',
    prefix&&gateway&&dns===j]
  },
  note:'A small fictional network. The switch and physical links are working. Each /26 has a gateway interface in this model. The example addresses are for documentation. Network+ study here is introductory and independent.',
  code:'Sensor       192.0.2.12\nDisplay      192.0.2.70\nName         display.test\n\n/26 mask     255.255.255.192\nBlock size   64 addresses'
 }
}

labs.modbus.jobs.push(...energyJobs.map(row=>row.slice(1,5)))
const challengeCount=ids.reduce((n,id)=>n+labs[id].jobs.length,0)
const award=(id,j)=>'signal17_'+id+'_'+j
export function signalLab({courses,v,icon,open,refresh,tone,study,outline}){
 const catalog=Object.fromEntries(courses.map(c=>[c.id,c]))
 const done=id=>labs[id].jobs.filter((_,j)=>v.wins[award(id,j)]).length
 const count=()=>ids.reduce((n,id)=>n+done(id),0)
 const short={pi:'Pi',arduino:'Arduino',stm32:'STM32',i2c:'I²C',rs485:'RS-485',modbus:'Modbus',netplus:'Network+'}
 function show(id=ids.find(k=>done(k)<labs[k].jobs.length)||'pi',j=Math.max(0,labs[id].jobs.findIndex((_,k)=>!v.wins[award(id,k)]))){
  const energy=id==='modbus'&&j>=2
  const lab=energy?{...labs[id],...energyModel(j,crc16)}:labs[id],course=catalog[id],key=award(id,j)
  const meter=id==='modbus',last=j===lab.jobs.length-1
  const switches=lab.jobs.map((_,i)=>`<button data-job17="${i}" aria-pressed="${j===i}">${meter?(['Meter °C','Meter V',...energyJobs.map(x=>x[0])][i]):'Task '+(i+1)}${v.wins[award(id,i)]?' ✓':''}</button>`).join('')
  const [task,initial,number,hint]=lab.jobs[j]
  let state=initial.slice(),pass=false
  const total=()=>count()+' / '+challengeCount+' solved'
  open(`<section class="bench17" style="--accent:${course.color}">
   <div class="overline">${icon('circuit-board')} Signal Lab <span id="total17">${total()}</span></div>
   <div class="tabs17">${ids.map(k=>`<button data-tab17="${k}" aria-pressed="${k===id}">${short[k]}${done(k)===labs[k].jobs.length?' ✓':''}</button>`).join('')}</div>
   <div class="title17"><h2>${lab.name}</h2><button id="outline17" class="link">${icon('book-open')} ${course.name} course</button></div>
   ${meter?'<div class="switch17 maps22">'+switches+'</div>':''}
   <div class="two17"><div>
    ${energy?'<div id="grid22"></div>':''}
    <div class="scope17"><div><i></i> Live model <span>Offline simulation</span></div>
    <svg id="signal17" viewBox="0 0 500 228" role="img" aria-label="Simulated ${course.name} signal"></svg>
    <output id="readout17"></output></div>
    <p id="explain17"  aria-live="polite"></p>
    <details class="review"><summary>How to read this model</summary><p>${energy?'Select the unit, then match the function to its register table. The offset is the first register to read. Each word carries two bytes. Gold marks the unit and function, green marks the checksum.':introductions[id]}</p></details>
    <details class="review"><summary>${ids.indexOf(id)<3?'See the board code':'Read the exchange'}</summary><p>${lab.note}</p><pre>${escapeCode(lab.code)}</pre></details>
   </div><div class="task17">
    <div class="switch17">${meter?'<b>Read a device</b>':switches}<button class="link" id="reset17">Reset</button></div>
    <p>${task}</p>
    ${energy?lab.html+'<div id="map22"></div>':''}
    ${lab.parts.map(([label,values],i)=>`<div class="part17" role="group" aria-label="${label}"><b>${label}</b><div>${values.map((value,k)=>`<button data-part17="${i}" data-val17="${k}">${value}</button>`).join('')}</div></div>`).join('')}
    <div class="switch17"><button class="primary" id="check17">${icon('check')} Check setup</button><button class="link" id="hint17">${icon('lightbulb')} Hint</button></div>
    <div role="status" id="status17"></div>
   </div></div>
   <div class="footer17"><button class="subtle" id="code17">${icon('code-2')} Lesson ${number} · ${course.lessons[number-1].title}</button><button id="next17" class="link">${last?'Next station':'Next task'} ${icon('arrow-right')}</button></div>
  </section>`)
  const controls=[...document.querySelectorAll('[data-part17]')]
  function update(){
   const [svg,summary,explanation,right]=lab.draw(state,j)
   pass=right
   $('signal17').innerHTML=svg
   $('signal17').setAttribute('aria-label',summary)
   $('readout17').textContent=summary
   $('explain17').textContent=explanation
   for(const e of controls)e.setAttribute('aria-pressed',state[+e.dataset.part17]===+e.dataset.val17)
   $('status17').textContent=v.wins[key]?'Completed · Try another setup.':'Change a setting and watch the model.'
   $('status17').className=''
  }
  const sync=energy?lab.connect($('energy22'),state,update):null
  controls.forEach(b=>b.onclick=()=>{state[+b.dataset.part17]=+b.dataset.val17;update()})
  document.querySelectorAll('[data-tab17]').forEach(b=>b.onclick=()=>show(b.dataset.tab17))
  document.querySelectorAll('[data-job17]').forEach(b=>b.onclick=()=>show(id,+b.dataset.job17))
  $('hint17').onclick=()=>{$('status17').textContent=hint;$('status17').className=''}
  $('reset17').onclick=()=>{state.splice(0,state.length,...initial);sync?.();update()}
  $('check17').onclick=()=>{
   const first=pass&&!v.wins[key]
   if(first){
    v.wins[key]=true;refresh()
    $('total17').textContent=total()
    document.querySelector('[data-job17][aria-pressed=true]').textContent+=' ✓'
    if(done(id)===labs[id].jobs.length)document.querySelector('[data-tab17][aria-pressed=true]').textContent+=' ✓'
   }
   tone(pass?780:240)
   $('status17').className=pass?'pass17':'retry17'
   $('status17').textContent=pass?(first?'Setup verified · +10 XP':'Setup verified · Already earned'):'Try again. '+hint
  }
  $('outline17').onclick=()=>outline(course)
  $('code17').onclick=()=>study(course,number-1)
  $('next17').onclick=()=>last?show(ids[(ids.indexOf(id)+1)%ids.length],0):show(id,j+1)
  update()
 }
 function register(add){
  add('signal17','Signal Lab','Electronics and networking · '+challengeCount+' challenges','circuit-board','Games','hardware microcontroller network+ n+ bus i2c stm32',0,()=>show())
  add('signal17/energy','Microgrid · inverter and BESS','Modbus · Signal Lab','zap','Games','PV BMS battery EMS PCS storage solar inverter SOC SOH modbus',3,()=>show('modbus',2))
  ids.forEach(id=>add('signal17/'+id,labs[id].name,deviceInfo[id][0]+' · Signal Lab',deviceInfo[id][2],'Games',id+' '+deviceInfo[id][1],2,()=>show(id)))
 }
 return {show,register,count,total:challengeCount}
}

