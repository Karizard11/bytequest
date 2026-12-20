import {predict} from "./workshop-common"

// A small trace before lesson seven. Keep the question, answer and worked
// reasoning together. Only the prompt and a strategy appear before success.
const examples={
 py:[
  ['name = "Lia"\nprint("Ahoy")\nprint(name)',"Ahoy\nLia","The first print displays the greeting. The second displays the value stored in name on a new line."],
  ['boxes = 4\nprice = 3\nprint(boxes * price + 2)',14,"Four boxes cost twelve. Add the two-credit fee once."],
  ['age = 12\npaid = False\nif age >= 12 and paid:\n    print("Board")\nelse:\n    print("Wait")',"Wait","Meeting the age rule alone is insufficient. Both conditions must hold."],
  ['total = 0\nfor kg in [2, 5, 3]:\n    if kg >= 3:\n        total += kg\nprint(total)',8,"The first load is below the cutoff. The last two contribute five and three."],
  ['names = ["Ari", "Bo"]\nnames.append("Cal")\nprint(names[1])',"Bo","Appending puts Cal at the end. The item at index one stays where it was."],
  ['parts = "  A7   03  ".split()\nprint(parts[0], int(parts[1]))',"A7 3","split() skips the extra spaces. The first word is A7 and int converts the second word from 03 to 3."],
  ['stock = 8\nhistory = [stock]\nstock -= 3\nhistory.append(stock)\nstock += 1\nstock = history.pop()\nprint(stock)',5,"The last saved quantity was five. The extra delivery is undone."],
  ['first = {}\nfor row, tag in enumerate(["A", "B", "A"], 1):\n    if tag not in first:\n        first[tag] = row\nprint(first["B"])',2,"Counting starts at one. B first appears on row two. Seeing A again does not change the entry for B."],
  ['queue = ["B", "C", "A"]\nsent = queue[:2]\nprint(",".join(sent))',"B,C","The slice ends before index two. Joining keeps dispatch order."]
 ],
 // For markup, the last entry is the independent DOM observation used by QA.
 html:[
  ['<h1>Bay</h1><p>Gate 3</p><p>Ferry 12</p>',"Type the text of the second paragraph.","Ferry 12","The heading is separate. Each p marks one paragraph, so Gate 3 is first and Ferry 12 is second.",'document.querySelectorAll("p")[1].textContent'],
  ['<a href="#east">Fast</a><a href="#west">Scenic</a>',"Type the href of the Scenic link, including the symbol.","#west","Read the destination of the second link, including its fragment marker.",'document.links[1].getAttribute("href")'],
  ['<a href="#work">Skip</a><nav>Map</nav><main id="work">Lab</main>',"Follow Skip. Type the text inside its target.","Lab","The fragment selects the element whose id is work.",'document.querySelector(document.links[0].hash).textContent'],
  ['<table><tr><th scope="row">Bay</th><td>4</td></tr><tr><th scope="row">Pier</th><td>9</td></tr></table>',"What number belongs to Pier?","9","Follow the row headed Pier to the data cell in that same row.",'document.querySelector("table").rows[1].cells[1].textContent'],
  ['<figure><img alt="Map"><figcaption>East pier</figcaption></figure>',"Type the caption, excluding the alternative text.","East pier","The caption describes the figure. The image has its own text alternative.",'document.querySelector("figcaption").textContent'],
  ['<p>Board on <time datetime="2028-06-04">4 June</time>.</p>',"Type the date a machine reads, including the year.","2028-06-04","The datetime attribute stores the date. The words between the tags are for the reader.",'document.querySelector("time").dateTime'],
  ['<label for="to">Arrival</label><input id="from"><input id="to">',"Type the id of the field named Arrival.","to","The for attribute makes an explicit association, even when another input intervenes.",'document.querySelector("label").control.id'],
  ['<form><input type="radio" name="meal" value="rice"><input type="radio" name="meal" value="soup" checked></form>',"Which value does the form send for meal?","soup","Only the checked radio contributes its value.",'new FormData(document.forms[0]).get("meal")'],
  ['<form><input name="trip" value="7" readonly><input name="tip" value="3" disabled></form>',"Type the single submitted field name.","trip","Read-only controls submit their values. Disabled ones are excluded.",'Array.from(new FormData(document.forms[0]).keys()).join(",")']
 ],
 css:[
  [".box { font-size: 1.5rem; font-weight: 700; }","The root font size is 16px. How large is the text in .box in pixels?",24,"Each rem is 16px. One and a half times 16 is 24. The weight controls boldness.","fontSize"],
  [".box { width: 80px; padding: 6px; }","How wide is .box in pixels including its padding?",92,"Add six pixels to the left and six to the right of the 80px content.","width"],
  [".box { font-size: 18px; } div { font-size: 14px; }","Which font size in pixels applies to a div with class box?",18,"The class rule is more specific than the div rule even though it comes first.","fontSize"],
  [".box { display: grid; width: 300px; grid-template-columns: 1fr 1fr; gap: 14px; }","Two empty items share the row. How wide in pixels is one track?",143,"The gap leaves 286 pixels to divide equally between two tracks.","child"],
  [".box { font-size: 20px; line-height: 1.5; }","How tall in pixels is one line of text in .box?",30,"The unitless line height multiplies the font size. Half of 20 plus 20 is 30.","lineHeight"],
  [".box a { font-weight: 700; } a { font-weight: 400; }","Which numeric font weight applies to a link inside .box?",700,"The selector with the class and the link type is more specific.","link"],
  ['a { font-weight: 400; } a[aria-current="page"] { font-weight: 700; }',"A link has aria-current set to page. Enter its numeric font weight.",700,"The attribute matches, so the more specific link rule sets its weight.","link"],
  [".box { outline: 3px solid; outline-offset: 4px; width: 120px; }","How wide in pixels is the layout box, excluding the outline?",120,"Outlines paint outside the border without taking up layout space.","width"],
  [".box { width: 75%; max-width: 240px; }","Inside a 400px container, how many pixels wide is the box?",240,"The percentage gives 300 pixels, then the maximum applies.","width"]
 ],
 sql:[
  ["SELECT id FROM trips WHERE hours > 2 AND zone = 'E'",2,"The first trip lasts exactly two hours. Only trip 2 is both longer and in the east."],
  ["SELECT DISTINCT zone FROM trips WHERE hours > 1 AND id < 3","E","The first two trips pass both tests. They share the same zone, so DISTINCT returns it once."],
  ["SELECT SUM(hours) FROM trips WHERE zone='E'",7,"Only the two east rows contribute hours."],
  ["SELECT COUNT(pilot) FROM trips",3,"COUNT(column) ignores the unassigned row."],
  ["SELECT CASE WHEN hours>=5 THEN 'long' ELSE 'short' END FROM trips WHERE id=2","long","The equality case belongs to the first branch."],
  ["SELECT pilot FROM trips WHERE pilot LIKE 'K%'","Kai","Only Kai begins with K. The percent sign accepts any ending."],
  ["SELECT id FROM trips ORDER BY hours DESC, id ASC LIMIT 1",2,"Break the tie for the longest trip with the lower id."],
  ["SELECT id FROM trips WHERE pilot IS NULL",4,"IS NULL finds a missing assignment."],
  ["SELECT SUM(CASE WHEN hours >= 5 THEN 1 ELSE 0 END) FROM trips",2,"Trips 2 and 3 each add one. The other two add zero."]
 ],
 linux:[
  ["cd logs\ncd ..\ncat note","Pier","Moving up returns to the starting folder. cat reads its note, leaving the other file alone.",{files:{note:"Pier\n","logs/note":"Jetty\n"}}],
  ["grep ERR service | wc -l",2,"The filter keeps both ERR lines. The pipe passes only those lines to wc.",{files:{service:"OK\nERR\nOK\nERR\n"}}],
  ['echo "$2"',"east","The first argument is north. The second is east.",{args:["north","east","west"]}],
  ["grep CLOSED gates || echo Clear","Clear","The file has no matching line. The search fails and the command after || runs.",{files:{gates:"OPEN\n"}}],
  ['echo "$#"',2,"Bay City arrived as one argument. The other argument is pier.",{args:["Bay City","pier"]}],
  ["sort crew | uniq | wc -l",2,"Sorting puts repeated lines together before uniq removes adjacent repeats.",{files:{crew:"Ana\nBo\nAna\n"}}],
  ["echo First > report\necho Second >> report\ncat report | wc -l",2,"Append keeps the first line. Each echo adds a newline."],
  ["if [ -s ready ]; then echo Online; else echo Offline; fi","Offline","The file exists but is empty. The size check fails and the else branch runs.",{files:{ready:""}}],
  ["echo old > copy\ncp copy saved\necho new > copy\ncp saved copy\ncat copy","old","The backup still holds the previous content and replaces the edited file."]
 ],

 gitops101:[
  ["A tracked file says red. Change it to blue, stage it, then change it to gold. Without adding again, what word will a normal commit record?","blue","The index holds the version from the last add."],
  ["Start clean. Edit map and fare, stage only fare, then commit. Which file still has an uncommitted change?","map","A normal commit snapshots the index. The unstaged edit remains."],
  ["Branch pier from main at A. On pier commit B and C. Main stays at A. How many commits are on pier beyond main?",2,"Only the two new commits are unique to pier."],
  ["Local main points to A. A teammate pushes B. Fetch origin without merging. Which commit does local main still point to?","A","Fetching updates remote-tracking names. It leaves the current local branch alone."],
  ["A proposal adds one commit to a topic branch. Two requested fixes are committed separately there. With no squashing or other edits, how many commits does the proposal contain?",3,"All three commits are on the proposed branch."],
  ["Two editors replace the same fare line with different prices. A merge stops with that one conflict. How many files still need resolution?",1,"The two competing edits belong to a single path."],
  ["Main is at A and feature descends directly through B to C. After a fast-forward merge, which commit does main name?","C","The branch pointer can advance to the existing tip."],
  ["There are five commits. You revert the last one with a new commit. How many commits are now reachable?",6,"Revert records the inverse change while keeping the earlier history."],
  ["A maintenance branch has three commits. Cherry-pick two unrelated fixes from main, one at a time. Both apply cleanly. How many commits are on the branch now?",5,"Each successful cherry-pick adds one new commit."]
 ],
 devops:[
  ["Build takes 4 minutes, test takes 6, publish takes 2. Run them in sequence. Enter total minutes.",12,"The stages cannot overlap, so include all three durations."],
  ["Two builds use the same locked inputs. The reports contain version 7 and version 8. How many distinct versions were produced?",2,"A different version is observable evidence that the outputs differ."],
  ["Lint and unit tests start together. They take 2 and 7 minutes. Packaging starts only after both finish. At which minute can packaging start?",7,"The longer parallel job sets the earliest start time."],
  ["Release requires three passing checks. Tests and lint pass but the dependency check fails. How many required checks still block release?",1,"One failed requirement is enough to block deployment."],
  ["A job cached dependencies using lock version 41. Its next run sees version 42. Which version should the fresh dependencies use?",42,"The key changed. Prepare dependencies from the new lock before testing."],
  ["The build job uploads artifact 17. Approval passes. Build 18 is still running elsewhere. Which build number does the deploy job download from the completed build job?",17,"The deploy job downloads the artifact from its own prerequisite."],
  ["A rehearsal requires one check in each of four regions. Two regions pass, one fails and one is untested. How many regions lack a passing result?",2,"An untested region has no passing evidence either."],
  ["Send exactly 5 percent of 800 requests to a canary. How many requests reach the canary?",40,"One percent is eight requests. Five such groups reach the new version."],
  ["Release 24 was stable. Release 25 fails its first live check. A rollback succeeds. Which release number should the recovery check see?",24,"Rollback restores the previous stable release."]
 ],
 containers:[
  ['An image recipe uses FROM slim:1, then COPY board ., then CMD ["display","board"]. What is the name of the program started by default? Type only the program name.',"display","The first word in CMD names the program. The second gives it the board file."],
  ['A recipe contains RUN cp lock deps, RUN test -s deps and CMD ["serve","app"]. How many of these three instructions execute a command during the build?',2,"Both RUN commands execute at build time. CMD records what to run at startup."],
  ["A cached recipe starts with an unchanged base. Its next layers are COPY lock ., RUN cp lock deps, COPY app . and CMD [\"serve\",\"app\"]. Only app changes. How many of those four layers can be reused before the first change?",2,"COPY lock and the dependency step can be reused. COPY app is the first changed layer."],
  ["A named volume holds seven notes. Replace the container, reattach the same volume and add two notes. How many are present?",9,"The replacement reuses the stored data."],
  ["The API must wait for a healthy store. The store starts at minute 1 and first passes its health check at minute 4. At what minute can the API start?",4,"Starting the store alone is insufficient. Its first passing check opens the gate."],
  ["A controller wants six replicas and currently has four. With no pending starts, how many more should it create?",2,"The controller reconciles the difference between desired and actual count."],
  ["A service selects ready pods labelled web. Three web pods are ready, one web pod is starting and two ready pods are workers. How many endpoints qualify?",3,"Only pods satisfying both conditions count."],
  ["An app reads MODE once at startup. It starts with MODE=blue. The configuration changes to green without restarting the app. What value is still in memory?","blue","The process has not reread its startup configuration."],
  ["A rollout of eight replicas allows at most two unavailable. How many must stay available?",6,"Subtract the permitted unavailable count from desired capacity."]
 ],
 iac:[
  ["State tracks three services and two disks. How many resources are tracked?",5,"Each managed service and each disk contributes one entry."],
  ['A service uses size = var.capacity. The test workspace supplies 2 and production supplies 6. What size is planned in production?',6,"The variable takes its value from the selected workspace."],
  ["Live inventory contains a service and a disk. Only the service size changes in the plan. How many existing resources are updated in place?",1,"The service changes in place. The unchanged disk is kept."],
  ["Desired capacity is five. A manual change leaves eight running. How many excess instances would reconciliation remove?",3,"Compare live capacity with the declared count."],
  ["A network takes 2 minutes. Two services then start in parallel, taking 4 and 7 minutes. When are both ready, in minutes from the start?",9,"Wait for the network, then for the slower service."],
  ["Each station module creates a network and a service. Deploy a station for each of three piers. How many resources are created?",6,"Each instance expands into two resources. Three instances create six."],
  ["The workspace owner is Jo and the current revision is 8. Jo presents the correct lock with revision 7. Which revision must Jo use for the next attempt if nothing else changes?",8,"The lock proves ownership. The proposal must also match the current revision."],
  ["A disk replacement needs a snapshot and permission to destroy the old disk. A snapshot exists but permission is missing. How many of the two safeguards still need attention?",1,"The copy is ready. The replacement still needs explicit permission."],
  ["Service capacity costs 3 credits per unit. With a budget of 10 credits, by how many credits does a service of size 4 exceed the budget?",2,"Four units cost twelve credits. The excess is twelve minus ten."]
 ],
 sre:[
  ["In 100 requests, three fail. Enter the success percentage without a percent sign.",97,"Successes are the total minus failures, out of one hundred."],
  ["A log lists failures at minutes 8, 2 and 5 and a success at minute 9. At what minute was the latest failure?",8,"Filter out the success before comparing timestamps. The last line in the file may be older."],
  ["Sorted response times in ms are 8, 12, 13, 40, 90. Enter the nearest-rank p50 in ms.",13,"Half of five is 2.5. Round up to rank three and read the third value."],
  ["A booking waits 20 ms for the API, 35 ms for storage and 10 ms for rendering. How long in ms is the slowest stage?",35,"Compare the three durations. Storage has the longest wait."],
  ["The error budget permits 10 failures. Four have occurred. How many additional failures would use up the budget exactly?",6,"Subtract the failures already observed."],
  ["An alert requires three consecutive bad minutes. The first four readings are bad, bad, good, bad. How long is the current bad streak?",1,"The healthy minute reset the streak."],
  ["Each worker handles 30 requests per second. With 91 requests per second and no queue, what is the smallest whole number of workers needed?",4,"Three workers cover only ninety requests per second."],
  ["Three incidents are diagnosed as load, database and load. How many call for scaling the service?",2,"Both load incidents call for scaling. The database incident needs failover."],
  ["After mitigation, verification shows success, failure, success. How many more consecutive successful bookings are needed to reach a streak of two?",1,"The failure reset the streak. Only the last success counts toward the current pair."]
 ]
}


