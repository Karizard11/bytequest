# ByteQuest · Course capstones

Each of the 49 courses has three projects. Open Projects → Browse course capstones or use the course outline. Choose a brief, build your solution, run the client trial and write your handover. You can run the full trial at any time. An accepted handover earns 100 XP once per project. Your portfolio retains the last delivery while you revise your draft. Tests run automatically. The extra test proposal and design notes are self-assessed.

The standalone ZIP uses course folders with three numbered projects each. Start with Starter. Compare your solution against Reference after an attempt. Read the included README for dependencies and testing instructions. Projects are individual modules, pages, scenes and programs. The game supplies the teaching runtimes. Separate field capstones cover larger multi-component assignments.

| Course | Project 1 | Project 2 | Project 3 |
| --- | --- | --- | --- |
| Python | Returns counter | Volunteer directory | Bus run manifests |
| JavaScript | Calendar clash finder | Release notes feed | Parcel status board |
| HTML | Museum visit request | Library hours board | Trail information page |
| CSS | Responsive product shelf | Invoice totals | Service status notice |
| Frontend | Guest counter | Live outlet finder | Pickup confirmation |
| React | Delivery options | Packing checklist | Walk-in queue |
| Node.js | Shift roster reader | Dispatch event monitor | Document index |
| Backend | Idempotent ticket intake | Product search API | Concurrent booking API |
| SQL | Unassigned roster | Regional utilisation | Longest shifts by zone |
| Database Design | Hangar allocation | Pilot certification register | Expense claim ledger |
| Architecture | Quote service boundary | Data source adapter | Offline catalogue |
| Software Testing | Delivery waiver tests | Stock validation tests | Refund rounding tests |
| C# | Parking garage tariff | Warehouse replenishment | Support response clock |
| C++ | Image buffer alignment | Rolling audio buffer | Batch production simulator |
| Java | Leave balance service | Library overdue statement | Cinema row allocation |
| TypeScript | Shipment labels | Payment states | Maintenance due list |
| Object-Oriented Programming | Pantry withdrawals | Shelf restocking | Auction high bid |
| Data Structures | Helpdesk ticket queue | Packing station undo | Parts bin index |
| Algorithms | Room utilisation sweep | Picking route optimiser | Dispatch pair matching |
| SOLID Principles | Carrier strategies | Policy-driven approvals | Report delivery ports |
| Design Patterns | Invoice state machine | Notification subscriptions | Document snapshots |
| System Design | Queue pressure report | Read cache simulator | Load balancer trace |
| Data Analysis | Meter coverage audit | Store revenue leaderboard | Delivery delay distribution |
| Regular Expressions | Consignment number parser | Log redaction | Bulk tag importer |
| Functional Programming | Loyalty points pipeline | Immutable catalogue | Payment reconciliation |
| Scientific Python | Pump volume integrator | Missing telemetry repair | Bench repeatability |
| Machine Learning | Demand trend forecast | Delivery error scorecard | Fault detection audit |
| Solar Energy · pvlib | Temperature loss estimator | Rack temperature study | Clipping loss report |
| Three.js | Exhibition podium | Transit shelter | Warehouse aisle |
| Blender Python | Workshop bench | Stair study | Open bookcase |
| JavaScript Libraries | Daily trend panel | Grouped stocktake | Price dispersion widget |
| Python · Object design | E-bike charger | Prepaid meal wallet | Room controller |
| Java · Object design | Encapsulated cash account | Locker bank | Tournament personal best |
| JavaScript · Object design | Order quantity limit | Download progress | Local usage quota |
| C# · Object design | Mixer channel | Travel credit pass | Peak demand recorder |
| C++ · Object design | Tank visualiser | Memory arena | Equipment rack |
| Rust | Container loading | Peak memory use | Frame deadline monitor |
| Go | Batch upload windows | Daily request allowance | Job retry budget |
| Lua | Arcade token bank | Quest reward tiers | Inventory variety |
| Ruby | Donation matching | Reminder digest | Timesheet exceptions |
| PHP | Order form totals | Waitlist cleanup | Cart delivery charge |
| Game Design | Combo scoring loop | Checkpoint recovery | Ability cooldown |
| Raspberry Pi | Weather station logger | Visitor counter | Greenhouse fan simulator |
| Arduino | Button debounce timer | LED level gauge | Light sensor smoothing |
| STM32 | Timer period designer | DMA buffer cursor | ADC voltage display |
| I²C | Address conflict register | Sensor command decoder | Transfer completion audit |
| RS-485 | Bus contention trace | Turnaround margin audit | Line occupancy meter |
| Modbus | Meter map translator | Response classifier | Coil status display |
| Networking · Network+ | Port capacity plan | DHCP pool audit | Link service report |

## Returns counter

Python · Brief 1 of 3

A shop needs a till summary from signed line items. Refunds must stay visible for audit.

Return [sales, refunds, net] in cents. Count refunds as positive amounts in the second column. Zero lines have no effect.

### Acceptance

    close_day([60,-30,0,5]) → [65,30,35]
    close_day([]) → [0,0,0]
    close_day([-1]) → [0,1,-1]
    close_day([2,5]) → [7,0,7]
    close_day([1,-1]) → [1,1,0]

### Client follow-up

A refund may refer to yesterday’s sale. How would you reconcile it without changing yesterday’s totals?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Volunteer directory

Python · Brief 2 of 3

A coordinator receives messy signups from several spreadsheets.

Trim surrounding whitespace, convert to lowercase and discard blanks. Return each cleaned name once in first-seen order.

### Acceptance

    directory([" Sam","SAM","Lee "]) → ["sam","lee"]
    directory([]) → []
    directory(["  "]) → []
    directory(["Z","a","z"]) → ["z","a"]
    directory(["Li Li","LI LI"]) → ["li li"]

### Client follow-up

Two volunteers have the same name. Which identifier should distinguish them while catching repeat signups?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Bus run manifests

Python · Brief 3 of 3

A shuttle company needs boarding groups without losing the last few passengers.

Return consecutive lists of at most size riders, preserving duplicates and order. Return [] for a nonpositive size.

### Acceptance

    batches(["A","B","C"], 2) → [["A","B"],["C"]]
    batches([], 2) → []
    batches(["A"], 0) → []
    batches(["A","A"], 1) → [["A"],["A"]]
    batches(["T"], 5) → [["T"]]

### Client follow-up

One group of riders cannot be split. How would you preserve order and report an oversized group?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Calendar clash finder

JavaScript · Brief 1 of 3

Meeting rooms use half-open intervals. Handoffs exactly at an end time are allowed.

Given [start,end] pairs, return the zero-based indices that overlap [from,to). Return [] if from ≥ to. Slots have positive duration.

### Acceptance

    clashes([[1,4],[4,6]], 3, 5) → [0,1]
    clashes([[1,4]], 4, 5) → []
    clashes([], 1, 2) → []
    clashes([[0,9]], 5, 4) → []
    clashes([[2,3],[3,6]], 0, 3) → [0]

### Client follow-up

Bookings now cross midnight. How would you represent endpoints and handle adjacent shifts?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Release notes feed

JavaScript · Brief 2 of 3

A product team wants the latest message per ticket while keeping original ticket order.

Events are [ticket,text] pairs. Return the last text for each ticket in order of first appearance. Empty text replaces old text.

### Acceptance

    feed([[2,"new"],[1,"test"],[2,"done"]]) → ["done","test"]
    feed([]) → []
    feed([[1,"x"],[1,""]]) → [""]
    feed([[2,"a"],[1,"a"]]) → ["a","a"]
    feed([[0,"x"]]) → ["x"]

### Client follow-up

Older messages can arrive late. What additional field would protect the latest revision?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Parcel status board

JavaScript · Brief 3 of 3

The fulfilment team needs one count for every recognised state and a count of bad scans.

Return [pending,sent,other] counts after trimming and lowercasing each string.

### Acceptance

    totals(["pending","Sent","?"]) → [1,1,1]
    totals([]) → [0,0,0]
    totals([" SENT ","sent"]) → [0,2,0]
    totals(["","lost"]) → [0,0,2]
    totals([" PENDING"]) → [1,0,0]

### Client follow-up

A scanner reports an unknown state. How would you let operators inspect it without losing the totals?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Museum visit request

HTML · Brief 1 of 3

The museum wants a visit form that visitors can complete with a keyboard.

Inside main, create a form with h1 “Visit”, labels wrapping required fields “Email” (email, name email) and “Guests” (number, name guests, 1–8), and a submit button “Request”.

### Acceptance

    text('main form h1')==='Visit'
    texts('form label').join('|')==='Email|Guests'
    $('label>input[name=email][type=email][required]')
    $('label>input[name=guests][type=number][min="1"][max="8"][required]')
    text('form button[type=submit]')==='Request'

### Client follow-up

How would you show a failed booking to a screen-reader user without clearing their entries?

### Delivery

Open project.html in a browser.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Library hours board

HTML · Brief 2 of 3

A library needs an hours table with meaningful row and column headers.

Use a table captioned “Hours”, a thead with column headers Day and Open and a tbody with Monday, 09:00 and Saturday, 10:00. Give each day a row header and mark each time with matching datetime.

### Acceptance

    text('table caption')==='Hours'
    texts('thead th[scope=col]').join()==='Day,Open'
    texts('tbody th[scope=row]').join()==='Monday,Saturday'
    texts('tbody td time').join()==='09:00,10:00'
    all('tbody time').every(t=>t.dateTime===t.textContent)

### Client follow-up

Opening times now vary by holiday. How would you preserve clear row and column relationships?

### Delivery

Open project.html in a browser.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Trail information page

HTML · Brief 3 of 3

A park needs a compact itinerary with direct navigation and expandable travel notes.

Link “Itinerary” in nav to #trip. In main, add article id trip, h1 “River walk”, ordered steps “Gate”, “Bridge”, “Camp” and details with summary “Transport” and paragraph “Bus 4”.

### Acceptance

    text('nav a[href="#trip"]')==='Itinerary'
    text('main article#trip h1')==='River walk'
    texts('#trip ol li').join()==='Gate,Bridge,Camp'
    text('#trip details summary')==='Transport'
    text('#trip details p')==='Bus 4'

### Client follow-up

The park adds a second route. Which fragment identifiers and headings must change?

### Delivery

Open project.html in a browser.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Responsive product shelf

CSS · Brief 1 of 3

A store needs equal-width product cards that wrap on small screens.

Make .panel a wrapping flex container with 16px gap. Give every article flex-grow 1, flex-basis 140px and 12px padding.

### Acceptance

    style('.panel','display')==='flex'
    style('.panel','flex-wrap')==='wrap'
    num('.panel','gap')===16
    all('article').every(e=>getComputedStyle(e).flexBasis==='140px'&&getComputedStyle(e).flexGrow==='1'&&getComputedStyle(e).padding==='12px')

### Client follow-up

A product name is 60 characters long. How would you test wrapping at narrow widths?

### Delivery

Open index.html and edit project.css.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Invoice totals

CSS · Brief 2 of 3

The finance desk needs label/value pairs aligned consistently despite different label lengths.

Give .panel a two-column grid, first column 110px and second filling the rest. Add 8px row gap and 16px column gap. Right-align strong and use weight 700.

### Acceptance

    style('.panel','display')==='grid'
    /^110px (?:[\d.]+px|1fr)$/.test(style('.panel','grid-template-columns'))
    num('.panel','row-gap')===8&&num('.panel','column-gap')===16
    style('strong','text-align')==='right'&&num('strong','font-weight')===700

