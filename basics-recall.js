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
  ['<h1>Bay</h1><p>Ferry <strong>12</strong></p>',"Type the full text of the paragraph.","Ferry 12","The strong element contributes its text inside the paragraph.",'document.querySelector("p").textContent'],
  ['<a href="#east">Fast</a><a href="#west">Scenic</a>',"Type the href of the Scenic link, including the symbol.","#west","Read the destination of the second link, including its fragment marker.",'document.links[1].getAttribute("href")'],
  ['<a href="#work">Skip</a><nav>Map</nav><main id="work">Lab</main>',"Follow Skip. Type the text inside its target.","Lab","The fragment selects the element whose id is work.",'document.querySelector(document.links[0].hash).textContent'],
  ['<ul><li>A<ul><li>B</li><li>C</li></ul></li><li>D</li></ul>',"How many list items are direct children of the outer list?",2,"The nested list belongs to the first item. Only A and D are at the outer level.",'document.querySelector("ul").children.length'],
  ['<figure><img alt="Map"><figcaption>East pier</figcaption></figure>',"Type the caption, excluding the alternative text.","East pier","The caption describes the figure. The image has its own text alternative.",'document.querySelector("figcaption").textContent'],
  ['<table><tr><th>Day</th><th>Fare</th></tr><tr><td>Fri</td><td>12</td></tr></table>',"What is the fare in the Friday row?",12,"Read the second cell of the data row under Fare.",'document.querySelector("table").rows[1].cells[1].textContent'],
  ['<label for="to">Arrival</label><input id="from"><input id="to">',"Type the id of the field named Arrival.","to","The for attribute makes an explicit association, even when another input intervenes.",'document.querySelector("label").control.id'],
  ['<form><input type="radio" name="meal" value="rice"><input type="radio" name="meal" value="soup" checked></form>',"Which value does the form send for meal?","soup","Only the checked radio contributes its value.",'new FormData(document.forms[0]).get("meal")'],
  ['<form><input name="trip" value="7" readonly><input name="tip" value="3" disabled></form>',"Type the single submitted field name.","trip","Read-only controls submit their values. Disabled ones are excluded.",'Array.from(new FormData(document.forms[0]).keys()).join(",")']
 ],
 css:[
  ["#box{font-size:12px} #box{font-size:19px}","Which font size wins in pixels?",19,"With equal specificity, the later declaration wins.","fontSize"],
  ["#box{width:80px;padding:6px;border:2px solid;box-sizing:content-box}","How wide is the outer box in pixels, including both borders?",96,"Each side adds six pixels of padding and two of border.","width"],
  ["#box{display:flex;width:220px;gap:12px} #box>*{flex:1}","Two equal empty items share the row. How many pixels wide is one?",104,"Subtract the single gap before dividing the remaining width.","child"],
  ["#box{display:grid;width:300px;grid-template-columns:1fr 2fr;gap:15px}","How wide in pixels is the first grid track?",95,"The gap leaves 285 pixels to divide into three equal fractions.","child"],
  ["html{font-size:18px} #box{font-size:16px;padding-left:2rem}","How many pixels of left padding?",36,"rem uses the root size. The local font size does not change the calculation.","paddingLeft"],
  ["#box a{font-weight:700} a{font-weight:400}","Which numeric font weight applies to a link inside the box?",700,"The selector with the id is more specific.","link"],
  ['#box{height:20px} #box[aria-expanded="true"]{height:64px}',"The box has aria-expanded set to true. Enter its height in pixels.",64,"The attribute selector matches the expanded state.","height"],
  ["#box{outline:3px solid;outline-offset:4px;width:120px}","How wide in pixels is the layout box, excluding the outline?",120,"Outlines paint outside the border without taking up layout space.","width"],
  ["#box{width:75%;max-width:240px}","Inside a 400px container, how many pixels wide is the box?",240,"The percentage gives 300 pixels, then the maximum applies.","width"]
 ],
 sql:[
  ["SELECT COUNT(*) FROM trips WHERE hours > 2",2,"The two-hour trip is on the excluded boundary."],
  ["SELECT COUNT(DISTINCT pilot) FROM trips",2,"COUNT DISTINCT collapses the duplicate name and ignores NULL."],
  ["SELECT SUM(hours) FROM trips WHERE zone='E'",7,"Only the two east rows contribute hours."],
  ["SELECT COUNT(pilot) FROM trips",3,"COUNT(column) ignores the unassigned row."],
  ["SELECT CASE WHEN hours>=5 THEN 'long' ELSE 'short' END FROM trips WHERE id=2","long","The equality case belongs to the first branch."],
  ["SELECT upper(substr(pilot,1,2)) FROM trips WHERE id=1","MI","SQLite starts this substring at character one, then uppercases the result."],
  ["SELECT id FROM trips ORDER BY hours DESC, id ASC LIMIT 1",2,"Break the tie for the longest trip with the lower id."],
  ["SELECT id FROM trips WHERE pilot IS NULL",4,"IS NULL finds a missing assignment."],
  ["SELECT MAX(hours)-MIN(hours) FROM trips",4,"The five-hour longest trip exceeds the one-hour shortest trip by four."]
 ],
 linux:[
  ["mkdir -p logs/daily\ncd logs/daily\ncd ..\nbasename \"$PWD\"","logs","One move up from daily lands in its parent."],
  ["printf 'OK\\nERR\\nERR\\n' | grep -c '^ERR$'",2,"Only lines containing exactly ERR are counted."],
  ['set -- north east west\nprintf "%s" "$2"',"east","The first argument is north. The second is east."],
  ['false\nprintf "%s" "$?"',1,"The status of false is available immediately after the command."],
  ['set -- "Bay City" pier\nprintf "%s" "$#"',2,"The quoted words form a single argument."],
  ["printf 'A\\nB\\nA\\n' | sort | uniq | wc -l",2,"Sorting puts repeated lines together before uniq removes adjacent repeats."],
  ['printf first > report\nprintf second >> report\ncat report',"firstsecond","Append keeps the first text. Neither printf adds a newline."],
  ['test -s missing || printf down',"down","A missing file fails the nonempty check, so the fallback runs."],
  ['printf old > copy\ncp copy saved\nprintf new > copy\ncp saved copy\ncat copy',"old","The backup still holds the previous content and replaces the edited file."]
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
  ["The approved candidate is build 41. Build 42 has only passed compilation. What build number can be promoted without changing candidates?",41,"Promote the artifact that received approval."],
  ["Staging ran build 17 before build 18 failed verification. Rolling back one release restores which build number?",17,"Identify the last verified build before the failed change."],
  ["A rehearsal requires one check in each of four regions. Two regions pass, one fails and one is untested. How many regions lack a passing result?",2,"An untested region has no passing evidence either."],
  ["Send exactly 5 percent of 800 requests to a canary. How many requests reach the canary?",40,"One percent is eight requests. Five such groups reach the new version."],
  ["A failure begins at 09:12, an alert fires at 09:16 and service returns at 09:27. Enter total minutes of impact.",15,"Count from the first failure, including the minutes before detection."]
 ],
 containers:[
  ["Start three containers from the same image. Remove one container and keep the others running. How many running containers remain?",2,"Removing one instance leaves the other instances intact."],
  ["A service uses port 8080 inside its container. The mapping is 9000:8080 in host:container order. Which port does a host client use?",9000,"The client dials the exposed host side of the mapping."],
  ["A builder contains 600 MB. The final stage starts from 40 MB and copies a 12 MB executable alone. Ignore metadata. Enter the final size in MB.",52,"Only the base and copied executable enter the final image."],
  ["A named volume holds seven notes. Replace the container, reattach the same volume and add two notes. How many are present?",9,"The replacement reuses the stored data."],
  ["A stack starts two web instances, three workers and one database. How many running containers should the stack have?",6,"Count the running instances of every service."],
  ["A controller wants six replicas and currently has four. With no pending starts, how many more should it create?",2,"The controller reconciles the difference between desired and actual count."],
  ["A service selects ready pods labelled web. Three web pods are ready, one web pod is starting and two ready pods are workers. How many endpoints qualify?",3,"Only pods satisfying both conditions count."],
  ["An app reads MODE once at startup. It starts with MODE=blue. The configuration changes to green without restarting the app. What value is still in memory?","blue","The process has not reread its startup configuration."],
  ["A rollout of eight replicas allows at most two unavailable. How many must stay available?",6,"Subtract the permitted unavailable count from desired capacity."]
 ],
 iac:[
  ["State tracks three services and two disks. How many resources are tracked?",5,"Each managed service and each disk contributes one entry."],
  ["A module creates two resources per station. Deploy it for four stations with no shared resources. How many resources are planned?",8,"Each independent instance contributes the same two resources."],
  ["A plan adds two servers and updates a disk in place. How many existing disks does it destroy?",0,"An in-place update preserves the disk."],
  ["Desired capacity is five. A manual change leaves eight running. How many excess instances would reconciliation remove?",3,"Compare live capacity with the declared count."],
  ["A network takes 2 minutes. Two services then start in parallel, taking 4 and 7 minutes. When are both ready, in minutes from the start?",9,"Wait for the network, then for the slower service."],
  ["A module provisions three replicas by default. East overrides it to five. West uses the default. How many replicas in total?",8,"Only the east instance overrides the shared default."],
  ["A team workspace permits a single writer. Three teammates try to apply changes together. While one holds the lock, how many must wait?",2,"The lock allows one active writer at a time."],
  ["Copy 120 records to a replacement store. Verification finds 116 distinct originals there. How many originals remain unverified?",4,"A successful copy still needs a matching record for every original."],
  ["Policy permits at most five instances. A plan keeps four and adds three. By how many instances does it exceed the limit?",2,"Evaluate the proposed total before comparing it to the limit."]
 ],
 sre:[
  ["In 100 requests, three fail. Enter the success percentage without a percent sign.",97,"Successes are the total minus failures, out of one hundred."],
  ["Attempts A, B and C arrive. B fails and succeeds on retry. How many attempts, including the retry, were recorded?",4,"Three original attempts and one retry are four observations."],
  ["Sorted response times in ms are 8, 12, 13, 40, 90. Enter the median in ms.",13,"The third value has two observations on each side."],
  ["A request spends 20 ms in a queue, 35 ms in a database and 10 ms rendering. These stages run in order. Enter total latency in ms.",65,"End-to-end latency includes time waiting as well as processing."],
  ["The error budget permits 10 failures. Four have occurred. How many additional failures would use up the budget exactly?",6,"Subtract the failures already observed."],
  ["An alert requires three consecutive bad minutes. The first four readings are bad, bad, good, bad. How long is the current bad streak?",1,"The healthy minute reset the streak."],
  ["Each worker handles 30 requests per second. With 91 requests per second and no queue, what is the smallest whole number of workers needed?",4,"Three workers cover only ninety requests per second."],
  ["A fault starts at minute 2, is detected at minute 6 and ends at minute 11. How many minutes pass between detection and recovery?",5,"Use the detection time as the start for this interval."],
  ["The recovery test requires 20 successful checks. There are 17 so far. How many more successes are required?",3,"Count the remaining checks before declaring recovery."]
 ]
}


