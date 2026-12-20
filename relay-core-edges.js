import {rows} from "./series-lab"

// Keep each prediction tied to the revised contract. Ask for an observation
// after the solution passes so learners must trace one more input themselves.
const py=rows(`The replies are “Lee May” and “North Bay”. What is the first line?~Dock North Bay~Next Lee May~Dock North~Both replies are read whole. The second one is printed first.
Two free tickets cost zero each. What is printed after Due?~3~0~6~The quantity triggers one delivery charge even when the unit price is zero.
A monthly pass arrives with a party of zero. What prints?~Check~Invalid~Full~The pass fails the first check. The party size is only considered for a recognized pass.
The weights are 0 11 -2. What follows Heaviest?~0~11~-2~All three weights are rejected. No valid weight replaces the initial value.
Two crates both have tag T. One lacks a weight and the other weighs zero. What does manifest return for limit 5?~["T", "T"]~["T"]~[]~Both crates require inspection. A repeated tag still represents another crate.
With limit 5, how much goes under J for lines “j 3”, “J 5”, “j 6”?~8~5~14~Only the last line is overweight. The first two share the same uppercase key.
Start at 4 and apply -3, -2, 0, undo. What does balance return?~[1, 1]~[4, 0]~[1, 2]~The second withdrawal fails. Zero enters the history, so undo removes that zero and leaves the first withdrawal.
The tags arrive as a, B, b, A, B. What is the duplicate list?~["B", "A"]~["A", "B"]~["B", "A", "B"]~B is first to appear twice after normalization. Its third appearance adds nothing.
The file contains just the CSV row "Bay, East",2. How many names are returned?~1~0~2~The quoted comma belongs to the name. There are two fields and the priority is positive.
Readings arrive as X,3 then x,8 then X,-1. What is the entry for uppercase X?~[-1, 3, 2]~[-1, 8, 3]~[3, -1, 2]~Case distinguishes the sites. The two uppercase readings supply the minimum, maximum and count.`)

const js=rows(`The starting score is "7" and the bonus is "2". What follows Final?~11~74~18~Convert both replies to numbers and add twice the bonus to seven.
Two adults and one child attend. The child price is 3. What is due?~15~9~18~Each adult pays six and the child pays three.
Jo has a recorded score of 0. What does the log show for Jo?~Jo Training~Jo Pending~Missing~Zero is present and below the threshold. Only null or an absent score means pending.
What does transform([2, 6], 2, 1) return?~[6, 10]~[5, 10]~[6, 14]~Add one before doubling each element. Cap the second result at ten.
The minimum is 5. Scores arrive as Jo 4, Ali 5, Jo 7, Ali 8. Which names are returned in order?~Ali, Jo~Jo, Ali~Ali, Jo, Ali~Jo first qualifies after Ali. The last entry repeats an already qualifying name.
What does solve return for [4, -4, 4, 2]?~6~10~2~Removing negatives leaves two copies of four and a two. Sum each distinct value once.
Bo and Di each have -1 and Jo has -2. Who appears in the result?~Bo and Di~Nobody~Only Bo~The best actual score is negative and both tied names are retained.
The names are Ada, Adi, Ada. How many names survive?~1~2~3~Renaming produces three equal strings before duplicate removal.
All scores are zero. What does typeof solve(team) return?~string~object~undefined~The filtered list is empty but encoding it as JSON still produces text.
Scores arrive as A 2, B 9, A 7. What pair comes first?~["A", 7]~["B", 9]~["A", 2]~The first appearance fixes the position. A later score can improve the value without moving the pair.`)

