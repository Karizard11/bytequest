// Open-ended design reviews. Learners can try both decisions to compare their consequences.
export const decisions={
 sql:[
 ['The missing pilots','The flight roster doubles as a training list. It must include pilots with no logged flights. Which dataset should drive the report?',1,
 ['Start with flights and join each pilot','Bo has no flight row to start from. This works for a trip history, but the training list loses exactly the people you need to find.'],
 ['Start with pilots and left join flights','Bo appears with an empty flight field. Counting flight IDs gives zero. This makes a complete training list.']],
 ['Two pilots named Jo','Another Jo joins the fleet. Their flight totals must remain separate even when both names appear on one report.',0,
 ['Group by pilot id and name','Each id represents a different person. Names are useful for display and IDs keep ownership distinct.'],
 ['Group by name alone','The database now adds both pilots’ hours together. The report looks reasonable until someone checks the flight log.']],
 ['Who is a frequent flyer?','The club rewards pilots with at least three flights, even when each flight lasted only an hour.',1,
 ['Keep rows where hours is at least three','This counts long trips. A pilot with three short flights vanishes before grouping begins.'],
 ['Group by pilot and filter with HAVING COUNT(*) >= 3','The threshold applies to a group of rows. A pilot with three short trips qualifies.']]
 ],
 db:[
 ['Same seat, different flights','Seat 6 can be used again on a different flight. Two passengers on the same flight must never get the same seat.',0,
 ['Make the flight and seat unique together','The pair (7,6) cannot repeat. The pair (8,6) is distinct, so tomorrow’s flight can still sell seat 6.'],
 ['Make seat alone unique','This blocks duplicate seats on the first flight, then rejects seat 6 on every other flight too.']],
 ['A renamed base','The base at Bay is renamed Dawn. Every current pilot profile should reflect the change tomorrow. Past invoices must still show Bay.',1,
 ['Always look up the current name for both','Profiles work, but reopening an old invoice would change its printed destination and lose history.'],
 ['Link the profile and snapshot the invoice name','The profile uses a live reference. An issued invoice records the name as it stood on the issue date. These are two different facts.']],
 ['A busy import','An overnight import writes a million status events. A proposal adds a separate index to every column, even unused ones. What should guide the decision?',0,
 ['Measure the common queries and index their lookups','A matching index can speed up real searches. Measure insert cost and query plans too. Every extra index consumes storage and write time.'],
 ['Index every column before measuring','Each insert now maintains every index. Additional indexes can improve some reads, but many may never be used.']]
 ],
 arch:[
 ['Add a second screen','A kiosk and a phone show the same booking price in two different formats. The rate changes each month.',1,
 ['Calculate the rate separately on each screen','Each team can ship independently, but changing one rate without the other creates two prices for the same trip.'],
 ['Share the price calculation and keep two formatters','One rule produces a number. The kiosk and phone each decide how it should appear.']],
 ['A new storage provider','A local array will be replaced by a service. Today the booking rule reaches into the array directly. What change keeps the rule stable?',0,
 ['Give the rule a small repository interface','The rule can depend on get and save. The new store must still support the same behavior and handle any new delays or failures.'],
 ['Add storage-specific conditions to each rule','Each new provider forces edits across unrelated rules. Tests must exercise every storage branch of every rule.']],
 ['Two buyers, one seat','Two clients read the last available seat at the same time. Both local checks pass. How can the service prevent a double sale?',1,
 ['Disable the button after a click','This helps a single user avoid accidental repeats. Two independent clients can still submit at once.'],
 ['Claim the seat in one database operation','An update guarded by available > 0 can claim a seat. Check the affected row count before confirming. A second buyer must handle a failed claim.']]
 ],
 qa:[
 ['A cutoff moved','A rule now accepts scores of 80 or more. Which three scores best distinguish the common mistakes around the new cutoff?',0,
 ['79, 80 and 81','These cover just below, exactly at and just above the threshold. They catch a strict comparison and a one-point shift.'],
 ['0, 50 and 100','Both > 80 and >= 80 agree for all three of these. Include the exact boundary to tell them apart.']],
 ['Tests that survive a rename','The public function keeps its contract. A helper is renamed and split into two smaller functions.',1,
 ['Assert that the old helper runs once','The implementation changed, so this test fails even when callers see identical behavior. Internal call counts matter only when they are a real requirement.'],
 ['Check public results on representative inputs','Those expectations describe what callers need. The same tests can protect both implementations.']],
 ['An intermittent failure','A time-sensitive test passes in the morning and fails at night. How can you check both sides of a deadline reliably?',0,
 ['Supply a controllable clock','The test can inspect a moment before the cutoff and the exact cutoff without waiting. Keep an integration check for the real clock too.'],
 ['Run the test repeatedly until it passes','Retries may hide the failure without reproducing its cause. The same defect can return tomorrow.']]
 ]
}