const sqlRows="trips(id,pilot,hours,zone)\n1  Mia  2  E\n2  Kai  5  E\n3  Mia  5  W\n4  NULL 1  W"
const prompts={
 py:"What does this Python program print?",
 linux:"Run in a new empty directory using a POSIX shell. What is the output? Ignore surrounding spaces.",
 sql:"Type the single value returned.\n"+sqlRows
}
const strategies={
 py:"Track the variables after each line. Copy only what reaches print.",
 html:"Follow the element nesting and the connections between attributes.",
 css:"Identify the rule that applies before calculating the final size or weight.",
 sql:"Work out which rows survive before applying the requested expression.",
 linux:"Follow each change to the files, arguments or stream before reading the final command.",
 gitops101:"Keep the working copy, staged changes and branch history separate.",
 devops:"Trace the dependencies and mark which stages have completed successfully.",
 containers:"Separate the running instances from the image and any persistent data.",
 iac:"Compare what exists with the requested state. Count only the resources affected.",
 sre:"Mark the time window and the unit being measured before calculating."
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
  const text=dom?snippet+"\n"+row[0]:prompts[c.id]?prompts[c.id]+"\n"+snippet:snippet
  const guide={title:"Recall · "+c.units[j].title,idea:"Use an earlier skill on a new example before continuing.",
   sample:c.lessons[j*10+9].foundation.guide.sample,trace:strategies[c.id]}
  // Lesson 17 teaches comma-separated print only after this recall.
  const welcome=c.id==="py"&&j===0
  const review=c.id==="py"?pythonReview[j]:null
  if(review&&!welcome){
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
  const t=predict(guide,[text,answer,why],review?review[1]:guide.trace)
  if(review)t.prerequisiteLessons=review[0]
  t.caption=guide.title
  t.customHint=welcome?"Type the two output lines without quotes. Press Enter between them.":typeof answer==="number"?"Type a number without units.":"Enter the requested text without quotes."
  lesson.foundation.recall=t
 })
}
export const recallExamples=examples
