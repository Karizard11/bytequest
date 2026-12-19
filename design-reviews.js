// Preserve the original specialist cases and check a consequence first.
// Each row has an alternative action, a transfer question and its answer.
export const designReviews={
 trainai:"The final delay printed at arrival|A prediction is made before departure. How many actual arrival times from this trip are available then?|0",
 llmai:"A randomly chosen word outside the sequence|For the sequence sun sky bay, how many adjacent token pairs can you train on?|2",
 ragai:"Change the answer style without inspecting the source|A search returns five documents. Two are useful. What is precision as a decimal?|0.4",
 agentai:"Retry immediately using a new booking identifier|The same successful booking is requested twice more with the same key. How many new reservations should those retries create?|0",
 evalai:"Compare only total latency across all requests|A noisy subset has 8 correct responses from 10 tests. What is its accuracy as a decimal?|0.8",
 objjava:`Wrap a shared list only after returning it|A snapshot is taken with two stops. Its owner adds two more. How many stops are in the snapshot?|2
Compare the two object identities|Two separately created strings both contain Bay. What does equals return? Use lowercase.|true
Use a changing balance in the hash|Two equal tickets have the same ID. How many entries remain after adding both to a HashSet?|1
Use object identity alone|Two fare records have identical primitive components. What does equals return? Use lowercase.|true
Close the file only after a successful read|Two resources opened successfully. Processing throws inside try-with-resources. How many close calls follow?|2
Accept only a particular custom list class|An operation demands an ArrayList. Can it also receive a LinkedList directly? Type yes or no.|no
Insert an arbitrary Number before reading|How many non-null values can be safely added to a List<? extends Number> without knowing its element type?|0
Keep the same consumed stream for both reports|Two terminal operations run on independent streams. How many streams are needed?|2
Compute both fallbacks up front|An Optional contains 7. How many times does orElseGet call the fallback supplier?|0
Make the counter volatile and leave the increment unchanged|Two workers perform 50 atomic increments each from zero. What is the final count?|100
Round a float after every conversion|How many cents are in three exact decimal amounts of 0.10?|30
Suppress failures and return stale contents|A missing file enters catch. How many statements after the failing read still execute inside that try block?|0`,
 objcs:`Expose an unrestricted setter and validate only in the UI|A private setter rejects any negative balance. A change from 7 to -1 is rejected. What remains?|7
Use a mutable public field|After construction, how many ordinary direct assignments to an init-only property are allowed?|0
Compare references exclusively|Two value records contain equal integer fields. What does == return? Use lowercase.|true
Copy only the field holding the list reference|A deep copy holds three tracks. Two tracks are added only to the copy. How many tracks are in the original?|3
Use zero as the missing sentinel|An int? contains 0. What does HasValue return? Use lowercase.|true
Read a member before checking for null|A null object is tested against a non-null property pattern. What is the result? Use lowercase.|false
Re-enumerate the live query for every display|ToList copies four rows. A fifth row arrives at the source. How many rows are in the copy?|4
Use FirstOrDefault on a plain sequence of integers|No matches exist in a sequence of nullable integers. Type the default result in lowercase.|null
Keep it alive until process exit|A using block ends before a calculation. How many times has the resource been disposed by that block?|1
Subscribe again on each refresh|A page starts with no subscriptions. Five opens each subscribe once and five closes unsubscribe once. How many remain?|0
Create a separate unused token|A loop checks cancellation before every batch. Cancellation is already requested at entry. How many batches start?|0
Start the second operation only after awaiting the first|Two independent waits take 3 and 7 seconds and start together. Ignoring overhead, when are both finished in seconds?|7
Read the indexer and catch every failure|How many dictionary calls are required to get a missing entry with TryGetValue?|1
Constrain the type to any reference type|Which .NET interface supplies Dispose? Use its short name.|IDisposable
Complete immediately after starting the save|How many ordinary Task objects can the caller await from an async void method?|0`,
 objcpp:`Release only on the success path|A scoped owner leaves its block early. How many times should its destructor run?|1
Copy the raw pointer into two deleting owners|After transferring a unique_ptr into a queue, how many owners should still own that allocation?|1
Pass the entire vector by value|How many copies of the vector are needed to bind a const reference to an existing vector?|0
Keep a view after releasing the owning buffer|A view references a destroyed buffer. How many characters may safely be read through it?|0
Increment the old iterator until it points inside the new block|A vector reallocated. How many old element iterators remain valid?|0
Use an unchecked index and catch all exceptions|A vector contains three elements. What is its largest valid index?|2
Use a reference to the changing rate|A lambda captures rate 4 by value. The outside rate becomes 9. What does its original capture contain?|4
Reserve zero as a missing marker|An optional<int> holds 0. What does has_value return? Use lowercase.|true
Use a nonvirtual destructor and rely on the pointer type|One derived instance is deleted through a base with a virtual destructor. How many derived destructors run?|1
Read a missing entry with operator[]|A map contains 3 entries. After calling find on an absent key, how many remain?|3
Treat reserved storage as initialized elements|An empty vector reserves 40 slots. What does size return?|0
Read the extent from standard input|An array has extent 2 * 6. How many elements are constructed?|12`,
 three:"Create a new geometry and keep the shared material|Two meshes share one material. Change its colour. How many meshes show that change?|2",
 blender:"Select every mesh before moving the new one|How many objects should move if a script changes only the newly created post?|1",
 workai:"Substitute the date of the previous message|A record lists two times and no date. How many dates can you verify from it?|0",
 promptai:"Copy the time into the port field|Your schema uses null for missing data. The gate is absent. Type its JSON value.|null",
 vibeai:"Try two identical readings|Three readings sum to 12. What is their correct mean?|4",
 engai:"Run a single booking once and inspect the confirmation|A booking succeeds and the same request ID is retried. How many bookings should exist?|1",
 skillai:"Check only the exported filename|A skill incorrectly activates on 3 of 8 excluded requests. How many false positives occurred?|3"
}
