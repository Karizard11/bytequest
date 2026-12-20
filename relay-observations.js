import {rows} from "./series-lab"

// Field projects use the first run. Web projects begin the selector with
// the index of the scenario. For games, frame zero follows the first move.
const observations={
ds:rows(`popped.1~Push 2, 2, 2, 7, 9 and 0 onto a stack. Which value leaves on the second pop?~9~0~2~The last arrival leaves first. Removing zero exposes nine.
waiting.0~Start a queue with [2, 2, 2, 7, 9, 0]. After two departures, which value is next?~2~7~9~One copy of the repeated front value remains.
parent.1~The directory stack is src, img, icons. After going up once, what is the final component?~img~icons~src~Drop the last component and keep the earlier ones.
reversed_middle.1~Keep the ends of [2, 2, 2, 7, 9, 0] fixed and reverse the middle. Which value moves to index one?~9~0~7~The penultimate entry starts the reversed slice.
write_index~A three-slot ring buffer starts at index zero. Which index receives the next write after six insertions?~0~2~3~Every third insertion takes the cursor back to its start.
first_count~The input is [2, 2, 2, 7, 9, 0]. How often does its first value occur?~3~2~1~Count occurrences of the first key, including the first one.
encoded.0.1~Encode [2, 2, 2, 7, 9, 0] as consecutive runs. What length goes beside the first value?~3~2~4~Stop the first run as soon as the first seven appears.
first_free~Slots 0 through 9 are available. The occupied list is [2, 2, 2, 7, 9, 0]. What is the smallest free index?~1~0~3~Repeated entries occupy the same slot. Zero is already occupied.
edge_count~B points to A, C points to B, and A and D have no outgoing links. How many directed edges are there in the full graph?~2~0~4~Sum all adjacency lengths, including those outside the traversal from A.
isolated.0~The graph has vertices A, B, C, D. Only A–B and B–C are linked. Which vertex has degree zero?~D~A~C~An isolated vertex has no incident edge.`),
algo:rows(`at_or_above~A sorted list is [1, 5]. Searching for zero finds no exact match. How many elements are at least the target?~2~0~1~The insertion point is the beginning. Count the entire suffix.
first_max_index~Consecutive pair sums are [4, 4, 9, 16, 9]. At which zero-based index does the largest sum first occur?~3~4~2~Report the starting index of the winning pair.
reached~A has no outgoing edges. B points to A and C points to B. How many vertices does a directed search from A reach, including A?~1~3~0~The search cannot follow incoming edges backwards.
nearest_distance~All spots in [1, 1, 1] are occupied. Which sentinel does the distance search return when its minimum has default −1?~-1~0~3~An empty candidate list invokes the default. A zero distance would mean an open spot here.
swaps~Scan [2, 2, 2, 7, 9, 0] once from left to right. How many adjacent swaps happen when only strictly descending pairs swap?~1~5~0~Only the final pair is descending on that pass.
merged_length~Merge [1] and [1, 1, 8] while retaining repeats. What is the length before deduplication?~4~2~3~The merged sequence includes every entry from both inputs.
first_peak_index~For [2, 2, 2, 7, 9, 0], which zero-based index holds the first maximum?~4~5~9~Return the position of nine instead of its value.
pair_count~From [3, 4, 7], how many pairs of distinct entries sum to exactly six?~0~1~2~The two lightest distinct entries already exceed the limit.
common_multiple~Two identical cycles of nine ticks begin together. After how many positive ticks do they first coincide?~9~18~81~Every completion is shared when the periods are equal.
best_gain~Prices are [2, 2, 8, 1, 10]. What is the best gain with one buy followed by one sale?~9~8~10~The late low of one occurs before the final price of ten.`),
data:rows(`recorded~Six rows have values 12, missing, 5, 3, 4 and 9. How many rows have a recorded measurement?~5~6~4~Only the blank value drops out of the count.
filtered_mean~The readings are 12, 5, 3, 4 and 9. Keep values at most twice the median of five. What is their mean?~5.25~6.6~4~The twelve is excluded. The four remaining readings sum to twenty-one.
mean~A column contains 12, missing, 5, 3, 4 and 9. What is the observed mean?~6.6~5.5~5~Divide the observed sum of 33 by five. Missing data contributes no observation.
site_means.0~Site A recorded 12, missing and 4. What mean should the first site display?~8~5.33~16~Count only the two nonmissing measurements in the denominator.
filled_total~The five observed readings sum to 33 and their median is 5. One value is missing. What total follows median imputation?~38~33~39.6~Add one replacement equal to the observed median.
distinct.0~Sort distinct readings [12, 5, 3, 4, 9] in ascending order. Which one comes first?~3~12~5~Numerical order places the smallest value first.
largest_rise~After dropping gaps the sequence is [12, 5, 3, 4, 9]. What is the largest positive step?~5~7~9~The largest fall does not count. The last rise goes from four to nine.
rolling_sums.1~The observed values are [12, 5, 3, 4, 9]. What is the second complete rolling sum over three readings?~12~20~16~Slide the first window forward by one. Its new entries are five, three and four.
bias~Forecast-minus-observation errors are −1, −1, −1, 2 and −1. What is the signed mean bias?~-0.4~1.2~0.4~Preserve the signs. The total error is negative two across five readings.
decision~Five of six rows are measured. Publication requires coverage of at least 90% and MAE at most two. With MAE 1.2, which decision is recorded?~review~publish~delete~The error target passes but coverage is below the required fraction.`),
science:rows(`means.1~The second column contains 8, 6, 2, 1 and 0. What is its mean?~3.4~3~4.25~Keep the zero. The column sums to seventeen across five rows.
calibrated.4~Calibration doubles each value and subtracts one. What happens to the last reading of zero?~-1~0~1~The offset is applied even when the raw value is zero.
changes.1~Values begin 8, 6, 2. What is the second successive difference, later minus earlier?~-4~4~-2~The second pair starts at six and ends at two.
peak_hour~Hours [0, 1, 3, 5, 6] have readings [8, 6, 2, 1, 0]. Which hour has the maximum?~0~8~6~Use the index of the largest reading to select its time.
adjustment~Clip [8, 6, 2, 1, 0] into the interval 1 through 6. What is the new sum minus the old sum?~-1~-2~1~The upper clip removes two and the lower clip adds one.
centered.0~The first observation is 8 and the mean is 3.4. Which value starts the centered series?~4.6~11.4~3.4~Subtract the column mean from each raw observation.
at_hour_two~Hour one reads 6 and hour three reads 2. What value does linear interpolation assign to hour two?~4~6~2~The missing hour lies halfway across the interval.
residuals.0~The first reading is 8 and the fitted value is 7.323. What is observed minus fitted to two decimal places?~0.68~-0.68~0.67~Subtract first and round the difference, keeping its sign.
cumulative_litres.1~The first two intervals contribute 7 and 8 litres. What cumulative volume is recorded after the second interval?~15~8~7~The second cumulative value includes both intervals.
difference_kwh~A held-value estimate gives 25 kWh. Trapezoids give 18.5 kWh. What is trapezoidal energy minus held energy?~-6.5~6.5~43.5~The decreasing readings make the held estimate larger.`),
ml:rows(`boundary_features.1~Training features end at 7. The monitoring window begins [8, 9, 10]. What is the first feature after the split?~8~7~10~The boundary pair spans the final training row and the first later row.
predictions.0~Training targets are 2, 3, 2, 6, 8 and 9. What first prediction does the training-mean baseline make?~5~9~6~A mean baseline averages the six training targets before seeing future labels.
scaled_features.0~The training mean is 4.5 and scale is 1.707825. What is the standardized value of 8 to two decimals?~2.05~3.5~4.68~Subtract the training mean before dividing by the training scale.
errors.0~A prediction is 10.4 and the observed value is 9. What signed error is prediction minus actual?~1.4~-1.4~10.4~A value above the target yields a positive error.
winner~The baseline MAE is 6.33 and the linear model MAE is 1.62. Which model wins on lower error?~linear~baseline~tie~Compare the same error measure on the same later rows.
actual_alerts.1~An alert fires at 10 or higher. For targets [9, 10, 15], does the second target trigger an alert?~True~False~Missing~The threshold is inclusive.
worst_error~Signed errors are 1.400, 1.943 and −1.514. What is the largest absolute error to two decimals?~1.94~1.51~-1.51~Compare the magnitudes before rounding.
training_means.1~The second training fold contains targets 2, 3, 2 and 6. What is its mean before validation?~3.25~5~2.5~Use only these four earlier rows. They total thirteen.
change~The first absolute error is 1.4. Later errors average 1.72857. What is later MAE minus first error to two decimals?~0.33~-0.33~1.73~The positive difference indicates an increase in error.
forecasts.0~A line has slope 1.542857 and intercept −1.942857. What does it predict for input 8, rounded to two decimals?~10.4~12.34~14.29~Multiply by the feature, then add the signed intercept.`),
solar:rows(`zenith_cosine~The solar zenith is 60.348°. What is its cosine to two decimals when rounded from 0.49473?~0.49~0.5~0.87~The third decimal is four. Round once from the original value.
utc_hour~Local time is 16:00 at UTC+2. What hour goes into the UTC field?~14~16~18~Subtract the eastward offset to return to UTC.
horizontal_direct~Direct normal irradiance is 889.9298 W/m² and the zenith cosine is 0.49472975. What is their horizontal component to two decimals?~440.27~889.93~449.66~Project the beam by multiplying normal irradiance by the zenith cosine.
projection~The incidence angle has cosine 0.693095. What fraction of the direct beam projects onto the tilted surface to two decimals?~0.69~0.31~0.49~Use the incidence cosine for the tilted plane. The zenith cosine describes a horizontal plane.
reflected~The model multiplies ground irradiance 600 by reflectivity 0.2 and view factor 0.017037. What reflected value results to two decimals?~2.04~10.22~120~Only the reflected share visible to the panel contributes.
diffuse~The sky term is 98.2963 and the ground term is 2.04445. What is total diffuse irradiance to two decimals?~100.34~96.25~98.3~Sum both contributions before rounding.
rise~Ambient air is 24 °C and the module reaches 30.463 °C. What rise above ambient is reported to two decimals?~6.46~30.46~-6.46~Subtract ambient temperature from module temperature.
reference_watts~A 500 W module sees 250 W/m² at reference temperature. Scale linearly relative to 1000 W/m². How many watts result?~125~250~500~The irradiance is one quarter of the reference.
clipped_watts~Converted power is 117.38 W and the inverter limit is above this value. How many watts are lost to clipping?~0~117.38~125~Only output above the cap is lost.
interval_wh~Power holds at 117.3776 W for half an hour. What interval energy is reported in Wh to two decimals?~58.69~117.38~234.76~Convert duration to hours before multiplying by power.`),
i2c:rows(`clocks~In this virtual transfer, one address byte and four data bytes each need nine clocks including acknowledgement. How many clocks are counted?~45~36~40~Include the acknowledgement clock for the address as well as each data byte.
address_bytes.1~Address 17 is shifted left one bit. What is the resulting decimal address byte with its read bit set?~35~34~17~Double the seven-bit address and add the low read bit.
little_endian~Two bytes arrive as [128, 0] with the low byte first. Which unsigned word do they represent?~128~32768~0~The first byte has weight one and the second has weight 256.
present.length~The first virtual address returns None and a retry at the correct address returns 128. How many present values are kept?~1~2~0~A failed read is absent. Keep the successful result.
address_sum~Only address 17 replies during a scan of 16, 17 and 18. What is the sum of responding addresses?~17~34~51~Sum only addresses that acknowledged the scan.
scaled_word~The high byte is 255 and the low byte is 244. Compute high + low / 256 to two decimals.~255.95~255.24~256~The low byte contributes a fraction smaller than one.
celsius~The signed 16-bit word 0x8000 has value −32768. At 256 counts per degree, what Celsius reading results?~-128~128~-32768~Apply the signed conversion before dividing by the scale.
write_byte~The winning virtual address is 17. Which decimal byte requests a write?~34~35~17~A write leaves the low direction bit clear.
high_indices.length~Values 255, 244 and 128 arrive. How many positions meet the inclusive threshold of 128?~3~2~1~Include the boundary value in the high readings.
humidity_invalid~Humidity is flagged only for a raw byte above 200. Does reading 128 set the flag?~False~True~No reading~The byte was received and is below the rejection threshold.`),
rs485:rows(`margin~The simulated inputs are 120 and 120 mV. What is the absolute voltage difference minus a required margin of 200 mV?~-200~0~200~Equal inputs provide no differential voltage. Subtract the full requirement.
terminated.1~The simulated cable follows IDs 3, 9, 8, 7 in order. Which ID is at its far end?~7~9~8~Use physical order along the line. The largest ID is irrelevant.
spans.1~Stations sit at 5, 9, 25 and 27 metres. What is the second span in metres?~16~20~4~The second span starts at nine and ends at twenty-five.
first_gap~The bus is reserved from 3 to 6 and from 10 to 14 ms. How long is the gap between windows?~4~7~8~Subtract the first end from the second start.
remaining~A trial starts at 7 ms and runs for 2 ms. The next reservation begins at 10 ms. How much idle time remains in ms?~1~2~3~The trial ends at nine. Only the remaining interval before ten is idle.
duration_ms~The frame contains 110 bits sent at 38400 bits per second. What is its duration in ms to two decimals?~2.86~0.29~28.65~Divide bits by the rate, then multiply seconds by one thousand.
late_ms~The observed idle gap is 4 ms and the allowed interval is 3 ms. How late is the poll in ms?~1~4~0~Only the portion beyond the allowed interval counts.
success_start~The first reservation begins at 3 ms. A two-millisecond attempt starts at time zero. What is the start of the first successful send?~0~3~15~The first attempt finishes before the channel is occupied.
busy_fraction~The bus is busy from 3 to 6 and 10 to 14 ms during a 14 ms observation. Which fraction was busy?~0.5~0.25~1~Add both occupied durations, then divide by the observation length.
poll_start~The first reservation ends at 6 and the next starts at 10. Use the earliest gap of at least 3 ms. When does the poll start?~6~10~14~The four-millisecond gap is long enough to start immediately.`),
modbus:rows(`count~A read requests two 16-bit words and receives four data bytes. How many register values are decoded?~2~4~8~Each register uses a pair of bytes.
data_bytes.3~The reply contains words 0 and 650 in high-byte-first order. What is the last data byte in decimal?~138~2~650~The second word is twice 256 plus the low byte.
kilowatts~The meter indicates nonzero voltage and zero current. What power in kW follows from multiplying voltage by current?~0~2.4~240~A zero current makes this product zero.
length~A response contains three header bytes, three two-byte words and two trailing check bytes. What is the full byte count?~11~9~6~Both framing and the six payload bytes occupy space.
first_word~The first pair of data bytes is [9, 96], high byte first. What register value is decoded?~2400~105~24585~Multiply the high byte by 256, then add the low byte.
excess~The successful reply indicates zero amps. What excess is reported above five amps when negative values are floored at zero?~0~-5~5~A shortfall does not count as an excess.
remaining_percent~The simulated charge register reads zero percent. How much capacity remains to be filled, as a percentage?~100~0~1~Take the complement on the zero-to-one-hundred scale.
missing_kwh~A simulated 4 kWh store is at zero percent. How many kWh are missing from full capacity?~4~0~100~Subtract stored energy from rated energy in the same units.
label~The charge reading is zero. The report marks values below 20 as low and above 90 as high. Which label appears?~low~normal~high~The first threshold applies before the normal fallback.
net_watts~Generated power is 650 W and reported consumption is zero. What is generation minus consumption in watts?~650~0~-650~Use the generation reading as the starting quantity.`),
netplus:rows(`mask~An IPv4 network uses a /26 prefix. Which dotted-decimal mask has the first two bits of the last octet set?~255.255.255.192~255.255.255.128~255.255.255.224~The two highest bits in that octet contribute 128 and 64.
last_host~A subnet spans 172.16.3.0 through 172.16.3.63. Which address is the last ordinary host?~172.16.3.62~172.16.3.63~172.16.3.61~The final address is reserved for broadcast.
second_subnet~Split 172.16.3.0/26 into two equal subnets. Which is the second one?~172.16.3.32/27~172.16.3.16/27~172.16.3.64/27~One extra prefix bit halves the address count, so the next block begins after 32 addresses.
usable_peer~A /26 starts at 172.16.3.0. Can its broadcast address 172.16.3.63 be assigned as an ordinary peer?~False~True~Only in the second half~Being inside the block does not make the broadcast address a usable host.
failure_fraction~Both of two connectivity checks fail. What fraction of attempts failed?~1~2~0.5~Divide the number of failures by the number of attempts.
unallocated~A /26 supplies 62 ordinary host addresses. Two are allocated. How many remain free?~60~62~64~Start with usable addresses and subtract the existing allocations.
passed~The lab needs zero failed checks and positive latency up to 20 ms. Two checks failed and latency is recorded as zero. Does it pass?~False~True~Only on latency~Both conditions fail. A missing response is not a fast reply.
network_address~For the subnet 172.16.3.0/26, is 172.16.3.63 the network address?~False~True~Depends on latency~The network address is the first address. The last is broadcast.
ticket~Every recorded check has failed. Which ticket class fits a complete loss of service?~outage~degraded~healthy~Here the distinction is between some checks failing and all of them failing.
failed_checks~There were two attempted checks and no successes. How many failed checks should the report retain?~2~0~1~Subtract successful checks from the number attempted.`),
arch:rows(`3.1~Three tickets cost five each. The proposal removes membership and its two-credit reduction. What is the preview price?~15~13~17~Apply the proposed false flag before pricing. The original membership remains unchanged.
3.1~A paid booking has boarding and cancellation enabled. The proposal disables boarding. Which state follows cancellation in the preview?~void~used~paid~Without boarding the ticket stays eligible for cancellation.
1.1~A shipment costs ten with the existing destination fee. A proposal enables fast delivery for eight more. What is the preview cost?~18~10~8~The proposed shipping speed changes only the surcharge.
1.1~Jo needs three seats and two are free. A proposal sets paid to false. How many seats may a policy requiring payment grant?~0~2~3~Payment is still required after the capacity calculation.
1.1~The current display is JO. A proposal replaces the name with spaces. What does trimming and applying the GUEST fallback display?~GUEST~JO~Spaces~A present blank replacement clears the previous name.
1.1.length~A schedule contains [10, 2, 10, −1]. The proposed times are an empty list. How many entries survive normalization in the preview?~0~2~4~The supplied list replaces all earlier times before the policy runs.
1.0.0~The original rows are an empty line, #old and “ A ”. A preview clears all rows. What is the first original result after trimming, filtering and lowercasing?~a~A~#old~A preview must preserve the original record. Ignore the comment and blank line.
2.1~A proposal changes the rate to 60%. Without manager approval the limit is 20%, followed by a global cap of 50%. Which percentage survives?~20~50~60~The global ceiling cannot raise the stricter earlier result.
1.1~No seats are initially free. A proposal changes returns to eight while three bookings stay in place. What is the new free count?~5~0~8~Replace the returns count and subtract the unchanged bookings.
1.1.0~Candidates are [1, 0, 1, 4, 3, 6, 7]. The proposed sent list contains 1 through 4. Which positive unsent award comes first?~6~1~7~Skip every already-sent value and keep the remaining order.`),
solid:rows(`3.1~A price of 13 has a sale that halves it and rounds down. The proposal disables the membership reduction. What sale price results?~6~5~7~The proposed price is halved without first subtracting the membership discount.
2.1~The original invoice uses Li and EUR. The preview replaces the name with spaces. With Anonymous as the fallback, which invoice text appears?~Anonymous EUR~Li EUR~Anonymous USD~Only the name changes. The currency is inherited.
2.1~A proposal requests 4.5 units when only two are stocked. With a stock cap, how many whole units can dispatch?~2~4~0~Inventory still limits the proposed order.
1.1~The minimum delivery fee is five, fast delivery adds six and the subscription saves two. What does a subscriber pay at zero km after enabling fast delivery?~9~3~11~Apply the minimum, add the fast fee and retain the subscriber saving.
1.1.length~Rules are blank, A, a, b and c. The limit rises to three. How many nonempty distinct lowercased rules remain after applying the new limit?~3~2~4~The duplicate A and a become one entry. Three distinct rules fit.
2.1~A value is missing and falls back to zero. The proposal supplies 9 and no other adjustments apply. What does the second calculation return?~9~0~18~Resolve the fallback again using the proposed data.
1.1.0~Items are z, a, d and c. A proposal hides a and d. Which output label comes first after filtering and sorting?~Item c~Item a~Item z~The two visible items sort into c then z.
1.1.length~Channels are sms, mail, mail and push. SMS lacks consent. A proposal restores push. How many distinct channels can send?~2~1~3~Mail appears once after deduplication, and push becomes available.
1.1.length~Keys are a, a, blank and b. The proposed completed list is a, b and c. How many valid keys still need work?~0~1~2~Every nonempty key is already complete.
1.1~The proposal changes points to four. Add three and double for an active streak. What is granted under a cap of 25?~14~11~8~Apply the bonus before the multiplier. The cap is not reached.`),
patterns:rows(`1.1~Two bulk units cost two each. A proposed fast service adds four. What total does the new strategy return?~8~4~10~Keep the bulk rate when applying the service fee.
1.1.2~History is [1, 2, 3, 4]. The proposed event is 9 instead of 5. Keep the last three entries after appending. Which entry is last?~9~5~4~Only the proposed event is appended to the preview history.
2.1~A paid order for two has one unit in stock. The preview marks the order as already sent. How many units should dispatch now?~0~1~2~The sent flag prevents a repeated dispatch.
1.1~The dark theme selects night. A preview enables contrast and the policy prefixes hc- to the selected theme. Which result appears?~hc-night~night~hc-sand~Apply contrast after selecting the dark theme.
1.1.0~IDs are missing, 2, 3, 3, 5 and 7. The proposed cache contains 0, 2 and 3. What is the first valid uncached ID?~5~3~7~Filter both copies of three before taking the next result.
1.1.length~A preview replaces a nested node tree with an empty root list. How many leaves reach the output?~0~2~1~Traverse the replacement tree. There are no old children attached.
4.1~The cost is eight and the fee is two. Refunds stop after day 30. A proposal moves the request from day 31 to day 30. What is refundable?~6~0~8~Day 30 is still eligible and the fee remains deducted.
1.1.1~Navigation history is A, B, C. A proposal changes the next screen from Map to Log. What is last after pushing it and keeping two screens?~Log~Map~C~The preview appends its own next destination to the existing history.
1.1~There is no stock. A proposal grants a manager override at the end of the eligibility check. Is the preview eligible?~True~False~No decision~The final override can accept the preview even when a previous check failed.
1.1.2~Filter [1, 2, 2, 4, 5] at a limit of four, then append the proposed 8, deduplicate and keep the last three. What ends the result?~8~4~3~The filter ran before appending, so the new entry is outside its scope.`),
systems:rows(`7.expanded.waves~Three requests arrive and one is cached. After expansion two workers run in parallel. How many waves handle the misses?~1~2~3~Both misses fit into the same wave.
7.expanded.cost~The expanded service has one worker at four credits, two queue slots at one each and a cache hit at two. What is the total cost?~8~6~10~Include the reservation cost of both queue slots.
7.expanded.waiting~There are two cache misses and one worker. The expanded queue has two places. How many requests wait while the worker handles the first?~1~2~0~One miss starts immediately and one waits.
7.expanded.rate~Two workers each complete a request in 12 ms. Round down each worker’s requests per second before summing. What is the combined rate?~166~83~167~One worker completes 83 whole requests per second. Add the two integer rates.
7.expanded.last~Two accepted misses take 12 ms each. One worker handles both with queue space for the second. At what time in ms does the last finish?~24~12~36~The queue admits a second job but does not provide another worker.
7.expanded.shard~Distribute two misses evenly over two workers. What whole-number load reaches the busiest shard?~1~2~0~Each worker receives one miss.
7.expanded.outage~Two misses arrive after expansion to two workers. One worker fails and there is no queue. How many misses lose service?~1~2~0~Only one worker remains to serve the two misses.
7.expanded.attempts~There are three original requests. Expansion removes all failures and each failure would cause one retry. How many attempts remain?~3~4~2~The original requests remain. No retry is needed.
7.expanded.limit~Two requests are admitted. The rate limit is two per worker and there is one worker. How many pass this limit?~2~1~0~Take the smaller of the accepted count and the limit. Equality fits.
7.expanded.p95~Two workers start two misses together and both finish in 12 ms. What p95 in ms does this batch report?~12~24~6~Equal completion times give the same value at every percentile.`),
ts:rows(`4~The score is three. Deduct three, floor at zero and double. What does the function return?~0~3~6~Apply the deduction before doubling.
4.1~Bo and Jo each score five in that order. Keep scores of at least five and uppercase the names. What is second?~JO~BO~Jo~The boundary includes both entries and the mapping preserves order.
4~The input is the text “ 0 ”, including spaces. Trim and uppercase text, adding paid only to numeric inputs. Which text is returned?~0~paid 0~Empty text~The type of the input is a string even though it contains a digit.
4.1~A score event carries −3 points. A score result stores twice its points in the second position. Which number appears there?~-6~6~-3~Preserve the sign while doubling the score.
4~Find the range of [−4, −1, −4]. What is the maximum minus the minimum?~3~-3~5~Subtracting a negative minimum adds its magnitude.
4.0~A rotation maps [x, y] to [−y, x]. Which first coordinate results from [0, −3]?~3~-3~0~Negate the second input for the first output.
4~The typed input is an empty array. The function returns lengths for arrays and null for unsupported types. What does it return?~0~null~1~An empty array is still a supported array.
4~Join the name P and score −2 with a hyphen. Which string preserves the sign?~P--2~P-2~P2~One hyphen separates the fields and the next is the minus sign.
4.0~Flags z and b are false while a is true. Sort the disabled keys alphabetically. Which one comes first?~b~a~z~Filter by the Boolean value before sorting names.
4.saved~One item costs four cents. A twelve-cent discount is capped at the gross amount. How many cents are saved?~4~12~0~The saving cannot exceed the original charge.`),
game:rows(`4.0.energy~Energy starts at three. The player moves from zero to the charger at one, which sets energy to four after movement cost. What energy remains?~4~3~2~The recharge happens after paying for movement.
4.1.key~The player moves from tile two to the charger at three, then back to two. Tile two grants a key on arrival. Is the key held after the second move?~True~False~Only on the charger~Moving back onto two triggers the key action independently of charging.
4.1.energy~The player has six energy on tile four. Moving left to three teleports them back to four. Charge only on a final position change. How much energy remains?~5~6~4~The final and initial positions match, so the move spends energy without recharging.
4.2.energy~Tile two charges to four. Starting at tile one, move right, left and right. How much energy remains after returning to the charger?~4~3~2~The last step enters tile two from a different final position.
4.1.energy~The player has five energy at the left boundary charger. Another left step costs one but leaves the position unchanged. What is the energy afterwards?~4~5~0~A blocked move still costs energy and cannot trigger a fresh charge.
4.0.open~Moving from tile zero to tile one opens a gate and charges energy. Does the gate remain open after charging?~True~False~Only after leaving~The energy assignment does not undo the tile’s gate effect.
4.0.checkpoint~Tile two is a checkpoint and a charger. After moving from one to two, which checkpoint is saved?~2~1~0~The landing updates the checkpoint before the charge.
4.1.flash~Landing on tile three starts a flash at three. The player leaves for tile two on the next move. Which flash count remains?~2~3~0~A step away decrements the current counter exactly once.
4.3.bumps~From tile four on a board ending at six, move right, left, right and right. How many steps tried to leave the board?~0~1~2~The final position is six. Reaching the boundary is allowed.
4.3.energy~Arriving at tile six recharges to four. A right step against the boundary costs one and stays on six. What is the resulting energy?~3~4~2~The position did not change, so the blocked step cannot recharge again.`),
studio14:rows(`1.length~Two jobs each take four ticks. Return every ID tied for fastest. How many IDs are returned?~2~1~4~Both durations equal the minimum.
2.0~Jobs zero through four log starts in order before awaiting. Job zero is cancelled before logging. Which entry starts the log?~start1~start0~end1~The cancelled job exits early. The first active job logs before yielding.
3.2.0~Jobs have IDs 0, 1, 2 and 3. Remove cancelled job 3 while keeping original IDs. What is the final surviving ID?~2~3~1~Only the last record is filtered out.
1.1~Two serial jobs each take four ticks. What is the second cumulative finish time?~8~4~0~The second job starts when the first finishes.
2~Jobs taking [2, 3, 1, 6, 2] start together. Sum each job’s idle time until the last finishes. How many idle ticks in total?~16~14~6~Five jobs have thirty available ticks in total. They spend fourteen working.
3.1~Durations are [1, 5, 1, 3]. With one job per batch, what is the total duration of the second batch?~5~6~1~Every batch contains exactly one duration here.
1.2~Two jobs of four ticks each go to the least busy of three workers. What is the final clock of worker number three?~0~4~8~The first two idle workers get one job each. The third remains unused.
2~Durations are [2, 3, 1, 6, 2]. Only the job at index three rejects. What is the sum of fulfilled durations?~8~14~6~Remove the six-tick failure and add the remaining durations.
3.length~A reads, A writes, B reads, B writes. How many writes use a stale read?~0~1~2~Each actor reads the current value immediately before its own write.
1.0~Two successful four-tick jobs go to the least busy of three workers. Ties pick the first worker. How much successful work belongs to worker zero?~4~8~0~Worker zero takes the first job. The next job is assigned to a different idle worker.`),
}

export function observation(id,j){
 const row=observations[id]?.[j]
 if(!row)return null
 const [selector,...edge]=row
 return {path:selector.split("."),edge}
}
