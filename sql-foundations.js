// Numbered workshops sit between the original three-stage lessons in sqlcourse.js.
const workshops=new Map()
function querySpec(answer){
 return {mode:"query",workshop:true,ordered:/\bORDER BY\b/i.test(answer),labels:/\bAS \w+/i.test(answer)}
}
function lab(n,title,why,requires,idea,sample,trace,topic,hint,answer,start="",change){
 const guide={title,idea,sample,trace}
 const spec=change?{mode:"change",workshop:true,change,ordered:true}:querySpec(answer)
 const task={caption:title,guide,application:true,l:{lang:"SQL",answer},topic,start,answer,spec,hint,why}
 const mode=n%10===0?"Mini-project":change?"Data change":start?"Debug":n%10===7?"Mixed review":"Write"
 workshops.set(n,{mode,guide,task,requires})
}
export function sqlFoundation(n){return workshops.get(n)}
// Predictions always use the visible starting records. A fresh query follows.
function predict(n,sql,columns,correct,wrong1,hint1,wrong2,hint2,why){
 workshops.get(n).prediction={sql,columns:columns.split(" "),rows:[correct,wrong1,wrong2],hints:[hint1,hint2],why}
}
export function sqlPrediction({prediction,guide},question){
 const {sql,columns,rows,hints,why}=prediction
 const keys=rows.map(values=>values.map(row=>JSON.stringify(row)).join(" / ")||"No rows")
 const tables=Object.fromEntries(keys.map((key,i)=>[key,{columns,values:rows[i]}]))
 return {...question("Which result table will this query return on the starting records?\n"+sql,keys[0],keys.slice(1),why),
   guide,tables,spec:{workshop:true},feedback:{[keys[1]]:hints[0],[keys[2]]:hints[1]}}
}
const write=(table,verb,end)=>({table,verb,end})

// 1 · Read the records and filter precisely.
lab(4,"Read the flight log",
  "Each row describes one flight. Selecting just zone and hours hides the other columns without changing any records.",[1,2],
 "A column identifies a property. Each flight has its own id and a pilot_id pointing to a person.",
 "SELECT id, pilot_id FROM flights;","The first two flights belong to the same pilot. Flight ids still differ.",
 "Return zone then hours for every flight. Keep repeated values.","List two column names separated by a comma. Use the table that records time.",
 "SELECT zone, hours FROM flights;")
predict(4,"SELECT id, zone FROM flights WHERE hours = 4;","id zone",[[4,"Ice"]],[[3,"Ice"]],"Read the id of the flight, not its pilot.",[[1,"Ice"],[4,"Ice"]],"Check the hours condition for each ice flight.","Only flight 4 lasted exactly four hours.")
lab(5,"Separate names from values",
  "The column name tells SQLite where to look. The number 40 is the value it compares against each pilot’s score.",[1,2],
 "Single quotes create a text value. Bare column names read from the row.",
 "SELECT name, 'name' FROM pilots;","The first cell changes with the person. The second always says name.",
 "Repair the query to return pilot names for people with 40 XP.","Keep the comparison numeric. Check whether the selected value can change with each row.",
 "SELECT name FROM pilots WHERE xp = 40;","SELECT 'name' FROM pilots WHERE xp = 40;")
lab(6,"Group route conditions",
  "The parentheses make the duration rule apply to both zones. Without them, a short trip in the first zone could slip through.",[3],
 "AND is evaluated before OR. Parentheses let a test apply to both alternatives.",
 "SELECT id FROM flights WHERE (zone='Sea' OR zone='Sky') AND hours>1;","Short flights are excluded from both zones.",
 "Return flight ids in Sea or Ice with at least 3 hours. Repair the filter that lets short Sea trips through.","Group the two zone comparisons together before testing the duration.",
 "SELECT id FROM flights WHERE (zone='Sea' OR zone='Ice') AND hours>=3;",
 "SELECT id FROM flights WHERE zone='Sea' OR zone='Ice' AND hours>=3;")
lab(7,"Read an open interval",
  "A trip of exactly one hour or exactly four hours falls outside this interval. Both ends use strict comparisons.",[2,3],
 "Strict comparisons leave the endpoints out.",
 "SELECT id FROM pilots WHERE xp>10 AND xp<40;","A score of 10 or 40 lies outside the result.",
 "Return flight id and hours for durations strictly between 1 and 4 hours.","Write a lower and an upper test against the same column.",
 "SELECT id, hours FROM flights WHERE hours>1 AND hours<4;")
predict(7,"SELECT name FROM pilots WHERE xp>10 AND xp<40;","name",[["Kai"]],[["Bo"],["Kai"]],"Is a value equal to the lower limit above it?",[["Jo"],["Ada"]],"Check which comparison excludes the upper endpoint.","Kai has 20 XP. Bo is at the lower limit and Jo and Ada are at the upper limit.")
lab(8,"Exclude a closed zone",
  "A new zone would automatically appear in this report because the condition excludes only Ice.",[3,5],
 "The <> operator excludes one value.",
 "SELECT id FROM bases WHERE name<>'Bay';","Each base with a different name survives.",
 "Return id and zone for all flights outside Ice.","Compare zone to a quoted value. New zones should qualify too.",
 "SELECT id, zone FROM flights WHERE zone<>'Ice';")
lab(9,"Check both sides of a range",
  "Scores at 10 and 30 both qualify. The lower and upper tests have to be true for the same pilot.",[3,7],
 "A range needs both comparisons to be true for one row.",
 "SELECT name FROM pilots WHERE xp>=20 AND xp<=30;","Both endpoints count here.",
 "Return pilot ids with XP from 10 through 30 inclusive.","Test your range with 40. Both comparisons must be true for a qualifying score.",
 "SELECT id FROM pilots WHERE xp>=10 AND xp<=30;")
lab(10,"Departure filter",
  "A short Ice flight still qualifies. A short Sea flight drops out because the time requirement applies only to that part of the rule.",[4,6,8],
 "Combine an exception with a rule that applies only to one route.",
 "SELECT id FROM flights WHERE zone='Sky' OR (zone='Ice' AND hours>3);","Every Sky trip qualifies. Only longer Ice trips join them.",
 "Return id, pilot_id and hours for every Ice flight plus Sea flights of at least 2 hours. Exclude all other zones.","Decide which zone can qualify without testing hours. Put the second zone and its duration together.",
 "SELECT id, pilot_id, hours FROM flights\nWHERE zone='Ice' OR (zone='Sea' AND hours>=2);")

// 2 · Stable ordering, missing values and first edits.
lab(14,"Break a score tie",
  "Ordering tied scores by id gives a repeatable top three. Without that second key, two tied pilots could exchange places.",[11],
 "A second sort key decides which tied row reaches a limit.",
 "SELECT name FROM pilots ORDER BY xp DESC, name LIMIT 2;","Among equal scores, the alphabetically earlier name comes first.",
 "Return the first three pilot ids and XP, highest XP first and smaller id first on a tie.","Order by two columns before applying the limit.",
 "SELECT id, xp FROM pilots ORDER BY xp DESC, id LIMIT 3;")
predict(14,"SELECT id FROM pilots ORDER BY xp DESC, id DESC LIMIT 2;","id",[[3],[1]],[[1],[3]],"Read the direction after the second sort key.",[[4],[2]],"Which direction brings higher XP first?","The highest XP is shared. The larger id breaks the tie.")
lab(15,"Distinguish missing values",
  "IS NULL finds unassigned callsigns. A blank string would be a stored value and would need a separate check.",[12],
 "IS NULL asks whether information is missing. Equality to NULL never returns true.",
 "SELECT id FROM shifts WHERE pilot_id IS NULL;","A shift can exist without an assigned pilot.",
 "Repair the query to list pilot ids missing a callsign in increasing order. Keep an empty string separate.","Use the SQL test for absence instead of an equality comparison.",
 "SELECT id FROM pilots WHERE callsign IS NULL ORDER BY id;","SELECT id FROM pilots WHERE callsign = NULL ORDER BY id;")
