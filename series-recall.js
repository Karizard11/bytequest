import {projectRecall} from "./ai-projects"
import {debugRecall} from "./debug-lessons"
import {predict} from "./workshop-common"
import {pythonRecall,pythonBanks} from "./series-python"

// One application of the previous chapter per row. Keep the explanation
// separate from retry feedback so a wrong answer never prints the key.
const questions={
 studio2:`Start in /work/app/logs. After cd .. what does pwd print?|/work/app|A single parent step removes only the final directory.
A directory contains main.py, run.py and .env. How many names does plain ls display?|2|A name beginning with a dot is hidden in the default listing.
A CSV starts with id,port then 1,Bay on the next line. What does head -n 1 trips.csv print?|id,port|The header is the first physical line.
A stream contains PASS, FAIL, PASS, SKIP on separate lines. How many lines survive grep PASS?|2|Filtering keeps both matching lines, even when they have identical text.
SITE=Bay and PROFILE=day. What does echo "$PROFILE" "$SITE" print?|day Bay|Expand each variable where it occurs. Echo puts a space between the two arguments.
PYTHON is set to /tools/python. What line does echo "$PYTHON" app/run write into launch when redirected there?|/tools/python app/run|The shell expands PYTHON and includes the script path after a space.
A script runs exit 7. In the calling shell, what is the value of $? immediately afterwards?|7|The shell remembers the exit status of the latest command.
The project contains app/lock and app/run. From /work, after cd app, what relative filename reads the dependency lock with cat? Omit ./|lock|The current directory already includes the application folder.
echo A > report then echo B >> report. How many lines are in report?|2|The first redirection creates or truncates the file. The second appends.`,
 studio3:`HEAD points to commit A. Edit route.txt twice without committing. Which commit does HEAD point to now?|A|The file changed in the working tree. No new snapshot was made.
Write Red to a tracked file, stage it, then replace it with Blue. Which word goes into a plain git commit?|Red|A plain commit reads the staged snapshot.
main points to C1. Run git switch -c pilot and commit C2. Which commit does main still point to?|C1|A commit advances the branch currently checked out.
HEAD contains A, the index contains B and the working file contains C. Which letter appears as the added line in git diff --staged?|B|The staged diff compares the index with HEAD.
Two tracked files change. Stage only boat.txt. How many changed files are left unstaged?|1|Staging one path leaves the other file untouched.
A branch changes crew.txt and main changes fare.txt. Both started with the same files. How many of these two paths were edited on both branches?|0|Each branch changed a different path, so the edits can coexist.
After editing a conflict, which Git subcommand marks the resolved path in the index? Enter only the subcommand.|add|Recording the edited file in the index clears its unmerged entries.
Local main names A. A teammate pushes B, then you fetch origin. Which commit does origin/main name after the fetch?|B|The remote-tracking name advances to the fetched commit. Local main stays at A.
A branch has four commits. A successful git revert HEAD records its own new commit. How many commits are now in the history?|5|Revert records the inverse change and preserves the earlier history.`,
 studio6:`A table already has one row with id 7 as its primary key. Another insert with id 7 fails. How many rows have that key now?|1|A primary key identifies a single row. A rejected insert leaves it in place.
Remaining seats must satisfy CHECK(seats >= 0). What is the smallest allowed integer?|0|A sold-out trip still has a valid seat count.
Foreign keys are enforced. Trips 4 and 8 exist. Three new tickets reference 4, 5 and 8 in separate inserts. How many inserts succeed?|2|Each child key must match an existing parent.
A lookup index starts with (port, day). Which column is the leading lookup key?|port|The first index column groups entries before the second orders each group.
There are 2 seats. Three requests each subtract one only if seats > 0. What is the final count after all three updates?|0|The guard stops a request once the available count is exhausted.
The saved count is 6. BEGIN, subtract 2, then ROLLBACK. What count can the next transaction read?|6|A rollback discards changes made since the transaction began.
A table has 6 rows. Add a column with default 0 without deleting data. What does COUNT(*) return?|6|Changing the schema preserves the existing records.
A SQLite plan says SEARCH trips USING INDEX by_port (port=?). Enter the index name.|by_port|The name after USING INDEX identifies the lookup structure chosen by the planner.
A snapshot holds IDs 2, 3 and 6. A restore contains 2, 3 and 7. Which original ID is missing?|6|Equal row counts can hide an omitted record. Compare the actual keys.`,
 studio7:`A design requires contrast of at least 4.5 to 1. Of 3.9, 4.5 and 7, how many ratios meet the requirement?|2|The threshold is inclusive.
A keyboard user tabs from the first link to the second. Which link should show the focus ring? Enter its position as a number.|2|The focus indicator follows the current keyboard target.
A label has for="route". What id must its text input have?|route|The label references its control by the exact identifier.
A button inside a form opens help. Which type attribute value prevents an unintended submit without scripting?|button|An explicit button type avoids the submit default inside a form.
A polite status changes from Loading to 4 seats. What new text should the status region contain?|4 seats|An existing live region announces its updated contents.
An input has aria-describedby="tip err". How many distinct elements supply its description?|2|Each space-separated identifier contributes a description.
A page starts with <a href="#trips">Skip navigation</a>. Which id must the destination have? Leave out the hash.|trips|The fragment after the hash identifies the destination.
A panel is 460 CSS pixels wide inside a 320 pixel viewport. Without wrapping or scaling, how many pixels exceed the viewport?|140|Subtract the available width from the fixed panel width.
An empty live region exists before three updates. The final message is Saved. What visible text should remain after replacing each message?|Saved|Replacing text leaves only the current status in the document.`,
 studio12:`A target is at x = -3. The camera must sit 8 units to its right. What is the camera x coordinate?|5|Start at the target and add the horizontal offset.
The hull and beacon use different materials. Change only the hull material from blue to green. The beacon starts gold. What colour is the beacon now?|gold|The change affects the hull alone.
A parent is at x = 7. Its child is locally at x = -2 with no rotation or scaling. What is the child world x?|5|With translation alone, add the local offset to the parent position.
A frame takes 125 milliseconds. Enter the time in seconds as a decimal.|0.125|Divide milliseconds by a thousand before using a per-second velocity.
A boat starts at x = 8 and moves at -4 units per second for 0.5 seconds. What is its new x?|6|Multiply signed velocity by elapsed time and add the displacement.
One render occurs after each update. How many draws follow 6 updates?|6|A single draw per update shows each completed frame once.
A 0.24 second spike is clamped to 0.05 seconds. At 20 units per second how far does the object move in this frame?|1|Apply the time cap before multiplying by speed.
The bow extends one unit to the right of the boat centre. A wall stands at x = 9. At what centre x does the bow first touch it?|8|At contact the bow is at nine. The centre is one unit behind it.
A frame budget is 16 ms. Updating takes 5 ms and drawing takes 14 ms in sequence. By how many ms is the budget exceeded?|3|Add the sequential costs and subtract the frame budget.`,
 studio13:`Only pushes start the build. The events in order are tag, push, review, push. How many builds start?|2|Evaluate the event condition separately for each trigger.
A runner starts clean. The cache stores locks A and C. For requests B, C and A, how many existing entries match?|2|An exact key match reuses the cached dependencies for that lock.
A job reads REV=r17. Another push produces r18 before checkout. Which revision must the first job fetch?|r17|Pin the checkout to the triggering revision so later pushes do not change its input.
Packaging requires both unit and lint. Of these pairs, how many allow packaging? Pass/pass, pass/fail, fail/pass.|1|All required checks must succeed in the same run.
Build job B uploads package f42, then job C uploads f43. A reviewer downloads the output of B. Which package should appear?|f42|The source job identifies the artifact independently of upload time.
QA approved package R2, then the branch advanced to R3. Which package can ship under the existing approval?|R2|Approval applies to the bytes that were tested.
One test fails. Two reporting jobs use always, and one normal job needs the failed test. How many of those three jobs can run?|2|Always permits a report after failure. A normal dependency blocks its consumer.
The staging deployment used artifact A7. Production must promote identical bytes. Which artifact ID should production consume?|A7|Use the same immutable artifact in both deployments.
The saved stable release is r8. A deployment of r9 fails its smoke test. Which release should the rollback restore?|r8|Return to the last known working state before attempting another rollout.`,
 studio14:`Five jobs receive consecutive IDs starting at zero. What ID is assigned to the fourth job?|3|An index counts earlier jobs, so the first job has no predecessors.
An async function logs A, awaits a resolved promise and logs B. Its caller starts it without waiting, then logs C. Enter the three letters in order with no spaces.|ACB|The first log happens synchronously. The continuation waits for the current stack to finish.
Jobs 0 through 5 are queued. Cancel IDs 1 and 4 before they start. How many jobs remain?|4|Remove each distinct cancelled ID once.
Two tasks read counter 8 before either writes. Both write their saved value plus one. What is the final counter?|9|Both tasks compute from the same stale value, so the later write loses one increment.
Three jobs start together and take 2, 5 and 3 seconds. When can a successful wait for all finish? Enter seconds.|5|The slowest concurrent job determines when all results are available.
A FIFO queue receives IDs 9, 4 and 6 in that order. One ID is removed. Which ID will be taken next?|4|Take the earliest arrival first. After removing 9, the next arrival is 4.
Seven equal jobs share two workers. Each job takes one tick. What is the earliest tick when all jobs finish, starting at tick 0?|4|Pair jobs into waves and include a final wave for the unpaired job.
Three promises settle. One rejects. How many entries does the array returned by awaiting Promise.allSettled contain?|3|Both fulfilments and rejections have entries, in input order.
Starting at 0, A reads, A increments and writes, B reads, B increments and writes. What is the final value?|2|Here the second read observes the first write, so neither increment is lost.`,
 studio20:`A figure holds a rectangular grid of 3 rows and 2 columns of plots. How many Axes objects are needed?|6|Each occupied grid cell gets one plotting area.
Hourly points start at 06:00 and end at 10:00 inclusive. How many timestamp values should be on the data series?|5|Include both endpoints when counting the hourly samples.
The y data measures power in watts. A label reads Power (W). Which single letter identifies the unit?|W|Putting the unit next to the quantity makes the scale interpretable.
Plot lines labelled Bay and Hill. Build the legend, then add a line labelled Cove without rebuilding the legend. How many labels appear in the existing legend?|2|Bay and Hill existed at legend creation. Cove was added later.
A figure is 6 inches wide. Export at 120 dots per inch without cropping. How many pixels wide is the image?|720|Multiply the physical width by the export resolution.
One series is sampled at hours 1, 2, 4 and another at 2, 3, 4. How many times can you compare both without interpolation?|2|Compare values only where both series have an observation.
Values [2, 3, NaN, 6, 7] are plotted as a line. How many separate connected segments are visible?|2|The missing observation breaks the line instead of joining across the gap.
Two panels share x limits. The first changes the upper limit from 10 to 25. What is the second panel’s new upper limit?|25|A shared x axis propagates changes to its viewing range.
Two lines use the same grey. One is solid and the other dashed. How many distinct line patterns remain in greyscale?|2|Different strokes preserve a visual distinction when colour is unavailable.`,
 studio21:`A chart returns data with two traces and layout with one title. Which property would you edit to rename the whole chart, data or layout?|layout|Trace values belong in data. The title is a chart-wide setting in layout.
The x array has [1,3,5] and y has [4,8,2]. What y value is paired with x = 3?|8|The two arrays are paired at matching indices.
One scatter trace uses lines. A second uses markers. A third uses lines+markers. How many request explicit point symbols?|2|Markers are visible wherever the mode includes them.
A hover label is "%{y} W". What is shown for y = 18? Include the unit.|18 W|The placeholder is replaced by the current point’s value and the literal unit remains.
An offline export embeds its runtime and all three data traces. How many network requests for those resources should be required on opening?|0|Bundling the data and runtime lets the page open without a connection.
A chart keeps hours 6 through 9 inclusive. The data contains hours 5, 7, 9 and 10. How many points remain?|2|An inclusive window keeps points exactly on its boundaries.
Demand is [4, 8, 7] and supply is [3, 6, 9], both at hours [7, 8, 9]. At hour 8, which supply reading accompanies demand 8?|6|The second hour aligns the second reading from both series.
Highlight values strictly greater than 8 in [9,8,5,12]. How many points change colour?|2|A strict comparison excludes a point exactly at the limit.
A filter keeps three observations. The accessible table has one row per visible observation and a header. How many body rows should it show?|3|Keeping the table in sync gives readers access to the same filtered data.`,
 studio22:`A fare function should triple n. A test calls fare(4). What integer should it expect?|12|Compute the expected value from the requirement before running the implementation.
A valid group has 1 through 6 people. What is the smallest invalid integer above the limit?|7|The first value beyond an inclusive maximum is a useful boundary case.
Under default pytest discovery, a test module defines test_zero, check_full and test_empty. How many of these functions are collected?|2|Default test function names begin with test.
A test uses pytest.raises(ValueError) but the call returns normally. How many of the one expected exceptions were raised?|0|Returning normally fails a test that requires an exception.
Two independent tests each write result.txt under their own tmp_path. How many separate files are written?|2|Each test receives a fresh temporary directory, even if the filenames match.
Three tests use the same function-scoped fixture once per test. How many times does setup run?|3|Function scope creates the fixture separately for each test.
A single parametrized test receives four rows. Two use the same port but different party sizes. How many test cases run?|4|Each row is a separate test case, even when some values repeat.
A fake clock starts at 80 seconds. The test advances it by 15. What time should the patched clock return?|95|The injected clock changes only when the test advances it.
A regression allowed zero passengers. Requirements permit positive integers only. Which single integer reproduces that exact bug?|0|A focused regression case fails under the old boundary rule and passes after the correction.`,
 studio23:`A React component calls useState and handles clicks in a server-first app. Type the two words of the client directive, without quotes.|use client|The directive marks the boundary where interactive browser code can start.
An occupancy starts at 6. Two valid Leave clicks each subtract one from the previous state. What does the display show?|4|Each functional update receives the count produced by the last update.
The server supplies start = 5. Each seat costs three credits. What total should the first render display before any click?|15|Initialize from the supplied prop and derive cost from the current occupancy.
There are 5 passengers and a limit of 8. Each successful Pair click adds two. After two attempts, how many are aboard?|7|Once only one seat remains, the pair action becomes unavailable.
Count starts at 3. Two calls to setCount(n => n + 2) are queued. What is the final count?|7|React processes functional updates in sequence, passing the previous result forward.
A server component reads a list of 7 routes and passes only the first 3 to a client control. How many route records cross that boundary?|3|Only the selected prop values need to be serialized for that control.
A route loads two arrays containing 4 and 3 unique trips with no overlap. After concatenation, how many trip rows should render?|7|Both sets of results are present once the two loads complete.
A pending panel shows Loading. The request then succeeds with the text Boarded. What text should replace the fallback?|Boarded|When the suspended content becomes ready it replaces the loading state.
A cached total is 6. Two bookings are saved and the route is revalidated from the updated store. What total should the fresh render show?|8|Revalidation lets the render read the new stored total.`,
 studio24:`An app registers GET /health and GET /port. The requests are GET /health, POST /health and GET /port. How many match a registered route?|2|Both GET requests match. POST uses a different method.
The decoded JSON body is {"party":0,"limit":4}. What number is in req.body.party?|0|The key is present. Its value is zero.
The handler runs res.status(201).json({action:"create"}). Which number belongs on the HTTP status line?|201|The status is set before the JSON body is sent.
A request contains port = "  North Bay  ". What string does port.trim() return? Omit quotes.|North Bay|Trimming removes outer whitespace while retaining the internal space.
Only positive integers are accepted. Of [0, 2, 3.5, -1, 5], how many requests pass?|2|Check integrality and positivity separately.
Two middleware functions append A and B in registration order, calling next each time. The route appends C. What three-letter log results?|ABC|Calling next continues through the stack in order.
The handler passes an error to next. An error handler sends status 422. What HTTP code reaches the client?|422|The error handler determines the response after the route forwards the failure.
A counter starts at zero with capacity 8. Requests for 5, 4 and 2 seats arrive in order. Reject a whole request if it does not fit. How many seats are used at the end?|7|Five fit. Four more would exceed capacity, so the counter stays at five. Two then fit.
The contract expects status 201 and a field id. A response has status 201 and only a name field. How many of these two checks fail?|1|The correct status does not guarantee the response body has every required field.`,
 studio25:`A ref starts at 2. Execute count.value += 3. What number will a render function read from count.value?|5|A ref stores its current value in its value property.
A computed value reads limit - count.value. With limit 9 and count.value 4, what is displayed?|5|Computed output is derived from the current reactive input.
A counter starts at 1. Undo subtracts one but stops at zero. What count remains after three attempts?|0|The lower bound prevents an extra undo from creating negative bookings.
A Pair control is disabled when n + 2 > limit. With a limit of 9, what is the largest count at which another pair fits?|7|An exact fit remains allowed because the comparison is strict.
A button receives an onClick function that adds one. The component renders three times before any clicks. How many increments have happened?|0|Passing a function defers its work until the event occurs.
A fare is three credits per ticket minus one credit per complete group of three. What is the computed price for seven tickets?|19|Compute the base fare first, then subtract one discount per full group.
A parent passes count = 4 to a child that displays count * 2. The parent changes count to 6. What number appears now?|12|The display recomputes from the updated prop supplied by the parent.
The child emits save twice. The parent increments a counter once per save event. Starting at 1, what does the parent now store?|3|The parent owns the state and applies both emitted requests.
A test mounts a counter at 2, clicks once and waits for the reactive update. The click adds four. Which number should the assertion find?|6|The rendered text reflects the changed state after the update flushes.`,
 studio26:`A linear scale maps 0 to 0 and 8 to 120 pixels. How many pixels represent 6?|90|Use the same fraction of the output range as the input occupies in the domain.
A new SVG has width 300 and height 140. With 20 pixels of margin on each side, how wide is the inner plot?|260|Subtract both the left and right margins from the outer width.
A chart joins rows by port name, one bar per port. A new row for Cove joins the original Bay and Hill rows. How many bars should the chart show now?|3|Bay and Hill retain their bars. Cove adds one more.
The first row starts at y = 6 and row spacing is 14. What is the y position of the fourth row?|48|Three gaps separate the fourth row from the first.
A chart receives 2500 watts. The axis uses kilowatts. What value should enter the scale?|2.5|Divide watts by a thousand before plotting kilowatts.
The domain runs from 0 to the largest reading in [2, 11, 6, 4]. What is the upper bound?|11|The maximum bounds every reading, regardless of input order.
Ticks appear at 0, 5, 10, 15 and 20. How many intervals lie between the first and last tick?|4|Neighbouring tick marks share interval boundaries.
Existing bar keys are A, B and C. New keys are C, B and D. How many bars keep the same data identity?|2|A keyed join reuses marks for keys present in both sets.
A chart has 5 focusable marks. The user tabs to the first, then advances twice. Which one-based mark receives focus?|3|Keyboard navigation moves one focus target per step.`,
 studio27:`Two buttons match .save. Their ids are first and second, in that order. What is the value of root.querySelector(".save").id?|first|A single-element query returns the first match in document order.
Storage holds the string "07" for dock. What text comes back from getItem("dock")? Omit quotes.|07|Reading storage preserves the original characters until an explicit conversion.
An element contains Bay. The program assigns textContent = "Hill" then textContent = "Pier". What text remains?|Pier|Each assignment replaces the previous text.
Two setItem calls write the same key, first A and then B. How many distinct keys did these writes create in empty storage?|1|Writing an existing key replaces its stored value.
A text field has one input listener. Four input events arrive. No listener is removed. How many times does it run?|4|A registered handler runs once for each matching event.
Storage contains Old. A write of New throws before changing anything. What value can still be read from that key?|Old|A failed write leaves the previously stored value in place.
A resize callback receives a content width of 480. Two equal panels use that width without a gap. What width does each receive?|240|Divide the measured space between the panels.
Requests A and B start in order. A is cancelled and its response is ignored. B succeeds. Which request can supply the displayed result?|B|Ignoring outdated work prevents a late response from replacing newer data.
The saved port is Hill and the initial fallback is Bay. After a successful restore, what port should the control display?|Hill|The saved value overrides the default when restoration succeeds.`
}

