# ByteQuest · Real-world capstones

In Projects, open 10 field capstones. Choose a client. Build four components, then integrate them into a working program. Test a new case, investigate an incident and write a handover. Passing a component earns 10 XP and a first delivery earns 100 XP. Your Portfolio holds the last accepted build when you start a revision.

The separate practice ZIP includes a Starter and a Reference implementation for each brief. Extract it first. Start in Starter and read README.md. The initial tests are meant to fail. Use Reference after attempting your own implementation. To take your in-game solution home, use Export delivery after acceptance.

# Produce depot monitor

Orchard co-op · Ceres · Python · Simulated client brief

A fruit depot receives noisy probe readings. Staff have been getting warnings from disconnected sensors. Build a Raspberry Pi reporting service that only raises a temperature warning after two consecutive valid hot readings.

Readings are in tenths of a degree Celsius. A reading at 80 means 8 °C. These thresholds are fictional customer settings. A missing or stale sample resets the streak.

## Acceptance criteria

### 1. Calibrate the probe

    adjust(raw, bias)

The probe reads high by bias tenths. Return the corrected code. A negative bias means the probe reads low.

    adjust(82, 2) -> 80
    adjust(76, -4) -> 80
    adjust(0, 0) -> 0
    adjust(-8, 3) -> -11

### 2. Screen a sample

    quality(value, age)

Return 2 if the corrected value is outside −100 to 600 or age is negative. Return 1 for an age above 90 seconds. Return 0 otherwise. Invalid data takes priority.

    quality(82, 90) -> 0
    quality(82, 91) -> 1
    quality(601, 120) -> 2
    quality(-100, 0) -> 0
    quality(-101, 2) -> 2
    quality(600, -1) -> 2

### 3. Track a hot streak

    streak(previous, value, quality_code)

Return 0 on a failed quality check or a value below 80. Otherwise increase previous by 1, capping at 2.

    streak(0, 80, 0) -> 1
    streak(1, 80, 0) -> 2
    streak(2, 110, 0) -> 2
    streak(2, 79, 0) -> 0
    streak(2, 84, 1) -> 0

### 4. Prioritize the operator message

    message(code, hits)

Return invalid for code 2, stale for code 1, alarm for two hits, watch for one hit, or normal. Return lowercase text.

    message(0, 0) -> "normal"
    message(0, 1) -> "watch"
    message(0, 2) -> "alarm"
    message(1, 2) -> "stale"
    message(2, 1) -> "invalid"

### 5. Operate a shift

    report(raw, bias, age, previous)

Connect adjust, quality, streak and message. Return the operator message for this incoming record. previous is the prior streak.

    report(82, 2, 90, 1) -> "alarm"
    report(82, 3, 90, 1) -> "normal"
    report(82, 2, 91, 1) -> "stale"
    report(80, 0, 1, 0) -> "watch"
    report(800, 0, 0, 0) -> "invalid"
    report(77, -3, 4, 2) -> "alarm"

## Run locally

Review the code before running it. Use Python 3 (on Windows, py -3 also works). Run without arguments for the regression suite, or provide one record as space-separated integers in this order.

    raw bias age previous
    
    python3 project.py
    python3 project.py 82 2 90 1

The second run should print alarm. The sample CSV records mirror the integration tests. Add a new record to the source tests to extend the suite. Editing the CSV alone leaves the tests unchanged.

## Batch assignment

The client has sent an intake file. Run the Python 3 adapter from the project folder after compiling the C++ program if applicable. For JavaScript, keep Node.js on your PATH. This executes your local program once per record. Review it first.

    python3 batch.py events.csv report.csv

Open report.csv in a spreadsheet. Review the interpretation column and investigate any mismatches. Make a copy of events.csv and add three realistic records including a boundary case. Keep the input columns in order. Each input must be an integer with up to six digits. Omit the expected column or leave its cells blank for new observations. Run the adapter with the new input and a fresh output filename. It refuses to overwrite existing files. A nonzero exit status indicates rows to review or an execution error.

Each row is an independent snapshot. Supply any prior state explicitly. Domain assumptions still apply. A passing test means the program matched the supplied expectation, including cases that require an operator response.

## Operational review

A broken probe sent the same warm value for ten minutes. What should the display do when its timestamp expires?

Record a test of your own, explain one design decision and document a limitation. Before deployment, validate assumptions with the client and test against representative historical data. This is offline application logic with simulated inputs. It includes no device drivers, transport, persistent storage or live services.

---

# Daylight dimmer

Community library · Paarl · C++ · Simulated client brief

The reading room uses a daylight sensor and an eight-bit lamp command. A sudden change in daylight must not cause an abrupt brightness jump. Write a controller that filters noise, ramps smoothly and handles a failed sensor.

The model samples three ten-bit ADC codes per frame. Duty ranges from 0 to 255. The maintenance team chose 128 for sensor faults. Closing time always switches the lamps off.