### Client follow-up

Prices now include currency codes. How would you avoid truncation when text is enlarged?

### Delivery

Open index.html and edit project.css.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Service status notice

CSS · Brief 3 of 3

An operations team wants a distinct outage notice alongside normal status text.

Set .panel to 16px padding, 8px radius and a 4px solid left border. Give only .delay text color #8b0000 and weight 700.

### Acceptance

    num('.panel','padding')===16
    num('.panel','border-radius')===8
    num('.panel','border-left-width')===4&&style('.panel','border-left-style')==='solid'
    style('.delay','color')==='rgb(139, 0, 0)'&&num('.delay','font-weight')===700
    style('p','color')!==style('.delay','color')

### Client follow-up

The office prints notices in greyscale. How can visitors recognise a delay without seeing colour?

### Delivery

Open index.html and edit project.css.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Guest counter

Frontend · Brief 1 of 3

A reception desk has room for two visitors.

Use the supplied #plus and #minus buttons. Show the current count in output from 0 to 2. Repeated clicks cannot exceed either boundary.

### Acceptance

    text('output')==='0'
    click('#minus')&&text('output')==='0'
    click('#plus')&&text('output')==='1'
    click('#plus')&&click('#plus')&&text('output')==='2'
    click('#minus')&&text('output')==='1'

### Client follow-up

Two entrances share a counter. What prevents both from admitting the last allowed guest?

### Delivery

Open index.html to run the supplied fixture.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Live outlet finder

Frontend · Brief 2 of 3

Customer support wants a search field that updates while typing.

Read the supplied li names. Show matches in output joined by comma and space. Trim and lowercase queries, match substrings, show “None” if empty results and all names on first load.

### Acceptance

    text('output')==='Bay, Park, Port'
    type('input',' P ')&&text('output')==='Park, Port'
    type('input','q')&&text('output')==='None'
    type('input','')&&text('output')==='Bay, Park, Port'

### Client follow-up

Results now come from a delayed service. How can you stop an older response replacing a newer one?

### Delivery

Open index.html to run the supplied fixture.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Pickup confirmation

Frontend · Brief 3 of 3

A collection desk needs a form that handles repeat submissions without leaving the page.

On submit prevent navigation. Show “Name required” for whitespace. Otherwise put “Ready for ” and the trimmed input in output as plain text, then clear the field.

### Acceptance

    type('input','  ')&&submit()&&text('output')==='Name required'
    type('input',' Sam ')&&submit()&&text('output')==='Ready for Sam'
    $('input').value===''
    type('input','<b>Li</b>')&&submit()&&text('output')==='Ready for <b>Li</b>'

### Client follow-up

Confirmation now waits for a server. How should the form behave on a timeout or a double click?

### Delivery

Open index.html to run the supplied fixture.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Delivery options

React · Brief 1 of 3

A store needs an interactive collection selector.

Render buttons #pickup and #ship. Show “Free” in output initially and on pickup, or “R50” on ship. Repeated selections stay stable. Use useState.

### Acceptance

    source.includes('useState')
    text('output')==='Free'
    click('#ship')&&text('output')==='R50'
    click('#ship')&&text('output')==='R50'
    click('#pickup')&&text('output')==='Free'

### Client follow-up

Delivery prices now vary by suburb. Which state belongs in the parent and which values can you derive?

### Delivery

Use App.jsx in a React application with JSX support.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Packing checklist

React · Brief 2 of 3

Warehouse staff must see how many steps remain.

Render two checkbox inputs #box and #label. In output show the number left to check. Support undo in either order. Use useState.

### Acceptance

    source.includes('useState')
    all('input[type=checkbox]').length===2&&text('output')==='2'
    click('#label')&&text('output')==='1'
    click('#box')&&text('output')==='0'
    click('#label')&&text('output')==='1'

### Client follow-up

A third checkbox is optional. How would you keep the required count accurate?

### Delivery

Use App.jsx in a React application with JSX support.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Walk-in queue

React · Brief 3 of 3

Reception needs a view of the next customer and a way to restart a demo shift.

Start with Jo, Kai, Li. Show only the current name in output. #next advances until “Empty”, #reset restores Jo. Use useState.

### Acceptance

    source.includes('useState')
    text('output')==='Jo'
    click('#next')&&text('output')==='Kai'
    click('#next')&&text('output')==='Li'
    click('#next')&&click('#next')&&text('output')==='Empty'
    click('#reset')&&text('output')==='Jo'

### Client follow-up

New arrivals can join while the queue is moving. How would you preserve the identity of the current customer?

### Delivery

Use App.jsx in a React application with JSX support.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Shift roster reader

Node.js · Brief 1 of 3

A kiosk loads a staff list using Node’s asynchronous file API. The virtual crew.txt contains Jo,Kai and note.txt contains Ready.

Allow only crew.txt and note.txt. Return a promise resolving to comma-separated names as an array, or [] for any other path. Use fs/promises.

### Acceptance

    roster("crew.txt") → ["Jo","Kai"]
    roster("note.txt") → ["Ready"]
    roster("x") → []
    roster("") → []
    roster("old.txt") → []

### Client follow-up

The allowed file disappears during a shift. How would you distinguish that failure from a legitimately empty list?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Dispatch event monitor

Node.js · Brief 2 of 3

A warehouse needs a per-shift count of verified dispatch events.

Use events.EventEmitter. Emit each named event and return [packed,shipped] counts. Other names in the intake are idle or reset and have no effect.

### Acceptance

    monitor(["idle","packed","packed"]) → [2,0]
    monitor([]) → [0,0]
    monitor(["shipped"]) → [0,1]
    monitor(["reset"]) → [0,0]
    monitor(["packed","shipped"]) → [1,1]

### Client follow-up

How would you prevent repeated listener registration when monitoring many shifts?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Document index

Node.js · Brief 3 of 3

A publishing service receives POSIX file paths and must create a flat directory of available PDFs.

Use Node path.basename. Keep filenames ending in .pdf ignoring case. Preserve spelling, input order and repeats. Paths always name files.

### Acceptance

    index(["a/x.pdf","a/d.txt"]) → ["x.pdf"]
    index([]) → []
    index(["Z.PDF"]) → ["Z.PDF"]
    index(["a.pdf/b.txt"]) → []
    index(["x.pdf","f/x.pdf"]) → ["x.pdf","x.pdf"]

### Client follow-up

Two folders contain the same filename. How would you retain enough information to disambiguate documents?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Idempotent ticket intake

Backend · Brief 1 of 3

A flaky connection resends support requests. Each numeric ticket ID should be accepted once.

Return only newly accepted IDs, in arrival order. Ignore duplicates within this batch and IDs previously stored. Do not mutate either array.

### Acceptance

    accept([2], [1,2,1,3]) → [1,3]
    accept([], []) → []
    accept([], [0,0]) → [0]
    accept([1], [1]) → []
    accept([3,4], [5,4,2]) → [5,2]

### Client follow-up

A retry reaches another server. Where would you store accepted IDs and how would you enforce uniqueness?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Product search API

Backend · Brief 2 of 3

A catalogue endpoint needs predictable results across pages of filtered items.

Match case-insensitive substrings, then return [matchCount,pageArray] using zero-based offset and at most limit items. Inputs are nonnegative.

### Acceptance

    page(["red","rose","blue"], "R", 1, 2) → [2,["rose"]]
    page([], "", 0, 2) → [0,[]]
    page(["A"], "", 0, 0) → [1,[]]
    page(["x"], "x", 3, 4) → [1,[]]
    page(["x","X"], "X", 0, 1) → [2,["x"]]

### Client follow-up

New products arrive between page requests. How could a stable cursor avoid skipped results?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Concurrent booking API

Backend · Brief 3 of 3

A reservation service checks a version number before assigning seats.

Return [status,freeAfter]. Invalid requested counts below one give 400. Version conflict gives 409. Insufficient capacity gives 422. Success gives 201. Only success changes availability.

### Acceptance

    reserve(4, 3, 1, 1) → [201,1]
    reserve(4, 0, 2, 1) → [400,4]
    reserve(4, 7, 1, 2) → [409,4]
    reserve(0, 1, 2, 2) → [422,0]
    reserve(4, 4, 0, 0) → [201,0]

### Client follow-up

Two users submit the same version together. Describe an atomic update and the response to the losing request.

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Unassigned roster

SQL · Brief 1 of 3

Operations needs a shortlist of pilots without a single flight.

Return pilot id, name and base name AS base for pilots with no flights. Sort by pilot id. Available tables are bases(id,name), pilots(id,name,base_id,xp,callsign) and flights(id,pilot_id,zone,hours).

### Acceptance

    Match the supplied roster
    Preserve column names and ordering
    Repeat on an expanded dataset with duplicate names and additional flights

### Client follow-up

A second pilot has the same name. Which join key keeps the unassigned list accurate?

### Delivery

In an empty SQLite database run seed.sql then project.sql. For query projects repeat after applying extra.sql. Enable foreign keys for the schema checks.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Regional utilisation

SQL · Brief 2 of 3

Managers need flying hours per base including unused bases.

Return base name AS base, distinct pilot count AS people and total hours AS hours. Include every base and use zero for missing hours. Order by hours descending, then base name. Available tables are bases(id,name), pilots(id,name,base_id,xp,callsign) and flights(id,pilot_id,zone,hours).

### Acceptance

    Match the supplied roster
    Preserve column names and ordering
    Repeat on an expanded dataset with duplicate names and additional flights

### Client follow-up

What happens when a base has pilots but no flights? Explain why the count and hours use different aggregates.

### Delivery

In an empty SQLite database run seed.sql then project.sql. For query projects repeat after applying extra.sql. Enable foreign keys for the schema checks.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Longest shifts by zone

SQL · Brief 3 of 3

Dispatch needs every longest flight in each zone, including ties.

Return zone, flight id and hours for every zone maximum. Sort by zone then id. Available tables are bases(id,name), pilots(id,name,base_id,xp,callsign) and flights(id,pilot_id,zone,hours).

### Acceptance

    Match the supplied roster
    Preserve column names and ordering
    Repeat on an expanded dataset with duplicate names and additional flights

### Client follow-up

Two flights tie in one zone. How would a ranking function retain both winners?

### Delivery

In an empty SQLite database run seed.sql then project.sql. For query projects repeat after applying extra.sql. Enable foreign keys for the schema checks.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Hangar allocation

Database Design · Brief 1 of 3

The airport needs one stored aircraft per bay at each base.

Create records with columns in this order. base references bases.id, bay is 1–12, and serial is globally unique text. A bay cannot be reused on the same base. All columns required. Available tables are bases(id,name), pilots(id,name,base_id,xp,callsign) and flights(id,pilot_id,zone,hours).

### Acceptance

    Accept 1,1,'Q'
    Accept 2,1,'S'
    Reject 1,1,'R'
    Reject 1,2,'S'
    Reject 99,2,'L'
    Reject 1,13,'M'
    Reject 2,0,'V'
    Reject 2,NULL,'Y'
    Accept 2,12,'T'

### Client follow-up

A plane moves between bays. What transaction keeps its registration unique while preserving movement history?

### Delivery

In an empty SQLite database run seed.sql then project.sql. For query projects repeat after applying extra.sql. Enable foreign keys for the schema checks.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Pilot certification register

Database Design · Brief 2 of 3

Training staff need one current certification per pilot and zone.