lab(16,"Recognise a person by id",
  "A qualifying zone appears once even if several trips took long enough. The time filter decides which flights contribute.",[13,14],
 "Distinct applies to the full selected row. A shared name does not imply a shared identity.",
 "SELECT DISTINCT pilot_id FROM flights ORDER BY pilot_id;","Each pilot who flew appears once even after several flights.",
 "Return each distinct zone with a flight of 2 hours or more. Sort zones alphabetically.","Keep only the zone in the selected columns.",
 "SELECT DISTINCT zone FROM flights WHERE hours>=2 ORDER BY zone;")
lab(17,"Find the first available slot",
  "The first available shift is chosen after occupied shifts are removed. The id settles a tie between simultaneous openings.",[11,15],
 "Sorting fixed-width dates and times from year down to minute gives chronological order.",
 "SELECT starts FROM shifts ORDER BY starts DESC;","The latest shift appears first.",
 "Return id and starts for the earliest unassigned shift. Break ties by smaller id. Return at most one row.","Filter the missing pilot_id before sorting and limiting.",
 "SELECT id, starts FROM shifts WHERE pilot_id IS NULL ORDER BY starts, id LIMIT 1;")
predict(17,"SELECT DISTINCT pilot_id FROM shifts WHERE pilot_id IS NOT NULL ORDER BY pilot_id;","pilot_id",[[1],[2],[4]],[[1],[1],[2],[4]],"Which keyword removes repeated results?",[[null],[1],[2],[4]],"Check what the filter does to unassigned shifts.","The filter drops the vacant shift and DISTINCT merges the two assignments for pilot 1.")
lab(18,"Update one pilot",
  "Looking up the pilot by id protects other people who might have the same name. Only one callsign changed.",[2,5],
 "UPDATE changes existing rows. SET names the new value and WHERE limits the edit.",
 "UPDATE pilots SET callsign='Ray' WHERE id=2;","Only pilot 2 changes. Each run starts with fresh records.",
 "Set the callsign of pilot 4 to Jet. Leave every other field unchanged.","Use the unique id to choose the row and single quotes around the new callsign.",
 "UPDATE pilots SET callsign='Jet' WHERE id=4;","",write("pilots","UPDATE"))
lab(19,"Stop a broad update",
  "A single row now has a new score. Running a SELECT with the same condition first is a useful way to check the reach of an update.",[15,18],
 "A filter on a name or missing field may match several people.",
 "UPDATE pilots SET xp=50 WHERE id=1;","A unique identifier confines the correction to one pilot.",
 "Repair the update. Set only pilot 2’s XP to 25, even when the callsign is present.","Check the extra rows to see who else changed. A callsign can change independently of identity.",
 "UPDATE pilots SET xp=25 WHERE id=2;","UPDATE pilots SET xp=25 WHERE callsign IS NULL;",write("pilots","UPDATE"))
lab(20,"Unique pilot list",
  "Two people can share both a score and a name. Including the id keeps them identifiable and fixes their order.",[13,14,15,16],
 "Choose a result that keeps different people separate even when names match.",
 "SELECT id, name FROM pilots ORDER BY name, id;","The second key keeps two people with the same name in a predictable order.",
 "Return id, name and xp for every pilot with at least 20 XP. Sort by descending XP, then ascending name and id. Keep different people with the same name.","Use all three sort keys. Restrict rows before sorting.",
 "SELECT id, name, xp FROM pilots WHERE xp>=20\nORDER BY xp DESC, name, id;")

// 3 · Aggregates and changes.
lab(24,"Label a calculation",
  "Multiplying the hours changes the displayed units. The column label tells a reader what the numbers mean without changing the stored hours.",[21],
 "AS names the output of an expression without changing the table.",
 "SELECT id, xp+1 AS next_xp FROM pilots;","The next_xp column exists only in the result.",
 "Return flight id and hours multiplied by 60 under the label minutes. Sort by id.","Multiply each duration inside SELECT and name the expression using AS.",
 "SELECT id, hours*60 AS minutes FROM flights ORDER BY id;")
predict(24,"SELECT hours*2 AS doubled FROM flights WHERE id=2;","doubled",[[4]],[[2]],"Apply the arithmetic after finding the flight.",[[10]],"Does the filter include every flight for this pilot?","Flight 2 lasts two hours. Doubling that value gives four.")
lab(25,"Count supplied callsigns",
  "Subtract the named count from the full crew count to see how many callsigns are missing.",[12,22],
 "COUNT(column) skips NULL. COUNT(*) counts every row.",
 "SELECT COUNT(pilot_id) FROM shifts;","Vacant shifts have no pilot id and drop out of this count.",
 "Return one row with the total number of pilots as crew and the number of non-NULL callsigns as named. Count empty text as supplied.","Count the rows first and a specific column second.",
 "SELECT COUNT(*) AS crew, COUNT(callsign) AS named FROM pilots;")
lab(26,"Group at the right level",
  "A pilot who flew several times now has one total. Grouping by flight id instead would leave each trip separate.",[23],
 "Each distinct combination of grouping keys produces one output row.",
 "SELECT zone, COUNT(*) FROM flights GROUP BY zone;","Two flights in one zone contribute to the same count.",
 "Repair the query to return pilot_id and total hours as total per flying pilot, ordered by pilot_id.","Remove the key that splits one person across zones.",
 "SELECT pilot_id, SUM(hours) AS total FROM flights GROUP BY pilot_id ORDER BY pilot_id;",
 "SELECT pilot_id, SUM(hours) AS total FROM flights GROUP BY pilot_id, zone ORDER BY pilot_id;")
lab(27,"Find the longest trip",
  "MAX reports one duration per zone. To find every flight that achieved it you would also need to match those durations to the flights.",[22,23],
 "MAX returns the largest value in a group.",
 "SELECT MAX(xp) FROM pilots;","A tied maximum still gives one value.",
 "Return zone and its longest flight duration as longest, sorted by zone.","Group flights by their zone. Measure just the largest hours value.",
 "SELECT zone, MAX(hours) AS longest FROM flights GROUP BY zone ORDER BY zone;")
predict(27,"SELECT zone, SUM(hours) AS total FROM flights GROUP BY zone ORDER BY zone;","zone total",[["Ice",7],["Sea",3]],[["Ice",2],["Sea",2]],"Check whether the expression counts rows or adds durations.",[["Ice",4],["Sea",2]],"Does the aggregate keep only the longest trip?","Ice adds 3 and 4 hours. Sea adds 2 and 1.")
lab(28,"Record a new flight",
  "The inserted flight has its own id and points to an existing pilot. Their next flight summary can include the new hours.",[18,24],
 "INSERT lists destination columns and supplies values in the same order.",
 "INSERT INTO flights(id,pilot_id,zone,hours) VALUES(80,1,'Sky',2);","The id must be unused and the pilot must exist.",
 "Add flight 90 for pilot 3, zone Sea, lasting 5 hours.","Match each column to its value. Quote only the zone text.",
 "INSERT INTO flights(id,pilot_id,zone,hours) VALUES(90,3,'Sea',5);","",write("flights","INSERT"))
lab(29,"Cancel a vacant shift",
  "Assigned shifts survived the deletion. Selecting the vacant shifts first would let you inspect every row about to be removed.",[15,18],
 "DELETE removes rows. A missing WHERE would remove the entire table.",
 "DELETE FROM flights WHERE id=4;","The condition selects the whole record to remove.",
 "Remove only unassigned shifts from shifts. Keep all staffed shifts.","Check which column identifies the person. Test that column for a missing value.",
 "DELETE FROM shifts WHERE pilot_id IS NULL;","",write("shifts","DELETE"))
