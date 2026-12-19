// Incident reviews connect the course foundations to independent projects.
// Each branch has its own change request, example, constraints and failure.
export const incidents={}
function pair(id,text){
 const cases=text.trim().split('\n').map(s=>s.trim().split('|'))
 if(cases.length!==2||cases.some(c=>c.length!==5)||incidents[id])throw Error('Check portfolio incident '+id)
 incidents[id]=cases
}
pair('html',`
veto|Keep a timetable link useful|<a href="#times">Departure times</a>|target exists/link purpose clear/duplicate target ID|A fragment names an element inside this document. The label still needs to explain the destination when read outside its paragraph.
cond|Preserve form labels|<label for="meal">Meal</label>|control has an accessible name/explicit label used/for matches the unique control ID|A label can wrap a control or refer to its ID. Placeholder text disappears as the visitor types.
`)
pair('css',`
all|Check a responsive track|grid-template-columns: repeat(auto-fit,minmax(min(100%,16rem),1fr))|narrow card fits/long name wraps/wide view adds columns|A minimum wider than its container can force horizontal scrolling. Test the longest content and the smallest width together.
or|Retain keyboard feedback|button:focus-visible { outline: 3px solid navy }|action reachable/visible outline/other clear focus indicator|A hover effect cannot tell a keyboard user where focus moved. A visible border or outline can.
`)
pair('front',`
veto|Commit a quantity edit|const value = Number(field.value)|trimmed field present/within allowed range/fractional quantity|A blank input can become zero. Validate before changing the model so an invalid paste leaves the old quantity intact.
cond|Repair filtered focus|list.querySelector("[aria-current]")|results announced/active option removed/focus moved to a useful target|A filter can remove the node holding focus. Announcing the new count and keeping keyboard focus usable solve separate problems.
`)
pair('react',`
only|Keep the correct profile state|<Card key={person.id} person={person} />|stable ID reused/ID repeated among siblings/component type replaced|Keys help React match siblings across renders. Position becomes an unreliable identity when the list is reordered.
veto|Apply queued updates|setCount(n => n + 1)|update based on latest count/request still valid/check-in already processed|A functional update uses the previous queued value. It cannot prevent the same business event from being handled twice.
`)
pair('node',`
cond|Recover from file errors|await fs.readFile(path, "utf8")|path approved/read failed/failure recorded and isolated|A rejected read needs a handler. Separate a missing file from a record with invalid content so the operator can act.
all|Swap a timetable atomically|const next = JSON.parse(text)|JSON parses/schema valid/revision newer|Parsing produces a value, not proof that the timetable is complete. Validate a candidate snapshot before publishing it.
`)
pair('back',`
cond|Apply a partial update|Object.hasOwn(body, "name")|resource found/name included/new name valid|Absent means leave the value unchanged. A supplied empty string can have a different meaning and needs an explicit rule.
veto|Reuse a prior booking result|lookup(orderKey)|request key found/payload matches/key expired|A retry can reuse the stored result only while the key is valid and the intent agrees. Conflicting content needs a separate response.
`)
pair('sql',`
all|Retain unstaffed bases|LEFT JOIN pilots p ON p.base_id=b.id|all bases retained/unmatched pilots count as zero/output grouped by base identity|Count a non-null pilot key. COUNT(*) includes the outer-join placeholder even when no pilot matched.
only|Keep tied positions|DENSE_RANK() OVER (ORDER BY hours DESC)|rows ranked by hours/unique ID included in rank key/gaps after ties|Equal rank keys receive the same position. Add a separate outer order for a consistent display among ties.
`)
pair('db',`
veto|Preserve historical prices|UNIQUE(room_id, starts_on)|room exists/start date supplied/duplicate room and date|A composite key distinguishes multiple effective dates for one room. Overlapping intervals need an additional rule.
all|Commit the last seat|UNIQUE(trip_id, seat_id)|trip and seat valid/insert succeeds/transaction commits|Two callers can both read an empty seat. The database constraint arbitrates the writes. Report success only after commit.
`)
pair('arch',`
only|Keep fare policy portable|quote(distance, rate)|explicit inputs/hidden network call/hidden clock dependency|A pure price calculation can be checked with chosen inputs. Put service calls and the current time at the boundary.
cond|Accept a supplier change|adapter.toOrder(payload)|internal model valid/external field changed/adapter translates the change|Keep wire-format changes inside an adapter so domain rules still receive the same shape.
`)
pair('qa',`
all|Test a waived fee boundary|free from 50 inclusive|tested just below/tested exactly 50/tested just above|Both a strict and an inclusive comparison can agree above and below a boundary. The exact boundary separates them.
veto|Verify a retried notification|notify(order.id)|order accepted/delivery observed/duplicate delivery observed|An assertion that a call occurred misses accidental duplication. Count effects for the same order across retries.
`)
pair('cpp',`
all|Read a bounded sample|values.at(index)|index nonnegative/index below size/container still alive|The last valid index is size minus one. A bounds check does not extend the lifetime of a container or its references.
only|Retain a vector reference|auto& first = values.front()|element exists/storage reallocated/element erased|Growing a vector can relocate storage. Reacquire references after an operation that may invalidate them.
`)
pair('java',`
veto|Authorise a wallet debit|private long balanceInCents|amount positive/balance sufficient/transaction already applied|A private field directs mutations through methods. Validate the request before updating either balance or history.
cond|Recover a malformed ticket|try (var in = open()) { read(in); }|input closed/record malformed/rejection recorded|Try-with-resources closes the stream. A separate error policy decides what the operator sees when a record fails.
`)
pair('ts',`
only|Publish a typed flag|type Flag = "paper" ¦ "digital"|recognised literal/unchecked assertion/missing default policy|A literal union restricts source code. An unchecked cast can hide a value the runtime does not recognise.
cond|Narrow an optional field|typeof input === "string"|record shape valid/optional field supplied/field has expected type|An optional property can be absent. Validate its actual type before applying string operations.
`)
pair('oop',`
veto|Protect a transfer|wallet.transferTo(other, amount)|both accounts ready/amount covered/partial update left behind|The transfer must move both balances consistently. Debit and credit failures belong to one operation.
or|Select a replaceable policy|cart.total(pricing)|policy implements total/standard pricing selected/eligible offer selected|A caller asks for a total through one interface. Alternative strategies still have to respect the same contract.
`)
pair('ds',`
all|Evict the right entry|oldest = queue.pop_front()|oldest entry selected/current index checked/newer entry retained|A queue holds arrival order while a lookup table holds current identity. An old event can share a key with a newer one.
only|Visit a graph neighbour|frontier.push(neighbour)|edge present/already discovered/route closed|Mark the node when adding it to the frontier. Waiting until removal can duplicate work on a graph containing cycles.
`)
pair('algo',`
veto|Accept a two-item match|left + right == capacity|sum meets target/two distinct positions/position already consumed|Equal values can be distinct items. A single item must never serve as both members of a pair.
all|Merge ordered feeds|take the smaller available head|output ordered/all inputs accounted for/ties follow policy|Moving one pointer per choice preserves the untouched suffix. Append the rest when one side runs out.
`)
pair('solid',`
only|Keep printing independent|printer.render(receipt)|receipt supplies all fields/printer decides prices/formatter changes saved data|Formatting and deciding prices change for different reasons. Pass an already calculated receipt to the formatter.
all|Approve a substitute|send(message) → result|same accepted inputs/promised effect preserved/failures still observable|A matching method signature alone cannot establish behavioural substitution. Verify observable outcomes on both implementations.
`)
pair('patterns',`
or|Build compatible widgets|factory.createButton()|theme selected/standard factory/custom factory|A family of related controls can be built through the same factory. Mixing unrelated families can break a coherent theme.
veto|Undo an order change|command.undo()|prior state available/version unchanged/later dependent edit|A command needs enough information to undo its effect. Check the revision before replaying an old snapshot.
`)
pair('systems',`
all|Admit a new job|queue length + active work|worker budget available/queue within bound/deadline still feasible|Idle capacity alone is insufficient when queued work already consumes the new job’s deadline.
cond|Retry a write after timeout|retry(requestId)|retry budget available/write may already have committed/duplicate suppression verified|A lost reply is different from a failed operation. Preserve request identity when another attempt could duplicate a write.
`)
pair('data',`
veto|Combine instrument readings|normalise(value, unit)|units known/times aligned/duplicate identity unresolved|Convert measurements before averaging. A duplicate contributes extra weight even after its units have been corrected.
cond|Report percentage movement|(new - old) / old|comparison periods aligned/percentage requested/baseline nonzero|A zero denominator makes percentage change undefined. The signed difference can still be meaningful.
`)
pair('regex',`
all|Validate the entire field|/^[A-Z]{2}[0-9]{3}$/|prefix correct/digit count correct/no extra characters|An unanchored match can accept an invalid label containing a short valid substring. Validate the complete field.
cond|Extract repeated readings|text.matchAll(pattern)|numeric group captured/unit omitted/explicit default permitted|Separating the captured number from the unit makes missing metadata visible. Do not silently invent units.
`)
pair('fp',`
only|Keep a ranking operation pure|[...scores].sort(compare)|comparison deterministic/original list modified/external counter updated|A copied array avoids in-place sorting of the original. The comparison function must also avoid external effects.
cond|Reuse a discount closure|const price = makePrice(rate)|rate valid/configuration changed/new closure created|A closure retains its environment. Create a new configured function when replaying a different rule.
`)

