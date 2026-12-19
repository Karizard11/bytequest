import {make,probes,rows} from './topics'
function lab(add){
 const a=make(add,'JavaScript')
 return (title,why,read,example,choices,because,practice,tour,goal,sig,body,test,hint)=>{
  const head='function '+sig+' {'
  a(title,why,read,example,choices,because,practice,tour,goal,head+'\n  \n}',head+'\n  '+body.replaceAll('\n','\n  ')+'\n}',test,hint)
 }
}
export function solid(add){
 const x=lab(add)
 x('S · Single responsibility','A report changes when the fare rules change and when the design team changes its layout. Separating those concerns keeps a visual change from altering the total.',
 'Single responsibility means organizing code around a reason to change. A calculation and a formatter have different reasons.|Give the calculation a numeric contract. The formatter can then work on the result independently.',
 'const price = n => n * 3;\nconst format = n => n + " coins";\nconsole.log(format(price(@2@4@)));',['6 coins','2 coins','6'],'The inner function computes 6. The outer function chooses the label.','12 coins',
 '1|The pricing rule has no display text. / 2|The formatter knows nothing about fares. / 3|Connect the two at the point of use.',
 'Write receipt(n, calculate, format). Call calculate with n and pass its result to format. Return the formatted result without adding a currency yourself.',
 'receipt(n, calculate, format)','const amount = calculate(n);\nreturn format(amount);',probes([['receipt(3,n=>n*2,x=>x+" gems")','6 gems'],['receipt(4,n=>n+1,x=>"USD "+x)','USD 5'],['receipt(1,n=>0,x=>String(x))','0']]),'Keep each job in its supplied function. The receipt coordinates them.')
 x('O · Open for extension','A shipping app gets new delivery modes every month. A growing if chain forces edits to the dispatcher every time a partner joins.',
 'Open/closed design lets new behavior plug into stable code. A dictionary of functions can replace a branch per partner.|Handle the unsupported case explicitly. Add a new function to the dictionary to support another mode.',
 'const rates = {walk:n=>n, fly:n=>3*n};\nconst charge = rates["@walk@fly@"];\nconsole.log(charge(4));',['4','12','walk'],'The chosen function determines the price. The caller still supplies four.',12,
 '1|Different policies use the same input. / 2|Select one by name. / 3|Invoke it with the distance.',
 'Implement charge(mode, n, rates). Use the matching own property as a function. Return null for unknown modes, including inherited object names.',
 'charge(mode, n, rates)','if (!Object.prototype.hasOwnProperty.call(rates,mode)) return null;\nreturn rates[mode](n);',probes([['charge("air",2,{air:n=>n*4})',8],['charge("future",7,{future:n=>n+3})',10],['charge("sea",2,{})',null],['charge("toString",1,{})',null]]),'Use Object.prototype.hasOwnProperty.call(rates, mode) before dispatching.')
 x('L · Substitution','A faster store is useful only if every existing caller can still use it. Returning undefined instead of the promised empty list breaks callers that read length.',
 'The Liskov substitution principle asks replacements to honor the existing contract, including edge cases.|An adapter can convert a missing result to the promised empty list. Avoid silently hiding unrelated errors.',
 'const read = () => @null@[1,2]@;\nconst items = read() ?? [];\nconsole.log(items.length);',['0','2','null'],'No result is normalized to an empty list, which still has a length.',2,
 '1|This store sometimes returns null. / 2|Convert an absent value to an empty collection. / 3|The caller gets the promised list behavior.',
 'Write list(repo, id). Call repo.read(id) and return its array. Normalize null and undefined to [] so the consumer always gets a list.',
 'list(repo, id)','return repo.read(id) ?? [];',probes([['list({read:n=>[n]},4)',[4]],['list({read:()=>null},8)',[]],['list({read:()=>undefined},2)',[]]]),'Use ?? to supply a fallback only for missing results.')
 x('I · Small interfaces','A dashboard needs to read a balance. Requiring it to know how to edit or delete an account makes its dependencies unnecessarily broad.',
 'Interface segregation means each client should depend only on the operations it uses.|In JavaScript, passing one function can express a small interface. A read-only view needs no write dependency.',
 'function badge(read) { return "XP " + read(); }\nconsole.log(badge(() => @8@5@));',['XP 8','8','XP 5'],'The badge receives one capability. It has no need to manage storage.','XP 5',
 '2|Pass a small read function. / 1|The badge calls it and formats the number.',
 'Implement headline(readTitle). Call the supplied zero-argument function once and return its result in uppercase. Accept a function directly.',
 'headline(readTitle)','return readTitle().toUpperCase();',probes([['headline(()=>"harbor")','HARBOR'],['headline(get)','BAY','let hits=0; const get=()=>{hits++; return "Bay"};'],['hits',1]]),'Call readTitle() before calling the string method.')
 x('Project · Dependency inversion','A route service needs access to a vehicle and a way to record a reservation. Its rules should survive a switch from a test store to a real one.',
 'Dependency inversion makes the high-level rule rely on a small contract. Supply the concrete tools at the boundary.|Pass in the required functions. Check availability before making a write. This also keeps the policy easy to test.',
 'function choose(id, read) { return read(id) > 0; }\nconst stock = () => @1@0@;\nconsole.log(choose(4, stock));',['true','false','4'],'The rule can be tested with a one-line storage substitute.','false',
 '2|The test store reports one item. / 1|The rule decides whether that number allows a reservation. / 3|Substitute a different store without rewriting choose.',
 'Build reserve(id, read, save). Read the available count once. Return false and skip saving if missing or nonpositive. Otherwise save(id, remaining) once and return true.',
 'reserve(id, read, save)','const available = read(id);\nif (!(available > 0)) return false;\nsave(id,available-1);\nreturn true;',probes([['reserve(7,read,save)',false,'const writes=[];let reads=0; const read=n=>{reads++;return ({2:4,7:0})[n]};const save=(n,v)=>writes.push([n,v]);'],['reserve(9,read,save)',false],['writes',[]],['reserve(2,read,save)',true],['writes',[[2,3]]],['reads',3]]),'Keep read and save separate. Save only after a successful check.')
}
export function patterns(add){
 const x=lab(add)
 x('Factory','Creating a user in several places can lead to inconsistent defaults. A factory is a function that creates a ready-to-use object.',
 'Build the object inside the function to give each caller independent state.|Use defaults for shared starting values and parameters for facts that differ. A simple literal is fine when setup never varies.',
 'function make(name) { return {name, xp:0}; }\nconst a = make("Jo"), b = make("Bo");\na.xp = 7;\nconsole.log(@b@a@.xp);',['0','7','undefined'],'Each call created a new object. Updating a leaves b unchanged.',7,
 '1|Return a new object per call. / 2|Create two separate instances. / 4|Inspect the one that was not changed.',
 'Write makeTeam(name). Return {name, members:[]} and make sure two teams never share the same list.',
 'makeTeam(name)','return {name, members:[]};',probes([['makeTeam("Bay")',{name:'Bay',members:[]}],['b.members',[],'const a=makeTeam("a"), b=makeTeam("b"); a.members.push("Jo");']]),'Create the array inside the factory.')
 x('Strategy','A strategy represents a replaceable algorithm. Use it when several approaches solve the same problem with the same inputs.',
 'Pass a function as the policy. A caller can swap in a different scoring rule without editing the calculation.|The policy defines how to rank one item. The surrounding code decides how to compare results.',
 'const score = n => @n * 2@10 - n@;\nconsole.log(score(3));',['6','7','3'],'Doubling gives six. A replacement policy can invert the ranking.',7,
 '1|Define a scoring policy. / 2|Apply that policy to a single candidate.',
 'Implement pick(a,b,score). Return whichever input has a higher score. On ties keep a. The policy can rank numbers or words.',
 'pick(a,b,score)','return score(a) >= score(b) ? a : b;',probes([['pick(2,7,x=>x)',7],['pick(2,7,x=>-x)',2],['pick("Jo","Bo",s=>s.length)','Jo'],['pick("Jo","Ada",s=>s.length)','Ada']]),'Compare scores but return the original input.')
 x('Adapter','A new map service provides latitude and longitude in a different shape. An adapter translates an existing interface into the one your client expects.',
 'Keep provider-specific names at the boundary. Inside the app, use one shape.|An adapter can translate method names, units or both. Make the unit conversion explicit.',
 'const sensor = { meters: () => @2500@500@ };\nconst km = () => sensor.meters()/1000;\nconsole.log(km());',['2.5','2500','0.5'],'Dividing the incoming meters by one thousand yields kilometers.',0.5,
 '1|The external method supplies meters. / 2|The adapter converts units. / 3|The client can read kilometers directly.',
 'Build adapt(sensor) returning an object with a km() method. Each call reads sensor.meters() again and returns kilometers.',
 'adapt(sensor)','return {km: () => sensor.meters()/1000};',probes([['view.km()',2,'let n=2000; const view=adapt({meters:()=>n});'],['view.km()',0.5,'n=500;']]),'Return an object containing a function so the value stays current.')
 x('Decorator','A decorator wraps an operation while keeping its calling convention. It can add formatting or measurements without changing the original function.',
 'Return a function that calls the supplied function. The wrapper remembers that function through a closure.|The order of nested wrappers matters. The inner one runs first when formatting the result.',
 'const wrap = f => x => "[" + f(x) + "]";\nconst label = wrap(x => x.toUpperCase());\nconsole.log(label("@bay@sea@"));',['[BAY]','BAY','[bay]'],'The inner function uppercases the text. The wrapper adds brackets.','[SEA]',
 '2|Build a new function around an existing formatter. / 3|Call the wrapper with bay. / 1|Use the old result inside the new decoration.',
 'Implement withUnit(format, unit). Return a function that formats its input and adds one space and the unit.',
 'withUnit(format, unit)','return x => format(x) + " " + unit;',probes([['withUnit(n=>n*2,"km")(4)','8 km'],['withUnit(s=>s.toUpperCase(),"ID")("jo")','JO ID']]),'The outer function receives settings. Its returned function receives the value.')
 x('Observer','A score change can update a badge and a leaderboard. An observer lets several listeners react without the source needing to understand each screen.',
 'A listener is a function to call when an event occurs. A list keeps the subscriptions.|Notify each registered listener once per event, in registration order. Long-lived listeners also need a way to unsubscribe.',
 'let total = 0;\nconst listeners = [n=>total+=n, n=>total+=n*2];\nfor (const fn of listeners) fn(@2@3@);\nconsole.log(total);',['6','4','2'],'The first function adds two and the second adds four.',9,
 '2|Register two different reactions. / 3|Pass the same value to both. / 4|Observe the combined effect.',
 'Write publish(listeners,value). Send value to each listener once in order. Return how many were notified.',
 'publish(listeners,value)','for(const fn of listeners) fn(value);\nreturn listeners.length;',probes([['publish([],2)',0],['publish([x=>log.push(x),x=>log.push(x*2)],4)',2,'const log=[];'],['log',[4,8]]]),'A for…of loop can call each function in turn.')
 x('Command','Representing an action as data allows you to queue, log or replay it. A command describes what to do separately from the code that does it.',
 'Use an object with a kind and the required payload. A dispatcher selects the behavior.|Decide explicitly how unknown commands should behave. Avoid silently making unrelated changes.',
 'const cmd = {kind:"add", amount:@4@6@};\nlet score=1;\nif(cmd.kind==="add") score+=cmd.amount;\nconsole.log(score);',['5','4','1'],'The command adds four to the initial one.',7,
 '1|Store a request without executing it. / 3|Recognize the kind and read the amount. / 4|Inspect the updated state.',
 'Apply a command to n. For kind add increase by amount. For reset return 0. Leave n unchanged for unknown kinds.',
 'apply(n,cmd)','if(cmd.kind==="add") return n+cmd.amount;\nif(cmd.kind==="reset") return 0;\nreturn n;',rows('apply',[[[3,{kind:'add',amount:2}],5],[[9,{kind:'reset'}],0],[[7,{kind:'future'}],7]]),'Check the kind before using the payload.')
 x('Facade','Booking a trip can involve several tools. A facade gives callers one simple operation while preserving the sequence behind it.',
 'Coordinate smaller components using a stable method. Stop if a prerequisite fails.|A facade simplifies the interface. It cannot undo a partial failure unless you also design a recovery operation.',
 'const api={ready:()=>@true@false@, issue:()=>"Pass"};\nconst get = () => api.ready() ? api.issue() : "Wait";\nconsole.log(get());',['Pass','Wait','true'],'The facade issues a pass only when ready.','Wait',
 '1|Two small operations are available. / 2|Hide their sequence behind get. / 3|The caller makes just one request.',
 'Write checkIn(api,id). Call api.valid(id) first. Return null on failure, otherwise return api.issue(id).',
 'checkIn(api,id)','if(!api.valid(id)) return null;\nreturn api.issue(id);',probes([['checkIn(api,0)',null,'const log=[];const api={valid:id=>{log.push("check"+id);return id>0},issue:id=>{log.push("issue"+id);return id*2}};'],['checkIn(api,3)',6],['log',['check0','check3','issue3']]]),'Guard the issue call with the validation result.')
 x('Project · Event pipeline','Combine a factory, a replaceable policy and observers. Different teams should be able to create independent channels with their own transformation rules.',
 'Create the listener list inside the factory. Return methods that close over it.|Apply the strategy once per message, then send the same transformed value to every subscriber.',
 'function channel(f) { return {send:x=>f(x)}; }\nconst c=channel(n=>n*@2@3@);\nconsole.log(c.send(4));',['8','12','4'],'The created channel remembers its policy.',12,
 '2|Build a channel with a doubling rule. / 1|The returned method remembers f. / 3|Send four through the rule.',
 'Build channel(transform) returning on(fn) and send(x). Register listeners with on. Transform once per send, notify in order and return the transformed value. Keep channels independent.',
 'channel(transform)','const listeners=[];\nreturn {\n  on(fn){listeners.push(fn)},\n  send(x){\n    const value=transform(x);\n    for(const fn of listeners) fn(value);\n    return value;\n  }\n};',probes([['a.send(3)',6,'const log=[];let calls=0; const a=channel(x=>{calls++;return x*2}), b=channel(x=>x+1); a.on(x=>log.push(x));a.on(x=>log.push(x+1));'],['b.send(2)',3],['log',[6,7]],['calls',1],['a.send(0)',0],['log',[6,7,0,1]]]),'Compute one transformed value before looping. Declare the listeners inside channel.')
}

