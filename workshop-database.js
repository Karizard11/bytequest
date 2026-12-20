const tables=[
 ["airports","code","gates",1,30,"A code identifies an airport. A unique key prevents two rows from claiming it, while a range check validates the gate count."],
 ["docks","berth","depth",2,20,"A dock belongs to a base. A foreign key rejects a reference to a base that the registry does not contain."],
 ["reservations","seat","party",1,6,"Seat numbers can be reused at another base. A compound constraint makes the pair of base and seat unique."],
 ["bookings","ref","guests",1,10,"A migration changes an existing table. A default supplies the new column for existing records. Confirm that older records still exist."],
 ["checkins","ticket","bags",0,4,"A passenger can check in with no luggage. Distinguish a known zero from a missing bag count."],
 ["airlines","prefix","fleet",1,200,"A primary key identifies the record even if its public prefix changes. An independent unique rule protects the prefix."],
 ["hangars","bay","rate",5,90,"A price range includes both endpoints. SQLite CHECK can accept NULL, so explicitly require a value too."],
 ["contacts","email","priority",1,3,"A contact belongs to a base. An email may appear at two bases but should appear only once at each base."],
 ["certificates","serial","months",1,36,"A validity period has a lower and an upper limit. Test both before relying on the register."],
 ["allocations","seat","duration",1,24,"Two clients may request the same seat. A unique database constraint rejects the second insert even if both previously saw availability."]
]
// Keep a complete SQLite transcript. A chapter should require more than
// guessing whether the second INSERT fails. Read the surviving data or
// identify the exact rule that stopped one statement.
function registryTrace(table,tag,n,min,max,pair,schema,k){
 const t="practice_"+table
 const insert=(values,ignore=false)=>"INSERT "+(ignore?"OR IGNORE ":"")+"INTO "+t+" VALUES ("+values+");"
 const first=insert("1,'A',"+min+",1")
 const rows=[
  [insert("2,'B',"+max+",1")+"\nSELECT COUNT(*) FROM "+t+";",2,
   "The two records have different keys. Both endpoints of BETWEEN are valid."],
  [insert("2,'A',"+max+",2",true)+"\nSELECT COUNT(*) FROM "+t+";",pair?2:1,
   pair?"The labels match, but the bases differ. The compound key compares both fields.":"The label alone must be unique. OR IGNORE skips its second occurrence."],
  [insert("2,'B',"+max+",2")+"\n"+insert("3,'C',"+(max+1)+",2",true)+"\nSELECT SUM("+n+") FROM "+t+";",min+max,
   "Add the amounts at both endpoints. OR IGNORE skips the row above the maximum."],
  [insert("2,'A',"+min+",1"),"UNIQUE",
   "A new id does not help when the label and base match an existing record."],
  [insert("2,'B',"+max+",99"),"FOREIGN KEY",
   "The amount is valid, but the referenced base must exist before the child record."],
  [insert("2,'B',"+max+",3")+"\nUPDATE "+t+" SET base_id=2 WHERE id=1;\nSELECT "+tag+" FROM "+t+" WHERE base_id=2;","A",
   "The update changes only the base on the first row. The original label travels with that row."]
 ]
 const [statements,value,why]=rows[k]
 const script=[schema,first,statements].join("\n")
 const ask=k===3||k===4?"Which constraint stops the final insert? Type PRIMARY KEY, UNIQUE, NOT NULL, CHECK or FOREIGN KEY.":
  "What single value does SELECT return? Omit quotation marks."+(k===1||k===2?" OR IGNORE skips a row that breaks a unique or range constraint.":"")
 return ["The bases table contains IDs 1, 2 and 3. Foreign keys are on.\n"+script+"\n"+ask,value,why]
}
export function databaseExercise(j,k,relay=false){
 const [table,tag,n,min,max,idea]=tables[j],pair=[2,7,9].includes(j)!==(relay&&j!==3)
 const key=pair?"base_id, "+tag:tag
 const flags=[
  [0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[0,1,1],[1,1,1],[1,1,1],[1,0,1]
 ][k]
 const [unique,range,fk]=flags
 const cap=k===7
 const required=cap?min+1:min
 const high=cap?max-1:max
 const initial="CREATE TABLE "+table+" (id INTEGER PRIMARY KEY, "+tag+" TEXT NOT NULL, "+n+" INTEGER NOT NULL, base_id INTEGER NOT NULL);"
 function create([u,r,f]){
  const check=relay&&j!==3?" CHECK (length(trim("+tag+")) > 0)":""
  return "CREATE TABLE "+table+" (\n  id INTEGER PRIMARY KEY,\n  "+tag+" TEXT NOT NULL"+check+",\n  "+n+" INTEGER NOT NULL"+(r?" CHECK ("+n+" BETWEEN "+required+" AND "+high+")":"")+",\n  base_id INTEGER NOT NULL"+(f?" REFERENCES bases(id)":"")+(u?",\n  UNIQUE ("+key+")":"")+"\n);"
 }
 const tests=[]
 function insert(label,id,code,amount,base,reject=false){
  tests.push({label,sql:"INSERT INTO "+table+" (id,"+tag+","+n+",base_id) VALUES ("+[id,code===null?"NULL":"'"+code+"'",amount??"NULL",base??"NULL"].join(",")+");",...(reject?{reason:"constraint"}:{})})
 }
 insert("Accept lower bound",1,"A",required,1)
 insert("Accept upper bound",2,"B",high,2)
 insert("Reject a repeated ID",2,"C",required,3,true)
 insert("Require "+tag,3,null,required,2,true)
 insert("Require "+n,4,"D",null,1,true)
 insert("Require base_id",5,"E",required,null,true)
 insert("Check duplicate "+key,6,"A",high,1,unique)
 if(pair)insert("Allow the same label at a different base",7,"A",required,2)
 insert("Check below range",8,"F",required-1,2,range)
 insert("Check above range",9,"G",high+1,2,range)
 insert("Check reference to absent base 99",10,"H",required,99,fk)
 if(j===3&&k>=4&&k<=8)return migrateBookings(k,create(flags),idea,tests,relay)
 if(relay){
  if(!pair)insert("Reject the label even at another base",7,"A",required,2,true)
  insert("Reject a space-only label",11,"   ",required,2,true)
  insert("Reject an empty label",12,"",required,2,true)
  insert("Keep a nonempty label with a space",13,"Bay A",high,2)
 }
 const uniqueness=relay&&pair?"Make the combination of base_id and "+tag+" unique. Allow the same "+tag+" at a different base.":"Make "+key+" unique."
 const instructions=[unique?uniqueness:"Allow repeated labels.",
  range?"Require "+n+" between "+required+" and "+high+" inclusive.":"Do not restrict the numeric range yet.",
  fk?"Reference bases(id) from base_id.":"Leave base_id without a foreign key for now."].join(" ")
 const topic="Create "+table+" with id INTEGER PRIMARY KEY, "+tag+" TEXT, "+n+" INTEGER and base_id INTEGER. Require all three non-key fields. " +instructions+(relay?" Reject empty "+tag+" values and those containing only ordinary spaces. Allow spaces within a valid label.":"")
 const answer=create(flags)
 const debug=k===1||k===3
 const start=k===0?initial.replace("PRIMARY KEY",""):debug?answer.replace(",\n  UNIQUE ("+key+")",""):""
 const sample=k>=6?"CREATE TABLE tags (id INTEGER PRIMARY KEY, label TEXT NOT NULL UNIQUE, amount INTEGER NOT NULL);":create([1,1,1]).replaceAll(table,"practice_"+table)
 const prediction=k<6?registryTrace(table,tag,n,min,max,pair,sample,k):null
 const title=["Record identity","Label uniqueness","Range check","Combine constraints","Foreign key","Validate references","Complete register","Tighten the range","Uniqueness within a base"][k]
 const edge=[table+" · Which "+n+" value is the smallest permitted in the final register?",String(min),String(min-1),String(min+1),idea]
 return {title,topic,answer,start,debug,idea,sample,trace:k>=6?"Check whether each label is unique everywhere or only at the same base. Try an unknown base and both ends of the range.":"Look for UNIQUE ("+key+"). The range includes "+min+" and "+max+". Each base must exist.",prediction,edge,l:{lang:"SQL",answer},spec:{mode:"schema",tests}}
}

function migrateBookings(k,create,idea,tests,relay){
 const schemaSetup=create+"\nINSERT INTO bookings VALUES (41,'OLD',3,1),(42,'KEPT',4,2);"
 const title=["Preserve old bookings","Count reminders","Record a channel","Limit attempts","Track revisions"][k-4]
 const sample="ALTER TABLE tags ADD COLUMN level INTEGER NOT NULL DEFAULT 1 CHECK(level BETWEEN 1 AND 4);"
 const prediction=k>=6?null:[
  "An existing tags row has id 7. Run this change.\n"+sample+(k===4?"\nWhat level does row 7 now have?":"\nUPDATE tags SET level=4 WHERE id=7;\nWhat is its level now?"),
  k===4?1:4,"A default fills older rows. An update can replace that value within the allowed range."
 ]
 const fields=[
  ["confirmed","an integer with default 0 accepting only 0 and 1","INTEGER NOT NULL DEFAULT 0 CHECK (confirmed IN (0,1))",0,1,[-1,2]],
  ["reminders","an integer with default 0 and no negative counts","INTEGER NOT NULL DEFAULT 0 CHECK (reminders>=0)",0,8,[-1]],
  ["channel","TEXT with default 'web' allowing only 'web' and 'desk'","TEXT NOT NULL DEFAULT 'web' CHECK (channel IN ('web','desk'))","web","'desk'",["'other'"]],
  ["attempts","an integer with default 0 and range 0 to 3 inclusive","INTEGER NOT NULL DEFAULT 0 CHECK (attempts BETWEEN 0 AND 3)",0,3,[-1,4]],
  ["revision","an integer with default 1 and range 1 to 9 inclusive","INTEGER NOT NULL DEFAULT 1 CHECK (revision BETWEEN 1 AND 9)",1,9,[0,10]]
 ]
 const selected=relay?[fields[1],fields[2],fields[3]]:k===4?[fields[0]]:[fields[0],fields[k-4]]
 const topic="Keep both existing bookings. Use ALTER TABLE to add the following required columns.\n"+selected.map(([field,rule])=>field+" · "+rule).join("\n")+"\nStarting database\n"+schemaSetup
 const answer=selected.map(([field,,clause])=>"ALTER TABLE bookings ADD COLUMN "+field+" "+clause+";").join("\n")
 tests.unshift(
  {pattern:"ALTER\\s+TABLE\\s+bookings\\s+ADD",label:"Add a column with ALTER TABLE"},
  {sql:"SELECT COUNT(*) FROM bookings WHERE (id=41 AND ref='OLD' AND guests=3 AND base_id=1) OR (id=42 AND ref='KEPT' AND guests=4 AND base_id=2)",result:2,label:"Preserve both old bookings"}
 )
 for(const [field,,,before,after,bad] of selected){
  for(const id of [41,42,1])tests.push({sql:"SELECT "+field+" FROM bookings WHERE id="+id,result:before,label:"Default "+field+" for booking "+id})
  tests.push({sql:"UPDATE bookings SET "+field+"="+after+" WHERE id=42",label:"Change "+field})
  for(const v of [...bad,"NULL"])tests.push({sql:"UPDATE bookings SET "+field+"="+v+" WHERE id=42",reason:"constraint",label:"Reject "+field+" = "+v})
 }
 const edge=["A booking predates the new confirmed column. What does it contain immediately after migration?","0","1","NULL",idea]
 return {title,topic,answer,start:"",debug:false,idea,sample,trace:"Existing rows receive the default. The constraint applies to later updates too.",prediction,edge,l:{lang:"SQL",answer},spec:{mode:"schema",tests,schemaSetup}}
}