## Acceptance criteria

### 1. Validate the input

    valid(intCode)

Return 1 for ADC codes from 0 to 1023 inclusive. Return 0 otherwise.

    valid(0) -> 1
    valid(1023) -> 1
    valid(-1) -> 0
    valid(1024) -> 0

### 2. Reject a single spike

    median(a, b, c)

Return the middle value of three valid readings in any order. Include ties.

    median(100, 1023, 101) -> 101
    median(480, 480, 1) -> 480
    median(99, 8, 60) -> 60
    median(8, 9, 10) -> 9
    median(0, 0, 0) -> 0

### 3. Map daylight to duty

    target(daylight)

Group every four sensor codes into one output step, then invert it so darkness yields 255.

    target(0) -> 255
    target(1023) -> 0
    target(512) -> 127
    target(3) -> 255
    target(4) -> 254

### 4. Limit a brightness change

    ramp(previous, wanted)

Move from previous toward wanted by at most 12 per frame, without overshooting.

    ramp(20, 60) -> 32
    ramp(60, 20) -> 48
    ramp(10, 11) -> 11
    ramp(255, 255) -> 255
    ramp(2, 0) -> 0

### 5. Run the lamp controller

    drive(a, b, c, previous, openFlag)

When openFlag is zero return 0. If any reading is invalid, immediately return 128. Otherwise take the median, calculate target duty and ramp from previous.

    drive(0, 0, 900, 20, 1) -> 32
    drive(1023, 1023, 1, 255, 1) -> 243
    drive(512, 513, 514, 131, 1) -> 127
    drive(-1, 2, 2, 0, 1) -> 128
    drive(-1, 2, 2, 255, 0) -> 0
    drive(300, 0, 1024, 1, 1) -> 128

## Run locally

Review the code before running it. Use a C++17 compiler (use project.exe on Windows). Run without arguments for the regression suite, or provide one record as space-separated integers in this order.

    a b c previous openFlag
    
    g++ -std=c++17 project.cpp -o project
    ./project
    ./project 0 0 900 20 1

The second run should print 32. The sample CSV records mirror the integration tests. Add a new record to the source tests to extend the suite. Editing the CSV alone leaves the tests unchanged.

## Batch assignment

The client has sent an intake file. Run the Python 3 adapter from the project folder after compiling the C++ program if applicable. For JavaScript, keep Node.js on your PATH. This executes your local program once per record. Review it first.

    python3 batch.py events.csv report.csv

Open report.csv in a spreadsheet. Review the interpretation column and investigate any mismatches. Make a copy of events.csv and add three realistic records including a boundary case. Keep the input columns in order. Each input must be an integer with up to six digits. Omit the expected column or leave its cells blank for new observations. Run the adapter with the new input and a fresh output filename. It refuses to overwrite existing files. A nonzero exit status indicates rows to review or an execution error.

Each row is an independent snapshot. Supply any prior state explicitly. Domain assumptions still apply. A passing test means the program matched the supplied expectation, including cases that require an operator response.

## Operational review

An unplugged sensor reports −1 halfway through a ramp. Which rule wins?

Record a test of your own, explain one design decision and document a limitation. Before deployment, validate assumptions with the client and test against representative historical data. This is offline application logic with simulated inputs. It includes no device drivers, transport, persistent storage or live services.

---

# Packing line counter

Packaging team · Gqeberha · C++ · Simulated client brief

A packing line counts cartons using a timer capture. The display occasionally shows impossible speeds at counter wrap. Produce a validated per-minute estimate and distinguish stopped equipment from a missing signal.

The test fixture uses a miniature 256-tick counter with one wrap at most, one pulse per carton and a 100 Hz tick rate. Return whole cartons per minute. The board application owns the timers and passes readings to your functions.

## Acceptance criteria

### 1. Recover elapsed ticks

    elapsed(first, second)

Return the forward distance on an eight-bit timer. Assume fewer than 256 elapsed ticks and valid input codes.

    elapsed(250, 4) -> 10
    elapsed(10, 40) -> 30
    elapsed(255, 0) -> 1
    elapsed(2, 2) -> 0

### 2. Convert ticks to throughput

    perMinute(ticks)

For a 100 Hz clock and one carton per pulse, return the whole number of cartons per minute. Use −1 for zero ticks.

    perMinute(0) -> -1
    perMinute(10) -> 600
    perMinute(30) -> 200
    perMinute(7) -> 857
    perMinute(100) -> 60

### 3. Check that the sample is usable

    fault(first, second, age)

Return −3 for a capture outside 0 to 255 or negative age. Return −2 for age above 2000 ms. Return 0 otherwise. Check range first.

    fault(0, 255, 2000) -> 0
    fault(2, 3, 2001) -> -2
    fault(256, 0, 3000) -> -3
    fault(0, -1, 0) -> -3
    fault(40, 40, -2) -> -3

