// Each final has a specific quality gate. These are fictional acceptance
// criteria for the exercise, not equipment ratings or industry standards.
const briefs=new Map(`py|Publish a cleaned station log|valid rows|8|duplicate tags|1|A duplicate can make a site look busier than it is.
js|Refresh a live leaderboard|confirmed games|6|unresolved scores|0|The order of tied players depends on the last disputed score.
html|Hand off a festival registration form|labelled controls|5|broken fragment links|0|A broken jump link strands a visitor who uses the keyboard.
css|Approve a responsive noticeboard|tested widths|4|overflowing cards|0|A hidden action on a narrow screen can prevent registration.
front|Release a station kiosk|keyboard journeys completed|6|lost edits|0|A filter should preserve a passenger edit.
react|Sign off the volunteer dashboard|state transitions checked|9|unexpected remounts|0|Changing a list key can destroy a volunteer’s unfinished form.
node|Update the timetable cache|valid routes|8|stale entries|2|Serving an old timetable can hide a cancellation.
back|Promote a booking endpoint|successful retry tests|9|duplicate orders|0|A retried request should keep the order identity.
sql|Send a staffing report|verified pilot records|12|unmatched flight records|1|An inner join can hide every orphaned flight.
db|Migrate an archive|copied batches|5|foreign key errors|0|A child record without its parent cannot be linked after migration.
arch|Split a service|independent consumers tested|4|shared writes|0|Two services that still update one row can interfere.
qa|Approve a maintenance build|regressions checked|14|flaky tests|1|An inconsistent result can conceal a real defect.
cs|Publish a .NET import tool|deserialised tickets|10|null ticket IDs|0|Nullable annotations alone cannot guarantee a valid incoming document.
cpp|Verify a ring buffer|wraparound tests|5|out-of-range accesses|0|One bad index can overwrite another record.
java|Certify a travel wallet|rejected overdrafts tested|6|balance changes after rejection|0|A private field protects the balance only if the methods preserve its rules.
ts|Review a typed API client|response shapes narrowed|4|unchecked conversions|0|A type assertion can leave an invalid response undetected at runtime.
oop|Test a reservation object|valid state transitions|6|invalid transitions accepted|0|The object should protect its rules even when callers use unexpected inputs.
ds|Choose a lookup table|successful probes|10|collision retries|3|A crowded hash table can turn a quick lookup into a long search.
algo|Compare two route solvers|routes checked|12|extra search steps|5|An optimal answer can still exceed the work budget.
solid|Replace a payment adapter|substitution cases|6|caller changes|0|A replacement that breaks the existing contract makes changes spread.
patterns|Review event subscriptions|events delivered|8|listeners left after cleanup|0|A forgotten subscription can repeat a notification.
systems|Switch a read replica into service|replicated segments|9|seconds behind primary|2|A delayed replica can show the old value after a write.
data|Release survey results|complete responses|20|ambiguous labels|2|Different spellings can silently split a single category.
regex|Deploy a label matcher|valid samples matched|7|invalid samples accepted|0|An unanchored expression may accept only part of an invalid label.
fp|Replace a transformation pipeline|equivalent outputs|10|mutated inputs|0|An unexpected mutation affects later users of the same list.
science|Publish a measurement series|calibrated samples|16|missing readings|2|Filling a missing reading with zero can skew the mean.
ml|Evaluate a classifier|correct detections|14|false alarms|3|A model that flags everything can still detect every positive example.
solar|Accept an irradiance dataset|daylight samples|12|modelled gaps|2|An interpolated interval should remain distinguishable from a measurement.
three|Ship a 3D scene|frames per second|30|draw calls|80|A scene with many materials can use too many draw calls.
blender|Approve a low-poly export|named meshes|4|triangle count|900|An export modifier can change the triangle count.
jslibs|Adopt a utility library|existing examples reproduced|8|additional bundle kilobytes|12|Importing an entire package can make a page slower to load.
objpy|Test a Python roster|instances tested|6|shared mutable lists|0|A list stored on the class can be shared by all instances.
objjava|Protect a Java ticket ledger|withdrawal cases tested|8|external balance writes|0|A public setter can bypass an otherwise correct withdrawal method.
objjs|Audit a JavaScript cart|private field checks|4|exposed mutable arrays|0|A getter can leak the original array even when the field is private.
objcs|Approve a C# inventory model|constructor tests|7|invalid quantities accepted|0|Validation should hold for every construction path.
objcpp|Check a C++ owner object|copy and move cases|5|unreleased resources|0|Copying an owning pointer without a policy can leave ownership unclear.
rust|Publish a Rust parser|handled error variants|5|unexpected panics|0|A recoverable input error should reach the caller through Result.
go|Drain a worker pool|completed jobs|18|blocked goroutines|0|A blocked sender can outlive the request it served.
lua|Save an inventory table|items restored|6|missing keys|0|Assigning nil removes a key from a Lua table.
ruby|Validate a Ruby importer|rows yielded|10|failed conversions|1|An overly broad rescue can hide unrelated programming errors.
php|Publish a form handler|valid requests processed|7|zero values dropped|0|A string containing zero can be mistaken for an empty field.
game|Balance the opening level|new players who finish|8|unexplained failures|2|A win rate alone cannot show whether the player understood the controls.
pi|Publish a sensor snapshot|samples collected|12|late samples|2|The operating system can delay a scheduled sample.
arduino|Accept a simulated button trace|presses recognised|6|duplicate events|0|One physical press can create several electrical transitions.
stm32|Validate a simulated timer capture|edges recorded|16|missed edges|1|A long interrupt handler can delay the next capture.
i2c|Review a bus recording|acknowledged reads|10|negative acknowledgements|1|A device can be busy while the bus itself is working.
rs485|Review a half-duplex replay|complete replies|8|overlapping transmissions|0|Two senders driving the line at once can corrupt the exchange.
modbus|Validate an inverter and battery dashboard|decoded registers|12|stale values|1|A valid response still needs the correct device map and timestamp.
netplus|Accept a network replay|successful probes|16|lost packets|2|A successful connection alone can hide intermittent loss.
linux|Verify a log rotation rehearsal|archived files|5|unreadable archives|0|A successful copy can still create an archive nobody can read.
gitops101|Review a release branch|approved changes|3|unresolved conflicts|0|A branch needs a coherent final tree before integration.
devops|Promote a staged release|pipeline stages passed|5|failed smoke tests|0|A successful build alone cannot confirm that the service starts.
containers|Replace a service image|healthy replicas|3|restarts|1|A process can repeatedly restart while the image still builds successfully.
iac|Approve an infrastructure plan|reviewed resources|6|unexpected deletions|0|A replacement may destroy stored state before creating a new resource.
sre|Close an incident rehearsal|healthy intervals|8|failed probes|1|One successful retry does not establish sustained recovery.
workai|Publish a research summary|claims checked|8|unsupported claims|0|A convincing sentence can contain an unverified fact.
promptai|Ship a prompt template|valid response formats|9|clarifications required|2|A response can have the right shape yet leave the reader uncertain.
vibeai|Share a generated prototype|user journeys completed|4|inert controls|0|A button that looks active must also perform the intended action.
engai|Merge an assisted change|independent checks passed|7|unexpected file changes|0|Generated code can touch files outside the intended scope.
trainai|Choose a training checkpoint|held-out successes|14|duplicate training rows in evaluation|0|Overlap can make memorisation look like generalisation.
llmai|Accept a local generation run|answers reviewed|10|truncated replies|1|A short token budget can cut off the most important instruction.
ragai|Review a retrieval assistant|answers grounded in sources|9|irrelevant citations|1|A high retrieval score alone cannot show that a passage supports a claim.
agentai|Check a simulated agent run|tasks completed|6|unapproved actions|0|An agent must respect its allowed actions throughout a task.
skillai|Publish a reusable AI skill|intended triggers matched|8|unintended triggers|1|A broad description can cause a skill to run on unrelated requests.
evalai|Accept an evaluation suite|independent examples|20|unresolved reviewer disagreements|2|A disputed label can distort comparisons between models.`.split('\n').map(s=>{const [id,...data]=s.split('|');return [id,data]}))