pair('science',`
veto|Normalise a vector|scaled = values / norm|all values finite/norm finite/norm zero|The norm measures vector length. Dividing each component by that length preserves direction, but a zero vector has no direction to preserve.
cond|Align rain and demand|frame.resample('1h').mean()|time zones aligned/interval incomplete/coverage flagged|A bucket mean can hide gaps. Label partial intervals before comparing series with different sampling frequencies.
`)
pair('ml',`
only|Predict tomorrow from history|features = demand.shift(1)|prediction time known/future observation included/test rows used for fitting|A lag copies an earlier value into the prediction row. Information that arrives after the forecast cannot be a live input.
all|Check a rare class|recall = hits / (hits + misses)|positive examples present/threshold chosen on validation set/held-out labels available|Recall measures the fraction of actual positives detected. Without any positives the denominator is zero.
`)
pair('solar',`
veto|Choose the irradiance input|poa_global = direct + sky + ground|all components on panel plane/same time interval/reflection counted twice|Horizontal sunlight and light on a tilted panel are different quantities. Include ground reflection once.
cond|Report AC energy|2 kW × 0.25 h = 0.5 kWh|power is interval average/meter samples missing/partial total labelled|Multiply average power by interval hours before summing. Missing readings leave the energy unknown for those intervals.
`)
pair('three',`
all|Frame a new mesh|camera.lookAt(mesh.position)|target in world space/inside clipping range/aspect ratio current|A camera points at world coordinates. A nested object may need its parent transform applied first.
veto|Pick the front object|raycaster.intersectObjects(items, true)|pointer mapped to canvas/nearest visible hit selected/overlay intercepted gesture|A ray starts at the camera and crosses the pointer position. Mapping against the whole window offsets picks on a smaller canvas.
`)
pair('blender',`
all|Prepare a reusable prop|mesh → linked instances|origin checked/scale verified/material assigned|Instances share underlying mesh data. Check the pivot and dimensions before one defect spreads to every copy.
cond|Export a constrained move|frames 1…24 → sampled keys|frame rate agreed/target lacks constraint support/motion baked|Baking records poses at chosen times so another player can reconstruct motion without the original constraint.
`)
pair('jslibs',`
only|Keep a cache entry valid|key = [region, day, units]|key captures inputs/source changed/entry expired|A memoised result is reusable only while both the input identity and the freshness promise hold.
all|Compare bars honestly|domain = [0, maximum]|scale shared/baseline zero/units labelled|Length represents magnitude. Separate scales or a cropped baseline distort the apparent ratio.
`)
pair('objpy',`
veto|Keep carts independent|self.items = []|list created per cart/mutating one cart tested/class list reused|A mutable class attribute is shared. Create the list during initialisation to give each cart its own collection.
cond|Replace a delivery service|order.send(sender)|sender accepts order/network unavailable/failure reported|Passing in the sender lets a test supply a substitute. Failure is part of the service contract.
`)
pair('objjava',`
only|Protect a roster|return List.copyOf(names);|names immutable elements/internal list returned/caller can mutate membership|Copying the collection protects its structure. A shallow copy still refers to the same elements.
all|Substitute a pricing rule|PriceRule rule = new WeekendRule();|same input contract/result uses cents/invalid orders handled as promised|Calling through an interface should preserve the guarantees relied on by the checkout.
`)
pair('objjs',`
veto|Commit one selection|state = {...state, active: id}|id exists/one update emitted/old state mutated|A shallow spread creates a new outer object. Updating a nested array in place can still change earlier snapshots.
cond|Bind a service callback|button.onclick = cart.save.bind(cart)|receiver correct/view detached/handler removed|Passing a method separately can change its receiver. Retain the bound function if you need to remove it later.
`)
pair('objcs',`
only|Protect a running total|public int Total { get; private set; }|updates validated/negative balance allowed/other writers bypass validation|A private setter restricts callers. The class still needs to enforce its own balance rule.
cond|Dispose after work|await using var stream = Open();|work awaited/cancellation requested/cleanup still runs|A resource must stay alive until its work finishes. Cancellation also needs a cleanup path.
`)
pair('objcpp',`
all|Copy a document value|Document b = a;|same initial content/editing b leaves a unchanged/both destruct safely|A value copy represents independent content. A shared owning raw pointer risks double deletion.
xor|Transfer a handle|auto dst = std::move(src);|handle live/source owns it/destination owns it|A unique handle needs exactly one owner. The move operation transfers responsibility for releasing it.
`)
pair('rust',`
only|Borrow a title|fn show(title: &str)|reference still valid/mutable borrow active/owner already dropped|A shared reference lets code read while the owner keeps the value. It cannot outlive that value.
cond|Parse a bounded count|text.parse::<u16>()|number fits the type/zero requested/empty batch allowed|Parsing checks the numeric range. The application must separately decide whether zero is a meaningful batch size.
`)
pair('go',`
veto|Stream a tool result|for scanner.Scan() { consume(scanner.Text()) }|input opened/output flushed/scanner returned an error|A stopped scan can mean end of input or failure. Inspect the error before declaring the output complete.
all|End a worker group|workers.Wait() → close(results)|all senders done/one closer chosen/receiver draining|Sending on a closed channel fails. Waiting for blocked senders without a receiver also prevents completion.
`)
pair('lua',`
all|Resolve a pickup|if item and item.count > 0 then|item exists/count positive/player in reach|Zero is truthy in Lua. Compare the count numerically before granting a pickup.
only|Resume a saved level|save = {level = id, coins = n}|version understood/runtime object stored/required field missing|Persist simple data and rebuild live objects after loading. A missing key reads as nil.
`)
pair('ruby',`
cond|Price a group|prices.fetch(code)|code recognised/discount requested/customer qualifies|fetch makes a missing price explicit. A recognised code alone cannot authorise a discount.
all|Group receipts by day|orders.group_by(&:day)|business day normalised/same currency/refunds signed|Grouping creates collections for each key. Convert times and units before summing their contents.
`)
pair('php',`
only|Distinguish zero from failure|$n = filter_var($raw, FILTER_VALIDATE_INT);|integer parsed/outside allowed range/array supplied|Use a strict comparison with false. The integer zero can be valid even though it is false in a loose check.
all|Render an account label|htmlspecialchars($label, ENT_QUOTES, 'UTF-8')|record authorised/HTML text context/label escaped once|Escaping is specific to the output context. It cannot determine which account the visitor may view.
`)
pair('game',`
veto|Open a level exit|keys >= 2 && bossDefeated|two keys held/boss defeated/level transition running|Check the current state before starting a transition. Repeated overlap events should advance the player once.
or|Communicate a perfect hit|impact → outline + optional sound|hit confirmed/visible cue enabled/audio cue enabled|Feedback should follow a confirmed event. Offer more than one way to perceive it.
`)