### 4. Reject implausible rates

    screen(rate)

Return −1 when the rate is negative or above 1200. Otherwise preserve the rate.

    screen(1200) -> 1200
    screen(1201) -> -1
    screen(-1) -> -1
    screen(260) -> 260

### 5. Publish the display value

    display(first, second, age, running)

Return 0 if running is zero. Then return any nonzero fault code. For valid inputs compute elapsed ticks, throughput and the screened rate.

    display(250, 4, 0, 1) -> 600
    display(100, 130, 100, 1) -> 200
    display(0, 1, 10, 1) -> -1
    display(2, 7, 2001, 1) -> -2
    display(-1, 1, 0, 1) -> -3
    display(255, 4, 2000, 1) -> 1200

## Run locally

Review the code before running it. Use a C++17 compiler (use project.exe on Windows). Run without arguments for the regression suite, or provide one record as space-separated integers in this order.

    first second age running
    
    g++ -std=c++17 project.cpp -o project
    ./project
    ./project 250 4 0 1

The second run should print 600. The sample CSV records mirror the integration tests. Add a new record to the source tests to extend the suite. Editing the CSV alone leaves the tests unchanged.

## Batch assignment

The client has sent an intake file. Run the Python 3 adapter from the project folder after compiling the C++ program if applicable. For JavaScript, keep Node.js on your PATH. This executes your local program once per record. Review it first.

    python3 batch.py events.csv report.csv

Open report.csv in a spreadsheet. Review the interpretation column and investigate any mismatches. Make a copy of events.csv and add three realistic records including a boundary case. Keep the input columns in order. Each input must be an integer with up to six digits. Omit the expected column or leave its cells blank for new observations. Run the adapter with the new input and a fresh output filename. It refuses to overwrite existing files. A nonzero exit status indicates rows to review or an execution error.

Each row is an independent snapshot. Supply any prior state explicitly. Domain assumptions still apply. A passing test means the program matched the supplied expectation, including cases that require an operator response.

## Operational review

An operator reports a display spike when the counter changes from 250 to 4. Which test belongs in the regression suite?

Record a test of your own, explain one design decision and document a limitation. Before deployment, validate assumptions with the client and test against representative historical data. This is offline application logic with simulated inputs. It includes no device drivers, transport, persistent storage or live services.

---

# I²C calibration station

Instrument repair desk · Durban · Python · Simulated client brief

A bench technician receives signed readings from a two-byte sensor at address 0x48. A previous decoder reported negative readings as enormous positives. Deliver a decoder that flags bad transfers and applies a signed calibration offset.

The device uses a read header of 145 decimal. Its high byte arrives first. Each count is one hundredth of a degree. The client accepts corrected codes from −4000 through 8500. Error codes lie outside this range.

## Acceptance criteria

### 1. Validate a transfer

    transfer(header, count, ack)

Return 1 only for a read from address 72, exactly two received bytes and address ACK flag 1. Return 0 otherwise.

    transfer(145, 2, 1) -> 1
    transfer(144, 2, 1) -> 0
    transfer(145, 1, 1) -> 0
    transfer(145, 2, 0) -> 0
    transfer(147, 2, 1) -> 0

### 2. Build the raw word

    word(high, low)

Return the high-first unsigned word, or −1 if either byte is outside 0 through 255.

    word(1, 2) -> 258
    word(255, 156) -> 65436
    word(0, 0) -> 0
    word(-1, 0) -> -1
    word(0, 256) -> -1

### 3. Decode two’s complement

    signed(raw)

Convert a valid unsigned sixteen-bit raw word into a signed integer.

    signed(0) -> 0
    signed(32767) -> 32767
    signed(32768) -> -32768
    signed(65436) -> -100
    signed(65535) -> -1

### 4. Apply the certificate offset

    calibrate(value, offset)

Add the signed certificate offset. Return −9002 if the corrected reading falls outside −4000 to 8500 inclusive.

    calibrate(0, -12) -> -12
    calibrate(8499, 1) -> 8500
    calibrate(8500, 2) -> -9002
    calibrate(-4000, 0) -> -4000
    calibrate(-4000, -1) -> -9002

### 5. Process an inspection record

    inspect(header, count, ack, high, low, offset)

Return −9001 for a failed transfer or bad byte. Otherwise decode the word, convert to signed, then calibrate. Preserve the calibration error.

    inspect(145, 2, 1, 255, 156, 4) -> -96
    inspect(145, 2, 1, 9, 196, 0) -> 2500
    inspect(145, 1, 1, 0, 2, 0) -> -9001
    inspect(144, 2, 1, 0, 2, 0) -> -9001
    inspect(145, 2, 1, 128, 0, 0) -> -9002
    inspect(145, 2, 1, 255, 255, 0) -> -1

## Run locally

