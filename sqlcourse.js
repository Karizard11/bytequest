// The same expedition log is used throughout both SQL courses.
export const dataset=[
 ['bases',['id','name'],[[1,'Bay'],[2,'Peak'],[3,'Reef']]],
 ['pilots',['id','name','base_id','xp','callsign'],[[1,'Jo',1,40,'Fox'],[2,'Kai',1,20,null],[3,'Ada',2,40,'Sky'],[4,'Bo',2,10,null]]],
 ['flights',['id','pilot_id','zone','hours'],[[1,1,'Ice',3],[2,1,'Sea',2],[3,2,'Sea',1],[4,3,'Ice',4]]]
]
const ddl=[
 'CREATE TABLE bases(id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE)',
 'CREATE TABLE pilots(id INTEGER PRIMARY KEY, name TEXT NOT NULL, base_id INTEGER NOT NULL REFERENCES bases(id), xp INTEGER NOT NULL CHECK(xp>=0), callsign TEXT)',
 'CREATE TABLE flights(id INTEGER PRIMARY KEY, pilot_id INTEGER NOT NULL REFERENCES pilots(id), zone TEXT NOT NULL, hours INTEGER NOT NULL CHECK(hours>0))'
]
const literal=x=>x===null?'NULL':typeof x==='string'?"'"+x.replaceAll("'","''")+"'":String(x)
export const seed=dataset.map(([name,,rows],i)=>ddl[i]+';\nINSERT INTO '+name+' VALUES '+rows.map(row=>'('+row.map(literal).join(',')+')').join(',')+';').join('\n')
export const extra="INSERT INTO bases VALUES (4,'Ridge'); INSERT INTO pilots VALUES(5,'Amy',3,60,'A'),(6,'Yan',1,20,NULL),(7,'Jo',3,5,'Bird'); INSERT INTO flights VALUES(5,5,'Ice',7),(6,2,'Sky',5),(7,5,'Sea',2),(8,7,'Sea',3);"
// The extra schedule belongs only to the new SQL workshops. Legacy queries
// and Database Design continue to start from their original three tables.
export const shifts=['shifts',['id','pilot_id','starts'],[
 [1,1,'2030-05-01 08:00'],[2,2,'2030-05-01 08:00'],[3,1,'2030-05-01 16:00'],
 [4,4,'2030-05-02 00:00'],[5,null,'2030-05-03 12:00']
]]
export const schedule="CREATE TABLE shifts(id INTEGER PRIMARY KEY, pilot_id INTEGER REFERENCES pilots(id), starts TEXT NOT NULL);\nINSERT INTO shifts VALUES "+
 shifts[2].map(row=>'('+row.map(literal).join(',')+')').join(',')+';'