Create records with columns in this order. pilot references pilots.id, zone is text and level is an integer from 1 to 3. Enforce uniqueness of the pilot and zone pair. All columns required. Available tables are bases(id,name), pilots(id,name,base_id,xp,callsign) and flights(id,pilot_id,zone,hours).

### Acceptance

    Accept 1,'Ice',1
    Accept 1,'Sea',2
    Reject 1,'Sea',3
    Accept 2,'Sea',3
    Reject 99,'Sea',2
    Reject 2,'Ice',4
    Reject 2,NULL,1
    Reject 2,'Ice',0

### Client follow-up

Renewals need an audit history. How would you separate current status from prior certifications?

### Delivery

In an empty SQLite database run seed.sql then project.sql. For query projects repeat after applying extra.sql. Enable foreign keys for the schema checks.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Expense claim ledger

Database Design · Brief 3 of 3

Accounting reconciles receipts against individual flights.

Create records with columns in this order. receipt is unique text, flight references flights.id, cents is an integer above zero and state is either open or paid. Allow several receipts per flight. All columns required. Available tables are bases(id,name), pilots(id,name,base_id,xp,callsign) and flights(id,pilot_id,zone,hours).

### Acceptance

    Accept 'A',1,20,'open'
    Accept 'B',1,1,'paid'
    Reject 'A',2,2,'paid'
    Reject 'C',9,1,'open'
    Reject 'C',2,0,'paid'
    Reject 'C',2,1,'held'
    Reject NULL,2,1,'open'

### Client follow-up

Accounting must reverse a paid receipt. How can an adjustment preserve the original audit trail?

### Delivery

In an empty SQLite database run seed.sql then project.sql. For query projects repeat after applying extra.sql. Enable foreign keys for the schema checks.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Quote service boundary

Architecture · Brief 1 of 3

A retailer uses more than one pricing provider.

Return null for quantities below one without calling price. Otherwise return {total:price(qty), currency} using the supplied currency.

### Acceptance

    quote(2,n=>n*10,"ZAR") → {"total":20,"currency":"ZAR"}
    quote(0,()=>{throw Error("Provider called")},"USD") → null
    quote(3,n=>5,"USD") → {"total":5,"currency":"USD"}
    quote(-1,n=>8,"EUR") → null

### Client follow-up

A provider changes its price units from cents to rand. Where should conversion happen?

### Delivery

Use the calls in the acceptance list to exercise the source in a JavaScript runtime.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Data source adapter

Architecture · Brief 2 of 3

Two suppliers use different data formats. Downstream code needs a stable interface.

Call decode on each input. Return its results in order, omitting nulls and preserving zeros.

### Acceptance

    adapt([1,0,2],n=>n*2) → [2,0,4]
    adapt(["a",""],x=>x||null) → ["a"]
    adapt([],x=>x) → []
    adapt([{v:1},{v:2}],x=>x.v) → [1,2]

### Client follow-up

A supplier changes its date format. Which adapter and contract tests need to change?

### Delivery

Use the calls in the acceptance list to exercise the source in a JavaScript runtime.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Offline catalogue

Architecture · Brief 3 of 3

A branch needs a fallback for unavailable live prices.

Return live(id) when it is not null. Otherwise return cached(id). Only ask for cache when needed.

### Acceptance

    lookup(1,x=>0,x=>99) → 0
    lookup(7,x=>null,x=>x*2) → 14
    lookup(1,x=>null,x=>null) → null
    lookup(3,x=>x,()=>{throw Error("Unneeded cache read")}) → 3

### Client follow-up

An unavailable live price differs from an expired cache entry. How would you signal those states to the caller?

### Delivery

Use the calls in the acceptance list to exercise the source in a JavaScript runtime.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Delivery waiver tests

Software Testing · Brief 1 of 3

A shop changed its free-delivery threshold.

candidate(total) must return 25 below 500 and 0 from 500. Write check(candidate) to return true for a conforming implementation and false for defective ones.

### Acceptance

    Correct behavior → accept
    Defect 1 → reject
    Defect 2 → reject
    Defect 3 → reject
    Defect 4 → reject

### Client follow-up

A promotion changes the threshold for one region. Which new boundary tests isolate that region?

### Delivery

Use the calls in the acceptance list to exercise the source in a JavaScript runtime.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Stock validation tests

Software Testing · Brief 2 of 3

The team keeps accidentally accepting zero and oversized orders.

candidate(qty) must return a boolean true for integers 1 to 8 inclusive and false for other integers. Write check(candidate) to return true for a conforming implementation and false for defective ones.

### Acceptance

    Correct behavior → accept
    Defect 1 → reject
    Defect 2 → reject
    Defect 3 → reject
    Defect 4 → reject
    Defect 5 → reject

### Client follow-up

The form now receives strings. What tests distinguish numerical validation from string coercion?

### Delivery

Use the calls in the acceptance list to exercise the source in a JavaScript runtime.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Refund rounding tests

Software Testing · Brief 3 of 3

Finance needs a percentage calculation rounded down to cents.

For nonnegative integer cents, candidate(cents) should return the floor of cents divided by 4. Write check(candidate) to return true for a conforming implementation and false for defective ones.

### Acceptance

    Correct behavior → accept
    Defect 1 → reject
    Defect 2 → reject
    Defect 3 → reject
    Defect 4 → reject
    Defect 5 → reject

### Client follow-up

The refund policy changes to rounding half up. Which smallest inputs expose the difference?

### Delivery

Use the calls in the acceptance list to exercise the source in a JavaScript runtime.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Parking garage tariff

C# · Brief 1 of 3

A garage offers a grace period before starting the meter.

Reject negative minutes with −1. First 15 minutes free, then 8 per started hour. Cap the charge at 40.

### Acceptance

    charge(15) → 0
    charge(16) → 8
    charge(75) → 8
    charge(76) → 16
    charge(-1) → -1
    charge(450) → 40

### Client follow-up

Customers can now leave and re-enter. How should the grace period apply across a shared ticket?

### Delivery

Use the class in a C# project with a test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Warehouse replenishment

C# · Brief 2 of 3

The stock desk orders sealed cartons.

Return the fewest extra cartons needed after pending stock arrives. Return −1 for nonpositive size. Never order for a surplus.

### Acceptance

    cartons(10, 2, 25, 4) → 4
    cartons(4, 0, 4, 2) → 0
    cartons(2, 1, 7, 2) → 2
    cartons(5, 7, 3, 5) → 0
    cartons(1, 2, 4, 0) → -1

### Client follow-up

Some pending deliveries are cancelled. How would the stock service avoid counting cancelled units?

### Delivery

Use the class in a C# project with a test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Support response clock

C# · Brief 3 of 3

A service team tracks elapsed working minutes across shifts.

A shift has 480 working minutes. Given complete shift boundaries crossed and two offsets from 0 to 480 inclusive, return elapsed minutes or −1 for invalid or reversed times.

### Acceptance

    elapsed(1, 460, 30) → 50
    elapsed(0, 200, 199) → -1
    elapsed(2, 10, 10) → 960
    elapsed(1, 481, 5) → -1
    elapsed(0, 0, 0) → 0

### Client follow-up

Add a lunch break to the shift. How would you represent elapsed working time around the break?

### Delivery

Use the class in a C# project with a test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Image buffer alignment

C++ · Brief 1 of 3

A graphics team stores RGB pixels in rows aligned to memory blocks.

Return total bytes for positive dimensions and block size. Each pixel costs 3 bytes. Pad each row separately to a multiple of block. Otherwise return −1. Assume results fit int.

### Acceptance

    bytes(3, 2, 4) → 24
    bytes(4, 2, 4) → 24
    bytes(1, 3, 8) → 24
    bytes(1, 1, 0) → -1
    bytes(5, 3, 4) → 48

### Client follow-up

The renderer must handle much larger images. How would you detect integer overflow before allocating a buffer?

### Delivery

Use a C++17 project. The file contains application logic for your own test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Rolling audio buffer

C++ · Brief 2 of 3

A mobile player stores samples in a circular buffer.

Move a valid cursor forward or backward by shift, wrapping at size. Return −1 for invalid initial position or nonpositive size.

### Acceptance

    cursor(2, 3, 4) → 1
    cursor(0, -1, 4) → 3
    cursor(1, -11, 4) → 2
    cursor(3, 2, 3) → -1
    cursor(0, 1, 0) → -1

### Client follow-up

A device resets its cursor while audio is playing. Which state must be refreshed together?

### Delivery

Use a C++17 project. The file contains application logic for your own test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Batch production simulator

C++ · Brief 3 of 3

A printer consumes one unit of ink per label and a cleaning unit after every third label before starting another.

Return the number of labels completed before ink or demand runs out. Inputs are nonnegative.

### Acceptance

    labels(3, 7) → 3
    labels(4, 7) → 3
    labels(5, 9) → 4
    labels(10, 4) → 4
    labels(0, 3) → 0
    labels(9, 8) → 7

### Client follow-up

Cleaning can now be postponed across small print jobs. Which state must persist between calls?

### Delivery

Use a C++17 project. The file contains application logic for your own test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Leave balance service

Java · Brief 1 of 3

An HR service must preserve employee balances when leave requests fail.

Return the new balance after a positive request within the available days. Leave the balance unchanged for a rejected request. Return −1 for invalid initial data (negative or used above earned).

### Acceptance

    remaining(20, 4, 2) → 14
    remaining(1, 0, 2) → 1
    remaining(4, 5, 0) → -1
    remaining(3, 0, -1) → 3
    remaining(8, 2, 6) → 0

### Client follow-up

The HR team adds half days. How would you store balances and preserve the original validation rules?

### Delivery

Use the class in a Java project with a test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Library overdue statement

Java · Brief 2 of 3

The circulation team wants predictable fines across a renewal.

Negative days cost zero. A renewal flag of 1 grants seven extra days. Charge 2 per overdue day for the first five, then 4 per day. Cap at 50.

### Acceptance

    fine(5, 0) → 10
    fine(6, 0) → 14
    fine(7, 1) → 0
    fine(20, 1) → 42
    fine(22, 1) → 50
    fine(-1, 0) → 0

### Client follow-up

The library now excludes weekends. How would you isolate calendar rules from fine calculation?

### Delivery

Use the class in a Java project with a test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Cinema row allocation

Java · Brief 3 of 3

The booking desk sells contiguous groups in equal rows.

Rows start at 1. Return the first row that can hold the next group after sold consecutive seats. Skip a partially filled row if needed. Invalid counts or groups over a row return −1.

### Acceptance

    row(0, 8, 3) → 1
    row(6, 8, 2) → 1
    row(6, 8, 3) → 2
    row(8, 8, 1) → 2
    row(0, 8, 9) → -1
    row(20, 6, 5) → 5

### Client follow-up

An aisle divides each row. What extra data is needed to keep groups together?

### Delivery

Use the class in a Java project with a test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Shipment labels

TypeScript · Brief 1 of 3

A carrier has optional postcode fields.

Trim both fields and return town followed by a space and zip only when zip is present and nonblank. Preserve leading zeros. Keep the typed signature.

### Acceptance

    label({"town":" Bay ","zip":"0123"}) → "Bay 0123"
    label({"town":"Jet"}) → "Jet"
    label({"town":"Hill","zip":" "}) → "Hill"
    label({"town":"Cape","zip":" 1 "}) → "Cape 1"

### Client follow-up

A delivery address is missing its town. Where would runtime validation protect your typed function?

### Delivery

Use a TypeScript project with strict type checking. The game checks outputs and typed signatures using a teaching compiler.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Payment states