Review the code before running it. Use Python 3 (on Windows, py -3 also works). Run without arguments for the regression suite, or provide one record as space-separated integers in this order.

    header count ack high low offset
    
    python3 project.py
    python3 project.py 145 2 1 255 156 4

The second run should print -96. The sample CSV records mirror the integration tests. Add a new record to the source tests to extend the suite. Editing the CSV alone leaves the tests unchanged.

## Batch assignment

The client has sent an intake file. Run the Python 3 adapter from the project folder after compiling the C++ program if applicable. For JavaScript, keep Node.js on your PATH. This executes your local program once per record. Review it first.

    python3 batch.py events.csv report.csv

Open report.csv in a spreadsheet. Review the interpretation column and investigate any mismatches. Make a copy of events.csv and add three realistic records including a boundary case. Keep the input columns in order. Each input must be an integer with up to six digits. Omit the expected column or leave its cells blank for new observations. Run the adapter with the new input and a fresh output filename. It refuses to overwrite existing files. A nonzero exit status indicates rows to review or an execution error.

Each row is an independent snapshot. Supply any prior state explicitly. Domain assumptions still apply. A passing test means the program matched the supplied expectation, including cases that require an operator response.

## Operational review

A capture contains FF 9C with a valid read header. Which record should the technician see before calibration?

Record a test of your own, explain one design decision and document a limitation. Before deployment, validate assumptions with the client and test against representative historical data. This is offline application logic with simulated inputs. It includes no device drivers, transport, persistent storage or live services.

---

# Polling time planner

Water usage team · Kimberley · Python · Simulated client brief

A site wants to add meters to a shared half-duplex RS-485 line. Your planner must tell the installer how much time is left in a scan even if one device needs a retry.

Model a successful exchange as two frames, 11 bits per byte, with 5 ms processing and guard time combined. A failed attempt adds one request and a 100 ms wait. Use nonnegative byte counts and milliseconds. Round each frame up separately.

## Acceptance criteria

### 1. Time one frame

    wire(size, baud)

Return whole milliseconds for size bytes at baud bits per second, rounded up. Return −1 for a negative size or a nonpositive rate.

    wire(8, 9600) -> 10
    wire(8, 19200) -> 5
    wire(0, 1200) -> 0
    wire(-1, 1200) -> -1
    wire(2, 0) -> -1

### 2. Reserve turnaround

    exchange(request, reply)

Add both frame times in ms and the 5 ms site allowance.

    exchange(10, 11) -> 26
    exchange(1, 1) -> 7
    exchange(5, 6) -> 16
    exchange(0, 0) -> 5

### 3. Budget a timeout

    retry(request, enabled)

Return the extra cost of one failed attempt if enabled is 1. Otherwise return 0.

    retry(10, 1) -> 110
    retry(10, 0) -> 0
    retry(1, 1) -> 101
    retry(5, 1) -> 105

### 4. Calculate slack

    slack(budget, count, cost, extra)

Subtract count successful exchanges and the single extra cost from the scan budget. A negative answer is the overrun.

    slack(500, 10, 26, 110) -> 130
    slack(200, 10, 26, 0) -> -60
    slack(260, 10, 26, 0) -> 0
    slack(50, 1, 20, 10) -> 20

### 5. Quote the installation

    plan(count, baud, budget, enabled)

Use an 8-byte request and 9-byte reply for every meter. Return the slack in ms. For nonpositive count or baud return the text INVALID.

    plan(10, 9600, 500, 1) -> 130
    plan(10, 9600, 250, 0) -> -10
    plan(5, 19200, 80, 0) -> 0
    plan(0, 9600, 500, 0) -> "INVALID"
    plan(5, 0, 500, 1) -> "INVALID"
    plan(1, 9600, 136, 1) -> 0

## Run locally

Review the code before running it. Use Python 3 (on Windows, py -3 also works). Run without arguments for the regression suite, or provide one record as space-separated integers in this order.

    count baud budget enabled
    
    python3 project.py
    python3 project.py 10 9600 500 1

The second run should print 130. The sample CSV records mirror the integration tests. Add a new record to the source tests to extend the suite. Editing the CSV alone leaves the tests unchanged.

## Batch assignment

The client has sent an intake file. Run the Python 3 adapter from the project folder after compiling the C++ program if applicable. For JavaScript, keep Node.js on your PATH. This executes your local program once per record. Review it first.

    python3 batch.py events.csv report.csv

Open report.csv in a spreadsheet. Review the interpretation column and investigate any mismatches. Make a copy of events.csv and add three realistic records including a boundary case. Keep the input columns in order. Each input must be an integer with up to six digits. Omit the expected column or leave its cells blank for new observations. Run the adapter with the new input and a fresh output filename. It refuses to overwrite existing files. A nonzero exit status indicates rows to review or an execution error.

Each row is an independent snapshot. Supply any prior state explicitly. Domain assumptions still apply. A passing test means the program matched the supplied expectation, including cases that require an operator response.