export const rosterChanges=[
 '',
 extra+" INSERT INTO shifts VALUES(6,5,'2030-05-01 00:00'),(7,7,'2030-05-01 23:59');",
 "UPDATE pilots SET xp=0, callsign='' WHERE id=2; UPDATE pilots SET callsign='A_1' WHERE id=3;"+
 " INSERT INTO pilots VALUES(8,'Jo',1,30,'AX1'),(9,'amy',2,30,NULL),(10,'Kai',1,40,'K_2');"+
 " INSERT INTO bases VALUES(6,'Dune'); INSERT INTO flights VALUES(9,8,'Sea',4),(10,9,'Ice',3),(11,9,'Sea',3),(12,2,'Sea',3);"+
 " INSERT INTO shifts VALUES(8,8,'2030-04-30 23:59'),(9,9,'2030-05-01 08:00');"
]
export function queries(add){
 function q(title,why,read,example,prediction,because,tour,goal,answer,hint,settings={}){
  const checks={hint,mode:'query',ordered:!!settings.sort,labels:!!settings.labels}
  add(title,why,read,example,prediction,because,{mode:'query',hint:'Compare your change to the highlighted value in the original query.',ordered:true,labels:true},goal,settings.start||'',answer,checks,{lang:'SQL',tour, ...settings})
 }
 q('Read your first table','A database stores information. Think of a table as a grid. Each row describes one thing and each column describes one property. Our pilots table contains four people.',
 '~FROM pilots~ says where to look. Open Data to see the rows before you run anything.|~SELECT name~ asks for just the name column. End each SQL instruction with a semicolon. Reading leaves the original table intact.',
 'SELECT @name@xp@\nFROM pilots;',['Four names','One name','All five columns'],'SELECT picks columns. There is no rule limiting the rows, so all four pilots appear.',
 '2|Start with the pilots table. Jo, Kai, Ada and Bo each occupy a row. / 1:name|For each row keep only the name cell. Try the star character instead of name to see every column.',
 'Return the name and xp columns, in that order, for every pilot. Separate column names with a comma.',
 'SELECT name, xp FROM pilots;','List both columns after SELECT, then tell SQL to read pilots.')
 q('Filter with WHERE','Most screens need only a slice of a table. You can ask the database to discard rows before sending results to the app.',
 'A condition is a question with a yes or no answer. ~WHERE~ keeps rows whose answer is true.|Use a single equals sign to compare values in SQL. Put text in single quotes and leave numbers unquoted.',
 "SELECT id, hours FROM flights\nWHERE zone = '@Ice@Sea@';",['Flights 1 and 4','Flight 1 only','All flights'],'Two different flights visited Ice. Each matching flight keeps its own row.',
 '1|The flights table records individual journeys. / 2|Compare each zone with Ice. Sea fails the test. / 1:id, hours|Show only the matching IDs and durations.',
 'Return only the names of pilots with at least 40 xp. Use >= to include exactly 40.',
 'SELECT name FROM pilots WHERE xp >= 40;','A strict greater-than comparison would drop both pilots who have exactly 40 xp.')
 q('Combine rules','Suppose a dispatch screen needs a specific base and sufficient experience. One filter can check both rules.',
 '~AND~ requires both conditions to be true. ~OR~ requires at least one.|Write a full comparison on each side. Use parentheses around alternatives when combining AND with OR.',
 'SELECT name FROM pilots\nWHERE base_id = 1 @AND@OR@ xp >= 40;',['Jo','Jo and Kai','Jo and Ada'],'Kai is at Bay but has 20 xp. Ada has the experience but is based at Peak.',
 '2:base_id = 1|Bay has Jo and Kai. / 2:xp >= 40|Jo and Ada have enough experience. / 2:AND|Only Jo belongs to both groups.',
 'Show flight id values for journeys to Sea lasting at least 2 hours.',
 "SELECT id FROM flights WHERE zone = 'Sea' AND hours >= 2;",'Compare zone with a quoted string and hours with a number.')
 q('Sort and limit','A leaderboard needs an explicit order, especially when two pilots tie. The database can return just the first few entries.',
 '~ORDER BY xp DESC~ puts large scores first. ~ASC~ means smallest first.|A second sort key breaks ties. ~LIMIT~ trims the ordered result to a maximum number of rows.',
 'SELECT name FROM pilots\nORDER BY xp @DESC@ASC@, name ASC\nLIMIT 2;',['Ada then Jo','Jo then Ada','Bo then Kai'],'Both leaders have 40 xp. Ascending names put Ada first.',
 '2:xp DESC|Jo and Ada tie for first place. / 2:name ASC|Alphabetical order breaks their tie. / 3|Keep just those two.',
 'Show the three longest flights. Return id and hours, longest first. Break ties with the smaller id first.',
 'SELECT id, hours FROM flights ORDER BY hours DESC, id ASC LIMIT 3;','Use ORDER BY before LIMIT. Give each sort key its own direction.',{sort:true})
 q('Missing information','Some pilots have no assigned callsign. SQL uses NULL to represent a missing value. An empty string is a known text value of length zero.',
 '~IS NULL~ finds missing entries. A normal comparison with NULL gives an unknown result.|~IS NOT NULL~ finds known entries. ~COALESCE(callsign, name)~ uses the name when the callsign is missing.',
 'SELECT name FROM pilots\nWHERE callsign IS @NULL@NOT NULL@;',['Kai and Bo','Jo and Ada','Nobody'],'Only Kai and Bo have a missing callsign.',
 '1|Read all four pilots. / 2|Check for a missing value. Typing = NULL would fail to select these rows.',
 'Display one column for all pilots. Use the callsign when available and the pilot name as a fallback. Name the column label using AS.',
 'SELECT COALESCE(callsign, name) AS label FROM pilots;','Put the preferred value first in COALESCE, then the fallback.',{labels:true})
 q('A list without duplicates','A menu should offer each destination once, even when many flights share it.',
 '~DISTINCT~ keeps one copy of each different result row.|It considers all selected columns together. Adding a unique id would keep every flight.',
 'SELECT DISTINCT @zone@hours@ FROM flights;',['Two zones','Four zones','One zone'],'Ice and Sea each occur twice, so two different values remain.',
 '1:zone|Read Ice, Sea, Sea and Ice. / 1:DISTINCT|Collapse repeated values. This does not delete anything in flights.',
 'List each different base_id used by pilots once, in ascending numeric order.',
 'SELECT DISTINCT base_id FROM pilots ORDER BY base_id;','Choose the one property you want to deduplicate.',{sort:true})
 q('Calculate a column','The log records hours. A planning screen needs minutes. Calculate that value from the original each time so the two cannot disagree.',
 'An expression such as ~hours * 60~ is calculated for every returned row.|~AS~ labels the new result column. It leaves the stored columns unchanged.',
 'SELECT hours * @60@2@ AS minutes\nFROM flights WHERE id = 1;',['180','60','3'],'The first flight lasted three hours. Three groups of sixty minutes give 180.',
 '2|Look up flight 1. / 1:hours * 60|Calculate 3 times 60. / 1:AS minutes|Name the result. If you change the formula, consider whether this name still fits.',
 'Show each pilot name and their xp plus a bonus of 5. Label the second column boosted.',
 'SELECT name, xp + 5 AS boosted FROM pilots;','Use a plus sign and an alias. No stored value needs to change.',{labels:true})
 q('Count and summarize','A dashboard needs one summary of all flights. Aggregate functions combine values from many rows into one result.',
 '~COUNT(*)~ counts rows. ~COUNT(column)~ skips missing values in that column.|~SUM~ adds numbers. ~AVG~ reports their mean. Both skip NULL inputs.',
 'SELECT COUNT(@callsign@*@) AS assigned\nFROM pilots;',['2','4','0'],'Only two pilots have callsigns. Counting all rows would give four.',
 '2|Begin with four records. / 1:callsign|Two values are missing. / 1:COUNT|Count only the two known values.',
 'For flights return one row with the number of flights as trips and total hours as duration.',
 'SELECT COUNT(*) AS trips, SUM(hours) AS duration FROM flights;','Put the two aggregate expressions in the same SELECT.',{labels:true})
 q('Group by category','A single total hides how work is distributed. Grouping builds a separate total for every category.',
 '~GROUP BY zone~ gathers flights with the same zone into groups. ~SUM~ adds the values in a group. ~MAX~ keeps the largest one.|Select the grouping column and an aggregate. A raw id would have no single obvious value within a group.',
 'SELECT zone, @SUM@MAX@(hours) AS duration\nFROM flights GROUP BY zone;',['Ice 7, Sea 3','Ice 4, Sea 2','A single 10'],'Ice totals 3 + 4 and Sea totals 2 + 1. MAX instead keeps the largest value in each group.',
 '2|Split the four flights into two groups. / 1|Apply the same function independently to each group.',
 'Return pilot_id and the total hours as total for each pilot who flew.',
 'SELECT pilot_id, SUM(hours) AS total FROM flights GROUP BY pilot_id;','Group by pilot_id so Jo’s two flights contribute to one total.',{labels:true})
 q('Filter groups with HAVING','A frequent flyer report needs pilots with multiple flights. The count only exists once the group is built.',
 '~WHERE~ selects individual input rows before grouping.|~HAVING~ selects groups after aggregation. It can compare COUNT or SUM with a threshold.',
 'SELECT pilot_id, COUNT(*) AS trips\nFROM flights GROUP BY pilot_id\nHAVING COUNT(*) >= @2@1@;',['Pilot 1','Pilots 1 and 2','Nobody'],'Pilot 1 has two flights. The other active pilots have one each.',
 '2|Group flights by pilot. / 3|Keep groups of at least two rows. / 1|Show the pilot number and the count.',
 'Show zone and SUM(hours) as total only for zones with at least 5 hours of flight time.',
 'SELECT zone, SUM(hours) AS total FROM flights GROUP BY zone HAVING SUM(hours) >= 5;','Compare the sum for each group after GROUP BY.',{labels:true})
 q('Join related tables','A flight stores a pilot number. A reader needs the name. A join connects matching rows without copying every pilot detail into every flight.',
 '~JOIN~ pairs rows where the rule after ~ON~ is true. Use the pilot ID, a stable identifier.|Short names like ~p~ and ~f~ tell SQL which table supplies a column. One pilot can appear many times.',
 "SELECT p.name, f.hours\nFROM flights f JOIN pilots p\nON f.pilot_id = p.id\nWHERE f.zone = '@Ice@Sea@';",['Jo and Ada','Jo and Kai','Kai and Bo'],'Ice flights reference pilots 1 and 3. The join replaces those numbers in the output with Jo and Ada.',
 '2|Start with one row per flight. / 3|Find the pilot whose id equals this flight’s pilot_id. / 4|Keep Ice flights. / 1|Read one property from each table.',
 'Return the pilot name and base name for each pilot. Name the columns pilot and base. Join by base_id.',
 'SELECT p.name AS pilot, b.name AS base FROM pilots p JOIN bases b ON p.base_id = b.id;','Each pilot holds a base_id that matches the id in bases.',{labels:true})
 q('Keep unmatched rows','An inner join hides pilots who have never flown. For a complete roster start from pilots and keep every row on that side.',
 '~LEFT JOIN~ preserves the left row when the right side has no match. The missing right-side columns become NULL.|Count a right-side id to get zero for missing matches. COUNT(*) would count the preserved row.',
 'SELECT p.name, COUNT(f.id) AS trips\nFROM pilots p @LEFT JOIN@JOIN@ flights f\nON f.pilot_id = p.id\nGROUP BY p.id, p.name;', ['Bo has 0 trips','Bo has 1 trip','Bo is missing'],'Bo stays in the roster and has no matching flight id to count.',
 '2|Preserve every pilot. / 3|A missing flight leaves f.id NULL. / 1:COUNT(f.id)|The missing value adds zero to the count.',
 'List every base name with its pilot count as crew. Keep empty bases and order by base id.',
 'SELECT b.name, COUNT(p.id) AS crew FROM bases b LEFT JOIN pilots p ON p.base_id=b.id GROUP BY b.id, b.name ORDER BY b.id;','Begin at bases, even for a base such as Reef with no pilots.',{sort:true,labels:true})
 q('Queries inside queries','A threshold can change as people gain experience. Use another query to compute it from the same data.',
 'A subquery in parentheses can supply a single value to the outer comparison.|Here AVG turns four scores into one number, which the outer WHERE uses for every pilot.',
 'SELECT name FROM pilots\nWHERE xp @>@<@ (SELECT AVG(xp) FROM pilots);',['Jo and Ada','Kai and Bo','All pilots'],'Average xp is 27.5. Only the two pilots with 40 exceed it.',
 '2:SELECT AVG(xp) FROM pilots|Add 40, 20, 40 and 10 and divide by four. / 2:xp >|Compare each individual score to 27.5.',
 'Return id values of flights longer than the average flight. Compute the average from flights.',
 'SELECT id FROM flights WHERE hours > (SELECT AVG(hours) FROM flights);','Use one query for the average and another for individual flight IDs.')
 q('Classify data with CASE','A label can describe a rule more clearly than a raw score. Computing the label avoids maintaining two copies of the same information.',
 '~CASE WHEN~ tests a rule. ~THEN~ supplies a result for matches and ~ELSE~ covers the remainder.|~END~ finishes the expression. The first true rule wins.',
 "SELECT CASE WHEN xp >= @20@30@ THEN 'Ready'\nELSE 'Train' END AS status\nFROM pilots WHERE id = 2;",['Ready','Train','20'],'Kai has exactly 20 xp, which meets the inclusive threshold.',
 '3|Find the pilot with id 2. / 1|Compare 20 with 20. Equality is allowed. / 2|The alternative would run if the threshold were higher.',
 'Show flight id and a column named size. Use Long for 3 hours or more and Short otherwise.',
 "SELECT id, CASE WHEN hours >= 3 THEN 'Long' ELSE 'Short' END AS size FROM flights;",'Keep both text results in single quotes and name the expression after END.',{labels:true})
 q('Name an intermediate result','A long report is easier to maintain when the calculation and the selection have separate names.',
 '~WITH name AS (...)~ defines a temporary query result called a common table expression, or CTE.|The main SELECT can use it like a table during this statement. No permanent table is created.',
 'WITH totals AS (\n  SELECT zone, SUM(hours) AS time FROM flights GROUP BY zone\n)\nSELECT zone FROM totals WHERE time >= @5@3@;', ['Ice','Sea','Both zones'],'The intermediate result contains Ice with 7 and Sea with 3. Only 7 reaches 5.',
 '2|Compute both totals first. / 1|Call that result totals. / 4|The main query can now filter a normal column called time.',
 'Use WITH to total hours per pilot, then return pilot_id and total for pilots with 4 hours or more.',
 'WITH work AS (SELECT pilot_id, SUM(hours) AS total FROM flights GROUP BY pilot_id) SELECT pilot_id, total FROM work WHERE total >= 4;','Give the calculated hours a name inside the CTE.',{labels:true,requires:'WITH'})
 q('Project · Dispatch board','Build a roster showing how long each pilot has flown. Someone who has never flown still needs to appear. Two pilots can share a name.',
 'Use a left join and group by the unique identifier. Names alone can merge different people.|An empty set of matching durations gives a NULL sum. COALESCE can show zero. Sort ties by id for a predictable report.',
 'SELECT p.id, COALESCE(SUM(f.hours), @0@-1@) AS total\nFROM pilots p LEFT JOIN flights f ON p.id = f.pilot_id\nWHERE p.id = 4 GROUP BY p.id;', ['0','NULL','4'],'Bo has no flights. The fallback supplies a number for this case.',
 '2|Keep the pilot even when no flights match. / 3|Inspect only Bo. / 1|The sum is missing, so COALESCE returns the fallback.',
 'Show every pilot once. Return id, name and total hours as total. Include zero for pilots with no flights. Sort by total descending and then id ascending.',
 'SELECT p.id, p.name, COALESCE(SUM(f.hours), 0) AS total\nFROM pilots p LEFT JOIN flights f ON p.id = f.pilot_id\nGROUP BY p.id, p.name\nORDER BY total DESC, p.id ASC;','Start from pilots, group by p.id and p.name, then sort by the total.',{sort:true,labels:true,start:'-- Build the roster here\n'})
}
