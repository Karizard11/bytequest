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
