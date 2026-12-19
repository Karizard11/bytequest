// Values describe teaching simulations and are local to each problem.
// Each record has its own unit, operating rule, test values and design tradeoff.
export const packs={}
function pack(id,title,text){
 const rows=text.trim().split('\n').map(line=>{
  const [spec,name,input,output,brief]=line.split('|')
  const [op,a,b]=spec.split(' ')
  return {id,op,a:+a,b:+b,title:name,input,output,brief}
 })
 packs[id]={title,rows}
}
pack('jobs','Processing work in batches',`
ceil 6 8|Allocate worker groups|waiting jobs|groups|One group can accept @ jobs. Even a partial group needs a worker.
rem 5 7|Resume a partial write|rows written|uncommitted rows|Every @ rows fill a transaction. Only the unfinished group needs buffering.
over 8 12|Bound a work queue|arriving tasks|tasks deferred|Keep the first @ tasks in memory. Defer the excess instead of silently dropping it.
floor 4 6|Count complete records|bytes received|whole records|A record occupies @ bytes. Save any trailing bytes for the next read.
scale 3 5|Budget per-item work|records|work units|Each independent record takes @ units. This estimate ignores start-up cost.
plus 7 11|Include start-up cost|processing ticks|total ticks|Initialisation costs @ ticks once per batch, even for an empty batch.`)
pack('state','State, history and limits',`
left 6 10|Track remaining moves|moves used|moves left|Start with @ moves. A late extra event must never make the counter negative.
cap 8 13|Bound an undo stack|edits|stored snapshots|The editor keeps at most @ snapshots, discarding the oldest first.
rem 4 7|Rotate through slots|event number from zero|slot number|Slots run from zero to one below @. Wrap to zero after the last slot.
over 5 9|Measure discarded history|changes|evicted entries|Keep the latest @ entries. Account for every older entry when investigating a missing edit.
floor 7 5|Checkpoint a replay|events|snapshots written|Save only after each complete block of @ events. There is no initial snapshot.
step 9 15|Detect a stale version|age in ticks|stale flag|The old copy is stale from age @ onwards. Return 1 for stale or 0 for fresh.`)
pack('layout','Layout and responsive behaviour',`
over 24 32|Reserve horizontal space|available pixels|content pixels|The two gutters need @ pixels in total. Content width cannot be negative.
floor 72 60|Fit fixed-width tiles|available pixels|tiles that fit|Each tile takes @ pixels including spacing. A cropped tile does not count.
ceil 3 4|Plan wrapping rows|cards|rows|At most @ cards fit across. A single remaining card needs a new row.
cap 90 75|Limit line length|available characters|visible characters on one line|A reading panel displays at most @ characters per line in this fixed-width model.
step 64 80|Switch navigation modes|width in character cells|wide-mode flag|At @ cells or wider show full navigation. Return 1 for wide and 0 for compact.
rem 5 6|Move through a carousel|forward presses|selected index|Start on slide zero. After @ presses the cycle returns to slide zero.`)
pack('forms','Accessible interaction and validation',`
left 80 64|Show a live writing budget|characters typed|characters left|Permit @ characters. Pasting extra text must never display a negative allowance.
over 4 7|Report extra selections|choices selected|choices to remove|A combined selection may include @ options. Identify how many exceed the allowance.
plus 1 2|Translate a visible position|zero-based position|display number|Label items starting at @. Add the offset for display and keep the stored index unchanged.
cap 9 12|Clamp a quantity control|requested items|accepted items|The control accepts up to @ items. Extra clicks keep the control at the limit.
step 3 4|Delay search requests|characters entered|search flag|Only search when at least @ characters are present. Return 1 for search and 0 for wait.
ceil 5 8|Paginate validation errors|errors|nonempty pages|List at most @ messages per page. No errors means there is no error page.`)
pack('http','Endpoints, clients and caches',`
scale 20 25|Convert page to offset|page index from zero|records skipped|Each full page contains @ rows. Skipping page zero skips no rows.
ceil 12 16|Calculate list page count|records|pages|Clients request up to @ results per page. Include the last partial page.
cap 50 80|Enforce a page limit|requested size|returned limit|The service caps a positive request at @ rows. A request for zero stays zero.
step 30 45|Expire a cached response|age in seconds|refresh flag|Refresh at age @ seconds and later. Use 1 for refresh and 0 for reuse.
left 10 15|Expose request allowance|requests used|remaining requests|A client has @ requests in this window. Report zero after the allowance is exhausted.
plus 12 16|Budget response overhead|body units|wire units|Each reply adds @ units of metadata once, including replies with empty bodies.`)
pack('records','Indexes, partitions and storage',`
plus 1 3|Reserve identifier space|internal row position|published identifier|Public identifiers begin at @ for row zero. Keep the offset out of stored positions.
rem 4 7|Choose a partition|nonnegative key|partition index|Spread integer keys cyclically across @ partitions numbered from zero.
ceil 8 10|Allocate data pages|rows|pages|A page stores @ equal-sized rows. An unfinished page still consumes space.
scale 16 24|Estimate index space|entries|bytes|In this simplified index an entry needs @ bytes. Ignore page overhead.
floor 12 15|Count complete imports|fields received|whole rows|Every full set of @ fields forms a row. Hold any remaining fields for the next chunk.
over 30 60|Apply a retention window|daily snapshots|expired snapshots|Keep the most recent @ snapshots and count older ones eligible for archival.`)
pack('quality','Quality gates and reliability',`
step 4 6|Open an incident|consecutive failures|incident flag|Open an incident at @ consecutive failures. Use 1 for open and 0 for monitoring.
left 10 15|Track an error budget|bad events|budget left|This window allows @ bad events. After the budget is spent report zero.
over 20 35|Measure a deadline miss|elapsed ticks|ticks late|A response may use @ ticks. Being exactly on time creates no delay.
ceil 6 9|Allocate regression runners|tests|runners|Each runner can finish @ tests before the deadline. A partial batch needs a runner too.
scale 4 7|Estimate repeatability cost|cases|executions|Run each independent case @ times. Count every execution even if a previous run failed.
cap 3 5|Limit retry pressure|requested retries|permitted retries|Permit at most @ retries per operation. The initial attempt is outside this count.`)
pack('signals','Frames, samples and buffers',`
plus 4 6|Account for frame overhead|payload bytes|frame bytes|The simulator appends @ bytes in total for addressing and checks. An empty payload still has overhead.
floor 2 4|Decode complete values|received bytes|decoded values|One reading needs @ bytes. A partial reading must wait for the next chunk.
rem 8 12|Inspect a partial frame|stream bytes|trailing bytes|Frames have fixed length @. How many bytes remain after extracting whole frames?
scale 9 10|Estimate transfer clocks|symbols|clock ticks|This simulated line uses @ ticks per symbol including control bits. Ignore idle time.
over 16 24|Detect a receive overrun|arriving bytes|excess bytes|There are @ free slots in the simulated receive buffer. Count arrivals that cannot fit.
step 5 8|Mark a stalled stream|silent intervals|stalled flag|No new data for at least @ intervals signals a stall. Use 1 for stalled and 0 for active.`)
pack('grid','Metering and energy accounting',`
scale 5 10|Convert meter counts|raw counts|watt-hours|A fictional register represents @ watt-hours per count. Confirm the unit before adding readings.
over 40 60|Calculate positive export|generated units|excess units|Local demand is @ units in the interval. Only the surplus can be exported.
left 20 30|Estimate unmet demand|generated units|unmet units|The simulated site needs @ units. Excess production cannot make unmet demand negative.
cap 75 90|Model inverter clipping|available power units|delivered power units|The teaching model clips at @ units, discarding extra power. Ignore conversion losses.
floor 4 6|Integrate complete intervals|sample intervals|full hours|There are @ equal intervals per hour. Count only hours fully covered by samples.
step 12 18|Flag old telemetry|age in minutes|stale flag|A reading aged @ minutes or more needs review. Return 1 for stale and 0 for recent.`)
pack('metrics','Working with measurements',`
plus 3 7|Correct a calibration bias|raw reading|adjusted reading|The simulated sensor reads @ units too low. Apply a constant correction.
floor 10 12|Group values into bins|measurement|bin index|Use equal-width bins starting at zero. Each covers @ integers, including its lower end.
over 15 20|Report a high excursion|sample|amount above limit|The accepted maximum is @. Report only the amount above that value.
ceil 4 7|Cover a partial reporting period|days of data|report sections|Include up to @ days per section, including a short final period.
left 24 48|Count missing samples|distinct valid samples|missing samples|Expect @ observations. A surplus does not cancel missing data in another period.
scale 6 10|Expand an observation interval|observations|minutes covered|Each reading represents @ minutes. Assume equal intervals and no overlap.`)
pack('model','Forecasting and model evaluation',`
over 7 12|Keep a holdout block|ordered observations|training rows|Reserve the last @ observations for evaluation. If there are too few, return zero training rows.
floor 8 16|Count full training batches|training rows|complete batches|Drop incomplete batches in this experiment. A complete batch contains @ examples.
rem 5 3|Assign a rotating fold|row number from zero|fold number|This toy split cycles across @ folds starting at zero. Do not use it for time-ordered forecasting.
scale 3 5|Weight a missed alert|missed events|loss points|Each missed alert costs @ points. This part of the loss ignores false alarms.
step 65 80|Threshold a model score|score points|predicted class|A score of @ or higher belongs to class 1. Everything below belongs to class 0.
cap 20 35|Limit a reported loss|absolute error|bounded loss|For this comparison cap the contribution of one observation at @. Keep the raw error separately.`)
pack('tokens','Context and inference budgets',`
left 80 96|Reserve space for a response|prompt tokens|available tokens|The toy model fits @ tokens in total. Keep the remaining space nonnegative.
over 24 32|Measure truncation|input tokens|discarded tokens|A context retains at most @ tokens. Report the excess so the caller can warn the user.
ceil 10 16|Plan non-overlapping chunks|tokens|chunks|Store at most @ tokens in one chunk. An empty document needs no chunk.
cap 5 8|Limit retrieved passages|matching passages|passages supplied|Keep at most the top @ matches. Never invent passages to fill unused places.
plus 9 13|Include fixed instructions|request tokens|total prompt tokens|The reusable instructions contribute @ tokens once, regardless of request size.
scale 4 6|Budget repeated evaluations|prompts|model calls|Send each prompt to @ independent runs. Account for every call, including disagreements.`)
pack('release','Delivery and deployment planning',`
ceil 3 5|Batch a rolling update|instances|waves|Replace up to @ instances in a wave. Include the final partial wave.
left 12 18|Track serving capacity|offline instances|available instances|The practice cluster starts with @ ready instances. Clamp the displayed result to zero.
step 5 8|Decide when to pause|failed checks|pause flag|Pause when at least @ checks fail. Return 1 for pause and 0 for continue.
scale 7 9|Calculate a serial build budget|sequential packages|minutes|Each package needs @ minutes with no parallel work. Do not add queue time.
over 4 6|Rotate build artifacts|stored versions|eligible for removal|Protect the latest @ versions. Count older candidates without deleting any files.
plus 10 20|Include a review delay|test duration in minutes|lead time in minutes|The simulated release always waits @ minutes for approval after tests finish.`)
pack('play','Game systems and balancing',`
scale 5 8|Award collectible points|items collected|points|Each collectible awards @ points once. Repeated collision events have already been removed.
left 12 20|Deplete stamina|energy spent|remaining energy|The player starts with @ energy. The gauge must stop at zero.
step 7 12|Unlock a gate|keys collected|open flag|The gate opens at @ keys. Return 1 when open and 0 otherwise.
floor 5 8|Grant a level bonus|coins|bonus levels|Each complete group of @ coins grants a level. Coins from an incomplete group carry forward.
rem 6 8|Loop a sprite animation|elapsed frames|frame index|There are @ frames starting at index zero. Wrap back to the first after the last.
cap 30 45|Limit a movement step|requested distance|distance moved|The target is @ units away. Prevent a step from passing it.`)
pack('scene','Geometry and render budgets',`
scale 3 6|Count mesh indices|faces|indices|The chosen mesh stores @ index entries per face. This counts references, not unique vertices.
plus 2 4|Include fixed scene objects|generated props|total objects|The base scene already contains @ objects. Count them once even if no props are generated.
ceil 4 6|Pack an atlas|sprites|rows|A texture atlas holds @ equal-size sprites per row. A partial row uses space.
floor 8 12|Fit repeated props|usable length|whole props|Each prop occupies @ units including spacing. Only place full objects.
rem 5 9|Cycle a material palette|instance number from zero|material index|Choose among @ materials in a repeating sequence. The first index is zero.
over 60 80|Measure a rendering overrun|frame cost units|excess cost|The model allows @ cost units per frame. Quantify the excess before simplifying the scene.`)
pack('logic','Representation and boundaries',`
rem 2 4|Read the low part of a counter|counter value|cyclic value|The low counter wraps every @ ticks. Start at zero and inspect the part left over.
floor 8 16|Locate a storage block|zero-based position|block index|Group successive positions into blocks of @ entries numbered from zero.
plus 5 9|Translate a local address|offset|absolute position|The first local position is zero. The containing region begins at @ in the outer sequence.
step 8 16|Detect an invalid index|requested index|invalid flag|The collection has @ items starting at zero. Report 1 for an invalid index and 0 otherwise.
ceil 8 12|Reserve whole blocks|entries required|blocks|Each allocated block holds @ entries. Count any nonempty partial block.
cap 31 63|Saturate a counter|incremented value|stored count|Store at most @. Saturating keeps the maximum instead of wrapping around.`)
pack('cost','Resource allocation and trade-offs',`
scale 6 9|Price metered usage|units used|credits charged|Every unit costs @ credits. A fixed monthly fee is calculated separately.
plus 20 35|Include a fixed charge|usage charge|invoice total|Add @ credits once for the service period, even if there was no usage.
over 12 18|Apply a free allowance|requests|billable requests|The first @ requests are free. Only additional requests are billable.
cap 30 45|Enforce a credit limit|requested credits|approved amount|Approve up to @ credits per request. Smaller requests are left unchanged.
left 50 75|Track a spending balance|credits used|available credits|The budget starts at @ credits. Show no negative balance even after an overspend.
floor 6 10|Choose affordable capacity|available credits|full service units|One service unit costs @ credits. Unused credits stay in the account.`)