lab(30,"Flight hours by zone",
  "Both the trip count and the total hours describe only qualifying flights because the filter runs before grouping.",[24,25,26,27],
 "A grouped report combines several measures at the same level.",
 "SELECT pilot_id, COUNT(*) AS trips, MAX(hours) AS longest FROM flights GROUP BY pilot_id;","All measures describe one pilot per row.",
 "For flights lasting at least 2 hours, return zone, flight count as trips and sum of hours as total. Sort by total descending then zone ascending.","Filter individual flights first. Group by zone only and use the total label for sorting.",
 "SELECT zone, COUNT(*) AS trips, SUM(hours) AS total\nFROM flights WHERE hours>=2 GROUP BY zone ORDER BY total DESC, zone;")

// 4 · Joins and transaction boundaries.
lab(34,"Trace a join",
  "Each flight points to one pilot through its pilot_id. The same name can appear on several rows when that pilot flies again.",[32],
 "A join repeats a parent once for each matching child.",
 "SELECT p.name, f.id FROM pilots p JOIN flights f ON p.id=f.pilot_id;","One pilot can appear beside several flight ids.",
 "Return every flight id and its pilot’s name in ascending flight id order.","Match the person’s id to the pilot_id stored on the flight.",
 "SELECT f.id, p.name FROM flights f JOIN pilots p ON p.id=f.pilot_id ORDER BY f.id;")
predict(34,"SELECT p.name, f.hours FROM pilots p JOIN flights f ON p.id=f.pilot_id WHERE p.id=1 ORDER BY f.id;","name hours",[["Jo",3],["Jo",2]],[["Jo",5]],"Look for an aggregate before adding durations.",[["Jo",3]],"Count the matching foreign keys in flights.","Both flights refer to Jo and each contributes its own duration.")
lab(35,"Keep the empty base",
  "A base without pilots still appears. Its unmatched row has no pilot id to count, so the crew total is zero.",[25,33],
 "A left join supplies a row with missing right-side fields when nothing matches.",
 "SELECT b.id, p.id FROM bases b LEFT JOIN pilots p ON p.base_id=b.id;","Reef remains visible with a missing pilot id.",
 "Repair the count. Return each base id and number of pilots as crew including zero, sorted by base id.","Count a field that can only be present for a real pilot.",
 "SELECT b.id, COUNT(p.id) AS crew FROM bases b LEFT JOIN pilots p ON p.base_id=b.id GROUP BY b.id ORDER BY b.id;",
 "SELECT b.id, COUNT(*) AS crew FROM bases b LEFT JOIN pilots p ON p.base_id=b.id GROUP BY b.id ORDER BY b.id;")
lab(36,"Filter matches without losing pilots",
  "Pilots with no qualifying trips survive the join. The trip condition controls which flight rows can contribute to each count.",[33,35],
 "A condition in ON limits matching children before the left join fills missing rows.",
 "SELECT p.id, f.id FROM pilots p LEFT JOIN flights f ON p.id=f.pilot_id AND f.zone='Ice';","Pilots without an Ice trip still appear.",
 "Return every pilot id and count of Sea flights as trips, including zero. Order by pilot id.","Put the zone filter inside the join so pilots with no matching trip survive.",
 "SELECT p.id, COUNT(f.id) AS trips FROM pilots p LEFT JOIN flights f ON p.id=f.pilot_id AND f.zone='Sea' GROUP BY p.id ORDER BY p.id;")
lab(37,"Select busy crews",
  "The minimum crew size applies to a whole group. No single pilot row can tell you whether the base meets that minimum.",[31,32],
 "WHERE tests rows. HAVING tests completed groups.",
 "SELECT zone FROM flights GROUP BY zone HAVING SUM(hours)>4;","Each zone is judged on its combined duration.",
 "Return base_id and pilot count as crew for bases with at least two pilots. Sort by base_id.","Use the count expression in the group condition. Equality to two would miss larger crews.",
 "SELECT base_id, COUNT(*) AS crew FROM pilots GROUP BY base_id HAVING COUNT(*)>=2 ORDER BY base_id;")
predict(37,"SELECT pilot_id FROM flights GROUP BY pilot_id HAVING COUNT(*)>1;","pilot_id",[[1]],[[1],[2],[3]],"Which groups have more than one record?",[[1],[1]],"How many result rows does one group produce?","Only pilot 1 has two trips. One group produces one row.")
lab(38,"Rehearse a rollback",
  "The temporary result showed a higher score. After rollback the saved value is the original one again.",[18,19],
 "BEGIN opens a transaction. ROLLBACK undoes its changes.",
 "BEGIN;\nUPDATE pilots SET xp=0 WHERE id=2;\nROLLBACK;","The temporary score changes first. The final table restores the old score.",
 "Begin a transaction. Add 10 XP to pilot 1 with UPDATE, then roll it back.","Use xp + 10 to read the existing score. End each statement before starting the next.",
 "BEGIN;\nUPDATE pilots SET xp=xp+10 WHERE id=1;\nROLLBACK;","",write("pilots","UPDATE","ROLLBACK"))
lab(39,"Commit the correction",
  "The corrected duration survives the end of the transaction. Adding one to the existing value also works when the starting hours change.",[28,38],
 "COMMIT keeps the change for the rest of this run. The next run gets a fresh database.",
 "BEGIN;\nUPDATE flights SET hours=5 WHERE id=1;\nCOMMIT;","The corrected duration remains visible after the transaction closes.",
 "Repair the transaction so flight 2 gains one hour and keeps the change. Use BEGIN, UPDATE and COMMIT.","Compare Inside transaction with After. Which instruction is undoing the change?",
 "BEGIN;\nUPDATE flights SET hours=hours+1 WHERE id=2;\nCOMMIT;",
 "BEGIN;\nUPDATE flights SET hours=hours+1 WHERE id=2;\nROLLBACK;",write("flights","UPDATE","COMMIT"))
lab(40,"Staffing summary",
  "The report distinguishes an existing base with zero qualified pilots from a base missing from the directory altogether.",[35,36,37],
 "A report can retain every base while counting only qualified staff.",
 "SELECT b.id, COUNT(p.id) FROM bases b LEFT JOIN pilots p ON p.base_id=b.id AND p.xp>10 GROUP BY b.id;","Filtering the match preserves empty bases.",
 "Return each base id, base name and count of pilots with at least 30 XP as qualified. Include zero counts. Order by qualified descending then base id ascending.","Start with bases. Count the matching pilot ids without filtering out the empty groups.",
 "SELECT b.id,b.name,COUNT(p.id) AS qualified\nFROM bases b LEFT JOIN pilots p ON p.base_id=b.id AND p.xp>=30\nGROUP BY b.id,b.name ORDER BY qualified DESC,b.id;")

// 5 · Subqueries and classifications.
lab(44,"Compare with the fleet average",
  "When a score changes, the average changes too. The inner query recalculates the comparison point each time.",[41],
 "A scalar subquery supplies one value to an outer comparison.",
 "SELECT id FROM pilots WHERE xp<(SELECT AVG(xp) FROM pilots);","The average is recalculated whenever the roster changes.",
 "Return pilot id and xp for scores strictly above the overall pilot average. Sort by id.","Calculate the average across all pilots before choosing individual rows.",
 "SELECT id,xp FROM pilots WHERE xp>(SELECT AVG(xp) FROM pilots) ORDER BY id;")
predict(44,"SELECT id FROM flights WHERE hours>(SELECT AVG(hours) FROM flights) ORDER BY id;","id",[[1],[4]],[[4]],"Compare each flight with the mean, not the maximum.",[[1],[2],[4]],"Divide the total by the number of flights before comparing.","The mean is 2.5 hours. Durations of 3 and 4 exceed it.")
lab(45,"Order overlapping branches",
  "A score of 40 clears both thresholds. Checking the higher one first ensures that the pilot receives the more specific label.",[42],
 "CASE stops at the first matching branch.",
 "SELECT CASE WHEN hours>=4 THEN 'Long' WHEN hours>=2 THEN 'Mid' ELSE 'Short' END FROM flights;","A four-hour trip satisfies both tests but takes the first label.",
 "Return id and band for each pilot in id order. Use Lead for 40 XP or more, Crew for 20 through 39 and New otherwise.","Place the stricter threshold first.",
 "SELECT id, CASE WHEN xp>=40 THEN 'Lead' WHEN xp>=20 THEN 'Crew' ELSE 'New' END AS band FROM pilots ORDER BY id;")