## Operational review

The planner says a scan fits, but a trace shows three retries during a scan. What belongs in the handover?

Record a test of your own, explain one design decision and document a limitation. Before deployment, validate assumptions with the client and test against representative historical data. This is offline application logic with simulated inputs. It includes no device drivers, transport, persistent storage or live services.

---

# Tenant energy ledger

Workshop collective · Pretoria · Python · Simulated client brief

A property manager imports cumulative watt-hours from a Modbus submeter. A rollover produced a large negative invoice. Turn two snapshots into a transparent usage estimate for review.

The fictional meter supplies high register first, two unsigned 16-bit words. A trusted adapter has checked the frame and meter ID. One interval can use 0 to 50,000 Wh with at most one rollover. Tariff is nonnegative cents per kWh.

## Acceptance criteria

### 1. Reassemble the counter

    counter(high, low)

Return high × 65536 + low. Reject either word outside 0…65535 with −1.

    counter(1, 2) -> 65538
    counter(0, 0) -> 0
    counter(65535, 65535) -> 4294967295
    counter(0, -1) -> -1
    counter(65536, 0) -> -1

### 2. Recover the interval

    delta(before, after)

Return the forward distance between valid counters modulo 2 to the power 32.

    delta(0, 1) -> 1
    delta(20, 20) -> 0
    delta(4294967295, 0) -> 1
    delta(4294967294, 3) -> 5

### 3. Detect discontinuities

    plausible(used)

Return 1 inside the inclusive interval limit, otherwise 0.

    plausible(0) -> 1
    plausible(50000) -> 1
    plausible(50001) -> 0
    plausible(-1) -> 0

### 4. Price without floats

    price(used, tariff)

Return cents for used Wh, rounding half a cent up.

    price(500, 1) -> 1
    price(499, 1) -> 0
    price(1000, 242) -> 242
    price(1250, 250) -> 313

### 5. Produce a statement

    invoice(h0, l0, h1, l1, tariff)

Decode both snapshots. Return BAD for invalid registers or a negative tariff, REVIEW for implausible usage, otherwise return the charge in cents.

    invoice(0, 50, 0, 1050, 242) -> 242
    invoice(1, 65535, 2, 1, 250) -> 1
    invoice(65535, 65534, 0, 3, 200) -> 1
    invoice(1, 50, 0, 0, 200) -> "REVIEW"
    invoice(-1, 0, 0, 0, 1) -> "BAD"
    invoice(0, 0, 0, 50000, 200) -> 10000

## Run locally

Review the code before running it. Use Python 3 (on Windows, py -3 also works). Run without arguments for the regression suite, or provide one record as space-separated integers in this order.

    h0 l0 h1 l1 tariff
    
    python3 project.py
    python3 project.py 0 50 0 1050 242

The second run should print 242. The sample CSV records mirror the integration tests. Add a new record to the source tests to extend the suite. Editing the CSV alone leaves the tests unchanged.

## Batch assignment

The client has sent an intake file. Run the Python 3 adapter from the project folder after compiling the C++ program if applicable. For JavaScript, keep Node.js on your PATH. This executes your local program once per record. Review it first.

    python3 batch.py events.csv report.csv

Open report.csv in a spreadsheet. Review the interpretation column and investigate any mismatches. Make a copy of events.csv and add three realistic records including a boundary case. Keep the input columns in order. Each input must be an integer with up to six digits. Omit the expected column or leave its cells blank for new observations. Run the adapter with the new input and a fresh output filename. It refuses to overwrite existing files. A nonzero exit status indicates rows to review or an execution error.

Each row is an independent snapshot. Supply any prior state explicitly. Domain assumptions still apply. A passing test means the program matched the supplied expectation, including cases that require an operator response.

## Operational review

The meter was replaced between snapshots. A small wrap looks plausible. What should the operator do?

Record a test of your own, explain one design decision and document a limitation. Before deployment, validate assumptions with the client and test against representative historical data. This is offline application logic with simulated inputs. It includes no device drivers, transport, persistent storage or live services.

---

# Branch office rollout

Study centre · Soweto · Python · Simulated client brief

A new study centre needs a classroom subnet. Check the address plan before sign-off and triage connection reports from the local support team.

All addresses share the same first three octets. Inputs use only the last octet. Plan a conventional /24 through /30 IPv4 subnet with one gateway and one address per client. Observations are offline flags, 1 for success and 0 for failure.

## Acceptance criteria

### 1. Count addresses

    block(prefix)

Return the total number of addresses including network and broadcast. Reject unsupported prefixes with 0.

    block(24) -> 256
    block(26) -> 64
    block(30) -> 4
    block(31) -> 0
    block(23) -> 0

### 2. Verify the boundary

    aligned(base, size)

