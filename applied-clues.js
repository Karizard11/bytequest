// Each clue gives a counterexample or a smaller case to try on paper.
const clues={
 node:[
 "Write out the command as an array. The executable and file take the first two positions. Which entry still needs conversion from text?",
 "Sketch the list made by splitting Jo,,Kai. Mark the empty entry before counting or removing names.",
 "Put the registration and the event on a timeline. A listener cannot hear a message sent before it was registered.",
 "Trace one known route and one missing route. For each, record both the status number and the body.",
 "Imagine the log already contains one line. What should remain after a second write? Check the line break between entries.",
 "Compare the full path and just the filename. Decide which part the manifest needs before grouping anything.",
 "Try the command once without an argument. Identify the default and then check which supplied value can override it.",
 "Use two events carrying 3 and 4. Does the handler keep a running total or overwrite the previous amount?",
 "Draw the route table. Which branch handles a path absent from the timetable? Does that branch also finish the response?",
 "Follow the roster read through await. Check whether the next line receives file contents or a promise."
 ],
 ts:[
 "Try an award of zero. If the next value is text such as 05, check whether the parameter was treated as a number.",
 "Imagine the caller reads the roster again after your call. Would sorting your result also change their list?",
 "Test a numeric payment and a text payment. Mark the point where TypeScript can distinguish them.",
 "Write one event of each kind. Circle fields present on only one kind before reading them.",
 "Test an empty list first. Which value lets your summary start before there are any rows?",
 "Label positions 0 and 1 on paper. Verify each position against its own declared type.",
 "A successful JSON parse could still yield a number or null. Check the shape before reading properties.",
 "Compare a missing property to one explicitly set to zero. Should the fallback run in both cases?",
 "Compare disabled and unknown flags. Check whether the key exists before relying on its value.",
 "Track two items at 75 cents each. Keep the intermediate value in cents until display."
 ],
 jslibs:[
 "Try [[1, 2], [2]]. Flatten one level first. Count the entries before deciding whether to remove repeats.",
 "Draw two overlapping lists. Identify the values shared by both and the ones belonging only to the first.",
 "Use two departures from one port. Check whether grouping kept both records before you summarise them.",
 "Try times 2 and 10 in that order. Check that the comparison is numeric before taking the first entries.",
 "Give two records the same ID but different labels. Which survives when the ID becomes a lookup key?",
 "For a baseline at 100, a 20-pixel bar starts at 80. Check the top and bottom separately.",
 "Sketch the next marker for a rising value. On an SVG screen a smaller y coordinate appears higher.",
 "Put two equal readings into one bin. The frequency should increase without creating an extra bin.",
 "Before changing the selection, compare the data value and the label connected to the clicked bar.",
 "Check whether a reader who cannot see the bars can still recover each name and value from the text."
 ],
 arch:[
 "Trace one fare just below the cap and another just above it. Which adjustment changes the comparison?",
 "Record the stage after each transition. Does the next condition read the new stage or the original one?",
 "List the base quote, each delivery option and any exception. Apply an option just once.",
 "Try an invalid request when space is available. Which check must run before a reservation changes anything?",
 "Write the source keys and destination keys side by side. Check which values arrive as text.",
 "Try two equal timestamps. Preserve the calling list and decide whether duplicates belong in the output.",
 "Follow one row from raw text to the final record. At what step could a space or a capital letter affect a match?",
 "Try an override on a request that fails a second rule. Which restriction can the manager actually change?",
 "Start with a nearly full balance. Add releases and subtract new bookings before comparing the result to the limits.",
 "Count the items that really need delivery. How many batches are needed if only one item remains after the last full group?"
 ],
 solid:[
 "Apply the same order to a member and a visitor. Identify the one calculation that should differ.",
 "Make the label change but leave the data unchanged. Which operation belongs to the formatter?",
 "Try zero, a fraction and a valid quantity. Check where the input first becomes safe to use.",
 "Trace the base shipping price before adding each optional service. Look for a charge applied twice.",
 "Try two names differing only in case and whitespace. Decide when they should become the same key.",
 "Run an ordinary request and an edge case through both implementations. Compare what the caller can observe.",
 "List what the reader actually needs. Which fields or methods would give it more access than that?",
 "First decide who qualifies. Then check how the message gets delivered. Avoid counting one recipient twice.",
 "Submit the same order ID twice. Look at the record before applying a second change.",
 "Replay a scoring event. Separate the identity of the event from how many times it arrived."
 ],
 patterns:[
 "Use one order that qualifies for two strategies. Which rule has the final say?",
 "Write down two commands. Undo one and check which earlier effect must remain.",
 "Check each subsystem separately. Which failed condition should stop the whole order?",
 "Test a theme with both options enabled. Which setting takes precedence when two options choose the same property?",
 "Ask for one asset twice. Count actual loads separately from requests.",
 "Draw a group inside another group. Visit each leaf once, even when it sits several levels down.",
 "Compare a request on the final eligible day with one on the next day. When should the pipeline stop?",
 "Take a snapshot, edit again, then go back. If the older view also changed, look for a shared array.",
 "Mark every condition true or false. A permitted override may satisfy only part of the final test.",
 "Save versions A, B and C, then restore B. Check which versions can still be reached."
 ],
 game:[
 "Walk across tile 3 and then cross back. Track points and the collected flag together.",
 "Compare arriving at the gate with and without the key. The blocked move still has a starting tile.",
 "Mark the requested tile first and the landing tile second. Apply the platform effect once.",
 "Fall into the gap with one life left. Repeat with zero lives and check the lower bound.",
 "Try the door in the last room. Check both the room number and final tile.",
 "Test the bridge before and after visiting the switch. Which field must survive the walk back?",
 "Move the checkpoint, then trigger a reset. Read the saved tile before deciding where to land.",
 "Visit the reward, wait one turn and visit again. Does the timer restart or continue counting down?",
 "Compare reaching tile 6 with pressing right again. Which move actually went beyond the boundary?",
 "Visit the exit before collecting the key and twice afterwards. Count how many rewards were earned."
 ],
 systems:[
 "Five jobs on two workers take two complete waves and one partial wave. Include that final wave.",
 "Mark each cached response. How much worker time would one of those requests otherwise have used?",
 "Separate accepted jobs into running and waiting. Only the second group occupies queue slots.",
 "Count complete service intervals in a second on one worker, then consider all workers.",
 "Compare a burst of cache hits to a burst requiring two worker waves. Which successful request finishes last?",
 "Label misses from zero. Assign them to workers in turn. Which worker receives the first leftover job?",
 "Try a single worker going offline. Can an empty queue finish work on its own?",
 "Cross off successful requests. Only refused requests generate another attempt in this model.",
 "Put two waves on a timeline. How many accepted jobs could finish by the end of the second?",
 "Count successful replies only. Locate the requested rank among the cache hits and the subsequent worker waves."
 ]
}
const data=[
 "Write out [2, 5, 1]. The sum is 8 and the largest value is 5. Which one sets the scale?",
 "With three readings you can only make two adjacent pairs. Keep the older reading on the left.",
 "Place 3, 6 and 10 into bins by hand. Each must belong to one bin, including the last endpoint.",
 "Write down the original positions before selecting scores. Check the case when no score qualifies.",
 "The first day has index zero but readers call it Day 1. Keep the original reading beside each label."
]
const capacity=[
 "Start at total requests. Which group never reaches the workers?",
 "Suppose there are two workers and one waiting slot. A burst of ten misses can only use three places.",
 "Refusals are the misses that cannot be admitted. Do not count a cached reply as a refusal.",
 "Even an idle worker costs credits. Multiply each resource by its price before combining the charges."
]
export function chapterClue(id,j,n){
 if(id==="systems"&&n<4)return capacity[n]
 if(id==="jslibs"&&j>=5&&n<6)return data[j-5]
 if(id==="game"&&n===0)return "Try a move from each end of the board. Limit the destination before storing the new position."
 return clues[id]?.[j]
}