pair('pi',`
veto|Publish a temperature|sample = (value, measured_at)|reading valid/timestamp recent/sensor disconnected|A previous reading may remain in memory after a device disappears. Check freshness separately from the numeric range.
cond|Drain an offline queue|sequence → publish → acknowledge|sequence preserved/acknowledgement missing/message retained|An acknowledgement confirms receipt. Keep an unconfirmed record for retry and use its identity to detect duplicates.
`)
pair('arduino',`
all|Count a button press once|released → stable pressed|pressed now/previous stable state released/debounce interval elapsed|A switch can bounce between readings. Count the stable transition once, even when the button stays down.
only|Capture a sample batch|buffer[writeIndex] = reading|index in range/buffer full/consumer still owns slot|A producer writes samples into free slots. Reusing a slot while it is being read gives an inconsistent record.
`)
pair('stm32',`
all|Check a timer model|tick rate = input clock ÷ (PSC + 1)|timer clock identified/prescaler offset included/reload period verified|A timer counts from zero. Recheck the period after changing the clock tree even when register values stay the same.
veto|Consume a completed half|DMA half ready → process half|half complete/consumer finished before wrap/buffer overrun|A transfer engine can fill one half while software reads the other. A late consumer risks processing overwritten values.
`)
pair('i2c',`
all|Identify an address phase|0xA1 → address 0x50, read|start observed/seven-bit mode selected/direction bit separated|In a seven-bit transaction the last bit of the address byte gives direction. Shift right once to recover the device address.
cond|Read a simulated register|write pointer → repeated START → read|pointer acknowledged/device requires repeated start/no intervening stop|Some devices reset their register pointer on a stop. Check the documented transaction before combining bytes.
`)
pair('rs485',`
only|Identify a clean reply interval|request ends → quiet → reply starts|reply in window/driver overlap/second responder active|A shared half-duplex link carries one direction at a time. Overlapping drivers can corrupt the first reply byte.
all|Compare frame gaps|gap in characters = gap time ÷ character time|baud rate known/bits per character counted/protocol gap rule met|A character includes framing bits. A fixed time can represent different character counts after a baud change.
`)
pair('modbus',`
veto|Decode a simulated inverter value|0x0000 0x04D2 → 1234 × 0.1 W|word order verified/scale confirmed/exception response|A two-register measurement needs a documented word order and scale. An exception contains an error code in place of the requested data.
all|Compare battery charge reports|BMS 735 × 0.1% → 73.5%|same battery bank/fresh timestamps/units normalised|A plant controller may aggregate several batteries. Align the bank, sampling time and scale before flagging a mismatch.
`)
pair('netplus',`
only|Plan a host address|192.0.2.0/26 → 64 addresses|inside assigned subnet/reserved network or broadcast address/already allocated|For this conventional IPv4 subnet the first and last addresses have special roles. Track assigned hosts separately.
cond|Confirm an application recovery|name → address → service check|service responds/users depend on a name/name resolves correctly|A connection by address can work while normal access by name still fails. Test the route people actually use.
`)
pair('linux',String.raw`
veto|Keep a file name intact|printf '%s\n' "$name"|argument quoted/format constant/extra word splitting|Double quotes keep an expanded value together. A fixed format treats percent signs in a name as data.
all|Verify a restarted worker|service status → log → sample task|process up/recent errors checked/sample task completed|A process can be alive but unable to handle work. Confirm the observable result of a small task.
`)
pair('gitops101',`
only|Commit one behaviour change|git diff --staged|intended change staged/unrelated edits included/generated output included|The staged snapshot becomes the next commit. Review that snapshot separately from the working directory.
cond|Resolve a concurrent edit|base → both changes → merged result|both intentions preserved/public behaviour changed/tests updated|A clean text merge can alter behaviour. Check how the combined code handles both use cases.
`)
pair('devops',`
all|Reproduce a release build|revision + locked dependencies → artifact|revision fixed/dependency versions pinned/environment recorded|A build artifact is the output you distribute. Reproducing it requires the inputs and the build environment.
veto|Expand a rollout|small pilot → compare → expand|sample representative/error rate acceptable/rollback unavailable|A pilot tests one version with limited exposure. Decide how to recover before widening its reach.
`)
pair('containers',`
only|Keep an image reusable|build once → run with settings|runtime configurable/machine path embedded/secret in layer|Removing a file from a later layer can leave it in the earlier one. Keep private configuration outside the image.
cond|Send traffic to a replica|starting → ready → serving|readiness check passed/dependency required/dependency available|Starting a process and serving a request are separate events. Readiness should reflect the dependencies needed for service.
`)
pair('iac',`
all|Plan an isolated environment|module + environment inputs → plan|state isolated/inputs validated/target confirmed|State connects definitions to actual resources. Reusing the wrong state can direct changes to a different environment.
cond|Review a replacement|plan shows replace database|plan reviewed/replacement requested/recovery rehearsed|A replacement can discard stored data. Require evidence of recovery before accepting that plan.
`)
pair('sre',`
only|Calculate availability|good requests ÷ eligible requests|eligible count positive/measurement window mixed/failed requests excluded|Define eligible traffic first. Dropping failures from the denominator makes the service look healthier.
all|Close a service incident|mitigation → verification → follow-up|user path recovered/metrics stable/follow-up assigned|Improvement after mitigation is evidence. Confirm recovery across a representative period and give remaining work an owner.
`)
pair('workai',`
only|Delegate a draft safely|public notes → draft summary|task bounded/private details included/automatic publication|Give the assistant a limited writing job. Keep sensitive details out of the input and have a person review distribution.
all|Approve a factual summary|claim → source passage|names verified/numbers checked/uncertainty preserved|A fluent rewrite can change a quantity or remove a qualification. Compare each material claim with the original.
`)
pair('promptai',`
cond|Specify a response format|Return a list of item IDs|goal explicit/machine reads output/schema supplied|When another program consumes a response, describe field names and types so it can validate the result.
veto|Compare prompt revisions|same inputs → A and B → blind rating|rubric fixed/examples shared between versions/version names revealed to judges|Keep the comparison conditions constant. Hiding the version helps reduce expectations about the newer prompt.
`)
pair('vibeai',`
only|Scope a prototype|one visitor books one slot|user outcome visible/production data required/unrelated feature bundled|A small end-to-end path reveals whether the interaction makes sense before committing to more features.
all|Evaluate a generated screen|empty → loading → result|empty state tested/error recoverable/primary task works|A polished success screen can hide broken transitions. Test a new visitor and an interrupted request.
`)
pair('engai',`
veto|Check an assisted patch|failing test → patch → passing test|failure reproduced/related tests pass/unexplained files changed|Review the change against a reproduced problem. A broad rewrite increases the number of behaviours to verify.
cond|Hand a change to a maintainer|change record + verification steps|reason documented/interface changed/migration explained|A maintainer needs to know why the change exists and how existing callers can adapt.
`)
pair('trainai',`
only|Compare training runs|baseline vs changed learning rate|split fixed/test set used for tuning/another setting changed|Keep one deliberate difference between trials. Tuning on the test set weakens later evidence about generalisation.
all|Package a trained model|weights + input transform + example|feature order recorded/transform restored/prediction reproduced|Weights alone do not describe how raw inputs become model features. Reproduce an example after loading the package.
`)
pair('llmai',`
veto|Check a next-token example|input [4,7] → labels [7,9]|target shifted by one/padding ignored/future token visible|Each position predicts the following token. Hiding future inputs prevents the model from reading its target.
cond|Compare generated completions|same prompt → repeated samples|model version recorded/sampling enabled/multiple runs compared|Sampling can produce different continuations. A single result gives little evidence about the usual behaviour.
`)
pair('ragai',`
all|Retrieve an authorised passage|query → permitted documents → ranked chunks|access checked/passage relevant/source identifier retained|Retrieval selects evidence from a collection. Apply access limits to the candidate set and preserve each source for inspection.
only|Check a cited answer|claim → cited text → support judgement|passage supports claim/source outdated/claim stronger than evidence|A citation locates evidence. Read the passage to check whether it supports the full claim and its timing.
`)
pair('agentai',`
cond|Bound a tool request|tool name + validated arguments|tool allowed/action changes data/approval recorded|A well-formed call may still be outside the delegated task. Separate permission to inspect from permission to change.
veto|Retry without duplicating work|request ID → timeout → check status|retry budget remains/repeated request safe/completion confirmed|A timeout means the result is unknown. Check for completion before repeating an operation.
`)
pair('skillai',`
only|Choose a reusable instruction|trigger → inputs → procedure|scope matches/required input missing/conflicting instruction|A skill packages a repeatable task. Define when to stop if an input is absent or directions conflict.
all|Ship a portable skill|fresh install → sample task → expected result|references included/paths portable/sample passes|Test from an empty directory. A file present only on the author's computer can mask a missing dependency.
`)
pair('evalai',`
cond|Measure agreement|two reviewers score the same examples|rubric shared/ratings disagree/disagreement examined|Disagreement can expose an ambiguous rule. Inspect examples before combining scores.
veto|Promote a candidate|candidate vs baseline by slice|overall target met/important groups checked/critical regression|A single average can hide a failure on a small group. Inspect the groups that matter to the deployment.
`)