Return 1 for a base between 0 and 255 that is a multiple of a positive block size. Otherwise return 0.

    aligned(64, 64) -> 1
    aligned(32, 64) -> 0
    aligned(256, 4) -> 0
    aligned(0, 0) -> 0
    aligned(0, 256) -> 1

### 3. Allow room for infrastructure

    fits(clients, size)

After reserving network, broadcast and one gateway, return 1 if the nonnegative client count fits. Otherwise return 0.

    fits(1, 4) -> 1
    fits(2, 4) -> 0
    fits(61, 64) -> 1
    fits(62, 64) -> 0
    fits(-1, 16) -> 0

### 4. Prioritise a service check

    triage(lease, route, lookup)

Return the first failed check in order as text DHCP, ROUTE or DNS. Return READY if all three succeeded.

    triage(0, 0, 0) -> "DHCP"
    triage(1, 0, 0) -> "ROUTE"
    triage(1, 1, 0) -> "DNS"
    triage(1, 1, 1) -> "READY"

### 5. Sign off a classroom

    rollout(base, prefix, clients, lease, route, lookup)

Return PLAN for an unsupported or misaligned block. Return SPACE if clients do not fit. Otherwise report the service check result.

    rollout(64, 26, 61, 1, 1, 1) -> "READY"
    rollout(32, 26, 1, 0, 0, 0) -> "PLAN"
    rollout(0, 24, 254, 0, 0, 0) -> "SPACE"
    rollout(0, 30, 1, 0, 0, 0) -> "DHCP"
    rollout(128, 25, 20, 1, 0, 1) -> "ROUTE"
    rollout(252, 30, 1, 1, 1, 0) -> "DNS"

## Run locally

Review the code before running it. Use Python 3 (on Windows, py -3 also works). Run without arguments for the regression suite, or provide one record as space-separated integers in this order.

    base prefix clients lease route lookup
    
    python3 project.py
    python3 project.py 64 26 61 1 1 1

The second run should print READY. The sample CSV records mirror the integration tests. Add a new record to the source tests to extend the suite. Editing the CSV alone leaves the tests unchanged.

## Batch assignment

The client has sent an intake file. Run the Python 3 adapter from the project folder after compiling the C++ program if applicable. For JavaScript, keep Node.js on your PATH. This executes your local program once per record. Review it first.

    python3 batch.py events.csv report.csv

Open report.csv in a spreadsheet. Review the interpretation column and investigate any mismatches. Make a copy of events.csv and add three realistic records including a boundary case. Keep the input columns in order. Each input must be an integer with up to six digits. Omit the expected column or leave its cells blank for new observations. Run the adapter with the new input and a fresh output filename. It refuses to overwrite existing files. A nonzero exit status indicates rows to review or an execution error.

Each row is an independent snapshot. Supply any prior state explicitly. Domain assumptions still apply. A passing test means the program matched the supplied expectation, including cases that require an operator response.

## Operational review

A learner can reach the service by address. The name lookup test fails. What do you check first?

Record a test of your own, explain one design decision and document a limitation. Before deployment, validate assumptions with the client and test against representative historical data. This is offline application logic with simulated inputs. It includes no device drivers, transport, persistent storage or live services.

---

# Offline meter gateway

Facilities desk · Bloemfontein · Python · Simulated client brief

A Raspberry Pi forwards meter updates to a dashboard. During outages it duplicates readings and loses updates. Build the decision logic for one meter stream, including the action to take when the local queue fills.

Work with parsed RTU records. The adapter reports checksum status and address. The collector adds an 8-bit sequence, increasing by one with wrap. Assume gaps under 128 events. Queue capacity is 20 and only a delivery acknowledgement or durable enqueue advances the saved sequence.

## Acceptance criteria

### 1. Check provenance

    trusted(address, crc_ok)

Accept only meter address 7 and a checksum flag of 1. Return 1 for accepted or 0 otherwise.

    trusted(7, 1) -> 1
    trusted(7, 0) -> 0
    trusted(6, 1) -> 0
    trusted(0, 0) -> 0

### 2. Compare sequence numbers

    newer(last, seq)

For counters in 0…255, return 1 for a forward distance of 1…127 modulo 256. Return 0 for duplicate, old, ambiguous or invalid counters.

    newer(255, 0) -> 1
    newer(1, 1) -> 0
    newer(10, 9) -> 0
    newer(0, 127) -> 1
    newer(0, 128) -> 0
    newer(-1, 0) -> 0

### 3. Check freshness

    fresh(age)

Return 1 when age in seconds is between 0 and 60 inclusive, otherwise 0.

    fresh(0) -> 1
    fresh(-1) -> 0
    fresh(60) -> 1
    fresh(61) -> 0

### 4. Protect queued events

    action(online, depth)

Return HOLD for a full or invalid queue, SEND for online with depth zero and QUEUE otherwise.

    action(1, 0) -> "SEND"
    action(0, 0) -> "QUEUE"
    action(1, 19) -> "QUEUE"
    action(0, 20) -> "HOLD"
    action(1, -1) -> "HOLD"