lab(46,"Reuse a subtotal",
  "The named subtotal gives the outer query one row per pilot. A second calculation can now use each pilot’s total just like a column.",[43,26],
 "A common table expression makes an intermediate table available to the next query.",
 "WITH totals AS (SELECT zone,SUM(hours) AS total FROM flights GROUP BY zone)\nSELECT zone FROM totals WHERE total>4;","The outer filter reads one total per zone.",
 "Return pilot_id and total flown hours as total for pilots with at least 4 combined hours. Sort by pilot_id.","Filter the sum rather than each duration. A group condition also works.",
 "WITH totals AS (SELECT pilot_id,SUM(hours) AS total FROM flights GROUP BY pilot_id)\nSELECT pilot_id,total FROM totals WHERE total>=4 ORDER BY pilot_id;")
lab(47,"Include the boundary",
  "A three-hour flight lands in Review. Trying the exact threshold exposes the difference between an inclusive and a strict test.",[42,45],
 "A threshold must assign a row exactly on the boundary to one band.",
 "SELECT id, CASE WHEN hours>=2 THEN 'Full' ELSE 'Short' END FROM flights;","A two-hour trip enters Full.",
 "Return flight id and risk in id order. Use Review for durations of 3 or more hours and Clear otherwise.","Test a flight lasting exactly three hours.",
 "SELECT id, CASE WHEN hours>=3 THEN 'Review' ELSE 'Clear' END AS risk FROM flights ORDER BY id;")
predict(47,"SELECT id, CASE WHEN xp>=40 THEN 'A' ELSE 'B' END AS band FROM pilots WHERE id<=2 ORDER BY id;","id band",[[1,"A"],[2,"B"]],[[1,"B"],[2,"B"]],"Is equality included in the condition?",[[1,"A"]],"Does CASE remove a row when the condition is false?","Both rows survive WHERE. The score of 40 meets the threshold.")
lab(48,"Compare grouped averages",
  "Each pilot total contributes once to the average. Averaging the original flight rows would give frequent flyers more influence.",[41,46],
 "An average of totals gives each group equal weight.",
 "WITH sizes AS (SELECT base_id, COUNT(*) AS n FROM pilots GROUP BY base_id) SELECT AVG(n) FROM sizes;","The outer query averages group sizes.",
 "Return pilot_id for flying pilots whose combined hours exceed the average of flying pilots’ totals. Sort by pilot_id.","Name the grouped result once. Read it in both the outer query and the average.",
 "WITH t AS (SELECT pilot_id,SUM(hours) AS total FROM flights GROUP BY pilot_id)\nSELECT pilot_id FROM t WHERE total>(SELECT AVG(total) FROM t) ORDER BY pilot_id;")
lab(49,"Correct an empty total",
  "An unmatched pilot has no hours to add. The fallback turns that missing total into a visible zero.",[12,35,46],
 "SUM can be NULL when a group contains no recorded values.",
 "SELECT COALESCE(SUM(hours),0) FROM flights WHERE hours>100;","An empty sum is displayed as zero.",
 "Fix the report so every pilot id appears with summed hours as total, including zero for no flights. Order by id.","Keep the left join. Give the aggregate a numeric fallback.",
 "SELECT p.id,COALESCE(SUM(f.hours),0) AS total FROM pilots p LEFT JOIN flights f ON f.pilot_id=p.id GROUP BY p.id ORDER BY p.id;",
 "SELECT p.id,SUM(f.hours) AS total FROM pilots p LEFT JOIN flights f ON f.pilot_id=p.id GROUP BY p.id ORDER BY p.id;")
lab(50,"Risk bands",
  "First the report calculates each workload, including zero. The category then describes that workload instead of any single flight.",[45,46,49],
 "Compute workload before assigning a category to each person.",
 "WITH t AS (SELECT pilot_id,SUM(hours) AS h FROM flights GROUP BY pilot_id) SELECT pilot_id,CASE WHEN h>=3 THEN 'Busy' ELSE 'Free' END FROM t;","A person with two trips is classified once.",
 "Return every pilot id, hours as total and a label as risk. Use Idle for zero hours, Watch for 1–3 and High for 4 or more. Order by total descending then id ascending.","Start with all pilots and convert empty sums to zero. Classify the named totals in an outer query.",
 "WITH work AS (SELECT p.id,COALESCE(SUM(f.hours),0) AS total FROM pilots p LEFT JOIN flights f ON f.pilot_id=p.id GROUP BY p.id)\nSELECT id,total,CASE WHEN total=0 THEN 'Idle' WHEN total>=4 THEN 'High' ELSE 'Watch' END AS risk FROM work ORDER BY total DESC,id;")

// 6 · Searching and cleaning a directory.
lab(54,"Trace a dispatch search",
  "The wildcard after J allows any ending. Moving it to the front would change the search to names ending in J.",[51,52],
 "A trailing percent allows any suffix, including an empty one.",
 "SELECT name FROM pilots WHERE name LIKE 'K%';","Kai starts with K.",
 "List pilot ids whose names start with J in ascending order.","Use a prefix test. A second Jo should appear as another row.",
 "SELECT id FROM pilots WHERE name LIKE 'J%' ORDER BY id;")
predict(54,"SELECT id FROM pilots WHERE callsign LIKE '%y' ORDER BY id;","id",[[3]],[[1]],"Check the final letter of each callsign.",[[2],[4]],"A missing callsign cannot match a pattern.","Sky ends with y. Missing callsigns do not qualify.")
lab(55,"Escape an underscore",
  "Escaping the underscore makes SQLite look for the actual character. An ordinary underscore in a pattern would accept any single character.",[52],
 "An underscore in LIKE usually matches one character. ESCAPE lets you request a literal symbol.",
 "SELECT 'A_B' LIKE 'A!_B' ESCAPE '!';","The exclamation mark protects the underscore in this pattern.",
 "Repair the search for pilot ids whose callsigns contain a literal underscore anywhere. Sort by id.","Use a wildcard on both sides of the protected character. A valid result may be empty.",
 "SELECT id FROM pilots WHERE callsign LIKE '%!_%' ESCAPE '!' ORDER BY id;",
 "SELECT id FROM pilots WHERE callsign LIKE '%_%' ORDER BY id;")
lab(56,"Handle blank labels",
  "Converting empty text to NULL gives the fallback one kind of missing value to handle. A real callsign still takes priority.",[53],
 "NULLIF turns a particular value into NULL. COALESCE can then supply a fallback.",
 "SELECT COALESCE(NULLIF('',''),'Unknown');","The empty string becomes NULL before the fallback is chosen.",
 "List pilot id and a label called tag in id order. Use the callsign unless it is NULL or empty, then use the name.","A blank and a missing string behave differently in the changed roster.",
 "SELECT id,COALESCE(NULLIF(callsign,''),name) AS tag FROM pilots ORDER BY id;",
 "SELECT id,COALESCE(callsign,name) AS tag FROM pilots ORDER BY id;")
lab(57,"Choose the fallback type",
  "An unassigned shift displays a numeric placeholder in this report. The underlying assignment remains missing in the database.",[53,56],
 "A text digit and a numeric value can look alike while behaving differently.",
 "SELECT COALESCE(NULL,0);","The fallback is numeric because it has no quotes.",
 "Return each shift id and its pilot_id as assigned, using the number 0 for a vacant shift. Order by shift id.","Compare the missing row with the extra row. Quoted numbers are text.",
 "SELECT id,COALESCE(pilot_id,0) AS assigned FROM shifts ORDER BY id;",
 "SELECT id,COALESCE(pilot_id,'0') AS assigned FROM shifts ORDER BY id;")
