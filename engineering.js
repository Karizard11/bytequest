const fn=(expr,rows,hint,need)=>({expr,rows,hint,need})
const probes=(probes,hint,need)=>({probes,hint,need})
function lesson(add){
 return (title,why,read,source,choices,because,practice,tour,goal,start,answer,test)=>add(title,why,read,source,choices,because,String(practice),goal,start,answer,test,{tour})
}
export function architecture(add){
 const a=lesson(add)
 a('Separate rules from display','A dispatch app needs the same price on a screen and in a receipt. If each screen calculates it separately they can disagree after a price change.',
 'Give one function the job of computing a number. Another function can decide how to display it.|A pure function uses only its inputs and has no effect outside its return value. It is easy to try with different inputs.',
 'function fee(hours) { return hours * @3@4@; }\nfunction label(hours) { return fee(hours) + " coins"; }\nconsole.log(label(2));',['6 coins','6','2 coins'],'The fee is a number. The display function adds the unit.','8 coins',
 '3|The caller asks for the label for two hours. / 2|The label needs a fee before it can make the text. / 1|The rule returns 6. The label appends the unit.',
 'Write fee(hours) to return 5 coins per hour as a number. Write receipt(hours) to use fee and return text such as 10 coins.',
 'function fee(hours) {\n}\nfunction receipt(hours) {\n}','function fee(hours) { return 5 * hours; }\nfunction receipt(hours) { return fee(hours) + " coins"; }',
 probes([['fee(2)',10],['fee(0)',0],['receipt(3)','15 coins'],['receipt(0)','0 coins']],'Call fee inside receipt. Keep the unit out of the calculation.','receipt[\\s\\S]*fee\\s*\\('))
 a('Give a function a contract','A contract says what a caller can provide and what it can expect back. A seat number should be a positive whole number. Decide what happens on bad input.',
 '~Number.isInteger~ rejects fractions and strings, including "2". An early return can handle invalid input before the main work.|Use one consistent result for invalid input, so every caller can handle it.',
 'function seat(n) {\n  if (!Number.isInteger(n) || n < 1) return null;\n  return "A" + n;\n}\nconsole.log(seat(@0@3@));',['null','A0','0'],'The guard ends the call before the label is built.','A3',
 '5|Supply zero to seat. / 2|Zero is an integer but below the allowed range. / 3|The return above prevents this line from running.',
 'Implement validSeat(n, capacity). Return true only for an integer between 1 and capacity inclusive. Assume capacity is a positive integer.',
 'function validSeat(n, capacity) {\n  \n}','function validSeat(n, capacity) {\n  return Number.isInteger(n) && n >= 1 && n <= capacity;\n}',
 fn('validSeat',[[[1,4],true],[[4,4],true],[[0,4],false],[[5,4],false],[['2',4],false],[[1.5,4],false]],'Check type, lower limit and upper limit together.'))
 a('Keep one source of truth','A booking screen stores the passenger list and the number of passengers. If someone edits only one, a seat can appear to be free when it is taken.',
 'Store the smallest useful facts. Derive counts from the current list when you need them.|Use a property that always reflects the data, such as ~length~. Decide how to handle an already overbooked flight.',
 'const passengers = ["Jo"];\npassengers.push(@"Kai"@"Kai", "Bo"@);\nconsole.log(passengers.length);',['2','1','0'],'The original passenger remains. push adds one more.','3',
 '1|There is one name to start with. / 2|Add another passenger to the same array. / 3|Read the count directly. There is no second number to keep in sync.',
 'Write freeSeats(flight). Subtract passengers.length from capacity. Return zero when overbooked. Ignore any stale free field.',
 'function freeSeats(flight) {\n  \n}','function freeSeats(flight) {\n  return Math.max(0, flight.capacity - flight.passengers.length);\n}',
 fn('freeSeats',[[[{capacity:3,passengers:['Jo'],free:3}],2],[[{capacity:1,passengers:['Jo','Bo']}],0],[[{capacity:4,passengers:[]}],4]],'Math.max(0, value) keeps a negative result from being displayed.'))
 a('Protect shared state','An undo feature needs the old booking as well as the new one. Mutating the original makes both screens show the change.',
 'Object spread copies properties into a new object. It is shallow, so a nested array still needs its own copy.|Use ~[...items, extra]~ to build a new array with an extra element.',
 'const old = { crew: ["Jo"] };\nconst next = { ...old, crew: [...old.crew, "Kai"] };\nconsole.log(@next@old@.crew.length);',['2','1','0'],'The new array holds both people and the old one still holds Jo.','1',
 '1|Create the initial state. / 2:...old.crew|Copy the names into a new array. / 3|Read one version at a time and compare lengths.',
 'Write board(flight, name) to return a new flight with the name appended to crew. Preserve all other fields and leave the old array untouched.',
 'function board(flight, name) {\n  \n}','function board(flight, name) {\n  return {...flight, crew: [...flight.crew, name]};\n}',
 probes([['board({id:2,crew:["Jo"]},"Kai")',{id:2,crew:['Jo','Kai']}],['before.crew',[], 'const before={crew:[]}; const after=board(before,"Ada");'],['after.crew !== before.crew',true],['after !== before',true]],'Copy both the outer object and the inner array.'))
 a('Model allowed transitions','Can a canceled flight take off? A state machine describes which changes are allowed, so contradictory flags cannot leave a flight both canceled and flying.',
 'Represent the current state with one string. An event is a request to change it.|Check the current state and event together. Decide what should happen to requests that make no sense.',
 'function next(state, event) {\n  if (state === "draft" && event === "open") return "ready";\n  return state;\n}\nconsole.log(next("@draft@closed@", "open"));',['ready','draft','closed'],'Opening is allowed from draft only.','closed',
 '5|Ask to open a draft. / 2|Both conditions hold, so this event changes the state. / 3|For any other combination the old state is returned.',
 'Implement transition(state, event). A ready flight can launch to flying or cancel to canceled. A flying flight can land to done. Ignore all other events.',
 'function transition(state, event) {\n  return state;\n}','function transition(state, event) {\n  if (state === "ready" && event === "launch") return "flying";\n  if (state === "ready" && event === "cancel") return "canceled";\n  if (state === "flying" && event === "land") return "done";\n  return state;\n}',
 fn('transition',[[['ready','launch'],'flying'],[['ready','cancel'],'canceled'],[['flying','land'],'done'],[['flying','cancel'],'flying'],[['canceled','launch'],'canceled'],[['done','launch'],'done']],'Use an early return for each allowed pair, then return state.'))
 a('Use composition','A checkout needs a total, a discount and a receipt. Smaller functions can be combined in different orders. Their order can change the result.',
 'Composition means giving the result of one function to another. Work from the inner parentheses outward.|Use a named intermediate value when nested expressions are hard to read.',
 'const double = x => x * 2;\nconst extra = x => x + 1;\nconsole.log(@double(extra(3))@extra(double(3))@);',['8','7','6'],'Add one first to get four. Doubling that gives eight.','7',
 '3:extra(3)|The inner call gives 4. / 1|Double receives 4. / 3|The outer call returns 8. Reversing the calls changes the answer.',
 'Use the supplied helpers in quote(hours). Charge 4 per hour, take 2 off the subtotal, and clamp the discounted result to a minimum of zero.',
 'const price = h => h * 4;\nconst discount = n => n - 2;\nfunction quote(hours) {\n}','const price = h => h * 4;\nconst discount = n => n - 2;\nfunction quote(hours) {\n  return Math.max(0, discount(price(hours)));\n}',
 fn('quote',[[[0],0],[[1],2],[[4],14]],'Calculate price first, discount next and clamp last.','quote[\\s\\S]*discount\\s*\\([\\s\\S]*price\\s*\\(|quote[\\s\\S]*price\\s*\\([\\s\\S]*discount\\s*\\('))
 a('Inject a dependency','A function that always reads the system clock is hard to test at midnight. Pass a clock function in so the caller can control what time means.',
 'A dependency is a tool a function uses. Passing that tool as an argument is dependency injection.|Use the function name to pass it along. Add parentheses only when you need its result.',
 'function expired(end, now) { return now() >= end; }\nconst clock = () => @9@10@;\nconsole.log(expired(10, clock));',['false','true','9'],'The injected clock returns 9. The deadline is 10.','true',
 '2|This clock always reports 9. / 3|Pass the clock itself. / 1:now()|Call the supplied function to get the current time.',
 'Write remaining(end, now) using the supplied clock function exactly once. Return the time left, or zero after the deadline.',
 'function remaining(end, now) {\n  \n}','function remaining(end, now) {\n  return Math.max(0, end - now());\n}',
 probes([['remaining(10, () => 3)',7],['remaining(3, () => 5)',0],['remaining(8, tick)',0,'let calls=0; const tick=()=>{ calls++; return 8; };'],['calls',1]],'Use now() to read the clock once.'))
 a('Adapt an external format','One service calls the identifier pilot_id. Your app uses id. An adapter translates data at the boundary so every screen can use the same internal shape.',
 'Read the external fields once. Return a fresh object with only the properties your application needs.|Convert types at this boundary too. Validate real external inputs before using them.',
 'const adapt = row => ({id: Number(row.pilot_id)});\nconst p = adapt({pilot_id:"@7@8@"});\nconsole.log(p.id + 1);',['8','71','7'],'Number turns text into a numeric id, so adding one performs arithmetic.','9',
 '2|The outside system sends a string. / 1|Map pilot_id to id and convert the type. / 3|The caller works with a number and no longer needs the external name.',
 'Convert a row with flight_id as digit text and zone_name as padded text into exactly {id, zone}. Trim the zone and convert the id.',
 'function adapt(row) {\n  \n}','function adapt(row) {\n  return {id:Number(row.flight_id), zone:row.zone_name.trim()};\n}',
 fn('adapt',[[[{flight_id:'07',zone_name:' Ice ',extra:true}],{id:7,zone:'Ice'}],[[{flight_id:'2',zone_name:'Sea'}],{id:2,zone:'Sea'}]],'Create a new object with the two public fields.'))
 a('Swap a policy','Two routes can charge different rates. A strategy is a replaceable rule. The checkout can apply one without knowing which route led to it.',
 'Pass a pricing function into the checkout. Both strategies accept the same input and return a number.|Keep shared work such as adding a fixed fee outside the replaceable rule.',
 'const economy = n => n * 2;\nconst express = n => n * 4;\nfunction total(n, rate) { return rate(n) + 1; }\nconsole.log(total(3, @economy@express@));',['7','6','13'],'Economy charges 6. The common fee adds 1.','13',
 '4|The caller chooses economy. / 3|Checkout calls the chosen policy with 3. / 1|Economy returns 6. The shared fee comes afterward.',
 'Write bill(hours, rate) to apply the supplied function to hours, then add a fixed 3. The rate may be a flat fee or depend on hours.',
 'function bill(hours, rate) {\n  \n}','function bill(hours, rate) { return rate(hours) + 3; }',
 probes([['bill(4, h => h * 2)',11],['bill(4, () => 5)',8],['bill(0, h => h)',3]],'Call rate with hours. Do not assume it multiplies by a constant.'))
 a('Separate data access','Changing a database should not require rewriting the rules for a booking. A repository is an object that hides how records are located.',
 'The service asks for one item through a method such as ~store.get(id)~. It does not need to know whether the data lives in a list or a database.|Decide how to represent absence. An explicit fallback keeps missing data from crashing the caller.',
 'const store = { get: id => id === 1 ? {name:"Jo"} : null };\nfunction lookup(id, repo) { return repo.get(id)?.name ?? "Missing"; }\nconsole.log(lookup(@1@2@, store));',['Jo','Missing','1'],'The repository finds the first record. Optional chaining handles the missing case.','Missing',
 '3|Pass the requested id and a store. / 2|Ask that store for one record. / 1|The test store recognizes id 1. An unknown id returns null.',
 'Write available(id, repo). Ask repo.get(id) once. Return true if a record exists and its seats value is positive. Missing records return false.',
 'function available(id, repo) {\n  \n}','function available(id, repo) {\n  const row = repo.get(id);\n  return (row?.seats ?? 0) > 0;\n}',
 probes([['available(3,{get:n=>n===3?{seats:1}:null})',true],['available(9,{get:()=>null})',false],['available(1,repo)',false,'let hits=0; const repo={get(){hits++;return {seats:0}}};'],['hits',1]],'Save the result of get locally, then inspect it.'))
 a('Separate decisions from effects','Sending a notification is an effect outside your calculation. If your code sends one before checking capacity, someone could receive a confirmation for a rejected request.',
 'Return the decision as data first. A different function can act on that decision.|Inject the notification function so a test can record its calls without sending anything.',
 'function confirm(ok, notify) {\n  if (ok) notify("Booked");\n}\nconst sent = [];\nconfirm(@true@false@, msg => sent.push(msg));\nconsole.log(sent.length);',['1','0','Booked'],'One notification was recorded. The console shows the count rather than the message.','0',
 '4|This list stands in for a notification service. / 5|Pass a function that records the message. / 2|Only successful requests call it.',
 'Write dispatch(result, notify). On success call notify exactly once with result.id and return true. When result.ok is false return false without calling notify.',
 'function dispatch(result, notify) {\n  \n}','function dispatch(result, notify) {\n  if (!result.ok) return false;\n  notify(result.id);\n  return true;\n}',
 probes([['dispatch({ok:false,id:1},send)',false,'const sent=[]; const send=id=>sent.push(id);'],['sent',[]],['dispatch({ok:true,id:5},send)',true],['sent',[5]]],'Use a guard before the call that changes the outside world.'))
 a('Project · Booking service','Bring the layers together. A service should check rules before asking its storage dependency to write a change.',
 'Give three different outcomes distinct names. A caller can now show a helpful message for each case.|A test repository can capture writes. This single-user lab assumes sequential calls. A shared database also needs a transaction or conditional update to handle competing bookings.',
 'const log = [];\nconst repo = { save: n => log.push(n) };\nfunction take(seats) { if (seats > 0) repo.save(seats - 1); }\ntake(@2@4@);\nconsole.log(log[0]);',['1','2','0'],'The storage boundary receives the remaining number of seats.','3',
 '2|This repository remembers values in a list. / 4|Try taking one of two seats. / 3|The guard passes and the saved number becomes 1. / 5|Inspect the first recorded write.',
 'Build book(id, repo). Call repo.get(id) once. Return "missing" for no record, "full" for zero or fewer seats. Otherwise call repo.save(id, newCount) once and return "booked". Leave the original record unchanged.',
 'function book(id, repo) {\n  // Read the record and check the rules\n  // Write only when a seat is available\n}','function book(id, repo) {\n  const row = repo.get(id);\n  if (!row) return "missing";\n  if (row.seats <= 0) return "full";\n  repo.save(id, row.seats - 1);\n  return "booked";\n}',
 probes([['book(99,repo)','missing','let reads=0;const writes=[];const rows={1:{seats:2},2:{seats:0},3:{seats:-1}}; const repo={get(id){reads++;return rows[id]},save(id,n){writes.push([id,n])}};'],['book(2,repo)','full'],['book(3,repo)','full'],['writes',[]],['book(1,repo)','booked'],['writes',[[1,1]]],['rows[1].seats',2],['reads',4]],'Store the result of get, use two early returns, then write the decreased number.'))
}
// A learner writes tests against an unknown function. Check a correct implementation and several deliberately faulty ones.
export function testing(add){
 const a=lesson(add)
 const verify=(good,bad,hint)=>({probes:[...good.map(([name,code])=>['check('+code+')',true,'',name]),...bad.map(([name,code])=>['check('+code+')',false,'',name])],hint})
 const starter='function check(candidate) {\n  // Return true only when the behavior is correct\n  \n}'
 a('What makes a useful test?','A test runs code with known inputs and compares the result with an expectation. A useful test passes working code and fails when a bug changes the result.',
 'Think of three actions. Arrange an input, act by calling the function, then assert by comparing the result.|The lab passes your test a candidate function. Call it and return a boolean. We will swap in working and broken versions.',
 'const double = n => n * 2;\nfunction check(candidate) {\n  const actual = candidate(3);\n  return actual === @6@7@;\n}\nconsole.log(check(double));',['true','false','6'],'The candidate produces 6. The comparison answers whether that is the expected value.','false',
 '6|Pass the double function into the test. / 3|Use a concrete input, 3. / 4|Assert that the result is 6. The test returns true for this implementation.',
 'Write check(candidate) for a function that adds 1. Call candidate with 4 and check that it returns the number 5. Reject 4 and the text "5".',starter,
 'function check(candidate) { return candidate(4) === 5; }',
 verify([['Adds one', 'n => n+1'],['Four becomes five','n => n===4?5:n+1']],[['Returns input','n => n'],['Returns text','n => String(n+1)'],['Fails specifically at 4','n => n===4?0:n+1']],'Use strict equality so a string cannot pass.'))
 a('Catch a hardcoded answer','A function that always returns 6 passes a test for double(3). Choose another input whose expected result differs.',
 '~&&~ combines checks. The complete test passes only when every assertion holds.|Choose inputs that make different kinds of mistakes visible. A negative example can expose an accidental absolute value.',
 'const fixed = n => 6;\nconst passes = fixed(3) === 6 @&&@||@ fixed(4) === 8;\nconsole.log(passes);',['false','true','6'],'The first check passes, but the second sees 6 instead of 8. Requiring both catches the bug.','true',
 '1|This incorrect function ignores its input. / 2:fixed(3) === 6|The first example happens to agree. / 2:fixed(4) === 8|The second fails. Using OR would let the first success hide it.',
 'Test a doubling function with both 3 and -2. Reject a constant 6 and a function that removes negative signs.',starter,
 'function check(candidate) {\n  return candidate(3) === 6 && candidate(-2) === -4;\n}',
 verify([['Doubles','n => n*2'],['Adds to itself','n => n+n']],[['Constant six','n => 6'],['Removes signs','n => Math.abs(n*2)'],['Wrong on three','n=>n===3?5:n*2'],['Wrong on minus two','n=>n===-2?0:n*2']],'Require two comparisons, one for a positive result and one for a negative result.'))
 a('Test the boundary','A pilot qualifies at 10 xp. Testing 100 cannot tell whether the developer wrote greater than or greater than or equal to.',
 'A boundary is a point where behavior changes. Try values just below, exactly on and just above it.|Check false explicitly when the contract says a boolean is required.',
 'const qualifies = xp => xp > 10;\nconsole.log(qualifies(@10@11@) === true);',['false','true','10'],'The strict comparison excludes 10. This failed expectation reveals the bug.','true',
 '1|The implementation uses >. / 2|The threshold itself should qualify. Changing the input to 11 hides the mistake.',
 'Write a test for eligibility at 5 or more points. Check 4, 5 and 6 and require actual booleans.',starter,
 'function check(candidate) {\n  return candidate(4) === false && candidate(5) === true && candidate(6) === true;\n}',
 verify([['Inclusive threshold','n=>n>=5']],[['Excludes five','n=>n>5'],['Includes four','n=>n>=4'],['Only five','n=>n===5'],['Numeric flag','n=>Number(n>=5)']],'Test both sides of the threshold as well as the exact cutoff.'))
 a('Empty and single-item lists','A loop can look right for several items and fail on empty input. Decide what the result of an empty collection should be.',
 'An empty sum starts at zero. A single item is a good way to catch a loop that skips its first value.|Pass an array inside the parentheses, including the square brackets.',
 'const total = items => items.reduce((n,x) => n+x, 0);\nconsole.log(total([@4@0@]) === 4);',['true','false','4'],'The initial 0 plus 4 equals 4. Replacing the value changes the sum.','false',
 '1|reduce starts with 0 and adds each item in turn. / 2|A one-item array only needs one addition.',
 'Test a sum function on [], [4] and [2, 3]. Expect 0, 4 and 5 respectively.',starter,
 'function check(candidate) {\n  return candidate([]) === 0 && candidate([4]) === 4 && candidate([2,3]) === 5;\n}',
 verify([['Sums the list','a=>a.reduce((s,n)=>s+n,0)']],[['No empty result','a=>a.length?a.reduce((x,y)=>x+y):null'],['Skips single items','a=>a.length===1?0:a.reduce((x,y)=>x+y,0)'],['First only','a=>a[0]??0']],'Call candidate three times and combine the checks with &&.'))
 a('Compare list contents','Two different arrays can contain the same values. Strict equality compares their identity. Test what callers can observe about the contents.',
 'For a short ordered list, check length and each expected position.|For these simple number arrays you can also compare JSON.stringify results. Order matters in this exercise.',
 'const actual = [2, 4];\nconsole.log(@actual === [2, 4]@actual[1] === 4@);',['false','true','4'],'The literal creates a second array. Each array is a separate object.','true',
 '1|Save one array in actual. / 2|The right side creates another array with the same values. Inspect individual entries instead.',
 'Test a function that doubles each value. Give it [3,1] and require exactly [6,2] in that order.',starter,
 'function check(candidate) {\n  const a = candidate([3,1]);\n  return a.length === 2 && a[0] === 6 && a[1] === 2;\n}',
 verify([['Preserves order','a=>a.map(n=>n*2)']],[['Reversed','a=>a.map(n=>n*2).reverse()'],['Extra result','a=>[...a.map(n=>n*2),0]'],['Wrong second entry','a=>[6,1]']],'Read the length and entries at 0 and 1.'))
 a('Detect unwanted mutation','A sorting helper should return a sorted copy so the original order is still available for undo. Checking only the returned order misses a broken promise.',
 'Create a fresh input inside the test. Call the candidate and inspect both the input and result afterward.|In JavaScript sort changes its receiver. Copy with spread before sorting to keep the original.',
 'const input = [2,1];\nconst sorted = @input@[...input]@.sort();\nconsole.log(input[0]);',['1','2','undefined'],'Sorting input directly moves 1 to the front. Sorting a copy leaves 2 first.','2',
 '1|The input begins with 2. / 2|sort changes the array it is called on. / 3|Inspect the original, even though sorted looks right.',
 'Pass [2,1] to a sorter. Require the result [1,2] and verify that the input still contains [2,1].',starter,
 'function check(candidate) {\n  const a = [2,1];\n  const b = candidate(a);\n  return JSON.stringify(a)==="[2,1]" && JSON.stringify(b)==="[1,2]";\n}',
 verify([['Copies then sorts','a=>[...a].sort((x,y)=>x-y)']],[['Sorts in place','a=>a.sort()'],['Leaves unsorted','a=>[...a]'],['Clears the input','a=>{a.length=0;return [1,2]}']],'Keep a reference to the original array so you can inspect it after the call.'))
 a('Record a side effect','Some functions produce no useful return value. A reminder service might instead call a notification function. A test spy records calls so you can verify that interaction locally.',
 'Pass a small callback that pushes messages into an array. Its length tells you how many calls happened.|Check the contents as well as the count. A repeated message is a bug even if the text is correct.',
 'const calls = [];\nconst notify = text => calls.push(text);\nnotify("@Ready@Go@");\nconsole.log(calls[0]);',['Ready','1','Go'],'The callback records the supplied string. Position zero holds the first message.','Go',
 '1|Start with an empty record of events. / 2|Substitute a local callback for a real notification. / 4|Inspect the recorded argument.',
 'Call candidate(notify) and check that it calls notify exactly once with "Saved".',starter,
 'function check(candidate) {\n  const calls=[];\n  candidate(value => calls.push(value));\n  return calls.length === 1 && calls[0] === "Saved";\n}',
 verify([['One confirmation','send=>send("Saved")']],[['Silent','send=>{}'],['Repeated','send=>{send("Saved");send("Saved")}'],['Wrong text','send=>send("Sent")']],'Record the messages in a list instead of returning from inside the callback.'))
 a('Check failures deliberately','An error is part of a contract too. A parser might reject malformed data by throwing a particular error. Verify both normal and exceptional behavior.',
 'Inside try, call the function that might throw. If execution reaches the next line, no error was raised.|Inside catch, inspect the error. Accepting every exception can hide an unrelated bug.',
 'function read(s) {\n  try { JSON.parse(s); return "ok"; }\n  catch (e) { return e.name; }\n}\nconsole.log(read("@oops@123@"));',['SyntaxError','ok','false'],'The word oops is not valid JSON. JSON.parse throws a SyntaxError.','ok',
 '5|Pass invalid JSON. / 2|Parsing fails before the return. / 3|The catch block receives an error with a name.',
 'Test a square root function. Require 4 for 16 and a RangeError for -1. Return false if the error is missing or has a different type.',starter,
 'function check(candidate) {\n  if (candidate(16) !== 4) return false;\n  try { candidate(-1); return false; }\n  catch (error) { return error instanceof RangeError; }\n}',
 verify([['Correct behavior','n=>{if(n<0)throw new RangeError();return Math.sqrt(n)}']],[['No exception','n=>Math.sqrt(n)'],['Unrelated error','n=>{if(n<0)throw new TypeError();return 4}'],['Bad valid result','n=>{if(n<0)throw new RangeError();return 5}']],'Use error instanceof RangeError in the catch block.'))
 a('Refactor under tests','Refactoring changes the structure of code while preserving behavior. A test suite gives you examples to protect as you extract a reusable calculation.',
 'Find the smallest repeated calculation and give it a descriptive name. Make its inputs explicit.|Run the same checks before and after the change. Include a zero input so a default cannot silently replace it.',
 'const line = (units, rate) => units * rate;\nconsole.log(line(2,3) + line(@1@2@,4));',['10','12','14'],'Two lines cost 6 and 4. One function captures the common rule.','14',
 '1|Name the shared multiplication. / 2:line(2,3)|Calculate the first line as 6. / 2|Use the same rule with different inputs, then add.',
 'Declare function line(units, rate) and use it for both terms in cart(a,b). Keep the first rate at 3 and the second at 4. The starting cart already has the right output.',
 'function cart(a,b) { return a * 3 + b * 4; }','function line(units,rate) { return units * rate; }\nfunction cart(a,b) { return line(a,3) + line(b,4); }',
 probes([['cart(2,1)',10],['cart(0,2)',8],['cart(3,0)',9],['line(4,5)',20],['cart(1,2)',3,'let count=0; line=()=>++count;'],['count',2]],'Declare line as a function so the lab can temporarily replace it and verify both calls.'))
 a('Project · Regression suite','After a booking bug, write a test that would have caught it. A regression test keeps the same defect from slipping back into the service.',
 'Use a new flight for each check. Verify the returned status, the new seat count and the untouched input.|The lab runs your test against a correct implementation and several versions with one bug each. A good test distinguishes them all.',
 'function reserve(n) { return n > 0 ? n - 1 : n; }\nconst left = reserve(@1@2@);\nconsole.log(left === 0);',['true','false','0'],'A flight with one seat should have zero after a successful reservation.','false',
 '1|The example works with a number. / 2|Choose the final available seat as a boundary case. / 3|Check the expected remainder. Your project adds a status and an object.',
 'Test candidate(flight). For {seats:2} expect {ok:true,seats:1}. For {seats:0} expect {ok:false,seats:0}. Both original objects must keep their seat counts. Return a boolean.',
 starter,'function check(candidate) {\n  const a={seats:2}, b={seats:0};\n  const booked=candidate(a);\n  const full=candidate(b);\n  return booked.ok===true && booked.seats===1 &&\n    full.ok===false && full.seats===0 &&\n    a.seats===2 && b.seats===0;\n}',
 verify([['Correct booking','f=>({ok:f.seats>0,seats:Math.max(0,f.seats-1)})'],['Equivalent implementation','f=>f.seats?{seats:f.seats-1,ok:true}:{seats:0,ok:false}']],[['Always succeeds','f=>({ok:true,seats:Math.max(0,f.seats-1)})'],['Always fails','f=>({ok:false,seats:Math.max(0,f.seats-1)})'],['Negative count','f=>({ok:f.seats>0,seats:f.seats-1})'],['No decrement','f=>({ok:f.seats>0,seats:f.seats})'],['Changes available flight','f=>{if(f.seats>0){f.seats--;return {ok:true,seats:f.seats}}return {ok:false,seats:0}}'],['Changes full flight','f=>{if(!f.seats){f.seats=-1;return {ok:false,seats:0}}return {ok:true,seats:f.seats-1}}']],'Save both inputs in variables. Call the candidate on each, then compare the four result fields and two original counts.'))
}