TypeScript · Brief 2 of 3

A receipt screen needs type-safe payment messages.

Return “Paid ” plus cents on success and “Retry ” plus reason on failure. Keep the typed signature.

### Acceptance

    summary({"ok":true,"cents":100}) → "Paid 100"
    summary({"ok":false,"reason":"late"}) → "Retry late"
    summary({"ok":true,"cents":0}) → "Paid 0"
    summary({"ok":false,"reason":"busy"}) → "Retry busy"

### Client follow-up

The payment service adds a pending state. How would an exhaustive switch highlight incomplete handling?

### Delivery

Use a TypeScript project with strict type checking. The game checks outputs and typed signatures using a teaching compiler.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Maintenance due list

TypeScript · Brief 3 of 3

A fleet records next service distances, sometimes still unknown.

Return IDs with a known distance of zero or less, in input order. Keep the typed signature.

### Acceptance

    due([{"id":"A","km":0},{"id":"B","km":null}]) → ["A"]
    due([]) → []
    due([{"id":"C","km":2}]) → []
    due([{"id":"Z","km":-5},{"id":"Q","km":0}]) → ["Z","Q"]

### Client follow-up

Vehicles now use miles as well as kilometres. How would you prevent accidental comparisons across units?

### Delivery

Use a TypeScript project with strict type checking. The game checks outputs and typed signatures using a teaching compiler.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Pantry withdrawals

Object-Oriented Programming · Brief 1 of 3

A kitchen wants to reject overdrawn ingredient orders.

Subtract a positive amount only when fully covered. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 8 · calls 3, 1 → 4
    Initial 4 · calls 9, 1 → 3
    Initial 6 · calls -2, 6 → 0
    Initial 3 · calls 3, 4 → 0
    Initial 0 · calls 1, 2 → 0

### Client follow-up

The kitchen needs an audit log for failed withdrawals. Which public operation should record it?

### Delivery

Use the calls in the acceptance list with the class in project.py.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Shelf restocking

Object-Oriented Programming · Brief 2 of 3

A grocer must reject deliveries that cannot fit on a ten-slot shelf.

Add a positive amount only if the new total stays at or below 10. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 3 · calls 2, 1 → 6
    Initial 8 · calls 4, 1 → 9
    Initial 0 · calls -2, 10 → 10
    Initial 10 · calls 1, 3 → 10
    Initial 9 · calls 1, -2 → 10

### Client follow-up

The shop has shelves of different capacities. How would you keep the limit local to each instance?

### Delivery

Use the calls in the acceptance list with the class in project.py.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Auction high bid

Object-Oriented Programming · Brief 3 of 3

A fundraiser only accepts strictly higher bids.

Replace the current value only when n is strictly higher. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 1 · calls 4, 2 → 4
    Initial 5 · calls 2, 8 → 8
    Initial 0 · calls -1, 0 → 0
    Initial 2 · calls 2, 2 → 2
    Initial 8 · calls 3, 1 → 8

### Client follow-up

The auction needs a minimum bid increase. Where should that rule be enforced?

### Delivery

Use the calls in the acceptance list with the class in project.py.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Helpdesk ticket queue

Data Structures · Brief 1 of 3

An agent receives ticket IDs and the command NEXT.

Use a queue. A NEXT removes the oldest ticket if one exists. Return remaining IDs in order.

### Acceptance

    solve(["A","B","NEXT"]) → ["B"]
    solve([]) → []
    solve(["NEXT","A"]) → ["A"]
    solve(["A","NEXT","NEXT"]) → []
    solve(["A","A"]) → ["A","A"]

### Client follow-up

Priority tickets can overtake standard requests. How would you avoid indefinitely delaying older tickets?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Packing station undo

Data Structures · Brief 2 of 3

A label printer can undo the last unprinted label.

Treat strings as labels except UNDO, which removes the most recent label if any. Return the stack oldest first.

### Acceptance

    solve(["A","B","UNDO"]) → ["A"]
    solve([]) → []
    solve(["UNDO","C"]) → ["C"]
    solve(["D","D","UNDO"]) → ["D"]
    solve(["B","UNDO"]) → []

### Client follow-up

A label has already printed. How would you keep undo from cancelling a physical label?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Parts bin index

Data Structures · Brief 3 of 3

A warehouse needs fast lookups for repeat SKUs.

Return a dictionary from each SKU string to its list of zero-based positions.

### Acceptance

    solve(["x","y","x"]) → {"x":[0,2],"y":[1]}
    solve([]) → {}
    solve(["b"]) → {"b":[0]}
    solve(["a","a"]) → {"a":[0,1]}

### Client follow-up

The warehouse appends scans during a shift. How would you update the index without rebuilding it?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Room utilisation sweep

Algorithms · Brief 1 of 3

Booking records may overlap, so adding durations overstates usage.

Return the total covered time across [start,end] intervals, merging overlaps. Intervals have positive length.

### Acceptance

    solve([[2,6],[1,4]]) → 5
    solve([]) → 0
    solve([[0,9],[1,2]]) → 9
    solve([[3,6],[6,9]]) → 6
    solve([[1,2],[4,7]]) → 4

### Client follow-up

The manager also needs idle intervals. How would you find them between merged spans?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Picking route optimiser

Algorithms · Brief 2 of 3

A cart starts at aisle zero and must visit every requested aisle and return. Aisles can be negative.

Find the shortest round trip distance on a straight line.

### Acceptance

    solve([4,2,-3]) → 14
    solve([]) → 0
    solve([-5,-2]) → 10
    solve([3,3]) → 6
    solve([0]) → 0

### Client follow-up

The cart must finish at the last delivery. How does losing the return requirement affect the route?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Dispatch pair matching

Algorithms · Brief 3 of 3

A van takes two packages totalling exactly 20 kg.

Return [earlierIndex,laterIndex] for the first matching pair by later index then earlier index. Return [] if none. Use one pass.

### Acceptance

    solve([10,10]) → [0,1]
    solve([10]) → []
    solve([8,8,12]) → [0,2]
    solve([1,2,18,19]) → [1,2]
    solve([]) → []

### Client follow-up

The target mass varies by van. Explain how the complement lookup and memory usage would change.

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Carrier strategies

SOLID Principles · Brief 1 of 3

Delivery fees vary by courier and package weight.

Call each strategy with weight. Return the minimum nonnegative price or −1 if none.

### Acceptance

    cheapest(4,[x=>x*5,x=>9]) → 9
    cheapest(5,[]) → -1
    cheapest(2,[x=>-1,x=>0]) → 0
    cheapest(3,[x=>-5]) → -1

### Client follow-up

A courier now requires a region. How can you extend the pricing interface while retaining old carriers?

### Delivery

Use the calls in the acceptance list to exercise the source in a JavaScript runtime.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Policy-driven approvals

SOLID Principles · Brief 2 of 3

A team wants new approval rules without editing the decision code.

Return true if every rule accepts the item. Stop at the first rejection. An empty policy list accepts.

### Acceptance

    approve(2,[x=>x>0,x=>x<3]) → true
    approve(0,[x=>false,()=>{throw Error("Late rule")}]) → false
    approve(7,[]) → true
    approve("a",[x=>x.length>1]) → false

### Client follow-up

Reviewers need a rejection reason. How could the first failed rule supply it without exposing internals?

### Delivery

Use the calls in the acceptance list to exercise the source in a JavaScript runtime.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Report delivery ports

SOLID Principles · Brief 3 of 3

A charity runs the same report through interchangeable formatters and sinks.

Format value once, pass the result to send, then return the sink receipt.

### Acceptance

    publish(2,n=>n+1,x=>2*x) → 6
    publish("Ana",n=>n.toUpperCase(),x=>"ok:"+x) → "ok:ANA"
    publish(8,x=>x*x,x=>false) → false
    publish(0,x=>String(x),x=>[x]) → ["0"]

### Client follow-up

A sink can fail after accepting the message. How would you prevent duplicate sends on retry?

### Delivery

Use the calls in the acceptance list to exercise the source in a JavaScript runtime.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Invoice state machine

Design Patterns · Brief 1 of 3

Invoices can be sent, paid or voided. Only a sent invoice can be paid.

Start draft. send moves draft to sent, pay moves sent to paid, void moves draft or sent to void. Ignore other events. Return final state.

### Acceptance

    solve(["send","pay","void"]) → "paid"
    solve(["pay"]) → "draft"
    solve(["send","void","pay"]) → "void"
    solve([]) → "draft"
    solve(["send","send"]) → "sent"

### Client follow-up

A paid invoice may be refunded. Which new transition and forbidden transitions need tests?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Notification subscriptions

Design Patterns · Brief 2 of 3

A bulletin broadcasts only to active listeners.

Process strings +name, -name and !. Subscribe, unsubscribe or append all active names to the result in subscription order. Subscriptions are unique.

### Acceptance

    solve(["+A","+B","!","-A","!"]) → ["A","B","B"]
    solve([]) → []
    solve(["!"]) → []
    solve(["+A","+A","!"]) → ["A"]

### Client follow-up

An observer unsubscribes during a broadcast. Which recipients should still get that message?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Document snapshots

Design Patterns · Brief 3 of 3

An editor supports saving text snapshots and restoring earlier versions.

Start with empty text. Every string except back and redo saves a new version. back and redo move one step if possible. Saving after back discards the future. Return final text.

### Acceptance

    solve(["a","b","back"]) → "a"
    solve(["a","back","redo"]) → "a"
    solve(["a","back","x","redo"]) → "x"
    solve(["back"]) → ""
    solve([]) → ""

### Client follow-up

History can grow without bound. How would you limit storage and keep undo behaviour predictable?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Queue pressure report

System Design · Brief 1 of 3

A worker processes three jobs per minute.

For each nonnegative arrival count, add arrivals then serve up to three. Return [finalBacklog,peakAfterService].

### Acceptance

    solve([5,4,0]) → [0,3]
    solve([1,5]) → [2,2]
    solve([]) → [0,0]
    solve([10,1]) → [5,7]

### Client follow-up

Traffic doubles for an hour. What backlog and recovery measures would you show an operator?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Read cache simulator

System Design · Brief 2 of 3

A search kiosk can store two keys.

Count cache misses. Refresh recency on hits and evict the least recently used key after exceeding two entries.

### Acceptance

    solve([1,2,1,3,1]) → 3
    solve([]) → 0
    solve([2,2]) → 1
    solve([1,2,3,1]) → 4

### Client follow-up

A cached price can expire. How should expiry interact with recency and cache misses?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Load balancer trace

System Design · Brief 3 of 3

Two servers accept jobs with positive work estimates.

Send each job to the less loaded server, choosing A on ties. No work finishes during intake. Return the routing string.

### Acceptance

    solve([5,1,1]) → "ABB"
    solve([]) → ""
    solve([1,1,2]) → "ABA"
    solve([1,4,1,1]) → "ABAA"

### Client follow-up

One worker runs twice as fast. What alternative to raw assigned work would balance finish times?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Meter coverage audit

Data Analysis · Brief 1 of 3

A site uses −1 for missing nonnegative observations.

Return [validCount,missingCount,integerMean] ignoring −1. Use zero mean if all missing and floor otherwise.

### Acceptance

    solve([1,-1,4]) → [2,1,2]
    solve([]) → [0,0,0]
    solve([-1]) → [0,1,0]
    solve([0,4]) → [2,0,2]

### Client follow-up

Missing samples cluster at night. Explain how coverage could distort the average.

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Store revenue leaderboard