const sqlRows="trips(id,pilot,hours,zone)\n1  Mia  2  E\n2  Kai  5  E\n3  Mia  5  W\n4  NULL 1  W"
const prompts={
 py:"What does this Python program print?",
 sql:"Type the single value returned.\n"+sqlRows
}
function shellContext({files={},args=[]}={}){
 const inputs=Object.entries(files).map(([name,s])=>name+(s?" contains these lines\n"+s.trimEnd():" is empty"))
 if(args.length)inputs.push("Arguments in order · "+args.map(x=>JSON.stringify(x)).join(" "))
 return ["What does the shell print? Ignore surrounding spaces.",...inputs,"Commands"].join("\n")
}

// Each list follows the nine review stops, starting at lesson 17.
// Cite the actual lesson for the rule, even when it predates the last chapter.
const reviews={
 html:[
  [[8],"Read each pair of p tags as one paragraph. Leave the heading out of the count."],
  [[14],"Find the link by its visible words, then read the href on that same opening tag."],
  [[30,14],"Match the part after # in the link to the id on the destination. Read the destination's text."],
  [[36],"Find the row heading first, then read the data cell before the closing tr tag."],
  [[43,21],"The figcaption describes the whole figure. The alt attribute supplies a replacement for the image."],
  [[54],"Look inside the opening time tag for the machine-readable date."],
  [[34],"Match the label's for value to an input id, even if another field comes first."],
  [[71],"In a radio group with a shared name, the checked choice supplies its value."],
  [[68],"A disabled input is omitted. A readonly text input still submits its name and value."]
 ],
 css:[
  [[6,3],"Multiply the rem value by the root font size. Weight affects boldness, independently of size."],
  [[14],"With ordinary content sizing, add the horizontal padding twice, once on each side."],
  [[22,3],"A class selector beats an element selector when both set the same property here."],
  [[32],"Subtract one gap between the two columns. Two 1fr tracks share what remains equally."],
  [[45],"A line height with no unit multiplies the element's own font size."],
  [[57,25],"Look for a link inside the named class. That selector outranks a rule for all links."],
  [[58,22],"Check whether the attribute value matches. A matching attribute makes the link selector more specific."],
  [[72,14],"An outline and its offset affect the drawing without using layout space."],
  [[67],"Take the percentage of the parent width, then check whether the maximum caps it."]
 ],
 sql:[
  [[3,7],"Check both conditions on each row. An exact boundary fails a strict greater-than test."],
  [[13,3],"First keep the rows that pass both tests. DISTINCT removes repeats of the selected value."],
  [[23,2],"Filter by zone first. SUM adds the hours in the remaining rows."],
  [[25],"COUNT of a column includes only rows with a value in that column."],
  [[42],"Find the row by id. A value exactly at the threshold passes a greater-than-or-equal test."],
  [[52],"Read the prefix before the percent sign. Any ending, even an empty one, can follow."],
  [[14,11],"Sort from longest to shortest, using the smaller id first for a tie. LIMIT 1 keeps the first row."],
  [[12],"IS NULL finds a missing value. Read the id from that row."],
  [[82],"Assign one or zero to each row according to the condition. Now add those numbers."]
 ],
 linux:[
  [[8,5],"cd enters a directory. The path .. goes back up one level. Read the file in the final directory."],
  [[16,13],"grep keeps matching lines. Each line here ends in a newline, so wc -l counts the matches."],
  [[25],"Script arguments start at position 1. The number after $ selects the argument to display."],
  [[38,13],"A search with no matches prints nothing and fails. The command after || runs only on failure."],
  [[27],"The shell counts each quoted argument once, even when it contains a space. $# gives that count."],
  [[54,52,16],"Sort to put duplicates next to each other, collapse each group with uniq, then count the lines."],
  [[18,17,16],"A single > replaces the file. A double >> adds to it. Each echo writes a complete line."],
  [[71,41],"The -s test needs a file with at least one byte. Follow the else branch if the test fails."],
  [[82,17],"cp copies the contents at that moment. Track the two filenames separately after each write."]
 ],
 gitops101:[
  [[5],"Remember the file contents at the last git add. A plain commit takes that staged snapshot."],
  [[11],"Check each edited path against the list of files staged before the commit."],
  [[23,21],"Start at the common commit. Count only new commits made on the named branch."],
  [[33],"Fetching updates the tracking reference. A separate integration step would move the local branch."],
  [[41,23],"Count commits on the proposal branch since it split, including review fixes."],
  [[53],"Group conflicting edits by filename. A single path can contain several competing changes."],
  [[61],"On a direct advance the receiving branch moves to the existing tip."],
  [[72],"A revert keeps existing commits and adds a new one that reverses a change."],
  [[87],"Each clean cherry-pick in this example creates a commit on the receiving branch."]
 ],
 devops:[
  [[10],"Follow the needs links. Add the durations of jobs that have to run one after another."],
  [[12],"Compare the recorded outputs, counting each distinct version once."],
  [[23],"Independent jobs can overlap. Wait for the last required job before starting the next step."],
  [[33],"A job with several required checks waits for all to pass. Count the checks that failed."],
  [[44],"When the lock changes, the old cache key no longer matches. Rebuild from the current lock."],
  [[51],"Follow an uploaded artifact from the required build to the deployment that downloads it."],
  [[63],"A region needs evidence from a passing check. Include untested regions when counting missing evidence."],
  [[71],"Divide total traffic by 100 to find one percent, then multiply by the canary percentage."],
  [[90],"After a failed release, rollback restores the most recent stable version."]
 ],
 containers:[
  [[1],"FROM picks a base. COPY places a file. CMD sets the default startup command. Its first entry names the program."],
  [[11],"RUN executes during the build. CMD saves a command for startup."],
  [[21],"Scan from top to bottom. Stop counting reusable layers at the first changed input."],
  [[33],"A replacement can use the same named volume. Begin with its stored contents."],
  [[41],"A health dependency waits for the first passing probe, even if the process started earlier."],
  [[52],"Compare the requested copy count with the number already running. Create only the missing copies."],
  [[63],"First filter by the service label. Keep only ready pods among those matches."],
  [[71],"Trace the configuration value at the time the process reads it. A startup-only read needs a restart to see a change."],
  [[82],"Subtract the maximum unavailable count from the desired count to find the minimum available."]
 ],
 iac:[
  [[3],"Count each managed resource once, regardless of its size."],
  [[11],"A variable uses the value supplied by the chosen workspace. Look up that environment alone."],
  [[22],"Compare each declared size with its live size. Only count changes made in place."],
  [[32],"Compare live and desired capacity. A surplus is the amount above the target."],
  [[43],"Wait for the shared prerequisite once. For parallel work, use the longer duration after that wait."],
  [[52],"Expand one station into its resources, then repeat for each instance."],
  [[62],"A proposal needs both the correct owner and the workspace's current revision."],
  [[80],"Check the snapshot and permission separately. Each protects a different part of the replacement."],
  [[81],"Multiply size by the unit rate before comparing the total with the budget."]
 ],
 sre:[
  [[3],"Subtract failed requests from the total. For a total of 100 the success count is also the percentage."],
  [[13],"First filter by outcome. Then choose the largest timestamp among the matching entries."],
  [[23],"For nearest-rank p50, halve the number of samples and round up. Count from one in the sorted list."],
  [[31],"Compare the component times in the same units. Find the largest individual wait."],
  [[43],"The budget is the allowed number of failures. Deduct those already observed."],
  [[52],"A good reading breaks the run. Count consecutive bad readings from the end."],
  [[62],"Multiply a whole worker count by the per-worker rate. Find the smallest count that meets demand."],
  [[80],"Match each cause to its response. Scaling addresses load, while database faults need failover."],
  [[90],"An unsuccessful check breaks the streak. Count successful checks since the last failure."]
 ]
}
// Each warm-up depends only on earlier worked examples. The first number
// is the example to show. Other numbers cover supporting operations.
const pythonReview=[
 [[10,7],"Each print() displays one line. Read the value stored in the variable when you reach its name."],
 [[14],"Multiply the quantity by the price before adding the one-time fee."],
 [[24,25],"Check the comparison, then check the Boolean variable. Both conditions must be true to take the first branch."],
 [[37],"Follow the loop one item at a time. Add the weight itself whenever the test passes."],
 [[31,23],"Append at the end. Then count positions from zero, starting at the beginning."],
 [[57,59,17],"Split on whitespace and number the words from zero. Only the second word goes through int()."],
 [[68,31,35,41],"Keep the saved list separate from the current stock. A pop removes and returns its last item."],
 [[77],"Number the rows from one. Write a tag into the dictionary only the first time it appears."],
 [[83,63],"Slice up to but excluding the end index. Then put the separator between the retained words."]
]
export function addBasicsRecall(c){
 const rows=examples[c.id]
 if(!rows)return
 const dom=c.id==="html"||c.id==="css"
 rows.forEach((row,j)=>{
  const lesson=c.lessons[(j+1)*10+6]
  const [snippet,answer,why]=dom?row.slice(1):row
  const text=c.id==="linux"?shellContext(row[3])+"\n"+snippet:dom?snippet+"\n"+row[0]:prompts[c.id]?prompts[c.id]+"\n"+snippet:snippet
  const guide={title:"Recall · "+c.units[j].title}
  // Lesson 17 teaches comma-separated print only after this recall.
  const welcome=c.id==="py"&&j===0
  const review=(c.id==="py"?pythonReview:reviews[c.id])[j]
  if(!welcome){
   const [[number],strategy]=review
   const earlier=c.lessons[number-1]
   const worked=earlier.foundation?.guide||c.base.lessons[earlier.old]
   guide.title="Recall · "+earlier.title
   guide.idea="From lesson "+number+" · "+strategy
   guide.sample=worked.sample||worked.example
   guide.trace=worked.trace||worked.because
  }
  if(welcome){
   guide.idea="Remember the welcome board from lesson 10. Each print() starts a new line of output. Quoted text appears as written, and a variable gives its stored value."
   guide.sample='port = "Bay"\nprint("Dock")\nprint(port)'
   guide.trace="The first line of output says Dock. The next line says Bay. The assignment itself displays nothing."
  }
  const t=predict(guide,[text,answer,why],review[1])
  t.prerequisiteLessons=review[0]
  t.caption=guide.title
  t.customHint=welcome?"Type the two output lines without quotes. Press Enter between them.":typeof answer==="number"?"Type a number without units.":"Enter the requested text without quotes."
  lesson.foundation.recall=t
 })
}
export const recallExamples=examples