### 5. Route a reading

    route(address, crc_ok, last, seq, age, online, depth)

In order return REJECT for untrusted input, SKIP for a non-new sequence, STALE for a failed age check, or the queue action.

    route(7, 1, 255, 0, 60, 1, 0) -> "SEND"
    route(7, 1, 1, 2, 1, 0, 0) -> "QUEUE"
    route(7, 1, 1, 2, 61, 0, 20) -> "STALE"
    route(7, 0, 1, 1, 10, 1, 0) -> "REJECT"
    route(7, 1, 1, 1, 1, 0, 0) -> "SKIP"
    route(7, 1, 2, 3, 1, 1, 20) -> "HOLD"

## Run locally

Review the code before running it. Use Python 3 (on Windows, py -3 also works). Run without arguments for the regression suite, or provide one record as space-separated integers in this order.

    address crc_ok last seq age online depth
    
    python3 project.py
    python3 project.py 7 1 255 0 60 1 0

The second run should print SEND. The sample CSV records mirror the integration tests. Add a new record to the source tests to extend the suite. Editing the CSV alone leaves the tests unchanged.

## Batch assignment

The client has sent an intake file. Run the Python 3 adapter from the project folder after compiling the C++ program if applicable. For JavaScript, keep Node.js on your PATH. This executes your local program once per record. Review it first.

    python3 batch.py events.csv report.csv

Open report.csv in a spreadsheet. Review the interpretation column and investigate any mismatches. Make a copy of events.csv and add three realistic records including a boundary case. Keep the input columns in order. Each input must be an integer with up to six digits. Omit the expected column or leave its cells blank for new observations. Run the adapter with the new input and a fresh output filename. It refuses to overwrite existing files. A nonzero exit status indicates rows to review or an execution error.

Each row is an independent snapshot. Supply any prior state explicitly. Domain assumptions still apply. A passing test means the program matched the supplied expectation, including cases that require an operator response.

## Operational review

The link returns with 18 queued events. A new record arrives. How do you keep the history in order?

Record a test of your own, explain one design decision and document a limitation. Before deployment, validate assumptions with the client and test against representative historical data. This is offline application logic with simulated inputs. It includes no device drivers, transport, persistent storage or live services.

---

# Click and collect checkout

Stationery shop · Cape Town · JavaScript · Simulated client brief

Two tills have sold the same reserved stock. Deliver a quote function for the checkout API that accounts for reservations, bulk discounts and collection fees.

One product per order. Use integer cents, nonnegative inventory and reservations, unit prices up to 100,000 cents, and quantities up to 999. Stock is a snapshot. This function never commits an order.

## Acceptance criteria

### 1. Count sellable stock

    available(stock, reserved)

Return stock minus reservations with a floor of zero.

    available(10, 3) -> 7
    available(0, 1) -> 0
    available(4, 4) -> 0
    available(12, 0) -> 12

### 2. Validate a request

    valid(qty, cents)

Return 1 if qty is 1…999 and cents is 1…100000, otherwise 0. Inputs are integers.

    valid(1, 1) -> 1
    valid(999, 100000) -> 1
    valid(0, 20) -> 0
    valid(1000, 2) -> 0
    valid(1, 0) -> 0

### 3. Apply bulk pricing

    net(qty, cents)

For 10 or more units charge 90% of the line total. Round down once to whole cents. Otherwise charge full price.

    net(9, 101) -> 909
    net(10, 101) -> 909
    net(11, 101) -> 999
    net(1, 10) -> 10

### 4. Price collection

    fee(subtotal, locker)

Charge 500 cents if locker equals 1 and the discounted subtotal is below 5000 cents. Otherwise charge zero.

    fee(4999, 1) -> 500
    fee(5000, 1) -> 0
    fee(20, 0) -> 0
    fee(5001, 1) -> 0

### 5. Return the quote

    quote(stock, reserved, qty, cents, locker)

Return INVALID for a bad request, SOLD if insufficient stock remains, or the discounted total plus the fee in cents.

    quote(10, 1, 9, 101, 0) -> 909
    quote(10, 1, 10, 101, 1) -> "SOLD"
    quote(10, 0, 10, 500, 1) -> 5000
    quote(0, 2, 0, 100, 1) -> "INVALID"
    quote(1, 0, 1, 5000, 1) -> 5000
    quote(12, 1, 11, 101, 1) -> 1499

## Run locally

Review the code before running it. Use Node.js in a CommonJS folder. Run without arguments for the regression suite, or provide one record as space-separated integers in this order.

    stock reserved qty cents locker
    
    node project.js
    node project.js 10 1 9 101 0

The second run should print 909. The sample CSV records mirror the integration tests. Add a new record to the source tests to extend the suite. Editing the CSV alone leaves the tests unchanged.

