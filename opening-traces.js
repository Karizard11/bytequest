// Worked examples for short excerpts. Match by course and text so a
// reordered lesson never silently inherits the explanation for another line.
const notes = new Map()
function add(course, rows) {
 for(const [sample, trace] of rows)notes.set(course+'\n'+sample,trace)
}
add('html',[
 ['<html lang="en">','The opening tag wraps the page. The value en tells a screen reader to use English pronunciation. Changing it to fr selects French pronunciation and leaves the words as written.'],
 ['<body>','Put a paragraph inside the body to show it on the page. A title inside the head appears on the browser tab.'],
 ['<h2>Evening</h2>','The h2 starts a second-level heading. The slash ends it. Put Evening under a main heading like Schedule so readers can jump to that section.']
])
add('css',[
 ['color: inherit','Imagine a navy panel with a red link. Apply this rule to the link and it takes navy from its parent. A change to the panel colour now reaches the link too.'],
 ['.card','The dot means “look for this class”. A rule for .card reaches both <div class="card"> and <article class="card">. A plain div is left alone.'],
 ['max-width: 100%','A 600 pixel image in a 320 pixel container can shrink to fit. A 120 pixel image can stay small because this sets a ceiling.']
])
add('front',[
 ['panel.classList.toggle("open")','Suppose the panel already has the class card. One click adds open, giving card open. The next click removes open and keeps card. A CSS rule decides how open looks.'],
 ['defer','Imagine a script in the page head looking for a button further down. With defer on an external classic script, the browser reads the whole page before running that script. The button is ready to find.']
])
add('react',[
 ['{count + 1}','If count holds the number 4, the braces ask JavaScript to calculate 4 + 1. The page shows 5 while count still holds 4.'],
 ['<Sign />','A capital letter tells React to look for your component named Sign. If it returns a heading saying Open, that heading appears here. The slash closes the tag.'],
 ['<> <A /> <B /> </>','These empty tags form a fragment. If A makes a heading and B makes a paragraph, both appear together without a new box around them.']
])
add('node',[
 ['process.argv.slice(2)','Run node ferry.js east. The list starts with the program path at position 0 and file path at 1. Starting a new list at position 2 leaves just east.'],
 ['process.exitCode = 1','A command can tell the next program whether it succeeded. On normal exit this code reports 1, signalling failure. A script calling it can stop before publishing a bad report.'],
 ['process.env.PORT ?? "3000"','Look for the PORT setting first. If it contains "4000", keep that. If it is missing, ?? selects "3000". An empty string still counts as present.']
])
add('back',[
 ['201 Created','You send a new booking to the server. It stores booking 42 and replies with status 201. The client can now show a confirmation.'],
 ['GET /trips','GET asks for information. The path /trips names what to fetch. A successful reply might contain a list of two trips, leaving the number of bookings unchanged.'],
 ['404 Not Found','A visitor asks for /trips/99. If the server has trips 1 to 6 only, it can reply 404. The visitor can choose an existing trip.']
])
add('sql',[
 ["'07'","A seat label can start with zero. Store '07' in a text column and the label keeps both characters. Converting it to a number gives 7."],
 ['PRAGMA table_info(pilots)','In SQLite this lists the columns of pilots. Look for the name and type on each row, such as name and TEXT. Even an empty table has a structure you can inspect.']
])
add('db',[
 ['id INTEGER PRIMARY KEY','Pilot 12 changes her surname. A flight refers to her by the unique number 12, so it still points to her after the edit.'],
 ['CREATE TABLE flights','This starts a definition. Finish it with (id INTEGER PRIMARY KEY) to give each flight its own row identifier. The new table starts empty.'],
 ['UNIQUE(code)','Imagine two flights both trying to use code AX7. After the first succeeds, the database rejects the duplicate. AX8 would be a different code.']
])
add('arch',[
 ['quote(trip)','A caller sends the trip details and receives a price. If prices change next month, keep that calculation behind this one operation so different screens get the same result.'],
 ['format(fee)','The price calculator returns 5. A display function can show R5.00 on a receipt and R5 on a map without changing what the customer pays.']
])
add('qa',[
 ['expect(actual).toBe(5)','A ticket costs 2 and a bag costs 3. Calculate the expected total of 5 by hand. If the program returns 4, comparing it with 5 catches the missing coin.'],
 ['fee(10)','Suppose the fee starts at 10 items. At 9 it is free and at 11 it applies. Checking 10 catches a rule written as greater than 10 when it should include 10.']
])
add('cpp',[
 ['int count{};','int stores a whole number. Empty braces here give count the starting value 0. Adding one crate takes it to 1.'],
 ['std::cout << meters;','Read << as sending a value to the output stream. If meters holds 8, the console receives 8. The name meters stays in the code.'],
 ['int value = 0;','Read from right to left across =. Start with zero and store it in a whole-number variable named value. Now even an empty batch has a known starting total.']
])
add('java',[
 ['int credit = 0;','int means a whole number. The = stores zero in credit. If you add 3 later, you know the new amount is 3. The semicolon ends this instruction.'],
 ['int balance = 0;','Inside a method, writing int balance; only declares a name. Give it a value before reading it. Starting at zero means the first deposit of 5 produces 5.']
])
add('ts',[
 ['let n = 2','TypeScript sees the starting number and infers that n holds numbers. Assigning 3 later is fine. Assigning the text "three" gives a type error.'],
 ['tsc --noEmit','The TypeScript compiler checks your project. If a number variable receives text, it reports the file and line. This option skips writing JavaScript files.'],
 ['typeof n === "number"','For 7, typeof gives "number" so the comparison succeeds. For "7" it gives "string". Inside the successful branch TypeScript can treat n as a number.']
])
add('oop',[
 ['a.id == b.id','Imagine two records for parcel 15, one before weighing and one after. Comparing the identifiers gives true even though their weights differ.'],
 ['hold.reserve(n)','With 3 spaces left, ask the hold to reserve 2. It can check space first and leave 1. A second request for 2 can be refused without making space negative.'],
 ['a,b = Hold(),Hold()','Each pair of parentheses creates a separate hold. If both start empty and you put one box in a, b can still be empty.']
])
add('ds',[
 ['pair = (x,y)','If x is 3 and y is 5, the tuple is (3, 5). To change the first position to 8, build a new tuple such as (8, 5).'],
 ['rows[i]','Square brackets look up one position. In a Python list containing red, blue and green, position 0 gives red and position 2 gives green.']
])
add('algo',[
 ['all(x<=y for x,y in pairs)','For 2, 5, 4 compare neighbours. 2 ≤ 5 passes, then 5 ≤ 4 fails. The list is out of order, so a search that assumes sorted input could skip the answer.'],
 ['checks += 1','Start checks at 0 and run this line once per comparison. Three comparisons take it through 1, 2 and 3, giving a count independent of processor speed.'],
 ['bisect_left(rows,key)','With sorted numbers [2, 4, 4, 9], look for 4. The leftmost place to insert it is position 1. For 3 the position is also 1, so check the value there before claiming a match.']
])
add('solid',[
 ['WeekendFee.apply(price)','A weekday rule might leave 10 alone. A weekend rule could add 2. Each accepts the same starting price so the checkout can use either.'],
 ['PriceCalculator','Put the rule for adding a booking fee here. Changing the colour of a receipt should leave the tested calculation alone.'],
 ['Math.max(0, price - discount)','For a price of 5 and a discount of 7, subtraction gives −2. The larger of 0 and −2 is 0, so the final price cannot fall below zero.']
])
add('patterns',[
 ['policy.cost(load)','A load of 4 boxes might cost 8 under a per-box rule or 5 under a flat fee. Choose the rule, then ask it for the cost in the same way.'],
 ['make_quote(config)','A factory is a function that builds something for you. A weekend setting can make it choose a weekend calculator. The caller only needs to know which setting to pass.']
])
add('systems',[
 ['pool.reduce((a, b) => a.load <= b.load ? a : b)','Take workloads 4, 1 and 3. Compare 4 with 1 and keep 1. Compare 1 with 3 and keep 1 again. The chosen worker has the lightest load.'],
 ['completed/seconds','Finish 12 jobs in 3 seconds. Dividing 12 by 3 gives an average of 4 jobs per second. Only count jobs that finished during that interval.'],
 ['pool = pool.filter(worker => worker !== failed)','Suppose A, B and C are available and B fails. The filter keeps each worker different from B. The next assignment chooses between A and C.']
])
add('data',[
 ['power_kw','A reading of 2 could mean 2 watts or 2 kilowatts. The suffix kw marks kilowatts, so 2 here means 2,000 watts.'],
 ['(site,time,value)','Read a row like (Bay, 09:00, 4) as a reading of 4 at Bay at nine. Recording the place and time keeps it distinct from a reading at Hill at nine.']
])
add('regex',[
 ['[A-Z]+','The brackets describe one uppercase letter from A through Z. The plus repeats it at least once. Searching Bay-SEA7 finds B and SEA as separate matches.'],
 ['\\bSEA\\b','Each \\b marks a word boundary. SEA! works because punctuation ends the word. In SEAL the L is another word character, so there is no boundary after A.']
])
add('fp',[
 ['a === b','If a and b point to the same object, this gives true. Creating two separate objects with identical fields still gives false.'],
 ['log.push(x)','Start with a shared empty list. Calling the function twice adds two entries that other code can see. That extra change is called a side effect.'],
 ['add(add(q,a),b)','Read the inner call first. Adding A to an empty queue makes [A]. Adding B to that result makes [A, B]. With a pure add, the original queue stays empty.']
])
add('science',[
 ['a.shape','Imagine a table with 3 rows of 4 readings each. Its shape is (3, 4). Multiply those lengths to get 12 readings in total.'],
 ['a.dtype','A NumPy array has a storage type for its entries. A whole-number type like int32 cannot preserve the half in 2.5. Choose a floating-point type when fractions matter.']
])
add('ml',[
 ['available_at <= forecast_time','At 09:00 you can use the 08:55 reading that arrived at 08:58. A reading that only arrives at 09:05 would give the model information from the future.'],
 ['target="next_hour_kw"','A target is what you want to predict. For a forecast made at 09:00, the later measured power supplies the answer used to check the prediction.'],
 ['features.drop(columns=["actual"])','Features are the clues a model receives. This makes a table without the answer column. Use the returned table for training so the model has to learn from the clues.']
])
add('solar',[
 ['solar_noon','Watch a simulated shadow shorten and then lengthen. The shortest shadow is near the highest point of the sun. Your clock may read 12:30 then.'],
 ['90-zenith','Zenith angle measures from straight overhead. When it is 30 degrees, subtracting it from 90 gives an elevation of 60 degrees above the horizon.'],
 ['elevation > 0','At 8 degrees the sun is above the horizon and the check passes. At −2 degrees it fails. Clouds can still reduce the light during the day.']
])
add('three',[
 ['camera.position.z=5','Imagine a camera at the origin looking down the negative z axis. Moving it to z = 5 puts a cube at the origin five units in front of it.'],
 ['scene.add(mesh)','A mesh combines a shape and its surface. Adding a cube mesh places it in the scene so a camera pointed at it can show it on the next draw.'],
 ['renderer.setSize(w,h)','For a drawing area 800 pixels wide and 400 high, pass 800 then 400. A perspective camera with the same 2 to 1 ratio helps circles stay round.']
])
add('blender',[
 ["scene.unit_settings.system='METRIC'","The dots follow settings inside the scene. Selecting metric changes how measurements are displayed. An existing cube keeps its geometry."],
 ['bpy.context.active_object','Select a cube as the active object. This expression now refers to the cube. With no active object it can give None, so check before editing.'],
 ['bpy.data.objects.get(name)','Set name to "Lamp" to look for that exact object. A missing name gives None, letting you decide whether to create it or show a message.']
])
add('jslibs',[
 ['[...new Set(ids)]','Start with [3, 3, 7]. A Set keeps the first 3 and the 7. The three dots spread those two values into the new array [3, 7].'],
 ['import {groupBy} from "lodash-es"','The braces select a named tool from an installed package. You can use groupBy to collect tickets by route, with one list for East and one for West.'],
 ['uniq([])','The square brackets hold no items. Removing duplicates from this list gives another empty list. This checks the case where nobody has registered.']
])
add('objpy',[
 ['def __init__(self,name):','When you create Parcel("Sam"), Python passes the new parcel as self and "Sam" as name. Inside this method you can store it with self.owner = name.'],
 ['self.owner','Imagine a parcel for Sam and a parcel for Ali. In a method called on the first parcel, self refers to that parcel, so self.owner gives Sam.'],
 ['owner: str = "guest"','The colon marks a type hint. str tells readers you expect text. The equals sign gives the starting text "guest". Python itself does not enforce the hint.']
])
add('objjava',[
 ['this.cents = cents;','Suppose someone passes in 50. The right side reads the incoming 50. The left side stores it in the current wallet so it is still there after the method finishes.']
])
add('objjs',[
 ['this.count','Call blue.tick() as a method. Inside a regular tick method this points to blue. A change to this.count affects the blue counter.'],
 ['counter.tick.bind(counter)','Imagine a button that will call tick later. bind makes a function that remembers which counter to update, even when the button runs it separately.']
])
add('objcs',[
 ['public int Gain {get;set;}','A property lets other code read and write a value. Setting mixer.Gain to 4 uses set. Reading it back uses get. To reject negative values, add a check in the setter.']
])
add('objcpp',[
 ['Gauge(int n):volume(n){}','Build a Gauge with 5. The constructor receives 5 as n. The part after the colon uses that value to initialise volume before the empty body runs.']
])
add('go',[
 ['fmt.Println(loaded + waiting)','With 3 loaded and 2 waiting, + makes 5. Println displays that number and moves to the next line.'],
 ['main.go:4:2','Open main.go, count down to line 4 and look near column 2. If the previous line left a bracket open, the error may only become visible here.']
])
add('lua',[
 ['coins=1','If no local coins is in scope, this sets a global name. Another game script using that same global can accidentally change your score.'],
 ['local coins=0','Start a new count inside a function. Each call starts its own coins at 0, so one round can finish without changing a different round’s score.'],
 ['main.lua:4','Open the file main.lua at line 4. If it says coins + 1, check that coins was given a number in a place this line can see.']
])
add('ruby',[
 ['"Hi #{name}"','If name holds "Sam", Ruby inserts Sam in the gap and produces "Hi Sam". Change name to "Jo" and the same greeting becomes "Hi Jo".'],
 ['NameError','Suppose you stored a value in team and later read teams. Ruby cannot find that second name. Compare the spelling and where you first defined it.']
])
add('php',[
 ['"Hi $name"','The dollar sign starts a variable name. If $name holds "Sam", PHP puts that value inside the double-quoted text to make "Hi Sam".'],
 ['Undefined variable $teams','If you assigned $team and then tried to read $teams, PHP sees two different names. Check the final s and make sure the assignment ran first.']
])
add('game',[
 ['spawn -> move -> reveal','Place the player beside a dark doorway. One step lights the room. The visible change teaches what movement can do before you introduce a harder puzzle.'],
 ['Explore to uncover treasure','Give the player one clue such as a glint behind a rock. If walking over reveals a coin, the player can connect their action to the reward.'],
 ['highlightNearest()','Place two chests three and seven steps away. Light the closer one. Walk past it and watch which chest lights up next.']
])
add('pi',[
 ['device.read()','The dot selects an action on a device. The parentheses call it. A simulated thermometer can return 21 so that the display can be tested without hardware.'],
 ['pins["lamp"]','Imagine a table that pairs lamp with 17. Looking up the word lamp gives 17, so the rest of your simulator can use a helpful name.']
])
add('arduino',[
 ['const int Lamp=3;','In the simulator, the name Lamp stands for pin number 3. const keeps that mapping fixed while the lamp can switch on and off.'],
 ['setup(); loop();','Think of a game starting up. Set the simulated lamp to off once, then repeatedly read the button and update the lamp. Arduino runs setup once and loop repeatedly.'],
 ['prev=readButton();','Store the last reading. A change from released to pressed counts as one new press. Pressed followed by pressed is still the same hold.']
])
add('stm32',[
 ['initClock(); initTimer();','A timer counts ticks supplied by a clock. In a simulation with 1,000 ticks per second, 100 ticks take a tenth of a second. Set the clock first.'],
 ['clock -> timer -> sample','Imagine a clock producing 10 ticks each second. If the timer asks for a reading every 5 ticks, the simulator collects two readings per second.']
])
add('i2c',[
 ['a_release and b_release','Imagine a shared line pulled up by a resistor. When A releases it and B still pulls down, it stays low. It can rise when B also lets go.'],
 ['controller -> target','A controller starts a conversation by sending an address. The matching simulated sensor can acknowledge it and take part in the exchange.'],
 ['scl_low_ms','SCL is the shared clock line. If it goes low at 2 milliseconds and rises at 5, the time spent low is 3 milliseconds.']
])
add('rs485',[
 ['plot(A,B)','Draw time from left to right. Put the two simulated voltages on the same graph. At any instant the vertical gap shows how far apart the readings are.'],
 ['signal / character / message','First read a changing voltage difference as bits. Decoding a group of bits may give one character. A protocol then tells you where a complete message ends.'],
 ['(A+k)-(B+k)','Take A = 3 and B = 1. The difference is 2. Add 4 to both and the difference is still 7 − 5 = 2. This shows why comparing the pair helps reject shared noise.']
])
add('modbus',[
 ['maps[device][point]','First choose the simulated device, such as the inverter. Then look up the measurement, such as power. The battery controller may put that measurement at a different address or use another scale.'],
 ['(table,address)','Think of a shelf and a slot on it. Slot 5 in the input register table can contain a different reading from slot 5 in the holding register table.']
])
add('netplus',[
 ['frame(packet)','Imagine sending a letter through several depots. A local frame gets the packet to the next stop. A router can wrap the packet in a new frame for the next link.'],
 ['client -> service','A browser is a client. It asks a web service for the timetable, and the service returns the data the browser needs to draw the page.'],
 ['same_subnet','With a /24 IPv4 network, 192.0.2.8 and 192.0.2.9 share the first 24 bits. A host can usually reach that neighbour on the local link.']
])
add('linux',[
 ['sam@bay:~$','Read this prompt from left to right. Sam is the user, bay is the computer, and ~ means the home folder. Type the command after the dollar sign.'],
 ['pwd','If you are in Sam’s home folder, typing pwd might print /home/sam. The first slash marks the start of the folder tree.'],
 ['cd ../logs','Start in /home/sam/app. Two dots take you up to /home/sam. Entering logs from there lands in /home/sam/logs if that folder exists.'],
 ['man ls','man opens the manual page for a command. Find -a in the ls manual to see what it changes. In a typical pager press q to leave.'],
 ['cd "Bay Logs"','The quotes keep both words together. The shell passes one folder name, Bay Logs, to the change-directory command.'],
 ['ls -a','A file called .notes normally stays out of a plain listing. The -a option includes names beginning with a dot.'],
 ['whoami','Run the command as sam and the response is sam. The answer identifies whose permissions the command is using.']
])
add('gitops101',[
 ['s','A hunk is a group of edited lines. In interactive staging, s can divide a group into smaller pieces when unchanged lines separate the edits. You can then select just one fix.']
])
add('devops',[
 ['rider sees current time','A timetable change is useful when a passenger sees the new time on the board. Check the board after the release to find out whether the change reached people.'],
 ['awaiting approval','A build finishes at 10:00 and a reviewer approves it at 10:20. The change spent 20 minutes waiting even if the tests took only seconds.'],
 ['build once, release later','Imagine packaging a timetable app as version 7. Test package 7 and send that same package to the live service so the tested files stay the same.'],
 ['one timetable correction','Move one departure from 9 to 10. A reviewer can check just that route. If the change is wrong, it is easy to undo without disturbing the other routes.'],
 ['2*wait_minutes','The star means multiply. Two waits of 6 minutes each add 12 minutes to the journey from edit to release.'],
 ['live_time-commit_time','An edit is recorded at 10:00 and reaches passengers at 10:35. Subtracting the earlier time gives a lead time of 35 minutes.']
])
add('containers',[
 ['isolated process','A process is a running program. Two containers can each see their own files while the same Linux kernel handles their requests for memory and processor time.'],
 ['one image -> many containers','An image is a packaged starting point. Start two containers from it and each can have its own running copy of the app.'],
 ['docker logs demo','The last word names the container. If its program wrote “Missing timetable” to its output, this command can show that message and help you locate the problem.'],
 ['Exited (0)','A program that prints a report and finishes can exit successfully with code 0. A web server that needs to answer more requests should usually keep running.'],
 ['check foreground command','A container normally stops when its main process ends. A command that prints a welcome line and exits cannot keep serving a web page.'],
 ['CMD ["node","app.js"]','The first item names the program and the next names the file it should run. This gives the image a default command equivalent to node app.js.'],
 ['bay/app:1.0','bay/app names an image repository. The part after the colon is the tag. A team can assign the tag 1.0 to a release and later move it to a different build.']
])
add('iac',[
 ['web -> database','A web app needs a database address to read bookings. The arrow records that dependency so you can plan how the address will reach the app.'],
 ['env="practice"','The label env holds the word practice. A planner can use it to group resources for exercises. The label alone cannot keep an operation away from live systems.'],
 ['resource "demo" "bay"','In this example demo is the type and bay is the local name. Together they tell the configuration which resource a later reference means.'],
 ['edit -> plan -> apply','Imagine asking for two simulated servers when you have one. The plan should show one addition. Check that list before allowing the simulator to make the change.'],
 ['actual_ids-declared_ids','Suppose the simulator has A, B and C. Your file lists A and C. Taking those declared names away leaves B to investigate.'],
 ['actual != declared','The symbol != means different. A simulation showing three servers when the file asks for two has drifted from the plan.'],
 ['name,type,id','Imagine a machine named bay with type server and identifier 42. The identifier can still point to the same machine after someone changes its name.']
])
add('sre',[
 ['select trip -> book -> confirm','Imagine the trip list loads and booking succeeds, but no confirmation arrives. A check covering the whole journey catches what a check of the first page would miss.'],
 ['end-start','Start a request at second 12 and finish at second 15. Subtract 12 from 15 to get a wait of 3 seconds.'],
 ['errors_by_cause','If 8 failures were timeouts and 2 were missing records, counting each cause separately points you to the larger problem first.'],
 ['good/eligible','Choose which requests count before measuring. If 98 of 100 eligible requests work properly, the good fraction is 0.98 or 98 percent.'],
 ['status_ok and body_complete','An OK status can arrive with half a timetable. The word and requires both checks to pass, so that reply still fails.'],
 ['requests_total','A running count goes from 20 to 27 during one minute. That means 7 new requests arrived in that minute.'],
 ['confirmed and complete','Try a booking with a confirmation number but no departure time. Only one condition passes. The passenger still lacks information for the trip.']
])
add('workai',[
 ['Bay · 10:30 · Gate 2 · Delayed · Record B17','Check the route, time, gate, status and record ID against the source before publishing. Leave out personal details.'],
 ['Suggest three friendly greetings.','“Welcome aboard” and “Good morning” could both work. A person can choose the tone. Returning exact change has only one correct amount.']
])
add('promptai',[
 ['Extract the departure times.','For “East leaves at 9 and arrives at 10”, the word departure tells the assistant to return 9. Asking for every time would also return 10.'],
 ['Write for a first-time passenger.','Add a checkable limit such as “Use two short sentences and spell out pier names.” You can count sentences and check each name yourself.']
])
add('vibeai',[
 ['Can a visitor find the next boat?','Draw one timetable with three departures and ask a new visitor to point to the next one. Watch where they hesitate before adding more screens.'],
 ['Harbor A departs at 09:10.','Use this invented trip to test the layout. Try a longer place name too. If it overlaps the time, you have learned something without using real passenger records.']
])
add('engai',[
 ['The Book button calls reserve.','Trace one click. The button asks reserve to book a seat, then shows the result. Read that function before asking a coding assistant to change it.'],
 ['Return the remaining seat count.','A contract states what goes in and what comes back. If a function already returns 2 after one of 3 seats is booked, the display can use that result directly.']
])
add('trainai',[
 ['Number of crates loaded.','A crew can count 12 crates before unloading. Because you know that number when you make the estimate, it can be a useful clue.'],
 ['Minutes needed to unload.','Start a timer at 10:00 and finish at 10:18. Record 18 as the training answer. For a future job that duration is still unknown when you predict it.']
])
add('llmai',[
 ['Three route announcements.','Read “East departs”, “West departs” and “East returns”. East appears twice. Even this tiny collection shows how often a pattern occurs.'],
 ['A whole word in our toy model.','“Boat boat leaves” has three word occurrences and two distinct words if we ignore case. Real models may also split a word into smaller pieces.']
])
add('ragai',[
 ['Official ferry schedules.','A question asks when East leaves. Find the East row and check its date before using the time. An expired row can give a plausible but incorrect answer.'],
 ['Look up the current East route.','When the time changes from 9 to 10, replace the timetable and check that the lookup returns the new row. The assistant can use that evidence immediately.']
])
add('agentai',[
 ['Compute total seats.','For 3 rows of 4 seats, multiply to get 12. An assistant can pass those inputs to a calculator and check the returned number.'],
 ['Validate then look up then summarize.','Check that a route name is present, fetch its timetable, then describe the row. If the name is missing, pause before the lookup.']
])
add('skillai',[
 ["Summarize today's note once.","Paste one note and ask for its main action. If that is the entire task, a single request is enough."],
 ['Turn each sailing record into a notice.','Keep the same steps for every trip. Read the route and time, check both are present, then write one sentence. Supply a different record each time.']
])
add('evalai',[
 ['A correct departure time.','If the source says 09:10 and the reply says 09:40, the reply fails even if it sounds friendly. Compare the time directly.'],
 ['Fraction of answers matching the source.','Compare ten answers with the timetable. If eight match, the score is 8 out of 10, or 80 percent. Counting words would miss wrong times.']
])
export function withOpeningTrace(c,g){
 if(!g || g.trace || !g.sample)return g
 const trace=notes.get(c.id+'\n'+g.sample)
 return trace ? {...g,trace} : g
}