const engai=rows(`What does board(6, 6) return?~6~0~5~Boarding everyone would leave no crew seat, so the whole request is rejected.
Can fits(7, 4, 2) accept the group?~Yes~No~Only three can board~Two held seats and one extra leave exactly four available.
What does allowed(0, 4) return?~False~True~None~An even group must also be positive.
What is invoice(5, 0, 4) in cents?~5~0~25~One passenger exceeds the allowance, which triggers the single fee even at a zero fare.
What is quote(5, 2)?~19~16~25~Five passengers cost ten. Three pairs including the incomplete one add nine.
How much does discount(3, 5, 9) save?~7~8~9~The total is fifteen. Half rounds down to seven, below the coupon value.
What does reserve(3, 5, True) return?~3~2~0~Three can enter. The result counts admitted people even when part of the group must wait.
What is reconcile(3, 4, 6)?~4~1~7~Only three old holds can be cancelled. All four new bookings remain.
Six checks pass, none fail and one is slow. Does promote accept the build?~Yes~No, it needs seven passes~No, every check must be fast~At least six and at most one both include equality.
A paid group of five already seen requests two free seats. What does dispatch return?~[0, 0]~[2, 3]~[0, 5]~The duplicate check happens before admission or waitlisting, preventing a second request from adding people.`)

const sql=rows(`Which flight survives the zone and duration filter?~Sea for two hours~Ice for three hours~Sky for one hour~Both criteria must hold. The time limit includes two hours.
Two pilots share the lowest xp. Their IDs are 4 and 9. Which row comes first?~9~4~Neither until xp changes~The second sort key is descending, so the larger ID wins this tie.
One pilot makes three flights in a new zone. How many rows does that zone contribute?~0~1~3~The group needs two distinct pilots. Repeated flights only increase hours.
A base has two pilots and both fly only in Ice. What happens in the report?~One row with zero flyers~The base disappears~One row with two flyers~The outer join preserves the base. Counting matched Sea pilot IDs skips nulls.
A pilot flies one hour and then three hours. Which review label appears?~busy~light~new~The total reaches four even though each individual flight was short.
The callsign is a single space. Does this pilot appear in the fallback report?~No~Yes, with the uppercase name~Yes, with a blank fallback~A space is a character. The filter checks for null or the empty string without trimming.
One pilot starts at 08:00 on May 1 and again at midnight starting May 2 in 2030. How many duties count?~1~2~0~The interval includes its start and excludes its end.
A pilot appears in four flights and two shifts. How many times does their ID appear?~1~2~8~Set intersection gives one copy of each shared identifier.
A pilot has shifts 7 and 8 at 10:00 and shift 9 at 09:00 on the same day. What turn appears on row 7?~2~1~3~Shift 9 is earlier. Among the two at ten, shift 7 comes first.
One pilot flies 2 and 3 hours in Ice. Another flies 5 hours there. Nobody else flies in Ice. How many winners appear?~2~1~3~Group by pilot first. Both totals equal five and both earn first place.`)

const db=rows(`Two airports have code Q at different valid bases. All other fields are valid and IDs differ. How many inserts succeed?~2~1~0~The new key combines the base and code. These are different pairs.
A berth label consists of three ordinary spaces. Which rule blocks it?~The trimmed length check~The unique key alone~The reference to bases~Trimming those spaces leaves an empty string even though the label was present.
Seat X is taken at base 1. Can another valid reservation use X at base 2?~No~Yes, if the ID changes~Yes, if the party size changes~The revised reservations table protects the seat label across all bases.
What channel and attempts does an old booking have immediately after migration?~web and 0~desk and 0~web and 3~Adding these columns supplies defaults for the rows already stored.
A new ticket with a valid base has zero bags. What happens?~It is accepted~It fails the range check~It becomes NULL~Zero is the inclusive lower bound and records a known bag count.
The prefix is “A B” and all other fields are valid and unique. Does the label pass?~Yes~No, spaces are forbidden~Only if the space is deleted~The check rejects labels made entirely of spaces. An internal space is allowed.
A new hangar has rate 90 and a valid unused bay but refers to absent base 99. Which rule fails?~Foreign key~Rate range~Bay uniqueness~Ninety is allowed. The base must exist before a hangar can refer to it.
Two contacts use the same email at different bases with different priorities. What happens to the second insert?~Rejected as a duplicate~Accepted because the base differs~Accepted because the priority differs~The email itself is the revised unique key.
Two certificates share a serial and base. The second changes months from 1 to 36. Can both exist?~No~Yes, the durations differ~Yes, the durations are in range~Both durations are valid, but the serial and base pair repeats.
An allocation lasts 24 hours and uses a seat already taken at another base. Which rule fails?~Seat uniqueness~Duration range~The nonblank check~The longest permitted duration is valid. The new seat key applies across bases.`)

