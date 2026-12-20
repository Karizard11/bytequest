import {lab,groups,instructions} from "./series-lab"
const base="CREATE TABLE sailing(id INTEGER PRIMARY KEY, port TEXT NOT NULL, seats INTEGER NOT NULL CHECK(seats>=0), version INTEGER NOT NULL DEFAULT 1);\n"
const insert=values=>"INSERT INTO sailing(id,port,seats) VALUES "+values+";"
const seed=base+insert("(1,'East',4),(2,'West',0),(3,'East',2),(4,'Bay',1)")
const chapters=[
 ["A stable primary key identifies a row even if the port changes. A separate unique constraint protects a public reference.",
 "CREATE TABLE cargo(id INTEGER PRIMARY KEY, code TEXT NOT NULL UNIQUE);","How many distinct codes can four rows share if every code is UNIQUE and required?","4","1","0"],
 ["Zero seats is a valid sold-out state. NOT NULL excludes missing values while CHECK sets inclusive bounds.",
 "CREATE TABLE cabin(n INTEGER NOT NULL CHECK(n BETWEEN 0 AND 8));","Which value passes a required range of 0 through 8?","0","NULL","-1"],
 ["A foreign key links a child record to its parent. SQLite needs foreign keys enabled on each connection. This lab enables them.",
 "CREATE TABLE ticket(trip INTEGER NOT NULL REFERENCES sailing(id));","Which sailing id can a new ticket reference in this sample?","2","0","9"],
 ["An index provides an ordered lookup path. Column order matters when a query uses only a leading prefix.",
 "CREATE INDEX by_port ON sailing(port,id);","Which lookup has port as the leading key?","(port, seats)","(seats, port)","(version, id)"],
 ["Subtract only where enough seats remain. Checking availability inside UPDATE avoids relying on a stale read.",
 "UPDATE sailing SET seats=seats-2 WHERE id=1 AND seats>=2;","A request for 3 seats meets a balance of 2. How many rows should change?","0","1","2"],
 ["Wrap a related batch in one transaction. ROLLBACK discards pending changes while COMMIT makes the final state visible.",
 "BEGIN;\nUPDATE sailing SET version=version+1 WHERE id=1;\nROLLBACK;","A version of 4 is incremented twice then rolled back. What remains?","4","5","6"],
 ["A migration must preserve existing rows. A required column needs a default when existing records lack a value.",
 "ALTER TABLE sailing ADD COLUMN held INTEGER NOT NULL DEFAULT 0 CHECK(held>=0);","What does an existing row receive for held?","0","NULL","Its seat count"],
 ["A partial index keeps only rows satisfying a predicate. Test with EXPLAIN QUERY PLAN in SQLite. PostgreSQL uses its own EXPLAIN output.",
 "CREATE INDEX open_port ON sailing(port) WHERE seats>0;\nEXPLAIN QUERY PLAN SELECT id FROM sailing WHERE port='East' AND seats>0;","Which predicate excludes sold-out rows from the index?","seats > 0","seats >= 0","seats IS NOT NULL"],
 ["A restored snapshot can have the right row count yet contain wrong values. A view should keep reporting mismatches when data changes.",
 "CREATE VIEW lost AS SELECT id FROM sailing EXCEPT SELECT id FROM restored;","Which check finds a missing ID when total row counts match?","Set difference","Row count","Largest seat count"],
 ["Optimistic writes check the saved version and the remaining stock together. Incrementing the version makes an old request fail on replay.",
 "UPDATE sailing SET seats=seats-1,version=version+1 WHERE id=1 AND version=1 AND seats>=1;","What blocks a replay after a successful write even if seats remain?","A stale version","A larger balance","A port name"]
]
const check=(sql,result,label)=>({sql,result,label})
const reject=(sql,label)=>({sql,reason:"constraint",label})
const allow=(sql,label)=>({sql,label})
const names=["ferry","coach","tram","shuttle"]
function part(j,i){
 const name=names[i],id=i+1,n=[2,1,2,3][i]
 if(j<=2){
  const field=["ref TEXT NOT NULL UNIQUE","qty INTEGER NOT NULL CHECK(qty BETWEEN 0 AND "+(5+i)+")","trip INTEGER NOT NULL REFERENCES sailing(id)"][j]
  const add=(key,v)=>"INSERT INTO "+name+" VALUES ("+key+","+v+");"
  const v=["'E'",0,2][j],w=["'W'",5+i,1][j]
  return ["Create "+name+" with id INTEGER PRIMARY KEY and "+field+".","CREATE TABLE "+name+"(id INTEGER PRIMARY KEY, "+field+");",
   check("SELECT pk FROM pragma_table_info('"+name+"') WHERE name='id'",1,"Primary key on id"),
   allow(add(1,v),"Accept a valid row"),allow(add(2,w),"Accept the other endpoint"),
   reject(add(3,"NULL"),"Reject missing data"),reject(add(4,[v,6+i,99][j]),["Reject duplicate codes","Reject excess quantity","Reject absent parent"][j]),
   ...(j===1?[reject(add(5,-1),"No negative quantities")]:[])]
 }
 if(j===3||j===7){
  const cols=["port, seats","seats, version","version, port","port, version, seats"][i]
  const index="find_"+name
  const where=j===7?" WHERE seats > 0":""
  return ["Index sailing as "+index+" on ("+cols+")"+(where?" for rows with seats > 0 only":"")+".",
   "CREATE INDEX "+index+" ON sailing("+cols+")"+where+";",
   check("SELECT group_concat(name, ', ') FROM (SELECT name FROM pragma_index_info('"+index+"') ORDER BY seqno)",cols,"Verify column order"),
   check("SELECT partial FROM pragma_index_list('sailing') WHERE name='"+index+"'",where?1:0,"Verify the sailing index"),
   ...(where?[check("SELECT count(*) FROM sailing INDEXED BY "+index+" WHERE seats>0",3,"Use the partial index to read open sailings")]:[])]
 }
 if([4,5,9].includes(j)){
  const query=j===5?"UPDATE sailing SET version=version+1 WHERE id="+id+";":
   "UPDATE sailing SET seats=seats-"+n+(j===9?", version=version+1":"")+" WHERE id="+id+" AND seats>="+n+(j===9?" AND version=1":"")+";"
  return [j===5?"Increment version once on sailing "+id+".":"Request "+n+" seats on sailing "+id+" if available."+(j===9?" Require version 1 and increment it on success.":""),query]
 }
 if(j===6){
  const col=["held","walkups","refunds","waitlist"][i]
  return ["Add required INTEGER column "+col+" to sailing, default "+i+", no negative values.",
   "ALTER TABLE sailing ADD COLUMN "+col+" INTEGER NOT NULL DEFAULT "+i+" CHECK("+col+">=0);",
   check("SELECT count(*) FROM sailing WHERE "+col+"="+i,4,"Backfill old rows"),
   reject("UPDATE sailing SET "+col+"=-1 WHERE id=2","Reject a negative "+col),
   reject("UPDATE sailing SET "+col+"=NULL WHERE id=1","Require "+col)]
 }
 const [view,goal,query]=[
  ["missing","missing from restored","SELECT id FROM sailing EXCEPT SELECT id FROM restored"],
  ["added","only in restored","SELECT id FROM restored EXCEPT SELECT id FROM sailing"],
  ["wrong_port","present in both with changed ports","SELECT id FROM sailing JOIN restored USING(id) WHERE sailing.port<>restored.port"],
  ["wrong_seats","present in both with changed seat counts","SELECT id FROM sailing JOIN restored USING(id) WHERE sailing.seats<>restored.seats"]
 ][i]
 return ["Create view "+view+" returning only id for records "+goal+".","CREATE VIEW "+view+" AS "+query+";"]
}
export function ledgerSeries(c,j,k){
 const [idea,sample,...edge]=chapters[j],ids=groups[k],parts=names.map((_,i)=>part(j,i))
 const queries=ids.map(i=>parts[i][1])
 const end=k%3===0&&k<9?"ROLLBACK":"COMMIT"
 const wrap=lines=>j===5?["BEGIN;",...lines,end+";"].join("\n"):lines.join("\n")
 const answer=wrap(queries)
 const restore="\nCREATE TABLE restored AS SELECT * FROM sailing WHERE id<>2;\nUPDATE restored SET seats=9 WHERE id=1;\nUPDATE restored SET port='Bay' WHERE id=3;\nINSERT INTO restored VALUES(5,'East',2,1);"
 const spec={mode:"schema",schemaSetup:seed+(j===8?restore:""),tests:ids.flatMap(i=>parts[i].slice(2)),workshopId:c.id}
 if([4,5,9].includes(j)){
  spec.ledger=true
  spec.variants=["","UPDATE sailing SET seats=5;","UPDATE sailing SET version=2, seats=seats+1;"]
  spec.tests=[{pattern:"\\bUPDATE\\s+sailing\\b",label:"Perform an update"}]
  if(j===5)spec.transaction=end
 }
 if(j===8){
  const checks=(expected)=>ids.map(i=>check("SELECT group_concat(id) FROM (SELECT id FROM "+["missing","added","wrong_port","wrong_seats"][i]+" ORDER BY id)",expected[i],"Check the restored IDs"))
  spec.tests=[...checks(["2","5","3","1"]),allow("DELETE FROM restored; INSERT INTO restored SELECT * FROM sailing;","Rebuild the snapshot"),...checks([null,null,null,null])]
 }
 const title=parts[ids.at(-1)][0],trace="Compare the sample rows before and after each statement. "+idea
 const goal="SQLite practice for a PostgreSQL project. The checker uses SQLite. Test native locking and query plans separately.\n"+spec.schemaSetup+"\n"+(j===5?"Use one BEGIN transaction and finish with "+end+".\n":"")+instructions(parts,ids)+(spec.ledger?"\nPreserve all other values. Checks vary balances and versions.":"")
 const {forecast}=sqlPreview(j,k)
 return lab(c,j,k,{lang:"SQL",ext:"sql",spec,idea,sample,trace,goal,title,answer,start:k>=8?"":ids.length>1?wrap(queries.slice(0,-1)):j===5?"BEGIN;\n"+end+";":"SELECT * FROM sailing;",forecast,edge})
}