## Batch assignment

The client has sent an intake file. Run the Python 3 adapter from the project folder after compiling the C++ program if applicable. For JavaScript, keep Node.js on your PATH. This executes your local program once per record. Review it first.

    python3 batch.py events.csv report.csv

Open report.csv in a spreadsheet. Review the interpretation column and investigate any mismatches. Make a copy of events.csv and add three realistic records including a boundary case. Keep the input columns in order. Each input must be an integer with up to six digits. Omit the expected column or leave its cells blank for new observations. Run the adapter with the new input and a fresh output filename. It refuses to overwrite existing files. A nonzero exit status indicates rows to review or an execution error.

Each row is an independent snapshot. Supply any prior state explicitly. Domain assumptions still apply. A passing test means the program matched the supplied expectation, including cases that require an operator response.

## Operational review

Two customers each see one available item. Both quotes succeed. What must happen at purchase?

Record a test of your own, explain one design decision and document a limitation. Before deployment, validate assumptions with the client and test against representative historical data. This is offline application logic with simulated inputs. It includes no device drivers, transport, persistent storage or live services.

---

# Solar yield review

Community centre · Upington · Python · Simulated client brief

The caretaker sees daily energy below the forecast. Build a report that separates missing evidence, inverter limits and sustained underperformance before opening a service ticket.

Use hourly intervals and integer Wh. A separate model provides the uncapped forecast. The inverter cap is in watts, numerically equal to Wh over one hour. All energy fields are nonnegative. A complete hour contains 12 samples.

## Acceptance criteria

### 1. Cap the forecast

    expected(forecast, limit)

Return the smaller of the modelled energy and the one-hour cap.

    expected(600, 500) -> 500
    expected(0, 500) -> 0
    expected(80, 100) -> 80
    expected(100, 100) -> 100

### 2. Check coverage

    usable(samples, target)

Return 1 only for 12 samples and a target of at least 100 Wh, otherwise 0.

    usable(12, 100) -> 1
    usable(11, 100) -> 0
    usable(12, 99) -> 0
    usable(13, 500) -> 0

### 3. Compare delivery

    percent(actual, target)

For a positive target return the achieved percentage rounded down. Allow values over 100.

    percent(79, 100) -> 79
    percent(201, 200) -> 100
    percent(90, 300) -> 30
    percent(120, 100) -> 120

### 4. Prioritise maintenance

    ticket(ratio, prior)

Return OK for a percentage of at least 80. Below 80 return WATCH for the first low hour or CHECK when prior is 1, meaning the previous hour was also valid and low.

    ticket(80, 1) -> "OK"
    ticket(79, 1) -> "CHECK"
    ticket(79, 0) -> "WATCH"
    ticket(110, 0) -> "OK"

### 5. Issue an hourly status

    review(forecast, limit, actual, samples, prior)

Apply the cap. Return GAP for an unusable interval or the maintenance decision for the achieved percentage.

    review(1000, 500, 400, 12, 1) -> "OK"
    review(1000, 500, 399, 12, 1) -> "CHECK"
    review(100, 100, 0, 12, 0) -> "WATCH"
    review(0, 500, 0, 12, 1) -> "GAP"
    review(200, 500, 200, 11, 0) -> "GAP"
    review(300, 99, 90, 12, 0) -> "GAP"

## Run locally

Review the code before running it. Use Python 3 (on Windows, py -3 also works). Run without arguments for the regression suite, or provide one record as space-separated integers in this order.

    forecast limit actual samples prior
    
    python3 project.py
    python3 project.py 1000 500 400 12 1

The second run should print OK. The sample CSV records mirror the integration tests. Add a new record to the source tests to extend the suite. Editing the CSV alone leaves the tests unchanged.

## Batch assignment

The client has sent an intake file. Run the Python 3 adapter from the project folder after compiling the C++ program if applicable. For JavaScript, keep Node.js on your PATH. This executes your local program once per record. Review it first.

    python3 batch.py events.csv report.csv

Open report.csv in a spreadsheet. Review the interpretation column and investigate any mismatches. Make a copy of events.csv and add three realistic records including a boundary case. Keep the input columns in order. Each input must be an integer with up to six digits. Omit the expected column or leave its cells blank for new observations. Run the adapter with the new input and a fresh output filename. It refuses to overwrite existing files. A nonzero exit status indicates rows to review or an execution error.

Each row is an independent snapshot. Supply any prior state explicitly. Domain assumptions still apply. A passing test means the program matched the supplied expectation, including cases that require an operator response.

## Operational review

A new tree shades one panel each afternoon. The dashboard repeatedly flags that hour. What would you send to the analyst?

Record a test of your own, explain one design decision and document a limitation. Before deployment, validate assumptions with the client and test against representative historical data. This is offline application logic with simulated inputs. It includes no device drivers, transport, persistent storage or live services.