predict(57,"SELECT COALESCE(callsign,name) AS tag FROM pilots WHERE id<=2 ORDER BY id;","tag",[["Fox"],["Kai"]],[["Jo"],["Kai"]],"Which argument is examined first?",[["Fox"],[null]],"Trace the fallback when the callsign is missing.","Jo uses Fox. Kai has no callsign, so the name appears.")
lab(58,"Build a display label",
  "A missing callsign no longer makes the entire badge disappear. The separator and pilot name remain visible.",[53,56],
 "The double bar joins text in SQLite.",
 "SELECT name || '!' FROM pilots;","Each row produces one longer string.",
 "List each pilot id and a label called badge in id order. Join the name, a space, a slash, another space and the callsign. Use a dash for missing or empty callsigns.","Prepare the fallback first. Join it to the name with the exact separator.",
 "SELECT id,name || ' / ' || COALESCE(NULLIF(callsign,''),'-') AS badge FROM pilots ORDER BY id;")
lab(59,"Commit a directory repair",
  "The repair filled only missing or blank callsigns. Existing callsigns keep their spelling after the transaction is committed.",[39,56],
 "An update can read another column on the same row.",
 "UPDATE pilots SET callsign=name WHERE callsign IS NULL;","A pilot supplies their own fallback instead of sharing one fixed value.",
 "Use BEGIN, UPDATE and COMMIT to copy each pilot’s name into any NULL or empty callsign. Preserve all other callsigns.","Use two missing-value tests joined by OR, or apply NULLIF before IS NULL.",
 "BEGIN;\nUPDATE pilots SET callsign=name WHERE NULLIF(callsign,'') IS NULL;\nCOMMIT;","",write("pilots","UPDATE","COMMIT"))
lab(60,"Callsign directory",
  "The base name gives context to a tag. The pilot id still distinguishes two people who end up with the same display text.",[34,56,58],
 "Use keys for relationships and human-readable labels for display.",
 "SELECT b.name,p.name FROM bases b JOIN pilots p ON p.base_id=b.id ORDER BY b.name,p.id;","Pilots at one base appear together.",
 "For every pilot return base name as base, pilot id and callsign as tag, falling back to the pilot name for blank or NULL. Sort by base, tag and pilot id ascending.","Join bases once. Sort by the final display label, then break ties by the pilot id.",
 "SELECT b.name AS base,p.id,COALESCE(NULLIF(p.callsign,''),p.name) AS tag\nFROM pilots p JOIN bases b ON b.id=p.base_id ORDER BY base,tag,p.id;")

// 7 · Daily assignments.
lab(64,"Sort names without case",
  "SQLite’s built-in NOCASE treats ordinary ASCII letters alike across case. The id keeps otherwise equal names in a stable order.",[11,61],
 "COLLATE NOCASE ignores ASCII case differences while sorting.",
 "SELECT name FROM pilots ORDER BY name COLLATE NOCASE;","The original spelling remains visible.",
 "Return id and name for all pilots ordered by name ignoring ASCII case, then id ascending.","Put the collation after the name in ORDER BY.",
 "SELECT id,name FROM pilots ORDER BY name COLLATE NOCASE,id;")
predict(64,"SELECT UPPER(SUBSTR(name,1,2)) AS tag FROM pilots WHERE id<=2 ORDER BY id;","tag",[["JO"],["KA"]],[["Jo"],["Ka"]],"Check the outer function after taking the prefix.",[["JO"],["KAI"]],"How long is the requested substring?","The first two letters are extracted and converted to capitals.")
lab(65,"Stop at midnight",
  "Midnight at the start belongs to this day. Midnight at the end belongs to tomorrow, so adjacent reports do not overlap.",[17,62],
 "A half-open range includes its start and excludes the next start.",
 "SELECT id FROM shifts WHERE starts>='2030-05-02' AND starts<'2030-05-03';","The following midnight belongs to tomorrow.",
 "Return shift ids for 1 May 2030 only, sorted by id. Exclude midnight on 2 May.","BETWEEN includes both endpoints. Use two comparisons to exclude the upper endpoint.",
 "SELECT id FROM shifts WHERE starts>='2030-05-01' AND starts<'2030-05-02' ORDER BY id;",
 "SELECT id FROM shifts WHERE starts BETWEEN '2030-05-01 00:00' AND '2030-05-02 00:00' ORDER BY id;")
lab(66,"Keep repeated assignments",
  "Every assignment contributes a row. Repeated ids tell you that someone had multiple duties.",[63],
 "UNION ALL appends rows without discarding duplicates.",
 "SELECT name FROM pilots UNION ALL SELECT name FROM bases;","Two people sharing a name still contribute two rows.",
 "List one pilot_id per flight plus one per staffed shift. Include every repeated assignment. Sort by pilot_id.","Remove vacant shifts. Choose the union form that preserves repeated rows.",
 "SELECT pilot_id FROM flights UNION ALL SELECT pilot_id FROM shifts WHERE pilot_id IS NOT NULL ORDER BY pilot_id;")
lab(67,"Check the combined roster",
  "The combined roster lists each person once even if they appeared on both schedules. Vacant shifts supply no person to list.",[63,66],
 "UNION removes duplicates across and within its inputs.",
 "SELECT zone FROM flights UNION SELECT name FROM bases;","Every distinct text value appears once.",
 "List each pilot_id appearing in flights or staffed shifts exactly once. Sort ascending.","Compare this task with the assignment list. Keep each person just once.",
 "SELECT pilot_id FROM flights UNION SELECT pilot_id FROM shifts WHERE pilot_id IS NOT NULL ORDER BY pilot_id;")
predict(67,"SELECT pilot_id FROM flights WHERE zone='Sea' UNION SELECT pilot_id FROM flights WHERE zone='Ice' ORDER BY pilot_id;","pilot_id",[[1],[2],[3]],[[1],[1],[2],[3]],"What happens when a pilot appears in both inputs?",[[1]],"Does UNION require membership in both inputs?","Pilot 1 appears in both zones but UNION lists each id once.")
lab(68,"Schedule a new watch",
  "The new shift links a date and time to an existing pilot. Committing makes the addition part of the current exercise database.",[28,39,65],
 "A date and time can be inserted as one quoted value.",
 "INSERT INTO shifts(id,pilot_id,starts) VALUES(80,3,'2030-05-04 09:00');","The time stays in the same format used for filtering.",
 "Begin a transaction, insert shift 90 for pilot 2 at 2030-05-04 06:30 and commit it.","Include id, pilot_id and starts in the same order as their values.",
 "BEGIN;\nINSERT INTO shifts(id,pilot_id,starts) VALUES(90,2,'2030-05-04 06:30');\nCOMMIT;","",write("shifts","INSERT","COMMIT"))
lab(69,"Undo a date deletion",
  "The date filter selected the intended day. Rolling back put those rows back before the transaction ended.",[29,38,65],
 "A rollback lets you inspect which rows a bulk edit would affect.",
 "BEGIN;\nDELETE FROM shifts WHERE starts<'2030-05-01';\nROLLBACK;","Earlier shifts briefly disappear and then return.",
 "Rehearse deleting all shifts on 1 May 2030 only. Begin, delete and roll back. Preserve earlier and later shifts throughout.","Check both sides of the date range in the temporary table.",
 "BEGIN;\nDELETE FROM shifts WHERE starts>='2030-05-01' AND starts<'2030-05-02';\nROLLBACK;",
 "BEGIN;\nDELETE FROM shifts WHERE starts<'2030-05-02';\nROLLBACK;",write("shifts","DELETE","ROLLBACK"))
