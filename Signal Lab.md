# ByteQuest · Signal Lab

**Seven courses · 230 lessons · 22 hands-on challenges**

Choose **Courses → Signal Lab** for a visual introduction or **Courses → Hardware & networks** for the coding lessons. The tabs let you start anywhere. Try two tasks at each station and eight extra Modbus challenges. Select **Check setup** to earn 10 XP on the first successful attempt. Reset restores the starting settings. Completion is saved, while switch positions are temporary.

## First project · From a sensor to a screen

Imagine a site that needs a temperature display. A sensor can send bytes to a nearby board over I²C. Firmware can decode those bytes and expose the result as a Modbus register. A Raspberry Pi can act as the client on an RS-485 link and present the reading over a network. Arduino and STM32 are two possible controller choices.

Each tab models a separate part of that system with its own example values. No wiring, device connection or live network is required. The app does not flash firmware or emulate a full processor. The board examples illustrate where a tested calculation fits. A real board needs a suitable SDK, board configuration and hardware validation.

## How to use the lessons

1. Predict the example result. Follow the highlighted code before running it.
2. In Practice change the selected input. Predict the new value and compare it with the result.
3. In Mission build the requested function. Use Compare test cases to check its behavior on normal inputs and boundaries.
4. Test the final project in lesson 30, or lesson 50 for Modbus. Use Signal Lab to explain a failure to someone else.

## 1 · Raspberry Pi

A Linux computer collects readings at a weather station. The input is a button, the decision is whether it is pressed and the output is an indicator.

**Try it**  
Press the switch. Compare active high and active low. Which setting makes the light follow the button? Explain why the electrical pin reads high when idle.

**Explain it**  
Try the final report with an unplugged probe that still has a plausible previous value. What should a dashboard show?

| Lessons | Topic |
| --- | --- |
| 1–5 | A computer that senses |
| 6–10 | Scheduling with Python |
| 11–15 | Make readings meaningful |
| 16–20 | Logs that survive mistakes |
| 21–25 | Publish from the edge |
| 26–30 | Reliable services |

**Project · Pi weather gateway**  
Return offline when disconnected, invalid outside −10 to 60, stale above age 5, warm from 30, otherwise normal. Use that priority.

