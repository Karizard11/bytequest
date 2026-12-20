import {seriesEdges} from "./series-course"
import {designEdges} from "./design-course"
import {workshopEdges} from './workshop-batch'
import {fieldEdges} from './field-course'
// Each follow-up is a prediction, followed by the correct response, two
// distractors and a debrief. Python and JS also run this input in the worker.
export const cases = {
  ...fieldEdges,
  ...workshopEdges,
  ...designEdges,
  ...seriesEdges,
  devops: [
    ["A job has no needs. When can it start?","Immediately","After the last job","After approval","Only listed dependencies delay a job."],
    ["Which file crosses a job boundary?","The uploaded artifact","Every local file","Only the log","Each job starts fresh and downloads the declared artifact."],
    ["A test exits 1. What happens to its normal dependent?","Skipped","Retried","Passed","A nonzero exit blocks normal dependent work."],
    ["What runs a report after both success and failure?","when always","when success","when failure","Always lets the report capture both outcomes."],
    ["The lock file changed. What happens to a cache keyed by it?","Miss","Hit","Automatic release","A new dependency pin needs a fresh installation."],
    ["Which package belongs on staging?","The tested download","A fresh rebuild","An older cached copy","Promoting the same bytes preserves the evidence from testing."],
    ["The new client passes and the old client fails. What should a gate requiring both do?","Hold release","Promote","Ignore the old client","Every required client must pass before promotion."],
    ["Two errors occur under a limit of at most two. Does the gate pass?","Yes","No","Only at zero traffic","An inclusive maximum allows the boundary value."],
    ["A production probe fails. Which release should rollback restore?","Last stable","Newest untested","Failed candidate","Rollback restores the previous working release."],
    ["A pilot was skipped after a staging failure. Is a direct failure handler for the pilot triggered?","No","Yes","Only on weekdays","A skipped job did not itself fail."]
  ],
  containers: [
    ["The main process exits. What happens to the container?","It stops","It builds again","It waits for traffic","A container runs while its main process is alive."],
    ["Which instruction runs at build time?","RUN","CMD","EXPOSE","RUN changes the image during the build."],
    ["An early COPY changes. What happens to later layers in this model?","Rebuilt","Reused","Deleted forever","Later layers depend on the changed input."],
    ["What retains notes after replacement?","A named volume","A process variable","A port","The named volume outlives the temporary instance."],
    ["A database has started and is still warming up. What condition should the API wait for?","service_healthy","service_started","No condition","A passing health check indicates readiness."],
    ["Which pod labels must match a Deployment selector?","Template labels","Image tags","Port names","The selector identifies pods created from the template."],
    ["A service maps 80 to 8080. Which port does the process use?","8080","80","Both are required","The process listens on the target port."],
    ["What can change a site name while keeping the image?","An environment entry","A new selector","An extra replica","Runtime settings can vary independently of the image."],
    ["With zero unavailable and a failing probe, what keeps serving?","Previous pods","Failed pods","No pods","Old copies stay until healthy replacements can take over."],
    ["Which change requests a rollback in this lab?","Restore the prior image","Remove readiness","Increase surge","The declared image determines the intended version."]
  ],
  iac: [
    ["Can two resources share a name in this lab?","No","Yes","Only stores","Plans use the name as a unique identity."],
    ["Which value follows the workspace input?","var.size","2","A quoted number","The input is resolved separately for each workspace."],
    ["A live resource disappears from the declaration. What action appears?","Destroy","Keep","Create","The planner compares live names with the desired inventory."],
    ["Which comparison reveals drift?","Saved and live","Desired and budget","Owner and size","Drift is a change since the saved observation."],
    ["A depends on B and B depends on A. What happens?","Cycle error","A goes first","B goes first","Neither prerequisite can complete first."],
    ["How many resources do two station modules produce?","Four","Two","Six","Each instance creates a network and a service."],
    ["The lock matches but the revision is stale. Can the plan proceed?","No","Yes","Only for workers","A current revision is required alongside the lock."],
    ["Can a snapshot override live protection?","No","Yes","Only when resizing","Protection still blocks replacement of the live store."],
    ["A plan costs 12 with a budget of 12. What happens?","Within budget","Over budget","Cost unknown","The ceiling allows a cost equal to the budget."],
    ["A successful plan is repeated against the completed inventory. What should it show?","Only keep actions","All creates","All replacements","Matching actual and desired resources require no changes."]
  ],
  sre: [
    ["A booking is fast but incomplete. Is it good?","No","Yes","Only at night","Completion is required by the booking indicator."],
    ["Which row determines the latest status?","Highest time","First row","Last displayed row","Rows may arrive out of order. Use the timestamp."],
    ["For ten samples, which sorted rank supplies p95?","Tenth","Fifth","Ninth","Round 9.5 up to rank ten in nearest-rank sampling."],
    ["Which comparison helps locate a slow dependency?","Component tails","Only the total count","The service name length","Separate latency tails reveal where slow calls cluster."],
    ["Ten requests at 90% allow how many failures?","One","Two","Zero","Ten percent of ten is one allowed failure."],
    ["For a two-window rule, what does a quiet interval do?","Reset the streak","Trigger immediately","Double the count","The high windows must be consecutive."],
    ["Four workers each handle 30. One is lost. What remains?","90","120","30","Three healthy workers provide 90 units of capacity."],
    ["Which response addresses overload in this lab?","Scale","Rollback","Reroute","Extra worker capacity addresses the load scenario."],
    ["One booking works after mitigation. What is still needed to verify recovery?","Another successful booking","A new incident","A fresh alert","Two consecutive booking checks confirm recovery."],
    ["Does mitigation change the original request history?","No","Yes","Only partial responses","The historical log is retained for investigation."]
  ],
  gitops101: [
    ["You stage a file, edit it again and commit. Which version is saved?","The staged version","The latest working copy","Both versions","Commit reads the index. Run git add again to include a newer edit."],
    ["What stays after git restore --staged on a modified file?","The working edit","An empty file","A new commit","Unstaging resets the selection while preserving your working file."],
    ["How many new commits does a fast-forward create?","Zero","One","Two","The target pointer moves to an existing commit."],
    ["A teammate pushes. Which reference changes locally when you fetch?","origin/main","main","HEAD","Fetch refreshes the remote-tracking reference. Integrate separately."],
    ["You amend only the message. What changes?","The commit ID","All parent IDs","Every file","The commit contains the message, so its identity changes."],
    ["Both sides agree on a resolution. What follows editing the conflicted file?","Stage the resolution","Fetch again","Switch branches","Adding the resolved file records that the conflict has been settled."],
    ["A private commit is replayed onto a different parent. Which detail must change?","Commit ID","File names","Commit subject","The parent is part of the commit, so the replay creates a new identity."],
    ["Which bisect boundary moves after marking a midpoint good?","The known good boundary","The known bad boundary","Both boundaries","The latest passing revision rules out the older part of this search."],
    ["You commit a patch on stable. Where does the earlier v1.0 tag point?","The original release","The patch","The latest main tip","A lightweight release tag stays on the commit it named."],
    ["What does cherry-picking one ordinary commit transfer?","Its change relative to its parent","The entire branch","All tags","A cherry-pick applies the selected change on top of the receiving line."]
  ],
  linux: [
    ["After cd logs, what does cd .. select?", "/work", "/work/logs", "/", "Two dots select the parent of the current folder."],
    ["A log contains only OK rows. What will wc -l < alerts print after filtering?", "0","1","No output","The redirect still creates an empty file. wc reports a zero count."],
    ["REGION is set to empty text. Which test succeeds?", '[ -z "$REGION" ]','[ -n "$REGION" ]','[ -f "$REGION" ]',"The -z test checks for a zero-length string, even when the variable exists."],
    ["A job is listed as [2] 38 Running watch. Which number identifies its process?", "38","2","Both","The bracketed number is local to the job list. The next number is the PID."],
    ["A file has just one line. How many lines do head -n 1 and tail -n 1 print together?", "2","1","0","Each command reads the same line independently."],
    ["A warning appears twice with an OK row between. What lets uniq -c count both together?", "Sort the labels first","Run uniq first","Use head -n 1","uniq groups neighbours. Sorting puts equal labels together."],
    ["What time does 5 0 * * * specify?", "00:05","05:00","Every five minutes","The minute comes first. Hour zero is midnight."],
    ["An empty ready file exists. Which test succeeds?", "[ -f ready ]","[ -s ready ]","[ ! -f ready ]","A zero-byte file still exists. The size test fails."],
    ["Why put manifest outside the restored folder?", "To keep it out of its own listing","To sort the names","To make the backup writable","The shell creates a redirected output file before find starts listing."],
    ["The input exists but has no bytes. Which file should supply the report?", "backup/service","The empty input","reports/old","The size test fails for empty and missing inputs. Both use the fallback."]
  ],
  py: [
    ["Mia Rose boards at Pier 7. How many output lines are there?", "4","6","2","A space inside a reply stays on the same line. Two labels and two replies make four lines.",
      [["Mia Rose","Pier 7"],"Welcome\nMia Rose\nDock\nPier 7"]],
    ["You order zero maps at 7 each. What does the total line show?", "Total 2","Total 0","Total 9","The fixed charge of 2 applies once, even when quantity × price is zero.",
      [["maps","0","7"],"MAPS\nTotal 2"]],
    ["An unknown pass arrives with zero people and zero seats. Which message takes priority?", "Check pass","Invalid","Board","The pass check runs before either size check.",
      [["guest","0","0"],"Check pass"]],
    ["The weights are 1, 1 and 11. What is the loaded weight?", "2","1","13","Both 1s count. Only 11 is outside the allowed range.",
      [["1 1 11"],"Loaded 2\nWeight 2"]],
    ["With a limit of 2, A has no weight, B weighs 0 and C weighs 2. What goes aboard?", "C only","B and C","Nothing","Missing and zero weights fail the positive test. The upper limit is inclusive.",
      [[[ {tag:"A"},{tag:"B",weight:0},{tag:"C",weight:2} ],2],["C"]]],
    ["With a limit of 3, the lines are ‘a 3’, ‘x ?’ and ‘A 3’. Which tags survive?", "A, A","A once","None","Skip just the malformed line. Uppercasing two valid tags does not merge them.",
      [[["a 3","x ?","A 3"],3],[["A",3],["A",3]]]],
    ["Stock starts at 2. Apply +4, then 0, then undo. What remains?", "6","2","0","Zero is an accepted change. Undo removes that history entry and leaves the earlier addition.",
      [[2,[4,0,"undo"]],6]],
    ["Rows contain a blank, ‘ hi ’, ‘HI’ and ‘hi’. Which row numbers appear in the last report entry?", "2 and 4","3 and 4","1 and 3","Blank rows still have numbers. Every repeat points back to the first matching tag.",
      [[[""," hi ","HI","hi"]],[["HI",2,3],["HI",2,4]]]],
    ["Z has priority 02 and A has priority 2. Who comes first?", "A","Z","Neither row is valid","Both priorities become the integer 2. The tie is broken by name.",
      [["Z,02\nA,2\n"],"A,2\nZ,2\n"]],
    ["Read Bay 8, Hill 2, Bay 4. What is Bay’s latest change?", "−4","+2","+4","Use Bay’s own previous reading. Its change is 4 − 8, even with Hill between them.",
      [[["Bay,8","Hill,2","Bay,4"]],{Bay:[6,-4],Hill:[2,null]}]]
  ],
  js: [
    ["Start is the text ‘07’ and bonus is ‘3’. What is the total?", "10","073","73","Number converts both replies before addition, so the leading zero disappears.",
      [["Kit","07","3"],"Player Kit\nStart 7\nTotal 10"]],
    ["Two children attend for free, with no adults. Is Empty true or false?", "false","true","undefined","Empty depends on the ticket count, even when the cost is zero.",
      [["Day","0","2","0"],"Event Day\nTickets 2\nCost 0\nEmpty false"]],
    ["Kai has no score. Sol has 0. At index 1, which score appears?", "0","Pending","Unknown player","Index 1 selects Sol. Zero is a recorded score, unlike null or undefined.",
      [[[{name:"Kai"},{name:"Sol",score:0}],1],"Size 2\nPlayer Sol\nScore 0"]],
    ["Transform [1, 3] with factor 2 and bonus −3. What comes back?", "[0, 3]","[−1, 3]","[0, 0]","Multiply before adding the bonus. Clamp only the negative result to zero.",
      [[[1,3],2,-3],[0,3]]],
    ["Two entries for Bo score 5 and 6. With a minimum of 5, how many names are returned?", "2","1","0","Both scores qualify, including the boundary. Preserve duplicate names in feed order.",
      ['[{"name":"Bo","score":5},{"name":"Bo","score":6}]',[5],["Bo","Bo"]]],
    ...workshopEdges.js.slice(5)
  ],
  html: [
    ["A third route is a peer of Bay and Hill. Which heading suits it?", "h2","h1","h3","The page has one main heading. Sibling routes share the same heading level."],
    ["The link is #pine. Which destination matches?", 'id="pine"','id="#pine"','class="pine"',"The hash introduces a fragment in the URL. Only the name belongs in the id."],
    ["The skip link still says #work after main changes to id=desk. What should change?", "Use #desk","Use .desk","Use main as the URL","A skip link’s fragment must match the destination’s unique id."],
    ["Another event is added below Room. What keeps Room associated with its column?", 'th scope="col"','th scope="row"',"A bold td","The heading describes cells below it, so its scope is the column."],
    ["The gem image fails to load. Which attribute supplies its text alternative?", "alt","src","width","The alt text conveys the image’s purpose even when the file is unavailable."],
    ["The archive displays 2 June 1910. Which datetime value encodes that date?", "1910-06-02","1910-02-06","02/06/1910","Machine-readable dates put the year first, then the month and day."],
    ["The trip must submit Bay as the starting point but prevent edits. Which named text input works?", "readonly","disabled","placeholder only","A readonly text input still submits its value. A disabled input is omitted."],
    ["Fish and Veg can both be selected by mistake. What makes two radio buttons exclusive in one form?", "The same name","The same value","The same id","The name groups the buttons. Different values identify the chosen meal."],
    ["A passenger enters 5 in the seats field with min=1 and max=4. Which rule fails?", "Maximum","Minimum","Required","The field is filled in and above the minimum, but exceeds the allowed maximum."],
    ["Registration is 2 steps into 3. What happens when value is removed from progress?", "Progress becomes indeterminate","It shows zero","It shows completion","Omitting value signals an unknown amount of progress. Zero is a known amount."]
  ],
  css: [
    ["The root font size becomes 20px. How big is a 1.5rem heading?", "30px","20px","15px","Multiply the root size by 1.5. The setting follows the reader’s chosen size."],
    ["A card has 12px 20px padding and a 2px border on each side. How much wider is it than its content?", "44px","24px","40px","Left and right each add 20px of padding and 2px of border."],
    ["A non-shrinking 96px border-box item has 10px padding on each side and no border. What is its content width?", "76px","96px","116px","The declared width already includes both 10px insets."],
    ["Exactly at a 600px viewport, how many tracks does the crew grid have across?", "2","1","3","min-width includes equality. Three columns start at 1000px."],
    ["A paragraph uses unitless line-height 1.6. At a 20px font size, what is its line height?", "32px","20px","1.6px","A unitless line height multiplies the element’s font size."],
    ["A very long URL contains no spaces. Which declaration lets it wrap inside the panel?", "overflow-wrap: anywhere","white-space: nowrap","text-decoration: underline","The browser can break the URL where necessary, even without spaces."],
    ["A status panel has min-height 120px. Its contents need 190px with no height limit. What happens?", "It grows to fit","It clips at 120px","It shrinks the font","A minimum sets a floor. More content can increase the height."],
    ["A keyboard user tabs through the actions without a mouse. Which state can highlight the active button?", ":focus-visible",":hover",":visited","Keyboard navigation can trigger focus-visible without pointer movement."],
    ["A panel is narrow inside a wide window. What does its inline-size container query measure in horizontal writing?", "Panel content width","Window width","Screen height","The nearest eligible container supplies the available space for its descendants."],
    ["Toolbar items no longer fit on one line. Which setting lets them move to another row?", "flex-wrap: wrap","align-items: center","justify-content: space-between","Wrapping permits a new line. Alignment controls placement within the available space."]
  ],
  sql: [
    ["Ice and Sea each have a one-hour flight. Which flight survives the departure filter?", "Ice only","Both","Neither","The two-hour minimum applies only to the Sea branch of the OR."],
    ["Two pilots share a name and XP. What breaks the final tie?", "Pilot id","Insertion order","The shared name","The id makes the order deterministic even for identical names and XP."],
    ["One zone has flights of 1 and 3 hours. After filtering, what are its trips and total?", "1 trip, 3 hours","2 trips, 4 hours","2 trips, 3 hours","WHERE removes the short flight before the groups are counted and summed."],
    ["A base has no qualifying pilots. What should COUNT(p.id) report after the left join?", "0","1","NULL","The base survives, but the placeholder row has a null pilot id. COUNT(column) skips it."],
    ["A pilot has two flights of two hours each. Which risk band applies?", "High","Watch","Idle","Group first. The total of four meets the lower boundary for High."],
    ["The callsign is an empty string. Which expression uses the pilot’s name instead?", "COALESCE(NULLIF(callsign, ''), name)","COALESCE(callsign, name)","NULLIF(name, callsign)","NULLIF converts the empty text to NULL so COALESCE can pick the fallback."],
    ["A shift begins at midnight on May 2. Does it belong in the May 1 manifest?", "No","Yes","Only if it has a pilot","The upper boundary is exclusive. Midnight belongs to the following day."],
    ["A pilot has two flights and no shifts. What should the missing roster show?", "One Shift entry","Two Shift entries","One Flight entry","EXCEPT removes duplicates. Flights without a matching shift mean the shift is missing."],
    ["Three shifts start at the exact same moment. How many others does each row show?", "2","3","1","The window includes all three rows. Subtract one to remove the current shift."],
    ["Regional totals are 9, 9 and 4. Which dense ranks appear?", "1, 1, 2","1, 1, 3","1, 2, 3","Ties share a place. DENSE_RANK advances by one distinct total."]
  ]
};

export function projectSpec(spec,edge) {
  const row=edge?.[5];
  if(!row) return spec;
  if(spec.browserLab)return {...spec,browserLab:{...spec.browserLab,tests:[...spec.browserLab.tests,row]}};
  if(spec.webTest)return {...spec,webTest:{...spec.webTest,inputs:[...spec.webTest.inputs,row]}};
  if(spec.loader) return {...spec,loader:{...spec.loader,cases:[...spec.loader.cases,row]}};
  if(spec.logCases) return {...spec,logCases:{...spec.logCases,rows:[...spec.logCases.rows,row]}};
  const field=spec.stdin?"stdin":"rows";
  return {...spec,[field]:[...spec[field],row]};
}