Data Analysis · Brief 2 of 3

A chain needs net sales by branch including refunds.

Combine [branch,cents] pairs. Return branch names by descending net revenue, breaking ties alphabetically.

### Acceptance

    solve([["A",4],["B",3],["A",-2]]) → ["B","A"]
    solve([]) → []
    solve([["Z",2],["A",2]]) → ["A","Z"]
    solve([["E",-3],["K",0]]) → ["K","E"]

### Client follow-up

Two branches merge mid-month. How would you preserve historical comparisons?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Delivery delay distribution

Data Analysis · Brief 3 of 3

Operations wants a robust typical delay alongside the worst observed wait.

Return [minimum,median,maximum]. For even sample counts average the middle pair. Return [] without samples.

### Acceptance

    solve([3,1,90]) → [1,3,90]
    solve([5,2]) → [2,3.5,5]
    solve([0]) → [0,0,0]
    solve([]) → []

### Client follow-up

A courier delivered hours late. Compare the median with the mean for this distribution.

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Consignment number parser

Regular Expressions · Brief 1 of 3

A freight label combines depot and parcel codes.

Match exactly two uppercase ASCII letters, a dash and four digits. Return [depot,digits] preserving zeros or [] if invalid.

### Acceptance

    solve("AB-0001") → ["AB","0001"]
    solve("X-1234") → []
    solve("ab-1111") → []
    solve("ZA-12345") → []
    solve("QZ-0099") → ["QZ","0099"]

### Client follow-up

A second depot uses three letters. How would you support both versions without accepting partial matches?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Log redaction

Regular Expressions · Brief 2 of 3

A support export must hide eight-digit customer numbers following ID=.

Replace every ID= followed by exactly eight digits and no further digit with ID=hidden. Keep other text unchanged.

### Acceptance

    solve("ID=12345678!") → "ID=hidden!"
    solve("ID=123456789") → "ID=123456789"
    solve("ID=1") → "ID=1"
    solve("ID=00000000 ID=11111111") → "ID=hidden ID=hidden"

### Client follow-up

The log adds another identifier prefix. Which near matches should a redaction test preserve?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Bulk tag importer

Regular Expressions · Brief 3 of 3

The catalogue receives tags separated by commas, semicolons and whitespace.

Split on runs of any separator, lowercase, remove blanks and return unique tags in first-seen order.

### Acceptance

    solve("A, b;A") → ["a","b"]
    solve("") → []
    solve(" ;  ") → []
    solve("One\ntwo,two") → ["one","two"]

### Client follow-up

Some tags contain quoted commas. When would a CSV parser become preferable to splitting?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Loyalty points pipeline

Functional Programming · Brief 1 of 3

Members earn one point per ten cents on each positive line.

Ignore nonpositive amounts. Round down points per line, then sum. Use a non-mutating array pipeline.

### Acceptance

    solve([19,19,-30]) → 2
    solve([]) → 0
    solve([9,1]) → 0
    solve([10,20]) → 3

### Client follow-up

Members can now redeem points. Where should the debit rule sit relative to the award pipeline?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Immutable catalogue

Functional Programming · Brief 2 of 3

A retailer wants a discounted list while preserving original product records.

Input is [name,price] pairs. Return new pairs with 10% off prices of 100 or more, rounded down.

### Acceptance

    solve([["A",101]]) → [["A",90]]
    solve([]) → []
    solve([["X",99]]) → [["X",99]]
    solve([["Z",100],["A",0]]) → [["Z",90],["A",0]]

### Client follow-up

Discounts may be stacked. In what order would you round and apply them?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Payment reconciliation

Functional Programming · Brief 3 of 3

A statement needs the running account balance after each movement.

Starting at zero return cumulative totals in order. Use reduce and leave input untouched.

### Acceptance

    solve([3,-4,2]) → [3,-1,1]
    solve([]) → []
    solve([0]) → [0]
    solve([-5,-1]) → [-5,-6]

### Client follow-up

Statements include a starting balance. How would you support that without rewriting the transaction list?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Pump volume integrator

Scientific Python · Brief 1 of 3

A field trial logs litres per second every two seconds.

Integrate the sampled rates using the trapezoidal rule in SciPy. Return total litres as a float.

### Acceptance

    solve([0,4,0]) → 8
    solve([2,2]) → 4
    solve([1,3,5]) → 12
    solve([4,0,0,4]) → 8

### Client follow-up

Measurements arrive at uneven intervals. Which timestamps would replace the fixed integration step?

### Delivery

Run python3 check.py. Use a Python environment with the libraries imported in the file.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Missing telemetry repair

Scientific Python · Brief 2 of 3

A lab marks missing measurements as −999. First and last readings are always present.

Use pandas to replace missing markers by linear interpolation. Return the repaired list.

### Acceptance

    solve([2,-999,8]) → [2,5,8]
    solve([1,-999,-999,7]) → [1,3,5,7]
    solve([0,0]) → [0,0]
    solve([9,-999,0]) → [9,4.5,0]

### Client follow-up

A gap lasts two days. How would you flag gaps too long to interpolate reliably?

### Delivery

Run python3 check.py. Use a Python environment with the libraries imported in the file.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Bench repeatability

Scientific Python · Brief 3 of 3

A quality team compares instruments by their average reading and variation.

Use NumPy on nonempty readings. Return [mean,population standard deviation] rounded to three decimals.

### Acceptance

    solve([1,3]) → [2,1]
    solve([4,4]) → [4,0]
    solve([8]) → [8,0]
    solve([1,2,3]) → [2,0.816]

### Client follow-up

Two instruments have different units. How could you compare repeatability fairly?

### Delivery

Run python3 check.py. Use a Python environment with the libraries imported in the file.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Demand trend forecast

Machine Learning · Brief 1 of 3

A small fulfilment centre needs a baseline forecast for tomorrow.

Use sklearn LinearRegression to fit units x on day indices starting at zero. Predict day len(x), round to 2 decimals.

### Acceptance

    solve([1,3,5]) → 7
    solve([6,6,6]) → 6
    solve([10,8,6,4]) → 2
    solve([1,2,4]) → 5.33

### Client follow-up

Demand has a weekly cycle. Which baseline and chronological holdout would test the trend model?

### Delivery

Run python3 check.py. Use a Python environment with the libraries imported in the file.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Delivery error scorecard

Machine Learning · Brief 2 of 3

An analyst must compare predicted minutes against actual delivery times.

Each row is [actual,predicted]. Use sklearn metrics to return [MAE,MSE] rounded to two decimals.

### Acceptance

    solve([[2,3],[2,1]]) → [1,1]
    solve([[9,9]]) → [0,0]
    solve([[0,4],[0,0]]) → [2,8]
    solve([[3,0],[2,1]]) → [2,5]

### Client follow-up

One unusually bad delivery dominates the squared error. Which metric would you report alongside it and why?

### Delivery

Run python3 check.py. Use a Python environment with the libraries imported in the file.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Fault detection audit

Machine Learning · Brief 3 of 3

Rare faults are easy to miss behind a high accuracy number.

Each pair is [actual,predicted] with binary labels. Use sklearn to return [precision,recall] for class 1 to three decimals. Set undefined ratios to zero.

### Acceptance

    solve([[1,1],[1,0],[0,0]]) → [1,0.5]
    solve([[0,1],[1,1]]) → [0.5,1]
    solve([[0,0]]) → [0,0]
    solve([[1,1],[1,1],[0,1]]) → [0.667,1]

### Client follow-up

Missing a fault costs more than reviewing a false alert. Which metric deserves more attention and why?

### Delivery

Run python3 check.py. Use a Python environment with the libraries imported in the file.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Temperature loss estimator

Solar Energy · pvlib · Brief 1 of 3

A rooftop installer compares module output at different cell temperatures.

x is [irradiance W/m²,cell °C]. Return pvlib PVWatts DC power for a 500 W module and −0.004 per °C coefficient, rounded to 2 decimals.

### Acceptance

    solve([1000,25]) → 500
    solve([500,45]) → 230
    solve([0,60]) → 0
    solve([800,15]) → 416

### Client follow-up

The installer supplies ambient temperature only. What extra observations or model would estimate cell temperature?

### Delivery

Run python3 check.py. Use a Python environment with the libraries imported in the file.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Rack temperature study

Solar Energy · pvlib · Brief 2 of 3

A designer needs a cell temperature estimate for a ventilated rack.

Use pvlib Faiman with u0=25 and u1=5 on [irradiance W/m², air °C, wind m/s]. Return °C rounded to two decimals.

### Acceptance

    solve([1000,20,0]) → 60
    solve([700,25,2]) → 45
    solve([0,18,4]) → 18
    solve([900,15,4]) → 35

### Client follow-up

A new rack sits behind a wall. How would you verify the wind measurement represents that location?

### Delivery

Run python3 check.py. Use a Python environment with the libraries imported in the file.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Clipping loss report

Solar Energy · pvlib · Brief 3 of 3

A site has a fixed 600 W export ceiling on an 800 W array.

Given hourly irradiances in W/m², use pvlib PVWatts DC at 25 °C with coefficient −0.004. Return summed Wh above the cap, rounded to two decimals. Ignore other losses.

### Acceptance

    solve([0,500,1000]) → 200
    solve([750]) → 0
    solve([800,900]) → 160
    solve([0,0]) → 0

### Client follow-up

Data now arrives every 15 minutes. How should power become energy, and what happens if you forget the interval?

### Delivery

Run python3 check.py. Use a Python environment with the libraries imported in the file.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Exhibition podium

Three.js · Brief 1 of 3

A gallery wants a three-height display for a virtual walkthrough.

Build white unit cubes without rotation. Scale and centre each in XYZ order. Y is up. Scale (1,1,1) at (-2,0.5,0). Scale (1,2,1) at (0,1,0). Scale (1,3,1) at (2,1.5,0).

### Acceptance

    Mesh 1 · centre in viewer XYZ (-2,0.5,0) · scale (1,1,1)
    Mesh 2 · centre in viewer XYZ (0,1,0) · scale (1,2,1)
    Mesh 3 · centre in viewer XYZ (2,1.5,0) · scale (1,3,1)

### Client follow-up

Visitors view the podium from both sides. How would you check scale and occlusion from each viewpoint?

### Delivery

Import the exported scene in a Three.js application with the three package installed.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Transit shelter

Three.js · Brief 2 of 3

A transport designer needs two uprights and a roof at full scale.

Build white unit cubes without rotation. Scale and centre each in XYZ order. Y is up. Scale (0.2,2,0.2) at (-1,1,0). Scale (0.2,2,0.2) at (1,1,0). Scale (3,0.2,1.5) at (0,2.1,0).

### Acceptance

    Mesh 1 · centre in viewer XYZ (-1,1,0) · scale (0.2,2,0.2)
    Mesh 2 · centre in viewer XYZ (1,1,0) · scale (0.2,2,0.2)
    Mesh 3 · centre in viewer XYZ (0,2.1,0) · scale (3,0.2,1.5)

### Client follow-up

The client widens the shelter. How could you parameterise roof width and support spacing together?

### Delivery

Import the exported scene in a Three.js application with the three package installed.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Warehouse aisle

Three.js · Brief 3 of 3

A logistics team needs two parallel racks and an aisle marker.

Build white unit cubes without rotation. Scale and centre each in XYZ order. Y is up. Scale (1,2,5) at (-2,1,0). Scale (1,2,5) at (2,1,0). Scale (0.1,0.05,5) at (0,0.025,0).

