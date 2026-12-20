const fs=require('fs')
module.exports=(out,courses)=>{
 const devices=courses.slice(42)
 const references=[
  [['Raspberry Pi OS · Using GPIO in Python','https://www.raspberrypi.com/documentation/computers/os.html']],
  [['Arduino Uno R3','https://docs.arduino.cc/hardware/uno-rev3/'],['Analog input','https://docs.arduino.cc/language-reference/en/functions/analog-io/analogRead/'],['Blink without delay','https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/']],
  [['ST · GPIO on Nucleo','https://wiki.st.com/stm32mcu/wiki/Getting_started_with_GPIO'],['ST · Hardware timers','https://wiki.st.com/stm32mcu/wiki/Getting_started_with_TIM']],
  [['NXP · I²C bus specification UM10204','https://www.nxp.com/docs/en/user-guide/UM10204.pdf']],
  [['Texas Instruments · RS-485 design guide','https://www.ti.com/lit/an/slla272d/slla272d.pdf']],
  [['Modbus application protocol','https://www.modbus.org/file/secure/modbusprotocolspecification.pdf'],['Serial line framing','https://www.modbus.org/file/secure/modbusoverserial.pdf'],['Modbus specifications','https://www.modbus.org/modbus-specifications']],
  [['CompTIA Network+ N10-009 exam objectives','https://assets.ctfassets.net/82ripq7fjls2/113XqW3JHT7AlIU33M63I0/af42da2af7383a38f318bad10aa9afbd/Network_Plus_N10-009_Exam_Objectives.pdf']]
 ]
 const tasks=[
  ['A Linux computer collects readings at a weather station. The input is a button, the decision is whether it is pressed and the output is an indicator.',
   'Press the switch. Compare active high and active low. Which setting makes the light follow the button? Explain why the electrical pin reads high when idle.',
   'Try the final report with an unplugged probe that still has a plausible previous value. What should a dashboard show?'],
  ['A small sketch reads a light sensor and adjusts a display. The input has 1,024 possible codes. The output has 256.',
   'Set the ADC reading to 512. Try each divisor. Which choice maps both 512 to 128 and 1,023 to 255? A successful check at zero alone would miss the mistake.',
   'Open See the board code. Locate the line that samples the input and the line that sends the command. Write the calculation separately and test it with a negative test value.'],
  ['A peripheral counts clock pulses while the main program does other work. The selected timer input is an illustrative 8,000 Hz.',
   'Get a 1,000 Hz counter and then ten updates per second. Explain why register values 7 and 99 mean divide by 8 and 100. Change one register to produce one update per second.',
   'A lamp toggles after each update. How many full light cycles occur in four seconds at ten updates per second? A complete cycle needs two changes.'],
  ['A sensor is close to the controller. The controller selects its seven-bit address, then chooses whether the next data will be read or written.',
   'Choose 0x48 and Read. The header is 0x91, or 145. Count the seven address bits and the direction bit. Compare the ninth bit for a ready and an offline device.',
   'On a combined read, the target can acknowledge the address and the controller can still send a final NACK. Explain who receives each of these bytes.'],
  ['A gateway and a meter share a two-wire half-duplex link. RS-485 describes electrical signaling. Character format and message meaning come from other layers.',
   'Enable both drivers to see contention. Then leave just the gateway enabled. Compare 8N1 and 8E1 before handing the line to the meter.',
   'Keep the formats matched and disable both drivers. Why is a quiet line different from a corrupted message?'],
  ['The energy meter holds two readings. Its manual uses one-based labels and zero-based message offsets. The bus uses unit 7 and read function 03.',
   'Read label 40001, then 40002. Change only the CRC control to damage the reply. Try offset two with an intact CRC and compare an exception with a timeout.',
   'The model sends high register byte first. Multiply the first data byte by 256 and add the second. Divide the result by ten. Explain why that scale comes from this meter manual.'],
  ['A gateway sends readings to a display on another subnet. The address check and name check can fail independently.',
   'Under /26, 192.0.2.12 belongs to the block beginning at .0 and 192.0.2.70 to the one beginning at .64. Restore IP connectivity first, then restore DNS. Compare with /24.',
   'Record the first failed check. Change one thing, verify the result and write down how to reverse the change. The address range is reserved for documentation.']
 ]
 const lines=['# ByteQuest · Signal Lab','','**Seven courses · 230 lessons · 22 hands-on challenges**','','Choose **Courses → Signal Lab** for a visual introduction or **Courses → Hardware & networks** for the coding lessons. The tabs let you start anywhere. Try two tasks at each station and eight extra Modbus challenges. Select **Check setup** to earn 10 XP on the first successful attempt. Reset restores the starting settings. Completion is saved, while switch positions are temporary.','','## First project · From a sensor to a screen','','Imagine a site that needs a temperature display. A sensor can send bytes to a nearby board over I²C. Firmware can decode those bytes and expose the result as a Modbus register. A Raspberry Pi can act as the client on an RS-485 link and present the reading over a network. Arduino and STM32 are two possible controller choices.','','Each tab models a separate part of that system with its own example values. No wiring, device connection or live network is required. The app does not flash firmware or emulate a full processor. The board examples illustrate where a tested calculation fits. A real board needs a suitable SDK, board configuration and hardware validation.','','## How to use the lessons','','1. Predict the example result. Follow the highlighted code before running it.','2. In Practice change the selected input. Predict the new value and compare it with the result.','3. In Mission build the requested function. Use Compare test cases to check its behavior on normal inputs and boundaries.','4. Test the final project in lesson 30, or lesson 50 for Modbus. Use Signal Lab to explain a failure to someone else.','']
 devices.forEach((c,i)=>{
  const [intro,check,project]=tasks[i]
  lines.push('## '+(i+1)+' · '+c.name,'',intro,'','**Try it**  ',check,'','**Explain it**  ',project,'','| Lessons | Topic |','| --- | --- |')
  const groups=[]
  c.lessons.forEach((l,j)=>{
   if(!j||l.group!==c.lessons[j-1].group)groups.push({name:l.group,first:j+1})
   groups.at(-1).last=j+1
  })
  groups.forEach(g=>lines.push('| '+g.first+'–'+g.last+' | '+g.name+' |'))
  lines.push('','**Project · '+c.project+'**  ',c.lessons.at(-1).goal,'')
  if(c.id==='modbus')lines.push(fs.readFileSync('docs/microgrid.md','utf8').replace(/^\uFEFF/,''),'')
  if(c.id==='netplus')lines.push('Independent introductory study for the five CompTIA Network+ N10-009 domains. The lessons sample concepts from each domain. Their distribution is a learning sequence and does not mirror exam weights. Use the official objectives below to plan further study, especially hands-on equipment configuration, wireless planning and operations. This course does not confer a credential.','')
  lines.push('Further reading from '+references[i].map(([name,url])=>'['+name+']('+url+')').join(' · ')+'.','')
 })
 lines.push('## Your test record','','| Station | Expected result | Actual result | One change | Retest result |','| --- | --- | --- | --- | --- |',...devices.map(c=>'| '+c.name+' | | | | |'),'')
 fs.writeFileSync('../outputs/ByteQuest-Signal-Lab.md',lines.join('\n'))
 out.push('','## Signal Lab · Practical guide','',...lines.slice(2))
}