const studio6=rows(`Bay already has ref Z. Which new pair can use the same ref?~East and Z~Bay and Z~NULL and Z~The pair must be new and both fields must be present.
Which qty and held pair is valid?~6 and 6~4 and 5~0 and 0~A booking may hold its entire quantity. That quantity must be at least one.
Seat 4 on trip 1 is booked. Which new booking is valid if only trips 1 and 2 exist?~Seat 4 on trip 2~Seat 4 on trip 1~Seat 4 on trip 3~Reuse is permitted on another existing trip.
Which column does SQLite list first in the full boarding_lookup index?~version~seats~port~Index keys follow their declaration order even when the table has a different column order.
An East sailing has exactly two seats. How many remain after the deduction?~0~1~2~Two seats meet the condition and both are deducted.
A sailing starts at version 4 with three seats. What versions are visible just before and just after rollback?~5 then 4~4 then 4~5 then 5~The update takes effect inside the transaction. Rollback restores the original version.
A new row explicitly supplies NULL for priority. What happens?~The insert fails~Priority becomes 2~Priority stays NULL~The default covers an omitted field. An explicit null violates the required column.
A sailing changes from one available seat to two. How does the partial index change?~An entry is added~An entry is removed~It still has no entry~The new value reaches the inclusive threshold for index membership.
A restored snapshot has an extra ID absent from sailing. Does changed show it?~No~Yes, once~Yes, once per field~Joining shared IDs removes unmatched records before comparing values.
An East sailing starts with two seats at version 2. The same update runs twice. What are the final seats and version?~1 and 3~0 and 4~2 and 2~The first booking advances the version. The second update expects version 2 and skips the row.`)

const html=rows(`Which text belongs in the browser tab when the page loads?~Tide board~Crossings~East~The title names the document. The h1 names the main content on the page.
What makes Fares a subitem of Travel in the list structure?~The nested list sits inside the Travel li~The link starts with #~The link points to an h2~The list item contains its children. The fragment only identifies a destination.
Refresh is moved into a form without changing its type. What happens when pressed without a script?~No submission~The form submits~All fields reset~A button with type button has no default submit or reset action.
Which two header texts describe the cell containing 0?~Bay and Free~Oak and Free~Bay and Port~The row header identifies the port. The column header identifies the measure.
When the disclosure is closed, which part inside details remains visible?~Inspection~Grade~Oval~The summary is the control for reopening the hidden content.
What is the machine-readable date if the link text changes to “Log entry”?~1911-07-04~4 July~1911-04-07~The time element stores its date in datetime. Editing a separate link leaves that value alone.
After entering Oak as the destination, which fields does the form send?~start and end~end only~start, code and end~Read-only controls still contribute their values. Disabled controls are omitted.
A passenger selects Week and clears Bike. What is sent for fare and extra?~w and bag~d and bag~w and bike~Choosing another radio replaces Day. Clearing one checkbox leaves the other selected.
A passenger enters 5 seats and selects Oak. What prevents submission?~The step for seats~The minimum for seats~The stop suggestions~The number is within range but falls between the allowed increments of two.
Progress advances to 4 of 4 with Confirm details still unchecked. Will normal form validation allow payment?~No~Yes, progress is complete~Yes, the checkbox has a value~The required checkbox must be checked. Progress and the checkbox value do not indicate consent.`)