lab(70,"Daily manifest",
  "The join gives each staffed shift a readable name. Sorting by time and a second key keeps simultaneous departures in a predictable order.",[34,56,65],
 "A daily schedule needs both the correct time interval and a stable order.",
 "SELECT s.starts,p.name FROM shifts s JOIN pilots p ON p.id=s.pilot_id ORDER BY s.starts,s.id;","The shift id breaks equal start times.",
 "For staffed shifts on 1 May 2030 return shift id, starts and pilot name as pilot. Order by starts then shift id ascending. Keep multiple shifts per person.","Join each shift to its pilot. Filter from midnight up to the next day without including it.",
 "SELECT s.id,s.starts,p.name AS pilot FROM shifts s JOIN pilots p ON p.id=s.pilot_id\nWHERE s.starts>='2030-05-01' AND s.starts<'2030-05-02' ORDER BY s.starts,s.id;")

// 8 · Reconcile sets.
lab(74,"Subtract the staffed roster",
  "The first set supplies the possible pilots. Subtracting the second leaves flyers who are missing from the shift roster.",[71],
 "EXCEPT removes values in the second list from the first.",
 "SELECT id FROM pilots EXCEPT SELECT pilot_id FROM flights;","Only pilots who have never flown remain.",
 "Return pilot ids who have flown but have no shift. Sort ascending.","Begin with the flight roster. The order of the sets matters.",
 "SELECT pilot_id FROM flights EXCEPT SELECT pilot_id FROM shifts ORDER BY pilot_id;")
predict(74,"SELECT id FROM pilots EXCEPT SELECT pilot_id FROM flights ORDER BY id;","id",[[4]],[[1],[2],[3]],"Those are the ids in the second set. Which one is absent?",[],"Check Bo’s flight history before eliminating every pilot.","Pilot 4 is registered but has no flight.")
lab(75,"Find dual assignments",
  "A pilot survives only when the same id occurs in both sets. Extra flights do not give that pilot extra places.",[72,74],
 "INTERSECT retains distinct values found in both lists.",
 "SELECT pilot_id FROM shifts INTERSECT SELECT pilot_id FROM flights;","One person with many shifts and flights still appears once.",
 "List pilot ids who have both a shift and an Ice flight. Sort ascending.","Limit one input to Ice before taking the intersection.",
 "SELECT pilot_id FROM shifts INTERSECT SELECT pilot_id FROM flights WHERE zone='Ice' ORDER BY pilot_id;")
lab(76,"Avoid the NULL trap",
  "A vacant shift has no matching pilot id. Checking for a match individually avoids letting that NULL hide unrelated pilots.",[15,73],
 "A NULL in a NOT IN list can make unmatched comparisons unknown.",
 "SELECT b.id FROM bases b WHERE NOT EXISTS (SELECT 1 FROM pilots p WHERE p.base_id=b.id);","Each base is tested for its own matching pilot.",
 "Repair the list of pilots with no shift. Return pilot ids ascending even if a shift has no pilot.","Use a correlated absence test, or exclude missing ids from the inner list.",
 "SELECT p.id FROM pilots p WHERE NOT EXISTS (SELECT 1 FROM shifts s WHERE s.pilot_id=p.id) ORDER BY p.id;",
 "SELECT id FROM pilots WHERE id NOT IN (SELECT pilot_id FROM shifts) ORDER BY id;")
lab(77,"Check for any long trip",
  "One qualifying flight is enough to include a pilot. Additional matches cannot duplicate that person in the outer result.",[73],
 "EXISTS needs only one qualifying row for each outer person.",
 "SELECT p.id FROM pilots p WHERE EXISTS (SELECT 1 FROM shifts s WHERE s.pilot_id=p.id);","The outer pilot row is kept once regardless of the number of matches.",
 "Return id and name of pilots with at least one flight of 3 hours or more, once per person. Order by id.","Inside the subquery check both the pilot key and flight length.",
 "SELECT p.id,p.name FROM pilots p WHERE EXISTS (SELECT 1 FROM flights f WHERE f.pilot_id=p.id AND f.hours>=3) ORDER BY p.id;")
predict(77,"SELECT id FROM pilots p WHERE EXISTS (SELECT 1 FROM shifts s WHERE s.pilot_id=p.id) ORDER BY id;","id",[[1],[2],[4]],[[1],[1],[2],[4]],"Count outer rows, not matching shifts.",[[3]],"Does the question ask for presence or absence?","Three pilots have at least one assigned shift.")
lab(78,"Match the right key",
  "The shift id identifies the assignment. The pilot_id field is the link to the person who holds it.",[34,73],
 "A shift id identifies a booking. Its pilot_id identifies the person.",
 "SELECT s.id,p.name FROM shifts s JOIN pilots p ON p.id=s.pilot_id;","Shift and pilot numbers need not agree.",
 "Return shift id and pilot name for every staffed shift, ordered by shift id.","Trace shift 3. The id of its assigned pilot differs from its own id.",
 "SELECT s.id,p.name FROM shifts s JOIN pilots p ON s.pilot_id=p.id ORDER BY s.id;")
lab(79,"Locate vacant shifts",
  "Filtering on a missing pilot keeps the shift itself visible. Its time tells the scheduler when cover is needed.",[15,35],
 "Starting from shifts preserves vacancies when no person matches.",
 "SELECT s.id,p.name FROM shifts s LEFT JOIN pilots p ON s.pilot_id=p.id;","A vacant slot appears with NULL on the pilot side.",
 "Return id and starts for every vacant shift. Sort by starts then id. Repair the join that loses them.","A missing assignment cannot survive an inner join. You can also read shifts directly.",
 "SELECT id,starts FROM shifts WHERE pilot_id IS NULL ORDER BY starts,id;",
 "SELECT s.id,s.starts FROM shifts s JOIN pilots p ON s.pilot_id=p.id WHERE p.id IS NULL ORDER BY s.starts,s.id;")
lab(80,"Unassigned roster",
  "Each subtraction finds a different one-sided assignment. Combining them highlights who appears on just one roster.",[74,75,76,77],
 "Reconciliation should explain which roster is missing each person.",
 "SELECT id, CASE WHEN xp>=20 THEN 'Ready' ELSE 'Wait' END AS state FROM pilots;","A label can describe why a record is shown.",
 "List only pilots found in exactly one roster. Return pilot id and a label called missing. Use Shift for pilots with flights only and Flight for pilots with shifts only. Sort by id and exclude vacancies.","Build two set differences with EXCEPT, then combine the labelled results.",
 "WITH a AS (SELECT pilot_id FROM flights EXCEPT SELECT pilot_id FROM shifts),\nb AS (SELECT pilot_id FROM shifts WHERE pilot_id IS NOT NULL EXCEPT SELECT pilot_id FROM flights)\nSELECT pilot_id AS id,'Shift' AS missing FROM a UNION ALL SELECT pilot_id,'Flight' FROM b ORDER BY id;")

// 9 · Pairs, conditional totals and partitions.
lab(84,"Pair crew members once",
  "Requiring the smaller id first removes both self-pairs and the reversed copy of each partnership.",[81],
 "Aliases let the same table play two roles. A strict id comparison excludes self-pairs and mirror images.",
 "SELECT a.id,b.id FROM pilots a JOIN pilots b ON a.id<b.id;","Only the smaller id appears on the left.",
 "Return the two ids of each pair of pilots at the same base. Smaller id first. Sort by the first id then the second.","Keep the base comparison. Replace inequality with a direction that admits only one order.",
 "SELECT a.id,b.id FROM pilots a JOIN pilots b ON a.base_id=b.base_id AND a.id<b.id ORDER BY a.id,b.id;",
 "SELECT a.id,b.id FROM pilots a JOIN pilots b ON a.base_id=b.base_id AND a.id<>b.id ORDER BY a.id,b.id;")