export function sqlPreview(j,k){
 const n=k+1,qty=k-1,cost=k%3+1
 const sample=base+insert("(1,'East',"+n+"),(2,'West',0),(3,'East',2)")
 let script,want
 if(j<3){
  const id=k%4?n+1:1,ref=k%3?"B"+n:"A"
  const addParent=k>=3&&k%2===0
  const parent=addParent?insert("("+n+",'Bay',"+(n+1)+")")+"\n":""
  const read=k<3?"SELECT trip FROM ticket;":"SELECT seats FROM sailing JOIN ticket ON sailing.id=ticket.trip;"
  script=[
   "CREATE TABLE tag(id INTEGER PRIMARY KEY, ref TEXT UNIQUE);\nINSERT INTO tag VALUES(1,'A');\nINSERT INTO tag VALUES("+id+",'"+ref+"');\nSELECT COUNT(*) FROM tag;",
   "CREATE TABLE cabin(qty INTEGER NOT NULL CHECK(qty BETWEEN 0 AND 5));\nINSERT INTO cabin VALUES("+qty+");\nSELECT qty FROM cabin;",
   "PRAGMA foreign_keys=ON;\n"+sample+"\n"+parent+"CREATE TABLE ticket(trip INTEGER REFERENCES sailing(id));\nINSERT INTO ticket VALUES("+n+");\n"+read
  ][j]
  want=[id===1||ref==="A"?"reject":2,qty<0||qty>5?"reject":qty,n<=3?n:addParent?n+1:"reject"][j]
 }else{
  const rollback=k%2===1
  const version=k%3===1?2:1
  const port=k%2?"East":"West"
  const threshold=k%4
  const [statement,value]={
   3:["CREATE INDEX destination ON sailing(port,seats);\nSELECT sum(seats) FROM sailing WHERE port='"+port+"';",port==="East"?n+2:0],
   4:["UPDATE sailing SET seats=seats-"+cost+" WHERE id=1 AND seats>="+cost+";\nSELECT seats FROM sailing WHERE id=1;",n>=cost?n-cost:n],
   5:["BEGIN;\nUPDATE sailing SET seats=seats+2 WHERE id=1;\n"+(rollback?"ROLLBACK":"COMMIT")+";\nSELECT seats FROM sailing WHERE id=1;",rollback?n:n+2],
   6:["ALTER TABLE sailing ADD COLUMN held INTEGER NOT NULL DEFAULT "+k+";\nSELECT sum(held) FROM sailing;",3*k],
   7:["CREATE INDEX open_port ON sailing(port) WHERE seats>"+threshold+";\nSELECT count(*) FROM sailing WHERE seats>"+threshold+";",[n,0,2].filter(x=>x>threshold).length],
   8:["CREATE TABLE restored AS SELECT * FROM sailing WHERE seats<>"+threshold+";\nSELECT count(*) FROM (SELECT id FROM sailing EXCEPT SELECT id FROM restored);",[n,0,2].filter(x=>x===threshold).length],
   9:["UPDATE sailing SET seats=seats-"+cost+", version=version+1 WHERE id=1 AND seats>="+cost+" AND version="+version+";\nSELECT "+(k<3?"version":"seats")+" FROM sailing WHERE id=1;",k<3?(version===1&&n>=cost?2:1):(version===1&&n>=cost?n-cost:n)]
  }[j]
  script=sample+"\n"+statement
  want=value
 }
 return {script,want,forecast:["Predict the single value from SELECT. If a constraint prevents the script from finishing, type reject.\n"+script,want,chapters[j][0]]}
}