### Acceptance

    Mesh 1 · centre in viewer XYZ (-2,1,0) · scale (1,2,5)
    Mesh 2 · centre in viewer XYZ (2,1,0) · scale (1,2,5)
    Mesh 3 · centre in viewer XYZ (0,0.025,0) · scale (0.1,0.05,5)

### Client follow-up

The layout now repeats 100 times. How could shared geometry reduce memory use?

### Delivery

Import the exported scene in a Three.js application with the three package installed.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Workshop bench

Blender Python · Brief 1 of 3

A maker space needs a tabletop supported by two panels.

Build white unit cubes without rotation. Scale and centre each in XYZ order. Z is up. Scale (0.2,1,1) at (-1,0,0.5). Scale (0.2,1,1) at (1,0,0.5). Scale (2.5,1,0.15) at (0,0,1.075).

### Acceptance

    Mesh 1 · centre in viewer XYZ (-1,0.5,0) · scale (0.2,1,1)
    Mesh 2 · centre in viewer XYZ (1,0.5,0) · scale (0.2,1,1)
    Mesh 3 · centre in viewer XYZ (0,1.075,0) · scale (2.5,0.15,1)

### Client follow-up

The tabletop gets thicker. How would you keep its lower face aligned with the supports?

### Delivery

Run the script in the Blender scripting workspace in an empty scene. The in-game viewer models a subset of bpy.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Stair study

Blender Python · Brief 2 of 3

A visualisation studio needs a scale study of three adjoining steps.

Build white unit cubes without rotation. Scale and centre each in XYZ order. Z is up. Scale (1,2,0.2) at (0,0,0.1). Scale (1,2,0.4) at (1,0,0.2). Scale (1,2,0.6) at (2,0,0.3).

### Acceptance

    Mesh 1 · centre in viewer XYZ (0,0.1,0) · scale (1,0.2,2)
    Mesh 2 · centre in viewer XYZ (1,0.2,0) · scale (1,0.4,2)
    Mesh 3 · centre in viewer XYZ (2,0.3,0) · scale (1,0.6,2)

### Client follow-up

A client wants six steps. How would you generate the repeated geometry from rise and run?

### Delivery

Run the script in the Blender scripting workspace in an empty scene. The in-game viewer models a subset of bpy.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Open bookcase

Blender Python · Brief 3 of 3

A furniture client needs an open shelving prototype.

Build white unit cubes without rotation. Scale and centre each in XYZ order. Z is up. Scale (0.1,0.6,2) at (-1,0,1). Scale (0.1,0.6,2) at (1,0,1). Scale (1.9,0.6,0.1) at (0,0,0.05). Scale (1.9,0.6,0.1) at (0,0,1). Scale (1.9,0.6,0.1) at (0,0,1.95).

### Acceptance

    Mesh 1 · centre in viewer XYZ (-1,1,0) · scale (0.1,2,0.6)
    Mesh 2 · centre in viewer XYZ (1,1,0) · scale (0.1,2,0.6)
    Mesh 3 · centre in viewer XYZ (0,0.05,0) · scale (1.9,0.1,0.6)
    Mesh 4 · centre in viewer XYZ (0,1,0) · scale (1.9,0.1,0.6)
    Mesh 5 · centre in viewer XYZ (0,1.95,0) · scale (1.9,0.1,0.6)

### Client follow-up

A fourth shelf is requested. How would you distribute levels evenly between the existing supports?

### Delivery

Run the script in the Blender scripting workspace in an empty scene. The in-game viewer models a subset of bpy.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Daily trend panel

JavaScript Libraries · Brief 1 of 3

An analyst needs a D3 data series for a sparkline.

Using d3.pairs, return differences from one observation to the next.

### Acceptance

    solve([5,3,8]) → [-2,5]
    solve([1]) → []
    solve([]) → []
    solve([3,3,2]) → [0,-1]

### Client follow-up

The dates have missing days. How would you distinguish change per reading from change per day?

### Delivery

Run node check.cjs from this folder. Install lodash and d3-array in the local project first.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Grouped stocktake

JavaScript Libraries · Brief 2 of 3

A supervisor wants one occurrence count per scanned SKU.

Use Lodash _.countBy and return a count object keyed by SKU.

### Acceptance

    solve(["A","B","A"]) → {"A":2,"B":1}
    solve([]) → {}
    solve(["Z"]) → {"Z":1}
    solve(["a","A"]) → {"a":1,"A":1}

### Client follow-up

Case and whitespace differ between scanners. Where should normalisation happen before grouping?

### Delivery

Run node check.cjs from this folder. Install lodash and d3-array in the local project first.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Price dispersion widget

JavaScript Libraries · Brief 3 of 3

A shop wants to display low, median and high prices.

Use D3 to return [min,median,max] or [] for no prices. Preserve input order.

### Acceptance

    solve([9,2,5]) → [2,5,9]
    solve([1,2]) → [1,1.5,2]
    solve([]) → []
    solve([7]) → [7,7,7]

### Client follow-up

A chart also needs quartiles. How should you represent the empty case in the display?

### Delivery

Run node check.cjs from this folder. Install lodash and d3-array in the local project first.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## E-bike charger

Python · Object design · Brief 1 of 3

A rental station tops up batteries to 100 units.

Add positive increments. Clamp the result at 100. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 20 · calls 40, 5 → 65
    Initial 80 · calls 25, 1 → 100
    Initial 0 · calls -1, 8 → 8
    Initial 95 · calls 5, -1 → 100
    Initial 100 · calls 2, 3 → 100

### Client follow-up

Battery health reduces usable capacity. How would you customise the upper bound per instance?

### Delivery

Use the calls in the acceptance list with the class in project.py.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Prepaid meal wallet

Python · Object design · Brief 2 of 3

A café enforces a prepaid limit on purchases.

Subtract a positive amount only when fully covered. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 8 · calls 3, 1 → 4
    Initial 4 · calls 9, 1 → 3
    Initial 6 · calls -2, 6 → 0
    Initial 3 · calls 3, 4 → 0
    Initial 0 · calls 1, 2 → 0

### Client follow-up

A meal purchase may be reversed. Which method could restore credit exactly once?

### Delivery

Use the calls in the acceptance list with the class in project.py.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Room controller

Python · Object design · Brief 3 of 3

A hotel accepts only set points from 16 to 26.

Replace the current value only when n falls between 16 and 26 inclusive. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 20 · calls 16, 28 → 16
    Initial 20 · calls 15, 26 → 26
    Initial 21 · calls 0, 10 → 21
    Initial 20 · calls 25, 23 → 23
    Initial 19 · calls 16, 15 → 16

### Client follow-up

Different rooms have different limits. How would the constructor validate the allowed range?

### Delivery

Use the calls in the acceptance list with the class in project.py.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Encapsulated cash account

Java · Object design · Brief 1 of 3

A credit union needs a balance that cannot be changed externally or overdrawn.

Subtract a positive amount only when fully covered. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 8 · calls 3, 1 → 4
    Initial 4 · calls 9, 1 → 3
    Initial 6 · calls -2, 6 → 0
    Initial 3 · calls 3, 4 → 0
    Initial 0 · calls 1, 2 → 0

### Client follow-up

A second withdrawal arrives concurrently. Why is a private balance useful, and what else is needed for atomic updates?

### Delivery

Use the class in a Java project with a test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Locker bank

Java · Object design · Brief 2 of 3

A gym accepts group reservations only if the ten-locker bank can fit the entire group.

Add a positive amount only if the new total stays at or below 10. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 3 · calls 2, 1 → 6
    Initial 8 · calls 4, 1 → 9
    Initial 0 · calls -2, 10 → 10
    Initial 10 · calls 1, 3 → 10
    Initial 9 · calls 1, -2 → 10

### Client follow-up

A locker reservation can be cancelled once. What state prevents duplicate cancellations?

### Delivery

Use the class in a Java project with a test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Tournament personal best

Java · Object design · Brief 3 of 3

An events desk records only improvements to a high score.

Replace the current value only when n is strictly higher. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 1 · calls 4, 2 → 4
    Initial 5 · calls 2, 8 → 8
    Initial 0 · calls -1, 0 → 0
    Initial 2 · calls 2, 2 → 2
    Initial 8 · calls 3, 1 → 8

### Client follow-up

A player wants to see all attempts. How would you expose history without letting callers rewrite it?

### Delivery

Use the class in a Java project with a test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Order quantity limit

JavaScript · Object design · Brief 1 of 3

An online store rejects additions beyond ten items.

Add a positive amount only if the new total stays at or below 10. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 3 · calls 2, 1 → 6
    Initial 8 · calls 4, 1 → 9
    Initial 0 · calls -2, 10 → 10
    Initial 10 · calls 1, 3 → 10
    Initial 9 · calls 1, -2 → 10

### Client follow-up

Several widgets share a cart. How would the UI learn about rejected additions without writing to the private field?

### Delivery

Use the calls in the acceptance list to exercise the source in a JavaScript runtime.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Download progress

JavaScript · Object design · Brief 2 of 3

A download widget accumulates percentage increments up to 100.

Add positive increments. Clamp the result at 100. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 20 · calls 40, 5 → 65
    Initial 80 · calls 25, 1 → 100
    Initial 0 · calls -1, 8 → 8
    Initial 95 · calls 5, -1 → 100
    Initial 100 · calls 2, 3 → 100

### Client follow-up

A download restarts. How would you reset progress without allowing arbitrary external changes?

### Delivery

Use the calls in the acceptance list to exercise the source in a JavaScript runtime.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Local usage quota

JavaScript · Object design · Brief 3 of 3

An offline editor cannot spend more tokens than remain.

Subtract a positive amount only when fully covered. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 8 · calls 3, 1 → 4
    Initial 4 · calls 9, 1 → 3
    Initial 6 · calls -2, 6 → 0
    Initial 3 · calls 3, 4 → 0
    Initial 0 · calls 1, 2 → 0

### Client follow-up

A subscription renews. Which public operation would reset quota while recording when it changed?

### Delivery

Use the calls in the acceptance list to exercise the source in a JavaScript runtime.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Mixer channel

C# · Object design · Brief 1 of 3

A mixer accepts only level settings from 16 to 26 on the demo channel.

Replace the current value only when n falls between 16 and 26 inclusive. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 20 · calls 16, 28 → 16
    Initial 20 · calls 15, 26 → 26
    Initial 21 · calls 0, 10 → 21
    Initial 20 · calls 25, 23 → 23
    Initial 19 · calls 16, 15 → 16

### Client follow-up

A profile sets new volume limits. Which invalid states should construction reject?

### Delivery

Use the class in a C# project with a test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Travel credit pass

C# · Object design · Brief 2 of 3

A transit service refuses fares above remaining credit.

Subtract a positive amount only when fully covered. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 8 · calls 3, 1 → 4
    Initial 4 · calls 9, 1 → 3
    Initial 6 · calls -2, 6 → 0
    Initial 3 · calls 3, 4 → 0
    Initial 0 · calls 1, 2 → 0

### Client follow-up

A fare changes during travel. How would you separate the fare rule from balance management?

### Delivery

Use the class in a C# project with a test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Peak demand recorder

C# · Object design · Brief 3 of 3

A facility records its highest observed load.

Replace the current value only when n is strictly higher. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 1 · calls 4, 2 → 4
    Initial 5 · calls 2, 8 → 8
    Initial 0 · calls -1, 0 → 0
    Initial 2 · calls 2, 2 → 2
    Initial 8 · calls 3, 1 → 8

