import {rows} from "./series-lab"
import traces from "./series-traces.json"

// The three dashboard submissions use inputs 1, 3 and 2. Ask about input 0
// after the code passes. Each row selects a field and optionally a nested
// value, then gives a question, two distractors and a worked explanation.
const readings={
trainai:rows(`1.0~A one-crate trip takes 3 minutes. The model predicts twice the crate count. What is the first signed error?~1~3~Subtract the actual time from the prediction, keeping the negative sign for an underestimate.
1~The training trips take 3, 5 and 7 minutes. Predict their mean for a 9-minute trip. What absolute error goes on the dashboard?~5~2~The training mean is 5. Compare it to the held-out time without putting that time into the mean.
1~Trip counts 1 to 4 take 3, 5, 7 and 9 minutes. What is the largest absolute error for twice the count plus one?~1~9~Each prediction matches its observation, including the last one.
1~Four signed errors are all −1. What mean squared error does the report show?~-1~4~Each square is positive. Divide the sum by the number of observations.
0~For x = 1 and y = 3 the weight is 1. What is the first gradient 2 × (w × x − y) × x?~4~-2~The residual is −2. The derivative doubles it and multiplies by the feature.
0~Start with weight zero. The mean gradient is −35 and the step size is 0.01. What weight follows the first pass?~-0.35~35~Subtracting a negative update moves the weight upwards.
1~Predictions are 2, 4, 6, 8 and actual times are 3, 5, 7, 9. Both use a threshold of at least 6. How many false alerts?~1~2~The two flagged trips also meet the actual threshold.
1~The units measure excess above and shortfall below two crates. With counts 1, 2, 3, 4, how many trips leave both units inactive?~0~2~Only equality makes both distances zero.
0~At slope one with no intercept, 3 and 4 crates take 7 and 9 minutes. What is the mean absolute error?~9~3.5~The absolute errors are 4 and 5. Take their average.
1~A 9-minute test trip has a fitted prediction of 9.71 and a baseline of 5. Does the fitted model strictly beat the baseline?~False~Tie~The fitted estimate misses by less than one minute. The baseline misses by four.`),
llmai:rows(`1~Lowercase “Bay east bay west BAY east”. How many occurrences remain after removing each distinct word’s first occurrence?~6~2~Bay contributes two repeats and east contributes one.
1~A zero-based vocabulary contains bay, east and west. Which ID is still free immediately after these assignments?~2~4~The three existing IDs occupy zero through two.
0~A sequence has six tokens. How many adjacent pairs can you form without wrapping back to the beginning?~6~3~Start a pair at every token except the last. Adjacent pairs overlap.
0~In “bay east bay west bay east”, how many outgoing transitions start at bay, counting repeats?~2~1~Each occurrence of bay has a following token, even when the transition repeats.
1~In “bay east bay west bay east”, how many distinct words have a successor somewhere in the sequence?~2~5~The last east has no successor but the earlier one leads to bay.
0~Slide a window of three words over six tokens, one position at a time. How many complete triples fit?~2~3~The final complete window starts at the fourth token.
0~What dot product appears for vectors [1, 2] and [3, 4]?~10~21~Multiply aligned entries and add the products.
1~Two attention scores tie at zero. With equal softmax weights and values 2 and 8, what is the weighted sum?~0~10~Equal scores give each value half the weight, even when the scores are zero.
1~Bay is followed by east or west. The vocabulary is bay, east and west. How many possible successors of bay are unobserved?~0~2~There is no observed bay-to-bay transition.
1~The sequence “bay east bay west bay east” ends in east. Is east a dead end in the learned transition table?~True~No table entry~An earlier east has bay as its successor. Inspect the whole sequence.`),
ragai:rows(`1~All three records are current. Their public flags are 1, 1 and 0. How many are excluded by the access check?~0~2~Freshness alone does not grant access to the private record.
1.1~Records 0, 1 and 2 say “East ferry at noon”, “West ferry” and “East east bay”. Only the first two are public. What does the public mapping return for key "1"?~East ferry at noon~East east bay~Filtering preserves the original string IDs. The second document keeps its original text.
0~Three documents have 4, 2 and 3 words. Split each separately into two-word chunks and keep a short tail. How many chunks?~4~6~The first document contributes two chunks, the second one and the third two.
0.2~The query is “east ferry”. How many distinct query words overlap with “East east bay” after lowercasing?~2~0~Repeating east cannot add another distinct match.
1~Start with the query “east ferry”. Only ferry has a synonym, boat. Keep original words too. How many distinct terms are searched?~1~2~Expansion adds boat without replacing ferry.
0.1~Records 0, 1 and 2 score 2, 1 and 1. Rank by descending score then ascending ID. Which ID comes second?~2~0~After the highest score, the smaller tied ID goes first.
1~All three documents match. The last is private and the others are current and public. How many matches are excluded?~2~0~Count inaccessible matches separately from records with no matching words.
0.0~For “east ferry”, which ID supports the exact phrase after lowercasing? ID 0 says “East ferry at noon”, 1 says “West ferry” and 2 says “East east bay”.~1~2~The two terms must occur together in query order.
1.0~Retrieval returns IDs 0, 1 and 2. Only 0 and 1 pass the evidence check. Which ID appears first in the rejection log?~0~1~Keep the identifier of each failed candidate, even if it had a retrieval score.
0.ferry~Both eligible documents contain ferry. What is its weight under 1 + ln((eligible + 1) / (matches + 1))?~0~2~The ratio is one. Its logarithm is zero, leaving the offset.`),
agentai:rows(`0.2~The recorded calls are read A, book B and book B. Which action appears at the final position before validation?~read~verify~The action log preserves repeated requests before any booking decision.
1.length~A read is followed by two identical booking requests. How many booking argument pairs are extracted before deduplication?~1~3~The read supplies no booking arguments. Each request still contributes a pair.
0.1.1~A read finishes immediately. Bookings await confirmation. After read A and book B, which state appears next to B?~done~cancelled~Sending the booking request does not confirm it.
1~A read of one item precedes two booking requests for two seats each. Before deduplication, how many seats do valid bookings request?~2~5~Both quantities are valid. A read does not reserve a seat.
0.0~Reading A only fetches data. Booking B changes state. How does this exercise classify the first request?~tool~unknown~This exercise models read-only data as a resource and bookings as tool calls.
1~A read needs no approval and two bookings both carry approval. How many approved booking requests are logged before deduplication?~3~1~Count both approved bookings, excluding the read.
1~The log holds keys A, B, B. Keep the last two entries. How many distinct keys remain?~2~3~Trimming removes A. The two remaining entries share a key.
0.length~There are four credits. Read A costs one and each book B costs two. How many calls complete in the sequence read, book, book?~3~1~One credit remains after the first booking, too little for another.
1~Read A and two approved bookings with the same key arrive. Only the first booking creates a reservation. How many requests create none?~1~0~Count the read and the duplicate booking.
0.2~Read A, book B and book B arrive with enough seats. The first booking succeeded. How should the final call be logged?~book~deny~A previously completed key needs verification to prevent a second reservation.`),
evalai:rows(`1~Four predictions have results correct, wrong, wrong, correct. What is accuracy as a fraction?~2~0.25~Two correct responses divided by four trials give one half.
0~Four examples arrive in order. Hold out the last one. How many belong to development?~4~1~Leave the final observation out of development entirely.
1~The response times are 40, 80, 50 and 10 ms. Only times above 80 are slow. How many breach the limit?~1~2~The slowest response meets the limit exactly.
0~The actual and predicted pairs are (1,1), (0,1), (1,0), (0,0). How many true positives are there?~2~3~Only one row has both a positive prediction and a positive label.
1~Across four trials a candidate gains one correct result and loses one against the baseline. What is its accuracy gain?~0.25~-0.25~The win and loss cancel before division by the trial count.
0.2~The trials are pass, fail, fail, pass. What is the failure streak immediately after the third trial?~1~0~Two adjacent failures have occurred. The next pass resets the count.
0.1~The timings are 40, 80, 50 and 10 ms. Which value is second in ascending order?~80~50~Sort before taking the second observation.
0~Four requests cost 3, 1, 2 and 1 credits. What total should be checked against the budget?~8~4~Sum all charges, including those for incorrect predictions.
1~Two wrong responses take 80 and 50 ms. Only responses above 80 are slow. Was any slow response incorrect?~True~Unknown~No incorrect response exceeds the boundary.
1~Release requires accuracy of at least 0.75, latency at most 100 ms and cost at most 8. The observed values are 0.5, 80 and 7. Should the model ship?~True~Only if cost drops~Every condition must hold. Faster responses cannot offset the accuracy shortfall.`),
studio1:rows(`1~A party of zero asks to board when four seats remain. Does the positive-size rule accept it?~True~No decision~Capacity is sufficient but the lower bound fails.
1~Party sizes are 0, 1, 4 and 5. Each independently sees four free seats. How many get the board decision?~1~3~An exact fit boards. Zero is invalid and five is too many.
0.3~A rejected request must leave the seat count unchanged. A party of five tries an independent four-seat trip. How many seats remain?~-1~0~Only a successful request consumes seats.
0.0~With four seats and party sizes [0, 1, 4, 5], which zero-based index is a positive exact fit?~3~1~The size at index two is four. A strict upper bound would incorrectly reject it.
0.0~The incomplete rule checks only party ≤ seats. What Boolean will the faulty rule return for zero people and four seats?~False~Exception~The missing lower bound allows zero through this test.
0.2.2~For the test row with party 4 and seats 4, what Boolean should a correct test expect?~False~No test~A positive exact fit satisfies both bounds.
1~The bug affects only one-person parties when seats are available. Sizes [0, 1, 4, 5] each see four seats. How many cases are unaffected?~1~2~Only the second row meets both failure conditions.
0.2~Groups of 0, 1 and 4 are checked independently against four seats. What is the running total boarded after these groups?~4~1~The zero contributes nothing. Add the two valid groups across independent trips.
1~Do the tests 0 < p ≤ s and “p ≤ s” agree on every case if zero is tested against four seats?~True~Only for s = 4~The second condition accepts zero. That single counterexample disproves equivalence.
1~The suite checks sizes 0, 1, 4 and 5 against four seats. Does it expose both accepting zero and rejecting an exact fit?~False~Only the zero bug~The first row exposes the lower bound and the third row exposes the upper bound.`),
studio4:rows(`1.party~The CSV header is ref,party. The first data line ends with a comma followed by 2. What text does the first row store under party?~party~3~The header names the key. The first data row supplies its value as text.
0.3~Read the party column 2, 3, 1, 0 before validation. What text appears at index 3?~1~Missing~The last cell is present. Validation has not yet removed the zero.
1~The references are “ A ”, “B”, “A” and “C”. After trimming and uppercasing, how many distinct references remain?~4~2~Both spellings of A reduce to one key. B and C remain distinct.
1~Rows A,2 and B,3 and A,1 and C,0 arrive. Before deduplication, what is the sum of party sizes from 1 to 8?~5~4~The repeated A is still counted. Only the zero is invalid.
0.3~A row has reference C and party text “0”. Which label applies after the reference and decimal checks pass?~parse~ref~Zero parses correctly but falls below the minimum permitted size.
1~Valid pairs are lists containing strings and integers. Does encoding them as JSON and decoding them preserve list equality?~False~Only unique pairs~The arrays retain order, repeated references and integer values.
0.0~The folder has morning.csv, notes.txt and evening.csv. Which filename appears first after CSV filtering and alphabetical sorting?~morning.csv~notes.txt~The text file is excluded. Sort the remaining names before reading.
1~Keep the first valid booking for each key. A,2 and B,3 and A,1 and C,0 arrive. How many passengers remain?~6~4~The later A cannot replace the first one and zero is invalid.
0.0.0~The fourth data record fails validation and the file has one header line. Which one-based file line number is logged?~4~3~The header uses line one. Data record one begins at line two.
1~Two valid A rows, one valid B row and an invalid C row arrive. How many duplicate valid records are skipped?~2~0~Only the second valid A counts as a duplicate.`),
studio5:rows(`1.length~Requests arrive as POST, GET and POST. How many method names fall outside the supported set of GET and POST?~1~3~Both occurrences of POST use an allowed method.
1~POST requests for A ask for two then three seats, with a GET between them. How many valid seats are requested before deduplication?~2~3~Count both submitted quantities. The read adds none.
0.1~A valid write is followed by a GET. The method validator returns 405 for unsupported methods and 400 for malformed writes. What status does the GET receive?~405~400~The read uses a supported method and requires no write validation.
0.A~Storage uses setdefault. Write A with 2 seats, read A and write A with 3 seats. What seat count remains under A?~3~5~The first value remains present, so the later default is ignored.
1.1.1.1~Two writes for A carry 2 then 3 seats. Each statement binds [code, party]. Which quantity is bound in the second write?~2~5~The SQL statement is reused but its argument list comes from the current request.
0.0~An empty store receives a valid POST for A then GET A. What status is logged for this first read?~201~404~The write has made A available. A successful read returns a different status from creation.
1~The current version starts at 1. Requests propose 1, 1, 2 in order. Each match increments the version and a mismatch leaves it alone. How many conflicts occur?~0~2~The first update advances to version two. Only the middle request is stale.
0.A~An edit queue keeps the latest write per key. Two writes set A to 2 then 3, separated by a read. Which value waits in the queue?~2~5~The second write replaces the pending value. The read cannot modify it.
0.2~A POST creates A, a GET reads A and a second POST tries to create A. Which status marks the last request as a conflict?~201~200~The key already exists. The final write cannot create another entry.
1~A first booking for two seats succeeds. A duplicate for three receives 409. How many seats does the reservation total include?~5~3~A rejected write cannot replace the original booking or increase its total.`),
studio8:rows(`0.length~Delays are 0, missing, 12, 4, 4 and 50. How many values remain after removing only missing entries?~4~6~A measured delay of zero belongs in the data.
1.0~The median delay is 4 minutes. Scan 0, 12, 4, 4 and 50 in order. Which delay is first to exceed twice the median?~50~4~The threshold is 8. Preserve input order when collecting the outliers.
1~There is one measured zero and one missing value. All other delays are positive. How many zero-height bars should the observed data contain?~2~0~A missing observation does not produce a measured bar.
1~The minimum delay is 0 and the maximum is 50. What range remains after subtracting the minimum from the maximum?~0~25~With a zero minimum the range equals the maximum.
1.1~The measured delays start with zero and twelve minutes. What is the second label in seconds, including its unit?~12 s~720 min~Multiply minutes by sixty and use the seconds suffix.
0.1~The original delays begin with 0, missing and 12. Keeping one label per trip, which label belongs in the second position?~0 min~12 min~A missing value retains its position and its own label.
1.1~The minimum is 0, median 4 and maximum 50. What is the distance from the median up to the maximum?~4~50~Subtract the median from the upper observation.
1~Group zero has 1 late trip out of 3. Group one has 2 out of 12. Which zero-based group has the higher rate?~1~-1~One third exceeds one sixth even though the second group has a larger count.
1~Trip delays are 0, missing, 12, 4, 4 and 50. What is the peak caption using original trip numbers starting at one?~Trip 5 - 50 min~Trip 3 - 12 min~Keep the missing trip in the numbering even when excluding it from the maximum.
1~With 0, missing, 12, 4, 4 and 50 minutes, count trips of at least 10 minutes and missing trips separately. Which summary fits?~2 long, 2 missing~1 long, 1 missing~Both 12 and 50 are long. A measured zero is distinct from the missing trip.`),
studio9:rows(`0~A timestamp is 1 March 2026 at 01:00 with an offset of +02:00. What is the UTC date?~2026-03-01~2026-03-02~Subtract two hours. The clock crosses midnight into the previous month.
0.1~Combine hourly counts [3, 5, 7, 4, 6, 8] into non-overlapping two-hour totals. What is the second total?~12~8~The second block contains the third and fourth observations.
1.2~The previous observation is 7. The forecast repeats it and the next actual is 4. What signed error is recorded as actual minus forecast?~3~4~A forecast above the actual produces a negative error.
1.0~The training window is [3, 5, 7, 4]. A fixed-mean predictor is about to see 6 and 8. What is its first forecast?~5.5~4~Use the four training values only. Their sum is 19.
1~The signed errors are 2, 2, −3, 2 and 2. What is the largest absolute error?~2~-3~Take magnitudes before comparing.
1.0~Demand is [3, 5, 7, 4, 6, 8]. Predict the previous value with tolerance ±2. Which zero-based target index first misses?~2~4~The drop from 7 to 4 exceeds the tolerance. Record the target index.
1~On the same four hours, lag one has absolute errors [2, 3, 2, 2] and lag two has [4, 1, 1, 4]. Which lag has lower MAE?~2~Tie~The first sum is 9 and the second is 10. Both use the same denominator.
0.0~A three-hour rolling mean sees 3, 5 and 7 just before the next actual of 4. What does it predict?~4~7~Average the three completed hours. The next target stays out of the window.
0~Training values are 3, 5, 7, 4 and 6. Use the largest absolute step as the interval radius. What radius is learned?~2~4~The drop from seven to four is the largest step in either direction.
1~The chosen lag predicts 4 and the reserve adds 2. Actual demand is 8. How many units go unserved?~4~0~Subtract both the prediction and the reserve before applying a zero floor.`),
studio10:rows(`1~Three half-hour irradiance readings are 800, 600 and 0 W/m². What irradiation do they contribute in Wh/m²?~1400~350~Multiply the sum of the readings by half an hour.
0.2~The last sample has zero irradiance and ambient temperature 20 °C. With no solar heating, what module temperature is modelled in °C?~0~25~The irradiance-dependent rise vanishes, leaving ambient temperature.
0.2~The module is at 20 °C. Starting at factor 1 at 25 °C, apply −0.004 per degree above 25. What correction factor results?~0.98~1~Five degrees below reference reverses the sign of the adjustment.
1~Peak converted power is 345.407 W. An inverter caps output at 350 W. What is the peak AC power to two decimals?~350~359.80~The converted value stays below the cap. Round only after comparing.
1~The series has three half-hour samples, one with zero power. How many sampled hours are represented?~1~3~Zero power still consumes a full time interval.
0.0~One panel supplies 345.407 W after conversion. Four identical panels supply the array. What is the first array power in watts to two decimals?~345.41~690.81~Multiply the per-panel power by four. Do not multiply by the interval when reporting watts.
1~Converted power peaks at 345.41 W under a 350 W limit. What peak clipping loss is recorded in watts?~4.59~350~Unused capacity is distinct from generation lost above a limit.
0.0~The meter shows 340 W while the model gives 345.407 W. What is the first meter-minus-model difference to two decimals?~5.41~0~Subtract the model reading from the meter reading before taking any absolute values.
1~Reconciled half-hour readings are 340, 265 and 0 W. How much energy do they total in Wh?~605~151.25~Each watt reading represents half an hour. Sum the three interval energies.
1~Three meter readings are 340, 265 and 0. None is missing. What is meter coverage as a fraction?~0.67~3~The measured zero still matches a model sample. All three readings are usable.`),
studio11:rows(`1~The training partition contains three rows. Two more rows arrive for monitoring. How many belong in the future count?~5~3~Monitoring uses only the rows after the training boundary.
1.0~The training minimum is 1 and maximum is 3. Apply (x − min) / (max − min) to a future value of 4. What scaled value results without clipping?~1~2~Keep the fitted range. Future values may extend beyond one.
1.1~Training pairs are (1,2), (2,4) and (3,6). What does the fitted straight line predict at the second monitoring input, 5?~5~8~The fitted slope is two with zero intercept.
1~The actual pairs of prediction and target are (8,8) and (10,10). What is the largest absolute error rounded to two decimals?~2~10~Compare predictions to their own targets, then take the maximum.
1~Both errors are effectively zero. The gates require MAE at most 1 and worst error at most 2, allowing tiny rounding differences. Do both pass?~False~Only the mean passes~A floating-point residual near zero lies below both limits.
1~Training inputs average 2. Monitoring inputs are 4 and 5. Does the absolute change in mean exceed two?~False~Exactly equal~The monitoring mean is 4.5. Its distance from training is 2.5.
1.1.1~The report returns one triple per prediction with a zero-based index. Which index appears in the second triple?~0~2~The first prediction is numbered zero and the next one increments once.
1~The fitted training range is 1 through 3. Future inputs are 4 and 5. Is every future input outside it?~False~Only one~Both values exceed the training maximum.
1~The earlier model has zero error. The current model has an error below one millionth. Ignore differences below that tolerance. Should this trigger rollback?~True~Only for the larger input~Numerical noise below the tolerance does not justify switching versions.
1~A candidate matches the live error and two inputs are outside the training range. Promotion requires an improvement above 0.1 and no flagged inputs. Should it be promoted?~True~Only after rounding~Neither the improvement rule nor the range check is satisfied.`),
studio15:rows(`0~A Django request uses /departures/. What route pattern remains after removing just the leading slash?~/departures/~departures~The trailing slash still belongs to the pattern.
1~The query includes port=East. What length is reported for the trimmed value?~9~5~Count characters in the value only. The key and separator do not contribute.
1~The route allows only GET. What method name goes in its Allow header?~POST~200~The header lists supported methods. A status code belongs on the response.
0~The route table maps /departures/ to departures and /book/ to booking. Which function is selected for /departures/?~booking~list~Record the selected function name before considering its return value.
0~Keep only the port field with value East. What is the encoded query string without a leading question mark?~?port=East~East~The query encoder joins the key and value with an equals sign.
1~A heading displays “East & Pier” in an h1 element. Which HTML source escapes the text exactly once?~<h1>East & Pier</h1>~<h1>East &amp;amp; Pier</h1>~Escape the ampersand once while retaining the actual heading tags.
1.size~The form has neither a name nor a party. Invalid submissions yield an empty cleaned mapping. How many keys does it contain?~1~2~Failed validation returns no cleaned fields, even if defaults were read.
0.0~The form is empty. Validation checks name before party and records both failures. Which error key comes first?~party~port~Error order follows validation order. Query fields are separate from the form.
0~A request opens /departures/. Only /book/ selects the booking route. Was booking selected?~True~Depends on party size~The path determines which handler runs before form validity is relevant.
0~A GET opens the valid departures route with an empty booking form. What HTTP status signals an ordinary successful listing?~400~201~The list route can succeed without creating or validating a booking.`),
studio16:rows(`1~An app named bay is created with static_folder=None. Does Flask enable its static folder?~True~Only for GET~The explicit setting disables the built-in static folder for this app.
1~The app is named bay and a successful service response echoes the application name. Which value belongs in the service field?~seats~GET~The application identity stays the same across routes and methods.
1~The query supplies aboard as the text “3”. Does conversion to an integer fail?~True~Missing argument~The argument is present and the value is decimal text.
1.length~Aboard is 3. The inclusive valid range is zero through eight. How many error field names are returned?~1~3~A valid count leaves the error list empty.
1~Eight seats are available before three passengers board. What is the formatted availability message?~3 free~8 free~Subtract the passenger count before formatting the remaining seats.
0.1~A factory creates bay and then an app with the suffix -test. What is the second application name?~bay~test-bay~The suffix is appended to the original name.
1~A blueprint mounts /seats under the prefix /v1. Does the incoming path /seats equal the full registered path?~True~Only with a query~The registered path includes the prefix. Query arguments cannot supply the missing path component.
1~GET is supported at /seats. A GET with aboard=3 succeeds. Is a method error recorded?~True~Missing method~The request used a registered method and reached the handler.
1~Two GET requests supply 3 and 8 passengers. The accepted interval includes both endpoints 0 and 8. Do both requests return 200?~False~Only the first~Full capacity is still a valid response. It leaves zero free seats.
1~The handler returns a successful jsonify response. Is its content type JSON?~False~Only for POST~The response helper sets the JSON media type regardless of the request method.`),
studio17:rows(`1.0~The model declares port and party. The input includes party, port and capacity. Which key is extra?~party~port~The surrounding service supplies capacity separately from the booking fields.
1~A valid request asks for five places and capacity is eight. Is the request over capacity?~True~Validation failed~Five is within the available capacity, so the comparison for excess fails.
1~The receipt sets fits to True. Which JSON schema type describes this field?~string~integer~The field stores a truth value. The schema describes its type.
1.0~The API defines only POST at /check. Which lowercase key identifies this method in the generated operation table?~get~check~The operation table uses the method name. The path is a separate key.
1~The port is Bay, the party is five and capacity is eight. Which port is retained when the valid booking is accepted?~None~East~A capacity check should preserve the validated port on success.
1~The handler takes a request body and a dependency returning a fixed capacity. Neither declares a query field. How many query parameters are exposed?~1~2~Body fields and resolved dependencies are separate from query parameters.
1.detail~A party of five requests a booking with eight free places. The service returns “booked” on creation and “full” when capacity is exceeded. Which detail should it send?~201~full~Five places fit. The numeric status and its text description are separate fields.
1~The app title changes to Bay but keeps the default FastAPI interactive documentation. Which path serves that interface?~/openapi.json~/Bay~The schema and interactive documentation are separate endpoints.
1~Two parties of five each read the same eight free seats. How many extra approvals would a stale read give compared with updating capacity after each booking?~0~2~Both stale checks pass. With an updated count, only the first party fits.
1~Eight seats remain before a valid request for five. What capacity should the service return after applying it once?~5~8~Only one successful reservation is subtracted.`),
studio18:rows(`1~A prediction column has shape [4, 1]. A flat target has shape [4]. How many elements appear after broadcasting them together?~4~8~The column and row expand across separate dimensions into a four-by-four array.
1.1~A batch contains four examples with one predicted value per example. How many columns are in its unsqueezed prediction matrix?~4~0~The batch size describes the rows. Each prediction occupies one column.
1~A batch contributes a weight gradient of −20. Backward runs twice on the same loss without clearing gradients. What accumulated weight gradient is reported?~-20~0~The second backward pass adds to the existing gradient.
1~Signed errors are −2, −3, −4 and −5. What is the mean squared error?~54~3.5~The squares sum to 54. Divide by four examples to get the mean.
1~Four output gradients are −1, −1.5, −2 and −2.5. A shared bias affects each output equally. What is its combined gradient?~-1.75~7~The loss has already been averaged. Sum the contributions to the shared parameter.
0~Weight 1 has gradient −20. Take a descent step with learning rate 0.01. Which weight is stored?~0.8~1.02~Subtract the product of the learning rate and the negative gradient.
1~Four rows are split into batches of two. If incomplete batches are dropped, how many rows are discarded?~2~1~Both batches are complete. The drop rule affects only a short final batch.
1~The test predictions are 3 and 4. The targets are 7 and 9. How many absolute errors exceed one?~1~0~The magnitudes are 4 and 5. Both cross the threshold.
1.3~Restore the snapshot with weight 1 and bias 0. What prediction is made at input 4?~0~9~Restoring the old parameters restores the identity mapping on this input.
0~The batch has four rows. The final row is reserved for testing. How many rows can the training update use?~4~1~The held-out row can measure error but must not contribute to the update.`),
studio19:rows(`1.2.1~Features [1, 2, 3, 4] align with targets [3, 5, 7, 9]. Which target appears beside feature 3?~3~5~Pair entries at matching positions. Feature 3 occurs in the third row.
1~A layer produces 1, 2, 3 and 4. ReLU sets negative values to zero. What is the largest activated prediction?~0~6~Positive values pass through unchanged. The maximum is still the last prediction.
1~The absolute errors are 2, 3, 4 and 5. What is the root mean squared error to two decimals?~3.5~13.5~Average the squares to get 13.5 and then take its square root.
0.0~Before the first update, squared errors are 4, 9, 16 and 25. What first mean loss goes into the history?~54~9.38~The first logged value uses the starting weights. Later improvements belong to later entries.
1~Training outputs are [2, 0, 6, 0] and inference outputs are [1, 2, 3, 4]. What is the mean absolute difference?~0.5~10~Compare matching positions and average their absolute differences.
1~Targets are [3, 5, 7, 9]. Validation begins at index two. What is the mean training target?~6~8~Only the first two rows belong to training.
1~Validation loss is 4, 2, 3 and 4. How many strict rises occur between successive epochs?~1~3~The initial drop is followed by two increases.
0~Validation loss is [4, 2, 3, 4]. Stop after two consecutive epochs without improvement. At what zero-based epoch does training stop?~2~4~The best result occurs at index one. The next two epochs exhaust patience.
1~The saved kernel is 1 and the bias is already zero. How much does resetting only the bias to zero change the last prediction?~1~4~The numerical parameters remain the same.
1~The persistence baseline has MAE 2. A candidate has MAE 4 over the same rows. Promote only on a strict improvement. Should it be promoted?~True~Tie~For error measures a smaller value wins. Compare the same target rows.`),
}

export function reportReading(id,j,labels){
 if(!readings[id])return null
 const [selector,question,a,b,why]=readings[id][j]
 const [column,...path]=selector.split(".")
 const field=labels[column]
 const row=traces[id][j][0]
 const expected={[labels[0]]:row[0],[labels[1]]:row[3]}
 let value=expected[field]
 for(const part of path)value=part==="size"?Object.keys(value).length:value[part]
 const answer=typeof value==="boolean"?(value?"True":"False"):
  typeof value==="number"?String(Number(value.toFixed(2))):value
 const edge=["Check the “"+field+"” field. "+question,answer,a,b,why]
 return {field,path,expected,edge}
}