predict(84,"SELECT a.id AS first,b.id AS second FROM pilots a JOIN pilots b ON a.xp=b.xp AND a.id<b.id;","first second",[[1,3]],[[1,3],[3,1]],"Compare the two ids in each candidate pair.",[[1,1],[3,3]],"Can the same id be strictly smaller than itself?","Pilots 1 and 3 share a score. Only one ordering passes the id test.")
lab(85,"Count two categories",
  "Each row can add one to the matching category. A flight in another zone adds zero to both counts.",[82],
 "A conditional sum of ones and zeros counts qualifying records.",
 "SELECT SUM(CASE WHEN hours>=3 THEN 1 ELSE 0 END) FROM flights;","Every long trip contributes one regardless of duration.",
 "Return one row with the number of Ice flights as ice and Sea flights as sea. Ignore other zones.","Use two conditions. Count each flight once rather than adding its hours.",
 "SELECT SUM(CASE WHEN zone='Ice' THEN 1 ELSE 0 END) AS ice,SUM(CASE WHEN zone='Sea' THEN 1 ELSE 0 END) AS sea FROM flights;")
lab(86,"Keep individual flights",
  "The pilot’s total appears alongside each of their flights. The original trip ids are still available for investigation.",[83],
 "PARTITION BY restarts a window calculation for each group without combining rows.",
 "SELECT id,AVG(xp) OVER (PARTITION BY base_id) FROM pilots;","Each person sees the average for their own base.",
 "Return flight id, hours and combined hours for its pilot as total. Keep one row per flight sorted by id.","Partition by pilot_id. Do not collapse the flights with GROUP BY.",
 "SELECT id,hours,SUM(hours) OVER (PARTITION BY pilot_id) AS total FROM flights ORDER BY id;")
lab(87,"Compare with the group leader",
  "A pilot tied for the highest score in their base has a gap of zero. Every other gap is measured against that same local leader.",[83,86],
 "Subtracting the current value from a window maximum gives a gap.",
 "SELECT id,MAX(hours) OVER ()-hours AS gap FROM flights;","The longest trip has a zero gap.",
 "For each pilot return id and the difference between the highest XP at that base and their own XP as gap. Sort by id.","Use the pilot’s base to limit the maximum.",
 "SELECT id,MAX(xp) OVER (PARTITION BY base_id)-xp AS gap FROM pilots ORDER BY id;")
predict(87,"SELECT id,SUM(xp) OVER (PARTITION BY base_id) AS total FROM pilots WHERE base_id=1 ORDER BY id;","id total",[[1,60],[2,60]],[[1,40],[2,20]],"The window contains both pilots.",[[1,60]],"A window total leaves each input row visible.","Both pilots carry the same base total of 60.")
lab(88,"Find parallel shifts",
  "Ordering the two ids gives each pair a consistent direction. Removing duplicates keeps repeat meetings from inflating the list.",[81,84],
 "Two shifts can share a time while keeping distinct identities.",
 "SELECT a.id,b.id FROM shifts a JOIN shifts b ON a.starts=b.starts AND a.id<b.id;","Each matching pair has a common timestamp.",
 "Return pairs of different staffed pilot ids starting at the same time. Use smaller pilot id first, remove duplicate pairs and sort by both ids.","Compare pilot ids rather than shift ids. DISTINCT can remove a repeated pairing.",
 "SELECT DISTINCT a.pilot_id,b.pilot_id FROM shifts a JOIN shifts b ON a.starts=b.starts AND a.pilot_id<b.pilot_id ORDER BY a.pilot_id,b.pilot_id;")
lab(89,"Count empty slots per day",
  "The date part brings different times on the same day together. Only shifts lacking a pilot increase the vacancy count.",[61,82],
 "Grouping the date portion of a timestamp collects one day at a time.",
 "SELECT SUBSTR(starts,1,10) AS day FROM shifts;","The first ten characters contain the date.",
 "Return day and the number of vacant shifts as vacant for each date. Sort by day. Include dates with zero vacancies.","Count missing pilot ids in the expression. Filtering them out would lose staffed days.",
 "SELECT SUBSTR(starts,1,10) AS day,SUM(CASE WHEN pilot_id IS NULL THEN 1 ELSE 0 END) AS vacant FROM shifts GROUP BY day ORDER BY day;")
lab(90,"Shift comparison",
  "Subtracting one removes the current shift from its own comparison. A shift alone at its start time therefore reports zero others.",[78,86,88],
 "A window can show how much company a pilot has at the start of each shift.",
 "SELECT id, COUNT(*) OVER (PARTITION BY starts) FROM shifts;","Shifts at the same instant share the same count.",
 "For each staffed shift return shift id, pilot name as pilot, starts and the number of other staffed shifts starting then as others. Sort by starts then shift id.","Join to pilots first to remove vacant shifts. Subtract the current row from the partition count.",
 "SELECT s.id,p.name AS pilot,s.starts,COUNT(*) OVER (PARTITION BY s.starts)-1 AS others\nFROM shifts s JOIN pilots p ON p.id=s.pilot_id ORDER BY s.starts,s.id;")

// 10 · Frames, ties and final reports.
lab(94,"Specify a running frame",
  "Each pilot starts a new running total. Ordering the rows inside the window defines which flights have already contributed.",[86,91],
 "A ROWS frame counts physical rows. Include a unique tie breaker in the window order.",
 "SELECT id,SUM(xp) OVER (ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) FROM pilots;","Each step includes the current row and every earlier row.",
 "Return flight id and cumulative hours as running for that pilot in flight id order. Display all rows in ascending flight id order.","Partition by pilot before ordering the window.",
 "SELECT id,SUM(hours) OVER (PARTITION BY pilot_id ORDER BY id ROWS UNBOUNDED PRECEDING) AS running FROM flights ORDER BY id;")
predict(94,"SELECT id,SUM(hours) OVER (ORDER BY id) AS running FROM flights WHERE id<=3 ORDER BY id;","id running",[[1,3],[2,5],[3,6]],[[1,3],[2,2],[3,1]],"Carry the previous sum forward.",[[1,6],[2,6],[3,6]],"Which rows have been reached at each step?","The running sum starts at 3, adds 2, then adds 1.")
lab(95,"Share a rank without gaps",
  "Equal scores receive the same place. Sorting by id afterwards keeps the display stable without splitting the tie.",[92,93],
 "DENSE_RANK shares a place among equal values. Sorting the window by a second, unique value breaks ties.",
 "SELECT id,DENSE_RANK() OVER (ORDER BY hours DESC) FROM flights;","A shared duration produces a shared place.",
 "Return pilot id and dense XP rank as place, highest score first. Keep ties. Display by place then id.","Move the id tie breaker out of the window and keep it in the display order.",
 "SELECT id,DENSE_RANK() OVER (ORDER BY xp DESC) AS place FROM pilots ORDER BY place,id;",
 "SELECT id,DENSE_RANK() OVER (ORDER BY xp DESC,id) AS place FROM pilots ORDER BY place,id;")
lab(96,"Choose a single representative",
  "Numbering rows within each base makes one winner easy to select. The secondary ordering key settles a tie before numbering.",[93,95],
 "ROW_NUMBER assigns distinct positions even to equal scores.",
 "SELECT id,ROW_NUMBER() OVER (ORDER BY xp DESC,id) AS pos FROM pilots;","A smaller id wins a score tie.",
 "Return base_id and pilot id for the top scorer at each staffed base. Break ties by smaller id. Sort by base_id.","Number the pilots inside a common table expression, then keep position one.",
 "WITH ranked AS (SELECT base_id,id,ROW_NUMBER() OVER (PARTITION BY base_id ORDER BY xp DESC,id) AS pos FROM pilots)\nSELECT base_id,id FROM ranked WHERE pos=1 ORDER BY base_id;")
lab(97,"Differentiate ranking rules",
  "Competition ranking counts the rows ahead. Two flights tied for first leave the next flight in third place.",[92,95],
 "RANK leaves a gap after a tie. DENSE_RANK advances one place per distinct score.",
 "SELECT id,RANK() OVER (ORDER BY xp DESC) FROM pilots;","When two people tie for first, the next person takes third.",
 "Return flight id and competition rank as place for longest hours first. Leave gaps after ties. Display by place then id.","Choose the ranking function that counts preceding rows when the score changes.",
 "SELECT id,RANK() OVER (ORDER BY hours DESC) AS place FROM flights ORDER BY place,id;")