// A cue before each practice question. The learner can use the rule on
// the new values without opening a solution or making a failed attempt.
const recallRules={
 studio2:[
  "cd .. removes the last folder from the path. pwd displays the resulting path.",
  "Plain ls skips names beginning with a dot. Add -a to see those names too.",
  "head -n 1 reads exactly the first line, even when that line is a header.",
  "grep prints each matching line once. Two identical matches still occupy two lines.",
  "Replace each quoted variable with its current value. echo separates arguments with a space.",
  "Expand the interpreter variable and keep the script path after it. Redirection saves the resulting line.",
  "Read $? immediately after the command. It holds the exit code that command returned.",
  "After cd, use the new directory as the starting point for a relative filename.",
  "A single > replaces file contents. A double >> appends. Each echo writes a line."
 ],
 studio3:[
  "HEAD identifies the current snapshot. Editing working files alone leaves that snapshot alone.",
  "Staging copies the current bytes into the index. A plain commit reads that copy.",
  "A new commit advances the checked-out branch. Other branch names stay where they were.",
  "git diff --staged shows the change from HEAD to the index. Read the new side of that comparison.",
  "Cross staged paths off the list of changed files. Look for any remaining edits.",
  "Compare the filenames changed on each side. Separate paths allow both sets of edits to survive.",
  "After choosing the final file contents, stage the resolved path just as you would for a new snapshot.",
  "Fetching updates origin's tracking reference while your own branch keeps its current tip.",
  "A revert adds a snapshot with the inverse edit. Include that new snapshot in the count."
 ],
 studio6:[
  "A primary key must be unique. A rejected insert leaves the existing row in place.",
  "Test the boundary itself. A greater-than-or-equal condition accepts equality.",
  "Each foreign key must identify an existing parent. Compare each proposed key against the parent list.",
  "Read a compound index from left to right. The first listed column leads the index.",
  "Apply requests in sequence. Once the condition fails, the update leaves the row alone.",
  "ROLLBACK discards all changes since BEGIN. Start again from the last saved value.",
  "A default fills the new column in each old row. COUNT(*) counts rows, including those with default values.",
  "In this SQLite plan the name after USING INDEX identifies the index chosen for lookup.",
  "Check each original identifier against the restored set. Equal counts can conceal a substitution."
 ],
 studio7:[
  "At least includes the stated boundary. Compare every ratio with that minimum.",
  "The focus indicator moves to the control that would receive the next key press.",
  "The value of for on the label must match the input id exactly.",
  "In a form, distinguish a button for a local action from a submit or reset control.",
  "A status update replaces the previous text with the latest message.",
  "Read aria-describedby as a list of ids separated by spaces. Follow each one to its text.",
  "For a same-page link the hash introduces the fragment. Only the characters after it belong to the target id.",
  "Compare panel width with available width. The excess will fall outside the viewport.",
  "Replacing a message leaves the latest text in the live region."
 ],
 studio12:[
  "Moving right increases x. Add the offset to the starting coordinate, keeping its sign.",
  "Each mesh uses its assigned material. Track which object owns the edited material.",
  "With translation alone, add a child's local offset to its parent's position.",
  "One second contains 1,000 milliseconds. Divide by 1,000 to express a frame duration in seconds.",
  "Multiply the signed velocity by seconds elapsed, then add that change to the starting position.",
  "Match each completed update with its draw. Count only completed frames.",
  "Use the smaller of elapsed time and the cap before multiplying by speed.",
  "Add the bow offset to the centre to find its leading edge. For first contact the edge must equal the wall position.",
  "Add the sequential times first. Only the portion above the budget is an overrun."
 ],
 studio13:[
  "Count only events that match the workflow trigger.",
  "A cache hit needs an exact key match. Check each requested key against the saved set.",
  "Use the revision attached to the event that started this run. Later pushes belong to other runs.",
  "A job requiring two successful checks can run only when both pass in the same run.",
  "Find the job named by the download and follow its upload.",
  "Approval belongs to the reviewed artifact. A later revision needs its own check.",
  "An always job can run after failure. Normal dependent jobs require success.",
  "Promote the exact artifact that passed staging. Rebuilding could change its bytes.",
  "After a failed smoke test, restore the recorded stable release."
 ],
 studio14:[
  "With zero-based IDs the first job is numbered zero. Advance once for each later job.",
  "Work before await runs immediately. The caller finishes its synchronous work before the continuation runs.",
  "Start with every queued id, including both endpoints. Remove the cancelled ids.",
  "Each task computes from the value it read. Writing later can overwrite another task's update.",
  "Concurrent jobs overlap. A successful wait for all finishes at the last completion.",
  "FIFO means first in, first out. Remove the oldest arrival before inspecting the front again.",
  "Each worker handles one job per tick. Count a partial final batch as a whole tick.",
  "allSettled gives each submitted promise an entry, including a rejected promise.",
  "Record the value at each read. An increment changes the shared counter only when the task writes."
 ],
 studio20:[
  "Each occupied grid cell contains one Axes. Multiply the row and column counts for a full grid.",
  "Include both endpoints. A single one-hour interval has two timestamps.",
  "The axis name gives the quantity. The letters in parentheses identify its unit.",
  "Legend creation collects the labels present at that time. A later line needs a refreshed legend.",
  "Multiply the width in inches by the number of dots per inch to get the pixel width.",
  "Compare readings directly only where a timestamp occurs in both series.",
  "NaN breaks a plotted line. Count continuous runs of valid measurements.",
  "With shared horizontal limits, changing the x range on one panel updates its partner.",
  "Compare the line patterns as well as the colours. A pattern can distinguish otherwise similar series."
 ],
 studio21:[
  "Use the traces for measurements. The chart title applies to the figure as a whole.",
  "Find the position of the requested x value and read y at that same position.",
  "A mode can show lines, markers or both. Include mixed modes when counting visible points.",
  "Replace the y placeholder with the reading. Keep the literal space and unit after it.",
  "Embedded resources are already in the file. Only external resources need to be downloaded.",
  "Check each hour against both limits. Inclusive limits keep boundary readings.",
  "Locate the hour on the common axis. Use that same position in each series.",
  "Strictly greater excludes a value equal to the threshold.",
  "The table mirrors the filtered chart. Match each visible observation to its own data row."
 ],
 studio22:[
  "Calculate the expected value from the written rule independently of the implementation.",
  "Find the inclusive upper limit and move one integer above it.",
  "Pytest looks for a test prefix on each function in a test module.",
  "A raises check passes only when the expected exception actually occurs.",
  "Each tmp_path belongs to a separate test. A filename within it is local to that directory.",
  "A function-scoped fixture starts fresh for each test that requests it.",
  "One row of arguments makes one run, even if another row has a value in common.",
  "Advance the fake time by exactly the simulated delay.",
  "Choose an input that was accepted by the faulty code and should have been rejected."
 ],
 studio23:[
  "An interactive component needs the client boundary directive at the start of its module.",
  "Start from the initial state. Apply each valid click to the previous count.",
  "Calculate the first display from the supplied starting value before any events.",
  "Try the group as a whole. A request exceeding the limit leaves the current count alone.",
  "A functional update receives the result of the previous update in the queue.",
  "Trace the subset passed to the browser. Other records stay on the server.",
  "Combine the records returned by both loaders. With no overlap, add the lengths.",
  "A loading fallback is temporary. The resolved content replaces it.",
  "Revalidation reads updated data. Include every saved change since the cached value."
 ],
 studio24:[
  "Match both the HTTP method and the path for each request.",
  "After JSON parsing, select the field by its name. A zero is a supplied number.",
  "The argument of status sets the HTTP status. json supplies the response body.",
  "trim removes whitespace at either end. Keep spaces between words.",
  "Apply both rules. The number must be whole and above zero.",
  "Follow handlers in registration order. Each next call hands off to the next handler.",
  "Forwarding an error hands the response to error middleware. Read its status setting.",
  "Compare each party with the remaining capacity. Add an accepted party before checking the next one.",
  "Check status and body independently. A passing status alone leaves the body unchecked."
 ],
 studio25:[
  "A ref stores its current number in .value. The += operator adds to that number and saves the result.",
  "Read the latest count from the ref before subtracting it from the limit.",
  "Apply one undo at a time. Stop reducing the count at its lower limit.",
  "An exact fit is allowed. Subtract the proposed group size from the capacity to find the last allowed count.",
  "Passing a function registers it for a future click. Rendering alone leaves the counter unchanged.",
  "Start with the full fare. Count complete groups and subtract one discount for each.",
  "When the parent supplies a new value, recompute the display using the new prop.",
  "Each emitted event invokes the registered parent handler once.",
  "After waiting for the update, read the count with the click applied."
 ],
 studio26:[
  "Find the pixels per unit by dividing the output span by the input span. Multiply by the reading.",
  "Subtract both horizontal margins from the available width.",
  "Count each distinct port in the new data. A new key needs its own mark.",
  "The first row is already at the starting position. Add one spacing for each move to a later row.",
  "A kilowatt equals 1,000 watts. Divide the reading by 1,000 before using the scale.",
  "Find the largest observation across the entire series, regardless of order.",
  "Every adjacent pair of ticks defines an interval. Start counting at the first gap.",
  "Keep a mark when its key appears in both sets. Changed order alone keeps identity.",
  "Begin at the first focused mark. Each additional Tab advances by one position."
 ],
 studio27:[
  "querySelector returns the first match inside the supplied root, in document order.",
  "getItem reads the saved string. Keep its original digits, including any leading zero.",
  "Assigning textContent replaces the previous text each time.",
  "A later write to the same storage key replaces the previous value.",
  "Each event invokes each active listener once.",
  "If a write fails before changing storage, the previous saved value remains.",
  "Use the width reported by the resize callback and split it equally between the panels.",
  "Ignore the cancelled response. Follow the active request through completion.",
  "Use the restored value on a successful read. The fallback is for missing data."
 ]
}