export function systems(add){
 const x=lab(add)
 x('Size a service','System design asks how separate programs work together under load. Start with a concrete requirement. How many requests arrive per second, and what happens at the busiest moment?',
 'Throughput is work completed per unit of time. A daily average can hide short bursts of demand.|Divide the peak request rate by the measured rate for one worker. Use ~Math.ceil~ to round up. Real deployments also need spare capacity.',
 'const peak = @21@20@;\nconst capacity = 10;\nconsole.log(Math.ceil(peak/capacity));',['3','2','2.1'],'Two workers could handle twenty requests per second. The next request requires another worker.',2,
 '1|Start with peak requests per second. / 2|Assume a measured rate for one worker. / 3|Round up because a partial worker cannot be provisioned.',
 'Return workers needed for peak requests per second at rate per worker. Include one spare even at zero traffic. Assume rate is positive.',
 'workers(peak,rate)','return Math.ceil(peak/rate)+1;',rows('workers',[[[20,10],3],[[21,10],4],[[0,5],1],[[1,8],2]]),'Round up the division before adding the spare.')
 x('Distribute requests','A load balancer chooses a worker for each incoming job. Round robin rotates through workers. It is simple when servers have similar capacity and work costs.',
 'The remainder operator ~%~ wraps an increasing counter back to zero.|Use zero-based request numbers. A production balancer also needs to know which workers are healthy.',
 'const pool=["A","B","C"];\nconst request=@4@5@;\nconsole.log(pool[request % pool.length]);',['B','A','C'],'Four divided by three leaves index one, which holds B.','C',
 '1|There are three destinations. / 2|The fifth request has index four. / 3|Wrap that counter to position one.',
 'Return a worker name by cycling through pool for nonnegative index i. Return null for an empty pool.',
 'route(pool,i)','return pool.length ? pool[i % pool.length] : null;',rows('route',[[[['A','B'],4],'A'],[[['A','B'],1],'B'],[[[],2],null]]),'Check length before using it as a divisor.')
 x('Keep state outside workers','After a restart, memory held by one worker disappears. A later request may also reach a different worker. Keep shared session state somewhere both can reach.',
 'A stateless request handler receives the information or store it needs on every call.|Here a shared Map stands in for storage. Use get to read a key and set to update it. A real concurrent counter also needs an atomic operation.',
 'const visits=new Map();\nvisits.set("Jo",@2@5@);\nconsole.log(visits.get("Jo")+1);',['3','2','1'],'The previous count is read from a shared object before incrementing.',6,
 '1|Create storage outside the request. / 2|Write a value under the user key. / 3|Another caller can read that key.',
 'Write visit(store,user). Read an existing count or zero, add one, save it in the supplied Map and return the new count.',
 'visit(store,user)','const n=(store.get(user) ?? 0)+1;\nstore.set(user,n);\nreturn n;',probes([['visit(store,"Jo")',1,'const store=new Map();'],['visit(store,"Kai")',1],['visit(store,"Jo")',2],['store.get("Jo")',2]]),'Store the updated count using store.set(user,n).')
 x('Cache repeated reads','A cache keeps recently loaded values closer to a caller. A hit avoids work. A miss needs a read from the underlying source.',
 'In cache-aside, the application checks the cache first and fills it on a miss.|Use ~has~ to distinguish a missing entry from a stored zero. A cache can serve stale data, so plan when entries expire.',
 'const cache = new Map([["A",0]]);\nconsole.log(cache.has("@A@B@") ? "hit" : "miss");',['hit','miss','0'],'A exists even though its value is zero.','miss',
 '1|Store a legitimate zero. / 2|Check whether the key exists instead of treating zero as missing.',
 'Implement get(cache,key,load). Return a cached value if present. Otherwise call load(key) once, store the result and return it.',
 'get(cache,key,load)','if (!cache.has(key)) cache.set(key,load(key));\nreturn cache.get(key);',probes([['get(c,"A",load)',0,'const c=new Map();let hits=0; const load=k=>{hits++;return k==="A"?0:2};'],['get(c,"A",load)',0],['get(c,"B",load)',2],['hits',2],['c.size',2]]),'Place the load call only inside the missing-key branch.')
 x('Expire stale values','Time to live, or TTL, limits how long a cache entry can be used. Longer lifetimes reduce reads but can keep outdated information visible.',
 'Store an absolute expiry time alongside each value. Compare it with a supplied clock in the same units.|At the exact expiry time treat the entry as stale. Passing the time explicitly makes boundary tests repeatable.',
 'const entry = {value:8, expires:10};\nconst now=@9@10@;\nconsole.log(now < entry.expires ? "fresh" : "stale");',['fresh','stale','8'],'Nine is before the expiry at ten.','stale',
 '1|The entry has a value and a deadline. / 2|Read the clock once. / 3|At the deadline the entry can no longer be used.',
 'Return entry.value only when entry exists and now is strictly before expires. Return null otherwise. Preserve zero values.',
 'read(entry,now)','if(!entry || now>=entry.expires) return null;\nreturn entry.value;',rows('read',[[[{value:0,expires:8},7],0],[[{value:9,expires:8},8],null],[[null,1],null],[[{value:4,expires:2},3],null]]),'Check for a missing entry before accessing its fields.')
 x('Queues and backpressure','A queue absorbs short bursts while slower workers catch up. If work keeps arriving faster than it finishes, an unlimited backlog keeps growing.',
 'A bounded queue accepts work only up to a fixed capacity. Rejecting excess requests tells callers to slow down. This is a form of backpressure.|Maintain arrival order and leave accepted jobs intact when new work is rejected.',
 'const jobs=["A","B"];\nconst limit=@2@3@;\nconsole.log(jobs.length < limit ? "accept" : "busy");',['busy','accept','2'],'There are two waiting jobs and only two spaces.','accept',
 '1|Inspect the current backlog. / 2|Choose a maximum backlog. / 3|Check capacity before accepting a job.',
 'Implement enqueue(queue,job,limit). Append and return true if space remains. Otherwise return false and preserve the queue.',
 'enqueue(queue,job,limit)','if(queue.length>=limit) return false;\nqueue.push(job);\nreturn true;',probes([['enqueue(q,"B",2)',true,'const q=["A"];'],['enqueue(q,"C",2)',false],['q',['A','B']],['enqueue([],"D",0)',false]]),'Use a guard before changing the array.')
 x('Bound retries','A temporary failure can clear on a later attempt. Immediate unlimited retries can overwhelm a struggling service.',
 'Exponential backoff increases the wait after each failure. With zero-based retries the multiplier is ~2 ** i~.|Cap the wait and the number of attempts. Real callers often add a random delay to avoid retrying in sync. This exercise computes delays without waiting.',
 'const i=@2@3@;\nconsole.log(Math.min(500,100 * 2 ** i));',['400','200','500'],'The third retry waits four times the base. The next one reaches the cap.',500,
 '1|Retry index two means the third retry. / 2|Double twice and compare the result with the maximum wait.',
 'Return a list of n delays starting at base, doubling each time and never exceeding cap. Return [] when n is zero.',
 'delays(n,base,cap)','const result=[];\nfor(let i=0;i<n;i++) result.push(Math.min(cap,base*2**i));\nreturn result;',rows('delays',[[[4,100,500],[100,200,400,500]],[[0,10,20],[]],[[2,80,40],[40,40]]]),'Loop over indices starting at zero. Use Math.min for every delay.')
 x('Handle duplicate delivery','A request can succeed even when its reply is lost. Retrying the same action should not create a second booking. An idempotency key identifies one logical request.',
 'Remember each completed result by its key. A retry can reuse that result instead of doing the work again.|A new request needs a different key. A real service must coordinate the stored key and the write across simultaneous callers.',
 'const seen=new Set(["A"]);\nconsole.log(seen.has("@A@B@") ? "repeat" : "new");',['repeat','new','A'],'A is already recorded. A new key goes through the other branch.','new',
 '1|Record a completed request. / 2|A repeated key refers to the same logical operation.',
 'Implement once(results,key,work) with a shared Map. Call work() only for unseen keys and return the stored result on retries, even for false.',
 'once(results,key,work)','if(!results.has(key)) results.set(key,work());\nreturn results.get(key);',probes([['once(m,"A",job)',false,'const m=new Map(); let calls=0;const job=()=>{calls++;return false};'],['once(m,"A",job)',false],['calls',1],['once(m,"B",()=>4)',4],['m.size',2]]),'Check has(key) before calling work().')
 x('Project · Dispatch queue','Build a small intake service for a fleet. It should limit waiting work, preserve order and recognize retries. The lab runs requests sequentially in memory.',
 'Check duplicates before capacity. A repeat remains a repeat even if the queue is now full.|Record only accepted IDs. If a request was rejected for lack of room, its caller should be able to retry it later.',
 'const q=["A"];\nconst id="@A@B@";\nconsole.log(q.includes(id) ? "repeat" : "busy");',['repeat','busy','accepted'],'A repeated request needs no additional space.','busy',
 '1|Assume the queue is full. / 2|Receive a request identifier. / 3|Distinguish retries from new work before responding.',
 'Write submit(q,seen,id,limit). Return "repeat" if seen contains id, otherwise "busy" if q is full. On acceptance append id, add it to the Set and return "accepted".',
 'submit(q,seen,id,limit)','if(seen.has(id)) return "repeat";\nif(q.length>=limit) return "busy";\nq.push(id);\nseen.add(id);\nreturn "accepted";',probes([['submit(q,s,"A",1)','accepted','const q=[], s=new Set();'],['submit(q,s,"A",1)','repeat'],['submit(q,s,"B",1)','busy'],['s.has("B")',false],['q',['A']],['submit(q,s,"B",1)','accepted','q.shift();'],['submit(q,s,"A",1)','repeat'],['q',['B']],['s.size',2]]),'Only the success branch should write to both collections.')
}
