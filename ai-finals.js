// Two unseen decisions per final delivery. Include an appropriate refusal or abstention.
export const reviews=[
[
 ['The poster lists 30 passengers, but the source counts 30 tickets. One rider can hold several. What is supported?','30 tickets','30 unique passengers','Counting tickets does not identify how many distinct people will travel.'],
 ['The only evidence covers 9 May. A visitor asks about 10 May. What should you publish?','The date is unverified','The same service runs both days','Ask for an authoritative source for the requested date.']
],[
 ['A response must preserve uncertainty. The source reads “Gate subject to change”. Which instruction helps?','Retain every condition that can change the trip','Remove uncertain wording to sound confident','A short answer can preserve a qualification.'],
 ['Prompt B scored 9/10 on easy cases. A scored 7/10 on harder cases. Which claim holds?','The comparison needs shared test cases','B improved the prompt by 20 percentage points','Input difficulty changed with the wording.']
],[
 ['A volunteer says your mock booking button charged a real ticket. What should the design communicate?','Label the demo and make clear no booking occurs','Show a fake payment confirmation without qualification','A prototype must communicate the limits of its effects.'],
 ['The desktop preview works but the button is off screen at 360 pixels. What should you request?','Allow wrapping and test at 360 pixels','Shorten all sample route names','The layout needs to handle real lengths on narrow screens.']
],[
 ['The same request ID arrives again with the same payload after a timeout. Which check catches a duplicate?','Verify one change to the stored seat count','Check only that both requests returned a message','The final state exposes unintended repetition.'],
 ['A new group has three people and only two places remain. What must be true after rejection?','Free seats stay at two','Free seats become zero','A failed booking should not consume seats.']
],[
 ['A training run has zero error on all observed trips. What is still unknown?','Its error on previously unseen trips','Whether any training predictions matched','Fit on observed examples does not measure future performance.'],
 ['The true rule has a five-minute fixed delay. Can a model of weight times crates predict that at zero crates?','No, add a bias','Yes, just increase the weight','Every weight gives zero when multiplied by zero.']
],[
 ['A bigram model memorized Bay East twice and Bay West once. Add one Bay West pair. What changes?','Both continuations tie','East remains twice as likely','Both now have two observations.'],
 ['One word is missing from the training corpus. What can an unsmoothed bigram table report for its history?','No observed continuation','The guaranteed next word','Unseen histories need a fallback.']
],[
 ['Search finds the right passage but the reply reverses East and West. Which component failed this time?','Answer generation','Document retrieval','The retrieved evidence was correct. Compare the response to the source.'],
 ['A staff-only note matches all search terms. Should a public assistant retrieve it?','Exclude it before ranking public results','Return it because it ranks first','Access is a prerequisite for inclusion.']
],[
 ['An availability tool returned no response. The assistant wants to confirm a place. What is justified?','Report that availability is unknown','Confirm the seat from memory','No successful observation supports the claim.'],
 ['The agent has one call left and proposes three. What should the host enforce?','The remaining call budget','A fresh budget for every tool','The whole task shares a bounded allowance.']
],[
 ['Should a notice-writing skill activate on “Reserve two ferry seats”?','No, it is a different task','Yes, both mention ferries','Choose by user intent. A draft cannot create a booking.'],
 ['The host picks the correct skill but the notice invents a gate. What should change?','Add an explicit missing-field rule and output test','Rename the folder only','The failure occurred after selection. Test the procedure itself.']
],[
 ['The candidate solved 90 requests for 270 credits. What did each verified success cost?','3 credits','30 credits','Divide all spend by the count of successes.'],
 ['A test group passed, failed and passed. Which statement holds?','At least one success, inconsistent overall','Every repetition was reliable','Best-of-three and all-three measure different properties.']
]]

// Transfer examples use different inputs from the final decisions.
export const transfers=[
 [['12 parcels, 4 addresses','Count the unit the source actually observed. Several parcels may go to one address.'],['Friday hours only','A Friday closing time cannot establish Saturday hours. Mark the missing day as unknown.']],
 [['Trip may be delayed','Keep “may” when summarising. Removing it turns a possibility into a certainty.'],['Version A on short texts, B on long texts','Text length can affect performance. Run both versions on the same material to isolate the change.']],
 [['Practice order screen','A demo checkout should explain whether it actually places an order before someone clicks.'],['Long label at 320 pixels','Wrap the real label and verify the action remains reachable without sideways scrolling.']],
 [['One payment, two identical receipts','A retry can repeat a response. Inspect the account balance to determine how many debits occurred.'],['Stock 4, request 5, rejected','A refused sale should leave the stock record unchanged. Compare the state before and after the failed operation.']],
 [['All April examples fitted perfectly','Keep May separate until evaluation. Reusing April tests how well the model remembers April.'],['Cost = 2 × weight + 6','At weight zero the fixed cost is still 6. The added constant is called a bias.']],
 [['Red followed by A once and B once','The next A raises its count to two. Recompute relative frequencies after each new pair.'],['No training line starts with Z','An empty row gives no distribution for the next word. Use a fallback or acknowledge uncertainty.']],
 [['Source says 7. Summary says 9.','If the source was retrieved correctly, inspect the step that wrote the summary.'],['Only supervisors may view a roster','Exclude restricted material before looking for matches. A high score does not confer access.']],
 [['The inventory lookup timed out','A timeout supplies no count. Report the unknown result separately from an observed count of zero.'],['Five calls allowed, three already used','Subtract calls across the entire task. Two calls remain even when a different tool is selected.']],
 [['A recipe writer receives an order to buy ingredients','The subject is related but the requested action differs. Select a skill by what it can do.'],['Correct translator chosen, wrong unit added','Once routing succeeds, inspect the instructions and test how the procedure handles missing units.']],
 [['36 credits spent, 6 useful answers','Include failed attempts in total spending. Each useful answer costs 36 divided by 6, or 6 credits.'],['Two attempts failed and the third succeeded','One success proves possibility. Consistency asks how often the same task succeeds.']]
]