### Client follow-up

Each day needs a separate peak. How would you retain yesterday’s peak during rollover?

### Delivery

Use the class in a C# project with a test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Tank visualiser

C++ · Object design · Brief 1 of 3

A simulation caps the fluid indicator at 100 units.

Add positive increments. Clamp the result at 100. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 20 · calls 40, 5 → 65
    Initial 80 · calls 25, 1 → 100
    Initial 0 · calls -1, 8 → 8
    Initial 95 · calls 5, -1 → 100
    Initial 100 · calls 2, 3 → 100

### Client follow-up

Fluid can now be drained. How would you protect the lower bound across both operations?

### Delivery

Use a C++17 project. The file contains application logic for your own test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Memory arena

C++ · Object design · Brief 2 of 3

An allocator rejects blocks larger than the remaining budget.

Subtract a positive amount only when fully covered. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 8 · calls 3, 1 → 4
    Initial 4 · calls 9, 1 → 3
    Initial 6 · calls -2, 6 → 0
    Initial 3 · calls 3, 4 → 0
    Initial 0 · calls 1, 2 → 0

### Client follow-up

Memory can now be released. How would you track ownership and prevent duplicate releases?

### Delivery

Use a C++17 project. The file contains application logic for your own test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Equipment rack

C++ · Object design · Brief 3 of 3

A rack manager rejects packages that exceed ten slots.

Add a positive amount only if the new total stays at or below 10. Return the current value after every call. Keep the state on the instance. The constructor receives a valid starting value.

### Acceptance

    Initial 3 · calls 2, 1 → 6
    Initial 8 · calls 4, 1 → 9
    Initial 0 · calls -2, 10 → 10
    Initial 10 · calls 1, 3 → 10
    Initial 9 · calls 1, -2 → 10

### Client follow-up

A heavy item uses two slots. What additional information would you store when unloading?

### Delivery

Use a C++17 project. The file contains application logic for your own test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Container loading

Rust · Brief 1 of 3

A freight service fills a 20 kg container in manifest order.

Add positive weights until the first package that would exceed 20. Stop there. Print the loaded weight. Keep the first line for input replay. Print only the answer.

### Acceptance

    let values = vec![10,8,4,1]; → 18
    let values = vec![20]; → 20
    let values = vec![25,1]; → 0
    let values = vec![1,1,2]; → 4

### Client follow-up

The operator may skip a heavy parcel and continue. How does that change control flow and ordering?

### Delivery

Compile using rustc project.rs and run the resulting program.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Peak memory use

Rust · Brief 2 of 3

A renderer records nonnegative memory usage samples.

Count new all-time highs, starting with a peak of zero. Equal readings do not qualify. Keep the first line for input replay. Print only the answer.

### Acceptance

    let values = vec![4,2,4,5]; → 2
    let values = vec![0]; → 0
    let values = vec![1,2,3]; → 3
    let values = vec![7,6,5]; → 1

### Client follow-up

The renderer must keep the original sample vector. How would borrowing avoid consuming it?

### Delivery

Compile using rustc project.rs and run the resulting program.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Frame deadline monitor

Rust · Brief 3 of 3

A studio flags sustained rendering delays.

Print the longest consecutive run of frame times above 16 ms. Keep the first line for input replay. Print only the answer.

### Acceptance

    let values = vec![20,21,16,22]; → 2
    let values = vec![16]; → 0
    let values = vec![17,17,18]; → 3
    let values = vec![30,15,25]; → 1

### Client follow-up

Frame timings now arrive in chunks. Which counters must survive a chunk boundary?

### Delivery

Compile using rustc project.rs and run the resulting program.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Batch upload windows

Go · Brief 1 of 3

An ingest service groups records into batches of at most 10 units.

Given sizes 1 to 10 in order, start a new batch when the next item would overflow. Print the batch count. Keep the first line for input replay. Print only the answer.

### Acceptance

    values := []int{5,5,1} → 2
    values := []int{} → 0
    values := []int{8,3,9} → 3
    values := []int{10} → 1

### Client follow-up

A record exceeds the batch limit. How would you report it while allowing later records to be processed?

### Delivery

Run go run project.go.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Daily request allowance

Go · Brief 2 of 3

A public API starts each client with 12 credits.

For each positive request cost, accept and deduct it if affordable. Skip other requests and print the number accepted. Keep the first line for input replay. Print only the answer.

### Acceptance

    values := []int{10,5,2} → 2
    values := []int{12,1} → 1
    values := []int{20} → 0
    values := []int{2,2,2} → 3

### Client follow-up

Requests arrive concurrently. What must happen together when checking and deducting credits?

### Delivery

Run go run project.go.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Job retry budget

Go · Brief 3 of 3

A worker retries failed batches represented by zero.

Count failures up to the first positive success. Stop counting after three failures. Print the failure count. Keep the first line for input replay. Print only the answer.

### Acceptance

    values := []int{0,0,1,0} → 2
    values := []int{1} → 0
    values := []int{0,0,0,0} → 3
    values := []int{} → 0

### Client follow-up

The upstream service needs a delay between attempts. How would you separate retry policy from waiting?

### Delivery

Run go run project.go.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Arcade token bank

Lua · Brief 1 of 3

A game accepts signed token changes.

Start at zero. Apply changes in order but ignore any that would overdraw. Print the ending bank. Keep the first line for input replay. Print only the answer.

### Acceptance

    local values = {5,-8,2} → 7
    local values = {-1} → 0
    local values = {5,-5} → 0
    local values = {2,4,-1} → 5

### Client follow-up

A save is loaded halfway through play. Which state must persist to replay the rest consistently?

### Delivery

Run lua project.lua.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Quest reward tiers

Lua · Brief 2 of 3

Players collect stars across a chapter.

Print how many full groups of five stars have accumulated across all stages. Keep the first line for input replay. Print only the answer.

### Acceptance

    local values = {3,4,4} → 2
    local values = {0} → 0
    local values = {5} → 1
    local values = {4,4} → 1

### Client follow-up

Leftover stars carry over to another chapter. How would you return both groups and remainder?

### Delivery

Run lua project.lua.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Inventory variety

Lua · Brief 3 of 3

A puzzle game awards a badge for distinct collectible types.

Print the number of different numeric item IDs in the order log. Keep the first line for input replay. Print only the answer.

### Acceptance

    local values = {4,2,4} → 2
    local values = {} → 0
    local values = {1,1,1} → 1
    local values = {1,7,3} → 3

### Client follow-up

An item is removed. Why might counts per ID work better than a table of booleans?

### Delivery

Run lua project.lua.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Donation matching

Ruby · Brief 1 of 3

A sponsor matches positive donations up to 100 each.

Ignore refunds, cap each eligible contribution at 100 and print the matching budget. Keep the first line for input replay. Print only the answer.

### Acceptance

    values = [10,150,-3] → 110
    values = [0] → 0
    values = [100,100] → 200
    values = [] → 0

### Client follow-up

The sponsor adds a total monthly budget. When should the cap apply relative to per-donor matching?

### Delivery

Run ruby project.rb.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Reminder digest

Ruby · Brief 2 of 3

A ticket tracker logs customer IDs for unresolved tickets.

Print unique positive IDs in ascending order separated by commas. Print none if empty. Keep the first line for input replay. Print only the answer.

### Acceptance

    values = [3,2,3,0] → 2,3
    values = [] → none
    values = [-2] → none
    values = [1,7,1] → 1,7

### Client follow-up

A customer opts out. Where should consent filtering enter the digest pipeline?

### Delivery

Run ruby project.rb.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Timesheet exceptions

Ruby · Brief 3 of 3

Payroll needs to identify weekly overtime.

Each entry is daily hours. Print hours above 8 per day summed across the week. Keep the first line for input replay. Print only the answer.

### Acceptance

    values = [4,12,10] → 6
    values = [8] → 0
    values = [9,9] → 2
    values = [] → 0

### Client follow-up

The employer adds a weekly limit. How would you avoid counting the same overtime twice?

### Delivery

Run ruby project.rb.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Order form totals

PHP · Brief 1 of 3

A sales form accepts quantities 1 through 8 per row.

If any quantity is outside 1 to 8 print invalid. Otherwise print the total at 15 per item, including zero for an empty basket. Keep the first line for input replay. Print only the answer.

### Acceptance

    $values = [1,2,8]; → 165
    $values = [1,0]; → invalid
    $values = [9]; → invalid
    $values = []; → 0

### Client follow-up

The browser submits numeric strings. How should the server validate values before calculating a total?

### Delivery

Run php project.php.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Waitlist cleanup

PHP · Brief 2 of 3

An events team wants a JSON list of distinct attendee IDs.

Remove nonpositive IDs and duplicates. Print a JSON array in original order. Keep the first line for input replay. Print only the answer.

### Acceptance

    $values = [2,1,2,0]; → [2,1]
    $values = []; → []
    $values = [0,4]; → [4]
    $values = [7,7]; → [7]

### Client follow-up

A customer cancels and rejoins. What ordering rule should apply to the new position?

### Delivery

Run php project.php.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Cart delivery charge

PHP · Brief 3 of 3

A shop charges 50 cents per started kilo across an order.

Add all nonnegative item weights in grams. Print the delivery fee in cents rounded up by total kilograms. Keep the first line for input replay. Print only the answer.

### Acceptance

    $values = [700,400]; → 100
    $values = [0]; → 0
    $values = [1000]; → 50
    $values = [250,250,500]; → 50

### Client follow-up

The courier charges separately per parcel. How does that change where rounding occurs?

### Delivery

Run php project.php.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Combo scoring loop

Game Design · Brief 1 of 3

A rhythm game rewards streaks but limits runaway scores.

1 is a hit, 0 is a miss. Award 10 times the current streak on every hit with a maximum multiplier of three. A miss resets the streak. Return score.

### Acceptance

    solve([1,1,1,1]) → 90
    solve([1,0,1]) → 20
    solve([]) → 0
    solve([0,0]) → 0
    solve([1,1,0,1]) → 40

### Client follow-up

Playtesters exploit easy hits. How would you compare two multiplier caps using the same input trace?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Checkpoint recovery

Game Design · Brief 2 of 3

A platformer must restore the last checkpoint when a player falls.

Start at position 0. step advances 1, save updates the checkpoint, fall restores it. Return [position,checkpoint].

### Acceptance

    solve(["step","save","step","fall"]) → [1,1]
    solve([]) → [0,0]
    solve(["step","fall"]) → [0,0]
    solve(["step","step"]) → [2,0]

### Client follow-up

A checkpoint is saved before a map update. How should loading handle a missing checkpoint?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Ability cooldown

Game Design · Brief 3 of 3

A puzzle game limits how often a player can scan for clues.

Requests arrive in sorted integer seconds. Accept the first request then require at least 3 seconds since the last accepted scan. Return accepted times.

### Acceptance

    solve([0,2,3,4,6]) → [0,3,6]
    solve([]) → []
    solve([7,7]) → [7]
    solve([1,3,4]) → [1,4]

### Client follow-up

The game pauses during cooldown. Should cooldown use play time or wall time, and why?

### Delivery

Run node check.cjs from this folder. 

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Weather station logger

Raspberry Pi · Brief 1 of 3

An offline station queues readings during link outages.

Each integer is a reading except −1, which confirms upload of all pending data. Return unconfirmed readings since the last confirmation in original order.

