import material from './devices.json'
export const deviceInfo={
 pi:['Raspberry Pi','Build a Python weather station. Read virtual GPIO, clean sensor data and keep an offline log.','circuit-board','#ff99b5','Pi weather gateway'],
 arduino:['Arduino','Program Uno R3 logic in C++. Read a button and turn analog samples into a responsive PWM display.','cog','#69ebd8','Light meter'],
 stm32:['STM32','Explore Nucleo-style firmware with C++ functions. Calculate timer settings, capture events and process ADC samples.','monitor','#7dbffa','Timer-driven monitor'],
 i2c:['I²C','Trace the I2C clock, data line, addresses, ACK and NACK. Decode a virtual sensor with Python.','workflow','#e4ba77','Sensor decoder'],
 rs485:['RS-485','Model an RS485 differential pair, check line timing and resolve half-duplex conflicts with Python.','waypoints','#c2a2fc','Shared line supervisor'],
 modbus:['Modbus','Use Python to read a meter, a solar inverter, a BESS converter, a battery management system (BMS), a site controller and a weather station. Explore RTU, CRC and Modbus TCP.','gauge','#85ebbc','Microgrid snapshot'],
 netplus:['Networking · Network+','N+ foundations across the five N10-009 domains. Model addressing and diagnose a fictional LAN with Python.','network','#ffa78c','Restore the display']
}
export const deviceCourses=Object.entries(deviceInfo).map(([id,[name,desc,icon,color,project]])=>{
 const lessons=material[id]
 const cpp=lessons[0].at(-1).lang==='C++'
 return [id,name,desc,icon,color,add=>lessons.forEach(args=>add(...args)),'Open Signal Lab first or start with '+(cpp?'C++':'Python')+' functions',project]
})
export const deviceGuide=Object.fromEntries(Object.keys(deviceInfo).map(id=>[id,
 'Use Signal Lab to explore the hardware or network model without code. The editor runs '+(['arduino','stm32'].includes(id)?'a limited desktop C++ subset. Write an integer function using if and return. Board SDK calls are shown separately as examples.':'a small Python program on supplied values. Inputs stand in for physical readings or network observations.')+' In Mission, use Compare test cases to see how your target differs from the example. Nothing connects to a board or a live network.'+(id==='netplus'?' This is independent introductory study for the five N10-009 domains. It does not cover every exam objective.':'')]))