const prompts={
 studio2:"Follow changes to the current folder, environment and files in order.",
 studio3:"Track the working file, staged copy and commit separately.",
 studio6:"Follow each statement in order. Keep only the changes the database accepts.",
 studio7:"Check which elements and messages a person can actually reach.",
 studio12:"Sketch one frame. Mark the coordinate system, time unit or shared object.",
 studio13:"Trace the event and the exact dependencies of each job.",
 studio14:"List what each task reads and when its update becomes visible.",
 studio20:"Sketch the axes and label the units before counting.",
 studio21:"Separate data points, traces and the parts of the page that display them.",
 studio22:"Determine what gets set up, what runs and which assertion should hold.",
 studio23:"Trace the initial render and apply each update in order.",
 studio24:"Follow the request from method and path through to the response.",
 studio25:"Separate the stored value from the display derived from it.",
 studio26:"Mark the input, the mapping and the visible result.",
 studio27:"Track the selected element, the stored value and the event in order."
}

function earlierTask(c,j){
 const title=c.units[j].title
 const past=c.lessons[j*10+9].foundation
 const guide={title:"Recall · "+title,idea:past.guide.idea,
  sample:past.guide.sample,trace:past.guide.trace}
 let t
 if(c.id==="studio1"){
  t=debugRecall(j,guide)
 }else if(pythonBanks[c.id]){
  t=projectRecall(c,j,guide)||pythonRecall(c,j,guide)
 }else if(past.task.spec.dotnet){
  const [setup,output]=past.task.spec.replay.at(-1)
  const sample=past.task.spec.reportProbe||past.task.answer.split("\n")[0]
  const source="What does this line print? Keep JSON quotes. Boolean results use True or False.\n"+setup+"\n"+sample
  t=predict(guide,[source,output.split("\n")[0],past.guide.idea])
 }else{
  const [question,answer,why]=questions[c.id].split("\n")[j].split("|")
  const rule=recallRules[c.id][j]
  guide.trace=rule
  t=predict(guide,[question,answer,why])
  const numeric=/^-?(?:0|[1-9]\d*)(\.\d+)?$/.test(answer)
  t.customHint=numeric?"Enter a number without units.":"Type the requested value. Keep its original spelling."
  const check=t.evaluate
  t.evaluate=s=>{
   const value=s.trim()
   const ok=numeric?/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)&&Number(value)===Number(answer):value===answer
   return check(ok?answer:value)
  }
 }
 t.prerequisiteLessons=[(j+1)*10]
 t.caption=guide.title
 t.hint=prompts[c.id]||t.customHint
 return t
}

export function mixEarlier(c,r,lesson){
 const {j,k}=r
 const {task}=lesson
 // Retain the checked, incomplete starter as an optional hint. Learners
 // who open it can still keep their own code in the editor.
 if(!pythonBanks[c.id]&&[4,5,8].includes(k)&&task.start){
  task.scaffold=task.start
  task.start=""
  lesson.mode="Practice"
 }
 if([3,7].includes(k)&&task.start&&task.l&&!task.lab){
  task.reproduce=true
  lesson.mode="Debug"
 }
 if(k!==6||!j)return
 lesson.recall=earlierTask(c,j-1)
 lesson.mode="Mixed practice"
}