### Acceptance

    queue([22,23,-1,24]) → [24]
    queue([]) → []
    queue([0,1]) → [0,1]
    queue([-1,-1]) → []
    queue([1,-1,2,-1,3]) → [3]

### Client follow-up

An upload acknowledgement is lost. What stable event key would make a resend harmless?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Visitor counter

Raspberry Pi · Brief 2 of 3

An exhibit records a sampled active-high digital input.

Assume the previous input was low. Return number of low-to-high transitions in this already debounced binary trace.

### Acceptance

    visits([0,1,1,0,1]) → 2
    visits([]) → 0
    visits([1,1]) → 1
    visits([0,0]) → 0
    visits([1,0,1]) → 2

### Client follow-up

The door sensor starts high after a reboot. How would you avoid a false first count?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Greenhouse fan simulator

Raspberry Pi · Brief 3 of 3

A virtual greenhouse display needs stable fan recommendations around a temperature threshold.

Start off. Switch on at 30 °C or above, off at 25 or below and keep the last setting between. Return the 0/1 state after each reading.

### Acceptance

    fan([30,28,25]) → [1,1,0]
    fan([26,29]) → [0,0]
    fan([]) → []
    fan([32,26,27]) → [1,1,1]

### Client follow-up

Temperature samples go missing. Which status would distinguish stale data from a stable setting?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Button debounce timer

Arduino · Brief 1 of 3

A demo panel should count deliberate taps once.

intLast and now are ticks 0–999 on a simulated 1000 ms clock with less than one cycle elapsed. Return 1 only for a high input and at least 50 ms elapsed.

### Acceptance

    accept(0, 49, 1) → 0
    accept(0, 50, 1) → 1
    accept(990, 45, 1) → 1
    accept(2, 80, 0) → 0
    accept(970, 5, 1) → 0

### Client follow-up

The controller can sleep longer than a full clock cycle. Why does a single wrapped timestamp become ambiguous?

### Delivery

Use a C++17 project. The file contains application logic for your own test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## LED level gauge

Arduino · Brief 2 of 3

A museum display maps a ten-bit dial reading to eight evenly sized bands.

Return bands 1 to 8 for codes 0 through 1023, with 128 codes per band. Return 0 for invalid input.

### Acceptance

    bars(0) → 1
    bars(127) → 1
    bars(128) → 2
    bars(1023) → 8
    bars(1024) → 0
    bars(-1) → 0

### Client follow-up

A dial sits between two bands. How could a hysteresis band reduce flicker?

### Delivery

Use a C++17 project. The file contains application logic for your own test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Light sensor smoothing

Arduino · Brief 3 of 3

A virtual lamp uses the previous estimate and a new sample.

Return the weighted average with weight 3 for previous and 1 for sample, rounding halves up. Preserve previous if sample is outside 0…1023.

### Acceptance

    smooth(100, 200) → 125
    smooth(0, 2) → 1
    smooth(1, 0) → 1
    smooth(4, -1) → 4
    smooth(100, 1024) → 100
    smooth(1023, 1023) → 1023

### Client follow-up

The first sample is invalid. How would you initialise the reading without inventing a valid measurement?

### Delivery

Use a C++17 project. The file contains application logic for your own test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Timer period designer

STM32 · Brief 1 of 3

A simulated timer needs a precise sample rate.

For a positive integer tick frequency clock and desired rate, return ticks per period minus one. Return −1 for a nonexact division or more than 65536 ticks or nonpositive inputs.

### Acceptance

    reload(1000, 10) → 99
    reload(1000, 3) → -1
    reload(65536, 1) → 65535
    reload(65537, 1) → -1
    reload(5, 0) → -1
    reload(1, 1) → 0

### Client follow-up

The required period is not exactly representable. How would you report the nearest possible rate and error?

### Delivery

Use a C++17 project. The file contains application logic for your own test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## DMA buffer cursor

STM32 · Brief 2 of 3

A virtual acquisition loop fills alternating halves of a buffer.

Given nonnegative total samples written and positive even size, return the half (0 or 1) that receives the next sample. Invalid inputs return −1.

### Acceptance

    half(0, 8) → 0
    half(4, 8) → 1
    half(8, 8) → 0
    half(15, 8) → 1
    half(1, 3) → -1
    half(-1, 8) → -1

### Client follow-up

The producer overtakes the consumer. What extra counter could reveal missed buffer cycles?

### Delivery

Use a C++17 project. The file contains application logic for your own test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## ADC voltage display

STM32 · Brief 3 of 3

A calibration interface shows a twelve-bit measurement in millivolts.

Scale raw 0…4095 to 0…ref mV rounding to nearest. Reject invalid raw or reference outside 1…5000 with −1. int is 32 bits here.

### Acceptance

    voltage(0, 3300) → 0
    voltage(4095, 3300) → 3300
    voltage(2048, 3300) → 1650
    voltage(4096, 3300) → -1
    voltage(10, 0) → -1

### Client follow-up

The reference voltage changes over time. How would you record calibration metadata with each sample?

### Delivery

Use a C++17 project. The file contains application logic for your own test driver.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Address conflict register

I²C · Brief 1 of 3

A lab has a list of planned seven-bit device addresses on one bus.

Return each repeated address once, sorted ascending. Assume all supplied addresses are valid and fixed.

### Acceptance

    conflicts([72,64,72]) → [72]
    conflicts([36,36,36]) → [36]
    conflicts([]) → []
    conflicts([40,32,32,40]) → [32,40]

### Client follow-up

Two sensors have fixed identical addresses. How would you separate the channels in a simulated topology?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Sensor command decoder

I²C · Brief 2 of 3

A bench app logs the address byte after each start condition.

Return [address,direction] pairs. Seven-bit address occupies the upper bits and 1 means read. Replace invalid bytes with [-1,-1].

### Acceptance

    decode([144,145]) → [[72,0],[72,1]]
    decode([]) → []
    decode([-2,256]) → [[-1,-1],[-1,-1]]
    decode([80]) → [[40,0]]

### Client follow-up

The log now includes an extra direction column. How would you detect records that disagree with the address byte?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Transfer completion audit

I²C · Brief 3 of 3

A simulator records controller acknowledgements after received data bytes.

Here 1 means ACK and 0 means NACK. For a positive count require exactly count flags, ACK for each nonfinal byte and NACK for the final byte. Return 1 if correct, else 0.

### Acceptance

    complete([1,0], 2) → 1
    complete([0], 1) → 1
    complete([1,1], 2) → 0
    complete([], 0) → 0
    complete([1,0], 3) → 0

### Client follow-up

The trace ends before the last byte. How would you distinguish a truncated read from an invalid final flag?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Bus contention trace

RS-485 · Brief 1 of 3

A technician records two driver-enable signals on a shared half-duplex pair.

Each millisecond has [driverA,driverB] flags. Return zero-based times when both drivers were enabled.

### Acceptance

    overlap([[1,0],[1,1],[0,0]]) → [1]
    overlap([]) → []
    overlap([[1,1],[1,1]]) → [0,1]
    overlap([[0,1]]) → []

### Client follow-up

The trace has irregular sample spacing. How would you calculate time in contention rather than sample count?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Turnaround margin audit

RS-485 · Brief 2 of 3

A logger records end-of-request and start-of-reply times.

For each [end,start] in microseconds, subtract required guard time from the actual gap. Return the lowest signed margin, or zero if empty.

### Acceptance

    margin([[10,20],[21,30]], 10) → -1
    margin([[15,10]], 2) → -7
    margin([], 1) → 0
    margin([[0,20]], 8) → 12

### Client follow-up

Timestamps wrap within an exchange. Which additional timing information would resolve the gap?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Line occupancy meter

RS-485 · Brief 3 of 3

A plant estimates utilisation on a shared serial link.

Assume 10 bits per byte. Return integer percent of bit capacity consumed, rounded down. Keep results above 100. Return −1 for nonpositive baud or seconds. Sizes are nonnegative bytes.

### Acceptance

    load([40,60], 1000, 2) → 50
    load([120], 1000, 1) → 120
    load([], 9600, 1) → 0
    load([100], 0, 1) → -1
    load([1], 9600, 0) → -1

### Client follow-up

One retry adds extra traffic. How would you estimate its effect on the remaining capacity?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Meter map translator

Modbus · Brief 1 of 3

A vendor documents holding registers starting at 40001 and ending at 40100.

Return the zero-based starting offset if a positive count fits entirely inside this map. Otherwise return −1.

### Acceptance

    offset(40001, 2) → 0
    offset(40100, 1) → 99
    offset(40100, 2) → -1
    offset(40000, 1) → -1
    offset(40032, 0) → -1

### Client follow-up

A vendor uses zero-based register numbers. Where would you isolate the new addressing convention?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Response classifier

Modbus · Brief 2 of 3

A meter app expects a read holding registers response from one known unit.

Return WRONG if unit differs. Return EXCEPTION for function 131. Return OK for function 3 with positive even byte count at most 250. Otherwise return BAD. These are parsed fields only.

### Acceptance

    status(7, 7, 3, 4) → "OK"
    status(7, 8, 131, 1) → "WRONG"
    status(7, 7, 131, 1) → "EXCEPTION"
    status(7, 7, 3, 3) → "BAD"
    status(7, 7, 3, 252) → "BAD"

### Client follow-up

The client now requests a known count of registers. What extra check detects a short but even reply?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Coil status display

Modbus · Brief 3 of 3

A facility dashboard needs the first few coil states from an already verified reply.

Return the first count bits from the byte, least significant first. Return [] if the byte is invalid or count is outside 1…8.

### Acceptance

    coils(5, 4) → [1,0,1,0]
    coils(128, 8) → [0,0,0,0,0,0,0,1]
    coils(256, 1) → []
    coils(1, 0) → []
    coils(255, 2) → [1,1]

### Client follow-up

A device returns several bytes. How would you handle padding after the last requested coil?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Port capacity plan

Networking · Network+ · Brief 1 of 3

A branch office needs room for expansion on switches of identical size.

Reserve uplinks on every switch. Add 20 percent growth to nonnegative device count, rounding up. Return the smallest number of switches or −1 if no client ports remain.

### Acceptance

    switches(10, 8, 2) → 2
    switches(11, 8, 2) → 3
    switches(0, 24, 2) → 0
    switches(2, 2, 2) → -1
    switches(20, 24, 2) → 2

### Client follow-up

Each room has its own switch. Why could rounding at the site level underestimate required equipment?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## DHCP pool audit

Networking · Network+ · Brief 2 of 3

An administrator needs an offline count of available addresses in a classroom pool.

Inputs are last octets of an inclusive host range. Return the count remaining after removing distinct reservations inside the range. A reversed range has zero addresses.

### Acceptance

    free(10, 15, [10,10,16]) → 5
    free(20, 20, [20]) → 0
    free(30, 20, []) → 0
    free(1, 5, [2,5]) → 3
    free(10, 10, []) → 1

### Client follow-up

Some addresses have active leases as well as reservations. How would you avoid subtracting them twice?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.

## Link service report

Networking · Network+ · Brief 3 of 3

A support lead reviews an offline log of response times.

−1 represents a lost observation. Return [lossPercent,meanSuccessfulMs] rounded down. Use −1 for an unavailable mean. With no samples return [0,-1].

### Acceptance

    service([10,-1,21]) → [33,15]
    service([-1,-1]) → [100,-1]
    service([]) → [0,-1]
    service([0,3]) → [0,1]

### Client follow-up

The average latency looks good during an outage. What else should the dashboard show?

### Delivery

Run python3 check.py. The example uses Python 3.

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.