pack('bus','Reading and validating telemetry',`
sentinel 255 127|Distinguish a missing sample from zero|raw reading|decoded reading|In this fictional device map only @ marks missing data. Translate that one code to −1. Zero is a valid reading.
sum 4 6|Validate a fixed reply length|received bytes|complete flag|Expect exactly @ bytes. Return 1 only for that length. Both shorter and longer replies give 0.
round 2 4|Align a register buffer|requested bytes|reserved bytes|Reserve space in multiples of @ bytes. Round up only when part of a word is needed.
mirror 16 32|Map a countdown register|ticks elapsed|ticks remaining|This simulated timer counts down from one below @ to zero, then restarts with the same period.
window 30 20|Convert signed device counts|encoded value|signed value|In this toy encoding, zero is stored at @. Subtract the bias. Values below it represent negative readings.
burst 3 5|Frame a stream of readings|individual readings|transmitted units|Pack up to @ readings per frame. Add one header unit to each nonempty frame. Count the headers and readings together.`)
pack('timing','Time, deadlines and scheduling',`
every 5 8|Schedule a periodic task|elapsed ticks|run flag|Trigger on every positive multiple of @ ticks. Zero is setup time. Return 1 for run and 0 otherwise.
round 4 6|Choose an aligned deadline|requested tick|scheduled tick|The scheduler only wakes on multiples of @. Use the first allowed tick at or after the request, including tick zero.
window 12 18|Compute slack and lateness|finish tick|signed lateness|Subtract the deadline of @ ticks from the finish tick. A negative result means the job was early.
mirror 6 10|Display the phase of a timer|elapsed ticks|ticks on display|The repeating timer has @ states. Start at the highest index and count down to zero before wrapping.
burst 8 12|Add maintenance time|jobs|elapsed work units|Each job takes one unit. Each block of at most @ jobs needs one extra unit for preparation, even the first.
pad 4 5|Wait for the next slot|current tick|ticks to wait|Slots begin on multiples of @ ticks. If a slot begins now, return zero.`)
pack('testing','Contracts and edge cases',`
sum 6 8|Check exact cardinality|actual fields|valid flag|The parser needs exactly @ fields. Return 1 for an accepted record and 0 otherwise.
sentinel 99 77|Protect a missing-value marker|raw score|reported score|Only the marker @ means missing. Convert it to −1 without discarding a valid score of zero.
every 4 7|Audit every nth transaction|transaction number|audit flag|Return 1 for a positive multiple of @ and 0 otherwise. Transaction zero is a placeholder.
window 10 12|Measure a signed error|observed result|signed difference|The known outcome is @. Keep the direction of the error by subtracting the expected value from the observation.
round 5 10|Test billing precision|measured usage|billed usage|Bill in blocks of @ units. Round up to a multiple of the block size and keep zero at zero.
pad 6 9|Complete a fixture set|available test records|extra fixtures|Tests run in sets of @. Report the minimum additions needed to make every set complete.`)
pack('memory','Storage, alignment and wraparound',`
round 8 16|Round an allocation up|requested bytes|aligned size|Allocate a multiple of @ bytes. Preserve a request that is already aligned.
pad 4 8|Calculate padding only|payload length|extra bytes|Frames start on multiples of @ bytes. Count just the extra space at the end, with zero for a perfect fit.
burst 6 10|Include block metadata|payload entries|total storage slots|Each block contains up to @ entries plus one metadata slot. No empty blocks are allocated.
sentinel 31 63|Decode a reserved handle|handle number|decoded handle|Only @ means absent. Map it to −1 while preserving valid handle zero.
mirror 5 9|Traverse a ring backwards|step number|slot index|Walk backwards through @ slots, starting on the last slot. Wrap after reaching zero.
every 8 12|Mark page boundaries|byte position|boundary flag|Return 1 for the start of each new page of @ bytes after the first page. All other positions give 0.`)
pack('routing','Routing and network capacity',`
ceil 8 12|Allocate address pools|devices|pools|Each simulated pool has @ usable addresses. Reserve enough pools for every device.
rem 3 5|Distribute connection attempts|attempt index|worker index|Rotate across @ workers. Both attempts and worker numbers begin at zero.
burst 15 25|Estimate transport overhead|application units|total units|Each packet holds up to @ application units and adds one header unit. Count data and headers together.
over 30 50|Measure excess latency|round-trip ticks|delay above target|The service aims for at most @ ticks. Report only the excess over that allowance.
step 10 20|Expire an inactive session|idle intervals|expiry flag|A session expires after @ idle intervals, including the boundary. Use 1 for expired and 0 for active.
sum 4 6|Check an expected hop count|observed hops|match flag|The practice route has exactly @ hops. Use 1 if the path length matches and 0 if it changed.`)
pack('retrieval','Retrieval and knowledge bases',`
ceil 12 18|Split an article|sentences|nonempty chunks|Keep at most @ complete sentences in each non-overlapping chunk. Preserve the final short chunk.
burst 6 8|Budget source labels|sentences|indexed units|Store one source label with every nonempty group of up to @ sentences. Each sentence and each label costs one unit.
step 14 21|Retire a document|age in days|review flag|Review documents aged @ days or more. A 1 requests review and 0 keeps the current record.
cap 4 7|Cap candidates before ranking|eligible items|ranked candidates|The local ranking stage accepts up to @ eligible documents. Keep fewer if the search returned fewer.
left 40 60|Budget citation space|answer units|space left|At most @ units fit in the display. Count the space left for citations without going below zero.
sum 2 3|Verify source coverage|different sources|coverage flag|An evaluation fixture is constructed with exactly @ expected sources. Return 1 when the count matches, 0 otherwise. Identity is checked separately.`)
pack('tables','Reports and reconciliation',`
sentinel 999 888|Normalise legacy missing values|raw value|normalised value|In this import, @ represents an absent reading. Replace only that marker with −1.
window 40 25|Reconcile a control total|reported total|discrepancy|The independent ledger records @ units. Return reported minus ledger, keeping negative discrepancies.
sum 7 12|Detect an incomplete period|distinct observations|match flag|A complete period contains exactly @ different observations. Use 1 for an exact match and 0 otherwise.
floor 5 8|Group rows into fixed bands|value|band number|Start at zero. Give each range of @ consecutive values the same zero-based band number.
scale 10 25|Recover stored precision|stored amount|smallest units|The original table stores amounts in blocks of @ smallest units. Convert to a common scale before summing.
pad 3 4|Fill a report matrix|record count|empty cells|The table has @ columns. Leave the smallest number of cells empty in the final row. An empty report uses no rows.`)
pack('animation','Animation and motion planning',`
mirror 6 10|Reverse a looping sequence|elapsed steps|frame index|Play @ frames backwards in a loop. Start at the highest zero-based index.
every 4 7|Emit a timed effect|elapsed ticks|pulse flag|After tick zero, emit a pulse at positive multiples of @ ticks. Return 1 for a pulse and 0 otherwise.
window 60 45|Synchronise a cue|actual frame|timing error|The cue belongs on frame @. Return a negative value when early and a positive value when late.
round 3 5|Snap an endpoint|requested frame|keyframe|A keyframe is allowed every @ frames starting at zero. Choose the first allowed frame at or after the request.
scale 6 8|Convert grid coordinates|column from zero|horizontal pixels|A tile is @ pixels wide. Locate the left edge relative to the start of the row.
left 24 36|Fade a highlight|elapsed ticks|remaining brightness|Start at @ brightness units and fade by one each tick until reaching zero.`)