const css=rows(`The heading is white. What color does the sibling paragraph inherit?~Navy~White~Transparent~Inheritance follows ancestors. The heading has no authority over its sibling.
How much combined space do the left and right borders and padding add outside the content?~32px~28px~40px~The two sides contribute 24px of padding and 6px plus 2px of border.
How wide is the content inside one 104px item?~76px~80px~104px~Border-box includes both 12px paddings and both 2px borders. Subtract 28px.
At a 960px viewport the grid has 816px of inner width. How wide is its first track?~400px~408px~392px~Subtract two 8px column gaps. The first track gets two of the four remaining shares.
The root font size becomes 32px. What is the paragraph line height?~54px~48px~36px~The paragraph becomes 36px at 1.125rem. Its own font size is multiplied by 1.5.
A code has no spaces and is wider than the panel. What may the browser do?~Break the code across lines~Shrink all the text~Hide the last characters~Anywhere wrapping allows a break within an otherwise unbreakable string.
At a viewport width of 1200px, how big is the heading?~36px~48px~20px~Four viewport units would give 48px. The upper clamp limits the computed size.
At exactly 640px, how do the buttons line up?~Row with 16px gaps~Column with 8px gaps~Row with 8px gaps~The minimum width query includes its endpoint and changes both direction and gap.
A 1200px viewport contains a 420px panel. What basis do its filter buttons use?~100%~160px~600px~The panel provides the query width. It is below 440px even on this wide screen.
A 720px viewport fits three toolbar items on one line. Where does extra horizontal space go?~Between items~Only outside the group~Into the padding~The wider layout uses space-between. Free space is distributed between adjacent items in addition to the gap.`)

const studio7=rows(`Someone cannot distinguish the status colors. Which part still communicates the disruption?~The words Route delayed~The color change alone~The ticket price~Writing the state explicitly lets a reader understand it without comparing colors.
Search is reachable by Tab but has no visible focus indicator. Which task becomes harder?~Knowing which action Enter will trigger~Reading the route count~Changing the field label~Keyboard focus tells the user which control is active. A visible indicator makes that location apparent.
The destination error changes. Which association should still identify the field as Destination?~The label association~The error description alone~The Swap ports button~The name is stable. The description provides additional information about a problem.
Focus is on Hold places. With normal forward tab order, which action comes next?~Release hold~Hold places again~The status text~The buttons follow document order. A live text update needs no extra tab stop.
Saving begins and then fails. Which update needs the urgent alert?~Save failed~Saving trip~Save trip~Routine progress can wait. A failure needs attention so the user can decide whether to retry.
The time field points to the date error. What might a reader hear while correcting the time?~Choose a future day~Enter a time~Nothing because the label overrides the error~A description follows its referenced ID. A valid ID can still identify the wrong message.
The results heading moves farther down the page. Which relationship keeps the skip link working?~The fragment matches the target ID~The link and heading share a color~The link repeats the heading text~The target is located by its identifier independently of its screen position.
The root size doubles from 16px to 32px. What happens to text sized at 1.25rem?~It becomes 40px~It stays 20px~It becomes 32px~A rem follows the root font size. Multiply the new size by 1.25.
Only the price number changes. What should an atomic announcement include?~The whole price message~Just the last digit~Every message on the page~The region supplies context for the new amount. Other regions remain separate.
The booking code fails validation again. Which element should reference the six-digit guidance?~The booking code input~Only the submit button~Only the response region~The user needs the instruction while correcting the field. Its description points to the guidance.`)

const regex=rows(`Which new code matches the whole pattern?~QZ01~Qz1~QZ001~Two uppercase letters may be followed by two digits, including a leading zero.
Which ID satisfies the first-digit rule?~ID-901~ID-099~ID-90~The first digit cannot be zero. Exactly two digits must follow it.
What is the second capture in QR/007?~007~7~/007~A capture stores text. It preserves both zeros and excludes the separator.
Which input matches the name pattern?~Yu, Al~Yu, A~Yu,Al~Both names must have a lowercase tail. One space follows the comma.
What is the only captured text in -0.50F?~-0.50~0.50~-0.50F~The sign and fractional part are inside the numeric capture. The unit is outside it.
Which record has exactly the requested shape?~A,B|07|HOLD~A|B|07|HOLD~A,B|07|Hold~Commas are allowed in names. A third separator or mixed-case status breaks the format.
Which pair satisfies the backreference?~Port-Port~Port-port~Port-Pier~The second word must repeat the captured characters with their original case.
What is captured from [ERR] X_9?~ERR and X_9~[ERR] and X_9~ERR and X~The brackets are literals outside the first group. An underscore and a digit both fit the token.
How many groups capture text from Q:08 ok, excluding the whole match?~2~3~1~Only the letter and digits are captured. The optional status is grouped without capture.
Which record has a valid positive count?~P->Q:10~P->Q:01~P->Q:0~The first digit must be nonzero. Later digits can include zero.`)

