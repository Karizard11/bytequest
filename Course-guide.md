# ByteQuest 10.0.6 · Course guide

**65 Academy courses · 6,500 lessons · 45 project tracks · 4,500 activities · 147 course capstones · 10 field capstones · 6 graduation projects**

## Getting around

- Choose **Which language?** from Courses or **Real-world uses** inside a lesson. Compare the tools and take on 19 project challenges. Your XP panel tracks all 38 decisions.
- In Learn, choose **Explore the code** for a guided explanation. **Try a change** runs a separate preview. Some examples let you enter a word or move a slider. These experiments leave your code and XP unchanged.
- Practice highlights the edit to make. If the output differs, compare Yours and Goal. Open Runner message for technical details or use Go to line when a line number is available.
- Search for Ruby or PHP to practice blocks, classes, form validation or JSON. The first 15 topics can be compared with Rust, Go and Lua.
- If this is your first time, open **Island**, build the Harbor and choose **Try it with Pip**. For a complete course, choose **Courses → Start Python**.
- Use **Find** or Ctrl / ⌘ + K. Try “weigh a batch”, “JavaScript”, “SQL” or “pvlib”. Filter by section, use the arrow keys to select a result, then press Enter.
- Use the top-left arrow or Alt + Left to return to your last screen. The in-game Back list and library filters last for this session. Your most recent activities are saved.
- The XP counter opens **My progress** with recent work, completions and shortcuts. The menu beside the current lesson opens the course outline. Previous and Next move between lessons.
- On small screens use **Task**, **Code** and **Output** to jump between sections. Use the level button in Arcade to change levels. Resetting a search leaves your progress alone.

## Cargo Yard

Open Island → Challenges → Cargo Yard. Pick Python or JavaScript. Each language keeps its own work. Try the starter, then look at the first failed crate. Step selects another input. Replay shows one crate at a time. Write any implementation that passes the checks and earns 25 XP. The game saves the latest passing program in Portfolio.

You can earn 1,000 XP across 20 missions in each of two languages. Mystery shipments add up to 400 bonus XP. A failed attempt adds the mission to island practice. Passing clears the reminder. The button above the scanner lists all missions.

### Follow your own code

Choose mission 14, Weigh a batch. Try the starting function on the first crate. The target is 10. Select Code steps to trace your own function on just that input. Advance with Next step or the arrow keys. Watch total as each weight arrives. Does the assignment replace the total or add to it? Try changing the operation, then run the belt again.

Select a line to jump to its next recorded visit. A dimmed line has no recorded visit in this run. The debugger records up to 160 steps and displays simple local values. Larger values are shortened. Some JavaScript expressions, including compact arrow functions, may produce only a final result. The original Run belt checks decide the score.

### Take a mystery shipment

Complete the ordinary mission, then open Mystery shipment. Pick the result you expect for the first crate. Check the explanation, run all five new inputs, then shuffle to try again. The game saves your mystery draft separately. You can earn one star and 10 bonus XP per mission per language. Return to lesson restores the ordinary exercise.

### First signals

**01 · Power the scanner**  Every crate has a weight in kilograms. Send the same weight back to the scanner.

**02 · Pack the crate**  The wooden case weighs 2 kg. Return the combined weight of the case and its contents.

**03 · Fill the hold**  Return the number of slots still free. The first input is the total number of slots and the second is the number already taken.

**04 · Print the invoice**  Each box costs price credits. Add a single handling fee of 3 credits to the whole order. Return the total.

### Gate logic

**05 · Test the lift**  The lift can carry up to 10 kg, including exactly 10. Return a Boolean indicating whether this crate fits.

**06 · Check the seal**  Approve a crate only if its weight is positive and no greater than the supplied limit. A zero reading means the scale failed.

**07 · Choose a lane**  Return the text "heavy" for crates over 8 kg. Every other crate goes to "light".

**08 · Divert a shipment**  Send anything over 12 kg or labelled "glass" to "manual". Return "auto" for everything else.

### Label shop

**09 · Read a prefix**  Return just the first character of each nonempty label. It tells the crew which dock to visit.

**10 · Clean the labels**  Remove spaces from both ends, then convert the label to uppercase. Keep spaces between words.

**11 · Split a barcode**  Each barcode has the form "zone-item". Return the item text after the single dash. Preserve leading zeroes.

**12 · Build the tracking ID**  Join the zone, a dash and the numeric shipment number into one piece of text.

### Loading bay

**13 · Count the shipment**  The input holds one weight per crate. Return the number of crates, including any zero readings.

**14 · Weigh a batch**  Return the sum of all crate weights. An empty batch weighs zero.

**15 · Pull heavy crates**  Return a new collection containing only weights greater than 4, in their original order. Keep duplicates.

**16 · Protect the glass**  A protective cover adds 2 kg to every crate. Return all new weights in order.

### Night shift

**17 · Read a manifest**  Each crate is a record with "zone" and "weight" fields. Return only the zone text.

**18 · Apply a priority fee**  Charge 2 credits per kilogram. A crate with speed "rush" also pays a flat 5 credits. Return the total.

**19 · Find a missing crate**  Return the index of the first matching label. If no match exists, return -1.

**20 · Last train out**  Load crates in order. Stop at the first crate that would exceed capacity, even if a later one fits. Return the number loaded. Weights are positive.

**Project studio** adds 14 six-lesson project courses and 31 five-lesson specialist workshops. Together they have 239 guided repairs and 45 rebuilds. The eight districts connect these topics to a working ferry service.

## Your first half hour

1. Search Find for Last Ferry. Predict which passengers will board, change one Python expression, then run the boat. If a symbol is unfamiliar, open Courses → Python and start with the first lesson.
2. Try Projects → Debugging for beginners. Make the gate accept the last valid passenger. Explain what changes when a party exactly fills the ferry, then try a party of zero.
3. Open Island → Sailing → 3D city. Pick a district to see its skill tree. Practice the recommended concepts in Courses before starting its challenge. You can explore the entire map from day one.
4. Use Dispatch. Keep the group and sunlight fixed, then change how many people are already aboard. Compare the outcome with a nearly empty boat. Dispatch uses saved solutions for supported rules and supplies starter rules until you replace them.
5. Open Sandbox to experiment without affecting a challenge. Save your code with Portfolio. For progress, drafts and unlocks use the backup option in Settings on Mac, Linux and the web. On Windows, use Save and exit and back up Saved/SaveGames/Adventure.sav. Keep a backup before importing on another device.

## Good coding practice

Choose Courses → Code practice to compare two solutions. Start with the typical input, then check an edge case. Each of the 38 reviews awards 10 XP once. The two results are worked examples. Use Related lesson to write and run your own code in the relevant lab.
For encapsulation, open Java → Encapsulation & code practice. Compare a public wallet with a private one. Try spending two credits and then assigning a negative balance. In Java · Object design, lesson 12 asks you to protect the field and implement spending yourself. Try the same task in C#, C++, JavaScript or Python. Python uses a naming convention for internal fields. JavaScript can use a private # field.
When you finish a mission, use Improve my code for quick local hints. Pick one change, rerun tests and check that a second call behaves correctly. Completed stages are worth 5 XP for Learn, 10 for Practice and 25 for Mission in any order.

## Design your first game

1. Choose Courses → Level Studio. Paint walls and crystals. To move the start or the portal, choose that tool and select its new square. Path clears a wall or crystal. Undo steps back through edits while the studio is open.
2. Keep three crystals and try blocking the tile below the portal. Why does the route disappear? Undo, then compare the shortest route with the move limit. A wrong turn and a step back use two moves.
3. Playtest with arrows, WASD, the on-screen controls or a tap on an adjacent tile. The first legal move counts as an attempt. Hint suggests a single step. Edit one thing and test again. Compare the previous figures before the next round of edits.
4. Read Inside ByteQuest for six examples from the game itself. Open Game Design. Its original 30 coding lessons include studio questions.
5. In the last original Game Design mission, write outcome in Mission and open Try in Level Studio from that stage. Finish a run. Check my rule runs your JavaScript against each step and reports a mismatch. Try to win with exactly zero moves left, then repeat with a detour.

One level layout and its test totals are saved on this device. Changes reset the current totals. A run, the undo list and the previous comparison last only in the open studio. Beat an edited level to earn 10 XP once.

## How progress works

- Follow the map from Harbor through Commerce, Data centre, Solar farm, Research lab, Robotics, Design studio and Operations. Last Ferry has five stops. Other districts have their own challenges. Completing a district earns 100 XP. Visit Portfolio to inspect unlocks.
- Use the practice reminder to return to a difficult task. A review offers local suggestions. Check the feedback yourself by trying a boundary case or a simpler implementation. The suggestions use rules and cannot certify code quality.
- Debugging for beginners runs eight Python gate checks. Other project repairs compare your edit to the supplied reference. A different valid implementation may fail. After completing the guided repairs, rebuild the missing pieces independently. Use the project kit to run alternatives with real tools. Each folder has a README and a reference implementation. Work on a copy, especially for Git exercises.
- Sunrise Bay uses a shared local 3D renderer. The Windows Unreal edition also contains the original native city. The scientific Python labs can take longer to start. Local saves are specific to the device and edition.

## Academy

Use the search field in Courses to open any lesson by title. The original coding lessons have a worked example, a practice edit and an independent mission. You can switch between stages without losing your code. Use the chapter shortcuts to start at a particular topic. Your existing lessons, XP and drafts carry over within the same edition. Former final projects are now milestones.

## Sunrise Bay

Select Island to open the town. Build the Harbor, try the cargo prediction and write a rule in Python or JavaScript. Advance a shift to see the simulated economy use your code. Graduation links client projects with town integrations.

## Real-world capstones

Choose Course capstones from an outline to see three briefs. Open Projects → 10 field capstones to build, test and deliver a complete program. Use the client briefs at the end of this guide. Each accepted portfolio includes a CLI and CSV report tool.

## Captain’s chart

Choose Island → Sailing, then pick a port and course. Complete a Reef Rally route and one full lesson or course capstone for its beacon. The 3D city button returns to the original districts. See Sailing guide.md for the 147 routes and autopilot instructions.

## Choose a starting point

| Goal | Suggested route |
| --- | --- |
| Learn to program | Python → Object-Oriented Programming → Data Structures → Algorithms |
| Build web pages | HTML → CSS → JavaScript → Frontend → TypeScript → React |
| Store and serve data | JavaScript → Node.js → Backend → SQL → Database Design → System Design |
| Design maintainable software | JavaScript → Architecture → Software Testing → SOLID Principles → Design Patterns |
| Compare typed languages | Pick C#, C++ or Java. The three courses can be studied independently. |
| Analyze readings | Python → Data Structures → Data Analysis → SQL |
| Process text | JavaScript → Regular Expressions → Functional Programming → Software Testing |
| Explore energy and forecasts | Python → Data Analysis → Scientific Python → Machine Learning or Solar Energy |
| Prepare chart data | JavaScript → JavaScript Libraries |
| Build a game | Level Studio → JavaScript → Game Design → Three.js or Blender Python |
| Build a sensor network | Raspberry Pi or Arduino → STM32 → I²C → RS-485 → Modbus → Networking (Network+) |
| Make 3D models | JavaScript → Three.js or Python → Blender Python |
| Compare objects | Start with one language, then try the same lesson in another using the language switcher. |

## How to study a three-stage coding lesson

1. Start with Learn. Predict the result and run the example. Use Lesson notes & terms to look up unfamiliar words.
2. Select Practice. Replace the highlighted part. Before running, say what you expect to change and why.
3. Open Mission and write your own solution. In function exercises, Compare test cases shows the arguments and expected returns. New function workshops also show what the example would return for those inputs.
4. Try a boundary case. For a list, try no entries. For a price cutoff, try the exact limit. After passing, close the solution and try explaining your code line by line.

## Lab tools

- **New labs** shows all eleven new courses. For scientific Python, wait for the local packages to load on the first run. No package installation or internet connection is needed.
- **3D modeling** uses real Three.js and a teaching simulation of Blender Python. Run a scene, drag it to orbit, and zoom with the wheel. Use the separate 3D Workshop for native Blender scripts.
- **Objects** teaches the same 30 designs in five languages. The Java, C# and C++ labs interpret a limited subset of each language.
- **Walkthrough** explains each highlighted part of the worked example.
- **Full program** puts C#, C++ and Java exercises inside a complete file. The practice labs implement a limited subset. After running, use **Follow the values** to see assignments and decisions.
- **Algorithm lab** plays two step-by-step demonstrations for each of the first ten algorithm lessons. Run your own Python in the editor to check your solution.
- **Data** shows the starting tables and their relationships. The SQLite database resets each run. Your draft stays saved.
- **Design review** in SQL, Database Design, Architecture and Software Testing lets you compare two decisions and see the consequences.

Rust and Go use small offline teaching interpreters. Full program shows the surrounding file. Lua uses Fengari with base, math, string, table and UTF-8 tools. Ruby 3.3 and PHP 8.3 run locally with WebAssembly. Try all five in Sandbox. The Language Kit includes complete programs and alternate inputs.

## Course directory

All 110 paths have ten modules with ten activities each. Each heading below is followed by its module projects in order. For example, the eighth module covers entries 71 to 80. Use Find to jump to a lesson by title.

**How to use the checks**

- **Courses** opens 65 Academy courses. Start with Python if you are new to coding. Choose **DevOps** for Linux, Git, CI/CD, containers, infrastructure as code and site reliability. These labs are offline scenarios. No accounts or installations are needed.
- **Projects** opens 45 Studio tracks. Open a track to follow its modules or choose **Project repairs & build** to open the original repair workspace.
- Explore the example on **Learn** before attempting a question. Coding labs test results, while guided file repairs can also require a particular structure. Build and checkpoint tasks include guided reuse of earlier exercises and their tests.
- The expanded exercises award XP on the first successful attempt only. Exploring the Learn examples is ungraded. Revealing a full solution can mark a pass **Guided**. Complete a fresh attempt without help to clear that marker. Use **Export work** after a new activity to keep your review and answers.
- Each path ends with a cumulative assessment. The 147 original client briefs, 10 field projects and six graduation projects are additional activities.

## 100-lesson paths

### Python

No experience needed. Start here if you’ve never written code. Build a working expedition inventory.

- **1–10**  Crew welcome board
- **11–20**  Supply receipt
- **21–30**  Ticket eligibility
- **31–40**  Manifest counter
- **41–50**  Ferry unloading rule
- **51–60**  Cargo record importer
- **61–70**  Inventory undo
- **71–80**  Duplicate tag report
- **81–90**  Dispatch export
- **91–100**  Sensor change bulletin

### JavaScript

No experience needed. Learn how programs make decisions, process lists and respond to events.

- **1–10**  Live score log
- **11–20**  Ticket summary
- **21–30**  Team roster
- **31–40**  Score transform
- **41–50**  Local results feed
- **51–60**  Fair play audit
- **61–70**  Ranked medal table
- **71–80**  Roster change history
- **81–90**  Player profile export
- **91–100**  Offline leaderboard

### HTML

No experience needed. Give a web page meaning with headings, navigation, images and forms.

- **1–10**  Ferry departure page
- **11–20**  Island route index
- **21–30**  Workshop navigation
- **31–40**  Festival directory
- **41–50**  Exhibit guide
- **51–60**  Historical timetable
- **61–70**  Multi-stop booking
- **71–80**  Meal selections
- **81–90**  Passenger request form
- **91–100**  Accessible registration

### CSS

Start with HTML. Style a page, arrange content and adapt a layout to different screens.

- **1–10**  Harbor sign
- **11–20**  Notice card
- **21–30**  Ticket row
- **31–40**  Responsive crew grid
- **41–50**  Reading panel
- **51–60**  Manifest links
- **61–70**  Expandable status panel
- **71–80**  Keyboard action row
- **81–90**  Adaptive filters
- **91–100**  Workshop toolbar

### Frontend

After HTML, CSS and JavaScript. Connect a visible page to JavaScript. Make controls respond to people.

- **1–10**  Interactive berth sign
- **11–20**  Passenger counter
- **21–30**  Booking preview
- **31–40**  Editable packing list
- **41–50**  Manifest word budget
- **51–60**  Local file finder
- **61–70**  Quantity picker
- **71–80**  Accessible arrivals carousel
- **81–90**  Route status navigation
- **91–100**  Offline boarding board

### React

After JavaScript and HTML. Build a screen out of components that remember and update information.

- **1–10**  Static harbor view
- **11–20**  Crew list
- **21–30**  Live crew search
- **31–40**  Shared passenger form
- **41–50**  Profile preview
- **51–60**  Searchable manifest
- **61–70**  Cargo stepper
- **71–80**  Rotating duty list
- **81–90**  Shared boarding status
- **91–100**  Boarding dashboard

### Node.js

After JavaScript. Explore modules, files, events and requests in an offline Node simulator.

- **1–10**  Port selection CLI
- **11–20**  Read a local roster
- **21–30**  Arrival event log
- **31–40**  Status endpoint
- **41–50**  Audit log writer
- **51–60**  Manifest catalog
- **61–70**  Dispatch command
- **71–80**  Event counter
- **81–90**  Schedule server
- **91–100**  Local roster service

### Backend

After JavaScript and Node.js. Design an API that checks input and manages records in a simulated service.

- **1–10**  Read-only route
- **11–20**  Catalog query
- **21–30**  New booking endpoint
- **31–40**  Quest listing
- **41–50**  Search result navigation
- **51–60**  Profile editor
- **61–70**  Retry-safe order
- **71–80**  Seat allocation
- **81–90**  Cached inventory
- **91–100**  Booking service handoff

### SQL

No experience needed. Read and combine real tables. Turn a flight log into a report that works as the fleet grows.

- **1–10**  Departure filter
- **11–20**  Unique pilot list
- **21–30**  Hours by base
- **31–40**  Staffing summary
- **41–50**  Risk bands
- **51–60**  Callsign directory
- **61–70**  Daily manifest
- **71–80**  Unassigned roster
- **81–90**  Shift comparison
- **91–100**  Regional standings

### Database Design

After SQL. Model relationships, enforce constraints and change a database without losing records.

- **1–10**  Airport registry
- **11–20**  Dock directory
- **21–30**  Seat reservation
- **31–40**  Booking migration
- **41–50**  Flight check-in
- **51–60**  Airline codes
- **61–70**  Hangar rates
- **71–80**  Passenger contacts
- **81–90**  Certification register
- **91–100**  Concurrent seat allocation

### Architecture

After JavaScript. Separate business rules, data access and side effects in a JavaScript booking service.

- **1–10**  Fare calculator
- **11–20**  Reservation lifecycle
- **21–30**  Shipping quote
- **31–40**  Booking workflow
- **41–50**  Client adapter
- **51–60**  Departure history
- **61–70**  Import service
- **71–80**  Discount approval
- **81–90**  Capacity ledger
- **91–100**  Award delivery service

### Software Testing

After JavaScript. Write tests that catch broken implementations, protect edge cases and support refactoring.

- **1–10**  Fee waiver threshold
- **11–20**  Guest list sort
- **21–30**  Booking notifier
- **31–40**  Account credit tests
- **41–50**  Parcel weight tiers
- **51–60**  Label parser
- **61–70**  Local search
- **71–80**  CSV import contract
- **81–90**  Profile validation
- **91–100**  Shipping regression suite

### C#

No experience needed. Control a beacon with typed variables, lists and methods in a C# practice lab.

- **1–10**  Beacon status line
- **11–20**  Beacon mode selector
- **21–30**  Readings buffer
- **31–40**  Beacon configuration
- **41–50**  Supply invoice
- **51–60**  Temperature display
- **61–70**  Charge calculator
- **71–80**  Station summary
- **81–90**  Configuration reader
- **91–100**  Async beacon dashboard

### C++

No experience needed. Drive a rover with integer math, vectors, loops and reusable C++ functions.

- **1–10**  Telemetry header
- **11–20**  Route label parser
- **21–30**  Rover sample viewer
- **31–40**  Rover command parser
- **41–50**  Image row planner
- **51–60**  Nearest reading
- **61–70**  Terrain cost table
- **71–80**  Sensor buffer
- **81–90**  Rover log writer
- **91–100**  Bounded route planner

### Java

No experience needed. Calculate ticket prices using Java strings, arrays, ArrayList and static methods.

- **1–10**  Fare display
- **11–20**  Ticket type lookup
- **21–30**  Seat manifest
- **31–40**  Fare card class
- **41–50**  Ticket batch
- **51–60**  Protected wallet
- **61–70**  Transit pricing engine
- **71–80**  Station report
- **81–90**  Journey importer
- **91–100**  Ticketing service

### TypeScript

After JavaScript. Use the type checker to catch mismatched inputs and model events before your code runs.

- **1–10**  Typed points award
- **11–20**  Team roster
- **21–30**  Payment display
- **31–40**  Typed event log
- **41–50**  Summary library
- **51–60**  Coordinates decoder
- **61–70**  JSON importer
- **71–80**  Profile editor
- **81–90**  Feature flag registry
- **91–100**  Receipt service

### Object-Oriented Programming

After Python. Give Python objects responsibilities. Practice encapsulation, composition and polymorphism.

- **1–10**  Cargo hold
- **11–20**  Container registry
- **21–30**  Carrier interface
- **31–40**  Inspectable hold
- **41–50**  Item collection
- **51–60**  Pricing rules
- **61–70**  Safe reservation
- **71–80**  Wallet transfer
- **81–90**  Discount service
- **91–100**  Shopping cart

### Data Structures

After Python. Choose a stack, queue, set, dictionary, tree or graph for the task. Code it in Python.

- **1–10**  Editor history
- **11–20**  Support desk
- **21–30**  Folder navigator
- **31–40**  Route editor
- **41–50**  Fixed-size event history
- **51–60**  Inventory lookup
- **61–70**  Compressed sensor archive
- **71–80**  Warehouse occupancy
- **81–90**  Air route map
- **91–100**  Two-way transit planner

### Algorithms

After Data Structures. Trace searches and sorting. Use Python to find a shortest path and compare running costs.

- **1–10**  Manifest search
- **11–20**  Rolling capacity
- **21–30**  Island explorer
- **31–40**  Nearest open dock
- **41–50**  Leaderboard pass
- **51–60**  Two sorted feeds
- **61–70**  Power peak report
- **71–80**  Two-crate matching
- **81–90**  Common batch sizes
- **91–100**  Best trading window

### SOLID Principles

After JavaScript and Architecture. Explore five principles for changing responsibilities and replacing dependencies in JavaScript.

- **1–10**  Discount policy
- **11–20**  Receipt printer
- **21–30**  Request boundary
- **31–40**  Shipping dispatcher
- **41–50**  Policy registry
- **51–60**  Substitution suite
- **61–70**  Read-only catalog
- **71–80**  Notification port
- **81–90**  Replayable booking
- **91–100**  Awards workflow

### Design Patterns

After JavaScript and Architecture. Build factories, adapters and observers, then connect them in a JavaScript event pipeline.

- **1–10**  Freight calculator
- **11–20**  Undoable event log
- **21–30**  Order entry
- **31–40**  Theme factory
- **41–50**  Asset catalog
- **51–60**  Scene tree
- **61–70**  Returns processor
- **71–80**  Panel history
- **81–90**  Order eligibility
- **91–100**  Versioned change history

### System Design

After JavaScript and Backend. Model capacity, caching, retries and overload with small JavaScript simulations.

- **1–10**  Worker pool
- **11–20**  Read cache
- **21–30**  Dispatch service
- **31–40**  Capacity worksheet
- **41–50**  Latency budget
- **51–60**  Partition map
- **61–70**  Replica dashboard
- **71–80**  Retry simulator
- **81–90**  Admission controller
- **91–100**  Resilient dispatch

### Data Analysis

After Python. Use Python to clean measurements, compare samples and report trends.

- **1–10**  Sensor inventory
- **11–20**  Outlier review
- **21–30**  Variation report
- **31–40**  Station directory
- **41–50**  Cleaning pipeline
- **51–60**  Rank distribution
- **61–70**  Daily movers
- **71–80**  Rolling trend
- **81–90**  Forecast scorecard
- **91–100**  Decision bulletin

### Regular Expressions

After JavaScript. Read patterns in JavaScript. Validate forms, extract fields and parse a route manifest.

- **1–10**  Callsign filter
- **11–20**  Fixed label validator
- **21–30**  Inventory code
- **31–40**  Name tokenizer
- **41–50**  Measurement extractor
- **51–60**  Manifest field
- **61–70**  Repeated label checker
- **71–80**  Log cleanup
- **81–90**  Route notes
- **91–100**  Route importer

### Functional Programming

After JavaScript. Compose functions and transform data without changing your inputs. Uses JavaScript.

- **1–10**  Queue builder
- **11–20**  Route selection
- **21–30**  Preference merger
- **31–40**  Score total
- **41–50**  Score bands
- **51–60**  Paired readings
- **61–70**  Ranking rules
- **71–80**  Discount builder
- **81–90**  Profile update
- **91–100**  Replayable score engine

### Scientific Python

After Python and Data Analysis. Analyze real arrays with NumPy, clean tables with pandas and calculate trends with SciPy.

- **1–10**  Reading matrix
- **11–20**  Calibration table
- **21–30**  Step change audit
- **31–40**  Weather table
- **41–50**  Telemetry cleanup
- **51–60**  Station baseline
- **61–70**  Hourly comparison
- **71–80**  Trend report
- **81–90**  Pump volume audit
- **91–100**  Interval energy notebook

### Machine Learning

After Scientific Python. Learn features, training, test sets and evaluation. Train scikit-learn models on small datasets.

- **1–10**  Demand question
- **11–20**  Baseline scorecard
- **21–30**  Preprocessing pipeline
- **31–40**  Linear forecast
- **41–50**  Model comparison
- **51–60**  Alert policy
- **61–70**  Fault detection
- **71–80**  Validation plan
- **81–90**  Segment analysis
- **91–100**  Forecast handoff

### Solar Energy · pvlib

After Scientific Python. Use pvlib and pandas for solar position, panel orientation, temperature and energy yield.

- **1–10**  Sun position chart
- **11–20**  Johannesburg site file
- **21–30**  Clear-day reference
- **31–40**  Orientation study
- **41–50**  Surface budget
- **51–60**  Plane-of-array report
- **61–70**  Cell temperature profile
- **71–80**  DC temperature study
- **81–90**  Clipping report
- **91–100**  Yield audit

### Three.js

After JavaScript. Build real JavaScript meshes, then orbit the results, compare geometry and assemble a solar garden.

- **1–10**  Orbiting exhibit
- **11–20**  Booth model
- **21–30**  Low-poly plaza
- **31–40**  Movable bridge
- **41–50**  Resizable exhibit
- **51–60**  Station clock
- **61–70**  Sunlit stand
- **71–80**  Selectable depot
- **81–90**  Harbor tour
- **91–100**  Interactive solar garden

### Blender Python

After Python. Learn bpy through a simulated subset. Inspect your model, then use the included scripts in Blender.

- **1–10**  Reusable prop
- **11–20**  Ring stand
- **21–30**  Low-poly beacon
- **31–40**  Scene organizer
- **41–50**  Prop size audit
- **51–60**  Animated mast
- **61–70**  Product render
- **71–80**  Warehouse racks
- **81–90**  Modular garden
- **91–100**  Game-ready prop pack

### JavaScript Libraries

After JavaScript. Process lists with Lodash and prepare chart data with d3-array.

- **1–10**  Batch loader
- **11–20**  Inventory reconciliation
- **21–30**  Departure breakdown
- **31–40**  Public timetable
- **41–50**  Item directory
- **51–60**  Daily chart
- **61–70**  Trend markers
- **71–80**  Histogram
- **81–90**  Interactive stock chart
- **91–100**  Accessible data dashboard

### Python · Object design

After Python. Build classes in Python. Protect state, override a policy, delegate work and compare five implementations.

- **1–10**  Parcel label
- **11–20**  Basket checkout
- **21–30**  Timer registry
- **31–40**  Credit balance
- **41–50**  Charger reservation
- **51–60**  Configuration loader
- **61–70**  Plug-in reader
- **71–80**  Fee override
- **81–90**  Charging schedule
- **91–100**  Shared bike service

### Java · Object design

After Java. Build classes in Java. Protect state, override a policy, delegate work and compare five implementations.

- **1–10**  Wallet class
- **11–20**  Basket snapshot
- **21–30**  Pass registry
- **31–40**  Encapsulated cash account
- **41–50**  Locker service
- **51–60**  Membership reset
- **61–70**  Fare policy
- **71–80**  Pass hierarchy
- **81–90**  Wallet service
- **91–100**  Transit ledger

### JavaScript · Object design

After JavaScript. Build classes in JavaScript. Protect state, override a policy, delegate work and compare five implementations.

- **1–10**  Counter object
- **11–20**  Basket view
- **21–30**  Stopwatch controls
- **31–40**  Order quantity
- **41–50**  Download slots
- **51–60**  Player session
- **61–70**  Storage adapter
- **71–80**  Subscription override
- **81–90**  Progress monitor
- **91–100**  Offline quota tracker

### C# · Object design

After C#. Build classes in C#. Protect state, override a policy, delegate work and compare five implementations.

- **1–10**  Mixer channel
- **11–20**  Audio preset
- **21–30**  Independent playheads
- **31–40**  Travel credits
- **41–50**  Peak meter
- **51–60**  Profile reset
- **61–70**  Playback interface
- **71–80**  Mixer effects
- **81–90**  Level monitor
- **91–100**  Async ticket service

### C++ · Object design

After C++. Build classes in C++. Protect state, override a policy, delegate work and compare five implementations.

- **1–10**  Tank gauge
- **11–20**  Item basket
- **21–30**  Timer pair
- **31–40**  Resource budget
- **41–50**  Equipment rack
- **51–60**  Buffer owner
- **61–70**  Sensor family
- **71–80**  Reading adapter
- **81–90**  Scoped resource pool
- **91–100**  Equipment manager

### Rust

No experience needed. Build a rover load planner. Practice ownership, borrowing, vectors and Option in a Rust subset.

- **1–10**  Rover launch log
- **11–20**  Payload estimator
- **21–30**  Battery estimate
- **31–40**  Mode controller
- **41–50**  Load history
- **51–60**  Manifest ownership
- **61–70**  Callsign search
- **71–80**  Sample lookup
- **81–90**  Telemetry parser
- **91–100**  Rover planner

### Go

No experience needed. Build a dispatch service with slices, maps and functions in a Go subset. Also called Golang.

- **1–10**  Dispatch greeting
- **11–20**  Rate estimator
- **21–30**  Vehicle check
- **31–40**  Driver status
- **41–50**  Batch counter
- **51–60**  Route buffer
- **61–70**  Arrival queue
- **71–80**  Booking directory
- **81–90**  Booking service
- **91–100**  Dispatch workers

### Lua

No experience needed. Script a treasure game with tables, functions and events in a Lua 5.3 VM.

- **1–10**  Coin display
- **11–20**  Shop till
- **21–30**  Pickup rule
- **31–40**  Player mode
- **41–50**  Spawn schedule
- **51–60**  Item slots
- **61–70**  Equipment set
- **71–80**  Reward lookup
- **81–90**  Combo counter
- **91–100**  Treasure loop

### Ruby

No experience needed. Build a game scoreboard. Use blocks, symbols, hashes, classes and methods in offline Ruby.

- **1–10**  Team introduction
- **11–20**  Points budget
- **21–30**  Eligibility checker
- **31–40**  Player state
- **41–50**  Round simulator
- **51–60**  Lineup card
- **61–70**  Training report
- **71–80**  Score summary
- **81–90**  Player account
- **91–100**  Team reporting tool

### PHP

No experience needed. Process event registrations. Work with arrays, forms, validation, functions and JSON in offline PHP.

- **1–10**  Registration receipt
- **11–20**  Ticket estimate
- **21–30**  Entry check
- **31–40**  Form state
- **41–50**  Group signup
- **51–60**  Attendee list
- **61–70**  Registration record
- **71–80**  Confirmation view
- **81–90**  Form handler
- **91–100**  Event registration service

### Game Design

Start in Level Studio without code. Learn JavaScript basics for the coding missions. Build the rules behind ByteQuest in JavaScript. Sketch a level, test it and tune the challenge in Level Studio.

- **1–10**  One-room treasure game
- **11–20**  Key and gate prototype
- **21–30**  Moving platform
- **31–40**  First island crossing
- **41–50**  Three-room adventure
- **51–60**  Code-powered bridge
- **61–70**  Checkpoint room
- **71–80**  Animated reward
- **81–90**  Playtest notebook
- **91–100**  Crystal Crossing release

### Raspberry Pi

Open Signal Lab first or start with Python functions. Build a Python weather station. Read virtual GPIO, clean sensor data and keep an offline log.

- **1–10**  Station indicator
- **11–20**  Button counter
- **21–30**  Sampling clock
- **31–40**  Temperature converter
- **41–50**  Sensor display
- **51–60**  Local logger
- **61–70**  Offline report
- **71–80**  Local spool
- **81–90**  Station health monitor
- **91–100**  Weather gateway

### Arduino

Open Signal Lab first or start with C++ functions. Program Uno R3 logic in C++. Read a button and turn analog samples into a responsive PWM display.

- **1–10**  Button lamp
- **11–20**  Click indicator
- **21–30**  Nonblocking blinker
- **31–40**  Sensor display
- **41–50**  Light recorder
- **51–60**  Brightness control
- **61–70**  Two-page display
- **71–80**  Serial monitor
- **81–90**  Sample queue
- **91–100**  Virtual light meter

### STM32

Open Signal Lab first or start with C++ functions. Explore Nucleo-style firmware with C++ functions. Calculate timer settings, capture events and process ADC samples.

- **1–10**  Board startup trace
- **11–20**  Status output
- **21–30**  Timer calculator
- **31–40**  PWM preview
- **41–50**  Frequency reader
- **51–60**  ADC display
- **61–70**  Sampling buffer
- **71–80**  Acquisition monitor
- **81–90**  Serial sample viewer
- **91–100**  Telemetry node

### I²C

Open Signal Lab first or start with Python functions. Trace the I2C clock, data line, addresses, ACK and NACK. Decode a virtual sensor with Python.

- **1–10**  Waveform reader
- **11–20**  Address inspector
- **21–30**  Transfer composer
- **31–40**  ACK visualizer
- **41–50**  Presence report
- **51–60**  Sensor transaction
- **61–70**  Temperature decoder
- **71–80**  Two-controller timeline
- **81–90**  Virtual sensor schedule
- **91–100**  Environmental sensor report

### RS-485

Open Signal Lab first or start with Python functions. Model an RS485 differential pair, check line timing and resolve half-duplex conflicts with Python.

- **1–10**  Signal viewer
- **11–20**  Virtual trunk
- **21–30**  Cable diagram
- **31–40**  Driver schedule
- **41–50**  Half-duplex timeline
- **51–60**  Character calculator
- **61–70**  Response timer
- **71–80**  Fault classification
- **81–90**  Station dashboard
- **91–100**  Polling simulator

### Modbus

Open Signal Lab first or start with Python functions. Use Python to read a meter, a solar inverter, a BESS converter, a battery management system (BMS), a site controller and a weather station. Explore RTU, CRC and Modbus TCP.

- **1–10**  Meter point list
- **11–20**  Virtual request planner
- **21–30**  Power conversion sheet
- **31–40**  RTU trace reader
- **41–50**  Failure timeline
- **51–60**  Offline meter monitor
- **61–70**  PV and storage overview
- **71–80**  Storage summary
- **81–90**  Pack health summary
- **91–100**  Microgrid evidence dashboard

### Networking · Network+

Open Signal Lab first or start with Python functions. N+ foundations across the five N10-009 domains. Model addressing and diagnose a fictional LAN with Python.

- **1–10**  Office network model
- **11–20**  Classroom address plan
- **21–30**  Branch site plan
- **31–40**  Campus topology
- **41–50**  Wireless classroom
- **51–60**  Inventory dashboard
- **61–70**  Maintenance checklist
- **71–80**  Network access review
- **81–90**  Helpdesk ticket
- **91–100**  Restore a classroom service

## DevOps

### Linux & shell scripting

Start here. Use a disposable virtual terminal with sample files. Automated island operations report.

- **1–10**  Station file map
- **11–20**  Service log filter
- **21–30**  Launch settings viewer
- **31–40**  Job status report
- **41–50**  Report command
- **51–60**  Log summarizer
- **61–70**  Daily report job
- **71–80**  Health report
- **81–90**  Practice restore
- **91–100**  Automated island operations report

### Git & team workflows

After basic terminal navigation. Work in throwaway local repositories. Two-contributor island release.

- **1–10**  First project history
- **11–20**  Reviewable change set
- **21–30**  Two-feature map
- **31–40**  Paired repository
- **41–50**  Change proposal
- **51–60**  Two-person manifest
- **61–70**  Integration decision
- **71–80**  Recovery drill
- **81–90**  Maintenance patch
- **91–100**  Two-contributor island release

### DevOps & CI/CD

After Linux and Git. Bring a small application with tests. Island timetable release.

- **1–10**  Delivery map
- **11–20**  Repeatable build
- **21–30**  First CI pipeline
- **31–40**  Quality gate
- **41–50**  Release candidate
- **51–60**  Staging deployment
- **61–70**  Staging rehearsal
- **71–80**  Controlled rollout
- **81–90**  Incident review
- **91–100**  Island timetable release

### Docker & Kubernetes

After Linux, a basic web service and the CI/CD course. Harbor booking cluster.

- **1–10**  First container model
- **11–20**  Service image
- **21–30**  Smaller image
- **31–40**  Durable notes service
- **41–50**  Compose rehearsal
- **51–60**  Virtual cluster
- **61–70**  Service discovery
- **71–80**  Configured application
- **81–90**  Rolling update
- **91–100**  Harbor booking cluster

### Infrastructure as code

After Git, Linux and CI/CD. Use a local resource simulator with no cloud account. Repeatable island environment.

- **1–10**  Resource inventory
- **11–20**  First virtual environment
- **21–30**  Change proposal
- **31–40**  Drift exercise
- **41–50**  Service topology
- **51–60**  Reusable station module
- **61–70**  Team workspace
- **71–80**  Storage migration
- **81–90**  Policy check
- **91–100**  Repeatable island environment

### Observability & site reliability

After a running service and CI/CD. Use generated traffic, logs and traces. Island service incident.

- **1–10**  Ticketing baseline
- **11–20**  Request history
- **21–30**  Latency dashboard
- **31–40**  Slow booking diagnosis
- **41–50**  Reliability policy
- **51–60**  On-call simulation
- **61–70**  Capacity rehearsal
- **71–80**  Incident simulation
- **81–90**  Recovery review
- **91–100**  Island service incident

## AI workshop courses

Choose **Courses → AI & agents**. See AI workshop.md for the practical labs and export formats.


### Working with AI

No coding experience needed. Use an assistant for everyday work, check claims and protect private information.

- **1–10** Choosing a helper · Automation, Drafting, Human judgment
- **11–20** Understanding a reply · Prompt, Context, Generation
- **21–30** Delegating a task · Goal, Scope, Approval
- **31–40** Checking facts · Claim, Evidence, Uncertainty
- **41–50** Protecting a passenger · Minimization, Redaction, Aggregation
- **51–60** Summarizing a record · Extraction, Summary, Caveat
- **61–70** Making comparisons · Criterion, Common unit, Trade-off
- **71–80** Learning with a tutor · Prediction, Hint, Transfer
- **81–90** Reviewing fairness · Coverage, Subgroup result, Escalation
- **91–100** Public communication · Attribution, Disclosure, Correction

**Final project** · Verified passenger bulletin

### Prompt engineering

Start with Working with AI or a task you know. Write useful requests, compare candidate answers and test revisions.

- **1–10** The first request · Action, Audience, Result
- **11–20** Supplying context · Source, Boundary, Unknowns
- **21–30** Constraints that agree · Requirement, Preference, Conflict
- **31–40** Learning from examples · Zero-shot, Few-shot, Counterexample
- **41–50** Shaping the output · Fields, Type, Missing value
- **51–60** Breaking down work · Decomposition, Intermediate check, Dependency
- **61–70** Asking questions · Ambiguity, Clarification, Assumption
- **71–80** Comparing revisions · Baseline, Controlled change, Fixed cases
- **81–90** Measuring prompt quality · Rubric, Repeat trials, Reserved set
- **91–100** Reusable prompts · Template, Placeholder, Version record

**Final project** · Reusable support prompt

### Vibe coding

Basic prompting. No programming needed to start. Prototype a small interface with AI, inspect the result and iterate with fictional data.

- **1–10** A disposable prototype · Question, Mock data, Stop rule
- **11–20** A visible slice · Screen, Interaction, Visible response
- **21–30** Directing layout · Hierarchy, Grouping, Contrast
- **31–40** Changing state · Initial state, Transition, Reset
- **41–50** Handling absent data · Loading, Empty result, Failure
- **51–60** Useful iteration · Reproduction, Expected behavior, Observed behavior
- **61–70** Trying alternatives · Variant, Constant, Measure
- **71–80** Accessible interaction · Keyboard path, Text cue, Narrow layout
- **81–90** Recovering a draft · Checkpoint, Difference, Revert
- **91–100** Prototype handoff · Walkthrough, Known gap, Handoff

**Final project** · Ferry kiosk prototype

### Vibe engineering

Python through lesson 45 and basic Software Testing. Review AI-generated changes, write real Python, catch regressions and prepare a release.

- **1–10** Reading a codebase · Entry point, Contract, Project guidance
- **11–20** Defining done · Acceptance example, Boundary, Invariant
- **21–30** Writing tests first · Failing test, Minimal fix, Regression test
- **31–40** Reviewing a patch · Diff, Scope creep, Review comment
- **41–50** Verifying generated code · Return value, Input variation, Independent check
- **51–60** Refactoring responsibly · Pure function, Naming, Equivalence
- **61–70** Failure handling · Validation, Atomic change, Retry safety
- **71–80** Checking the integration · Unit test, Integration test, End-to-end test
- **81–90** Controlled delivery · Release gate, Canary, Rollback
- **91–100** Ownership after launch · Traceability, Monitoring, Accountability

**Final project** · Reviewed reservation rule

### Build AI with Python

Python through lesson 45. Basic arithmetic is enough. Fit a predictor, calculate loss and train a model locally without external packages.

- **1–10** Choosing the prediction · Feature, Target, Observation
- **11–20** Building a baseline · Baseline, Mean, Absolute error
- **21–30** A first model · Weight, Bias, Prediction
- **31–40** Measuring mistakes · Residual, Squared error, Mean squared error
- **41–50** Learning a weight · Gradient, Learning rate, Update
- **51–60** Training repeatedly · Epoch, Batch, Overshoot
- **61–70** From scores to classes · Score, Threshold, False alarm
- **71–80** A tiny neural network · Neuron, ReLU, Hidden layer
- **81–90** Testing generalization · Validation set, Test set, Overfitting
- **91–100** Handing over a model · Inference, Distribution shift, Model card

**Final project** · Trained crossing-time predictor

### Language models from scratch

Python lists, loops and dictionaries. Train a tiny text generator, inspect probabilities and explore transformer concepts.

- **1–10** Starting with text · Corpus, Token, Vocabulary
- **11–20** Tokenization choices · Character unit, Subword, Pair merge
- **21–30** Counting neighbors · Bigram, Transition count, Boundary marker
- **31–40** Turning counts into chances · Condition, Normalization, Smoothing
- **41–50** Generating a sequence · Greedy choice, Sampling, Stop condition
- **51–60** Remembering context · History, Trigram, Sparsity
- **61–70** Vectors and similarity · Embedding, Dot product, Similarity
- **71–80** Inside attention · Query, Key, Value
- **81–90** Adapting a model · Pretraining, Fine-tuning, Retrieval
- **91–100** Responsible generation · Held-out sequence, Hallucination, Abstention

**Final project** · Local route language model

### Retrieval and RAG

Start with Working with AI. Python for the coding labs. Build document search, rank evidence and check citations for a grounded assistant.

- **1–10** Choosing a source · Knowledge base, Retrieval, Grounding
- **11–20** Organizing documents · Document ID, Metadata, Version
- **21–30** Splitting passages · Chunk, Overlap, Heading
- **31–40** Searching by keyword · Token set, Intersection, Exact identifier
- **41–50** Searching by meaning · Vector, Semantic search, Hybrid search
- **51–60** Ranking results · Top k, Reranking, Cutoff
- **61–70** Access and freshness · Access filter, Expiry, Provenance
- **71–80** Supporting claims · Citation, Entailment, Completeness
- **81–90** Testing retrieval · Relevant set, Precision, Recall
- **91–100** Diagnosing a pipeline · Retrieval failure, Generation failure, Regression set

**Final project** · Evidence-based timetable search

### AI agents and tools

Familiarity with prompts and simple records. Design a bounded agent, inspect tool requests and recover from failures.

- **1–10** Choosing an architecture · Rule, Workflow, Agent
- **11–20** Describing a tool · Tool name, Parameter, Result contract
- **21–30** Following a tool call · Proposal, Execution, Observation
- **31–40** Structured arguments · Schema, Range check, Business rule
- **41–50** MCP concepts · Resource, MCP tool, Prompt template
- **51–60** Least privilege · Read access, Write access, Confirmation
- **61–70** Managing context · Working state, Handoff, Untrusted content
- **71–80** Limiting loops · Turn budget, Call budget, Exit condition
- **81–90** Recovering safely · Timeout, Request identity, Reconciliation
- **91–100** Verifying the outcome · Trace, State check, Escalation

**Final project** · Reservation assistant rehearsal

### Create AI agent skills

Understand a repeated task. No scripting required. Write portable SKILL.md files, check activation cases and export a reusable skill.

- **1–10** Recognizing a skill · One-off prompt, Reusable skill, Repository guidance
- **11–20** Organizing a package · Skill directory, Entry file, Relative path
- **21–30** Writing metadata · Frontmatter, Name, Description
- **31–40** Defining activation · Positive request, Near miss, Scope boundary
- **41–50** Writing instructions · Input contract, Procedure, Output contract
- **51–60** Managing references · Progressive disclosure, Reference document, Asset
- **61–70** Optional automation · Script, Dependency, Inspection
- **71–80** Testing selection · Trigger test, False positive, False negative
- **81–90** Judging the result · Paired comparison, Assertion, Holdout
- **91–100** Publishing a skill · Version note, Package review, Host rehearsal

**Final project** · Portable ferry notice skill

### AI evaluation and operations

Fractions and basic testing. Python for the coding labs. Design fair experiments, score repeated trials and decide when to ship.

- **1–10** Defining success · Outcome, Metric, Guardrail
- **11–20** Choosing evaluation data · Representative case, Edge case, Untouched test set
- **21–30** Designing a grader · Exact check, Rubric, Human review
- **31–40** Reading error counts · True positive, False positive, False negative
- **41–50** Comparing candidates · Paired input, Order bias, Blind review
- **51–60** Repeated reliability · First attempt, Any success, All successful
- **61–70** Managing latency · First response, Completion time, Tail latency
- **71–80** Budgeting requests · Input cost, Output cost, Cost per success
- **81–90** Monitoring change · Drift, Segment, Alert threshold
- **91–100** Making a release decision · Baseline comparison, Stop condition, Recovery check

**Final project** · AI release decision

## Project Studio paths

### Debugging for beginners

Studio · Beginner · gate.py. Repair a gate that refuses the final valid group. Turn the failure into a test so it cannot come back unnoticed.

- **1–10**  Find the smallest failure
- **11–20**  Read a branch
- **21–30**  Trace a missing name
- **31–40**  Check the exact limit
- **41–50**  Test the test
- **51–60**  Keep a regression case
- **61–70**  Reproduce a reported failure
- **71–80**  Trace state in a loop
- **81–90**  Simplify without changing output
- **91–100**  Regression casebook

### Terminal and developer tools

Studio · Beginner · dispatch.sh. Find a timetable in a practice directory, examine the text and run the report with the project interpreter. Here you practise each command in a simulated folder. The download includes a sample workspace so you can try them on your own computer.

- **1–10**  Where am I
- **11–20**  Explore first
- **21–30**  Inspect the header
- **31–40**  Filter a stream
- **41–50**  Separate environments
- **51–60**  Select an interpreter
- **61–70**  Read exit codes
- **71–80**  Inspect project configuration
- **81–90**  Make a reproducible command
- **91–100**  Fresh machine rehearsal

### Git and collaboration

Studio · Beginner · review.sh. Follow two contributors from a clean project to a reviewed merge. This is a practice script for a fresh copy. Each change is local.

- **1–10**  Start a repository
- **11–20**  Create a snapshot
- **21–30**  Make a branch
- **31–40**  Review the diff
- **41–50**  Stage selectively
- **51–60**  Combine histories
- **61–70**  Resolve a local conflict
- **71–80**  Review a teammate patch
- **81–90**  Revert a regression
- **91–100**  Release branch rehearsal

### Python automation

Studio · Intermediate · manifest.py. Load two passenger lists, skip bad rows, deduplicate IDs and write a daily report in JSON. Use pathlib and a testable function.

- **1–10**  Pick a collection
- **11–20**  Parse tabular input
- **21–30**  Clean the boundary
- **31–40**  Preserve sound rows
- **41–50**  Recover locally
- **51–60**  Serialize safely
- **61–70**  Walk input folders
- **71–80**  Make retries idempotent
- **81–90**  Report rejected rows
- **91–100**  Unattended importer

### Full-stack applications

Studio · Advanced · api.py. Connect a React ticket form to a FastAPI route and SQLite. Retry the same booking ID and inspect the stored record. The companion project includes the client.

- **1–10**  Application boundary
- **11–20**  Validate input
- **21–30**  Choose an HTTP method
- **31–40**  Keep the first write
- **41–50**  Bind parameters
- **51–60**  Return persisted data
- **61–70**  Model stale requests
- **71–80**  Handle offline form edits
- **81–90**  Test across the stack
- **91–100**  Round-trip booking flow

### PostgreSQL and production data

Studio · Advanced · booking.sql. Build a repeatable transaction for a one-seat route in PostgreSQL. Launch the booking statement from two sessions to distinguish locking from a read followed by a write.

- **1–10**  Stable keys
- **11–20**  Allow sold out
- **21–30**  Connect tables
- **31–40**  Support a lookup
- **41–50**  Reserve atomically
- **51–60**  Finish the transaction
- **61–70**  Plan a migration
- **71–80**  Inspect an execution plan
- **81–90**  Verify a restored snapshot
- **91–100**  Concurrent seat ledger

### Accessible interface design

Studio · Intermediate · tickets.html. Make a ticket form operable by keyboard. Use Tab to reach the input, submit an empty name, then fix the error and retry.

- **1–10**  Readable contrast
- **11–20**  Visible focus
- **21–30**  Connect the label
- **31–40**  Native controls
- **41–50**  Announce changes
- **51–60**  Recover from errors
- **61–70**  Navigate without a pointer
- **71–80**  Test magnification
- **81–90**  Review a live status region
- **91–100**  Inclusive ferry kiosk

### Data visualization and statistics

Studio · Intermediate · delays.py. Build a chart and a text summary that show how one unusually late ferry changes the mean. Make the raw values available too.

- **1–10**  Missing or zero
- **11–20**  Resistant summary
- **21–30**  Encode magnitude
- **31–40**  Honest baseline
- **41–50**  Make units explicit
- **51–60**  Share the chart
- **61–70**  Choose an uncertainty display
- **71–80**  Compare unequal groups
- **81–90**  Describe the chart in text
- **91–100**  Accessible decision brief

### Time-series forecasting

Studio · Advanced · demand.py. Compare a daily seasonal forecast against actual demand without reading future rows during training. Each index is a consecutive hour.

- **1–10**  Local clocks
- **11–20**  Aggregate by interval
- **21–30**  Create a baseline
- **31–40**  Reserve the future
- **41–50**  Measure magnitude
- **51–60**  Check coverage
- **61–70**  Handle seasonality
- **71–80**  Backtest rolling windows
- **81–90**  Estimate uncertainty
- **91–100**  Capacity forecast review

### Solar systems engineering

Studio · Advanced · yield_model.py. Follow sunlight to AC energy for two teaching designs using the same hourly profile. Compare estimates and state the missing site assumptions.

- **1–10**  Read a weather series
- **11–20**  Estimate cell temperature
- **21–30**  Apply a coefficient
- **31–40**  Retain useful energy
- **41–50**  Power into energy
- **51–60**  Scale the output
- **61–70**  Separate inverter clipping
- **71–80**  Compare actual and simulated yield
- **81–90**  Reconcile missing intervals
- **91–100**  Site performance handoff

### Machine learning in production

Studio · Professional · release.py. Package preprocessing and a predictor, compare the candidate against yesterday’s baseline and keep a previous model if the candidate regresses.

- **1–10**  Feature contracts
- **11–20**  Keep preprocessing
- **21–30**  Training boundary
- **31–40**  Score unseen rows
- **41–50**  Deployment rule
- **51–60**  Monitor a shift
- **61–70**  Track a model version
- **71–80**  Detect a broken feature feed
- **81–90**  Revert a candidate model
- **91–100**  Shadow forecast release

### Real-time 3D and game design

Studio · Advanced · ferry.mjs. Build an animated Three.js ferry. Use elapsed seconds for motion and keep a vessel inside a short route. Import your Blender model in the companion files.

- **1–10**  Frame the target
- **11–20**  Choose a material
- **21–30**  Build a scene graph
- **31–40**  Measure time
- **41–50**  Use a velocity
- **51–60**  Draw a frame
- **61–70**  Handle a frame spike
- **71–80**  Resolve collisions
- **81–90**  Profile the render loop
- **91–100**  Playable docking scene

### Testing and delivery

Studio · Advanced · .github/workflows/workflow.yml. Build a continuous integration job for the gate, run tests before packaging, and retain a versioned artifact. The project kit includes a Dockerfile and rollback exercise.

- **1–10**  Choose an event
- **11–20**  Choose a runner
- **21–30**  Fetch the revision
- **31–40**  Run the tests
- **41–50**  Identify an artifact
- **51–60**  Ship a known file
- **61–70**  Publish test evidence
- **71–80**  Promote identical artifacts
- **81–90**  Revert a failed smoke test
- **91–100**  Release pipeline drill

### Concurrent programming

Studio · Advanced · board.mjs. Resolve two requests out of order. Keep the latest timetable, stop waiting for stale results and cancel a slow request.

- **1–10**  Number each request
- **11–20**  Yield control
- **21–30**  Honor cancellation
- **31–40**  Protect shared state
- **41–50**  Wait for the batch
- **51–60**  Send the signal
- **61–70**  Bound parallel workers
- **71–80**  Propagate task failure
- **81–90**  Reproduce a race deterministically
- **91–100**  Concurrent dispatcher

### Django

Studio · Advanced · manage.py. Build a tiny timetable service in one file. Map a URL to a view, read a query parameter and return a JSON response.

- **1–10**  URL configuration
- **11–20**  Query strings
- **21–30**  Build a response
- **31–40**  Pass a callable
- **41–50**  Start the server
- **51–60**  Render a template
- **61–70**  Define a model
- **71–80**  Validate a form
- **81–90**  Test the request lifecycle
- **91–100**  Django booking desk

### Flask

Studio · Intermediate · app.py. Expose a small route that returns available seats, including a clear response for invalid input.

- **1–10**  Application name
- **11–20**  Read-only route
- **21–30**  Parse query values
- **31–40**  Reject impossible counts
- **41–50**  Compute free seats
- **51–60**  Use an application factory
- **61–70**  Separate a blueprint
- **71–80**  Handle a missing route
- **81–90**  Test with a client
- **91–100**  Flask occupancy service

### FastAPI

Studio · Advanced · main.py. Build a typed request model, validate values, return a predictable schema and inspect the local API in /docs.

- **1–10**  Declare a schema
- **11–20**  Constrain a value
- **21–30**  Response contract
- **31–40**  Bind the body
- **41–50**  Include capacity
- **51–60**  Inject a data dependency
- **61–70**  Choose status codes
- **71–80**  Read generated API docs
- **81–90**  Test concurrent requests
- **91–100**  Validated reservation API

### PyTorch

Studio · Advanced · demand.py. Train a one-input regression model and predict demand for a later hour. Inspect tensor dimensions and gradients.

- **1–10**  Shape a batch
- **11–20**  Configure a layer
- **21–30**  Reset accumulated gradients
- **31–40**  Reduce the loss
- **41–50**  Reverse differentiation
- **51–60**  Update weights
- **61–70**  Use a data loader
- **71–80**  Evaluate without gradients
- **81–90**  Reload a checkpoint
- **91–100**  Load predictor evaluation

### TensorFlow and Keras

Studio · Advanced · training.py. Train a small Keras model for a single continuous output, then make a prediction for one unseen example.

- **1–10**  Rows and columns
- **11–20**  Output dimension
- **21–30**  Choose a loss
- **31–40**  Train the parameters
- **41–50**  Inference mode
- **51–60**  Split validation data
- **61–70**  Monitor training curves
- **71–80**  Stop an overfit run
- **81–90**  Reload a saved model
- **91–100**  Forecast model report

### Matplotlib

Studio · Intermediate · trend.py. Plot hourly solar generation against demand, label the units and save a legible comparison.

- **1–10**  Figure and axes
- **11–20**  Time on an axis
- **21–30**  Label the input
- **31–40**  Show the series key
- **41–50**  Export a chart
- **51–60**  Compare aligned series
- **61–70**  Mark missing intervals
- **71–80**  Share axes across panels
- **81–90**  Check color legibility
- **91–100**  Daily operations poster

### Plotly

Studio · Intermediate · interactive.py. Build a portable interactive chart with hover labels and a selectable time interval.

- **1–10**  Use a container
- **11–20**  Attach data
- **21–30**  Make points visible
- **31–40**  Inspect a tooltip
- **41–50**  Offline export
- **51–60**  Filter a time window
- **61–70**  Connect linked traces
- **71–80**  Highlight a threshold
- **81–90**  Preserve an accessible table
- **91–100**  Interactive traffic explorer

### pytest

Studio · Intermediate · test_gate.py. Turn a booking bug into repeatable tests. Parameterize boundaries and isolate files with a temporary directory.

- **1–10**  Reuse a test
- **11–20**  Define the boundary
- **21–30**  Let pytest discover it
- **31–40**  Expect an exception
- **41–50**  Isolate file writes
- **51–60**  Design reusable fixtures
- **61–70**  Parameterize boundaries
- **71–80**  Substitute a clock
- **81–90**  Capture a regression
- **91–100**  Terminal test suite

### Next.js

Studio · Advanced · app/page.jsx. Create a client component with a booking count and a derived display in the App Router.

- **1–10**  Interactive boundary
- **11–20**  Stateful values
- **21–30**  Initial state
- **31–40**  Disable the full boat
- **41–50**  Update from prior state
- **51–60**  Define a server component
- **61–70**  Load route data
- **71–80**  Handle suspense and errors
- **81–90**  Revalidate after changes
- **91–100**  Live departures page

### Express

Studio · Intermediate · server.mjs. Expose a local JSON service with routing and input validation.

- **1–10**  Create the server
- **11–20**  Decode JSON
- **21–30**  Route an action
- **31–40**  Extract the field
- **41–50**  Reject invalid input
- **51–60**  Compose middleware
- **61–70**  Centralize error responses
- **71–80**  Persist validated changes
- **81–90**  Test route contracts
- **91–100**  Dispatch service

### Vue

Studio · Intermediate · src/App.vue. Use reactive state, a computed value and a click handler to run a ticket counter.

- **1–10**  Store state
- **11–20**  Read a ref
- **21–30**  Mutate deliberately
- **31–40**  Bind a property
- **41–50**  Listen to an event
- **51–60**  Compute derived state
- **61–70**  Split child components
- **71–80**  Emit a change
- **81–90**  Test a component tree
- **91–100**  Boarding console

### D3.js

Studio · Advanced · bars.mjs. Bind route data to SVG rectangles and use scales to convert values into screen coordinates.

- **1–10**  Scale a measurement
- **11–20**  Create an SVG root
- **21–30**  Join multiple observations
- **31–40**  Separate rows
- **41–50**  Convert units
- **51–60**  Choose a scale domain
- **61–70**  Draw an axis
- **71–80**  Update keyed marks
- **81–90**  Support keyboard inspection
- **91–100**  Arrival histogram

### Browser APIs

Studio · Intermediate · index.html. Remember a selected stop in local storage and restore it on reload. Observe input events and update text safely.

- **1–10**  Find a control
- **11–20**  Read a stored value
- **21–30**  Display text
- **31–40**  Persist a change
- **41–50**  Observe edits
- **51–60**  Handle storage errors
- **61–70**  Observe a resized panel
- **71–80**  Cancel a fetch
- **81–90**  Restore a session
- **91–100**  Offline travel notes

### .NET

Studio · Intermediate · Program.cs. Read a JSON departure record into a typed object and display a formatted local report.

- **1–10**  Import the serializer
- **11–20**  Read one document
- **21–30**  Choose a direction
- **31–40**  Guard missing values
- **41–50**  Derive a report
- **51–60**  Bind a configuration object
- **61–70**  Represent dates
- **71–80**  Stream results
- **81–90**  Test invalid records
- **91–100**  Operator report CLI

### ASP.NET Core

Studio · Advanced · Program.cs. Expose a typed minimal HTTP endpoint in C# and return a result with a deliberate status.

- **1–10**  Start configuration
- **11–20**  Build the pipeline
- **21–30**  Map a request
- **31–40**  Validate bounds
- **41–50**  Listen locally
- **51–60**  Model a request DTO
- **61–70**  Inject a booking service
- **71–80**  Return typed results
- **81–90**  Run an integration test
- **91–100**  Capacity API

### LINQ

Studio · Intermediate · Program.cs. Turn a list of bookings into totals for each port. Filter, group, project and order the output.

- **1–10**  Filter records
- **11–20**  Create groups
- **21–30**  Preserve a label
- **31–40**  Aggregate passengers
- **41–50**  Sort the report
- **51–60**  Compare deferred and materialized results
- **61–70**  Join with a second source
- **71–80**  Handle null values
- **81–90**  Inspect repeated enumeration
- **91–100**  Daily revenue report

### Entity Framework Core

Studio · Advanced · Program.cs. Map a booking class to a local SQLite file. Save one row and query persisted values with LINQ.

- **1–10**  Initialize a sample
- **11–20**  Track a new entity
- **21–30**  Persist changes
- **31–40**  Define the context
- **41–50**  Select a provider
- **51–60**  Model a relationship
- **61–70**  Prepare a migration
- **71–80**  Inspect generated queries
- **81–90**  Handle a version conflict
- **91–100**  Seat inventory store

### Spring Boot

Studio · Advanced · src/main/java/port/App.java. Start a Java REST application with a query parameter and a JSON response.

- **1–10**  Start auto-configuration
- **11–20**  Publish a controller
- **21–30**  Map a URL
- **31–40**  Bind a named value
- **41–50**  Build an immutable response
- **51–60**  Inject a constructor dependency
- **61–70**  Validate an incoming DTO
- **71–80**  Map domain failures
- **81–90**  Test a web endpoint
- **91–100**  Departure listing

### Maven

Studio · Intermediate · pom.xml. Describe a Java artifact, target a language version and configure a test dependency.

- **1–10**  Project metadata
- **11–20**  Artifact identity
- **21–30**  Language level
- **31–40**  Reproducible resolution
- **41–50**  Limit visibility
- **51–60**  Read a dependency tree
- **61–70**  Configure a test phase
- **71–80**  Separate profiles
- **81–90**  Publish a local artifact
- **91–100**  Repeatable Java build

### JUnit

Studio · Intermediate · src/test/java/port/GateTest.java. Make the exact-fit bug visible in a Java test suite with a separate invalid-input test.

- **1–10**  Discover tests
- **11–20**  Name a valid case
- **21–30**  Name an empty case
- **31–40**  Use the nearest invalid value
- **41–50**  Verify the error type
- **51–60**  Write parameterized tests
- **61–70**  Manage setup and teardown
- **71–80**  Check related outcomes
- **81–90**  Use a test double
- **91–100**  Reservation regression suite

### Hibernate

Studio · Professional · src/main/java/port/App.java. Persist a Java entity inside a transaction using an in-memory H2 database.

- **1–10**  Declare an entity
- **11–20**  Identify a row
- **21–30**  Register metadata
- **31–40**  Schedule the insert
- **41–50**  Confirm the write
- **51–60**  Set relationship ownership
- **61–70**  Trace lazy loading
- **71–80**  Bound query count
- **81–90**  Test transaction rollback
- **91–100**  Atomic ticket store

### C++ memory management

Studio · Advanced · lifetime.cpp. Use RAII and unique ownership to keep a ticket alive while transferring responsibility between functions.

- **1–10**  Choose the header
- **11–20**  Borrow for a call
- **21–30**  Express exclusive ownership
- **31–40**  Transfer responsibility
- **41–50**  Inspect the active owner
- **51–60**  Draw lifetime boundaries
- **61–70**  Use a resource wrapper
- **71–80**  Handle failure during construction
- **81–90**  Compare weak ownership
- **91–100**  Scoped mesh cache

### Modern C++

Studio · Advanced · routes.cpp. Combine a vector, a range loop, a lambda and an optional result to find the first suitable sailing.

- **1–10**  Represent absence
- **11–20**  Capture a value
- **21–30**  Test capacity
- **31–40**  Return the observation
- **41–50**  No result
- **51–60**  Pass a span
- **61–70**  Choose a variant
- **71–80**  Use range views
- **81–90**  Constrain a generic helper
- **91–100**  Route analysis library

### Unreal Engine C++

Studio · Professional · FerryBeacon.h. Build a small Unreal actor whose light responds to a booking count. Add the header to a C++ game module, compile and place the actor in a practice level.

- **1–10**  Generated metadata
- **11–20**  Choose an actor
- **21–30**  Construct a component
- **31–40**  Expose a command
- **41–50**  Apply the gate rule
- **51–60**  Keep rules outside the actor
- **61–70**  Connect a Blueprint event
- **71–80**  Model level restart
- **81–90**  Test a saved checkpoint
- **91–100**  Playable boarding gate

### C++ performance

Studio · Professional · measure.cpp. Measure one data transformation with a monotonic clock, preallocate storage and preserve an observable result.

- **1–10**  Time a duration
- **11–20**  Avoid excess work
- **21–30**  Keep the workload observable
- **31–40**  Subtract in order
- **41–50**  Label the units
- **51–60**  Define a comparable benchmark
- **61–70**  Inspect allocation counts
- **71–80**  Compare memory layouts
- **81–90**  Measure variance
- **91–100**  Frame budget report

### Go

Studio · Intermediate · main.go. Build a command-line manifest checker using functions, slices and explicit errors.

- **1–10**  Entry point
- **11–20**  Two return values
- **21–30**  Signal success
- **31–40**  Read a slice
- **41–50**  Handle errors
- **51–60**  Extract a package
- **61–70**  Inject an interface
- **71–80**  Cancel pending tasks
- **81–90**  Run a table-driven test
- **91–100**  Dispatch queue CLI

### Rust

Studio · Advanced · main.rs. Use a borrowed slice, pattern matching and a Result to validate booking counts without copying the entire manifest.

- **1–10**  Describe outcomes
- **11–20**  Reject invalid values
- **21–30**  Borrow a sequence
- **31–40**  Handle both variants
- **41–50**  Create the borrow
- **51–60**  Propagate a typed error
- **61–70**  Use iterator adapters
- **71–80**  Define a shared trait
- **81–90**  Test a borrowed parser
- **91–100**  Manifest processor

### Kotlin

Studio · Intermediate · Main.kt. Compute remaining places using a data class and handle missing or invalid input without throwing.

- **1–10**  Define a property
- **11–20**  Represent missing data
- **21–30**  Parse input
- **31–40**  Include both ends
- **41–50**  Choose a fallback
- **51–60**  Use a data class
- **61–70**  Transform a collection
- **71–80**  Model sealed outcomes
- **81–90**  Run a coroutine
- **91–100**  Terminal departures model

### Swift

Studio · Intermediate · main.swift. Validate text with optional binding and use a struct to group the capacity and its behavior.

- **1–10**  Store capacity
- **11–20**  Use an optional
- **21–30**  Bind a parsed integer
- **31–40**  Accept a full boat
- **41–50**  Unwrap safely
- **51–60**  Model a value type
- **61–70**  Choose a protocol
- **71–80**  Propagate a thrown error
- **81–90**  Load data asynchronously
- **91–100**  Trip availability view

### Dart

Studio · Intermediate · main.dart. Parse a list of passenger counts with sound null safety and named constructor parameters.

- **1–10**  One assignment
- **11–20**  Named argument
- **21–30**  Parse a number
- **31–40**  Promote after a guard
- **41–50**  Coalesce missing results
- **51–60**  Build an immutable model
- **61–70**  Transform typed lists
- **71–80**  Await a future
- **81–90**  Listen to a stream
- **91–100**  Arrivals view model

### PHP

Studio · Intermediate · index.php. Build a strict PHP manifest report and encode its result as JSON for another service.

- **1–10**  Scalar types
- **11–20**  Nullable return
- **21–30**  Preserve meaning
- **31–40**  Build a list
- **41–50**  Send JSON
- **51–60**  Validate form values
- **61–70**  Use a value object
- **71–80**  Separate a repository
- **81–90**  Test JSON responses
- **91–100**  Event intake service

## Reference for the original coding lessons

The sections below retain the original exercises and their original numbering for compatibility with the standalone kits and earlier saves. Use their titles to locate them on the new maps.

## Programming languages

| Course | Lessons | Suggested experience | Final project |
| --- | ---: | --- | --- |
| Python | 30 | No experience needed | Reading report |
| JavaScript | 30 | No experience needed | Leader list |
| C# | 30 | No experience needed | Progressive budget |
| C++ | 30 | No experience needed | Progressive budget |
| Java | 30 | No experience needed | Progressive budget |
| TypeScript | 30 | After JavaScript | Typed receipts |
| Rust | 30 | No experience needed | Rover load planner |
| Go | 30 | No experience needed | Dispatch queue |
| Lua | 30 | No experience needed | Treasure run |
| Ruby | 30 | No experience needed | Team scoreboard |
| PHP | 30 | No experience needed | Event registration |

### Core concepts

| Course | Lessons | Suggested experience | Final project |
| --- | ---: | --- | --- |
| Object-Oriented Programming | 30 | After Python | Limited cart |
| Data Structures | 30 | After Python | Two-way routes |
| Algorithms | 30 | After Data Structures | Best trade |
| SOLID Principles | 30 | After JavaScript and Architecture | Pluggable awards |
| Regular Expressions | 30 | After JavaScript | Route parser |
| Functional Programming | 30 | After JavaScript | Score pipeline |

### Software design

| Course | Lessons | Suggested experience | Final project |
| --- | ---: | --- | --- |
| Architecture | 30 | After JavaScript | Award workflow |
| Software Testing | 30 | After JavaScript | Shipping tests |
| Design Patterns | 30 | After JavaScript and Architecture | Change history |
| System Design | 30 | After JavaScript and Backend | Overload simulator |
| Game Design | 30 | Start in Level Studio without code. Learn JavaScript basics for the coding missions | Crystal Crossing |

### Data and markup

| Course | Lessons | Suggested experience | Final project |
| --- | ---: | --- | --- |
| SQL | 30 | No experience needed | Base standings |
| Database Design | 30 | After SQL | Seat allocation |
| HTML | 30 | No experience needed | Registration form |
| CSS | 30 | Start with HTML | Toolbar |
| Data Analysis | 30 | After Python | Sensor bulletin |

### Application development

| Course | Lessons | Suggested experience | Final project |
| --- | ---: | --- | --- |
| Frontend | 30 | After HTML, CSS and JavaScript | Boarding panel |
| React | 30 | After JavaScript and HTML | Boarding panel |
| Node.js | 30 | After JavaScript | Roster service |
| Backend | 30 | After JavaScript and Node.js | Paged endpoint |

### Libraries and applied science

| Course | Lessons | Suggested experience | Final project |
| --- | ---: | --- | --- |
| Scientific Python | 30 | After Python and Data Analysis | Energy audit |
| Machine Learning | 30 | After Scientific Python | Forecast audit |
| Solar Energy · pvlib | 30 | After Scientific Python | Solar yield model |
| JavaScript Libraries | 30 | After JavaScript | Chart summary |

### 3D modeling

| Course | Lessons | Suggested experience | Final project |
| --- | ---: | --- | --- |
| Three.js | 30 | After JavaScript | Solar garden |
| Blender Python | 30 | After Python | Solar garden |

### Electronics and networks

| Course | Lessons | Suggested experience | Final project |
| --- | ---: | --- | --- |
| Raspberry Pi | 30 | Open Signal Lab first or start with Python functions | Pi weather gateway |
| Arduino | 30 | Open Signal Lab first or start with C++ functions | Light meter |
| STM32 | 30 | Open Signal Lab first or start with C++ functions | Timer-driven monitor |
| I²C | 30 | Open Signal Lab first or start with Python functions | Sensor decoder |
| RS-485 | 30 | Open Signal Lab first or start with Python functions | Shared line supervisor |
| Modbus | 50 | Open Signal Lab first or start with Python functions | Microgrid snapshot |
| Networking · Network+ | 30 | Open Signal Lab first or start with Python functions | Restore the display |

### Objects in five languages

| Course | Lessons | Suggested experience | Final project |
| --- | ---: | --- | --- |
| Python · Object design | 30 | After Python | Transit pass |
| Java · Object design | 30 | After Java | Transit pass |
| JavaScript · Object design | 30 | After JavaScript | Transit pass |
| C# · Object design | 30 | After C# | Transit pass |
| C++ · Object design | 30 | After C++ | Transit pass |

## Programming languages

### Python

Start here if you’ve never written code. Build a working expedition inventory.


#### Foundations

1. **Your first program**  
   A program is a set of instructions a computer follows. Python is one language for writing them. Our first job is to make Byte speak by displaying text.
2. **Lines and comments**  
   Python reads your file from the top down. Add a note to explain a decision to another person without making Python display it.
3. **Give a value a name**  
   A variable is a name you can use to find a value again. A meaningful name lets you read the next line without guessing what it means.
4. **Numbers and arithmetic**  
   A number without quotes can take part in a calculation. Python evaluates the calculation before it displays the result.
5. **Text or number?**  
   A value’s type tells Python which operations make sense. Text and numbers can look similar on screen yet behave differently.
6. **Clean up a string**  
   Names typed by people can include spaces or inconsistent case. String methods are actions you call on a string using a dot.
7. **Comparisons**  
   A yes or no value is a boolean. Python spells the two possibilities True and False. A comparison produces one of them.
8. **Choose a branch**  
   A condition is a yes or no question. An if statement lets your program choose an action based on the answer.
9. **Lists and positions**  
   A list stores several values in order. Use one name for the whole collection and a position to retrieve one item.
10. **Update a list**  
   You can change a list without creating a replacement. This is useful for an inventory that grows during play.

#### Applied skills

11. **Repeat with for**  
   A loop repeats a block of instructions. A for loop takes the values in a collection one at a time.
12. **Counting with range**  
   Use range when you know how many times something should happen but have no list of items.
13. **Stop a while loop**  
   A while loop checks a condition before each pass. It is useful when the number of passes depends on a changing value.
14. **Dictionaries**  
   A dictionary keeps values under named keys. Choose it when a name such as fuel is more meaningful than a position such as 2.
15. **Functions that return values**  
   A function packages steps under a name. A parameter is a name for incoming data. A return value is the result a caller can use.
16. **Filter a collection**  
   Sometimes you only want the items that meet a condition. Build a fresh result list so the caller keeps the original data.
17. **Handle bad input**  
   Converting text can fail. An exception is how Python signals that it could not finish an operation. Handle a failure where you know how to recover.
18. **Create an object**  
   A class describes a kind of thing. Calling it makes an individual object, also called an instance. Each instance can remember its own data.
19. **Methods and state**  
   A method is a function inside a class. It can change the data on a particular object. That data is called its state.
20. **Milestone · Supply tracker**  
   Combine a loop, a dictionary and a function to turn a list of collected items into a report. A report must work even when the list is empty.

#### Python idioms

21. **Slice from either end**  
   A slice stops before its end index. Negative positions count back from the right, so short lists still work.
22. **Slice strides**  
   The third slot is the step. A negative step walks backwards when both ends are omitted.
23. **Numbered entries**  
   enumerate gives a position and its value together. Supplying a start changes the labels without changing which elements are read.
24. **Dictionary comprehensions**  
   A colon separates each key from its value. Repeated keys replace earlier entries, which matters when tracking positions.
25. **Generator expressions**  
   A generator produces values on demand. any can stop at the first success and all at the first failure.
26. **Sort by a key**  
   A key computes what to compare. Equal keys retain their original order in a stable sort.

#### Text and records

27. **Split and join**  
   Splitting without an argument collapses whitespace. join puts a separator only between words.
28. **Number formatting**  
   The digit before d sets a minimum width. A leading zero requests padding without losing larger numbers.
29. **Default lookups**  
   dict.get can supply a starting count when a word is absent. Updating one key leaves the others untouched.
30. **Project · Reading report**  
   zip aligns corresponding entries and stops at the shorter input. Pairing a sequence with its tail makes neighbors easy to compare.

**Project brief**  
Implement `report`. Return the list of changes from each reading to the next, later minus earlier. Return the result for each call. The lab supplies the inputs.

### JavaScript

Learn how programs make decisions, process lists and respond to events.


#### Foundations

1. **Your first message**  
   JavaScript gives a page behavior. A program is a sequence of instructions. Begin with a message so you can see that the program ran.
2. **Remember a value**  
   A variable gives a value a name. Use const when the name should keep pointing to that value.
3. **Change a score**  
   Some values change during play. Use let when a variable will receive a replacement value.
4. **Text and numbers**  
   A form often provides text, even when someone types digits. JavaScript can join text or add numbers using the same plus sign.
5. **Build a sentence**  
   A template literal builds text from ordinary words and values. Use it to keep the message readable.
6. **Compare without surprises**  
   A boolean is either true or false. Strict equality checks both the value and its type.
7. **Choose what happens**  
   An if statement runs a block only when its condition is true. Use else for the alternative.
8. **Arrays**  
   An array stores several values in order. You can find an item by its index or count all items with length.

#### Applied skills

9. **Objects and properties**  
   Use an object to keep related information together. Each property has a name and a value.
10. **Repeat with for…of**  
   A loop lets the same instructions handle each item in an array. Keep any running total outside the loop.
11. **Functions and return**  
   A function is a named block you can call with different inputs. The parameter is a local name for the input.
12. **Arrow functions and map**  
   An arrow function is a short way to write a function. Passing a function to map lets the array call it for each item.
13. **Filter an array**  
   Filter creates a shorter list by testing each item. The test is a function that returns true to keep an item.
14. **JSON and data exchange**  
   JSON is a text format that lets programs exchange data. A string of JSON must be parsed before you can use it as an object.
15. **Waiting for a promise**  
   Some operations finish later. A promise represents a result that may still be on its way. An async function can pause for it using await.
16. **Milestone · Scoreboard**  
   A scoreboard combines decisions and transformation. Break the job into readable steps so you can check the list after each one.

#### Collection methods

17. **Searching from the end**  
   indexOf reports the first matching position. A failed search has the sentinel value minus one.
18. **Quantifiers**  
   some looks for a witness. every looks for a counterexample and passes an empty array.
19. **Reduce with a seed**  
   The first callback argument carries the previous result. A starting value also handles an empty array.
20. **Set and spread**  
   A Set keeps the first occurrence of each distinct value. Spread converts its iteration order into a new array.
21. **Numeric sorting**  
   Default sorting compares strings. A comparator returns a negative value to place its first argument earlier.
22. **Expand with flatMap**  
   map can produce nested arrays. flatMap removes one level as it combines the callback results.
23. **Destructuring**  
   Array destructuring binds by position. Rest collects everything that has not been assigned yet.

#### Objects and functions

24. **Copy an object**  
   Later fields override earlier ones when spreading. Put calculated changes after the original fields.
25. **Object inspection**  
   Object.keys lists own enumerable names. Object.values follows the same order and reads their contents.
26. **Missing versus empty**  
   A nullish default handles null or undefined. A truthiness check would also replace zero.
27. **Optional chaining**  
   A missing intermediate object usually stops execution with an error. A question mark before the dot gives undefined instead.
28. **Closures**  
   The nested function remembers the binding created by its enclosing call. Separate calls start with fresh state.
29. **Destructure a parameter**  
   A local alias can give a domain name to a short property. Arithmetic then uses the alias like any other binding.
30. **Project · Leader list**  
   Chain smaller transformations in data order. Filtering before sorting also gives sort a fresh array to rearrange.

**Project brief**  
Implement `board`. Keep positive xp records, sort highest xp first and return only their IDs. Return the result for each call. The lab supplies the inputs.

### C#

Control a beacon with typed variables, lists and methods in a C# practice lab.


#### Foundations

1. **Your first C# program**  
   C# runs instructions inside a program. Console is a library class. Its WriteLine method displays one line of text. Open Full program to see the surrounding code the lab supplies.
2. **Declare a whole number**  
   A variable gives a stored value a readable name. In C#, a declaration describes what kind of value belongs there.
3. **Change a value**  
   A program can update what it remembers as the game changes. A value declared once can be used in later calculations.
4. **Division and remainders**  
   Suppose a crate holds four items. How many complete crates can you fill, and what is left over?
5. **Strings and methods**  
   A C# string stores text. A method such as ToUpper returns a new string. The original stays available.
6. **Decide with a condition**  
   A condition asks a question and gives a true or false result. Use that result to select which block of instructions runs.

#### Applied skills

7. **Repeat a known number of times**  
   A for loop combines a starting value, a test and an update. Repeating one line is easier to maintain than duplicating it.
8. **Arrays and indices**  
   Keep a group of numbers in one ordered collection. An int[] has a fixed length after creation.
9. **Visit items with foreach**  
   When the position does not matter, visit each value directly. This removes index arithmetic and the risk of stepping past the end.
10. **Grow a List<int>**  
   When entries arrive one at a time, use a collection that grows. List&lt;int> stores integers and starts empty when constructed with new.
11. **Write a static method**  
   A named calculation can be reused with several inputs. Its declared return type tells the caller what kind of value comes back.
12. **Milestone · Beacon controller**  
   A beacon has a safe brightness range. Keep the rule in one method so every control behaves consistently.

#### Reliable integer calculations

13. **Exact grouping**  
   Integer division discards the fractional part. Use it to count completed groups, leaving any remainder for later.
14. **Spare capacity**  
   The remainder tracks progress inside a group. Apply it again to wrap an exact multiple back to zero.
15. **Round up a batch**  
   Adding one less than capacity before integer division counts a partial final group. This shortcut assumes small nonnegative values.
16. **Minimum guarantees**  
   A conditional expression chooses one of two values. Equality here produces the same result on either branch.
17. **Clamp both ends**  
   Guard clauses handle exceptional values before the normal path. The first return exits immediately.
18. **Signed distance**  
   Subtracting positions gives a displacement. Reversing its sign when negative produces an absolute distance.
19. **Combined conditions**  
   Use two comparisons joined by logical AND for an interval. Choose deliberately whether to accept an endpoint.
20. **Tiered pricing**  
   Charge each tier only for units inside it. The first part of a large purchase still pays the base rate.
21. **Guard division**  
   A zero divisor would stop the calculation. Handle it before the division can be reached.

#### Loop invariants

22. **Inclusive endpoints**  
   Start at one and include each value once. A strict comparison skips the final iteration.
23. **Conditional accumulation**  
   Counting qualifying items adds one per success. Summing them adds their actual values.
24. **Repeated multiplication**  
   Start a product at one. Zero repetitions must preserve the multiplicative identity.
25. **While and progress**  
   Halving shrinks a positive integer until it reaches zero. Update the loop variable every time.
26. **Extract decimal digits**  
   Remainder by ten isolates the last digit. Integer division removes that digit before the next pass.
27. **Rebuild a number**  
   Multiplying a partial result by ten opens the units position. Appending digits from right to left reverses the input.
28. **Preserve the old value**  
   Assignments happen in sequence. Save the remainder before replacing either operand.
29. **Exhaust candidate factors**  
   A factor leaves no remainder. Testing every integer is simple for small positive values.
30. **Project · Progressive budget**  
   Simulate one step at a time. Testing affordability before spending protects the balance from becoming negative.

**Project brief**  
Implement `budget`. Start with n credits. First step costs 3, each next step costs one more. Return the number of affordable steps. Return the result for each call. The lab supplies the inputs.

### C++

Drive a rover with integer math, vectors, loops and reusable C++ functions.


#### Foundations

1. **Your first C++ program**  
   C++ sends information to streams. The standard output stream is std::cout. The double angle brackets send a value into that stream. Open Full program to see the surrounding code the lab supplies.
2. **Declare a whole number**  
   A variable gives a stored value a readable name. In C++, a declaration describes what kind of value belongs there.
3. **Change a value**  
   A program can update what it remembers as the game changes. A value declared once can be used in later calculations.
4. **Division and remainders**  
   Suppose a crate holds four items. How many complete crates can you fill, and what is left over?
5. **Strings and substrings**  
   Use std::string for text that needs operations like extracting a route prefix. The full program includes the string header.
6. **Decide with a condition**  
   A condition asks a question and gives a true or false result. Use that result to select which block of instructions runs.

#### Applied skills

7. **Repeat a known number of times**  
   A for loop combines a starting value, a test and an update. Repeating one line is easier to maintain than duplicating it.
8. **Vectors and indices**  
   Keep a group of numbers in one ordered collection. A std::vector&lt;int> owns a sequence of integers and can grow.
9. **Range-based for**  
   When the position does not matter, visit each value directly. This removes index arithmetic and the risk of stepping past the end.
10. **Grow a vector**  
   When entries arrive one at a time, use a collection that grows. A vector can grow by appending at the end. This avoids guessing a capacity.
11. **Write a function**  
   A named calculation can be reused with several inputs. Its declared return type tells the caller what kind of value comes back.
12. **Milestone · Rover controller**  
   A rover can only cover the distance allowed by its energy supply. Keep the energy rule separate from navigation.

#### Reliable integer calculations

13. **Exact grouping**  
   Integer division discards the fractional part. Use it to count completed groups, leaving any remainder for later.
14. **Spare capacity**  
   The remainder tracks progress inside a group. Apply it again to wrap an exact multiple back to zero.
15. **Round up a batch**  
   Adding one less than capacity before integer division counts a partial final group. This shortcut assumes small nonnegative values.
16. **Minimum guarantees**  
   A conditional expression chooses one of two values. Equality here produces the same result on either branch.
17. **Clamp both ends**  
   Guard clauses handle exceptional values before the normal path. The first return exits immediately.
18. **Signed distance**  
   Subtracting positions gives a displacement. Reversing its sign when negative produces an absolute distance.
19. **Combined conditions**  
   Use two comparisons joined by logical AND for an interval. Choose deliberately whether to accept an endpoint.
20. **Tiered pricing**  
   Charge each tier only for units inside it. The first part of a large purchase still pays the base rate.
21. **Guard division**  
   A zero divisor would stop the calculation. Handle it before the division can be reached.

#### Loop invariants

22. **Inclusive endpoints**  
   Start at one and include each value once. A strict comparison skips the final iteration.
23. **Conditional accumulation**  
   Counting qualifying items adds one per success. Summing them adds their actual values.
24. **Repeated multiplication**  
   Start a product at one. Zero repetitions must preserve the multiplicative identity.
25. **While and progress**  
   Halving shrinks a positive integer until it reaches zero. Update the loop variable every time.
26. **Extract decimal digits**  
   Remainder by ten isolates the last digit. Integer division removes that digit before the next pass.
27. **Rebuild a number**  
   Multiplying a partial result by ten opens the units position. Appending digits from right to left reverses the input.
28. **Preserve the old value**  
   Assignments happen in sequence. Save the remainder before replacing either operand.
29. **Exhaust candidate factors**  
   A factor leaves no remainder. Testing every integer is simple for small positive values.
30. **Project · Progressive budget**  
   Simulate one step at a time. Testing affordability before spending protects the balance from becoming negative.

**Project brief**  
Implement `budget`. Start with n credits. First step costs 4, each next step costs one more. Return the number of affordable steps. Return the result for each call. The lab supplies the inputs.

### Java

Calculate ticket prices using Java strings, arrays, ArrayList and static methods.


#### Foundations

1. **Your first Java program**  
   A Java program usually starts in a method called main. System.out is the standard output stream. Calling println displays a line. Open Full program to see the surrounding code the lab supplies.
2. **Declare a whole number**  
   A variable gives a stored value a readable name. In Java, a declaration describes what kind of value belongs there.
3. **Change a value**  
   A program can update what it remembers as the game changes. A value declared once can be used in later calculations.
4. **Division and remainders**  
   Suppose a crate holds four items. How many complete crates can you fill, and what is left over?
5. **String methods**  
   Java String begins with a capital S. A String cannot be edited in place. A method returns a new value.
6. **Decide with a condition**  
   A condition asks a question and gives a true or false result. Use that result to select which block of instructions runs.

#### Applied skills

7. **Repeat a known number of times**  
   A for loop combines a starting value, a test and an update. Repeating one line is easier to maintain than duplicating it.
8. **Arrays and indices**  
   Keep a group of numbers in one ordered collection. An int[] is a fixed-length array of integers.
9. **Enhanced for loops**  
   When the position does not matter, visit each value directly. This removes index arithmetic and the risk of stepping past the end.
10. **ArrayList and Integer**  
   When entries arrive one at a time, use a collection that grows. ArrayList uses the wrapper type Integer inside angle brackets. Java converts an int as you add it.
11. **Write a static method**  
   A named calculation can be reused with several inputs. Its declared return type tells the caller what kind of value comes back.
12. **Milestone · Ticket controller**  
   One ticket calculator should handle the standard and express rates. Use a boolean parameter to represent the choice.

#### Reliable integer calculations

13. **Exact grouping**  
   Integer division discards the fractional part. Use it to count completed groups, leaving any remainder for later.
14. **Spare capacity**  
   The remainder tracks progress inside a group. Apply it again to wrap an exact multiple back to zero.
15. **Round up a batch**  
   Adding one less than capacity before integer division counts a partial final group. This shortcut assumes small nonnegative values.
16. **Minimum guarantees**  
   A conditional expression chooses one of two values. Equality here produces the same result on either branch.
17. **Clamp both ends**  
   Guard clauses handle exceptional values before the normal path. The first return exits immediately.
18. **Signed distance**  
   Subtracting positions gives a displacement. Reversing its sign when negative produces an absolute distance.
19. **Combined conditions**  
   Use two comparisons joined by logical AND for an interval. Choose deliberately whether to accept an endpoint.
20. **Tiered pricing**  
   Charge each tier only for units inside it. The first part of a large purchase still pays the base rate.
21. **Guard division**  
   A zero divisor would stop the calculation. Handle it before the division can be reached.

#### Loop invariants

22. **Inclusive endpoints**  
   Start at one and include each value once. A strict comparison skips the final iteration.
23. **Conditional accumulation**  
   Counting qualifying items adds one per success. Summing them adds their actual values.
24. **Repeated multiplication**  
   Start a product at one. Zero repetitions must preserve the multiplicative identity.
25. **While and progress**  
   Halving shrinks a positive integer until it reaches zero. Update the loop variable every time.
26. **Extract decimal digits**  
   Remainder by ten isolates the last digit. Integer division removes that digit before the next pass.
27. **Rebuild a number**  
   Multiplying a partial result by ten opens the units position. Appending digits from right to left reverses the input.
28. **Preserve the old value**  
   Assignments happen in sequence. Save the remainder before replacing either operand.
29. **Exhaust candidate factors**  
   A factor leaves no remainder. Testing every integer is simple for small positive values.
30. **Project · Progressive budget**  
   Simulate one step at a time. Testing affordability before spending protects the balance from becoming negative.

**Project brief**  
Implement `budget`. Start with n credits. First step costs 5, each next step costs one more. Return the number of affordable steps. Return the result for each call. The lab supplies the inputs.

### TypeScript

Use the type checker to catch mismatched inputs and model events before your code runs.


#### Foundations

1. **Your first type**  
   TypeScript checks JavaScript before it runs. A type describes which values a name can hold. Try an invalid value and read the line number in the error.
2. **Inference and reassignment**  
   A type can come from the first assigned value. Inference keeps obvious declarations brief while still catching incompatible updates.
3. **Typed functions**  
   A function signature describes what a caller supplies and what the caller receives. It can catch a missing return before the game runs.
4. **Type aliases**  
   A single concept such as a position needs several related fields. Name the shape once and reuse it.
5. **Interfaces**  
   An interface gives a shared name to a shape. Code that only needs a name can accept different objects that provide one.
6. **Typed arrays**  
   A list needs a type for its elements. This protects a numeric calculation from accidental text entries.

#### Applied skills

7. **Union types**  
   A field sometimes arrives as text and sometimes as a number. A union records that choice without giving up type checking.
8. **Optional information**  
   A missing nickname should not break a profile. Make absence part of the contract.
9. **Literal choices**  
   For a small set of allowed modes, accepting arbitrary text makes typos easy. A literal union lists the exact permitted values.
10. **Generics**  
   A helper can preserve an input type even when that type changes between calls. A generic parameter names that type for one call.
11. **Discriminated unions**  
   A success has a result. A failure has a reason. One object with both fields optional makes it possible to forget both.
12. **Milestone · Event ledger**  
   Build an experience balance from a sequence of typed events. A reset must clear only the points earned before it.

#### Contracts and narrowing

13. **Return annotations**  
   A declared return type makes every exit obey one contract. String conversion turns a number into display text.
14. **Optional parameters**  
   An omitted parameter receives undefined. A default supplies a usable number while preserving an explicit zero.
15. **Readonly arrays**  
   A readonly view rules out push and pop at compile time. Nonmutating reductions still work.
16. **Tuple positions**  
   An array type can describe a fixed order. Destructuring preserves the types of the individual positions.
17. **Runtime type guards**  
   A typeof comparison narrows a union inside its branch. String length is only available in the string branch.
18. **Explicit null**  
   A null check separates a missing reading from zero. Nullish coalescing permits a fallback without changing other values.
19. **Property guards**  
   The in operator can distinguish object shapes by the presence of a key.
20. **Validate unknown inputs**  
   Unknown forces a runtime check before arithmetic. Values of other types need an explicit fallback.
21. **Key unions**  
   keyof restricts a lookup to the actual property names of a type. Brackets read the supplied key.

#### Transforming types

22. **Record lookup**  
   Record describes a uniform mapping. Real lookups can still miss, so supply a default.
23. **Partial updates**  
   Partial makes each field optional. A spread applies only the patch fields that are present.
24. **Pick a projection**  
   Pick describes the allowed input fields. It does not remove other properties at runtime, so build an explicit projection.
25. **Readonly properties**  
   Readonly prevents writing to the original through that reference. A spread builds a replacement.
26. **Literal unions**  
   Restricting the possible text values makes spelling mistakes visible to the compiler.
27. **Optional chains**  
   Each optional link guards a missing part of a nested record. A final fallback supplies the promised type.
28. **Typed accumulators**  
   Give reduce a type argument when an empty initial object gives the compiler too little information.
29. **Type predicates**  
   A predicate can tell filter which union member survives. Only make that promise after a real runtime check.
30. **Project · Typed receipts**  
   A tagged union makes the direction explicit. Fold all signed amounts into a single number starting at zero.

**Project brief**  
Implement `balance`. Credit adds, debit subtracts. Return the final balance. Return the result for each call. The lab supplies the inputs.

### Rust

Build a rover load planner. Practice ownership, borrowing, vectors and Option in a Rust subset.


#### First instructions

1. **Your first Rust message**  
   The rover needs a status display. A program is a list of instructions. Run this one and look below the editor for its output.
2. **Give a value a name**  
   A variable lets you reuse a value by name. Choose a name that tells the next reader what the information means.
3. **Count with integers**  
   An integer represents a whole number. Use numbers for quantities you intend to add. Text such as `"3"` has different rules.
4. **Subtract a cost**  
   A subtraction has a direction. Name the starting amount and take the cost away from it.
5. **Price a batch**  
   Multiplication counts equal groups without repeating the same addition. Keep the quantity separate from the price.

#### Numbers and choices

6. **Pack complete groups**  
   When each crate holds the same number of items, integer division counts how many crates you can fill.
7. **Find the leftovers**  
   The remainder tells you what stays behind after making full groups. It is also useful for cycling through turns.
8. **Choose the order of operations**  
   A formula can give a plausible but wrong answer if the operations run in the wrong order. Use parentheses to group a subtotal.
9. **Ask a yes or no question**  
   A Boolean value is either true or false. A comparison produces one of these answers without changing the values.
10. **Combine two conditions**  
   A valid group must have at least one member and fit the available space. Both rules need to hold.

#### State and repetition

11. **Choose one action**  
   An if statement lets the program decide which instructions to run. Keep the normal and fallback paths easy to spot.
12. **Change a stored value**  
   State is information a program remembers between instructions. Use an update when the next instruction should see a new value.
13. **Stop a loop**  
   A loop repeats instructions while a condition holds. Decide what changes on each pass and what makes the loop stop.
14. **Remember a running total**  
   An accumulator holds a result as it grows. Keep it outside the loop so it survives every pass.
15. **Milestone · Count full loads**  
   A loop can take a whole batch at a time. The counter tracks completed batches while stock tracks unprocessed items.

#### Ownership and text

16. **Ownership and moves**  
   An owned String manages its text. Assigning it to a second name transfers ownership. Rust prevents using the old name after the move.
17. **Borrow without taking**  
   A shared reference gives another part of your program permission to read a value. The owner can keep using it.
18. **Clone an independent label**  
   When two owners need to change text independently, clone creates a separate copy. For read-only access a borrow avoids that extra work.
19. **Clean a call sign**  
   Spaces at either end can make two labels look different to the computer. Trim returns a view of the middle text.
20. **Count UTF-8 bytes**  
   A device stores text as bytes. A letter can need more than one byte. Check byte length when planning storage.

#### Collections and records

21. **Index a fixed array**  
   Use an array when the number of readings is fixed. Store values of one type together.
22. **Pair values in a tuple**  
   A tuple groups a fixed set of related values. Each position can have a different type.
23. **Grow a vector**  
   A vector is a list whose length can change. Use it when new readings arrive after the program starts.
24. **Look for a reading**  
   Use a membership test when you only need to know whether a value occurs. The result is a Boolean.
25. **Name fields with struct**  
   A struct gives related fields names. Prefer names when forgetting the order of two integers could cause a mistake.

#### Reliable rover code

26. **Handle a missing reading with Option**  
   Popping an empty vector cannot produce a reading. Rust represents a possible value with Option. Some holds an item and None means it was absent.
27. **Match a status code**  
   A match expression turns several possible inputs into one value. Include a catch-all arm when more inputs are possible.
28. **Return a computed value**  
   A function names a reusable calculation. Its signature describes the input type and the output type.
29. **Loop over a range**  
   A range generates integers in order. Use it to visit positions or count numbered stages.
30. **Project · Rover load planner**  
   A rover has limited space. Process readings in order and keep a running mass. Use a condition to skip items that would exceed the limit.

**Project brief**  
Use a for loop over loads. Take a mass only if it keeps the running total at or below 10. Keep trying later items and display the final mass.

### Go

Build a dispatch service with slices, maps and functions in a Go subset. Also called Golang.


#### First instructions

1. **Your first Go message**  
   The ferry needs a status display. A program is a list of instructions. Run this one and look below the editor for its output.
2. **Give a value a name**  
   A variable lets you reuse a value by name. Choose a name that tells the next reader what the information means.
3. **Count with integers**  
   An integer represents a whole number. Use numbers for quantities you intend to add. Text such as `"3"` has different rules.
4. **Subtract a cost**  
   A subtraction has a direction. Name the starting amount and take the cost away from it.
5. **Price a batch**  
   Multiplication counts equal groups without repeating the same addition. Keep the quantity separate from the price.

#### Numbers and choices

6. **Pack complete groups**  
   When each crate holds the same number of items, integer division counts how many crates you can fill.
7. **Find the leftovers**  
   The remainder tells you what stays behind after making full groups. It is also useful for cycling through turns.
8. **Choose the order of operations**  
   A formula can give a plausible but wrong answer if the operations run in the wrong order. Use parentheses to group a subtotal.
9. **Ask a yes or no question**  
   A Boolean value is either true or false. A comparison produces one of these answers without changing the values.
10. **Combine two conditions**  
   A valid group must have at least one member and fit the available space. Both rules need to hold.

#### State and repetition

11. **Choose one action**  
   An if statement lets the program decide which instructions to run. Keep the normal and fallback paths easy to spot.
12. **Declare once, update later**  
   State is information a program remembers between instructions. Use an update when the next instruction should see a new value.
13. **Stop a loop**  
   A loop repeats instructions while a condition holds. Decide what changes on each pass and what makes the loop stop.
14. **Remember a running total**  
   An accumulator holds a result as it grows. Keep it outside the loop so it survives every pass.
15. **Milestone · Count full loads**  
   A loop can take a whole batch at a time. The counter tracks completed batches while stock tracks unprocessed items.

#### Slices and range

16. **Create a slice**  
   A slice is a view of a sequence. Store a variable number of dock counts in a single variable.
17. **Read a slice position**  
   Every entry in a slice has a position called its index. Count positions from zero.
18. **Update one entry**  
   A correction should affect the chosen reading only. Assign to a slice position to replace that value.
19. **Append an arrival**  
   append returns a slice that includes the new entries. Store the returned slice so the next operation sees its new length.
20. **Select a window**  
   A slice expression selects a continuous interval. Think of its bounds as gaps between entries.

#### Maps and lookups

21. **Range over arrivals**  
   Range lets you visit the entries of a slice in order without manually maintaining a counter.
22. **Keep the index**  
   Use both results from range when the location matters. An index makes a useful position label or priority weight.
23. **Index a map by name**  
   A map looks up a value using a key. Use it for docks whose names are easier to remember than their positions.
24. **Handle a missing key**  
   Looking up a missing integer key returns zero. That is convenient for counts. In other situations a real zero and an absent record may need different treatment.
25. **Record a new booking**  
   A map assignment creates a missing key or replaces the previous value. Read the old count first to avoid losing bookings.

#### Dispatch functions

26. **Write a function value**  
   A function groups a calculation under a name. A local variable can hold that function so the same rule can be called many times.
27. **Pass two arguments**  
   Give each input a separate parameter so a calculation can be reused with different capacities and loads.
28. **Return early at a boundary**  
   A guard clause handles a special case at the start. Returning there keeps the ordinary calculation simple.
29. **Capture a local value**  
   A closure is a function that can read a name from its surrounding scope. This lets you share a setting across calls.
30. **Project · Dispatch queue**  
   A ferry boards groups in arrival order. A break ends a loop immediately, which preserves queue order when a group cannot fit.

**Project brief**  
Board whole groups in order on an eight-seat ferry. Use range. Stop at the first group that cannot fit. Display the number of passengers aboard.

### Lua

Script a treasure game with tables, functions and events in a Lua 5.3 VM.


#### First instructions

1. **Your first Lua message**  
   The treasure chest needs a status display. A program is a list of instructions. Run this one and look below the editor for its output.
2. **Give a value a name**  
   A variable lets you reuse a value by name. Choose a name that tells the next reader what the information means.
3. **Count with integers**  
   An integer represents a whole number. Use numbers for quantities you intend to add. Text such as `"3"` has different rules.
4. **Subtract a cost**  
   A subtraction has a direction. Name the starting amount and take the cost away from it.
5. **Price a batch**  
   Multiplication counts equal groups without repeating the same addition. Keep the quantity separate from the price.

#### Numbers and choices

6. **Pack complete groups**  
   When each crate holds the same number of items, integer division counts how many crates you can fill.
7. **Find the leftovers**  
   The remainder tells you what stays behind after making full groups. It is also useful for cycling through turns.
8. **Choose the order of operations**  
   A formula can give a plausible but wrong answer if the operations run in the wrong order. Use parentheses to group a subtotal.
9. **Ask a yes or no question**  
   A Boolean value is either true or false. A comparison produces one of these answers without changing the values.
10. **Combine two conditions**  
   A valid group must have at least one member and fit the available space. Both rules need to hold.

#### State and repetition

11. **Choose one action**  
   An if statement lets the program decide which instructions to run. Keep the normal and fallback paths easy to spot.
12. **Update a local score**  
   State is information a program remembers between instructions. Use an update when the next instruction should see a new value.
13. **Stop a loop**  
   A loop repeats instructions while a condition holds. Decide what changes on each pass and what makes the loop stop.
14. **Remember a running total**  
   An accumulator holds a result as it grows. Keep it outside the loop so it survives every pass.
15. **Milestone · Count full loads**  
   A loop can take a whole batch at a time. The counter tracks completed batches while stock tracks unprocessed items.

#### Tables and inventory

16. **Join a player name**  
   A message is more useful when it includes the player’s name. Concatenation creates one string from several pieces.
17. **Make a Lua table**  
   A table stores entries. When you write a sequence of values in braces, Lua assigns the first entry index one.
18. **Count inventory slots**  
   Use the length operator on a sequence to find the number of entries. Keep these tables free of holes so their length is unambiguous.
19. **Insert a pickup**  
   Use table.insert to append an item to a sequence. The table changes in place.
20. **Use the latest item**  
   Removing the latest item first is useful for undo histories. A collection used in this order is called a stack.

#### Functions and events

21. **Give objects named fields**  
   A table can group values by meaning. Named fields make a player record easier to understand than numbered positions.
22. **Default a missing field**  
   Looking up an absent table entry gives nil. Supply a default when absence has a clear meaning.
23. **Visit items with ipairs**  
   Use ipairs to visit a sequence in order. It stops at the first missing integer entry.
24. **Write a scoring function**  
   A function gives a rule a name. The caller supplies inputs and receives a value back.
25. **Return two results**  
   Lua can return multiple results from a call. Use this to report a purchase and its effect on the wallet together.

#### Game rules

26. **Respond to a pickup event**  
   A callback is a function you pass to other code. Here the game triggers it when the player picks up an item.
27. **Keep score with a closure**  
   A function can remember a local variable from the surrounding block. This pairing of function and captured state is called a closure.
28. **Attach a method to a table**  
   A method groups behavior with the data it changes. A colon call supplies the receiving table as self.
29. **Look up an event reward**  
   A lookup table lets designers tune points without editing the code that runs each event.
30. **Project · Treasure run**  
   Build a scoring system by combining an ordered event list with a reward table. Unknown events should leave the score unchanged.

**Project brief**  
Sum the event rewards with ipairs and the supplied table. Ignore unknown items, include repeated pickups and display the final score.

### Ruby

Build a game scoreboard. Use blocks, symbols, hashes, classes and methods in offline Ruby.


#### Speak to the player

1. **Your first Ruby message**  
   A program is a set of instructions. Tell the scoreboard to display a message. Look for the result under Output.
2. **Give a value a name**  
   A variable stores information that another instruction can use. Choose a name that describes its purpose.
3. **Count with integers**  
   Numbers without a fractional part are integers. Use them to count whole tickets or game points.
4. **Subtract a cost**  
   The order of a subtraction matters. Start with the amount you have and take away the cost.
5. **Price a batch**  
   Multiplication calculates a total when each item costs the same amount.

#### Calculate a result

6. **Pack complete groups**  
   Whole groups matter when seats come in rows. Work out the number of completely filled rows first.
7. **Find the leftovers**  
   After making full groups, the remainder tells you how many people are still waiting.
8. **Choose the order of operations**  
   Parentheses show which part of a calculation should happen first.
9. **Ask a yes or no question**  
   A comparison produces a Boolean value, either true or false. Test whether the group reaches a minimum.
10. **Combine two conditions**  
   Check both ends of an allowed interval. A group can be too small or too large.

#### Make decisions

11. **Choose one action**  
   An if statement selects the instructions that fit the current situation.
12. **Change a stored value**  
   State is information your program keeps between instructions. Update it when later steps should see the new value.
13. **Stop a loop**  
   A while loop repeats its body for as long as a condition holds. Each pass should bring the loop closer to stopping.
14. **Remember a running total**  
   An accumulator keeps the result as it grows. Create it outside the loop so it survives each pass.
15. **Milestone · Count full loads**  
   The amount left and the number of completed groups change together. Track them in separate variables.

#### Lists and blocks

16. **Choose an array entry**  
   An array stores values in order. Use it for the players in a lineup.
17. **Append a new player**  
   A team can grow during registration. Add the new name without replacing earlier entries.
18. **Visit scores with each**  
   A block is a piece of code passed to a method. The each method runs your block once for every entry.
19. **Transform a list with map**  
   Use map when each input should produce one output. It returns a new array.
20. **Filter with select**  
   A selection keeps only items that pass a test. The result can be shorter than the input.

#### Names and scores

21. **Build a hash with symbols**  
   A hash connects a key to a value. Named fields help readers understand a record.
22. **Choose a default with fetch**  
   An absent field can have a different meaning from a real score of zero. Supply a fallback for missing data.
23. **Format a scoreboard**  
   Interpolation puts a computed value inside a string. Keep the display format in one place.
24. **Define a reusable method**  
   A method gives a calculation a name. A parameter stands for a value supplied later.
25. **Reject invalid scores early**  
   A guard clause handles a special input before the ordinary calculation. This keeps the main rule short.

#### Design a team

26. **Create a player class**  
   A class describes how to create objects with their own data. Each player gets a separate name.
27. **Expose a reader**  
   A reader gives other code permission to inspect a value. Keep updates inside the class.
28. **Change state with a method**  
   An object can control how its total changes. Give the operation a name that explains its purpose.
29. **Combine a filter and a sum**  
   Method chaining passes one result directly to the next operation. Keep each step easy to read.
30. **Project · Team scoreboard**  
   A scoreboard should calculate a total from the events it receives. Separate the rule for accepting scores from the final display.

**Project brief**  
Define total(events). Sum positive points from the hashes. Missing points count as zero. Display the returned number.

### PHP

Process event registrations. Work with arrays, forms, validation, functions and JSON in offline PHP.


#### Speak to the player

1. **Your first PHP message**  
   A program is a set of instructions. Tell the ticket desk to display a message. Look for the result under Output.
2. **Give a value a name**  
   A variable stores information that another instruction can use. Choose a name that describes its purpose.
3. **Count with integers**  
   Numbers without a fractional part are integers. Use them to count whole tickets or game points.
4. **Subtract a cost**  
   The order of a subtraction matters. Start with the amount you have and take away the cost.
5. **Price a batch**  
   Multiplication calculates a total when each item costs the same amount.

#### Calculate a result

6. **Pack complete groups**  
   Whole groups matter when seats come in rows. Work out the number of completely filled rows first.
7. **Find the leftovers**  
   After making full groups, the remainder tells you how many people are still waiting.
8. **Choose the order of operations**  
   Parentheses show which part of a calculation should happen first.
9. **Ask a yes or no question**  
   A comparison produces a Boolean value, either true or false. Test whether the group reaches a minimum.
10. **Combine two conditions**  
   Check both ends of an allowed interval. A group can be too small or too large.

#### Make decisions

11. **Choose one action**  
   An if statement selects the instructions that fit the current situation.
12. **Change a stored value**  
   State is information your program keeps between instructions. Update it when later steps should see the new value.
13. **Stop a loop**  
   A while loop repeats its body for as long as a condition holds. Each pass should bring the loop closer to stopping.
14. **Remember a running total**  
   An accumulator keeps the result as it grows. Create it outside the loop so it survives each pass.
15. **Milestone · Count full loads**  
   The amount left and the number of completed groups change together. Track them in separate variables.

#### Arrays and fields

16. **Read an array**  
   An array holds several related values. Use one to keep the names of event sessions in order.
17. **Add a registration**  
   Append a new entry without calculating its position. Count the array when you need its current size.
18. **Loop with foreach**  
   A foreach loop visits the values in an array. This works even when you do not know how many bookings will arrive.
19. **Give fields a key**  
   An associative array stores a value under a meaningful key. Read a form field by name instead of guessing its position.
20. **Default a missing field**  
   An optional field might be missing from the submission. Set a fallback before displaying it.

#### Validate a form

21. **Trim the name**  
   A registration containing only spaces should count as empty. Clean the input before making a decision.
22. **Join a confirmation message**  
   Build a message from a fixed greeting and a field that changes for each person.
23. **Normalize a short code**  
   A short event code might arrive in mixed case. Standardize its spelling before matching it.
24. **Check the type as well as the value**  
   A text field containing a digit is still text. Strict comparison helps you distinguish it from an integer.
25. **Validate a required field**  
   Validation means deciding whether input meets the rules before accepting it. A missing name and a blank name both need attention.

#### Build a response

26. **Define a typed function**  
   Give a pricing rule a name so the same calculation can run for different orders. Type declarations document what the function expects.
27. **Return early on invalid input**  
   A guard clause ends a function early for an input it cannot accept. Keep rejected orders away from the pricing calculation.
28. **Count accepted forms**  
   A list of submissions is an array of arrays. Check each record separately before counting it.
29. **Encode a JSON response**  
   A client can read a structured result more reliably than a sentence. JSON represents records as text with named fields.
30. **Project · Event registration**  
   Combine validation and a response. A single function should make a decision from the supplied form, then the caller can encode it.

**Project brief**  
Write register to return an array. Reject absent or blank names and integer seat counts outside 1 through 4 with a single error field equal to Invalid. Otherwise return the trimmed name and total at five per seat, in that order. The last line displays JSON.

## Core concepts

### Object-Oriented Programming

Give Python objects responsibilities. Practice encapsulation, composition and polymorphism.


#### Foundations

1. **Blueprints and instances**  
   A class describes a kind of thing. An instance is one individual thing created from that class. Imagine two different drones built from the same plan.
2. **Initialize every instance**  
   It is easy to forget to set a field on a new object. Initialization gives every instance a predictable starting point.
3. **Methods change state**  
   A method is a function called on an object. It can update the object’s stored state without the caller knowing where that state lives.
4. **Avoid shared lists**  
   An attribute defined on a class is shared through the class. A mutable list there can cause a new player to inherit another player’s inventory.
5. **Protect an invariant**  
   An invariant is a rule that should hold after every operation. A battery should never have negative charge. Put the rule next to the state it protects.

#### Applied skills

6. **Compose smaller objects**  
   Composition means giving one object a collaborator. A ship has an engine. The ship can delegate work and the engine can change independently.
7. **Inherit shared behavior**  
   A specialized type can reuse a more general type’s behavior. Inheritance fits when each specialized object can stand in for its parent.
8. **Override one operation**  
   A child can specialize one method while using the other behavior supplied by its parent. Keep the meaning of inputs and outputs consistent.
9. **Polymorphism without type checks**  
   Polymorphism lets one operation work with several kinds of object. In Python the shared method can be enough, even without a shared parent.
10. **Milestone · Cargo hold**  
   Design a hold that enforces a weight limit, remembers its cargo and can report free capacity. Callers should not need to recalculate the limit themselves.

#### Object protocols

11. **String representation**  
   Python calls __str__ to obtain readable text. Return a string rather than printing inside the method.
12. **Collection length**  
   Special methods let familiar functions work on custom objects. __len__ must return a nonnegative integer.
13. **Value equality**  
   Equality can describe a domain value even when instances are different. Compare their fields explicitly.
14. **Membership protocol**  
   Implement __contains__ so callers can ask a question with in without reading internal storage.
15. **Index access**  
   Brackets call __getitem__ with an index. Delegate to a list when it already handles negative offsets.
16. **Callable objects**  
   __call__ lets an instance behave like a function. The instance can remember configuration between calls.
17. **Class defaults**  
   Reading through an instance can fall back to a class attribute. An instance assignment shadows that shared default.
18. **Instance overrides**  
   Assigning a plain field to one instance leaves the class default available to its siblings.
19. **Computed properties**  
   Derived data can become stale if stored independently. Recompute it from source dimensions when requested.
20. **Independent snapshots**  
   A second reference to a list still points at the same object. A slice copies the outer collection.

#### State and collaboration

21. **Guard clauses**  
   Reject invalid commands before they reach the state change. A rejected deposit must preserve the old balance.
22. **Atomic spending**  
   An affordability check belongs beside the balance change. An exact spend is permitted.
23. **Collaborating objects**  
   One operation coordinates two balances. Their total should stay constant when a transfer succeeds.
24. **Reset a lifecycle**  
   Resetting an object should restore its documented starting state. Verify by using the object again.
25. **Fluent methods**  
   Returning self lets the next operation act on the same object. Each method is still responsible for one change.
26. **Override a policy**  
   A derived class can replace a class attribute used by an inherited method. The method reads from the actual instance.
27. **Inject a collaborator**  
   An object can store a function and delegate the changing part of its work. This keeps the caller independent of the rule.
28. **Aggregate objects**  
   A collection of objects can answer a group question by asking each member for its own contribution.
29. **Record transitions**  
   Store an event only when its corresponding change is accepted. Give each log its own list.
30. **Project · Limited cart**  
   A cart owns its capacity rule. A caller can offer many items without duplicating the check or changing the internal list.

**Project brief**  
Implement `cart`. Create a Cart that accepts at most three items. Offer each number in order. Return the total of accepted numbers. Return the result for each call. The lab supplies the inputs.

### Data Structures

Choose a stack, queue, set, dictionary, tree or graph for the task. Code it in Python.


#### Foundations

1. **Lists and slices**  
   A list keeps items in order. Use it when a position matters or when values can repeat.
2. **Tuples as records**  
   A coordinate has two positions whose meanings should stay fixed. A tuple groups values together and prevents assigning a replacement to one slot.
3. **Stacks and undo**  
   When undoing edits, the newest change must be removed first. This order is called last in, first out.
4. **Queues and fairness**  
   A queue processes the oldest request first. This is first in, first out, the order used by a checkout line.
5. **Sets for membership**  
   A guest list can contain repeated scans. A set stores each distinct value once, so it is useful when membership matters more than order.

#### Applied skills

6. **Dictionaries as indexes**  
   A dictionary pairs a unique key with a value. A lookup by key usually needs less work than scanning a long list.
7. **Grids and coordinates**  
   A board can be a list of rows. Each row is itself a list of cells. Changing the order of the two indices points to a different location.
8. **Linked nodes**  
   In a linked list each node carries a value and a reference to the next node. You can walk the chain without knowing its length first.
9. **Trees and children**  
   A tree organizes values under one root. Each node has children. A leaf is a node with no children.
10. **Milestone · Route map**  
   A graph describes connections that can branch or circle back. An adjacency list maps each place to its direct neighbors.

#### Choosing a representation

11. **Bounded history**  
   Retain a small suffix when only recent actions matter. A slice is simple for small buffers but copies entries.
12. **Undo with a stack**  
   A stack exposes its newest entry. Slicing can model a pop without changing the original stack.
13. **Circular queues**  
   A queue can be represented by two consecutive slices. Rotating changes the front while preserving the circular order.
14. **Cardinality**  
   Sets collapse equal values and discard position. Compare sizes to learn how much duplication was present.
15. **Sorted set intersection**  
   Set operations express membership without pairwise scans. Sort the answer so callers receive a predictable order.
16. **Difference and coverage**  
   Subtraction on sets is directional. Put required items on the left when looking for gaps.
17. **Buckets**  
   A list per key lets multiple entries share a category. Starting a fresh list prevents unrelated groups sharing state.
18. **Reverse indexes**  
   An inverted index answers where a value occurs. A list of positions preserves repeated matches.
19. **Direct addressing**  
   For small bounded integers the key itself can be an array position. Empty positions must stay zero.
20. **Run-length encoding**  
   Runs compress adjacent duplicates. Repeated values separated by a different value start new runs.

#### Grids and networks

21. **Columns via zip**  
   A star unpacks a grid into separate rows. zip collects items at equal positions into a column.
22. **Flatten rows**  
   The first for chooses a row. The second visits only entries in that row, giving row-major order.
23. **Reduce one axis**  
   Summing rows and summing columns answer different questions. Check a nonsquare grid to expose swaps.
24. **Sparse coordinates**  
   Storing positions alone can save space when only a few cells are active.
25. **Edge lists**  
   An edge stores two endpoints. A vertex may appear in either position or in several edges.
26. **Directed degrees**  
   Counting arrivals measures incoming edges. Reversing a pair would measure departures instead.
27. **Adjacency lists**  
   A map from a vertex to its neighbors avoids scanning every edge on each lookup.
28. **Reverse an edge**  
   Reversing every link answers who can reach a destination. Reversing the list order alone leaves directions unchanged.
29. **Consecutive links**  
   A path stores each stop once. Sliding a pair of positions along it recovers individual links.
30. **Project · Two-way routes**  
   An undirected link can be traveled from either end. Store both directions, using sets to collapse repeats and self-links.

**Project brief**  
Implement `network`. Return sorted neighbor lists for every endpoint of the undirected edges. Return the result for each call. The lab supplies the inputs.

### Algorithms

Trace searches and sorting. Use Python to find a shortest path and compare running costs.


#### Foundations

1. **Linear search**  
   An algorithm is a sequence of steps that solves a problem. A linear search checks entries one by one and works without sorted data.
2. **Binary search**  
   A sorted list lets you discard half the remaining candidates after comparing the middle item. That gives logarithmic growth, O(log n), in the number of comparisons.
3. **Frequency counting**  
   Counting each value with a separate full scan can repeat a lot of work. A dictionary lets one pass update every count.
4. **Two moving pointers**  
   To find a pair with a given sum in a sorted list, start at opposite ends. Each comparison tells you which endpoint cannot work.
5. **A sliding window**  
   To find the busiest consecutive hours, reuse the previous total. Two neighboring windows share most of their entries.

#### Applied skills

6. **Insertion sort**  
   Sort a list the way you might sort cards in your hand. Keep the left side in order and insert one new value at a time.
7. **Recursion and base cases**  
   A recursive function calls itself on a smaller problem. It must reach a case that returns without making another call.
8. **Reuse earlier answers**  
   When a large problem overlaps with smaller ones, storing completed answers avoids repeating work. This is the idea behind dynamic programming.
9. **Explore a graph by layers**  
   Breadth-first search visits places one connection away before visiting places two away. A queue preserves this ordering.
10. **Milestone · Shortest route**  
   Find the smallest number of hops between stations. When every link has the same cost, the first visit by breadth-first search has the fewest hops.

#### Searching and ordering

11. **Search with an early exit**  
   Returning inside the loop stops the scan. Keep the failure return outside so later entries get a chance.
12. **Lower bound**  
   A sorted insertion point counts the entries strictly smaller than the target. Ties belong to the right of that position.
13. **Nearest neighbor**  
   A distance function lets min compare by closeness. Stable tie breaking favors the earliest match.
14. **Distinct rank**  
   Remove duplicates before ranking so tied winners share a position. Guard short inputs.
15. **One bubble pass**  
   Swapping adjacent out-of-order pairs moves an extreme value to the end. One pass may leave other pairs unsorted.
16. **Selection step**  
   Selection sort places one chosen value at its final index per pass. A swap moves the displaced value back.
17. **Stable partition**  
   Two passes can preserve encounter order within each partition. Assign ties to exactly one side.
18. **Merge sorted halves**  
   Two sorted streams only need their current heads compared. Slicing off whole tails preserves any unconsumed numbers.

#### Accumulation and optimization

19. **Running totals**  
   Maintain one total as you walk. Recording after addition includes the current entry.
20. **Running maximum**  
   The best value so far summarizes a prefix. Start with real data so negative inputs work.
21. **Best adjacent pair**  
   Consider each possible start only once. A default covers inputs without any pair.
22. **Count transitions**  
   A change needs two observations. Pair a sequence with its tail to avoid a special first iteration.
23. **Stable deduplication**  
   A membership set gives quick lookups while a separate list keeps insertion order.
24. **Complement search**  
   For a target sum each value determines its missing partner. Check earlier entries before storing the current one.
25. **Factorial by iteration**  
   Each multiplication extends the product by one factor. The empty product is one.
26. **Euclidean algorithm**  
   Replacing a larger value by its remainder preserves common divisors. Eventually the remainder becomes zero.
27. **Rolling state**  
   A recurrence that reads two prior results only needs two slots. Simultaneous assignment reads both old values first.
28. **Pack small items**  
   With equal reward per item, choosing the lightest first leaves the most space. That assumption matters for greedy choices.
29. **Maximum segment**  
   At each position choose between restarting and extending. Track the global winner separately from the current segment.
30. **Project · Best trade**  
   Keep the cheapest earlier price. Comparing today with that minimum respects time order without testing every pair.

**Project brief**  
Implement `profit`. Find the maximum single buy-then-sell profit. Return zero if no gain is possible. Return the result for each call. The lab supplies the inputs.

### SOLID Principles

Explore five principles for changing responsibilities and replacing dependencies in JavaScript.


#### Foundations

1. **S · Single responsibility**  
   A report changes when the fare rules change and when the design team changes its layout. Separating those concerns keeps a visual change from altering the total.
2. **O · Open for extension**  
   A shipping app gets new delivery modes every month. A growing if chain forces edits to the dispatcher every time a partner joins.
3. **L · Substitution**  
   A faster store is useful only if every existing caller can still use it. Returning undefined instead of the promised empty list breaks callers that read length.

#### Applied skills

4. **I · Small interfaces**  
   A dashboard needs to read a balance. Requiring it to know how to edit or delete an account makes its dependencies unnecessarily broad.
5. **Milestone · Dependency inversion**  
   A route service needs access to a vehicle and a way to record a reservation. Its rules should survive a switch from a test store to a real one.

#### Single responsibility

6. **Separate formatting**  
   A presenter changes when wording changes. A scoring rule changes for a different reason. Return a label without adjusting the score.
7. **Isolate validation**  
   Validation answers whether input is allowed. Saving and formatting can happen after that answer.
8. **Wire representation**  
   Changing the transmission format should affect just the serializer. Pick a stable subset of fields.
9. **Pure policy**  
   Extract arithmetic so presentation cannot silently change how awards are calculated.
10. **Plan effects**  
   Choose the recipients separately from delivering a message. A pure list can be tested without sending anything.

#### Open for extension

11. **Compose policies**  
   A collection of rules lets you add a rule without rewriting the loop. Order matters when one rule changes another’s input.
12. **Keyed strategies**  
   A registry maps known names to behavior. Selecting by key avoids a chain of conditionals as new options appear.
13. **Validation plugins**  
   Adding predicates to a list extends validation. All rules must approve a record before acceptance.
14. **Extension fallback**  
   A missing extension needs a predictable default. Identity passes the original value through unchanged.
15. **Add behavior externally**  
   A wrapper can extend a calculation without editing its implementation. Delegate once to preserve the old work.

#### Substitution

16. **Valid zero**  
   A replacement must accept every input promised by the original contract. Tightening valid input excludes existing callers.
17. **Preserve a guarantee**  
   If callers require a nonnegative balance every implementation must uphold it, even after large deductions.
18. **Consistent missing values**  
   Switching from a list to a map should not expose different absent-value behavior. Normalize the result at the boundary.
19. **Preserve ordering**  
   If callers rely on encounter order then sorting changes the contract even when the same values are present.
20. **Respect immutability**  
   A replacement that mutates its input introduces a new side effect. Work on a copy to protect callers.

#### Interface segregation

21. **Narrow read contract**  
   A caller that only displays names needs no write access. Pass the name rather than a whole profile.
22. **Write-only collaborator**  
   A consumer can accept a single write function instead of a large storage interface. A local array makes the effect visible.
23. **Optional abilities**  
   A capability check lets read-only objects avoid fake write methods. Do not silently attempt an unsupported operation.
24. **Minimal payloads**  
   Each client can see its own narrow view of the same resource. A score widget has no need for names.
25. **Independent callbacks**  
   Read and write can be supplied independently. This allows a read-only source to feed another destination.

#### Dependency inversion

26. **Inject time**  
   A hidden current time makes a test nondeterministic. Pass a clock function that can return a fixed instant.
27. **Inject identity**  
   ID generation is a dependency. A predictable generator lets a test verify the exact record shape.
28. **Inject arithmetic**  
   Pass behavior as an argument when the caller should choose a pricing policy. Keep orchestration independent of rates.
29. **Replace storage**  
   An in-memory lookup can stand in for a repository when both return the same record shape.
30. **Project · Pluggable awards**  
   Wire dependencies at one outer point. A policy computes the reward and a separate writer records it. Tests can replace either one.

**Project brief**  
Implement `workflow`. Pass a triple rule and array writer to award. For positive xp only, collect one object containing id and reward. Return the array. Return the result for each call. The lab supplies the inputs.

### Regular Expressions

Read patterns in JavaScript. Validate forms, extract fields and parse a route manifest.


#### Reading a pattern

1. **Literal matches**  
   Slashes delimit a pattern. test looks anywhere in the supplied string, and case matters by default.
2. **Ignore case**  
   An i flag after the closing slash allows different letter cases without changing the source text.
3. **Start anchor**  
   A caret at the start of a pattern pins the match to the beginning of the input.
4. **End anchor**  
   A dollar sign pins the preceding pattern to the end.
5. **Match the whole value**  
   Using both anchors prevents a valid fragment from hiding extra characters.
6. **One wildcard**  
   An unescaped dot matches one character other than a line terminator by default.
7. **Escape punctuation**  
   A backslash removes the wildcard meaning of a dot. Use it for file extensions.
8. **Character classes**  
   Brackets describe a choice for one character. Additional letters in the brackets provide alternatives.
9. **Letter ranges**  
   A hyphen between endpoints specifies a range. ASCII uppercase letters run from A through Z.
10. **Negated classes**  
   A caret just inside brackets excludes the listed characters. It consumes one character when successful.

#### Repetition and groups

11. **Whitespace escapes**  
   Backslash s matches a whitespace character including tabs. Uppercase S is its complement.
12. **Word characters**  
   The common JavaScript word class includes ASCII letters, digits and underscore. Punctuation falls outside it.
13. **One or more**  
   A plus repeats its preceding unit at least once. A global search returns all matching runs.
14. **Optional unit**  
   A question mark makes just the previous unit optional. Put both anchors around a whole code.
15. **Exact repetition**  
   Braces specify a repeat count for the preceding atom. They avoid manually duplicating a long class.
16. **Bounded repetition**  
   Two numbers in braces define inclusive lower and upper lengths.
17. **Alternatives**  
   A vertical bar separates complete alternatives. Group choices if they share a prefix or suffix.
18. **Noncapturing groups**  
   A group lets anchors apply to both alternatives. A question mark and colon avoid storing a capture.
19. **Word boundaries**  
   A word boundary matches a position between word and nonword regions without consuming a character.
20. **Backreferences**  
   Parentheses remember a match. A numbered backreference requires the exact same characters again.

#### Extract and transform

21. **First capture**  
   Without a global flag match returns the full match followed by the captures. Index one retrieves the first group.
22. **Global searches**  
   With g the match method collects all nonoverlapping results. An empty fallback handles no matches.
23. **Replace all**  
   Replacement without g stops after the first match. Global replacement keeps scanning after each edit.
24. **Trim and compress**  
   Trim first so separators at the ends disappear. The plus groups consecutive spaces into one match.
25. **Split on separators**  
   A pattern can handle more than one delimiter. Filtering removes empty tokens at the edges.
26. **Reuse captured text**  
   Dollar numbers in replacement strings insert captured text without parsing fields manually.
27. **Shortest span**  
   A question mark after a quantifier makes it stop at the first possible endpoint. Greedy matching reaches the last one.
28. **Look ahead**  
   A positive lookahead asserts what comes next without including it in the returned match.
29. **Strip a prefix**  
   An anchored replacement removes only a leading label. A matching word inside the content stays intact.
30. **Project · Route parser**  
   Validate the complete line before using captured fields. Preserve leading zeros by keeping digits as text.

**Project brief**  
Implement `manifest`. Match exactly three uppercase letters, a hyphen and two digits. Return the two captures as a list or an empty list. Return the result for each call. The lab supplies the inputs.

### Functional Programming

Compose functions and transform data without changing your inputs. Uses JavaScript.


#### Transform without mutation

1. **Pure calculations**  
   A pure function depends only on its arguments. A caller can reuse it without resetting hidden state.
2. **A fresh collection**  
   Spread copies the outer array. New items can be added without changing the caller’s array.
3. **Insert at the front**  
   Place the extra entry before the spread to preserve the original tail.
4. **Skip a prefix**  
   Slice copies a range and leaves its source untouched. Short arrays yield an empty remainder.
5. **Pointwise mapping**  
   A callback receives each current value. One result is returned at every original position.
6. **Predicates**  
   A predicate answers a yes or no question. Filter retains values whose answers are true.
7. **Negate a condition**  
   Negating an existence test expresses absence. Empty arrays contain no counterexamples.
8. **Match with fallback**  
   Find returns the first matching value or undefined. Zero is a possible successful result.
9. **Remove only missing values**  
   A truthy filter also drops valid zeros. Explicit comparisons preserve meaningful falsy data.
10. **Compose steps**  
   Each array method passes its result to the next. Order matters when a condition depends on a transformed value.

#### Folds and collections

11. **Additive fold**  
   The initial value defines the empty result. On each step a callback returns the next total.
12. **Largest value**  
   A maximum can be folded from the first value when the input is guaranteed nonempty.
13. **Count with a fold**  
   A condition can determine whether each step increases a count. No intermediate list is needed.
14. **Build a dictionary**  
   A computed key picks the bucket to update. Spread carries unaffected keys forward. Copying many keys per item can be expensive.
15. **Partition values**  
   Two output arrays let a single pass classify all items. Keep their internal order stable.
16. **Zero or many outputs**  
   A flatMap callback may produce an empty array to omit an item or many entries to expand one.
17. **Map with an index**  
   The second map argument is the zero-based position. Derive a display number without altering the data.
18. **Pairwise mapping**  
   The current index can look up another value. Stop at the shorter array when pairing unequal lists.
19. **Copy before sorting**  
   Sort mutates its receiver. Copy first and supply a numeric comparator.
20. **Fold from the right**  
   A right fold starts at the final item. Appending on each visit reverses encounter order.

#### Higher-order functions

21. **Functions as values**  
   A named callback can be passed without calling it. Map supplies each value later.
22. **Repeated application**  
   A function can accept another function. The second call receives the output of the first.
23. **Currying**  
   A sequence of one-argument functions lets a caller supply parameters at different times.
24. **Capture a threshold**  
   A closure remembers its outer parameter after its creator returns. Reuse that parameter as a filter rule.
25. **Composition order**  
   Function composition feeds one result to another function. Read nested calls from the inside out.
26. **A pipeline of functions**  
   A fold over functions treats a value as the accumulator. Each stage transforms that value for the next stage.
27. **Immutable record updates**  
   Spreading an object creates a shallow copy. Override only fields that are changing.
28. **Conditional mapping**  
   A conditional in map can keep some records unchanged. Filter would remove them entirely.
29. **State reducers**  
   A reducer computes a next state from the current state and one event. Replaying the same events reconstructs the same result.
30. **Project · Score pipeline**  
   Filter invalid entries, compute weighted points and fold to one total. Each step has a single job.

**Project brief**  
Implement `score`. Keep even numbers, square them, then return their sum with zero for empty input. Return the result for each call. The lab supplies the inputs.

## Software design

### Architecture

Separate business rules, data access and side effects in a JavaScript booking service.


#### Foundations

1. **Separate rules from display**  
   A dispatch app needs the same price on a screen and in a receipt. If each screen calculates it separately they can disagree after a price change.
2. **Give a function a contract**  
   A contract says what a caller can provide and what it can expect back. A seat number should be a positive whole number. Decide what happens on bad input.
3. **Keep one source of truth**  
   A booking screen stores the passenger list and the number of passengers. If someone edits only one, a seat can appear to be free when it is taken.
4. **Protect shared state**  
   An undo feature needs the old booking as well as the new one. Mutating the original makes both screens show the change.
5. **Model allowed transitions**  
   Can a canceled flight take off? A state machine describes which changes are allowed, so contradictory flags cannot leave a flight both canceled and flying.
6. **Use composition**  
   A checkout needs a total, a discount and a receipt. Smaller functions can be combined in different orders. Their order can change the result.

#### Applied skills

7. **Inject a dependency**  
   A function that always reads the system clock is hard to test at midnight. Pass a clock function in so the caller can control what time means.
8. **Adapt an external format**  
   One service calls the identifier pilot_id. Your app uses id. An adapter translates data at the boundary so every screen can use the same internal shape.
9. **Swap a policy**  
   Two routes can charge different rates. A strategy is a replaceable rule. The checkout can apply one without knowing which route led to it.
10. **Separate data access**  
   Changing a database should not require rewriting the rules for a booking. A repository is an object that hides how records are located.
11. **Separate decisions from effects**  
   Sending a notification is an effect outside your calculation. If your code sends one before checking capacity, someone could receive a confirmation for a rejected request.
12. **Milestone · Booking service**  
   Bring the layers together. A service should check rules before asking its storage dependency to write a change.

#### Boundaries and contracts

13. **Transfer objects**  
   Build a small data transfer object at the boundary so callers are unaffected by unrelated stored fields.
14. **Rename external fields**  
   An adapter isolates names imposed by a supplier. Keep domain code speaking in its own terms.
15. **Command envelopes**  
   A command represents requested work. A stable verb can be logged separately from its payload.
16. **Past-tense events**  
   An event records what happened. Use a stable identifier instead of embedding a mutable profile.
17. **Read models**  
   Shape a view for its reader. A derived label can be rebuilt without changing the source record.
18. **Versioned formats**  
   A version marker lets readers interpret older data while writers adopt a new layout.
19. **Compatibility adapter**  
   Normalize both versions before doing business calculations. Preserving zero prevents a real score being treated as absent.
20. **Configuration precedence**  
   Later fields override earlier ones. Give explicit caller configuration higher priority than defaults.
21. **Result types**  
   A result tagged with ok lets callers distinguish success from failure before using its contents.

#### Coordinating work

22. **Normalize at entry**  
   Normalize external text once. Internal rules can then compare canonical forms.
23. **Business policy**  
   A domain rule should accept the facts it needs without requiring a transport or a database.
24. **Repository boundary**  
   One lookup function can hide how rows are stored. Clients should see one convention for missing results.
25. **Transformation pipeline**  
   Each stage should accept the previous stage’s result. Dropping fields too early can discard facts needed by a later rule.
26. **Aggregate invariant**  
   A collection enforces a rule across its members. Checking each item alone cannot enforce a total limit.
27. **Snapshot boundaries**  
   Copying an array still shares its objects. Copy each record you plan to change before updating it.
28. **Replay events**  
   An append-only log can reconstruct a value by applying each change from a known start.
29. **Separate delivery**  
   An outbox records pending work alongside a change. This model returns both pieces together without sending anything.
30. **Project · Award workflow**  
   Keep eligibility, update and event recording together in a use case. An ineligible user must receive neither change nor event.

**Project brief**  
Implement `service`. At xp of 3 or more add 2 and emit the id. Return user and events array. Otherwise keep the user and emit nothing. Return the result for each call. The lab supplies the inputs.

### Software Testing

Write tests that catch broken implementations, protect edge cases and support refactoring.


#### Foundations

1. **What makes a useful test?**  
   A test runs code with known inputs and compares the result with an expectation. A useful test passes working code and fails when a bug changes the result.
2. **Catch a hardcoded answer**  
   A function that always returns 6 passes a test for double(3). Choose another input whose expected result differs.
3. **Test the boundary**  
   A pilot qualifies at 10 xp. Testing 100 cannot tell whether the developer wrote greater than or greater than or equal to.
4. **Empty and single-item lists**  
   A loop can look right for several items and fail on empty input. Decide what the result of an empty collection should be.
5. **Compare list contents**  
   Two different arrays can contain the same values. Strict equality compares their identity. Test what callers can observe about the contents.

#### Applied skills

6. **Detect unwanted mutation**  
   A sorting helper should return a sorted copy so the original order is still available for undo. Checking only the returned order misses a broken promise.
7. **Record a side effect**  
   Some functions produce no useful return value. A reminder service might instead call a notification function. A test spy records calls so you can verify that interaction locally.
8. **Check failures deliberately**  
   An error is part of a contract too. A parser might reject malformed data by throwing a particular error. Verify both normal and exceptional behavior.
9. **Refactor under tests**  
   Refactoring changes the structure of code while preserving behavior. A test suite gives you examples to protect as you extract a reusable calculation.
10. **Milestone · Regression suite**  
   After a booking bug, write a test that would have caught it. A regression test keeps the same defect from slipping back into the service.

#### Boundary testing

11. **Signed inputs**  
   The contract is to double a number. The sample has a bug. Predict what it actually does.
12. **Zero is data**  
   The contract is to return the input unchanged. The sample has a bug. Predict what it actually does.
13. **Inclusive cutoffs**  
   The contract is to accept numbers at least 5. The sample has a bug. Predict what it actually does.
14. **Upper bounds**  
   The contract is to cap a number at 10. The sample has a bug. Predict what it actually does.
15. **Rounding policy**  
   The contract is to round down to an integer. The sample has a bug. Predict what it actually does.
16. **Remainder classes**  
   The contract is to accept multiples of 3. The sample has a bug. Predict what it actually does.
17. **Preserve case**  
   The contract is to return uppercase text. The sample has a bug. Predict what it actually does.
18. **Trim both ends**  
   The contract is to trim outer whitespace. The sample has a bug. Predict what it actually does.
19. **Empty string**  
   The contract is to return the string length. The sample has a bug. Predict what it actually does.
20. **Substring position**  
   The contract is to find the first position of a. The sample has a bug. Predict what it actually does.

#### Detecting regressions

21. **Missing match**  
   The contract is to find the first position of z. The sample has a bug. Predict what it actually does.
22. **Separator handling**  
   The contract is to join words with a hyphen. The sample has a bug. Predict what it actually does.
23. **Count duplicates**  
   The contract is to count all entries. The sample has a bug. Predict what it actually does.
24. **Single-element lists**  
   The contract is to return the last number of a nonempty list. The sample has a bug. Predict what it actually does.
25. **Negative maxima**  
   The contract is to return the largest item in a nonempty array. The sample has a bug. Predict what it actually does.
26. **False versus missing**  
   The contract is to return the enabled flag or true if absent. The sample has a bug. Predict what it actually does.
27. **Nested fields**  
   The contract is to return user.id. The sample has a bug. Predict what it actually does.
28. **Order sensitivity**  
   The contract is to return the second number. The sample has a bug. Predict what it actually does.
29. **Missing charges**  
   The contract is to add 3 to positive amounts and keep zero unchanged. The sample has a bug. Predict what it actually does.
30. **Project · Shipping tests**  
   The contract is to charge zero at 10 or more and 2 otherwise. The sample has a bug. Predict what it actually does.

**Project brief**  
Write `check(candidate)` for this contract — charge zero at 10 or more and 2 otherwise. Return true for correct functions and false for broken ones. Try both `9` and `10`.

### Design Patterns

Build factories, adapters and observers, then connect them in a JavaScript event pipeline.


#### Foundations

1. **Factory**  
   Creating a user in several places can lead to inconsistent defaults. A factory is a function that creates a ready-to-use object.
2. **Strategy**  
   A strategy represents a replaceable algorithm. Use it when several approaches solve the same problem with the same inputs.
3. **Adapter**  
   A new map service provides latitude and longitude in a different shape. An adapter translates an existing interface into the one your client expects.
4. **Decorator**  
   A decorator wraps an operation while keeping its calling convention. It can add formatting or measurements without changing the original function.

#### Applied skills

5. **Observer**  
   A score change can update a badge and a leaderboard. An observer lets several listeners react without the source needing to understand each screen.
6. **Command**  
   Representing an action as data allows you to queue, log or replay it. A command describes what to do separately from the code that does it.
7. **Facade**  
   Booking a trip can involve several tools. A facade gives callers one simple operation while preserving the sequence behind it.
8. **Milestone · Event pipeline**  
   Combine a factory, a replaceable policy and observers. Different teams should be able to create independent channels with their own transformation rules.

#### Creating and wrapping objects

9. **Stepwise builder**  
   A builder collects choices and exposes the finished object at the end. Validate defaults in one place.
10. **Prototype defaults**  
   Object.create delegates missing properties to a prototype. The instance can override defaults without changing its siblings.
11. **Abstract factory**  
   A family of creation functions keeps related products consistent. Pass one shared theme into both creators.
12. **Lazy initialization**  
   Create an expensive value only on demand, then reuse it. Track construction separately from the number of reads.
13. **Shared values**  
   A flyweight shares identical immutable data across many uses. Count unique keys to estimate how many values must be stored.
14. **Access proxy**  
   A proxy can check a condition before forwarding a request. Keep the underlying operation independently callable.
15. **Separate representation**  
   A bridge lets presentation and implementation vary independently. Pass the renderer into the higher-level operation.
16. **Treat a group as a unit**  
   Leaves and groups can expose the same method. The parent delegates to each child before combining results.
17. **Combine decorators**  
   Wrapper order matters. One wrapper sees the result of the next inside it.
18. **Memoization**  
   Memoizing a pure function avoids repeating work for identical inputs. Zero is a valid stored result.

#### Behavior and coordination

19. **State objects**  
   State-specific transitions can live in a lookup instead of scattered conditionals. Define what happens at the last step.
20. **Template steps**  
   A template fixes the sequence while delegating a changeable operation. Keep cleanup outside the injected step.
21. **Chain of responsibility**  
   First-match routing lets earlier handlers claim specific cases. Keep a fallback for unmatched requests.
22. **Iterate without indexing**  
   A for-of loop asks an iterable for its next value. It also works on sets without numeric positions.
23. **Central communication**  
   Participants can deliver through a mediator rather than knowing about every peer. Exclude the sender from its own deliveries.
24. **Memento snapshots**  
   A previous snapshot can restore an earlier state. An empty history needs a documented fallback.
25. **Apply a visitor**  
   An external visitor can add an operation to several record types. Route each record through a named handler.
26. **A harmless default**  
   A default object implements the same method as a real collaborator. The caller can then use one operation in both cases.
27. **Combine business predicates**  
   Named predicates can be combined into reusable domain rules. Be clear whether both rules must pass.
28. **Index a repository**  
   A repository hides its lookup strategy. Return a consistent fallback at its boundary.
29. **Command routing**  
   A command table lets input select behavior without mixing parsing and execution. Unrecognized names need a default.
30. **Project · Change history**  
   Combine command dispatch with snapshots. Undo consumes history, so two undos cannot replay one change twice.

**Project brief**  
Implement `bus`. Starting from zero, add one for up and undo the most recent up for undo if possible. Return the value after every command. Return the result for each call. The lab supplies the inputs.

### System Design

Model capacity, caching, retries and overload with small JavaScript simulations.


#### Foundations

1. **Size a service**  
   System design asks how separate programs work together under load. Start with a concrete requirement. How many requests arrive per second, and what happens at the busiest moment?
2. **Distribute requests**  
   A load balancer chooses a worker for each incoming job. Round robin rotates through workers. It is simple when servers have similar capacity and work costs.
3. **Keep state outside workers**  
   After a restart, memory held by one worker disappears. A later request may also reach a different worker. Keep shared session state somewhere both can reach.
4. **Cache repeated reads**  
   A cache keeps recently loaded values closer to a caller. A hit avoids work. A miss needs a read from the underlying source.
5. **Expire stale values**  
   Time to live, or TTL, limits how long a cache entry can be used. Longer lifetimes reduce reads but can keep outdated information visible.

#### Applied skills

6. **Queues and backpressure**  
   A queue absorbs short bursts while slower workers catch up. If work keeps arriving faster than it finishes, an unlimited backlog keeps growing.
7. **Bound retries**  
   A temporary failure can clear on a later attempt. Immediate unlimited retries can overwhelm a struggling service.
8. **Handle duplicate delivery**  
   A request can succeed even when its reply is lost. Retrying the same action should not create a second booking. An idempotency key identifies one logical request.
9. **Milestone · Dispatch queue**  
   Build a small intake service for a fleet. It should limit waiting work, preserve order and recognize retries. The lab runs requests sequentially in memory.

#### Capacity and distribution

10. **Round up capacity**  
   A worker handles three jobs per tick. Partial demand still needs a whole worker.
11. **Reserve capacity**  
   Headroom covers a burst before extra resources arrive. Round up to keep at least the requested reserve.
12. **Serial latency**  
   Steps that depend on one another cannot overlap. Add each duration to find total elapsed time.
13. **Parallel latency**  
   Independent jobs started together finish when the last one completes. This model ignores scheduling overhead.
14. **Bottleneck rate**  
   A pipeline cannot sustain a rate above its slowest stage. Faster downstream capacity cannot recover lost throughput.
15. **Network round trips**  
   Batching can trade wait time for fewer requests. A partial final batch still needs a trip.
16. **Partition keys**  
   Remainder distributes nonnegative numeric keys into a fixed set of buckets. Changing the bucket count can move records.
17. **Hot partitions**  
   Even allocation of keys does not guarantee balanced work. Count requests per shard to identify skew.
18. **Quorums**  
   A strict majority exceeds half the members. Even group sizes require one more than the halfway point.
19. **Storage costs**  
   Copies protect against some failures but multiply storage demand. Include the primary copy in the replication factor.

#### Reliability models

20. **Replica lag**  
   A reader may see an older version after a write. Compare observed versions to quantify how far the replica trails.
21. **Error budgets**  
   An error budget is an allowed failure count. Round down if only complete failures are allowed.
22. **Success fraction**  
   Measure successful work against all attempts. Decide how to report intervals with no traffic.
23. **Deadline equality**  
   A deadline policy must specify whether completion exactly at the deadline is accepted.
24. **Exponential delay**  
   Retries should not hammer a recovering service. Increase delays and cap them to bound waiting. This model omits jitter.
25. **Circuit opening**  
   Consecutive failures can trigger a pause. A success resets the run of failures.
26. **Fixed-window limits**  
   Requests in the same interval share a quota. This model uses one window and accepts the earliest requests.
27. **Queue depth**  
   At each tick arrivals join the waiting work. Unused capacity cannot be saved for future ticks.
28. **Peak backlog**  
   The final backlog can hide an earlier spike. Track the largest end-of-tick queue separately.
29. **Cache hit ratio**  
   A first lookup populates an empty unlimited cache. Each later occurrence of that key is a hit.
30. **Project · Overload simulator**  
   Combine admission control and processing in time order. Count dropped arrivals before processing so freed space helps only the next tick.

**Project brief**  
Implement `capacity`. Each tick add arrivals to the waiting queue. Drop overflow above 5, then process up to 2. Return waiting and dropped totals. Return the result for each call. The lab supplies the inputs.

### Game Design

Build the rules behind ByteQuest in JavaScript. Sketch a level, test it and tune the challenge in Level Studio.


#### The player loop

1. **One action, one consequence**  
   A core loop is what the player keeps doing. In ByteQuest you predict, run code and use the result to decide what to try next.
2. **A goal you can see**  
   A visible goal tells players what to work toward. Each ByteQuest lesson has three stages and lights the portal after all three.
3. **Feedback the player can use**  
   A locked door is easier to understand when it tells you what is missing. The message can change after each pickup.
4. **Choices with a cost**  
   A detour is a decision when it uses something scarce. A limited number of moves makes the short route valuable.
5. **Choose a win state**  
   A state is a mode with its own rules. During play the arrow keys move the hero. After a win the level must wait for a restart.

#### From input to movement

6. **Turn a key into movement**  
   A game translates physical input into actions. This lets a keyboard arrow and a touch button share one movement rule.
7. **Keep the hero on the board**  
   A boundary rule prevents a player from walking into empty space beyond the level.
8. **Collision and fair rules**  
   A collision test decides whether a proposed move is legal before changing the player’s position.
9. **Time between frames**  
   The browser draws ByteQuest repeatedly. If each drawing moved the hero by a fixed distance, faster displays could change the game.
10. **Smooth pursuit without overshoot**  
   A camera that instantly snaps to every step can be distracting. Moving part of the gap makes a gentler follow effect.

#### Level design and pacing

11. **Read a grid like a designer**  
   A rough layout of walkable spaces and obstacles lets you test a level before spending time on artwork. Designers call this a blockout.
12. **Offer a safe first choice**  
   A beginner needs room to discover the controls. A single obvious first step teaches movement, while a fork asks the player to make a decision.
13. **Check that a route exists**  
   A level can look inviting while a wall seals the only path. Test reachability before asking anybody to play.
14. **Budget for mistakes**  
   An optimal path is useful to a designer. New players also need room to explore and recover from a wrong turn.
15. **Alternate tension and rest**  
   A series of hard stages can exhaust players. A quieter beat gives them space to notice what they learned.

#### Teaching and rewards

16. **Reveal help in stages**  
   ByteQuest separates Learn, Practice and Mission. A worked example gives you a model, a small edit builds confidence and a blank function tests recall.
17. **Give credit once**  
   A player should feel safe replaying a lesson. ByteQuest remembers which stages you passed so the same clear cannot generate unlimited XP.
18. **Balance the reward curve**  
   The three stages of a ByteQuest lesson pay 5, 10 and 25 XP. The largest reward comes from applying the idea independently.
19. **Save a useful checkpoint**  
   A checkpoint decides how much work disappears on failure. ByteQuest saves drafts so you can retry a mission without retyping your code.
20. **Separate progress from a run**  
   A retry resets temporary data. Keeping durable records separate prevents a failed attempt from erasing a personal best.

#### Art, sound and accessibility

21. **From grid to screen**  
   A tile is one cell in the logical map. A sprite is a picture drawn on top. Separating them lets one level work on a phone or a large display.
22. **Draw in the right order**  
   A player walking behind a tree needs to disappear behind its branches. In a top-down game, draw order creates that illusion.
23. **Animate a short loop**  
   A sprite sheet can hold several pictures of a walk. Showing one picture after another creates the impression of movement.
24. **Sound with a purpose**  
   A short tone can confirm a pickup while the player watches the path. Pair it with a visible count so the cue still works in silence.
25. **Make motion optional**  
   ByteQuest offers reduced motion. A person who finds animation uncomfortable still needs to know that a reward appeared.

#### Playtesting and release

26. **Measure a playtest**  
   A playtest means watching someone try your game. Count starts and finishes, then ask where the rules stopped making sense.
27. **Spot a confusing detour**  
   A map can be solvable and still be confusing. Compare the moves used by a successful player with the shortest possible route.
28. **Compare two prototypes**  
   Change one design choice at a time. Keep the map fixed and vary the move budget so a difference has a plausible explanation.
29. **Catch a broken release**  
   A final check should catch an impossible map before a player sees it. Test the content as well as the rules.
30. **Project · Crystal Crossing**  
   Bring the level together. At the end of every legal step the game needs one clear decision. A last-move win should still count.

**Project brief**  
Return "win" at the exit with enough crystals, even on the last move. Otherwise return "retry" with zero or fewer moves and "play" with moves left. Open Level Studio from this mission. Finish a run, then choose Check my rule to test your code against each move.

## Data and markup

### SQL

Read and combine real tables. Turn a flight log into a report that works as the fleet grows.


#### Foundations

1. **Read your first table**  
   A database stores information. Think of a table as a grid. Each row describes one thing and each column describes one property. Our pilots table contains four people.
2. **Filter with WHERE**  
   Most screens need only a slice of a table. You can ask the database to discard rows before sending results to the app.
3. **Combine rules**  
   Suppose a dispatch screen needs a specific base and sufficient experience. One filter can check both rules.
4. **Sort and limit**  
   A leaderboard needs an explicit order, especially when two pilots tie. The database can return just the first few entries.
5. **Missing information**  
   Some pilots have no assigned callsign. SQL uses NULL to represent a missing value. An empty string is a known text value of length zero.
6. **A list without duplicates**  
   A menu should offer each destination once, even when many flights share it.
7. **Calculate a column**  
   The log records hours. A planning screen needs minutes. Calculate that value from the original each time so the two cannot disagree.
8. **Count and summarize**  
   A dashboard needs one summary of all flights. Aggregate functions combine values from many rows into one result.

#### Applied skills

9. **Group by category**  
   A single total hides how work is distributed. Grouping builds a separate total for every category.
10. **Filter groups with HAVING**  
   A frequent flyer report needs pilots with multiple flights. The count only exists once the group is built.
11. **Join related tables**  
   A flight stores a pilot number. A reader needs the name. A join connects matching rows without copying every pilot detail into every flight.
12. **Keep unmatched rows**  
   An inner join hides pilots who have never flown. For a complete roster start from pilots and keep every row on that side.
13. **Queries inside queries**  
   A threshold can change as people gain experience. Use another query to compute it from the same data.
14. **Classify data with CASE**  
   A label can describe a rule more clearly than a raw score. Computing the label avoids maintaining two copies of the same information.
15. **Name an intermediate result**  
   A long report is easier to maintain when the calculation and the selection have separate names.
16. **Milestone · Dispatch board**  
   Build a roster showing how long each pilot has flown. Someone who has never flown still needs to appear. Two pilots can share a name.

#### Expressions and sets

17. **Prefix matching**  
   LIKE treats a percent sign as any sequence including empty text. A leading wildcard allows matches away from the beginning.
18. **Fill a missing value**  
   COALESCE returns the first non-null expression. Keep the stored value intact when only the display needs a fallback.
19. **Text transformations**  
   SUBSTR starts at one in SQLite. Its third argument is a length. UPPER then converts the extracted letters.
20. **Inclusive ranges**  
   BETWEEN includes both ends. Test an exact endpoint to distinguish this from strict inequalities.
21. **Set union**  
   UNION merges compatible results and removes duplicate rows. UNION ALL keeps every occurrence and avoids deduplication.
22. **Set difference**  
   EXCEPT removes matching rows from the first result. Reversing the two inputs asks a different question.
23. **Intersection**  
   INTERSECT retains rows present on both sides and returns each just once.

#### Analytical SQL

24. **Correlated existence**  
   EXISTS stops needing rows as soon as one match is found. Use the outer alias to ask about each individual pilot.
25. **Self joins**  
   Two aliases give the same table two roles. An id comparison keeps each pair once and rules out self-pairs.
26. **Conditional aggregation**  
   A CASE expression can assign one or zero before SUM counts the matches. Keep the grouping separate from the condition.
27. **Window totals**  
   OVER computes a summary while preserving detail rows. An empty window definition covers all qualifying rows.
28. **Running sums**  
   ORDER BY inside OVER controls accumulation order. Use a unique ordering key to break ties consistently.
29. **Rank tied results**  
   DENSE_RANK gives equal values the same place without gaps. Keep tie-breaking ids outside the window to preserve ties.
30. **Project · Base standings**  
   PARTITION BY restarts the ranking within each group. ROW_NUMBER assigns one place per row even for equal scores.

**Project brief**  
Show base_id, pilot id, and row number per base by descending xp then lower id. Display by base_id and row number.

### Database Design

Model relationships, enforce constraints and change a database without losing records.


#### Foundations

1. **From a noun to a table**  
   A schema is the plan for your data. Start by finishing this sentence. One row represents one station. Now decide what must be known about every station.
2. **Identity and primary keys**  
   Two ships can have the same display name. A primary key lets another table refer to the right ship even when its name changes.
3. **Required and unique fields**  
   A booking code has two rules. It must be present and it must identify one booking. Either rule alone leaves a gap.
4. **Protect a range**  
   Bad values can reach a table from multiple programs. A database constraint protects the rule regardless of which program writes.
5. **One base, many docks**  
   A base may have many docks. Each dock belongs to one base. The link belongs on the side that repeats, so adding a dock needs only a new row.
6. **One value per row**  
   A single field such as Ice,Sea makes individual skills hard to find and validate. Give each assignment its own row. This is a step toward first normal form.
7. **Normalize a many-to-many link**  
   A pilot can learn many courses and each course has many pilots. A course title depends only on its course id. Storing it on every enrollment makes renaming expensive.

#### Applied skills

8. **Choose a deletion policy**  
   Some child records only make sense alongside their parent. Others, such as historical invoices, need to survive. Choose deliberately before deleting.
9. **Keep a change atomic**  
   One action may require several writes. A transaction groups them so they can be accepted or discarded together.
10. **Migrate a live table**  
   A new feature needs data on old rows too. A migration is a controlled change to a schema that preserves existing records.
11. **Indexes and access paths**  
   An index is a separate lookup structure. It can save a table scan for common searches, but it costs space and must be updated when data changes.
12. **Views as interfaces**  
   Different screens often need the same join. A view gives that query a stable name. The underlying tables remain the source of truth.
13. **Design for repeated requests**  
   A retry can repeat a write. Design the table around the fact that only one preference per pilot should exist.
14. **Milestone · Flight bookings**  
   A flight may carry several passengers. A person may book several flights. Two passengers cannot sit in the same seat on the same flight.

#### Field constraints

15. **Trimmed identifiers**  
   NOT NULL excludes missing text but still admits spaces. Validate the length after trimming.
16. **Fixed length codes**  
   A length check expresses a format independent of a particular application screen.
17. **Case-insensitive identity**  
   The NOCASE collation makes ASCII letter case irrelevant to uniqueness comparisons.
18. **A vocabulary constraint**  
   IN limits stored values to supported states. A new state will require a deliberate schema change.
19. **Whole numbers only**  
   SQLite affinities can store a fractional value in an integer column. typeof checks the actual storage type.
20. **Divisibility rules**  
   A remainder of zero signals complete groups. Positivity is a separate constraint.
21. **Column comparisons**  
   A table check can reference more than one field. A zero-length interval violates a strict ordering.
22. **Bounded storage**  
   Keep capacity and usage consistent in the database so multiple writers face the same rule.

#### Relationships and integrity

23. **Alternative contacts**  
   IS NULL returns a definite truth value. Two different null tests mean exactly one contact exists.
24. **Optional ranges**  
   A CHECK can pass when its expression is unknown. This is useful for a genuinely optional field.
25. **Composite identity**  
   A paired key lets either component repeat independently. Together they identify one record.
26. **Scoped uniqueness**  
   A code may repeat in different bases. A composite UNIQUE constraint documents the scope.
27. **Two references**  
   Foreign keys enforce membership separately. A table check adds the business rule that endpoints must differ.
28. **Prevent duplicate links**  
   A directional link permits the reverse direction. Its composite key prevents an identical link being saved twice.
29. **Conditional requirements**  
   A pending record may still lack details. A completed one must carry evidence of when it finished.
30. **Project · Seat allocation**  
   Enforce the valid range and unique seat assignment separately. The pilot and flight references keep orphan rows out.

**Project brief**  
Create a table named `records`. Require flight, seat and pilot in that order. Reference flights and pilots by id. Seats range from 1 to 8 and must be unique within a flight. Use flight and seat as a composite primary key. Leave it empty for the lab to test.

### HTML

Give a web page meaning with headings, navigation, images and forms.


#### Foundations

1. **Your first web page**  
   A browser reads HTML to find out what is on a page. A heading names the page. Start with a small piece of a page and watch the browser draw it.
2. **Headings and paragraphs**  
   A heading tells readers what comes next. A paragraph groups a few related sentences. Choose elements by what the words mean.
3. **A document’s structure**  
   A complete page has instructions for the browser and content for the reader. Separating them gives each part a clear home.
4. **Emphasize important words**  
   You can put an element inside another element. This is called nesting. It lets one part of a sentence carry extra meaning.
5. **Links and destinations**  
   A link connects a visible label to a destination. An attribute supplies extra information inside an opening tag.
6. **Lists**  
   Use a list for a collection. If the order changes the meaning, choose an ordered list.

#### Applied skills

7. **Images and alternatives**  
   A picture needs a source. A text alternative explains its purpose to someone who cannot see it.
8. **Page landmarks**  
   Meaningful regions help readers and assistive technology find their way. These elements describe the role of blocks of content.
9. **Buttons**  
   A button triggers an action. A native button already knows how to accept keyboard focus and activation.
10. **Labels and fields**  
   A form collects information. A label tells a person what to type, and a text input creates an editable field.
11. **Tables for data**  
   Tables let readers compare facts in aligned rows and columns. A heading cell identifies what the numbers mean.
12. **Milestone · Festival page**  
   Build a small announcement that lets people sign up. Think through what a visitor needs to know and what they need to do.

#### Meaning and structure

13. **Expandable details**  
   A details element hides supporting material until opened. Its summary stays visible and works as a control without JavaScript.
14. **Definition lists**  
   A term lives in dt and its description in the following dd. A dl groups these associations without implying an order of steps.
15. **Figures and captions**  
   A figure groups content that can stand on its own. A figcaption names the whole group and belongs at the top or bottom.
16. **Machine-readable dates**  
   Time can display a friendly label while datetime holds a precise value for software. Use year, month and day in that order.
17. **Inline code**  
   The code element identifies a fragment of source text. Pre preserves spaces and line breaks for larger examples.
18. **Quotes and attribution**  
   A blockquote marks quoted material. Keep attribution outside the quotation so readers can tell the source from its words.
19. **Highlight relevant text**  
   Mark signals relevance within surrounding text. It is useful for pointing to a matching search term.
20. **Nested lists**  
   A sublist belongs inside the list item it elaborates. A nested ordered list can express a sequence within a category.

#### Interactive documents

21. **Field groups**  
   A fieldset groups related inputs. Its first legend supplies a shared name while individual labels describe the controls.
22. **Radio groups**  
   Sharing a name makes radio buttons mutually exclusive. Distinct values tell the server which choice was selected.
23. **Checkboxes**  
   Each checkbox stores a separate yes or no choice. The checked attribute controls the initial state.
24. **Select menus**  
   Each option has visible text and can supply a shorter value. selected chooses the initial item.
25. **Long answers**  
   A textarea takes starting text between its tags. rows controls the visible height without limiting the length of the answer.
26. **Numeric limits**  
   A number input can specify minimum, maximum and step. The browser can flag invalid values without JavaScript.
27. **Help text connections**  
   A label names the control. aria-describedby points to an existing id for extra instructions without replacing the name.
28. **Table captions**  
   A caption gives context to the whole table. Header scope tells readers which cells a heading describes.
29. **Progress indicators**  
   Progress represents completion of a task. The browser compares value with max, so 2 out of 4 is half filled.
30. **Project · Registration form**  
   Field names identify submitted values. Combining names, labels, validation and a submit button turns isolated controls into a usable form.

**Project brief**  
Build a form with legend Join in a fieldset. Wrap a required email input named contact in the label Email. Include a submit button reading Join.

### CSS

Style a page, arrange content and adapt a layout to different screens.


#### Foundations

1. **Your first style**  
   HTML gives a page its content. CSS describes how it looks. We supply a small page in each lesson so you can experiment on it.
2. **Contrast**  
   Text and its background need to be easy to distinguish. Pair a light foreground with a dark surface or the reverse.
3. **Type size and weight**  
   A heading can stand out through larger, heavier lettering. CSS lets you control these separately.
4. **Space inside a box**  
   The box model describes an element as content surrounded by padding, a border and an outer margin.
5. **Borders and corners**  
   A border visually marks the edge of a component. Rounded corners change its shape without changing the text.
6. **Space between elements**  
   Margin creates space outside an element. It is useful for separating a heading from the next region.

#### Applied skills

7. **Predictable widths**  
   By default a declared width usually applies to content. Padding and borders can push a component beyond its intended width.
8. **Which rule wins?**  
   Several rules may target one element. The browser uses the cascade to decide what to show.
9. **Flexbox**  
   Flexbox arranges children along one main direction. Style their parent so the children can share a row or a column.
10. **Center with two axes**  
   In a flex row the main direction is horizontal. The cross direction is vertical. Centering along both requires two decisions.
11. **Grid columns**  
   Grid arranges items in rows and columns. It suits layouts where several rows need the same column lines.
12. **Milestone · Explorer card**  
   A responsive card should fit both a wide panel and a narrow phone. Combine a flexible width with a maximum width.

#### Text and sizing

13. **Horizontal alignment**  
   Text alignment moves inline content inside a box. It leaves the box itself where it was.
14. **Letter spacing**  
   Tracking changes the gap between adjacent letters. Keep body copy readable by using small adjustments.
15. **Line rhythm**  
   Line height controls the space allocated to each line. Relative units adapt better to changes in font size.
16. **Case changes**  
   Text transformation changes the rendering while preserving the source text and its original spelling.
17. **Underlines**  
   Decoration draws a line relative to the text. Underlines usually communicate that an item can be followed.
18. **No wrapping**  
   Whitespace handling decides which spaces survive and when a long line can wrap inside the box.
19. **Overflow**  
   A scroll container can retain access to content wider than its box. Auto adds scrolling only when necessary.
20. **Width limits**  
   A maximum width caps growth but still lets a block shrink in a narrow space.
21. **Minimum height**  
   A minimum reserves room while allowing additional lines to increase height.

#### Layout workshop

22. **Opacity**  
   Opacity affects a whole element including its children. Zero hides its appearance but leaves its layout space.
23. **Outlines**  
   An outline sits outside the border without consuming space. Offset separates the outline from the edge.
24. **Flex direction**  
   Direction defines the main axis. A visual reversal leaves keyboard and reading order unchanged.
25. **Wrap flex items**  
   When a line runs out of room wrapping can move items onto another line. The default keeps one line.
26. **Gaps between items**  
   Gap separates adjacent children of a grid or flex container without adding space outside its edges.
27. **Distribute free space**  
   Justification shares spare space on the main axis. Even spacing gives outer and inner gaps the same width.
28. **Cross-axis placement**  
   In a horizontal flex row this property moves children vertically. Spare height makes the difference visible.
29. **Positioned labels**  
   Relative positioning preserves a slot in the flow. Absolute positioning removes it. Sticky follows scrolling within its container.
30. **Project · Toolbar**  
   A toolbar needs a flexible row that separates actions without fixed spacer elements. Combine alignment and gap rules.

**Project brief**  
Style `.bar`. Set `justify-content` to `space-between`. Use a flex container. Center the children on the cross axis and keep a 12px gap.

### Data Analysis

Use Python to clean measurements, compare samples and report trends.


#### Descriptive statistics

1. **Sample size**  
   Each reading contributes one observation. A sum measures quantity, while len counts observations.
2. **Arithmetic mean**  
   The mean redistributes the total equally across all observations. Python division keeps fractions.
3. **Range**  
   Extreme values describe the endpoints. Their difference measures spread but ignores the middle.
4. **Median of odd samples**  
   Sorting puts the central rank at half the length rounded down for an odd count.
5. **Even and odd medians**  
   For odd lengths both central indices coincide. For even lengths they straddle the midpoint.
6. **Threshold counts**  
   Each comparison can contribute a one. Equality changes the count when a reading sits exactly on a threshold.
7. **Proportions**  
   Divide a matching count by the full sample size to compare groups with different sizes.
8. **Centering observations**  
   Subtracting the mean puts zero at the center. A negative residual lies below average.
9. **Population variance**  
   Squaring deviations prevents opposite signs canceling. Divide by population size when every member is present.
10. **Absolute deviations**  
   Absolute distance treats opposite directions equally without amplifying large errors as strongly as squaring.

#### Cleaning and grouping

11. **Normalize labels**  
   Outer whitespace and case can split one category into several. Standardize before counting.
12. **Unique categories**  
   A set collapses equivalent labels. Normalize before removing duplicates, then sort for reproducible output.
13. **Remove sentinels**  
   A placeholder for a missing measurement should be removed before averaging. Zero can be a real observation.
14. **Imputation**  
   Filling a missing observation preserves the time index. A fixed replacement can affect the resulting average.
15. **Cap extremes**  
   Clipping keeps one unusually large value from dominating a chart. It also loses information about the extreme.
16. **Histogram bins**  
   Integer division assigns equal width intervals. The left endpoint belongs to the new interval.
17. **Competition rank**  
   The number of strictly higher observations determines rank. Equal readings receive the same number.
18. **Column projection**  
   A record holds several fields about one entity. Selecting one key across records gives a column.
19. **Row filtering**  
   A filter keeps whole records so the relationship between fields survives.
20. **Top records**  
   Choose the record by a numeric field and then read its identity. A default handles empty input.

#### Time series and reports

21. **Absolute change**  
   The first and last readings define net change even when the path between them fluctuates.
22. **Relative change**  
   Express a change relative to its starting size. Division by zero needs an explicit reporting convention.
23. **Moving average**  
   A sliding mean smooths local noise. Each complete pair produces one result so a singleton yields no output.
24. **Trailing window**  
   A three-reading window that ends today uses no future data. Begin at the third reading.
25. **Min-max normalization**  
   Subtract the minimum before dividing by the range. Constant data has no range and needs a convention.
26. **Forecast errors**  
   Compare a forecast with the next observed value. Using the previous value is a useful baseline.
27. **Trend direction**  
   The sign of change describes direction even when the magnitude varies. Model ties explicitly.
28. **Weighted mean**  
   A weighted mean divides by total weight. A record with weight two counts twice.
29. **Local peaks**  
   A local peak exceeds both neighbors. Endpoints lack one of the comparisons and are skipped.
30. **Project · Sensor bulletin**  
   A useful report labels statistics and records the sample size so a reader can judge the result.

**Project brief**  
Implement `summary`. Return a dictionary with count, low, high and mean for the readings. Return the result for each call. The lab supplies the inputs.

## Application development

### Frontend

Connect a visible page to JavaScript. Make controls respond to people.


#### Foundations

1. **Find an element**  
   Frontend code runs where people see and interact with a page. The browser represents HTML as a tree of objects called the DOM. JavaScript can change those objects.
2. **Change a style**  
   The style property lets JavaScript change one element’s appearance after the page loads.
3. **Listen for a click**  
   An event is a signal that something happened. A listener is a function the browser calls when it receives that signal.
4. **Remember clicks**  
   Some information must survive more than one event. Keep it outside the listener and update it inside.
5. **Read a field**  
   A text input stores what the visitor typed in its value property. An input event fires each time that value changes.

#### Applied skills

6. **Validate input**  
   A blank name is not useful. Validation checks whether a value has the form your interface expects.
7. **Toggle a panel**  
   The hidden property is a boolean. A toggle flips that value with each click so a visitor can reveal or hide a section.
8. **Create elements**  
   A page can grow after it loads. Create an element, give it content and attach it to a parent.
9. **Handle a form**  
   A browser normally navigates when a form submits. Handle the submit event to update the current page in place.
10. **Milestone · Packing list**  
   Build an interactive packing list. Each submission adds a new item without throwing away earlier entries.

#### Forms and live feedback

11. **DOM · Live text**  
   One input event fires for each edit. Read the current value so replacing text also updates the result.
12. **DOM · Character budget**  
   The value is a string even for a single key. Its length counts UTF-16 code units, which can differ from visible characters.
13. **DOM · Trim a label**  
   Trim removes outer whitespace but keeps spaces between words. Clean the displayed copy so the original field stays editable.
14. **DOM · Blank input fallback**  
   A string containing spaces still counts as truthy. Test its trimmed value before choosing a fallback.
15. **DOM · Word count**  
   Splitting on a run of spaces can leave empty strings at the edges. Remove empty pieces before counting.
16. **DOM · Prefix search**  
   Case differences should not hide a matching label. Normalize both sides before comparing prefixes.
17. **DOM · Live filtering**  
   A filtered list is derived from the query. Compute it again for each input so clearing the field restores all options.
18. **DOM · Filename preview**  
   A replacement pattern can collapse several spaces into a separator. Trim before replacing to avoid leading hyphens.
19. **DOM · Numeric preview**  
   Number converts field text to a numeric value. Check for failed conversion so people see a useful message.
20. **DOM · Inline validation**  
   Show a validation result beside the input instead of silently ignoring errors. Anchors require a complete match.

#### State transitions

21. **DOM · Step control**  
   Each click updates the previous count. The function must keep its state after the handler finishes.
22. **DOM · Countdown floor**  
   A lower bound prevents a countdown from reaching an impossible state. Test clicks after it reaches zero.
23. **DOM · Upper limit**  
   Clamping each update works even when a step would overshoot. Compare with the maximum after adding.
24. **DOM · Wrap a carousel**  
   Remainder wraps an increasing position back to the beginning. The cycle length is the number of valid positions.
25. **DOM · Reverse navigation**  
   JavaScript remainders can be negative. Add the cycle length before taking the remainder to keep a valid index.
26. **DOM · Toggle a status**  
   Store one status and derive the next from it. Two clicks should always restore the starting state.
27. **DOM · Cycle labels**  
   Lookup tables describe the next state for each current label. A missing transition otherwise produces undefined.
28. **DOM · Progressive zoom**  
   Multiplying a scale changes it proportionally rather than by a fixed amount. Guard the maximum after scaling.
29. **DOM · Undo a letter**  
   A negative slice endpoint counts from the right. Empty text can safely be sliced again.
30. **DOM · Project · Boarding panel**  
   A final state needs a stable transition too. A user who clicks again should still see the completed state.

**Project brief**  
Use the provided button and output elements. Display 3, then 2, then 1, then Go on successive clicks. Keep showing Go.

### React

Build a screen out of components that remember and update information.


#### Foundations

1. **Render a component**  
   React builds a screen from components. A component here is a JavaScript function whose return value describes part of the page.
2. **Values inside JSX**  
   A component can display values calculated in JavaScript. Curly braces in JSX mark an expression to evaluate.
3. **Compose a screen**  
   A component can return other components. That lets you name a part of the screen and reuse it.
4. **Pass props**  
   Props are values a parent supplies to a child component. They let one design display different data.
5. **Conditional views**  
   A component can choose what to display based on its props. Pass a real boolean inside braces.

#### Applied skills

6. **Render a list**  
   Use map to turn an array into elements. React uses a key to recognize each sibling when items move or change.
7. **Remember state**  
   State is data React remembers between renders. A hook is a React function you can call at the top of a component. The lab imports useState for you.
8. **Control an input**  
   A controlled field displays the value held in state. When a visitor types, send the new value back to that state.
9. **Synchronize an effect**  
   Use an effect to synchronize with something outside the rendered component. This example updates the preview document’s title.
10. **Milestone · Crew selector**  
   A parent can own the selected name while its children request changes. One source of truth keeps the screen consistent.

#### Forms and live feedback

11. **State · Live text**  
   One input event fires for each edit. Read the current value so replacing text also updates the result.
12. **State · Character budget**  
   The value is a string even for a single key. Its length counts UTF-16 code units, which can differ from visible characters.
13. **State · Trim a label**  
   Trim removes outer whitespace but keeps spaces between words. Clean the displayed copy so the original field stays editable.
14. **State · Blank input fallback**  
   A string containing spaces still counts as truthy. Test its trimmed value before choosing a fallback.
15. **State · Word count**  
   Splitting on a run of spaces can leave empty strings at the edges. Remove empty pieces before counting.
16. **State · Prefix search**  
   Case differences should not hide a matching label. Normalize both sides before comparing prefixes.
17. **State · Live filtering**  
   A filtered list is derived from the query. Compute it again for each input so clearing the field restores all options.
18. **State · Filename preview**  
   A replacement pattern can collapse several spaces into a separator. Trim before replacing to avoid leading hyphens.
19. **State · Numeric preview**  
   Number converts field text to a numeric value. Check for failed conversion so people see a useful message.
20. **State · Inline validation**  
   Show a validation result beside the input instead of silently ignoring errors. Anchors require a complete match.

#### State transitions

21. **State · Step control**  
   Each click updates the previous count. The function must keep its state after the handler finishes.
22. **State · Countdown floor**  
   A lower bound prevents a countdown from reaching an impossible state. Test clicks after it reaches zero.
23. **State · Upper limit**  
   Clamping each update works even when a step would overshoot. Compare with the maximum after adding.
24. **State · Wrap a carousel**  
   Remainder wraps an increasing position back to the beginning. The cycle length is the number of valid positions.
25. **State · Reverse navigation**  
   JavaScript remainders can be negative. Add the cycle length before taking the remainder to keep a valid index.
26. **State · Toggle a status**  
   Store one status and derive the next from it. Two clicks should always restore the starting state.
27. **State · Cycle labels**  
   Lookup tables describe the next state for each current label. A missing transition otherwise produces undefined.
28. **State · Progressive zoom**  
   Multiplying a scale changes it proportionally rather than by a fixed amount. Guard the maximum after scaling.
29. **State · Undo a letter**  
   A negative slice endpoint counts from the right. Empty text can safely be sliced again.
30. **State · Project · Boarding panel**  
   A final state needs a stable transition too. A user who clicks again should still see the completed state.

**Project brief**  
Build App with one button and an output element. Use useState. Display 3, then 2, then 1, then Go on successive clicks. Keep showing Go.

### Node.js

Explore modules, files, events and requests in an offline Node simulator.


#### Foundations

1. **Beyond the browser**  
   Node.js runs JavaScript outside a web page. It can work with files and network requests. This offline simulator gives you a pretend terminal and temporary files.
2. **Command arguments**  
   When starting a program you can pass extra words to it. Node exposes these arguments through process.argv, an array of strings.
3. **Configuration**  
   The environment supplies configuration separately from program code. The simulator defines REGION as east and leaves MODE unset.
4. **Import a module**  
   A module groups related operations. The CommonJS function require retrieves a module. Node supplies built-in modules without an extra package install.
5. **Export a function**  
   A module can share a function with other code. In CommonJS the value assigned to module.exports is what another file receives.

#### Applied skills

6. **Read a file**  
   The file system stores named data. This offline file system starts each run with note.txt containing Ready and crew.txt containing Jo,Kai.
7. **Write and read back**  
   Writing replaces the contents of a named file. Our virtual files reset after each run and never touch your real folders.
8. **React to events**  
   An event emitter lets separate pieces of code communicate. A listener waits for a named event. The emitter announces when that event occurs.
9. **Asynchronous file reads**  
   An asynchronous operation can let other work continue while a result is pending. The promise version of the file module exposes a result you can await.
10. **Milestone · Status server**  
   An HTTP server responds to requests. In our simulator, createServer registers a handler and request sends it a local test message. No real port is opened.

#### Files and configuration

11. **Read a named file**  
   The lab provides crew.txt and note.txt. Passing the filename as a parameter keeps file selection out of the reader.
12. **Split a manifest**  
   A comma separates the two names in crew.txt. A single value still produces a one-entry list.
13. **Last entry**  
   A negative slice starts relative to the end. A single record is also the last record.
14. **Recover a missing file**  
   A missing simulated file throws. Keep recovery close to the read so you know what failed.
15. **Append versus overwrite**  
   Append preserves earlier data. Each game run starts with fresh lab files, but writes survive between calls in the same run.
16. **JSON files**  
   JSON.stringify turns structured data into text that can cross a file boundary. Parse it to recover the fields.
17. **File paths**  
   The path module separates directory and file concerns. In this lab paths use forward slashes.
18. **File extensions**  
   A period can occur in a directory name too. Isolate the base name before examining its last suffix.
19. **Positional arguments**  
   The first two argv entries identify the runtime and script. User arguments follow them at position two.
20. **Environment defaults**  
   Configuration can come from a named environment variable. Supply a fallback for missing keys.

#### Events and requests

21. **Emit a payload**  
   Register a listener before emitting. In this simulator emit calls matching handlers immediately.
22. **Event counts**  
   Separate event names prevent unrelated listeners from reacting. Count matching events only.
23. **Listener order**  
   Listeners run in registration order on the same event. Each receives the same payload.
24. **Await a read**  
   A promise represents unfinished work. Await the contents before calling a string method on them.
25. **Concurrent work**  
   Promise.all collects results in input order even when operations finish at different times.
26. **Module boundaries**  
   A module can export a function rather than a precomputed value. Callers can then supply their own arguments.
27. **Route matching**  
   The lab request helper invokes a simulated GET handler and returns its status and body. A query suffix is separate from the route.
28. **Status before body**  
   Assign statusCode before calling end. The lab captures the response at the moment it ends.
29. **JSON response body**  
   A response body is text. Serialize the object once at the boundary.
30. **Project · Roster service**  
   Route before reading storage so unknown URLs take a cheap exit. Send a single response on each path.

**Project brief**  
Implement `roster`. For /crew return status 200 and the file crew.txt as text. For all other paths return 404 and Missing. Return the whole simulated response. Return the result for each call. The lab supplies the inputs.

### Backend

Design an API that checks input and manages records in a simulated service.


#### Foundations

1. **What a service receives**  
   When you open a URL, your browser sends a request. A server reads it and sends back a response. We will model both with ordinary JavaScript objects, entirely on this device.
2. **Send a response**  
   A response has a numeric status for programs and a body containing the result. Your frontend can decide what to show even if the words in the body change.
3. **Route by path**  
   A route connects a request to the code that serves it. A fallback gives a clear answer for an unknown path.
4. **Methods and permissions**  
   The same path can support reading and creating. A 405 status tells the client it chose a method this route does not support.
5. **JSON on the wire**  
   Objects live in memory, but different languages need to exchange information. JSON describes data as text that many languages can read.

#### Applied skills

6. **Read query parameters**  
   A URL like /quests?zone=ice has a path and extra options after the question mark. Servers often parse those options into a query object.
7. **Validate a request body**  
   People can send incomplete or unexpected data. Check the body on the server even if the form already checked it.
8. **Look up a record**  
   A collection can contain hundreds of entries. An ID identifies one record even when two names are the same.
9. **Keep changes predictable**  
   Updating a record can accidentally change data used by another part of your program. Creating a fresh object makes that change easier to reason about.
10. **Milestone · Quest API**  
   An API is an agreement about inputs and outputs. Combine a path, method, validation and a consistent response. Our local tests play the role of several clients.

#### Request contracts

11. **Positive identifiers**  
   URL segments arrive as strings. Checking the entire input avoids accepting an invalid suffix after a number.
12. **Default page size**  
   Default only missing values. A caller who deliberately requests zero items should get an empty page.
13. **Bound requests**  
   A server can set a fixed maximum to protect its resources. Also handle negative amounts explicitly.
14. **Offset pagination**  
   Page one begins at offset zero. Translate a page number to a start index before slicing.
15. **More pages**  
   Fetching one extra item lets a service detect another page without a separate count.
16. **Stable response order**  
   An explicit secondary sort prevents equal records from moving between pages.
17. **Response projection**  
   Construct a response from allowed fields. Spreading an entire database record can reveal internal fields.
18. **Partial updates**  
   A patch can omit fields. Keep the original when a field is absent, including a valid zero when present.
19. **Failure types**  
   A missing record differs from an invalid request. Use a documented status for each outcome.
20. **Error envelopes**  
   A consistent shape lets clients handle errors in one place without parsing human text.

#### Consistency and delivery

21. **Idempotent writes**  
   A retry may submit the same identifier twice. A set can model keeping only the first write within a batch.
22. **Batch validation**  
   A batch that must succeed together needs every entry validated before saving anything.
23. **Bulk result**  
   A summary can report how many records were accepted and how many were skipped.
24. **Optimistic updates**  
   A stored version protects against overwriting a newer change. Only matching versions may proceed.
25. **Version increments**  
   A successful change advances the version exactly once. A rejected change leaves it untouched.
26. **Soft deletion**  
   A soft delete marks a record for later recovery. Normal reads must consistently exclude marked entries.
27. **Conditional requests**  
   An unchanged representation can use a 304 response with no repeated body. Model the version comparison first.
28. **Retry classification**  
   Only retry failures your contract treats as temporary. Replaying writes also requires an idempotency plan.
29. **Method routing**  
   The same path can support several operations. Return a distinct status when the method is unsupported.
30. **Project · Paged endpoint**  
   Validate and order rows before slicing. Derive the more flag from the complete filtered list.

**Project brief**  
Implement `list`. Keep positive xp, sort by xp descending, and return the first two ids under ids plus a boolean more. Return the result for each call. The lab supplies the inputs.

## Libraries and applied science

### Scientific Python

Analyze real arrays with NumPy, clean tables with pandas and calculate trends with SciPy.


#### NumPy · arrays and axes

1. **Arrays versus lists**  
   A Python list multiplied by two repeats its entries. NumPy applies the multiplication to each reading. Calling tolist turns the array back into a list for the caller.
2. **Array dimensions**  
   The shape tuple lists axis lengths from the outside in. Four readings can become two rows of two without inventing new data.
3. **Boolean masks**  
   A comparison against an array produces one truth value per position. Using that mask as an index keeps only the matching readings.
4. **Conditional replacement**  
   where takes a condition, a value for true and a value for false. It preserves the number of entries, which is useful for time series.
5. **Broadcast a calibration**  
   Broadcasting lets one short row apply to every row of a compatible matrix. The last dimensions must match or have length one.
6. **Reduce an axis**  
   An axis argument tells NumPy which dimension to collapse. Removing the row axis leaves one result per column.
7. **Weighted combinations**  
   A dot product pairs entries, multiplies each pair and adds the products. Use weights that sum to one for a weighted mean.
8. **Quantiles and outliers**  
   The median splits an ordered sample in half. A percentile can describe the upper tail without relying on one maximum.
9. **First differences**  
   A difference compares a reading with its predecessor. A second difference compares changes and can detect acceleration.
10. **Matrix transpose**  
   Swapping axes converts rows into columns. This matters when a sensor export has one instrument per row but a model expects one per column.

#### pandas · cleaning and reporting

11. **Labeled series**  
   A Series associates each value with an index. loc selects an index label while iloc selects a position counted from zero.
12. **Create a DataFrame**  
   A DataFrame aligns columns into records. Selecting a column produces a Series that has its own reduction methods.
13. **Derived columns**  
   assign returns a new table. Calculated columns can use existing Series so there is no need to update each row by hand.
14. **Locate matching records**  
   loc can select rows and a column in one step. The Boolean condition is evaluated against the same index as the table.
15. **Missing measurements**  
   Missing is different from a recorded zero. fillna replaces only gaps. Choose a substitution based on how the data was collected.
16. **Duplicate policy**  
   Dropping duplicates can retain the earliest or latest occurrence. Keep the surviving rows in their original relative order.
17. **Aggregate by station**  
   groupby splits the table by a key and computes one result per group. Labels keep stations separate even if their rows interleave.
18. **Rolling observations**  
   A trailing window uses the current observation and preceding values. Without a complete window the initial result is missing.
19. **Join by key**  
   merge matches named keys across tables. Index positions need not line up. A many-to-one validation guards against accidental duplicate lookup keys.
20. **Resample hourly data**  
   A datetime index carries actual time intervals. Resampling groups timestamps into regular bins before reducing their values.

#### SciPy · scientific tools

21. **Robust center**  
   Extreme observations can pull the mean. A trimmed mean removes the same proportion from each end of the sorted sample.
22. **Standard scores**  
   A z-score expresses distance from the mean in standard deviations. A negative result means the observation is below average.
23. **Ranks with ties**  
   rankdata returns the rank at each original position. Tied values can share the minimum rank or get the mean of the positions they occupy.
24. **Trend slope**  
   A least-squares line balances the squared vertical errors. The slope measures change per index step and the intercept is the estimated value at zero.
25. **Distance measures**  
   Straight-line distance squares component differences before summing. A city grid instead adds absolute distances along axes.
26. **Area between readings**  
   A trapezoid approximates the area between adjacent samples by their mean height times the spacing. Four samples span three intervals.
27. **Find local peaks**  
   A peak sits above its neighbors. A height filter removes peaks below a minimum. Indices identify the positions, not the heights.
28. **Solve for a crossing**  
   A root is an input that makes a function zero. A bracket with opposite signs at its ends lets a root finder narrow the search.
29. **Interpolate a gap**  
   Linear interpolation assumes a straight segment between neighboring known readings. Avoid extrapolating beyond the observed range without a model.
30. **Project · Energy audit**  
   A sampling gap can bias an energy estimate. Interpolate the missing reading first, then integrate power over time and convert watt-hours into kilowatt-hours.

**Project brief**  
Write `solve(x)`. Make a Series of four watt readings, mark position 1 missing and interpolate. Integrate with hourly spacing. Return kWh rounded to four decimals.

### Machine Learning

Learn features, training, test sets and evaluation. Train scikit-learn models on small datasets.


#### Questions, features and evaluation

1. **Choose a target**  
   A supervised model learns from input features and a target. For a forecast, each feature must already be known at prediction time.
2. **One feature, many observations**  
   Estimators expect a matrix with one row per sample. One column per feature means a flat list needs a second axis.
3. **Hold back future data**  
   The test set estimates performance on unseen examples. For ordered readings, keeping the final observations together avoids training on the future.
4. **A baseline to beat**  
   A dummy model ignores features. Its constant prediction tells you whether a more complex model is doing useful work.
5. **Cost of large mistakes**  
   Absolute error measures average distance in original units. Squaring makes large mistakes contribute disproportionately and changes the units.
6. **Fit only on training rows**  
   A scaler learns statistics from the data. Including held-out measurements leaks information about the distribution you are trying to predict.
7. **Rescale a feature**  
   A min-max scaler learns the training extremes and maps them to an interval. A later observation may legitimately fall outside it.
8. **Learn a replacement**  
   An imputer records a training statistic and reuses it for missing observations. This keeps the transformation consistent at prediction time.
9. **Represent categories**  
   One-hot encoding gives each known category a column. This avoids imposing numeric order on names. Ignoring unknowns produces a row of zeros.
10. **Build interaction terms**  
   A polynomial transform creates columns for powers and products. More columns can fit more detail but increase the chance of memorizing noise.

#### Models and decisions

11. **Fit a line**  
   Linear regression learns a slope and intercept that minimize squared errors. A new row must use the same feature order as training.
12. **Inspect model parameters**  
   The intercept is the estimate at feature value zero. A coefficient describes the change associated with one additional unit of that feature.
13. **Regularization**  
   Ridge adds a penalty to large coefficients. A higher alpha can reduce sensitivity to noisy training data but may miss real variation.
14. **Control tree depth**  
   A regression tree splits a feature range into regions and predicts the average target in each. Depth limits how many decisions a path can make.
15. **Neighborhood estimates**  
   Nearest neighbors use nearby training examples at prediction time. Increasing k averages over a wider region.
16. **Classify observations**  
   Logistic regression estimates class probabilities. predict chooses a class label for each row. Zero and one are labels here, not measurements.
17. **Class probabilities**  
   The columns of predict_proba follow classes_. The probability of class one and the probability of class zero add to one for this binary problem.
18. **Tune a threshold**  
   A decision threshold converts scores into actions. Raising it usually reduces positive alerts and can miss more real events.
19. **Accuracy and imbalance**  
   Accuracy is the fraction of correct labels. A majority-only classifier can score highly while missing every rare case.
20. **Confusion matrix**  
   Rows are true labels and columns are predictions. The lower left cell counts real positives predicted as negatives.

#### Evaluation and pipelines

21. **Precision versus recall**  
   Precision asks which alerts were correct. Recall asks how many real positives were detected. Their denominators differ.
22. **Balance competing errors**  
   F1 combines precision and recall through a harmonic mean. Specifying the positive class matters when the labels are interchangeable numbers.
23. **Cross-validation folds**  
   Each fold contributes held-out predictions from a model trained on other rows. Ordinary folds assume observations can be exchanged.
24. **Time-aware validation**  
   Randomly mixed folds can train on future observations. Expanding windows keep the test interval later than training.
25. **Bundle preprocessing**  
   A pipeline fits each stage only on data supplied to fit. At prediction time it reuses the training transform instead of learning a new one.
26. **Read validation scores**  
   Scikit-learn scorers prefer higher scores. Error metrics are negated for this interface. Convert them back before displaying an error.
27. **Unlabeled clusters**  
   Clustering groups similar observations without target labels. Cluster ID numbers have no inherent ordering. Compare sorted centers instead.
28. **Compress features**  
   Principal components describe directions with high variance. Explained variance ratios tell you what fraction a component retains.
29. **Residual diagnosis**  
   A residual compares an observation with its prediction. With actual minus predicted, positive values indicate underprediction.
30. **Project · Forecast audit**  
   A fair evaluation measures a model on the same future period as a simple baseline. A negative improvement means the baseline did better.

**Project brief**  
Write `solve(x)`. Train a line on the first four readings at indices 0 to 3. On the last two return baseline MAE minus model MAE, rounded to two decimals. Use the last training value for both baseline predictions.

### Solar Energy · pvlib

Use pvlib and pandas for solar position, panel orientation, temperature and energy yield.


#### Sun position and orientation

1. **Solar zenith**  
   Solar elevation is measured upward from the horizon. Zenith is measured downward from directly overhead. For a flat surface only the vertical projection of direct sunlight contributes.
2. **Day of year**  
   Declination describes the seasonal tilt of the solar direction relative to the equator. The Spencer approximation takes a day number and returns radians.
3. **Equation of time**  
   Clock time does not exactly follow the apparent Sun. The equation of time models a seasonal offset in minutes.
4. **A timestamp with a zone**  
   A date without a time zone can shift the calculated sun position by hours. Use a timezone-aware index so each timestamp represents an unambiguous instant.
5. **Define a site**  
   Location groups latitude, longitude, time zone and elevation above sea level. Southern latitudes are negative. Longitude east is positive.
6. **Johannesburg midday**  
   A solar-position table contains several angles per timestamp. Elevation measures how far the Sun is above the horizon. Azimuth measures bearing clockwise from north.
7. **Air mass**  
   At larger zenith angles the beam travels through more atmosphere. Relative air mass measures that path compared with the vertical reference.
8. **Pressure at altitude**  
   Atmospheric pressure usually falls as altitude increases. The standard atmosphere model gives an estimate in pascals without measured weather.
9. **Pressure-corrected air mass**  
   Absolute air mass scales relative air mass by local pressure relative to a reference. Holding the angle fixed isolates the elevation effect.
10. **Panel orientation**  
   Tilt is measured up from horizontal. In pvlib north is zero degrees and south is 180. A panel facing the Sun directly has zero incidence angle.

#### Radiation on the panel

11. **Sun above the atmosphere**  
   Earth to Sun distance varies through the year. Extra radiation is the direct irradiance above the atmosphere. It excludes local cloud effects.
12. **Beam projection**  
   The cosine of the incidence angle gives the fraction of the direct beam projected onto a plane. A negative projection indicates light from behind.
13. **Direct component**  
   The beam component multiplies direct normal irradiance by the projection and clips negative results to zero. Distant diffuse light is a different term.
14. **Diffuse sky**  
   The isotropic sky model assumes equal brightness across the sky. A vertical panel sees less of the sky dome than a flat one.
15. **Reflected ground**  
   Albedo is the fraction of incident light reflected by a surface. A steeper panel sees more ground in this simple model.
16. **Global horizontal irradiance**  
   At daylight GHI is direct normal irradiance projected onto a horizontal surface plus diffuse horizontal irradiance. Adding raw DNI overcounts an oblique beam.
17. **Plane-of-array components**  
   Transposition combines direct, sky diffuse and reflected ground light on the tilted module. The result is a mapping whose keys describe each part.
18. **Azimuth sensitivity**  
   A panel pointed away from the Sun loses direct light even when tilt is unchanged. Vary only bearing for a controlled comparison.
19. **Reflection at the glass**  
   The incidence angle modifier represents transmission relative to normal incidence. The ASHRAE coefficient changes how quickly transmission falls at oblique angles.
20. **Effective irradiance**  
   For this simplified example glass reflection affects only the direct part. Neglecting diffuse losses is an assumption, not a general law.

#### Temperature, DC, AC and yield

21. **Cell temperature**  
   The Faiman model estimates operating temperature above ambient from irradiance and cooling. Wind increases heat loss. The defaults describe one empirical setup.
22. **Wind sensitivity**  
   Compare two temperatures under identical illumination to isolate cooling. This estimate assumes wind speed at the height used for the model coefficients.
23. **Reference DC power**  
   PVWatts scales reference power with effective irradiance and cell temperature. At the reference temperature only the irradiance ratio changes.
24. **Temperature coefficient**  
   A coefficient of minus 0.004 means a fractional drop of 0.4 percent per degree above the reference. The cell temperature can differ from ambient air.
25. **Combine losses**  
   Sequential losses apply to the remaining energy. For example two losses of ten percent leave 81 percent. pvwatts_losses accepts percentage values.
26. **Conversion to AC**  
   An inverter converts DC to AC with varying efficiency and a power limit. The second PVWatts inverter argument is its DC input limit, distinct from a module rating.
27. **Model clipping**  
   Delivered power stops increasing when a limit is reached. A simple ideal cap helps explain the shape before using an efficiency curve.
28. **Vectorized production**  
   A NumPy array runs many time steps through the same function. Keep the order so each output still matches its timestamp.
29. **Interval energy**  
   Power is a rate. When each observation is a half-hour mean, multiply by 0.5 hours and sum to get watt-hours. Divide by 1000 for kWh.
30. **Project · Solar yield model**  
   Connect weather, temperature, module and inverter models. This teaching estimate uses fictional hourly means, one fixed wind speed and no additional site losses.

**Project brief**  
Write `solve(x)`. Given hourly effective irradiances x, estimate Faiman temperature at 25°C and 2 m/s. Use it in PVWatts DC for a 400 W module with gamma -0.004. Apply a 350 W DC-limit inverter and return total AC kWh to four decimals.

### JavaScript Libraries

Process lists with Lodash and prepare chart data with d3-array.


#### Lodash · collections

1. **Chunk a list**  
   Break a stream into fixed-size groups. The last group can be shorter. This is useful for paginating cards.
2. **Remove duplicate entries**  
   Uniq preserves the first appearance of each value. Sorting changes the display order and can erase information about arrival time.
3. **Choose a prefix**  
   Take selects from the beginning while takeRight selects from the end. Neither needs to modify the source array.
4. **Drop a batch**  
   Dropping entries skips the requested count. A short input can produce an empty list.
5. **Intersection**  
   An intersection retains distinct items found in both arrays. The first array determines the result order.
6. **Difference**  
   Difference keeps entries from the first list whose values do not occur in the exclusion list. Surviving repetitions stay present.
7. **Split by a rule**  
   Partition produces a pair of lists. The first contains items passing the predicate. The second contains everything else.
8. **Group related rows**  
   GroupBy creates an object with one list per key. The classifier determines which entries belong together.
9. **Count categories**  
   CountBy records a total for each key without retaining every source row. Choose it when only the frequencies are needed.
10. **Stable ordering**  
   SortBy supports a computed key. Entries that tie keep their original order, making the outcome predictable.
11. **Flatten hierarchy**  
   A single flatten removes one array level. Deep flatten continues through nested levels until reaching individual values.
12. **Select fields**  
   Pick builds an object from explicitly named fields. It helps keep internal properties out of a display model.
13. **Create an index**  
   KeyBy stores one row per key. A later row replaces a previous row with the same key. This differs from grouping.
14. **Summarize records**  
   SumBy applies a projection before adding. It can work directly on rows without building a second array first.
15. **Combine operations**  
   A chain records steps in order. Value asks Lodash for the finished result instead of a wrapper.

#### D3 · data and statistics

16. **Minimum and maximum**  
   An extent reports both endpoints. Repeated values do not change those limits. Chart axes often start with this pair.
17. **Summarize the center**  
   A median is determined by rank and is less sensitive than a mean to one distant observation.
18. **Cumulative totals**  
   Each cumulative entry includes all previous contributions. D3 returns a typed array here. Spread converts it to a normal array.
19. **Quantiles**  
   An interpolated quantile can lie between observations. D3 uses a fraction from zero to one for the requested rank.
20. **Index of an extreme**  
   An extremum is the value itself. Its index tells a chart where to draw an annotation. A tie selects the first match.
21. **Adjacent pairs**  
   Pairs creates one result for each adjacent pair. A custom function can turn the two values into a change.
22. **Range for marks**  
   An evenly spaced index sequence assigns positions to chart marks. The stop value is excluded.
23. **Number bins**  
   A domain sets the outer limits. Thresholds divide that domain. Each bin stores the original observations in its interval.
24. **Group into a Map**  
   D3 group returns a map whose keys can be numbers. Spread its entries to return a serializable list of pairs.
25. **Reduce grouped rows**  
   Rollup groups first and calls the reducer once per group. Use a count for a compact frequency table.
26. **Sorted insertion points**  
   BisectLeft goes before matching values. BisectRight goes past them. Both expect an ascending array.
27. **Array sets**  
   Set operations remove duplicates. Array spread turns the returned set into a list in encounter order.
28. **Transpose a matrix**  
   Columns become rows after a transpose. Each new row contains values from the same position of each old row.
29. **Weighted totals**  
   The optional accessor chooses a numeric contribution for each record. A business rule can use several fields in that calculation.
30. **Project · Chart summary**  
   A chart summary can report the range, central value and recent changes together. Each part answers a separate question about the same ordered readings.

**Project brief**  
Use d3-array inside `solve(xs)`. Return an object with range as the extent, mid as the median and changes as consecutive differences.

## 3D modeling

### Three.js

Build real JavaScript meshes, then orbit the results, compare geometry and assemble a solar garden.


#### Mesh primitives

1. **First solid**  
   Size is the length of an edge. Doubling a cube’s edge makes it eight times as large by volume.
2. **A round surface**  
   A radius runs from the center to the surface. Diameter is twice the radius, so a radius of two gives a width of four.
3. **Cylinder depth**  
   A cylinder has two parallel circular caps. Change their separation to control depth without widening either cap.
4. **Taper a cone**  
   A cone tapers to an apex. Its base radius changes the slope of the sides when height stays fixed.
5. **Ring thickness**  
   A torus has two radii. The major radius locates the tube center and the minor radius controls its thickness.
6. **A flat surface**  
   A plane has two dimensions and no thickness. It can serve as a floor, a sign or a surface for a texture.
7. **Build a hexagonal post**  
   A cylinder joins two polygons. A smaller segment count reveals those straight sides and reduces geometry.
8. **Four-sided pyramid**  
   A cone with four base vertices forms a pyramid. Count the side faces separately from the base.
9. **Polygonal globe**  
   Longitude segments divide a sphere around its vertical axis. Low counts produce a faceted silhouette.
10. **Faceted ring**  
   Major segments divide the path around the ring. A six-segment path creates a hexagonal loop.

#### Transforms and appearance

11. **Translate horizontally**  
   Translation moves a mesh without changing its shape. Positive horizontal values move it along the red axis.
12. **Lift an object**  
   The origin of this sphere is its center. Lifting it by its radius puts its bottom at ground level.
13. **Move into depth**  
   The third spatial direction can look like a size change in perspective. Drag the preview sideways to judge distance.
14. **Stretch one axis**  
   Scale multiplies local dimensions. A scale of four on one axis turns a unit cube into a long beam.
15. **Flatten a sphere**  
   Nonuniform scaling changes a sphere into an ellipsoid. A positive multiplier below one compresses an axis.
16. **Rotate around the vertical**  
   Angles in the program use radians. A quarter turn is 90 degrees or half of pi. An elongated block makes rotation visible.
17. **Tilt a mast**  
   Rotation takes place around the local origin. The middle of this cylinder stays fixed while both ends move.
18. **Stand a hoop upright**  
   Starting with a horizontal hoop, a quarter turn around the horizontal axis makes it upright.
19. **Material color**  
   A material determines how a surface appears. Geometry describes its shape. Keep these decisions separate when reusing a model.
20. **A raised platform**  
   Translation and scaling work together. A box centered at half its height rests exactly on the ground.

#### Procedural assemblies

21. **Symmetry**  
   Mirroring the center position creates a symmetric pair. The separation is twice the distance of each center from the origin.
22. **Repeated posts**  
   A loop creates one post per index. Center the entire row by subtracting half the distance between its endpoints.
23. **Step spacing**  
   Separate the number of objects from their spacing. Multiply the index by the distance between neighboring centers.
24. **Vertical stack**  
   When the step equals the height, adjacent blocks meet face to face with no gap.
25. **Stepping stones**  
   Each iteration advances horizontally and raises the next center. Changing the rise alters the steepness independently of run.
26. **Circular placement**  
   Sine and cosine locate points on a circle. Divide a full turn by the count and stop before repeating the first point.
27. **A marker tower**  
   To join parts, add half the height of each part to locate its center. Check the joint by rotating the preview.
28. **Two supports and a beam**  
   A beam spans the distance between the outer faces of both supports. Include the width of the posts in its length.
29. **Build a solar rack**  
   Build the base separately from the sloped panel. Place the pivot at the panel center before setting its tilt.
30. **Project · Solar garden**  
   A reusable assembly combines support and panel. Use the same loop coordinate for both pieces so changing the spacing cannot detach them.

**Project brief**  
Complete the Three.js scene. Build four assemblies in a loop. Space the centers 2.5 units apart along X, centered on the origin. Each support is a teal cylinder of radius 0.10 and height 1.5, resting on the ground. Place a violet panel at height 1.5. Scale a unit cube to width 2, height 0.12 and depth 1.4. Tilt it 30° about X. Refer to Learn for the material values and segment count.

### Blender Python

Learn bpy through a simulated subset. Inspect your model, then use the included scripts in Blender.


#### Mesh primitives

1. **First solid**  
   Size is the length of an edge. Doubling a cube’s edge makes it eight times as large by volume.
2. **A round surface**  
   A radius runs from the center to the surface. Diameter is twice the radius, so a radius of two gives a width of four.
3. **Cylinder depth**  
   A cylinder has two parallel circular caps. Change their separation to control depth without widening either cap.
4. **Taper a cone**  
   A cone tapers to an apex. Its base radius changes the slope of the sides when height stays fixed.
5. **Ring thickness**  
   A torus has two radii. The major radius locates the tube center and the minor radius controls its thickness.
6. **A flat surface**  
   A plane has two dimensions and no thickness. It can serve as a floor, a sign or a surface for a texture.
7. **Build a hexagonal post**  
   A cylinder joins two polygons. A smaller segment count reveals those straight sides and reduces geometry.
8. **Four-sided pyramid**  
   A cone with four base vertices forms a pyramid. Count the side faces separately from the base.
9. **Polygonal globe**  
   Longitude segments divide a sphere around its vertical axis. Low counts produce a faceted silhouette.
10. **Faceted ring**  
   Major segments divide the path around the ring. A six-segment path creates a hexagonal loop.

#### Transforms and appearance

11. **Translate horizontally**  
   Translation moves a mesh without changing its shape. Positive horizontal values move it along the red axis.
12. **Lift an object**  
   The origin of this sphere is its center. Lifting it by its radius puts its bottom at ground level.
13. **Move into depth**  
   The third spatial direction can look like a size change in perspective. Drag the preview sideways to judge distance.
14. **Stretch one axis**  
   Scale multiplies local dimensions. A scale of four on one axis turns a unit cube into a long beam.
15. **Flatten a sphere**  
   Nonuniform scaling changes a sphere into an ellipsoid. A positive multiplier below one compresses an axis.
16. **Rotate around the vertical**  
   Angles in the program use radians. A quarter turn is 90 degrees or half of pi. An elongated block makes rotation visible.
17. **Tilt a mast**  
   Rotation takes place around the local origin. The middle of this cylinder stays fixed while both ends move.
18. **Stand a hoop upright**  
   Starting with a horizontal hoop, a quarter turn around the horizontal axis makes it upright.
19. **Material color**  
   A material determines how a surface appears. Geometry describes its shape. Keep these decisions separate when reusing a model.
20. **A raised platform**  
   Translation and scaling work together. A box centered at half its height rests exactly on the ground.

#### Procedural assemblies

21. **Symmetry**  
   Mirroring the center position creates a symmetric pair. The separation is twice the distance of each center from the origin.
22. **Repeated posts**  
   A loop creates one post per index. Center the entire row by subtracting half the distance between its endpoints.
23. **Step spacing**  
   Separate the number of objects from their spacing. Multiply the index by the distance between neighboring centers.
24. **Vertical stack**  
   When the step equals the height, adjacent blocks meet face to face with no gap.
25. **Stepping stones**  
   Each iteration advances horizontally and raises the next center. Changing the rise alters the steepness independently of run.
26. **Circular placement**  
   Sine and cosine locate points on a circle. Divide a full turn by the count and stop before repeating the first point.
27. **A marker tower**  
   To join parts, add half the height of each part to locate its center. Check the joint by rotating the preview.
28. **Two supports and a beam**  
   A beam spans the distance between the outer faces of both supports. Include the width of the posts in its length.
29. **Build a solar rack**  
   Build the base separately from the sloped panel. Place the pivot at the panel center before setting its tilt.
30. **Project · Solar garden**  
   A reusable assembly combines support and panel. Use the same loop coordinate for both pieces so changing the spacing cannot detach them.

**Project brief**  
Complete the Blender Python scene. Build four assemblies in a loop. Space the centers 2.5 units apart along X, centered on the origin. Each support is a teal cylinder of radius 0.10 and height 1.5, resting on the ground. Place a violet panel at height 1.5. Scale a unit cube to width 2, height 0.12 and depth 1.4. Tilt it 30° about X. Refer to Learn for the material values and segment count.

## Electronics and networks

### Raspberry Pi

Build a Python weather station. Read virtual GPIO, clean sensor data and keep an offline log.


#### A computer that senses

1. **A Pi at the weather station**  
   A Raspberry Pi running Linux can collect readings while a separate process draws a chart.
2. **Read a GPIO level**  
   GPIO means general-purpose input or output.
3. **Drive a status light**  
   GPIO Zero can switch a digital output with LED.on() and LED.off().
4. **Count a press once**  
   A loop may see a held button many times.
5. **Filter a bouncing contact**  
   A mechanical button can produce several transitions during one press.

#### Scheduling with Python

6. **Replace a blocking wait**  
   A long sleep delays other work in the same loop.
7. **Keep a steady schedule**  
   Adding a period to the previous deadline preserves the intended rhythm.
8. **Make a heartbeat**  
   A heartbeat light tells a maintainer that a program is still running.
9. **Handle a late sample**  
   Late samples leave gaps in a time series.
10. **Limit retry pressure**  
   If a sensor stops responding, a tight loop can waste processor time.

#### Make readings meaningful

11. **Scale a temperature report**  
   A sensor may supply hundredths of a degree as an integer.
12. **Calibrate an offset**  
   Calibration compares a sensor with a known reference.
13. **Reject a disconnected probe**  
   Plausibility checks catch impossible readings before they distort a chart.
14. **Average a small window**  
   A moving average smooths short fluctuations but responds more slowly to changes.
15. **Suppress one spike**  
   A sudden spike can pull the average far above a typical reading.

#### Logs that survive mistakes

16. **Separate signal and noise**  
   A large range can reveal an unstable signal.
17. **Format a CSV row**  
   A log should associate each observation with its time.
18. **Budget disk space**  
   A Pi can buffer readings locally while a remote display is unavailable.
19. **Rotate before an overflow**  
   Log rotation starts a fresh file before the active file grows too large.
20. **Recognize stale data**  
   A previously successful reading can become misleading after a probe fails.

#### Publish from the edge

21. **Decide when to report**  
   Sending every tiny change can crowd a slow connection.
22. **Keep the last good value**  
   A dashboard can retain a previous value during a short outage if it also labels that value stale.
23. **Bound the offline queue**  
   A queue holds unsent reports in order.
24. **Drain a batch**  
   A connected gateway may send several stored updates together.
25. **Ignore duplicate deliveries**  
   A sender may retry a delivery after losing confirmation.

#### Reliable services

26. **Label device failures**  
   A service can explain why a reading is missing.
27. **Add hysteresis**  
   A warning can flicker near a threshold.
28. **Recover after good samples**  
   A single successful read may be followed by another failure.
29. **Shut down cleanly**  
   A service can receive a request to stop while a log still contains buffered records.
30. **Project · Pi weather gateway**  
   A Raspberry Pi can turn a raw probe reading into a useful status report.

**Project brief**  
Return offline when disconnected, invalid outside −10 to 60, stale above age 5, warm from 30, otherwise normal. Use that priority.

### Arduino

Program Uno R3 logic in C++. Read a button and turn analog samples into a responsive PWM display.


#### Meet the Uno R3

1. **Setup and loop**  
   An Arduino sketch runs setup once and calls loop repeatedly.
2. **Set an output**  
   A digital output has two logic levels.
3. **Read a pull-up input**  
   An internal pull-up gives an idle input a defined high level.
4. **Detect a press**  
   Polling checks a pin each time through loop.
5. **Debounce a switch**  
   A real contact may bounce between states.

#### Time without delay

6. **Schedule a blink**  
   A long delay pauses the main sketch.
7. **Track an elapsed interval**  
   A timestamp alone says little about how long a task waited.
8. **Understand timer wrap**  
   An unsigned timer wraps to zero.
9. **Blink with a duty cycle**  
   A repeating light has a period and an on-time.
10. **Coordinate two tasks**  
   A cooperative loop gives each short task a chance to run.

#### Analog inputs

11. **Read a ten-bit sample**  
   The Uno R3 analog converter reports 1024 possible codes.
12. **Map a sensor to a bar**  
   Integer division drops the fractional remainder for these positive values.
13. **Measure a zero offset**  
   A sensor can give a nonzero code in its resting state.
14. **Smooth paired readings**  
   A filter can favor the previous estimate to smooth noisy inputs.
15. **Introduce a dead band**  
   Small analog fluctuations should not redraw the display constantly.

#### PWM and displays

16. **Select PWM duty**  
   Pulse-width modulation switches an output rapidly.
17. **Reverse brightness**  
   A larger duty command normally increases the high fraction of a PWM cycle.
18. **Protect a command range**  
   An interface should receive only supported values.
19. **Ramp an indicator**  
   A gradual fade adds a small amount on each scheduled update.
20. **Remember the display page**  
   A state variable remembers which page is visible between loop calls.

#### Serial reporting

21. **Count UART bits**  
   The serial monitor receives framed characters.
22. **Estimate a reporting load**  
   Serial output can consume more time than expected.
23. **Check an input buffer**  
   Serial.available reports bytes already waiting.
24. **Spot a line ending**  
   Text commands often end with a newline.
25. **Reserve string space**  
   A fixed C string buffer needs room for a terminating zero.

#### Build a small instrument

26. **Count completed samples**  
   A sketch can emit one report after a fixed batch of measurements.
27. **Wrap a buffer index**  
   A circular buffer reuses a fixed array.
28. **Latch the warning**  
   A threshold can cause flicker when a reading hovers nearby.
29. **Separate invalid samples**  
   The test bench injects invalid readings to exercise a failure path.
30. **Project · Light meter**  
   A light meter combines input validation with display control.

**Project brief**  
Return a ten-bit reading divided by four when enabled is 1. Return zero for disabled or invalid inputs.

### STM32

Explore Nucleo-style firmware with C++ functions. Calculate timer settings, capture events and process ADC samples.


#### Inside a microcontroller

1. **From a board to a chip**  
   An STM32 microcontroller combines a processor, memory and peripherals on one chip.
2. **Check initialization order**  
   In a Cube project the hardware abstraction layer is usually called HAL.
3. **Choose a GPIO mode**  
   A pin can serve different roles.
4. **Interpret a pin mask**  
   GPIO ports pack several digital states into one number.
5. **Toggle one signal**  
   HAL_GPIO_TogglePin reverses the selected output.

#### Clocks and timer registers

6. **Divide a clock**  
   The core and peripherals can run from different clocks.
7. **Understand the prescaler**  
   A timer prescaler reduces the incoming clock before the counter advances.
8. **Count through reload**  
   An edge-aligned upcounter visits zero and the auto-reload value.
9. **Find update frequency**  
   A timer update occurs when this simple counter finishes one period.
10. **Set a blink frequency**  
   A timer event that toggles a light changes it once per event.

#### PWM and input capture

11. **Count active ticks**  
   In our active-high PWM mode the output is high while the counter is below compare.
12. **Translate duty to compare**  
   A duty percentage describes the high fraction of one period.
13. **Read a captured interval**  
   Input capture records a timer value when an edge arrives.
14. **Convert pulses to frequency**  
   A steady signal repeats every captured interval.
15. **Separate pulse width and period**  
   A high pulse width describes only part of the waveform.

#### Analog conversion

16. **Interpret ADC resolution**  
   An analog-to-digital converter turns a voltage into a code.
17. **Reduce a twelve-bit reading**  
   A twelve-bit reading spans 0 to 4095.
18. **Remove a baseline**  
   A calibrated baseline is the code measured at a known reference condition.
19. **Average a DMA half-buffer**  
   Direct memory access, or DMA, can copy readings into memory while the CPU works elsewhere.
20. **Check a conversion result**  
   An old result register may still contain a plausible code.

#### Events and communication

21. **Queue an interrupt event**  
   An interrupt handler responds to a hardware event.
22. **Observe missed events**  
   Event counters can reveal when a consumer cannot keep up.
23. **Use a timeout**  
   Polling a peripheral forever can freeze the user interface.
24. **Choose a DMA half**  
   A double buffer alternates between two memory regions.
25. **Estimate UART capacity**  
   An asynchronous UART wraps a data byte in framing bits.

#### Build a telemetry node

26. **Split a register value**  
   A two-byte message needs a documented byte order.
27. **Reassemble a sample**  
   Each position in a binary word has a weight.
28. **Schedule a health signal**  
   A program can keep looping while one task has stalled.
29. **Choose a recovery state**  
   A state machine makes recovery decisions predictable.
30. **Project · Timer-driven monitor**  
   The station samples once on each timer update.

**Project brief**  
Return whole samples per second after both divisions, or zero until ready is 1.

### I²C

Trace the I2C clock, data line, addresses, ACK and NACK. Decode a virtual sensor with Python.


#### Two shared lines

1. **Meet SDA and SCL**  
   I²C lets a controller exchange data with targets over shared data and clock lines.
2. **Model open-drain logic**  
   An open-drain output can pull a line low or release it.
3. **Recognize START**  
   A START marks the beginning of an I²C transfer.
4. **Recognize STOP**  
   A STOP releases the bus at the end of a transaction.
5. **Check a data bit**  
   During ordinary data bits the data line should remain stable while SCL is high.

#### Address and direction

6. **Check an address**  
   A seven-bit address can encode 128 values.
7. **Encode a write**  
   The first byte carries seven address bits followed by a direction bit.
8. **Encode a read**  
   A read uses the same seven-bit target address as a write.
9. **Recover the address**  
   A logic analyzer may show the whole first byte while a library asks for the unshifted address.
10. **Decode direction**  
   A header can be even or odd depending on its last bit.

#### Follow the acknowledgement

11. **Count the ninth clock**  
   Each ordinary byte has eight data clocks followed by one acknowledgement clock.
12. **Interpret ACK and NACK**  
   After sending a byte the transmitter releases SDA.
13. **Locate a missing target**  
   A target examines the address portion before responding.
14. **Finish a read**  
   During a read the controller is the receiver.
15. **Tell failure from completion**  
   The meaning of a high ninth bit depends on the phase.

#### Talk to a sensor

16. **Select a register**  
   Many sensors use a register number as an internal pointer.
17. **Follow a repeated START**  
   A combined read can write the register pointer, issue another START and read without releasing the bus.
18. **Count a register transaction**  
   A typical combined transfer sends a write address, a one-byte pointer and a read address before the data.
19. **Combine big-endian data**  
   Some devices send the most significant byte first.
20. **Decode a signed measurement**  
   A two’s-complement sensor can use the top bit to indicate negative values.

#### Timing and throughput

21. **Estimate clock time**  
   A 100 kHz clock completes 100000 cycles each second.
22. **Compare bus rates**  
   A quicker clock shortens the data phase if all devices support it.
23. **Account for clock stretching**  
   A target that supports clock stretching can hold SCL low until it is ready.
24. **Arbitrate one bit**  
   Multiple controllers can begin together on a capable bus.
25. **Budget a burst**  
   A device that auto-increments its pointer can return consecutive registers in a single burst.

#### Diagnose a virtual bus

26. **Detect an address clash**  
   Two fixed-address devices can respond together on the same segment.
27. **Distinguish a busy bus**  
   A snapshot after a planned idle period can help isolate a held line.
28. **Reject a short read**  
   A short transfer can leave old bytes in a buffer.
29. **Bound retries after a NACK**  
   A busy device may respond later, but a missing device could stay silent indefinitely.
30. **Project · Sensor decoder**  
   A valid measurement for our virtual sensor requires its read address and two bytes of payload.

**Project brief**  
Return the unsigned word for a two-byte read from address 72. Return −1 for the wrong header or count.

### RS-485

Model an RS485 differential pair, check line timing and resolve half-duplex conflicts with Python.


#### What the wires carry

1. **Separate layers**  
   RS-485 describes electrical signalling.
2. **Read the difference**  
   A differential receiver compares two conductor voltages.
3. **Reject shared noise**  
   An ideal receiver subtracts interference that appears equally on both conductors.
4. **Recognize a weak signal**  
   A small voltage difference is hard to classify.
5. **Label the polarity**  
   Changing the order of subtraction reverses polarity.

#### Shared cable topology

6. **Follow a trunk**  
   A bus trunk is a main run with devices along it.
7. **Find physical ends**  
   A device address does not say where it sits on a cable.
8. **Match a termination**  
   A termination is chosen to match the characteristic impedance of the line and reduce reflections.
9. **Check both ends**  
   For this long linear training link the design calls for two end terminations.
10. **Compare branches**  
   A stub is the branch between trunk and device.

#### Direction on a two-wire link

11. **Count active drivers**  
   In two-wire half-duplex the same pair is shared for both directions.
12. **Detect contention**  
   A healthy half-duplex exchange has at most one active transmitter.
13. **Allocate a turn**  
   The electrical standard does not choose a speaker.
14. **Wait for the last bit**  
   An empty software queue can coexist with a UART still shifting its last byte.
15. **Budget turnaround**  
   After the last bit the sender must release the line before another device drives it.

#### Serial framing

16. **Count 8N1 characters**  
   A UART character usually includes a start bit before the data and stop bits afterward.
17. **Include a parity bit**  
   Parity adds a check bit to a character and may detect some errors.
18. **Check serial settings**  
   Two ends need compatible timing and character formats.
19. **Convert baud to duration**  
   With one bit per symbol in this UART, baud gives bits per second.
20. **Compare response budgets**  
   A cycle includes the request, the direction change and the response.

#### Diagnose a link

21. **Model an idle receiver**  
   With all drivers disabled an idle receiver needs a defined interpretation.
22. **Inspect a truncated record**  
   A missing final byte can point to a direction change before the transmitter finished.
23. **Notice two speakers**  
   A timing trace shows the first driver releasing and the second beginning.
24. **Distinguish silence and errors**  
   A frame error means activity was observed even if it could not be decoded correctly.
25. **Count failed exchanges**  
   An error fraction needs a count of all observations.

#### Plan a polling cycle

26. **Visit each station**  
   A controller can ask each station in turn.
27. **Estimate scan period**  
   One polling scan visits every station once.
28. **Limit retry time**  
   An unresponsive station can delay everyone sharing the line.
29. **Budget a quiet window**  
   A planned scan has a fixed time allowance.
30. **Project · Shared line supervisor**  
   A supervisor records the maximum number of simultaneous drivers and the result of the last exchange.

**Project brief**  
Return conflict for multiple drivers, then format for incompatible settings, then silent for zero received bytes, otherwise data.

### Modbus

Use Python to read a meter, a solar inverter, a BESS converter, a battery management system (BMS), a site controller and a weather station. Explore RTU, CRC and Modbus TCP.


#### Read a device manual

1. **Meet a meter and its client**  
   A Modbus client asks a server for data.
2. **Separate a bit from a word**  
   A coil or discrete input represents a single bit.
3. **Identify read-only tables**  
   Function 1 reads coils, 2 reads discrete inputs, 3 reads holding registers and 4 reads input registers.
4. **Choose the register read**  
   Two tables may have the same numeric offset.
5. **Translate a reference**  
   This manual uses 40001 to label its first holding register.

#### Build a read request

6. **Validate a serial unit**  
   On a Modbus serial line ordinary individual addresses run from 1 to 247.
7. **Check a function 03 quantity**  
   A Read Holding Registers request asks for a contiguous range of words.
8. **Find the final register**  
   The first requested offset already counts as one register.
9. **Respect a register map**  
   The virtual meter exposes ten holding registers numbered zero through nine.
10. **Split a large reading**  
   Long contiguous reports may require several reads.

#### Decode the reply

11. **Check the byte count**  
   The normal reply to function 03 reports a byte count followed by register data.
12. **Join the high and low bytes**  
   Within a Modbus register the high byte comes first.
13. **Read a signed register**  
   The transport delivers a word.
14. **Apply a scale factor**  
   A meter can report hundredths of a unit and leave display scaling to the client.
15. **Combine two registers**  
   A larger counter can span two sixteen-bit registers.

#### RTU framing

16. **Count RTU bytes**  
   An RTU frame adds a serial address, a function byte and a two-byte cyclic redundancy check to the function data.
17. **Order the CRC bytes**  
   The RTU CRC is transmitted low byte first.
18. **Validate the received CRC**  
   A receiver computes the CRC over the preceding frame bytes.
19. **Recognize the RTU frame gap**  
   At the lower serial speeds used here, RTU frames are separated by at least 3.5 character times of silence.
20. **Count a normal RTU reply**  
   A successful RTU register read reply contains the unit, function, byte count, data and two CRC bytes.

#### Exceptions and recovery

21. **Recognize an exception**  
   An exception response has the high bit of its function byte set.
22. **Recover the original function**  
   An exception preserves the low seven bits of the original function.
23. **Explain a rejected read**  
   The exception code is distinct from the function byte.
24. **Choose a retry policy**  
   A timeout produces no usable reply while an exception explicitly rejects a request.
25. **Preserve the last good sample**  
   A damaged or partial reply must not overwrite a valid reading.

#### Modbus TCP and reporting

26. **Match a transaction ID**  
   Modbus TCP starts with an MBAP header.
27. **Understand MBAP length**  
   The MBAP length field counts the bytes following that field.
28. **Handle a split TCP message**  
   TCP delivers a stream, so one receive call may contain part of a message.
29. **Check the complete reply**  
   A matching transaction alone does not guarantee the expected amount of data.
30. **Project · Meter snapshot**  
   The virtual station requests one unsigned holding register from unit seven.

#### PV inverter · sunlight to AC power

31. **Meet a solar inverter**  
   A photovoltaic (PV) inverter converts solar DC electricity into AC for the site.
32. **Turn an inverter reply into watts**  
   Power tells us how fast energy is moving right now.
33. **Scale AC voltage and frequency**  
   A register is a box for bits, not a unit of measurement.
34. **Explain a quiet inverter**  
   Status tells us why a zero reading may be reasonable at night.

#### BESS · the storage converter

35. **Decode signed PCS power**  
   A battery energy storage system (BESS) includes batteries and a power conversion system (PCS).
36. **Follow charging and discharging**  
   A sign convention defines the direction of power.
37. **Combine two energy words**  
   Power in watts is a rate while watt-hours count energy over time.
38. **Measure an interval without inventing energy**  
   A cumulative counter is like a distance travelled display.

#### BMS · battery pack telemetry

39. **Read battery state of charge**  
   A battery management system (BMS) measures the pack and reports an estimate of its state of charge (SOC).
40. **Separate SOC from state of health**  
   State of health (SOH) describes battery condition while SOC describes how full it is.
41. **Compare the lowest and highest cell**  
   A pack contains many cells, so a single pack voltage can hide variation.
42. **Read signed pack temperature**  
   A temperature can fall below zero.
43. **Read a BMS warning bit**  
   A status word can hold several independent flags.

#### Site controller and weather station

44. **Read the site controller exchange**  
   An energy management system (EMS) gathers readings from the whole site.
45. **Check weather sensor quality**  
   A weather station measures incoming sunlight as irradiance in watts per square metre.
46. **Relate sunlight to inverter output**  
   Two sensors give context that either one lacks.
47. **Reject stale telemetry**  
   A display can keep showing a plausible old value after communication stops.

#### Project · microgrid dashboard

48. **Reconstruct site demand**  
   All three readings refer to the same AC bus at the same moment.
49. **Reconcile an independent load meter**  
   The EMS also publishes a separate load reading at offset 401.
50. **Project · Microgrid snapshot**  
   Combine four devices into one trustworthy dashboard card.

**Project brief**  
Return [load in watts, SOC in percent] from the raw words. Add PV to decoded PCS and grid watts. Return [] when PV is 65535, SOC is outside 0 to 1000 or age is outside 0 to 15 seconds. Recreate both day and night snapshots from Signal Lab.

### Networking · Network+

N+ foundations across the five N10-009 domains. Model addressing and diagnose a fictional LAN with Python.


#### Networking concepts

1. **Trace the OSI layers**  
   The OSI model separates responsibilities.
2. **Choose a switch or router**  
   Switches can forward Ethernet frames locally using MAC addresses.
3. **Compare TCP and UDP**  
   TCP provides an ordered byte stream with retransmission.
4. **Recognize service ports**  
   Ports help a host direct traffic to an application.
5. **Count IPv4 addresses**  
   An IPv4 address has 32 bits.
6. **Plan ordinary subnet capacity**  
   In an ordinary IPv4 LAN the network address and directed broadcast address are reserved.
7. **Locate the subnet boundary**  
   With identical first three IPv4 octets, a /26 divides the last octet into blocks of 64.
8. **Recognize IPv6 prefixes**  
   An IPv6 address has 128 bits.

#### Network implementation

9. **Route to the next hop**  
   A host compares network prefixes to decide whether to use its gateway.
10. **Use the longest prefix**  
   A router can have several matching routes.
11. **Separate VLANs**  
   A virtual LAN separates a switched network into broadcast domains.
12. **Allow a tagged VLAN**  
   An access port usually presents one VLAN to an endpoint.
13. **Choose a wireless channel**  
   Wireless planning uses measurements and local channel regulations.
14. **Budget access point power**  
   Power over Ethernet allows compatible equipment to receive power over the data cable.

#### Network operations

15. **Read a DHCP lease**  
   DHCP supplies network settings for a lease period.
16. **Respect DNS cache expiry**  
   DNS translates names into records such as IP addresses.
17. **Track inventory and address pools**  
   Address management tracks reservations and leases to avoid exhausting a pool.
18. **Compare against a baseline**  
   A baseline records typical performance under known conditions.
19. **Plan a maintenance window**  
   A change plan should reserve time to validate the result and restore the previous state if needed.
20. **Check recovery objectives**  
   A recovery time objective limits downtime.

#### Network security

21. **Limit access by role**  
   Least privilege gives a person only the permissions needed for assigned work.
22. **Separate guest traffic**  
   Segmentation separates groups of devices while a policy defines permitted communication.
23. **Require two independent factors**  
   Authentication checks identity while authorization controls access after identification.
24. **Plan certificate renewal**  
   Certificate inventory helps a team avoid unexpected service interruptions.

#### Network troubleshooting

25. **Check the link first**  
   Troubleshooting begins by identifying the symptom and verifying simple prerequisites.
26. **Recognize a local-only address**  
   An address in the IPv4 link-local block 169.254.0.0/16 may appear when a host cannot get its normal configuration.
27. **Separate DNS from connectivity**  
   When the same service works by address but fails by name, investigate name resolution.
28. **Measure packet loss**  
   Packet loss describes missing deliveries relative to the number sent.
29. **Find the bottleneck**  
   A path crosses several links and processing stages.
30. **Project · Restore the display**  
   A remote dashboard depends on several network services.

**Project brief**  
Return the first failure in order using link, dhcp, gateway or dns. A 1 means a passed check. Return ok when all four pass.

## Objects in five languages

### Python · Object design

Build classes in Python. Protect state, override a policy, delegate work and compare five implementations.


#### Classes and state

1. **Instance methods**  
   An object groups data with the operations that use it. Constructing a Badge creates an instance. A read method should report the stored points without changing them.
2. **Computed getters**  
   A getter can calculate a value instead of storing a second field. A changed price then affects the next reading automatically.
3. **Fields and parameters**  
   The constructor receives a reading. An instance field survives after that constructor returns. Keep calibration separate from the original reading.
4. **Derived quantities**  
   A method name can describe a physical quantity. A square uses two dimensions but a cube needs three. Keep just the side length in the instance.
5. **Passing arguments**  
   A method parameter lasts for one call. The receiver already knows its own score. Callers only need to provide the new event value.
6. **Modeling a basket**  
   A useful method hides a formula behind a domain name. Give the stored field and the changing argument different jobs.
7. **Wrap-around time**  
   A clock hour wraps at 24. Remainder makes this a rule of the object so every caller gets the same behavior.
8. **Independent receivers**  
   Two instances of a class can store different lengths. A method must read the field of its own receiver instead of using a shared constant.
9. **Persistent state**  
   An update persists between calls only when the new value is assigned back to the instance. A temporary calculation does not update state.
10. **Signed changes**  
   The same command can produce a different result on the second call because the receiver remembers its last state. Here the signed charge can represent a deficit.

#### Encapsulation and rules

11. **Validate before mutation**  
   An invariant is a rule that must survive every public operation. A deposit should not allow a negative amount to behave like a withdrawal.
12. **Encapsulation · Protect a balance**  
   Encapsulation means keeping data with the operations that protect it. Imagine starting with four credits. If anyone can set the balance, a caller can skip every spending rule. Use _balance to tell other Python programmers it is internal. This naming convention does not block writes.
13. **Capacity checks**  
   A maximum belongs in the class that owns the value. Check the proposed total before accepting a refill. This policy rejects the entire excess request.
14. **Reserve an item**  
   Different classes can have different rules at the same boundary. This warehouse keeps one unit for display.
15. **Keep a personal best**  
   Represent a personal best with one field. A lower incoming score must not erase the current best, and repeated attempts should be safe.
16. **Controlled replacement**  
   Validation at a public method keeps invalid settings from reaching the internal field. Test both accepted and rejected transitions.
17. **Reset a lifetime**  
   A reset replaces accumulated history with a chosen start. Applying the same reset twice produces the same state.
18. **Extract a helper**  
   A small helper can give a calculation a name. Keep one public operation and place the changing formula inside its helper.
19. **Stable public interfaces**  
   The public interface can stay stable as an internal formula changes. The fee is a fixed amount per receipt, independent of the order size.
20. **Queries and commands**  
   A query computes a proposed value. A command chooses whether to store it. Keeping the two steps visible makes it easier to review a state change.

#### Inheritance and composition

21. **Override a method**  
   A subclass can provide a specialized implementation of an existing method. A call on the child chooses the replacement behavior.
22. **Honor a signature**  
   A subtype keeps the same call signature. Its result still represents the promised unit even when its policy changes.
23. **Call the parent**  
   Calling the parent implementation preserves a shared rule. Add only the special behavior in the subclass so the base calculation stays in one place.
24. **Adapt inherited behavior**  
   An override may adapt the parent result. Know what the original method guarantees before changing it. The tests use positive distances.
25. **Object composition**  
   Composition stores a collaborator inside another object. The outer method forwards work through a public method and need not know how that collaborator stores the number.
26. **Delegate pricing**  
   A composed price rule owns the unit calculation. The invoice can request an amount without reading another object’s private fields.
27. **Wrap a service**  
   A wrapper can expose language familiar to its caller. Route asks a separate rule for its calculation so changing the rule does not change the outer signature.
28. **Retain a collaborator**  
   A long-lived collaborator retains state between requests. Constructing a replacement inside each method would lose earlier readings.
29. **Coordinate state changes**  
   A collaborator can centralize repeated fees. One call should update the stored bill exactly once even if the caller asks for the result immediately.
30. **Project · Transit pass**  
   Combine composition with an invariant. The pass delegates to a balance object, which must protect its own credits across several trips. Inspect what happens on an exact final payment.

**Project brief**  
Complete the composed pass. Debit fare when affordable, including an exact payment. Preserve the balance otherwise and return remaining credits. Reject negative requests without changing the stored value. Complete the missing method body. The tests reuse your object, so update its field.

### Java · Object design

Build classes in Java. Protect state, override a policy, delegate work and compare five implementations.


#### Classes and state

1. **Instance methods**  
   An object groups data with the operations that use it. Constructing a Badge creates an instance. A read method should report the stored points without changing them.
2. **Computed getters**  
   A getter can calculate a value instead of storing a second field. A changed price then affects the next reading automatically.
3. **Fields and parameters**  
   The constructor receives a reading. An instance field survives after that constructor returns. Keep calibration separate from the original reading.
4. **Derived quantities**  
   A method name can describe a physical quantity. A square uses two dimensions but a cube needs three. Keep just the side length in the instance.
5. **Passing arguments**  
   A method parameter lasts for one call. The receiver already knows its own score. Callers only need to provide the new event value.
6. **Modeling a basket**  
   A useful method hides a formula behind a domain name. Give the stored field and the changing argument different jobs.
7. **Wrap-around time**  
   A clock hour wraps at 24. Remainder makes this a rule of the object so every caller gets the same behavior.
8. **Independent receivers**  
   Two instances of a class can store different lengths. A method must read the field of its own receiver instead of using a shared constant.
9. **Persistent state**  
   An update persists between calls only when the new value is assigned back to the instance. A temporary calculation does not update state.
10. **Signed changes**  
   The same command can produce a different result on the second call because the receiver remembers its last state. Here the signed charge can represent a deficit.

#### Encapsulation and rules

11. **Validate before mutation**  
   An invariant is a rule that must survive every public operation. A deposit should not allow a negative amount to behave like a withdrawal.
12. **Encapsulation · Protect a balance**  
   Encapsulation means keeping data with the operations that protect it. Imagine starting with four credits. If anyone can set the balance, a caller can skip every spending rule. Keep balance private. Outside code should ask the public spend method to check a request.
13. **Capacity checks**  
   A maximum belongs in the class that owns the value. Check the proposed total before accepting a refill. This policy rejects the entire excess request.
14. **Reserve an item**  
   Different classes can have different rules at the same boundary. This warehouse keeps one unit for display.
15. **Keep a personal best**  
   Represent a personal best with one field. A lower incoming score must not erase the current best, and repeated attempts should be safe.
16. **Controlled replacement**  
   Validation at a public method keeps invalid settings from reaching the internal field. Test both accepted and rejected transitions.
17. **Reset a lifetime**  
   A reset replaces accumulated history with a chosen start. Applying the same reset twice produces the same state.
18. **Extract a helper**  
   A small helper can give a calculation a name. Keep one public operation and place the changing formula inside its helper.
19. **Stable public interfaces**  
   The public interface can stay stable as an internal formula changes. The fee is a fixed amount per receipt, independent of the order size.
20. **Queries and commands**  
   A query computes a proposed value. A command chooses whether to store it. Keeping the two steps visible makes it easier to review a state change.

#### Inheritance and composition

21. **Override a method**  
   A subclass can provide a specialized implementation of an existing method. A call on the child chooses the replacement behavior.
22. **Honor a signature**  
   A subtype keeps the same call signature. Its result still represents the promised unit even when its policy changes.
23. **Call the parent**  
   Calling the parent implementation preserves a shared rule. Add only the special behavior in the subclass so the base calculation stays in one place.
24. **Adapt inherited behavior**  
   An override may adapt the parent result. Know what the original method guarantees before changing it. The tests use positive distances.
25. **Object composition**  
   Composition stores a collaborator inside another object. The outer method forwards work through a public method and need not know how that collaborator stores the number.
26. **Delegate pricing**  
   A composed price rule owns the unit calculation. The invoice can request an amount without reading another object’s private fields.
27. **Wrap a service**  
   A wrapper can expose language familiar to its caller. Route asks a separate rule for its calculation so changing the rule does not change the outer signature.
28. **Retain a collaborator**  
   A long-lived collaborator retains state between requests. Constructing a replacement inside each method would lose earlier readings.
29. **Coordinate state changes**  
   A collaborator can centralize repeated fees. One call should update the stored bill exactly once even if the caller asks for the result immediately.
30. **Project · Transit pass**  
   Combine composition with an invariant. The pass delegates to a balance object, which must protect its own credits across several trips. Inspect what happens on an exact final payment.

**Project brief**  
Complete the composed pass. Debit fare when affordable, including an exact payment. Preserve the balance otherwise and return remaining credits. Reject negative requests without changing the stored value. Complete the missing method body. The tests reuse your object, so update its field.

### JavaScript · Object design

Build classes in JavaScript. Protect state, override a policy, delegate work and compare five implementations.


#### Classes and state

1. **Instance methods**  
   An object groups data with the operations that use it. Constructing a Badge creates an instance. A read method should report the stored points without changing them.
2. **Computed getters**  
   A getter can calculate a value instead of storing a second field. A changed price then affects the next reading automatically.
3. **Fields and parameters**  
   The constructor receives a reading. An instance field survives after that constructor returns. Keep calibration separate from the original reading.
4. **Derived quantities**  
   A method name can describe a physical quantity. A square uses two dimensions but a cube needs three. Keep just the side length in the instance.
5. **Passing arguments**  
   A method parameter lasts for one call. The receiver already knows its own score. Callers only need to provide the new event value.
6. **Modeling a basket**  
   A useful method hides a formula behind a domain name. Give the stored field and the changing argument different jobs.
7. **Wrap-around time**  
   A clock hour wraps at 24. Remainder makes this a rule of the object so every caller gets the same behavior.
8. **Independent receivers**  
   Two instances of a class can store different lengths. A method must read the field of its own receiver instead of using a shared constant.
9. **Persistent state**  
   An update persists between calls only when the new value is assigned back to the instance. A temporary calculation does not update state.
10. **Signed changes**  
   The same command can produce a different result on the second call because the receiver remembers its last state. Here the signed charge can represent a deficit.

#### Encapsulation and rules

11. **Validate before mutation**  
   An invariant is a rule that must survive every public operation. A deposit should not allow a negative amount to behave like a withdrawal.
12. **Encapsulation · Protect a balance**  
   Encapsulation means keeping data with the operations that protect it. Imagine starting with four credits. If anyone can set the balance, a caller can skip every spending rule. The #balance field can only be used inside Bank. A public balance field would let callers skip spend.
13. **Capacity checks**  
   A maximum belongs in the class that owns the value. Check the proposed total before accepting a refill. This policy rejects the entire excess request.
14. **Reserve an item**  
   Different classes can have different rules at the same boundary. This warehouse keeps one unit for display.
15. **Keep a personal best**  
   Represent a personal best with one field. A lower incoming score must not erase the current best, and repeated attempts should be safe.
16. **Controlled replacement**  
   Validation at a public method keeps invalid settings from reaching the internal field. Test both accepted and rejected transitions.
17. **Reset a lifetime**  
   A reset replaces accumulated history with a chosen start. Applying the same reset twice produces the same state.
18. **Extract a helper**  
   A small helper can give a calculation a name. Keep one public operation and place the changing formula inside its helper.
19. **Stable public interfaces**  
   The public interface can stay stable as an internal formula changes. The fee is a fixed amount per receipt, independent of the order size.
20. **Queries and commands**  
   A query computes a proposed value. A command chooses whether to store it. Keeping the two steps visible makes it easier to review a state change.

#### Inheritance and composition

21. **Override a method**  
   A subclass can provide a specialized implementation of an existing method. A call on the child chooses the replacement behavior.
22. **Honor a signature**  
   A subtype keeps the same call signature. Its result still represents the promised unit even when its policy changes.
23. **Call the parent**  
   Calling the parent implementation preserves a shared rule. Add only the special behavior in the subclass so the base calculation stays in one place.
24. **Adapt inherited behavior**  
   An override may adapt the parent result. Know what the original method guarantees before changing it. The tests use positive distances.
25. **Object composition**  
   Composition stores a collaborator inside another object. The outer method forwards work through a public method and need not know how that collaborator stores the number.
26. **Delegate pricing**  
   A composed price rule owns the unit calculation. The invoice can request an amount without reading another object’s private fields.
27. **Wrap a service**  
   A wrapper can expose language familiar to its caller. Route asks a separate rule for its calculation so changing the rule does not change the outer signature.
28. **Retain a collaborator**  
   A long-lived collaborator retains state between requests. Constructing a replacement inside each method would lose earlier readings.
29. **Coordinate state changes**  
   A collaborator can centralize repeated fees. One call should update the stored bill exactly once even if the caller asks for the result immediately.
30. **Project · Transit pass**  
   Combine composition with an invariant. The pass delegates to a balance object, which must protect its own credits across several trips. Inspect what happens on an exact final payment.

**Project brief**  
Complete the composed pass. Debit fare when affordable, including an exact payment. Preserve the balance otherwise and return remaining credits. Reject negative requests without changing the stored value. Complete the missing method body. The tests reuse your object, so update its field.

### C# · Object design

Build classes in C#. Protect state, override a policy, delegate work and compare five implementations.


#### Classes and state

1. **Instance methods**  
   An object groups data with the operations that use it. Constructing a Badge creates an instance. A read method should report the stored points without changing them.
2. **Computed getters**  
   A getter can calculate a value instead of storing a second field. A changed price then affects the next reading automatically.
3. **Fields and parameters**  
   The constructor receives a reading. An instance field survives after that constructor returns. Keep calibration separate from the original reading.
4. **Derived quantities**  
   A method name can describe a physical quantity. A square uses two dimensions but a cube needs three. Keep just the side length in the instance.
5. **Passing arguments**  
   A method parameter lasts for one call. The receiver already knows its own score. Callers only need to provide the new event value.
6. **Modeling a basket**  
   A useful method hides a formula behind a domain name. Give the stored field and the changing argument different jobs.
7. **Wrap-around time**  
   A clock hour wraps at 24. Remainder makes this a rule of the object so every caller gets the same behavior.
8. **Independent receivers**  
   Two instances of a class can store different lengths. A method must read the field of its own receiver instead of using a shared constant.
9. **Persistent state**  
   An update persists between calls only when the new value is assigned back to the instance. A temporary calculation does not update state.
10. **Signed changes**  
   The same command can produce a different result on the second call because the receiver remembers its last state. Here the signed charge can represent a deficit.

#### Encapsulation and rules

11. **Validate before mutation**  
   An invariant is a rule that must survive every public operation. A deposit should not allow a negative amount to behave like a withdrawal.
12. **Encapsulation · Protect a balance**  
   Encapsulation means keeping data with the operations that protect it. Imagine starting with four credits. If anyone can set the balance, a caller can skip every spending rule. Keep balance private. Outside code should ask the public spend method to check a request.
13. **Capacity checks**  
   A maximum belongs in the class that owns the value. Check the proposed total before accepting a refill. This policy rejects the entire excess request.
14. **Reserve an item**  
   Different classes can have different rules at the same boundary. This warehouse keeps one unit for display.
15. **Keep a personal best**  
   Represent a personal best with one field. A lower incoming score must not erase the current best, and repeated attempts should be safe.
16. **Controlled replacement**  
   Validation at a public method keeps invalid settings from reaching the internal field. Test both accepted and rejected transitions.
17. **Reset a lifetime**  
   A reset replaces accumulated history with a chosen start. Applying the same reset twice produces the same state.
18. **Extract a helper**  
   A small helper can give a calculation a name. Keep one public operation and place the changing formula inside its helper.
19. **Stable public interfaces**  
   The public interface can stay stable as an internal formula changes. The fee is a fixed amount per receipt, independent of the order size.
20. **Queries and commands**  
   A query computes a proposed value. A command chooses whether to store it. Keeping the two steps visible makes it easier to review a state change.

#### Inheritance and composition

21. **Override a method**  
   A subclass can provide a specialized implementation of an existing method. A call on the child chooses the replacement behavior.
22. **Honor a signature**  
   A subtype keeps the same call signature. Its result still represents the promised unit even when its policy changes.
23. **Call the parent**  
   Calling the parent implementation preserves a shared rule. Add only the special behavior in the subclass so the base calculation stays in one place.
24. **Adapt inherited behavior**  
   An override may adapt the parent result. Know what the original method guarantees before changing it. The tests use positive distances.
25. **Object composition**  
   Composition stores a collaborator inside another object. The outer method forwards work through a public method and need not know how that collaborator stores the number.
26. **Delegate pricing**  
   A composed price rule owns the unit calculation. The invoice can request an amount without reading another object’s private fields.
27. **Wrap a service**  
   A wrapper can expose language familiar to its caller. Route asks a separate rule for its calculation so changing the rule does not change the outer signature.
28. **Retain a collaborator**  
   A long-lived collaborator retains state between requests. Constructing a replacement inside each method would lose earlier readings.
29. **Coordinate state changes**  
   A collaborator can centralize repeated fees. One call should update the stored bill exactly once even if the caller asks for the result immediately.
30. **Project · Transit pass**  
   Combine composition with an invariant. The pass delegates to a balance object, which must protect its own credits across several trips. Inspect what happens on an exact final payment.

**Project brief**  
Complete the composed pass. Debit fare when affordable, including an exact payment. Preserve the balance otherwise and return remaining credits. Reject negative requests without changing the stored value. Complete the missing method body. The tests reuse your object, so update its field.

### C++ · Object design

Build classes in C++. Protect state, override a policy, delegate work and compare five implementations.


#### Classes and state

1. **Instance methods**  
   An object groups data with the operations that use it. Constructing a Badge creates an instance. A read method should report the stored points without changing them.
2. **Computed getters**  
   A getter can calculate a value instead of storing a second field. A changed price then affects the next reading automatically.
3. **Fields and parameters**  
   The constructor receives a reading. An instance field survives after that constructor returns. Keep calibration separate from the original reading.
4. **Derived quantities**  
   A method name can describe a physical quantity. A square uses two dimensions but a cube needs three. Keep just the side length in the instance.
5. **Passing arguments**  
   A method parameter lasts for one call. The receiver already knows its own score. Callers only need to provide the new event value.
6. **Modeling a basket**  
   A useful method hides a formula behind a domain name. Give the stored field and the changing argument different jobs.
7. **Wrap-around time**  
   A clock hour wraps at 24. Remainder makes this a rule of the object so every caller gets the same behavior.
8. **Independent receivers**  
   Two instances of a class can store different lengths. A method must read the field of its own receiver instead of using a shared constant.
9. **Persistent state**  
   An update persists between calls only when the new value is assigned back to the instance. A temporary calculation does not update state.
10. **Signed changes**  
   The same command can produce a different result on the second call because the receiver remembers its last state. Here the signed charge can represent a deficit.

#### Encapsulation and rules

11. **Validate before mutation**  
   An invariant is a rule that must survive every public operation. A deposit should not allow a negative amount to behave like a withdrawal.
12. **Encapsulation · Protect a balance**  
   Encapsulation means keeping data with the operations that protect it. Imagine starting with four credits. If anyone can set the balance, a caller can skip every spending rule. Keep balance private. Outside code should ask the public spend method to check a request.
13. **Capacity checks**  
   A maximum belongs in the class that owns the value. Check the proposed total before accepting a refill. This policy rejects the entire excess request.
14. **Reserve an item**  
   Different classes can have different rules at the same boundary. This warehouse keeps one unit for display.
15. **Keep a personal best**  
   Represent a personal best with one field. A lower incoming score must not erase the current best, and repeated attempts should be safe.
16. **Controlled replacement**  
   Validation at a public method keeps invalid settings from reaching the internal field. Test both accepted and rejected transitions.
17. **Reset a lifetime**  
   A reset replaces accumulated history with a chosen start. Applying the same reset twice produces the same state.
18. **Extract a helper**  
   A small helper can give a calculation a name. Keep one public operation and place the changing formula inside its helper.
19. **Stable public interfaces**  
   The public interface can stay stable as an internal formula changes. The fee is a fixed amount per receipt, independent of the order size.
20. **Queries and commands**  
   A query computes a proposed value. A command chooses whether to store it. Keeping the two steps visible makes it easier to review a state change.

#### Inheritance and composition

21. **Override a method**  
   A subclass can provide a specialized implementation of an existing method. A call on the child chooses the replacement behavior.
22. **Honor a signature**  
   A subtype keeps the same call signature. Its result still represents the promised unit even when its policy changes.
23. **Call the parent**  
   Calling the parent implementation preserves a shared rule. Add only the special behavior in the subclass so the base calculation stays in one place.
24. **Adapt inherited behavior**  
   An override may adapt the parent result. Know what the original method guarantees before changing it. The tests use positive distances.
25. **Object composition**  
   Composition stores a collaborator inside another object. The outer method forwards work through a public method and need not know how that collaborator stores the number.
26. **Delegate pricing**  
   A composed price rule owns the unit calculation. The invoice can request an amount without reading another object’s private fields.
27. **Wrap a service**  
   A wrapper can expose language familiar to its caller. Route asks a separate rule for its calculation so changing the rule does not change the outer signature.
28. **Retain a collaborator**  
   A long-lived collaborator retains state between requests. Constructing a replacement inside each method would lose earlier readings.
29. **Coordinate state changes**  
   A collaborator can centralize repeated fees. One call should update the stored bill exactly once even if the caller asks for the result immediately.
30. **Project · Transit pass**  
   Combine composition with an invariant. The pass delegates to a balance object, which must protect its own credits across several trips. Inspect what happens on an exact final payment.

**Project brief**  
Complete the composed pass. Debit fare when affordable, including an exact payment. Preserve the balance otherwise and return remaining credits. Reject negative requests without changing the stored value. Complete the missing method body. The tests reuse your object, so update its field.

## Project studio directory

The following projects are separate from the 65 Academy courses. Use the project name in the Projects search box. Each final extension is a suggestion for your own copy.

### Project courses

#### 01 · Debugging for beginners · Beginner

Repair a gate that refuses the final valid group. Turn the failure into a test so it cannot come back unnoticed.

1. **Find the smallest failure** — Try a party of zero. A negative-only guard lets zero through, even when the boat has room. Include the boundary in the guard.
2. **Read a branch** — A guard clause ends the function early. The first branch runs only for an invalid party. Return the Boolean that keeps that party out.
3. **Trace a missing name** — A NameError points to the first use of an unknown name. Look one line earlier for the assignment. Python treats uppercase and lowercase as different letters.
4. **Check the exact limit** — Trace five aboard and three arriving. The sum equals the capacity. Everyone fits, so equality must count.
5. **Test the test** — An assertion describes what should be true. Calculate the result by hand before trusting a failing assertion. Five plus three fills eight places.
6. **Keep a regression case** — A regression test preserves an important example. With four aboard and eight seats, choose the smallest party that exceeds capacity.

**Independent rebuild**  Complete the missing parts of `gate.py`. Add a third test for a completely full boat and one waiting passenger.

#### 02 · Terminal and developer tools · Beginner

Find a timetable in a practice directory, examine the text and run the report with the project interpreter. Here you practise each command in a simulated folder. The download includes a sample workspace so you can try them on your own computer.

1. **Where am I** — The terminal is a text interface to a shell. Print the current working directory before relying on a relative path. The shell starts every relative lookup here.
2. **Explore first** — Use the short Unix list command to see the files inside data. A path after the command tells it which directory to inspect.
3. **Inspect the header** — A CSV is a table written as text. Read its first line to discover column names. Reading the end gives the last record instead.
4. **Filter a stream** — Search the file for the word Harbor. Printing your arguments would only echo the word and filename, without opening the data.
5. **Separate environments** — Run the Python standard library module that creates a virtual environment. This establishes a local interpreter and package directory for this project.
6. **Select an interpreter** — A virtual environment on Unix places its Python executable under bin. Call it directly to avoid depending on shell activation.

**Independent rebuild**  Complete the missing parts of `dispatch.sh`. Change the sample route and compare the first row to the report.

#### 03 · Git and collaboration · Beginner

Follow two contributors from a clean project to a reviewed merge. This is a practice script for a fresh copy. Each change is local.

1. **Start a repository** — A repository records history for a directory. Initialize one with main as its starting branch before asking for the working tree status.
2. **Create a snapshot** — Staging selects content. A commit records that content with a message. Use the operation that creates a permanent point in local history.
3. **Make a branch** — A branch is a movable name for a line of work. The creation flag tells switch to make a branch that does not exist yet.
4. **Review the diff** — An unstaged change lives in your working file. Compare it to the index to see added and removed lines. History only knows previous commits.
5. **Stage selectively** — The evening line must enter the index before the next commit. Select only the changed timetable file.
6. **Combine histories** — The main branch gained a stop while later gained a departure. Merge the later branch into main and read the graph. To undo an already published change, review a revert commit.

**Independent rebuild**  Complete the missing parts of `review.sh`. Use a scratch branch to edit the same line twice. Resolve the conflict, stage the reviewed file and complete the merge.

#### 04 · Python automation · Intermediate

Load two passenger lists, skip bad rows, deduplicate IDs and write a daily report in JSON. Use pathlib and a testable function.

1. **Pick a collection** — Two people can share a name, so use the unique booking ID. An empty set supports add and stores each ID only once.
2. **Parse tabular input** — A CSV reader handles quoted commas. Choose its dictionary variant so a header such as id becomes a key instead of a position.
3. **Clean the boundary** — Remove whitespace at both ends before comparing identifiers. Changing case would also change case-sensitive IDs.
4. **Preserve sound rows** — An empty string is false in Python. Negate that test to enter the warning branch only when the cleaned ID is empty.
5. **Recover locally** — One malformed record should skip a single iteration. Breaking would discard the rest of the current file. The context manager still closes the file.
6. **Serialize safely** — A list is a Python object. Convert it into JSON text before calling write_text. The reverse operation reads JSON text into Python objects.

**Independent rebuild**  Complete the missing parts of `manifest.py`. Move load into its own module. Write a pytest test with a duplicate and a malformed row.

#### 05 · Full-stack applications · Advanced

Connect a React ticket form to a FastAPI route and SQLite. Retry the same booking ID and inspect the stored record. The companion project includes the client.

1. **Application boundary** — FastAPI is a class. Instantiate it before attaching routes. The resulting app handles HTTP requests while the browser manages the interface.
2. **Validate input** — A request body is untrusted input. Require a positive integer. Greater than zero rejects an empty booking, whereas greater than or equal permits one.
3. **Choose an HTTP method** — Create a booking with POST. The accompanying client sends JSON to the same path. A GET handler would be a different route.
4. **Keep the first write** — A primary key makes a booking code unique. Use the conflict policy that leaves the original record unchanged if the browser repeats a submission.
5. **Bind parameters** — The query uses one placeholder. A comma makes a one-element Python tuple. Parentheses alone leave code as a string of individual characters.
6. **Return persisted data** — The client needs the saved result. Read the first column of the selected row so a repeated request cannot claim an update that never occurred.

**Independent rebuild**  Complete the missing parts of `api.py`. Add a list endpoint and display confirmed reservations after a page reload.

#### 06 · PostgreSQL and production data · Advanced

Build a repeatable transaction for a one-seat route in PostgreSQL. Launch the booking statement from two sessions to distinguish locking from a read followed by a write.

1. **Stable keys** — Identify each departure once. A primary key enforces uniqueness and prevents missing identifiers. ON CONFLICT needs a real uniqueness rule here.
2. **Allow sold out** — The count may reach zero, but cannot become negative. A check constraint enforces the invariant for every writer.
3. **Connect tables** — A foreign key requires the ticket to point to an existing route. A default value only fills in a missing field.
4. **Support a lookup** — The primary key already indexes ticket IDs. Add a second index on the column used by the final route filter. A small table can still favor a sequential scan.
5. **Reserve atomically** — Use one conditional UPDATE so a competing writer rechecks the remaining count under the default read committed isolation. Only a changed row can produce a ticket.
6. **Finish the transaction** — BEGIN groups the operations. Commit confirms the seat change and ticket together. A rollback is useful when rehearsing changes that should be discarded.

**Independent rebuild**  Complete the missing parts of `booking.sql`. Add a migration that records the booking time. Inspect a query plan and rehearse a rollback on a fresh practice database.

#### 07 · Accessible interface design · Intermediate

Make a ticket form operable by keyboard. Use Tab to reach the input, submit an empty name, then fix the error and retry.

1. **Readable contrast** — Use dark text against the white surface. A pale gray makes labels difficult to distinguish, especially in bright light.
2. **Visible focus** — Keyboard users need to see the active control. Give the focused element a clear outline that does not change layout.
3. **Connect the label** — Match the label target to the input identifier exactly. Clicking the words should place the cursor inside the field.
4. **Native controls** — Use a submit button inside the form. A plain span has no built-in keyboard activation or submission behavior.
5. **Announce changes** — A status region announces updated text without moving focus away from the form. Create the region before the message arrives.
6. **Recover from errors** — Move focus to the invalid input. Keeping the previous contents lets the traveler repair just the mistake.

**Independent rebuild**  Complete the missing parts of `tickets.html`. Test at double text size and in reduced motion. Add a second field without breaking the label link.

#### 08 · Data visualization and statistics · Intermediate

Build a chart and a text summary that show how one unusually late ferry changes the mean. Make the raw values available too.

1. **Missing or zero** — A zero records an on-time arrival. None records a missing measurement. Filter out only the missing value before summarizing.
2. **Resistant summary** — The median is the middle of the ordered list. A single long delay moves the arithmetic mean more strongly. Use the middle value for Typical.
3. **Encode magnitude** — Each sailing is a separate category. Use bars to compare lengths from a shared baseline and keep the printed table for exact values.
4. **Honest baseline** — Bar length represents minutes of delay. Start at zero so a four-minute delay appears twice as long as a two-minute delay.
5. **Make units explicit** — The label must explain both the measured quantity and its unit. A number by itself cannot tell a passenger whether to wait seconds or minutes.
6. **Share the chart** — Saving a figure to a file works even when the report runs without an interactive display. Use the method that accepts a destination filename.

**Independent rebuild**  Complete the missing parts of `delays.py`. Remove the 45-minute delay. Compare how much each statistic changes and explain your choice of headline.

#### 09 · Time-series forecasting · Advanced

Compare a daily seasonal forecast against actual demand without reading future rows during training. Each index is a consecutive hour.

1. **Local clocks** — The source records local civil time in Johannesburg. Attach the matching time zone before grouping by day. Relabeling local values as UTC shifts their meaning.
2. **Aggregate by interval** — Each value counts passengers in one hour. A daily total combines these counts. The mean would answer a different question about a typical hour.
3. **Create a baseline** — A positive shift brings past values forward. Use the observation one day earlier to forecast the matching hour. Reading tomorrow produces leakage.
4. **Reserve the future** — Set aside the last day for evaluation. A negative slice start counts back from the end. The first day has no prior-day history.
5. **Measure magnitude** — Early and late estimates can cancel. Take the absolute error for every hour before averaging to get MAE.
6. **Check coverage** — A mean may silently skip missing values. Assert that every hour in the test period has a forecast before reporting the score.

**Independent rebuild**  Complete the missing parts of `demand.py`. Replace the 24-hour lag with a 168-hour weekly lag on a longer series and compare absolute errors on common hours.

#### 10 · Solar systems engineering · Advanced

Follow sunlight to AC energy for two teaching designs using the same hourly profile. Compare estimates and state the missing site assumptions.

1. **Read a weather series** — Irradiance is incoming power per unit area. The example holds air temperature at 25 degrees Celsius and wind at two metres per second. Use that wind input consistently.
2. **Estimate cell temperature** — A module in sunlight can be warmer than the surrounding air. Use the Faiman estimate as a teaching approximation for cell temperature instead of repeating the ambient value.
3. **Apply a coefficient** — For this example the power rating falls by 0.4 percent per degree above reference. A fraction of 0.004 needs a negative sign for that decline.
4. **Retain useful energy** — After four percent DC losses, retain ninety-six percent for conversion. The inverter model also accounts for conversion losses and a power limit.
5. **Power into energy** — A watt measures power. One watt over one hour contributes one watt-hour. These seven values are hourly means, so total their contributions across the sample.
6. **Scale the output** — There are one thousand watt-hours in one kilowatt-hour. For half-hour steps you would also multiply the sum by 0.5 hours.

**Independent rebuild**  Complete the missing parts of `yield_model.py`. Try a lower inverter limit. Measure the clipped hours and explain which periods contribute most to the change.

#### 11 · Machine learning in production · Professional

Package preprocessing and a predictor, compare the candidate against yesterday’s baseline and keep a previous model if the candidate regresses.

1. **Feature contracts** — A row is one observation. Twelve observations with a single feature need twelve rows and one column. Let NumPy infer the row count.
2. **Keep preprocessing** — Bundle the scaler and estimator in one pipeline. A deployed prediction must use the same learned scaling as training.
3. **Training boundary** — Fit only the rows before the cutoff. Pair each feature with its own target and leave later rows untouched for evaluation.
4. **Score unseen rows** — Predict only on the held-out suffix. Evaluating on training examples cannot tell you how the next service period behaves.
5. **Deployment rule** — For mean absolute error, smaller is better. Promote only a model that beats the baseline. An exact tie leaves the previous model active.
6. **Monitor a shift** — Compare a recent feature mean to the training mean. A large difference suggests investigating drift, but does not prove an error on its own.

**Independent rebuild**  Complete the missing parts of `release.py`. Change the decision threshold and add a check for a missing feature. Explain which version should remain active.

#### 12 · Real-time 3D and game design · Advanced

Build an animated Three.js ferry. Use elapsed seconds for motion and keep a vessel inside a short route. Import your Blender model in the companion files.

1. **Frame the target** — A default camera looks down the negative Z axis. Move it back far enough to see an object centered at the origin.
2. **Choose a material** — Use a light-responsive surface with a color parameter. A depth material encodes camera distance for technical uses.
3. **Build a scene graph** — Constructing a mesh does not put it in the scene. Attach both vessel and light to the root before drawing.
4. **Measure time** — The browser supplies timestamps in milliseconds. Divide the elapsed value by a thousand before applying a speed in units per second.
5. **Use a velocity** — Multiply two units per second by the measured interval. At sixty frames per second each step should cover about one thirtieth of a unit.
6. **Draw a frame** — The renderer takes the scene first and the camera second. The scene owns the world and the camera determines the view.

**Independent rebuild**  Complete the missing parts of `ferry.mjs`. Swap the box for ferry.glb from Blender. Verify the orientation and keep the same speed on a slower display.

#### 13 · Testing and delivery · Advanced

Build a continuous integration job for the gate, run tests before packaging, and retain a versioned artifact. The project kit includes a Dockerfile and rollback exercise.

1. **Choose an event** — Validate contributions while they are being reviewed. Use the pull request event alongside pushes so the job has a recognized trigger.
2. **Choose a runner** — A job needs a machine to run its commands. Use the supplied hosted Ubuntu label. A custom name needs a matching self-hosted machine.
3. **Fetch the revision** — The runner begins without the project files. Use the action that checks out the repository before trying to run tests.
4. **Run the tests** — Install pytest and invoke its module through the selected interpreter. A nonzero exit stops the later packaging step.
5. **Identify an artifact** — Use the revision hash so the team can identify the exact source of the build. Many releases may come from the same contributor.
6. **Ship a known file** — Choose the module that passed the tests. A rollback should use the artifact attached to a previous passing revision.

**Independent rebuild**  Complete the missing parts of `.github/workflows/workflow.yml`. Make the gate reject an exact fit and run the tests locally. Restore the passing revision before building a new image.

#### 14 · Concurrent programming · Advanced

Resolve two requests out of order. Keep the latest timetable, stop waiting for stale results and cancel a slow request.

1. **Number each request** — Increment before storing the ticket. Every refresh needs a distinct number to identify the newest request.
2. **Yield control** — A promise resolves when its timer completes. Await lets other requests make progress while this one is suspended.
3. **Honor cancellation** — Check the standard Boolean on the signal before changing state. Aborting here prevents stale results from being applied but does not stop the timer.
4. **Protect shared state** — Only the response matching the newest ticket is allowed to publish. An earlier request can finish last.
5. **Wait for the batch** — The two promises start together. Wait for both to settle successfully before starting the cancellation example.
6. **Send the signal** — An AbortController issues cancellation through its abort method. A fresh operation needs a new controller once this one has been aborted.

**Independent rebuild**  Complete the missing parts of `board.mjs`. Add a deadline with AbortController and surface an explicit timeout message without discarding the last good value.

### Specialist workshops

#### 15 · Django · Advanced

Build a tiny timetable service in one file. Map a URL to a view, read a query parameter and return a JSON response.

1. **URL configuration** — Django locates routes through a module name. In this teaching project the module also holds the settings.
2. **Query strings** — A browser request for /departures/?port=Bay passes the port in the URL. Read the dictionary for query parameters.
3. **Build a response** — The view must return a response object. Use the JSON response class to encode the dictionary and declare the content type.
4. **Pass a callable** — A route needs the function itself. Django supplies the request later when a client visits the page.
5. **Start the server** — Forward the terminal arguments so the management command sees runserver. This configuration is only for local learning.

**Independent rebuild**  Complete the missing parts of `manage.py`. Create a second view for a single sailing. Move each view to a separate module.

#### 16 · Flask · Intermediate

Expose a small route that returns available seats, including a clear response for invalid input.

1. **Application name** — Flask uses the module name to locate application resources. Use the standard Python module variable.
2. **Read-only route** — Reading a count does not change it. Register a GET endpoint for browser navigation.
3. **Parse query values** — Use the URL arguments collection for /seats?aboard=3. The type converter requests an integer.
4. **Reject impossible counts** — A negative count is a client input error. Return a client error status along with the explanation.
5. **Compute free seats** — Occupied seats consume capacity. Return the remaining places as a JSON number.

**Independent rebuild**  Complete the missing parts of `app.py`. Add a second route that accepts a party and returns a boarding decision.

#### 17 · FastAPI · Advanced

Build a typed request model, validate values, return a predictable schema and inspect the local API in /docs.

1. **Declare a schema** — Inherit from the validation model so field annotations define the expected JSON shape.
2. **Constrain a value** — A valid party is a positive integer. Configure the greater-than constraint with zero as its lower boundary.
3. **Response contract** — The service returns fits rather than party. Use the output model for the returned object.
4. **Bind the body** — The handler needs a structured item with a party attribute. Type the parameter with the input model.
5. **Include capacity** — Accept a party of exactly eight when the boat is empty. Inspect the Boolean in the response.

**Independent rebuild**  Complete the missing parts of `main.py`. Add an endpoint that returns the ferry capacity and write a client test for zero passengers.

#### 18 · PyTorch · Advanced

Train a one-input regression model and predict demand for a later hour. Inspect tensor dimensions and gradients.

1. **Shape a batch** — Five training observations each have one input feature. Put examples on the first axis.
2. **Configure a layer** — Linear expects the feature count before the output count. One scalar should predict one scalar.
3. **Reset accumulated gradients** — Gradients accumulate across backward passes. Clear the previous values at the start of each iteration.
4. **Reduce the loss** — Average the squared differences so a larger batch does not multiply the gradient scale.
5. **Reverse differentiation** — Backpropagation computes derivatives. The optimizer reads them to update each parameter. Detaching creates no gradients.

**Independent rebuild**  Complete the missing parts of `demand.py`. Measure the effect of a smaller learning rate on the final loss.

#### 19 · TensorFlow and Keras · Advanced

Train a small Keras model for a single continuous output, then make a prediction for one unseen example.

1. **Rows and columns** — The model expects one measurement per row. Reshape the six numbers into six separate examples.
2. **Output dimension** — A scalar target calls for a single output unit. Several units would create separate predictions per sample.
3. **Choose a loss** — Mean squared error penalizes continuous deviations. Accuracy is a classification metric here.
4. **Train the parameters** — Fitting performs optimization over epochs. Evaluation only measures the current model.
5. **Inference mode** — Set training mode off when predicting. This matters as soon as the network contains dropout or normalization layers.

**Independent rebuild**  Complete the missing parts of `training.py`. Hold out the final two rows and report absolute errors.

#### 20 · Matplotlib · Intermediate

Plot hourly solar generation against demand, label the units and save a legible comparison.

1. **Figure and axes** — Request both a figure and one plotting area. The figure owns the file and the axes own plotted data.
2. **Time on an axis** — Ordered hours work well as connected points. A pie chart describes part-to-whole relationships.
3. **Label the input** — Label the horizontal axis with the observation hour. Keep the vertical axis for power.
4. **Show the series key** — Display the labels from each line in a legend. Clearing would erase the observations.
5. **Export a chart** — Use an image extension recognized by the renderer. Use CSV separately for raw numbers.

**Independent rebuild**  Complete the missing parts of `trend.py`. Shade the hours when generation is lower than consumption.

#### 21 · Plotly · Intermediate

Build a portable interactive chart with hover labels and a selectable time interval.

1. **Use a container** — A figure owns the chart layout and its data traces. Create it before adding a trace.
2. **Attach data** — A trace holds x and y arrays. Shapes describe annotations such as reference lines.
3. **Make points visible** — Show markers for observations and lines between successive hours. Text mode needs separate labels.
4. **Inspect a tooltip** — The second placeholder should display measured power. The first already reports the hour.
5. **Offline export** — Write self-contained HTML so dragging and hovering still work without a Python process.

**Independent rebuild**  Complete the missing parts of `interactive.py`. Add a second trace for predicted output and label the forecast interval.

#### 22 · pytest · Intermediate

Turn a booking bug into repeatable tests. Parameterize boundaries and isolate files with a temporary directory.

1. **Reuse a test** — A parameterized test runs once for each pair. The mark must supply values rather than skip execution.
2. **Define the boundary** — Eight fits exactly. A correct assertion should reveal a strict inequality bug.
3. **Let pytest discover it** — Use the normal test_ prefix for functions in a test module. Discovery happens before assertions run.
4. **Expect an exception** — Negative input raises ValueError. A warning is a separate mechanism and does not catch that exception.
5. **Isolate file writes** — The built-in temporary path fixture supplies a separate directory for each test. Use the correct fixture parameter name.

**Independent rebuild**  Complete the missing parts of `test_gate.py`. Run against a broken strict comparison, then restore the passing implementation.

#### 23 · Next.js · Advanced

Create a client component with a booking count and a derived display in the App Router.

1. **Interactive boundary** — A component with state and click handlers runs on the client. Place its directive before the imports.
2. **Stateful values** — Import the React hook that triggers rendering when its value changes. A ref has a different shape and purpose.
3. **Initial state** — The first sailing starts empty. State counts passengers, while the heading derives the remaining capacity.
4. **Disable the full boat** — An HTML disabled property is true when an action cannot run. Stop accepting clicks once all seats are occupied.
5. **Update from prior state** — A functional update receives the previous count. Add one per passenger without storing a second copy of the total.

**Independent rebuild**  Complete the missing parts of `app/page.jsx`. Move static layout into a server component and leave the button interactive.

#### 24 · Express · Intermediate

Expose a local JSON service with routing and input validation.

1. **Create the server** — Call the factory to receive a configured application instance. The imported function itself does not hold these routes.
2. **Decode JSON** — A client submits an application/json payload. Use the middleware that parses an object before the route runs.
3. **Route an action** — Match the POST method sent by the booking form. Other methods may share the same URL for different operations.
4. **Extract the field** — Read the parsed request body. Route parameters are values captured by patterns in the path.
5. **Reject invalid input** — A client input error needs an appropriate status. Return immediately so the success handler cannot send a second response.

**Independent rebuild**  Complete the missing parts of `server.mjs`. Add a JSON client and verify that a missing value returns a client error.

#### 25 · Vue · Intermediate

Use reactive state, a computed value and a click handler to run a ticket counter.

1. **Store state** — Use a mutable reference for the number aboard. A computed expression is better for data derived from that count.
2. **Read a ref** — JavaScript reads a ref through its value property. The template automatically unwraps it for display.
3. **Mutate deliberately** — Boarding increases the number of passengers by one. Change the source state and let the computed value update.
4. **Bind a property** — The colon evaluates a JavaScript expression for the disabled property. Only zero remaining seats should disable the button.
5. **Listen to an event** — A standard button emits click for pointer and keyboard activation. Attach the function to that event.

**Independent rebuild**  Complete the missing parts of `src/App.vue`. Add an undo button and prevent the count from going negative.

#### 26 · D3.js · Advanced

Bind route data to SVG rectangles and use scales to convert values into screen coordinates.

1. **Scale a measurement** — A quantitative scale maps numbers in a domain to a continuous range. A band scale is designed for categories.
2. **Create an SVG root** — Rectangles require the SVG namespace. Start with the element that provides a vector drawing surface.
3. **Join multiple observations** — Bind the array as separate rows before join. A single datum would assign one object to each existing node.
4. **Separate rows** — Use the second callback argument, the index. A 24-unit bar and an 8-unit gap require 32 units between starts.
5. **Convert units** — The data is measured in people. Use the scale to produce a width in drawing units. Eight should occupy 240 units.

**Independent rebuild**  Complete the missing parts of `bars.mjs`. Add a keyed update so routes keep their identity when the data changes order.

#### 27 · Browser APIs · Intermediate

Remember a selected stop in local storage and restore it on reload. Observe input events and update text safely.

1. **Find a control** — A CSS selector starting with a hash identifies an ID. Use the method that expects CSS rather than a raw identifier.
2. **Read a stored value** — Read the value under the same key on each visit. A missing key falls back to Bay through nullish coalescing.
3. **Display text** — Use a plain-text DOM property to show the exact text that was entered. The output here is a name, not a numeric input.
4. **Persist a change** — Write the current field value with its key. Reading an item again would leave the previous selection stored.
5. **Observe edits** — Listen for changes while the person types. A load event describes a different moment in the page lifecycle.

**Independent rebuild**  Complete the missing parts of `index.html`. Handle a browser where storage is unavailable by keeping the selection in memory.

#### 28 · .NET · Intermediate

Read a JSON departure record into a typed object and display a formatted local report.

1. **Import the serializer** — Use the namespace that contains the built-in JSON serializer. A using directive puts its types in scope.
2. **Read one document** — The parser accepts the entire JSON document as a string. A line-based call returns an array.
3. **Choose a direction** — Convert text into a typed Trip record. Serialization would convert an object back into JSON.
4. **Guard missing values** — JSON can represent null. Stop only when the parser did not return a record. The rest of the code can then access its properties.
5. **Derive a report** — Interpolate the difference between capacity and passengers. Deriving this from the record avoids inconsistent copies.

**Independent rebuild**  Complete the missing parts of `Program.cs`. Read several records and report the first invalid row.

#### 29 · ASP.NET Core · Advanced

Expose a typed minimal HTTP endpoint in C# and return a result with a deliberate status.

1. **Start configuration** — A builder collects configuration before the application is created. Select the builder factory on WebApplication.
2. **Build the pipeline** — Construct the app after configuring services. Route mapping operates on this result.
3. **Map a request** — Use GET for this read-only value. The route pattern binds the integer segment to aboard.
4. **Validate bounds** — A count outside the range zero through eight should return a client error instead of a success.
5. **Listen locally** — After declaring routes, start the host and keep it running to accept requests.

**Independent rebuild**  Complete the missing parts of `Program.cs`. Add a POST route for a group booking and validate the request body.

#### 30 · LINQ · Intermediate

Turn a list of bookings into totals for each port. Filter, group, project and order the output.

1. **Filter records** — Keep the original tuples whose second item is positive. Projecting the test would return a sequence of Booleans.
2. **Create groups** — Collect bookings with the same port. Ordering tuples alone does not produce one group per key.
3. **Preserve a label** — Each grouping exposes the common value used to build it. Read that value to label the output.
4. **Aggregate passengers** — Add every party in a group. Bay has two parties with a combined size of five.
5. **Sort the report** — Display the busiest port first using the projected People property. Iteration evaluates the query.

**Independent rebuild**  Complete the missing parts of `Program.cs`. Add a second sort key to break ties alphabetically.

#### 31 · Entity Framework Core · Advanced

Map a booking class to a local SQLite file. Save one row and query persisted values with LINQ.

1. **Initialize a sample** — Use the creation helper for a new disposable demo database. Checking connectivity alone does not create missing tables.
2. **Track a new entity** — Mark the new Ticket for insertion. The context tracks its state until a save.
3. **Persist changes** — Flush pending operations before running the aggregate against the database.
4. **Define the context** — Inherit the base class that supplies tracking, database access and typed sets.
5. **Select a provider** — Configure the SQLite provider installed by the project. A local filename is the data source.

**Independent rebuild**  Complete the missing parts of `Program.cs`. Introduce a migration for a route code and inspect its SQL before applying it to a disposable database.

#### 32 · Spring Boot · Advanced

Start a Java REST application with a query parameter and a JSON response.

1. **Start auto-configuration** — Mark the application entry point so Spring discovers components and configures a web service.
2. **Publish a controller** — Register this class as a controller whose return values are sent as response bodies.
3. **Map a URL** — Use a GET handler for /seats?aboard=2. A POST would require a different request method.
4. **Bind a named value** — The integer comes from the aboard query parameter. A request body is a separate source.
5. **Build an immutable response** — Map.of creates a small response map. Subtract occupied seats from the total before encoding.

**Independent rebuild**  Complete the missing parts of `src/main/java/port/App.java`. Add a response for negative inputs and test it with a local request.

#### 33 · Maven · Intermediate

Describe a Java artifact, target a language version and configure a test dependency.

1. **Project metadata** — The model version describes the structure of a POM. Use the conventional 4.0.0 model for this project.
2. **Artifact identity** — Use a short identifier with no spaces. The group, artifact and version identify a build.
3. **Language level** — Configure the source level to match the Java 17 target used by the sample.
4. **Reproducible resolution** — Select the specific JUnit 4 release used by this exercise. A wildcard string is not a published version.
5. **Limit visibility** — Keep the testing framework on the test classpath. The main application has no dependency on test assertions.

**Independent rebuild**  Complete the missing parts of `pom.xml`. Add one failing test and inspect target/surefire-reports after running Maven.

#### 34 · JUnit · Intermediate

Make the exact-fit bug visible in a Java test suite with a separate invalid-input test.

1. **Discover tests** — Import the method annotation that tells JUnit which methods to execute.
2. **Name a valid case** — All eight people fit. Assert that this boundary returns true.
3. **Name an empty case** — Zero uses no seats but is not a valid party. Expect false.
4. **Use the nearest invalid value** — Use one passenger above the allowed maximum. This distinguishes greater-than from greater-than-or-equal errors.
5. **Verify the error type** — The method deliberately throws an argument exception. Supply the class token and a lambda so JUnit can catch it.

**Independent rebuild**  Complete the missing parts of `src/test/java/port/GateTest.java`. Extract the gate into a production class and keep the failing example as a regression test.

#### 35 · Hibernate · Professional

Persist a Java entity inside a transaction using an in-memory H2 database.

1. **Declare an entity** — A mapped class represents a database record. Mark the class with the Jakarta Persistence entity annotation.
2. **Identify a row** — The generated key needs an identifier annotation. A transient field is excluded from persistence.
3. **Register metadata** — Tell the configuration to read annotations from the Java class. A resource lookup expects a path.
4. **Schedule the insert** — Attach the new instance for persistence during the open transaction.
5. **Confirm the write** — Finish the transaction with a commit. A rollback cancels changes even if an ID was allocated.

**Independent rebuild**  Complete the missing parts of `src/main/java/port/App.java`. Add a second ticket and query the combined party size using HQL.

#### 36 · C++ memory management · Advanced

Use RAII and unique ownership to keep a ticket alive while transferring responsibility between functions.

1. **Choose the header** — Include the standard header that declares smart pointers and their factories.
2. **Borrow for a call** — The counting function reads without taking ownership. A const reference accepts the object and supports member access with a dot.
3. **Express exclusive ownership** — Create one owner for the new ticket. A shared pointer cannot be converted into a unique owner here.
4. **Transfer responsibility** — Move the pointer to transfer ownership. The resource will be released automatically when its new owner ends its scope.
5. **Inspect the active owner** — The source unique pointer is empty after the move. Check the destination before reading the ticket.

**Independent rebuild**  Complete the missing parts of `lifetime.cpp`. Explain why a moved-from owner must be checked before being dereferenced.

#### 37 · Modern C++ · Advanced

Combine a vector, a range loop, a lambda and an optional result to find the first suitable sailing.

1. **Represent absence** — The result can contain a single seat count or no match. Use the standard optional wrapper.
2. **Capture a value** — The lambda reads the party size from the surrounding scope. Capture it by value between the brackets.
3. **Test capacity** — Seats equal to the party size are sufficient. Include that boundary.
4. **Return the observation** — The caller asks for the matching available seat count. The party size is merely the filter.
5. **No result** — Return the standard empty optional marker. An empty optional differs from a null pointer.

**Independent rebuild**  Complete the missing parts of `routes.cpp`. Return the route name and its available seats as a pair.

#### 38 · Unreal Engine C++ · Professional

Build a small Unreal actor whose light responds to a booking count. Add the header to a C++ game module, compile and place the actor in a practice level.

1. **Generated metadata** — The generated header must match the filename and appear after the other includes. Unreal Header Tool supplies it during compilation.
2. **Choose an actor** — An actor can be placed in a level and own a root component. A generic object does not provide that scene interface.
3. **Construct a component** — Create a named default light in the constructor. Searching a new actor would not create one.
4. **Expose a command** — A command that changes the scene should be callable from a Blueprint execution pin. It is not a pure calculation.
5. **Apply the gate rule** — Use the accepted capacity boundary when selecting intensity. The ternary expression picks a bright or dark lamp.

**Independent rebuild**  Complete the missing parts of `FerryBeacon.h`. Expose a capacity property and call UpdateGate from a Blueprint button.

#### 39 · C++ performance · Professional

Measure one data transformation with a monotonic clock, preallocate storage and preserve an observable result.

1. **Time a duration** — A steady clock is monotonic. Wall time can move when the system clock changes.
2. **Avoid excess work** — Reserve capacity without constructing elements. Resizing first would add default entries before the loop.
3. **Keep the workload observable** — Append one remainder per iteration. Reading the final size makes the intended workload visible.
4. **Subtract in order** — Elapsed time equals finish minus start. Use two readings of the same clock.
5. **Label the units** — The output suffix means microseconds. Cast the duration to matching units before taking the count.

**Independent rebuild**  Complete the missing parts of `measure.cpp`. Repeat the experiment with and without reserve. Compare several runs before drawing a conclusion.

#### 40 · Go · Intermediate

Build a command-line manifest checker using functions, slices and explicit errors.

1. **Entry point** — A runnable Go command declares the main package and a main function. Other packages provide importable libraries.
2. **Two return values** — A function can return both a number and a failure. The second type must accept a value from errors.New.
3. **Signal success** — Use the zero value of the error interface to indicate no failure. A Boolean is a different type.
4. **Read a slice** — Range returns an index first and the value second. Ignore the index with the blank identifier and capture the passenger count.
5. **Handle errors** — Print an error when it is non-nil and skip that calculation. Valid results then fall through to the remaining-seat display.

**Independent rebuild**  Complete the missing parts of `main.go`. Add a duplicate booking check using a map, then write a table-driven test.

#### 41 · Rust · Advanced

Use a borrowed slice, pattern matching and a Result to validate booking counts without copying the entire manifest.

1. **Describe outcomes** — Use a type with both a success payload and a reason for failure. Option represents absence without a reason.
2. **Reject invalid values** — Return the error variant before subtracting a larger unsigned number. The successful variant holds a count.
3. **Borrow a sequence** — A borrowed slice can inspect an array or vector without owning it. The loop then reads individual referenced values.
4. **Handle both variants** — Pattern matching selects a branch based on the result variant and binds the contained value.
5. **Create the borrow** — Pass a reference to the array. It can coerce to the shared slice expected by report.

**Independent rebuild**  Complete the missing parts of `main.rs`. Return a custom error enum that distinguishes invalid capacity from an empty group.

#### 42 · Kotlin · Intermediate

Compute remaining places using a data class and handle missing or invalid input without throwing.

1. **Define a property** — A data class constructor declares a read-only property with val. It stores the capacity on the object.
2. **Represent missing data** — A nullable integer can represent invalid input without mistaking it for zero places remaining.
3. **Parse input** — Choose the conversion that yields null for a question mark. The Elvis operator then returns early.
4. **Include both ends** — A closed range includes an empty boat and an exactly full one. An exclusive upper end would reject the full boat.
5. **Choose a fallback** — Use the Elvis operator to supply text when the function returns null. A non-null assertion would remove this recovery path.

**Independent rebuild**  Complete the missing parts of `Main.kt`. Add a list of possible sailings and use firstOrNull to find a match.

#### 43 · Swift · Intermediate

Validate text with optional binding and use a struct to group the capacity and its behavior.

1. **Store capacity** — A stored constant property belongs to each Trip. Declare a value, not a method.
2. **Use an optional** — The result can be a number or nil. An optional lets the caller distinguish invalid input from zero free seats.
3. **Bind a parsed integer** — Integer conversion of a string can fail. Bind a successful conversion in the guard before checking numeric limits.
4. **Accept a full boat** — When occupied seats equal capacity the valid answer is zero. Include the upper boundary.
5. **Unwrap safely** — Optional binding gives the successful value a local name and sends missing results to the else block.

**Independent rebuild**  Complete the missing parts of `main.swift`. Add an initializer that refuses negative capacity and a test for the full ferry.

#### 44 · Dart · Intermediate

Parse a list of passenger counts with sound null safety and named constructor parameters.

1. **One assignment** — Each instance has its own capacity assigned in the constructor. Use a field that can be assigned once.
2. **Named argument** — Require a seat count in the named parameter list so every Trip starts with capacity.
3. **Parse a number** — Use the integer conversion that returns null on malformed input. The next guard can handle it.
4. **Promote after a guard** — After null and invalid values return early, the remaining n is an integer. Reject only counts exceeding capacity.
5. **Coalesce missing results** — Provide fallback text only for null. The number zero must remain visible.

**Independent rebuild**  Complete the missing parts of `main.dart`. Turn the output into a stream of arriving groups and report valid counts only.

#### 45 · PHP · Intermediate

Build a strict PHP manifest report and encode its result as JSON for another service.

1. **Scalar types** — Choose strict scalar checking for calls from this file. Incorrect argument types should not silently become integer counts.
2. **Nullable return** — The question mark allows an integer or null. Invalid counts need a distinct result.
3. **Preserve meaning** — Zero means the ferry is full. Use null for an impossible passenger count so a client can tell the outcomes apart.
4. **Build a list** — Assign through an empty bracket pair to append a new result for each iteration.
5. **Send JSON** — Encoding converts a PHP array to JSON text. The inverse operation consumes an existing JSON string.

**Independent rebuild**  Complete the missing parts of `index.php`. Read a CSV file and report invalid identifiers separately.


## Signal Lab · Practical guide

**Seven courses · 700 lessons · 22 hands-on challenges**

Choose **Courses → Signal Lab** for a visual introduction or **Courses → Hardware & networks** for the coding lessons. The tabs let you start anywhere. Try two tasks at each station and eight extra Modbus challenges. Select **Check setup** to earn 10 XP on the first successful attempt. Reset restores the starting settings. Completion is saved, while switch positions are temporary.

## First project · From a sensor to a screen

Imagine a site that needs a temperature display. A sensor can send bytes to a nearby board over I²C. Firmware can decode those bytes and expose the result as a Modbus register. A Raspberry Pi can act as the client on an RS-485 link and present the reading over a network. Arduino and STM32 are two possible controller choices.

Each tab models a separate part of that system with its own example values. No wiring, device connection or live network is required. The app does not flash firmware or emulate a full processor. The board examples illustrate where a tested calculation fits. A real board needs a suitable SDK, board configuration and hardware validation.

## How to use the lessons

1. Predict the example result. Follow the highlighted code before running it.
2. In Practice change the selected input. Predict the new value and compare it with the result.
3. In Mission build the requested function. Use Compare test cases to check its behavior on normal inputs and boundaries.
4. Test the final coding project in module 10. Use Signal Lab to explain a failure to someone else.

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

## Microgrid lab · Modbus modules 7–10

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

In the Microgrid snapshot mission write a Python function that accepts the raw PV, PCS, grid and SOC words and the age of the oldest sample. Validate the readings, decode the two signed powers and return the local load and charge percentage as a list. Test the empty, stale and missing cases. Compare a raw word of 65535 in the PV and PCS fields.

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


Start with what people need to do, where the code will run and what the team already maintains. Choose the simplest approach that meets those needs. Measure real workloads before assuming speed is the deciding factor.

In ByteQuest, open **Courses → Which language?** to compare two tools. Open **Challenges** to make the decisions before reading the worked examples below. Each correct decision earns 10 XP once.

## Field guide

### Python · Language

**Explore messy data**

**Strength** — Short scripts and libraries such as pandas let you inspect, clean and plot records as you learn what they contain.

**Limitation** — A loop that handles every item in Python can become slow on large inputs. Measure it first, then try a library operation that processes a whole column at once.

**In practice** — A solar analyst gets different spreadsheets from each installer. A Python script standardizes the column names before comparing sites.

Try **Python → 27. Split and join**. How would you separate a row of readings into fields before checking them?

[Read the Python documentation](https://docs.python.org/3/tutorial/appetite.html)

### JavaScript · Language

**React to a browser event**

**Strength** — A browser can run a short script that reads a form, changes the page or reacts to a click. You can start without a build step.

**Limitation** — Unexpected values can slip through until a user triggers a particular action. Convert form text to numbers deliberately and test empty inputs.

**In practice** — A booking form recalculates the total as a family changes the number of tickets. The server checks the price again when the order arrives.

Try **Frontend → 19. DOM · Numeric preview**. What happens when a visitor clears the number field?

[Read the JavaScript documentation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript)

### HTML · Markup language

**Describe the meaning of a page**

**Strength** — Headings, links, forms and buttons tell browsers and assistive tools what each part of a page does. Many controls already work with a keyboard.

**Limitation** — Markup alone cannot compute a changing fare or query a booking database. Keep the structure in HTML and use code for those operations.

**In practice** — A museum opens ticket sales with a labeled form and a real submit button. Visitors can send the form even when scripts fail to load.

Try **HTML → 10. Labels and fields**. Which label belongs to which input, and how can a visitor tell?

[Read the HTML documentation](https://developer.mozilla.org/en-US/docs/Web/HTML)

### CSS · Style sheet language

**Adapt a layout to the screen**

**Strength** — One set of rules can change spacing, layout and contrast across many pages. Grid and Flexbox let the browser place items using the available space.

**Limitation** — Several rules can target the same item. A more specific rule can hide a later change. Inspect the winning style before adding another override.

**In practice** — A transit board wraps route cards on small phones while the HTML and the route data stay the same.

Try **CSS → 25. Wrap flex items**. Which rule lets an extra card move to a new row?

[Read the CSS documentation](https://developer.mozilla.org/en-US/docs/Web/CSS)

### SQL · Query language

**Ask a database a question**

**Strength** — Describe the rows you want and how to group them. The database can filter and summarize stored records before sending a small result to the app.

**Limitation** — Joining two tables can repeat rows and inflate totals. Check what one result row represents and test a customer with several bookings.

**In practice** — A ticket office asks for one total per route. The database returns a short report instead of shipping every sale to a browser.

Try **SQL → 9. Group by category**. What should each result row represent? Which field defines the group?

[Read the SQL documentation](https://www.postgresql.org/docs/current/tutorial-agg.html)

### TypeScript · Language

**Keep a shared data format consistent**

**Strength** — TypeScript checks how values are used before the code runs. A renamed field can point developers to the screens that still use its old name.

**Limitation** — Type declarations disappear when the code becomes JavaScript. A server can still send invalid data. Check unfamiliar values where they enter the app.

**In practice** — Three teams share a passenger record. A checked type helps them update the interface together when a field becomes optional.

Try **TypeScript → 20. Validate unknown inputs**. What check turns an unknown response into a value you can use?

[Read the TypeScript documentation](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)

### C# · Language

**Extend a .NET application**

**Strength** — C# offers checked types, reusable classes and access to .NET libraries. A team can share existing rules between a desktop tool and a service.

**Limitation** — For a host that only accepts native C++ modules, a C# component would need a compatible runtime and a bridge. Check what the host supports.

**In practice** — A workshop maintains a .NET stock system. A new desktop scanner can reuse its C# rules for accepting a batch.

Try **C# → 11. Write a static method**. Which rule would you put in a method shared by two screens?

[Read the C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview)

### C++ · Language

**Work inside a native game engine**

**Strength** — C++ can work directly with Unreal engine classes and native libraries. It gives you control over when data is allocated and copied.

**Limitation** — Object lifetimes require care. Keeping a pointer after its object is gone can crash a game. Prefer engine ownership rules and standard containers.

**In practice** — A game team adds a moving platform to its existing Unreal module. The frame update uses engine objects already available in C++.

Try **C++ → 9. Range-based for**. Which values must you visit on every update? What could you compute only once?

[Read the C++ documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine/programming-with-cplusplus-in-unreal-engine)

### Java · Language

**Extend a JVM service**

**Strength** — Java code can use established libraries on the Java Virtual Machine, or JVM. Checked method signatures help a team change a large service in smaller pieces.

**Limitation** — A JVM application needs a compatible runtime, bundled or installed. For a tiny utility launched thousands of times, measure startup and memory as well as calculation time.

**In practice** — A rail company already runs a Java pricing service. Adding a new fare rule there keeps it beside the other rules and their tests.

Try **Java → 20. Tiered pricing**. Where does one fare tier end and the next begin? Try the exact boundary.

[Read the Java documentation](https://dev.java/learn/getting-started/)

### Rust · Language

**Control memory in a native component**

**Strength** — Ownership rules check many invalid uses of memory before the program runs. A function can borrow a large buffer without taking it away from its owner.

**Limitation** — Shared data can take more planning. A design that gives several parts permission to change the same value may need to be reorganized before the compiler accepts it.

**In practice** — A camera app passes a large picture to a decoder. Borrowing lets the decoder read the bytes while the caller keeps the picture for later.

Try **Rust → 17. Borrow without taking**. Which name owns the original data? Which function only needs to read it?

[Read the Rust documentation](https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html)

### Go · Language

**Coordinate network services**

**Strength** — Lightweight tasks called goroutines let a service wait on many operations. A simple Go program can often ship as a single executable for a specific platform.

**Limitation** — Concurrent tasks need limits and a way to stop. Starting work for every request without a bound can exhaust resources if a partner service slows down.

**In practice** — A shipping dashboard requests arrivals from several ports. A Go service limits how many requests run together and sets deadlines for late replies.

Try **Go → 30. Project · Dispatch queue**. Which queued requests should wait once the available capacity is full?

[Read the Go documentation](https://go.dev/doc/effective_go)

### Lua · Language

**Give a game editable rules**

**Strength** — A host application can embed a small Lua interpreter and expose a few functions. Designers can adjust rewards without rebuilding the engine.

**Limitation** — A script only has the tools its host makes available. If the game exposes a score but no renderer, Lua cannot add a rendering feature through that interface.

**In practice** — A designer updates the reward for a rare item. The engine sends the pickup event and the Lua script looks up the points.

Try **Lua → 29. Look up an event reward**. What should happen when the engine sends an item that has no entry?

[Read the Lua documentation](https://www.lua.org/about.html)

### Ruby · Language

**Change product rules quickly**

**Strength** — Ruby blocks and collections can express a filter or transformation in a few lines. A team using Rails can place a new rule beside its existing web application.

**Limitation** — A missing method or unexpected field can surface only when that path runs. Exercise unusual records and empty collections in tests.

**In practice** — A membership site changes its loyalty rules each month. A Ruby method filters eligible purchases and sums their points.

Try **Ruby → 29. Combine a filter and a sum**. What happens to the total if no purchase qualifies?

[Read the Ruby documentation](https://www.ruby-lang.org/en/about/)

### PHP · Language

**Handle a web form on the server**

**Strength** — PHP can read a request, validate its fields and produce HTML or JSON. It fits sites already served by a PHP host.

**Limitation** — In a typical request-based setup a local variable disappears when the response ends. Store bookings in a database and use a separate worker for lengthy jobs.

**In practice** — An event site sends a form to a PHP handler. It checks the seat count, writes the booking and sends a confirmation.

Try **PHP → 30. Project · Event registration**. Which missing or blank fields should prevent a successful response?

[Read the PHP documentation](https://www.php.net/manual/en/install.general.php)

### React · JavaScript library

**Keep related screens in sync**

**Strength** — Components describe the interface for the current data. Two views can share a single selected passenger instead of copying that value into each control.

**Limitation** — A component tree and its dependencies add work for a mostly static page. Start with HTML and a small script when only one button changes.

**In practice** — A seat picker updates the selected seat, the price and a summary together whenever a passenger changes seats.

Try **React → 7. Remember state**. Which value should be remembered and which could be calculated from it?

[Read the React documentation](https://react.dev/learn/thinking-in-react)

### Node.js · JavaScript runtime

**Connect services while waiting for data**

**Strength** — Node.js can handle other requests while one waits for a file or a network response. A JavaScript team can reuse validation code from its web app.

**Limitation** — Long calculations on the main event loop delay other requests. Move heavy work into a worker or separate process and keep the request handler short.

**In practice** — A dispatch service fetches arrivals and dock availability at the same time, then combines the two replies.

Try **Node.js → 25. Concurrent work**. Which operations can start together and which need a previous result?

[Read the Node.js documentation](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)

### Three.js · JavaScript library

**Show an interactive 3D scene**

**Strength** — Three.js provides scenes, cameras and meshes for real-time graphics in a browser. Visitors can explore a model without installing a 3D editor.

**Limitation** — Large textures and complex shapes can strain a phone. Test on the weakest target device and simplify the model when needed.

**In practice** — A furniture shop lets customers rotate a chair on its product page. The shop prepares lighter versions of the chair for phones.

Try **Three.js → 9. Polygonal globe**. How much detail can you remove while keeping the shape recognizable?

[Read the Three.js documentation](https://threejs.org/manual/pages/creating-a-scene)

### Blender Python · Python API

**Create many editable 3D assets**

**Strength** — Blender exposes scene and object tools to Python. A script can place repeated objects consistently and leave an editable scene for an artist.

**Limitation** — Scripts depend on Blender and its data model. A customer’s browser needs an exported asset and a viewer to explore it directly.

**In practice** — A studio places hundreds of posts along a pier. Changing the spacing in a script rebuilds the layout before export.

Try **Blender Python → 22. Repeated posts**. Which part is repeated and which coordinate changes each time?

[Read the Blender Python documentation](https://docs.blender.org/api/current/)

### pvlib · Python library

**Model solar production**

**Strength** — pvlib supplies calculations for sunlight and solar equipment. An analyst can compare assumptions about panel orientation and weather using the same model.

**Limitation** — A modeled value is an estimate. A wrong time zone, mismatched units or poor weather data can produce a convincing but misleading result. Compare estimates with readings.

**In practice** — A solar team tries two panel directions and compares their modeled output with a meter log from the site.

Try **Solar Energy · pvlib → 18. Azimuth sensitivity**. Which site and weather inputs should stay fixed when comparing two directions?

[Read the pvlib documentation](https://pvlib-python.readthedocs.io/en/stable/)

## Worked project decisions

These are fictional briefs modeled on real development work. Each answer depends on the stated constraints. Other approaches may work if those constraints change.

### Clean a fleet report · Data

**First job** — A dispatcher sends you three spreadsheets. The headings vary by depot. An analyst already uses pandas and needs to inspect the bad rows today.

**Python** — Read the files into tables and normalize the headings with the analyst. Record the cleanup steps so the next import is repeatable.

Other approaches

- **SQL** — A database could combine clean tables, but loading three inconsistent spreadsheet formats still needs an import step.
- **Go** — A compiled importer could be useful later. Right now the analyst would have to request another build for each new format.

**Changed requirement** — The clean rows now live in one database. Every morning the office wants just one total per depot. Only those totals should cross the network.

**SQL** — Group by depot where the rows are stored. The network carries one small result per depot.

Other approaches

- **Python** — Downloading the full table to group it in Python moves precisely the data the office wants to keep on the server.
- **JavaScript** — A browser chart can display the final totals. Grouping raw sales in the browser sends all those rows to each visitor.

### Live ticket prices · Web

**First job** — An existing page needs one new interaction. Update the estimate as the visitor types, even while offline. The team wants no extra library or build step.

**JavaScript** — Listen for changes and recalculate in the browser. The local estimate can update without a network round trip.

Other approaches

- **PHP** — A server handler can verify the final price, but the live estimate has to keep working without a connection.
- **React** — A component could handle this, but the page would gain a dependency for a single field.

**Changed requirement** — The estimate works. The existing server runs PHP. Which tool should calculate the official price from the submitted quantity and the current price list?

**PHP** — Recalculate in the server handler using the stored price. The browser estimate is only a convenience for the visitor.

Other approaches

- **JavaScript** — The visitor can edit a browser value. The server still needs to calculate the amount it will accept.
- **CSS** — Styles can emphasize a price. They cannot look up the official price list on the server.

### Museum sign-up · Web

**First job** — Visitors must be able to read the event description, label a name field and submit a form using a keyboard with scripts disabled.

**HTML** — A genuine label, input and submit button provide meaning and built-in behavior. Try the form with Tab and Enter.

Other approaches

- **React** — Depending on client-side rendering would leave visitors with scripts disabled waiting for content. Start with the document itself.
- **CSS** — A styled rectangle may look clickable. Styling alone gives it no form submission behavior.

**Changed requirement** — The form works. Its controls now spill off narrow screens. Fix the layout while preserving the same control names and reading order.

**CSS** — Let the controls wrap at narrow widths. A visual adjustment can leave the document order intact.

Other approaches

- **HTML** — Duplicating the form for each screen width creates two sets of fields to maintain.
- **JavaScript** — A resize handler could move elements, but a layout rule covers the available width without extra event code.

### Route cards · Web

**First job** — A list of route cards is already readable in the right order. Fit as many as possible across each screen without measuring it in a script.

**CSS** — Use wrapping or a flexible grid. The browser can calculate the available space as the window changes.

Other approaches

- **JavaScript** — Measuring each card on resize adds work and is exactly the script the brief rules out.
- **HTML** — The document defines the cards. Adding hard-coded line breaks assumes one screen width.

**Changed requirement** — On the same page, riders now need to filter the cards by words they type. The data is already in the browser and no framework is installed.

**JavaScript** — Read the query on each input event and compare it with the card text. Keep layout in the style sheet.

Other approaches

- **CSS** — A selector can react to an existing class but cannot generally perform an arbitrary typed substring search over card text.
- **Node.js** — Sending each keystroke to a service adds network delay for data the device already holds.

### Find a double count · Data

**First job** — A database report counts one booking twice when two passengers share it. You have permission to edit the query, and the dashboard must receive one row per booking.

**SQL** — Check the relationship between bookings and passengers. Aggregate the passenger rows by booking before joining the result.

Other approaches

- **React** — Hiding repeated cards would mask a faulty result. Other clients would still receive duplicate bookings.
- **Python** — Deduplicating after a download still violates the one-row-per-booking requirement at the database boundary.

**Changed requirement** — The report is correct. Now an analyst wants to combine the exported results with an irregular weather file and explore a forecast using scikit-learn.

**Python** — Use Python to reconcile dates and feed the cleaned table to the requested library. Keep the booking aggregation in SQL.

Other approaches

- **SQL** — The query is useful for extracting the records. It does not run this analyst’s Python model on its own.
- **HTML** — An HTML table could publish the results once the analyst has computed them.

### Changing a shared record · Web

**First job** — Four teams use the same passenger record. They want a build to flag every typed screen still reading a field that has just been renamed.

**TypeScript** — Share a record type and run a type check during the build. Old property names become errors before a visitor loads the page.

Other approaches

- **JavaScript** — Plain unchecked JavaScript may read a missing field as undefined. Tests would have to exercise each affected screen.
- **React** — Components organize the views but do not by themselves enforce field names across a project.

**Changed requirement** — A partner sends a record from outside the project. The receiving code is TypeScript. What protects the app when the partner sends a string instead of a number?

**TypeScript** — Use a runtime check in the receiving function before treating the unknown value as a number. A type annotation alone would disappear during compilation.

Other approaches

- **CSS** — Hiding a broken number still leaves a bad value in the calculation.
- **SQL** — A database constraint could reject a later write. This screen needs to check the value before it reaches storage.

### Warehouse scanner · Services

**First job** — A warehouse wants its new desktop scanner to call a tested .NET inventory library directly. The current support team maintains C#.

**C#** — Reference the existing library in the new .NET program. The scanner and the inventory system can use the same acceptance rules.

Other approaches

- **Java** — A JVM client would need another integration boundary to call the existing .NET code.
- **C++** — A native rewrite would duplicate the tested rules or require an interop layer the team would have to maintain.

**Changed requirement** — The scanner saves readings. The office now wants one count per day from six million stored records. Only the counts should leave the database.

**SQL** — Group the stored records by date. The scanner can display the small summary without fetching millions of rows.

Other approaches

- **C#** — Looping over all rows in the desktop client would transfer every reading. Call a grouped database query instead.
- **Ruby** — A reporting script on a separate computer would face the same data transfer problem if it pulled the full table.

### A moving platform · Games

**First job** — An Unreal game needs a custom platform component. It must live inside the existing native engine module and use its C++ interfaces directly.

**C++** — Implement the component beside the existing engine code. Profile the update and follow engine rules for object lifetimes.

Other approaches

- **Lua** — Lua could control a rule if the game exposed it, but this project has no scripting interface for the new component.
- **C#** — The project would need a compatible integration layer before C# could implement the native interface.

**Changed requirement** — The engine team has finished the component. It exposes an embedded Lua hook for scoring. Designers need to change a reward between playtests without rebuilding the component.

**Lua** — Keep motion in the engine. A short script can update the score through the hook the team already provided.

Other approaches

- **C++** — Changing the compiled component for every reward tweak would force the rebuild the designers want to avoid.
- **Three.js** — A browser scene library has no connection to the reward hook in this game.

### Rail fares · Services

**First job** — A station needs a new fare tier. A tested Java service on the JVM already handles ticket changes, receipts and cancellations. Keep the fare rule in one place.

**Java** — Add the tier in the existing service. Its callers now agree on the rule and the old tests can cover the new boundary.

Other approaches

- **Go** — A second pricing service would add network and deployment work for one new condition.
- **JavaScript** — A browser-only rule would leave cancellations and other service callers using a different price.

**Changed requirement** — A field laptop with no JVM needs a separate file-checking command. The support team already distributes self-contained Go tools for this operating system. No new runtime installation is allowed.

**Go** — Build the small checker with the same release process as the other tools. Test the binary on the target architecture.

Other approaches

- **Java** — Bundling a runtime is possible, but it creates an additional packaging path for this small utility.
- **PHP** — A PHP command would require an interpreter that the field machines do not already have.

### Camera thumbnails · Systems

**First job** — A new native image reader must let a decoder inspect a large buffer while the caller keeps it. The team wants the compiler to check ordinary borrowing rules without a garbage collector.

**Rust** — A shared reference lets the decoder read bytes without taking ownership. The compiler checks that the reference stays valid in safe Rust.

Other approaches

- **C++** — A view can avoid a copy, but its lifetime would rely more heavily on the caller and review. The brief asks for compiler-enforced borrowing.
- **Python** — Python is convenient for testing image ideas, but the target calls for a native component with ownership checks.

**Changed requirement** — The reader is working. An analyst needs a one-day experiment comparing image sizes in a notebook using existing NumPy tools. The model changes every hour.

**Python** — Use the notebook to explore measurements quickly. Keep the native decoder for the application that needs it.

Other approaches

- **Rust** — A compiled analysis tool is possible. Rebuilding it repeatedly would bypass the analyst’s existing notebook workflow.
- **SQL** — Querying stored metadata helps with summaries, but this experiment needs the analyst’s NumPy operations on image arrays.

### Port arrival service · Services

**First job** — A new collector must wait on several slow ports at once. The team has a Go deployment pipeline and wants a single binary with bounded parallel work.

**Go** — Use a limited pool of goroutines and give each request a deadline. A delayed port should not create endless new tasks.

Other approaches

- **Node.js** — Node can coordinate these requests too. It would introduce a new packaging path when the team already ships Go binaries.
- **SQL** — A query can analyze saved arrivals. A collector still needs to contact the external services and handle timeouts.

**Changed requirement** — A partner now asks for a small adapter inside its existing Node.js process. It must call the partner’s JavaScript package directly without a separate service.

**Node.js** — Import the package and await its calls inside the existing process. Keep expensive calculations off the event loop.

Other approaches

- **Go** — A Go adapter would cross a process or language boundary for a library already available inside the host.
- **Java** — Starting a JVM would introduce another runtime and a bridge for this small adapter.

### Collectible items · Games

**First job** — A shipped game reads its quest rules through an embedded Lua interpreter. Designers want to add a reward without changing the engine.

**Lua** — Add a table entry and use the existing pickup callback. Define a fallback for items without a reward.

Other approaches

- **C++** — Modifying the native engine would add a build and distribution step for a data change.
- **Ruby** — Ruby could express the rule, but the shipped game cannot load a Ruby script.

**Changed requirement** — A new collectible needs a visual effect the scripting interface cannot create. The engine and all native rendering extensions in this project use C++.

**C++** — Implement the missing engine capability, then offer designers a narrow hook that triggers it.

Other approaches

- **Lua** — Changing the script cannot make an unavailable drawing operation appear. The host must expose that capability first.
- **CSS** — A style sheet controls web presentation. The native game renders through its own engine.

### Membership rewards · Services

**First job** — A Rails team wants to change how loyalty points are calculated. The rule must run inside the existing app and use its tests. The inputs are a few dozen purchases.

**Ruby** — A filter and a sum can express the rule in the existing codebase. Add tests for empty histories and refunds.

Other approaches

- **Rust** — A native extension would need a new build and integration path. No current measurement justifies that cost for a small list.
- **JavaScript** — A browser calculation could show an estimate but would leave the Rails application without an official rule.

**Changed requirement** — The team now needs totals for every member across years of purchases. The database should return one row per member to the Rails app.

**SQL** — Group purchases by member in the database. Ruby can still format the report without loading every purchase object.

Other approaches

- **Ruby** — Loading years of individual purchases into the application would consume memory before the first total appears.
- **React** — Rendering a table helps readers after the aggregation. It does not reduce the data sent from storage.

### Festival registrations · Web

**First job** — A community site runs on a PHP host. Visitors submit a form and expect a confirmation page. No additional server process is available.

**PHP** — Validate the submitted fields and build the response in the existing handler. Save accepted registrations outside the request.

Other approaches

- **Node.js** — A separate JavaScript server would require another process that the host does not offer.
- **HTML** — The form can collect the fields. It cannot carry out the server’s acceptance rule on its own.

**Changed requirement** — Visitors want to see the estimated fee as they type, before sending the form. It must work without another trip to the server.

**JavaScript** — Calculate an estimate in the page. Keep the server check for the official amount.

Other approaches

- **PHP** — A PHP handler would need another request to see each edit. Keep it for submission.
- **SQL** — The browser already has the fee rule for its estimate. A database query on every keystroke would add a network dependency.

### Seat selector · Web

**First job** — A booking panel already uses React. Changing a seat must update the map, fare and boarding summary together. They currently disagree.

**React** — Give the panels one shared selected seat. Derive their displays from it rather than maintaining three separate copies.

Other approaches

- **JavaScript** — Three separate handlers could update each element manually, but one missed update would recreate the current bug.
- **CSS** — A color change can indicate selection. It does not calculate the fare or decide which seat belongs to a passenger.

**Changed requirement** — The public information page only needs a heading, opening times and one link. The page must work without a client script and has no changing state.

**HTML** — Write the information as a document. Visitors can follow the link with no client-side setup.

Other approaches

- **React** — Generating HTML with React is possible, but adding that build and runtime workflow buys little for one static document.
- **Node.js** — A server could generate the page. Its content can already be delivered as a static file.

### Waiting for replies · Services

**First job** — A JavaScript team maintains a server that reads a file and waits on two independent network calls. Use its current runtime and keep serving other visitors while it waits.

**Node.js** — Start independent operations without blocking the event loop. Handle a failed reply and set a deadline for each remote call.

Other approaches

- **React** — React can display results on a screen, but the waiting and file access belong in the service.
- **Go** — Go can coordinate the work too. Migrating a working service would conflict with keeping the current runtime.

**Changed requirement** — A separate team has an existing Python image-processing job. Running a long calculation in the request handler freezes other replies. Which choice reuses the tested job and keeps the handler responsive?

**Python** — Send the work to a separate Python worker and return a job identifier. The separation keeps the request path available.

Other approaches

- **Node.js** — Running the calculation synchronously in the handler still blocks other replies. A Node worker could help but would require porting the existing job.
- **JavaScript** — Moving the heavy job to each visitor’s browser would burden their devices and lose the tested Python workflow.

### Furniture showroom · 3D

**First job** — Shoppers must rotate a chair directly on a web page. The model is ready, and the product site already uses JavaScript.

**Three.js** — Load a web-friendly model and use a scene and camera to present it. Test smooth rotation on a phone.

Other approaches

- **Blender Python** — A Blender script could build the chair, but it cannot run directly on the shopper’s page.
- **CSS** — Rotating a flat product photo cannot reveal the back of the actual model.

**Changed requirement** — The artist needs an editable source scene with 40 variations of the chair. The studio stores its master assets in Blender.

**Blender Python** — Script the repeated changes in Blender. Artists can inspect and edit the generated objects before exporting a smaller web model.

Other approaches

- **Three.js** — An interactive viewer can display variants. It does not directly edit the studio’s native Blender scene.
- **HTML** — A list of product variants describes the catalogue. It cannot generate meshes in the studio’s scene.

### Build a pier · 3D

**First job** — An artist needs 120 evenly spaced posts in an editable Blender file. The spacing may change after review.

**Blender Python** — Generate the posts from a count and spacing value in Blender. Rerun on a clean collection when the layout changes.

Other approaches

- **Three.js** — The browser can draw repeated posts, but the artist needs native objects in an editable Blender file.
- **C++** — A compiled extension could build geometry but adds a build process for a task covered by the scripting API.

**Changed requirement** — The scene is approved. Residents want to explore the pier from a link on their phones. They cannot install an editor.

**Three.js** — Export a simplified model and present it in the browser. Test mesh detail and texture sizes on a phone.

Other approaches

- **Blender Python** — Sending the original project would require compatible desktop software and likely carry unnecessary detail.
- **HTML** — A document can host the scene and provide an accessible description. It does not supply interactive 3D rendering by itself.

### Solar site comparison · Data

**First job** — A team wants estimated output for two panel directions using the same site, equipment and weather. They need a model that understands sunlight on a tilted surface.

**pvlib** — Use the same weather and timestamps for both simulations. Change only orientation, then compare estimates with actual measurements.

Other approaches

- **SQL** — A query can summarize past measurements, but a new orientation needs a physical model and inputs.
- **Three.js** — An accurate-looking model can show panel angles. Appearance alone says nothing about electricity produced.

**Changed requirement** — The equipment is installed. You need the actual daily energy totals from metered interval energy in one database. Exclude estimated production.

**SQL** — Group the measured interval energy by site and local date. Check for missing or repeated readings before trusting the total.

Other approaches

- **pvlib** — A simulation estimates what might have happened. It cannot replace the required meter records.
- **Blender Python** — A scene helps check placement but does not calculate a report from the recorded readings.


# ByteQuest · Course capstones

Each of the original 49 courses has three projects. Open Projects → Browse course capstones or use the course outline. Choose a brief, build your solution, run the client trial and write your handover. You can run the full trial at any time. An accepted handover earns 100 XP once per project. Your portfolio retains the last delivery while you revise your draft. Tests run automatically. The extra test proposal and design notes are self-assessed.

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