predict(97,"SELECT id,DENSE_RANK() OVER (ORDER BY xp DESC) AS place FROM pilots ORDER BY place,id;","id place",[[1,1],[3,1],[2,2],[4,3]],[[1,1],[3,1],[2,3],[4,4]],"Does dense ranking leave a gap after the tie?",[[1,1],[3,2],[2,3],[4,4]],"Do equal scores earn different dense ranks?","Two equal leaders share first. The remaining distinct scores take second and third.")
lab(98,"Inspect a key lookup",
  "A primary-key lookup can go straight to one pilot. Compare its plan with a search on a column without an index before assuming two filters cost the same.",[34,96],
 "A query plan describes how SQLite locates rows. SEARCH indicates a targeted lookup and SCAN indicates a traversal.",
 "EXPLAIN QUERY PLAN SELECT name FROM pilots WHERE id=2;","A primary key lets SQLite locate one row directly. Open Query plan after running your own query.",
 "Return the name and xp of pilot 3 using its id. Run the query and inspect its plan.","Write the SELECT itself. The lab generates the plan separately.",
 "SELECT name,xp FROM pilots WHERE id=3;")
lab(99,"Keep both zone leaders",
  "A tie is decided by total hours across the zone. Ranking individual flights could miss a pilot whose hours were split across trips.",[46,95],
 "Ranking grouped totals requires two stages.",
 "WITH t AS (SELECT pilot_id,SUM(hours) AS total FROM flights GROUP BY pilot_id) SELECT pilot_id,DENSE_RANK() OVER (ORDER BY total DESC) FROM t;","The window now sees one row per person.",
 "Return zone and pilot_id for every pilot tied for most combined hours in that zone. Order by zone then pilot_id.","Sum by zone and pilot first. Rank each zone separately and keep the first rank.",
 "WITH t AS (SELECT zone,pilot_id,SUM(hours) AS total FROM flights GROUP BY zone,pilot_id),\nr AS (SELECT zone,pilot_id,DENSE_RANK() OVER (PARTITION BY zone ORDER BY total DESC) AS place FROM t)\nSELECT zone,pilot_id FROM r WHERE place=1 ORDER BY zone,pilot_id;")
lab(100,"Regional standings",
  "Tied pilots keep the same place. The running total still advances one pilot at a time in a predictable order within each zone.",[86,94,95,99],
 "A standings table can show both a shared rank and a deterministic running total.",
 "SELECT id, DENSE_RANK() OVER (ORDER BY xp DESC), SUM(xp) OVER (ORDER BY xp DESC,id ROWS UNBOUNDED PRECEDING) FROM pilots;","Only the running total needs a unique tie breaker inside its window.",
 "For each zone and pilot return zone, pilot_id, summed hours as total, dense rank in zone by total descending as place and zone sum as running (total descending, then pilot_id ascending). Order by zone, place, pilot_id.","Compute totals once. Use two partitioned windows and put the pilot id only in the running window’s order.",
 "WITH t AS (SELECT zone,pilot_id,SUM(hours) AS total FROM flights GROUP BY zone,pilot_id)\nSELECT zone,pilot_id,total,DENSE_RANK() OVER (PARTITION BY zone ORDER BY total DESC) AS place,\nSUM(total) OVER (PARTITION BY zone ORDER BY total DESC,pilot_id ROWS UNBOUNDED PRECEDING) AS running\nFROM t ORDER BY zone,place,pilot_id;")

workshops.get(46).task.sqlExperiment={
 title:"Try a named result",
 intro:"A common table expression (CTE) is a name for a query result inside one statement. Try the part inside the parentheses on its own first. You should see Ice with 7 hours and Sea with 3.",
 code:"WITH totals AS (\n  SELECT zone, SUM(hours) AS total\n  FROM flights GROUP BY zone\n)\nSELECT zone, total FROM totals WHERE total > 4;",
 tryNext:"Try the full statement using Try SQL. Lower the cutoff to 2. Which zone comes back? For the mission, switch from zones to pilots and check whether exactly four hours should count."
}
workshops.get(98).task.sqlExperiment={
 title:"Compare plans before and after an index",
 intro:"An index is an extra lookup structure that SQLite maintains when rows change. Below, by_zone is the name we give it and flights(zone) identifies the column it organises. Use Try SQL to run both lines together.",
 code:"CREATE INDEX by_zone ON flights(zone);\nSELECT hours FROM flights WHERE zone = 'Ice';",
 tryNext:"Look for SCAN before and SEARCH after. Now index hours instead and compare. An index costs storage and work on updates, so check which filter can use it. EXPLAIN QUERY PLAN before a SELECT shows just the plan. For the mission, remove the index statement and submit only your pilot query."
}

// Separate deliverables for the five Flight staffing report stages.
const stages=[
 ["Active base list","Return each base_id represented in pilots once, highest id first. Omit bases without pilots.",
  "SELECT DISTINCT base_id FROM pilots ORDER BY base_id DESC;",
  "Read the ids from the people assigned to bases. Repeated assignments should produce one row."],
 ["Staffing gaps","Return base id, base name and number of assigned pilots with at least 20 XP as ready. Include bases with no qualifying pilots. Put the lowest counts first, then base name alphabetically.",
  "SELECT b.id,b.name,COUNT(p.id) AS ready FROM bases b LEFT JOIN pilots p ON p.base_id=b.id AND p.xp>=20 GROUP BY b.id,b.name ORDER BY ready,b.name;",
  "A right-side threshold belongs in the join. Count only real pilot matches."],
 ["Dispatch review","Return every pilot id, callsign as radio and workload label as risk. Show Unlisted for NULL or blank callsigns. Label 5 or more total flight hours High, 1–4 Normal and zero Rest. Sort by id.",
  "SELECT p.id,COALESCE(NULLIF(p.callsign,''),'Unlisted') AS radio,CASE WHEN SUM(f.hours)>=5 THEN 'High' WHEN SUM(f.hours)>0 THEN 'Normal' ELSE 'Rest' END AS risk FROM pilots p LEFT JOIN flights f ON f.pilot_id=p.id GROUP BY p.id ORDER BY p.id;",
  "Retain pilots without flights. A missing sum should reach the resting category."],
 ["Cover the roster","For each pilot with flights but no assigned shift return pilot id, name and number of flights as trips. Avoid duplicate people. Order by trips descending then id ascending.",
  "SELECT p.id,p.name,COUNT(*) AS trips FROM pilots p JOIN flights f ON p.id=f.pilot_id WHERE NOT EXISTS (SELECT 1 FROM shifts s WHERE s.pilot_id=p.id) GROUP BY p.id,p.name ORDER BY trips DESC,p.id;",
  "Look for a matching assignment for each person. The vacant shift must not eliminate other pilots."],
 ["Base hours leaderboard","Return every base id, summed flight hours as total (zero if none), dense rank by descending total as place and running hours as running. Include all pilots even without shifts. Accumulate and display by total descending then base id ascending. Equal totals share a rank.",
  "WITH t AS (SELECT b.id,COALESCE(SUM(f.hours),0) AS total FROM bases b LEFT JOIN pilots p ON p.base_id=b.id LEFT JOIN flights f ON f.pilot_id=p.id GROUP BY b.id)\nSELECT id,total,DENSE_RANK() OVER (ORDER BY total DESC) AS place,SUM(total) OVER (ORDER BY total DESC,id ROWS UNBOUNDED PRECEDING) AS running FROM t ORDER BY total DESC,id;",
  "Start from bases and join pilots and flights once each. The rank ignores ids while the running sum uses them to break ties."]
]
export function sqlCapstone(n){
 const [title,caption,answer,why]=stages[n]
 return [{type:"code",l:{lang:"SQL",answer},title,caption,start:"",answer,why,spec:querySpec(answer)}]
}