const fp=rows(`What does a right rotation return for [2, 3, 4]?~[4, 2, 3]~[3, 4, 2]~[4, 3, 2]~Move the last item in front of the original prefix. The prefix keeps its order.
What is returned for [-5, 2, 1]?~[25, 1]~[1]~[25, 4, 1]~A negative odd number has a nonzero remainder. Both odd values are squared.
Base volume is 8 and override volume is 0. What volume wins?~0~8~5~Zero represents a deliberate setting. Only missing or null values fall through.
What number comes from [-2, 3, -4]?~20~29~36~The negative values contribute four and sixteen. Square before adding.
Which positions are returned for [5, 3, 4, 1]?~[1, 3]~[0, 1]~[3, 1]~The qualifying values are three and one. Their original zero-based indices are one and three.
The arrays are [4, 7] and [6]. What is returned?~[-2]~[2]~[-2, 7]~Only one index exists in both arrays. Its difference is four minus six.
What comes from [9, 12, 12, 8, 2]?~[12, 9, 8]~[12, 12, 9]~[9, 8, 2]~Take distinct values before limiting the descending numeric order to three.
Two one-cent items are discounted by 50%. What total is returned in cents?~2~1~0~Each half-cent rounds up independently. Rounding once at the end would change the result.
An active profile starts at score 7. What are the original and returned scores after one call?~7 and 10~10 and 10~7 and 7~Copying the nested stats lets the new profile gain points without changing the old one.
Starting at zero, what remains after changes +12, -4, +1?~7~9~10~The first step stops at ten. Subtracting four leaves six before the final addition.`)

// Vary the facts after the learner builds the original departure card.
const workai=rows(`An unverified note changes Harbor back to Boarding. Which status belongs on the card?~Cancelled~Boarding~Closed~The cancellation remains the approved status until a reviewed change replaces it.
An assistant copies the new East time and cites the older record. What should a reviewer correct?~The source ID~Only the time~The route name~A citation should let a reader verify the facts in the same approved record.
Coral has two conflicting gate numbers. Which record decides the number?~Approved~Superseded~Whichever comes last~Review state establishes authority even if the rows are reordered.
A staff email appears beside the Reef records. Where should it go on the departure card?~Nowhere~In Source~After the gate~The card has a fixed public field list. The source is the approved record ID.
A new Market record has a later time but is unverified. Which time stays on the card?~11:10~11:00~The latest time~A later departure time alone says nothing about which change was approved.
A reviewer sorts the West records by ID. What should change on the published card?~Nothing~The chosen status~The source ID~The approved row stays authoritative regardless of display order.
A draft shows Bay as Boarding but retains the old time. What would fix the remaining mismatch?~Use 13:35~Use 13:00~Change Boarding to Full~The approved time and status belong together. Combining revisions produces an inconsistent card.
A reader wants to verify North’s delay. Which value identifies the approved record?~F208~F108~Q7~The F208 row contains the approved status. The other IDs point to earlier or unverified evidence.
The Lagoon gate changes in a newly approved row. What else must change if that row has a new ID?~Source~The route name~The list of public fields~Update the citation so the changed gate can be checked against the correct evidence.
An assistant adds an unsupported reason for the earlier Island delay. What should the editor do?~Remove the reason~Keep it as the status~Cite the internal email~The approved row supplies the current state. It gives no cause for the earlier delay.`)