Further reading from [Raspberry Pi OS · Using GPIO in Python](https://www.raspberrypi.com/documentation/computers/os.html).

## 2 · Arduino

A small sketch reads a light sensor and adjusts a display. The input has 1,024 possible codes. The output has 256.

**Try it**  
Set the ADC reading to 512. Try each divisor. Which choice maps both 512 to 128 and 1,023 to 255? A successful check at zero alone would miss the mistake.

**Explain it**  
Open See the board code. Locate the line that samples the input and the line that sends the command. Write the calculation separately and test it with a negative test value.

| Lessons | Topic |
| --- | --- |
| 1–5 | Meet the Uno R3 |
| 6–10 | Time without delay |
| 11–15 | Analog inputs |
| 16–20 | PWM and displays |
| 21–25 | Serial reporting |
| 26–30 | Build a small instrument |

**Project · Light meter**  
Return a ten-bit reading divided by four when enabled is 1. Return zero for disabled or invalid inputs.

Further reading from [Arduino Uno R3](https://docs.arduino.cc/hardware/uno-rev3/) · [Analog input](https://docs.arduino.cc/language-reference/en/functions/analog-io/analogRead/) · [Blink without delay](https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/).

## 3 · STM32

A peripheral counts clock pulses while the main program does other work. The selected timer input is an illustrative 8,000 Hz.

**Try it**  
Get a 1,000 Hz counter and then ten updates per second. Explain why register values 7 and 99 mean divide by 8 and 100. Change one register to produce one update per second.

**Explain it**  
A lamp toggles after each update. How many full light cycles occur in four seconds at ten updates per second? A complete cycle needs two changes.

| Lessons | Topic |
| --- | --- |
| 1–5 | Inside a microcontroller |
| 6–10 | Clocks and timer registers |
| 11–15 | PWM and input capture |
| 16–20 | Analog conversion |
| 21–25 | Events and communication |
| 26–30 | Build a telemetry node |

**Project · Timer-driven monitor**  
Return whole samples per second after both divisions, or zero until ready is 1.

Further reading from [ST · GPIO on Nucleo](https://wiki.st.com/stm32mcu/wiki/Getting_started_with_GPIO) · [ST · Hardware timers](https://wiki.st.com/stm32mcu/wiki/Getting_started_with_TIM).

## 4 · I²C

A sensor is close to the controller. The controller selects its seven-bit address, then chooses whether the next data will be read or written.

**Try it**  
Choose 0x48 and Read. The header is 0x91, or 145. Count the seven address bits and the direction bit. Compare the ninth bit for a ready and an offline device.

**Explain it**  
On a combined read, the target can acknowledge the address and the controller can still send a final NACK. Explain who receives each of these bytes.

| Lessons | Topic |
| --- | --- |
| 1–5 | Two shared lines |
| 6–10 | Address and direction |
| 11–15 | Follow the acknowledgement |
| 16–20 | Talk to a sensor |
| 21–25 | Timing and throughput |
| 26–30 | Diagnose a virtual bus |

**Project · Sensor decoder**  
Return the unsigned word for a two-byte read from address 72. Return −1 for the wrong header or count.

Further reading from [NXP · I²C bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf).

## 5 · RS-485

A gateway and a meter share a two-wire half-duplex link. RS-485 describes electrical signaling. Character format and message meaning come from other layers.

**Try it**  
Enable both drivers to see contention. Then leave just the gateway enabled. Compare 8N1 and 8E1 before handing the line to the meter.

**Explain it**  
Keep the formats matched and disable both drivers. Why is a quiet line different from a corrupted message?

| Lessons | Topic |
| --- | --- |
| 1–5 | What the wires carry |
| 6–10 | Shared cable topology |
| 11–15 | Direction on a two-wire link |
| 16–20 | Serial framing |
| 21–25 | Diagnose a link |
| 26–30 | Plan a polling cycle |

**Project · Shared line supervisor**  
Return conflict for multiple drivers, then format for incompatible settings, then silent for zero received bytes, otherwise data.

Further reading from [Texas Instruments · RS-485 design guide](https://www.ti.com/lit/an/slla272d/slla272d.pdf).

## 6 · Modbus

The energy meter holds two readings. Its manual uses one-based labels and zero-based message offsets. The bus uses unit 7 and read function 03.

**Try it**  
Read label 40001, then 40002. Change only the CRC control to damage the reply. Try offset two with an intact CRC and compare an exception with a timeout.

**Explain it**  
The model sends high register byte first. Multiply the first data byte by 256 and add the second. Divide the result by ten. Explain why that scale comes from this meter manual.

| Lessons | Topic |
| --- | --- |
| 1–5 | Read a device manual |
| 6–10 | Build a read request |
| 11–15 | Decode the reply |
| 16–20 | RTU framing |
| 21–25 | Exceptions and recovery |
| 26–30 | Modbus TCP and reporting |
| 31–34 | PV inverter · sunlight to AC power |
| 35–38 | BESS · the storage converter |
| 39–43 | BMS · battery pack telemetry |
| 44–47 | Site controller and weather station |
| 48–50 | Project · microgrid dashboard |

**Project · Microgrid snapshot**  
Return [load in watts, SOC in percent] from the raw words. Add PV to decoded PCS and grid watts. Return [] when PV is 65535, SOC is outside 0 to 1000 or age is outside 0 to 15 seconds. Recreate both day and night snapshots from Signal Lab.

## Microgrid lab · Modbus lessons 31–50

Open **Courses → Modbus → Microgrid lab**. Use the tabs to investigate eight tasks. Select the device, read function, starting offset and number of words. Change a single setting to see how the request, response and decoded value change. The log above the frame is an independent record for comparison. **Check setup** awards XP once per task. The lesson button opens a Python exercise.

The site is fictional. The two snapshots are independent examples. None of the addresses, scales, status codes, sign conventions or missing-value rules is a manufacturer profile. The simulator makes no equipment connections. All offsets below are decimal, zero-based message addresses. FC 03 reads holding registers and FC 04 reads input registers. Each word contains two bytes. The RTU diagrams show bytes in hexadecimal, with the two CRC bytes at the end, low byte first.

| Unit | Device | Function | Offset | Meaning |
| --- | --- | --- | --- | --- |
| 11 | PV inverter | 04 | 100 | AC output in W, 65535 unavailable |
| 11 | PV inverter | 04 | 101–103 | Tenths of V, hundredths of Hz and operating state |
| 12 | BESS power conversion system (PCS) | 03 | 200 | Signed AC W, negative while charging |
| 12 | PCS | 03 | 201–202 | Total discharged Wh, high word first |
| 13 | Rack battery management system (BMS) | 04 | 300–301 | State of charge and state of health, tenths of a percent |
| 13 | BMS | 04 | 302–303 | Lowest and highest cell voltages, mV |
| 13 | BMS | 04 | 304–305 | Signed tenths of °C with 32768 unavailable, then flags with a service notice at bit 2 |
| 14 | Site energy management system (EMS) | 03 | 400–401 | Signed grid W with import positive, then independent site demand in W |
| 15 | Weather station | 04 | 500–501 | Irradiance in W/m² and quality, 1 means good |

### Follow a reading

At noon, select the PCS and read one holding word at 200. The data bytes FB and 50 mean 251 and 80 in decimal. Multiply 251 by 256 and add 80 to get 64336. The map defines signed 16-bit power. Subtract 65536 to get −1200 W. The storage system is absorbing 1200 W. A different field can use the same bits for a different purpose.

Try a damaged checksum, a timeout and a cached reply. A frame error, an absent reply and a stale sample are three different reasons to withhold a reading. The game adds the age check at the application level. It is not a field in the RTU response.

### Finish the dashboard

The battery energy storage system (BESS) includes both the PCS and the BMS. The PCS reports power flow, while the BMS describes the battery pack. The EMS shows the site as a whole. Use the independent load word at 401 to check your arithmetic.

| Snapshot | PV W | PCS W | Grid W | Local demand W | SOC |
| --- | ---: | ---: | ---: | ---: | ---: |
| Day | 4820 | −1200 | −820 | 2800 | 73.5% |
| Night | 0 | 1650 | 450 | 2100 | 68% |

In lesson 50 write a Python function that accepts the raw PV, PCS, grid and SOC words and the age of the oldest sample. Validate the readings, decode the two signed powers and return the local load and charge percentage as a list. Test the empty, stale and missing cases. Compare a raw word of 65535 in the PV and PCS fields.

For more background see the [Modbus application protocol](https://www.modbus.org/file/secure/modbusprotocolspecification.pdf), [serial line guide](https://www.modbus.org/file/secure/modbusoverserial.pdf) and [US Department of Energy report, Appendix A on BESS components](https://www.energy.gov/sites/default/files/2025-01/BESSIE_supply-chain-battery-report_111124_OPENRELEASE_SJ_1.pdf#page=87).


Further reading from [Modbus application protocol](https://www.modbus.org/file/secure/modbusprotocolspecification.pdf) · [Serial line framing](https://www.modbus.org/file/secure/modbusoverserial.pdf) · [Modbus specifications](https://www.modbus.org/modbus-specifications).

## 7 · Networking · Network+

A gateway sends readings to a display on another subnet. The address check and name check can fail independently.

**Try it**  
Under /26, 192.0.2.12 belongs to the block beginning at .0 and 192.0.2.70 to the one beginning at .64. Restore IP connectivity first, then restore DNS. Compare with /24.

**Explain it**  
Record the first failed check. Change one thing, verify the result and write down how to reverse the change. The address range is reserved for documentation.

| Lessons | Topic |
| --- | --- |
| 1–8 | Networking concepts |
| 9–14 | Network implementation |
| 15–20 | Network operations |
| 21–24 | Network security |
| 25–30 | Network troubleshooting |

**Project · Restore the display**  
Return the first failure in order using link, dhcp, gateway or dns. A 1 means a passed check. Return ok when all four pass.

Independent introductory study for the five CompTIA Network+ N10-009 domains. The lessons sample concepts from each domain. Their distribution is a learning sequence and does not mirror exam weights. Use the official objectives below to plan further study, especially hands-on equipment configuration, wireless planning and operations. This course does not confer a credential.

Further reading from [CompTIA Network+ N10-009 exam objectives](https://assets.ctfassets.net/82ripq7fjls2/113XqW3JHT7AlIU33M63I0/af42da2af7383a38f318bad10aa9afbd/Network_Plus_N10-009_Exam_Objectives.pdf).

## Your test record

| Station | Expected result | Actual result | One change | Retest result |
| --- | --- | --- | --- | --- |
| Raspberry Pi | | | | |
| Arduino | | | | |
| STM32 | | | | |
| I²C | | | | |
| RS-485 | | | | |
| Modbus | | | | |
| Networking · Network+ | | | | |
