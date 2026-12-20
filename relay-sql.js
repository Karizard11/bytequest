import {databaseExercise} from "./workshop-database"
import {rosterChanges} from "./sqlcourse"

const reports=[
 ["Show id, zone, hours for Ice and Sea flights lasting at most two hours. Sort by id.",
 "SELECT id, zone, hours FROM flights\nWHERE zone IN ('Ice','Sea') AND hours<=2 ORDER BY id;",
 "Apply the time condition to both zones. Keep a flight lasting exactly two hours."],
 ["Show the three pilots with the lowest xp. Return id, name, xp. Sort by xp ascending, then id descending to break ties.",
 "SELECT id, name, xp FROM pilots ORDER BY xp, id DESC LIMIT 3;",
 "Sort the whole roster before applying the row limit. Each sort key has its own direction."],
 ["Show zones served by at least two different pilots. Return zone, the distinct pilot count as crew and total hours as hours. Sort by crew descending, then zone.",
 "SELECT zone, COUNT(DISTINCT pilot_id) AS crew, SUM(hours) AS hours\nFROM flights GROUP BY zone HAVING COUNT(DISTINCT pilot_id)>=2\nORDER BY crew DESC, zone;",
 "Repeated flights by one person add hours without adding another crew member. Filter after grouping."],
 ["For each base return its id and the number of distinct pilots there who flew in Sea as flyers. Include zeroes and sort by base id.",
 "SELECT b.id, COUNT(DISTINCT f.pilot_id) AS flyers FROM bases b\nLEFT JOIN pilots p ON p.base_id=b.id\nLEFT JOIN flights f ON f.pilot_id=p.id AND f.zone='Sea'\nGROUP BY b.id ORDER BY b.id;",
 "Keep the zone restriction inside the join so a base without flights remains visible."],
 ["For every pilot return id, total flight hours as total and a review label as review. Use new for no flights, light for one to three hours and busy for four or more. Sort by id.",
 "WITH totals AS (SELECT p.id, COALESCE(SUM(f.hours),0) AS total\n FROM pilots p LEFT JOIN flights f ON f.pilot_id=p.id GROUP BY p.id)\nSELECT id,total,CASE WHEN total=0 THEN 'new' WHEN total<4 THEN 'light' ELSE 'busy' END AS review\nFROM totals ORDER BY id;",
 "Build a row for each pilot before assigning labels. Replace a missing sum with zero."],
 ["List only pilots whose callsign is missing or empty. Return id and their uppercase name as fallback. Sort by id.",
 "SELECT id, UPPER(name) AS fallback FROM pilots\nWHERE callsign IS NULL OR callsign='' ORDER BY id;",
 "An empty string and a database null require separate checks."],
 ["Report shifts from 2030-05-01 08:00 inclusive to 2030-05-02 00:00 exclusive. Return pilot_id and number of shifts as duties per assigned pilot. Sort by pilot_id.",
 "SELECT pilot_id, COUNT(*) AS duties FROM shifts\nWHERE starts>='2030-05-01 08:00' AND starts<'2030-05-02 00:00' AND pilot_id IS NOT NULL\nGROUP BY pilot_id ORDER BY pilot_id;",
 "Use a half-open interval. Midnight belongs to the next day."],
 ["Return one pilot_id for each pilot found in both flights and shifts. Sort ascending and remove duplicates.",
 "SELECT pilot_id FROM flights INTERSECT SELECT pilot_id FROM shifts ORDER BY pilot_id;",
 "Compare sets of IDs. Multiple flights or shifts cannot add a second copy of an ID."],
 ["For each assigned shift return id, pilot_id and its one-based sequence number for that pilot as turn. Number by starts then id. Sort the report by id.",
 "SELECT id,pilot_id,ROW_NUMBER() OVER (PARTITION BY pilot_id ORDER BY starts,id) AS turn\nFROM shifts WHERE pilot_id IS NOT NULL ORDER BY id;",
 "Number each pilot’s shifts in chronological order. The final display order is separate."],
 ["For each zone return only the pilots tied for the most total flight hours there. Show zone, pilot_id, total. Sort by zone then pilot_id.",
 "WITH totals AS (SELECT zone,pilot_id,SUM(hours) AS total FROM flights GROUP BY zone,pilot_id),\nranked AS (SELECT *,DENSE_RANK() OVER (PARTITION BY zone ORDER BY total DESC) AS place FROM totals)\nSELECT zone,pilot_id,total FROM ranked WHERE place=1 ORDER BY zone,pilot_id;",
 "Group before ranking. Keep equal totals tied and use the pilot ID only for the final display."]
]