const fn={
 py:['Python','def decide(x, y):','    if y > B:\n        return 2\n    if x < A:\n        return 1\n    return 0','    pass'],
 js:['JavaScript','function decide(x, y) {'],
 ts:['TypeScript','function decide(x: number, y: number): number {'],
 cs:['C#','static int decide(int x, int y) {'],
 cpp:['C++','int decide(int x, int y) {'],
 java:['Java','static int decide(int x, int y) {']
}
export function releaseGate(id,language){
 const [title,xName,a,yName,b,why]=briefs.get(id)
 const A=Number(a),B=Number(b)
 const outcome=(x,y)=>y>B?2:x<A?1:0
 const rule='x = '+xName+' (minimum '+A+').\ny = '+yName+' (maximum '+B+').\n2 · Block if y exceeds '+B+', even when x is low.\n1 · Otherwise wait if x is below '+A+'.\n0 · Otherwise approve.'
 const idea='A release gate is a rule for deciding if work can move forward. These limits are for this simulation. '+why
 const guide={title,idea,sample:rule,trace:'Check the blocking condition first. Both boundaries are inclusive. The worst outcome takes priority when both checks fail.',
  changes:[['Example',A+' '+B+' → 0','Both values sit exactly on the permitted limits.'],['Conflict',(A-1)+' '+(B+1)+' → 2','Both limits fail. Blocking takes priority over waiting.']]}
 const examples=[[A+1,B],[A-1,B],[A+1,B+1],[0,B+2],[0,0],[A,B],[A-1,B+1],[A+2,0]]
 const format=([x,y])=>x+' '+y+' '+outcome(x,y)
 const build=fn[language]
 function report(test){
  const fixed=examples.slice(0,5)
  const caption=test?'Write a regression suite':'Complete the release report'
  const source=rule+'\n'+(test?'Write exactly four lines of x y result. Cover both limits exactly together, low x alone, excessive y alone and both failures together. Choose your own whole numbers.':'Replace each blank with the correct result. Each line holds x y result.')
  const evaluate=s=>{
   const lines=s.trim().split(/\r?\n/).filter(x=>x.trim()),seen=new Set(),bars=[],log=[]
   let error=''
   const count=test?4:fixed.length
   for(const [i,line] of lines.slice(0,count).entries()){
    if(!/^\s*\d+(?:\s+|\s*,\s*)\d+(?:\s+|\s*,\s*)[012]\s*$/.test(line)){error||='Write three whole numbers on line '+(i+1)+' with result 0, 1 or 2.';continue}
    const [x,y,result]=line.trim().split(/[,\s]+/).map(Number)
    if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)){error||='Use smaller whole numbers.';continue}
    if(!test&&(fixed[i][0]!==x||fixed[i][1]!==y)){error||='Restore the supplied input pair on line '+(i+1)+'.';continue}
    const correct=outcome(x,y)
    const effect=['Approve','Wait','Block'][correct]
    if(result!==correct)error||='Line '+(i+1)+' · '+(y>B?'Check y before x.':x<A?'The minimum for x has not been met.':'Both inputs are within the limits.')
    const label=y>B?(x<A?'Both fail':'Excess y'):x<A?'Low x':x===A&&y===B?'Exact limits':'Within limits'
    seen.add(label)
    bars.push([label,Number(result===correct),result===correct?effect:'Recheck'])
    log.push(x+', '+y+' → '+effect)
   }
   if(lines.length!==count)error||='Enter exactly '+count+' lines.'
   if(test)for(const key of ['Exact limits','Low x','Excess y','Both fail'])if(!seen.has(key))error||='Missing coverage · '+key
   return {ok:!error,error,preview:log.join('\n')||'Enter your cases to check coverage.',bars}
  }
  return {lab:true,field:true,columns:3,guide:{...guide,idea:test?'A regression suite protects behaviour that already works. Test each rule alone and in combination. Make sure accepting a value exactly at the limit stays legal.':idea},caption,source,start:test?'':fixed.map(([x,y])=>x+' '+y+' ___').join('\n'),answer:(test?[[A,B],[A-1,0],[A,B+1],[A-1,B+1]]:fixed).map(format).join('\n'),evaluate,file:'decision-table.txt',why}
 }
 return {title:'Final review · '+title,release:true,id:'signoff',make(ask){
  const q=ask('Which reading must block the release even though the minimum for x is met?\n'+rule,(A+1)+' '+(B+1),[A+' '+B,(A-1)+' '+B],'A high y takes priority. '+why)
  const tasks=[{...q,guide}]
  if(build){
   const [lang,head,body='  if (y > B) return 2;\n  if (x < A) return 1;\n  return 0;\n}',blank='  return ___;\n}']=build
   const start=head+'\n'+blank,answer=head+'\n'+body.replace('A',a).replace('B',b)
   tasks.push({guide,l:{lang},spec:{expr:'decide',rows:examples.map(args=>[args,outcome(...args)])},caption:'Implement the release gate',topic:rule,start,answer,why:'Use a separate early return for each failure, starting with the most serious.'})
  }else tasks.push(report(false))
  tasks.push(report(true))
  return {mode:'Final review',focus:title,lead:idea,meaning:why,example:rule,tasks}
 }}
}