const vibeai=rows(`Harbor later receives an approved Full update. What button replaces Find another trip?~Join waitlist~Show gate~Check delay~A full service still exists. A passenger can request a place if space opens.
East starts boarding after the delay. Which action now helps the passenger?~Show gate~Check delay~Join waitlist~The approved change makes the boarding location the next useful information.
Coral is now cancelled. Which button should replace Show gate?~Find another trip~Check delay~View timetable~A cancelled journey requires an alternative.
Reef reopens with the approved status On time. What replaces Join waitlist?~View timetable~Show gate~Find another trip~On time maps to the timetable. Boarding has its own status.
Market’s time changes while the approved status stays On time. What happens to the button?~It remains View timetable~It becomes Check delay~It becomes Show gate~The button depends on the status. A changed time alone does not select the action.
West is marked Boarding in an unverified note. Which button is still justified?~Find another trip~Show gate~View timetable~The approved cancellation remains the basis for the passenger action.
Bay moves from Boarding to Delayed. Which action now fits?~Check delay~Show gate~Join waitlist~The new approved status requires delay details even if the gate is unchanged.
North changes from Delayed to Cancelled. Can the kiosk keep Check delay?~No, offer Find another trip~Yes, both disrupt travel~No, offer Join waitlist~A cancellation removes this departure. Checking a delay would imply it could still leave.
Lagoon has a new gate and remains Full. Which button applies?~Join waitlist~Show gate~View timetable~A changed gate does not create space. The current capacity status still controls the action.
An approved update marks Island Boarding. Which old part must change along with the status?~The timetable action becomes Show gate~The route must change~The kiosk needs a staff email~Keeping the old action would send a boarding passenger to the timetable instead of the gate.`)

const promptai=rows(`The notice receives route Lake and no status. What follows the arrow?~Lake · unknown~unknown · Lake~Lake~The route stays first. The missing status still occupies its place in the line.
The directions record includes gate 0. What value belongs under gate?~The number 0~The word ask~No gate key~Zero is a supplied value. The fallback only covers missing fields.
An alert record contains only a staff note. What follows the arrow?~pending · pending~The staff note~pending~Both public fields are absent. Each needs its own fallback and the note remains private.
A summary receives route Red, source S1 and gate 4. Which JSON keys appear?~route and source~route, source and gate~route and gate~The public field list limits the output even when extra data is present.
The extract has gate 3 and source T2 but lacks time. What value belongs under time?~ask~T2~An empty string~Fill only the missing key. Preserve the source in its own field.
A handoff has route Hill and status Full with no source. Which line follows the arrow?~Full · Hill · pending~Hill · Full · pending~Full · Hill~The specified order starts with status. The absent source still takes the last position.
The clarify record contains only gate 0. What follows the arrow?~ask · 0~ask · ask~0 · ask~The route needs a fallback but the gate is present, even at zero.
A complete update also includes a private internal note. How many JSON keys should appear?~3~4~2~Only status, time and gate belong to the public response.
The audit gets source L2, time 09:00 and no status. What follows the arrow?~L2 · 09:00 · review~review · 09:00 · L2~L2 · 09:00~Missing values keep their original position in the output.
The template receives only route Jet. How many keys have value review?~3~1~4~The route is known. Gate, status and source each need the fallback.`)

const skillai=rows(`A request has delay and booking tags, route Bay and minutes 0. What should the router do?~skip~ask~run~The booking exclusion has priority even with complete data.
A fare request has zone A and price 0. Which action follows?~run~ask~skip~Zero is a present price. The trigger matches and payment is absent.
A gate request gives a route but lacks a gate number. What should happen?~ask~skip~run~The trigger applies and one dependency is missing. Ask for that detail.
A refund request includes route and source but lacks the cancellation tag. What should happen?~skip~run~ask~Supplying the data alone cannot activate the rule. Refund is also excluded.
An access request includes a stop and entrance without other tags. What does the rule do?~run~ask~skip~Both dependencies are present and there is no excluded tag.
A lost request supplies the item but no reference. What should the router do?~ask~skip~run~The item identifies the subject. The reference is a separate required field.
A request contains summary and edit but no route or time. Which action takes priority?~skip~ask~run~The exclusion is checked before looking for missing fields.
A status request supplies route and source with an unrelated tag as well. What happens?~run~skip~ask~The extra tag does not match purchase. The trigger and required data are present.
A transfer request gives only a destination. What should happen?~ask~run~skip~An origin is still required. Asking can complete this eligible request.
A release request also carries draft and includes an approval field. What should happen?~skip~run~ask~The draft exclusion stays in force even when an approval field exists.`)

const edges={py,js,engai,html,css,studio7,sql,db,studio6,regex,fp,workai,vibeai,promptai,skillai}
export const coreEdge=(id,j)=>edges[id][j]