function sailing(j,t){
 const {schemaSetup}=t.spec,tests=[],spec={mode:"schema",schemaSetup,tests}
 let topic,answer,hint
 const check=(label,sql,result)=>tests.push({label,sql,result})
 const accept=(label,sql)=>tests.push({label,sql})
 const reject=(label,sql)=>tests.push({label,sql,reason:"constraint"})
 if(j<3){
  const [fields,brief,h,valid,invalid]=[
   ["port TEXT NOT NULL, ref TEXT NOT NULL, UNIQUE(port,ref)","Require port and ref as TEXT. The same ref may recur at another port, but each port and ref pair must be unique.",
    "A joint unique constraint tests the two values together.",["'Bay','X'","'East','X'","'Bay','Y'"],["'Bay','X'","NULL,'Z'","'West',NULL"]],
   ["qty INTEGER NOT NULL CHECK(qty BETWEEN 1 AND 6), held INTEGER NOT NULL CHECK(held BETWEEN 0 AND qty)","Require INTEGER qty from 1 to 6, and INTEGER held from 0 to qty, all bounds inclusive.",
    "A check can compare two columns on the current row.",["1,0","6,6","4,2"],["0,0","7,4","4,5","3,-1","NULL,0","4,NULL"]],
   ["trip INTEGER NOT NULL REFERENCES sailing(id), seat INTEGER NOT NULL CHECK(seat>0), UNIQUE(trip,seat)","Require an INTEGER trip that references sailing(id) and a positive INTEGER seat. Each seat must be unique within that trip.",
    "Check the parent trip and the seat’s uniqueness separately.",["1,2","2,2","1,3"],["1,2","99,1","1,0","NULL,7","3,NULL"]]
  ][j]
  topic="Create boarding with id INTEGER PRIMARY KEY followed by these columns in order. "+brief
  answer="CREATE TABLE boarding(id INTEGER PRIMARY KEY, "+fields+");"
  hint=h
  check("Give id the primary key","SELECT pk FROM pragma_table_info('boarding') WHERE name='id'",1)
  valid.forEach((v,i)=>accept("Allow valid booking "+(i+1),"INSERT INTO boarding VALUES ("+(i+1)+","+v+")"))
  invalid.forEach((v,i)=>reject("Reject invalid booking "+(i+1),"INSERT INTO boarding VALUES ("+(i+10)+","+v+")"))
 }else if(j===3||j===7){
  const partial=j===7,cols=partial?"port, version":"version, seats, port"
  const where=partial?" WHERE seats >= 2":""
  topic="Create one index called boarding_lookup on sailing. Index "+cols+" in that order. "+(partial?"Index only rows where seats >= 2. Use that exact predicate so SQLite can use the index for the test query.":"Include every row.")
  answer="CREATE INDEX boarding_lookup ON sailing("+cols+")"+where+";"
  hint="The leading column is the first lookup key. A partial index also needs a row filter."
  check("Verify index columns","SELECT group_concat(name, ', ') FROM (SELECT name FROM pragma_index_info('boarding_lookup') ORDER BY seqno)",cols)
  check("Check row coverage","SELECT partial FROM pragma_index_list('sailing') WHERE name='boarding_lookup'",+partial)
  if(partial)check("Use this index for groups of two","SELECT COUNT(*) FROM sailing INDEXED BY boarding_lookup WHERE seats >= 2",2)
 }else if(j===6){
  topic="Migrate sailing without replacing existing records. Add a required INTEGER priority, default 2, accepting only 1 through 3."
  answer="ALTER TABLE sailing ADD COLUMN priority INTEGER NOT NULL DEFAULT 2 CHECK(priority BETWEEN 1 AND 3);"
  hint="A default fills existing rows. A required constraint prevents explicit nulls on future writes."
  tests.push({pattern:"ALTER\\s+TABLE\\s+sailing\\s+ADD",label:"Use ALTER TABLE"})
  check("Preserve existing sailings","SELECT group_concat(id || port || seats || version, ',') FROM (SELECT * FROM sailing ORDER BY id)","1East41,2West01,3East21,4Bay11")
  check("Backfill four rows","SELECT COUNT(*) FROM sailing WHERE priority=2",4)
  for(const p of [1,3])accept("Allow endpoint "+p,"UPDATE sailing SET priority="+p)
  for(const p of [0,4,"NULL"])reject("Reject priority "+p,"UPDATE sailing SET priority="+p)
 }else if(j===8){
  topic="Create a live view changed(id) listing shared IDs where either the port or the seat count differs between sailing and restored. Ignore added or missing IDs."
  answer="CREATE VIEW changed AS SELECT id FROM sailing JOIN restored USING(id)\nWHERE sailing.port <> restored.port OR sailing.seats <> restored.seats;"
  hint="Join the matching IDs first. Either changed field should be enough to keep a row."
  const query="SELECT group_concat(id) FROM (SELECT id FROM changed ORDER BY id)"
  check("Detect both changes",query,"1,3")
  accept("Replace the snapshot","DELETE FROM restored; INSERT INTO restored SELECT * FROM sailing;")
  check("An exact copy has no differences",query,null)
  accept("Alter a new row","UPDATE restored SET seats=0 WHERE id=4")
  check("Observe later changes",query,"4")
 }else{
  spec.ledger=true
  spec.variants=["","UPDATE sailing SET seats=5;","UPDATE sailing SET seats=seats+1, version=2;"]
  const rollback=j===5
  if(rollback)spec.transaction="ROLLBACK"
  ;[topic,answer,hint]=({
   4:["Deduct two seats from each East sailing with at least two available. Only UPDATE statements are allowed.",
    "UPDATE sailing SET seats=seats-2 WHERE port='East' AND seats>=2;","Select by port, then guard the deduction. Include the exact fit."],
   5:["Rehearse a change. BEGIN, increment version once on every sailing with at least two seats and ROLLBACK. Both the intermediate state and the final table are checked.",
    "BEGIN;\nUPDATE sailing SET version=version+1 WHERE seats>=2;\nROLLBACK;","A rollback still has work to perform. Check which rows would actually change before undoing it."],
   9:["Using UPDATE, book one place on each East sailing with a seat left and version 2. Deduct one and increment version on each success.",
    "UPDATE sailing SET seats=seats-1, version=version+1 WHERE port='East' AND seats>=1 AND version=2;","Require both availability and a matching version on the same row."]
  })[j]
  topic+=" Keep every other value unchanged. Checks vary seat counts and versions."
 }
 return {topic:"Use SQLite. The setup below runs first.\n"+schemaSetup+"\n"+topic,answer,hint,spec}
}

export function revisedSQL(id,j,t){
 if(id==="db"){
  const {topic,answer,spec,trace}=databaseExercise(j,6,true)
  return {topic,answer,spec,hint:j===3?trace:"A unique pair behaves differently from a globally unique label. Trim spaces before testing for blank labels."}
 }
 if(id==="studio6")return sailing(j,t)
 if(id!=="sql")return null
 const [topic,answer,hint]=reports[j]
 const variants=rosterChanges.slice()
 variants[1]+=" INSERT INTO flights VALUES(9,2,'Sky',1);"
 variants[2]+=" INSERT INTO flights VALUES(13,3,'Sea',4); INSERT INTO shifts VALUES(10,2,'2030-05-01 08:00'),(11,NULL,'2030-05-01 12:00');"
 return {topic:"Write one SQLite report. Use the requested column names and order. "+topic,answer,hint,spec:{...t.spec,ordered:true,labels:true,variants}}
}
