import {decisions} from "./decision-lessons"
import {designReviews} from "./design-reviews"
import {predict} from "./workshop-common"

// Consequences of the advanced examples, including features that the
// teaching interpreters do not implement. These are reasoning checks.
const http=`Write the body before setting a status|A resource was created. Type the HTTP status for Created.|201
Perform all file reads synchronously|Two synchronous callbacks run sequentially for 30 ms each. How many ms of work is this?|60
Resend the accepted chunk immediately|A write accepted the chunk but signalled backpressure. How many copies of that chunk must be resent on drain?|0
Start the promise outside the try block|A rejected lookup reaches catch. How many success responses should this request send?|0
Only the connection number|A successful purchase is retried three times with the same key and body. How many purchases should exist in total?|1
Start an independent timer|A caller cancels both linked reads. How many of their late responses should refresh its screen?|0`
const banks={
 ...designReviews,
 js:`0|A counter starts at zero and returns ++n. After two calls, what does its next call give?|3
The second queued callback|Two resolved promise callbacks print A then B. The script prints X synchronously. Type the combined letters in print order.|XAB
Test label.length to choose a fallback|What does 0 ?? 8 evaluate to?|0
The deleted own value|An object inherits speed 5 and has its own speed 9. After deleting the own property, what speed is visible?|5`,
 front:`Move keyboard focus into the confirmation after every keystroke|An input has focus. A polite status announces Saved without moving focus. Type the element name that still has focus.|input`,
 react:`9|Two updates use setCount(n=>n+2) starting at 3. What is the final count?|7
Its position after filtering|Rows with IDs 20 and 40 trade positions. Which ID should keep a draft entered on row 40?|40
A timestamp generated on every render|Three rows retain their IDs and types during sorting. How many should be remounted solely due to the reorder?|0
Two direct replacements using the same captured value|At count 4, setCount(count+1) runs twice before render. Which value is queued last?|5
Add a second subscription to compensate|An effect opens one listener and correctly cleans up on each change. After five changes, how many active listeners remain?|1
A count copied into state on first render|Seven items arrive and two are filtered out. How many items should a visible-results badge show?|5
Independent selection copies in both children|Two siblings share one selected row. How many authoritative selection values do you need?|1
A random key on every keystroke|A keyed form with an initially empty field switches from user A to B. How many characters from A should remain?|0`,
 ts:`Every union member supports it|What is typeof "17"? Type the lowercase JavaScript result.|string
Assume the result is always a number|A first-item helper returns xs[0] on an empty array. Which JavaScript value comes back?|undefined
A comment declaring text|Which typeof result allows trim on an unknown primitive? Use one lowercase word.|string
Whenever the loading spinner is visible|A union contains ready with data and loading without it. Type the kind that permits data access.|ready
Append punctuation to the missing value|What does undefined ?? "Guest" produce? Type the displayed name.|Guest
A date converted to its year|A generic first helper receives [12,19]. Which number does it return?|12
Another writable alias|How many entries does [3,7] as const hold?|2
Only change the static return annotation|A record has id, nickname and internalNote. You construct {id: row.id}. How many own fields leave the client?|1`,
 node:`Send the promise object as the file contents|A read resolves to " Ada ". How many characters remain after trim()?|3
`+http,
 back:`Request a fresh key after every timeout|A two-seat order succeeds and a retry reuses the same key and body. How many seats should be reserved in total?|2
`+http,
 db:`Unique trip alone|Rows (1,6), (2,6), (1,6) are attempted in order with UNIQUE(trip,seat). How many inserts succeed?|2`,
 cs:`Expose a public field alongside the property|A wallet starts at 4 and accepts only positive credits. After Credit(3) then Credit(-2), what is its balance?|7
Use an empty string|What is the value of (int?)0 ?? 9?|0
Replace every item with its position|Double [3,5], then keep numbers above 5. What is their sum?|16
Store the query until next week|An all-rows query is materialised with three rows. Two more arrive later. How many remain in the snapshot?|3
Add a listener each time it fires|Two identical subscriptions receive one event. How many handler calls occur before cleanup?|2
The number of pending tasks|A Task<int> completes with 12. What number is available after await?|12
An empty string|An empty array uses 9 when there is no first item. What is returned?|9
Test only the original hardware|The alert threshold is 80 inclusive. A fake returns 79. Type alert or safe.|safe
Only in one user interface|Stock starts at 8. A method rejects −2 and accepts +3. What is the new stock?|11
A public set accessor|A ticket has an init-only number. How many assignments to that property can a caller make after construction?|0
Compare only creation timestamps|Two value records contain the same coordinates. How many distinct points are in a set?|1
Reassign only the outer record|A list of three items is copied. The new list gets one more item. How many entries are in the old list?|3
When the value is below one|The series is [0, null, 3, null]. How many entries lack a measurement?|2
A paid existing reservation|Of three existing reservations, only two are paid. A fourth lookup is missing. How many may ship?|2
When the report is reopened|A materialised list has 7 rows. Its source loses 2 later. How many rows does the list still hold?|7
A nonnullable zero for every missing value|A lookup returns null. What does id ?? -1 produce?|-1
Rely on later garbage collection|A using scope is entered once and exits by return. How many times does the scope call Dispose?|1
Replace the page title|Each visit registers one handler and each close unregisters it. How many remain after the last close?|0
Only after publishing|Cancellation is noticed after batch 2 out of 5. How many batches can be skipped?|3
After starting the slower request|Two concurrent reads start together and take 6 and 9 ms. How many ms until both finish, ignoring overhead?|9
Use a default number to infer absence|A dictionary contains a key set to 0. Type the lowercase Boolean returned by TryGetValue for that key.|true
IComparable|Which cleanup method does IDisposable guarantee? Type its name without parentheses.|Dispose
void with a timer|A save returns Task and no value. How many result values does a successful await provide?|0`,
 cpp:`Only at program shutdown|Two local streams leave scope normally. How many local stream destructors run there?|2
A raw writable pointer with no size|A vector is passed by const reference for inspection. How many vector copies does the parameter passing require?|0
Both pointers still own the same value|A unique pointer moves from a to b. How many owners remain?|1
An unowned pointer from data()|A local vector with five elements exits its scope. How many elements remain owned by that vector?|0
Copy the unique pointer into two owners|A resource moves A to B to C. Which variable now owns it?|C
A writable reference used to change the caller|A const reference observes a vector of length 4. How many elements are copied by binding the reference?|0
An iterator into the old buffer|A string copy stores "bay" before its source expires. How many characters does the copy keep?|3
Keep the old iterator until the next loop|Reallocation invalidates three old iterators into a vector. How many remain usable?|0
Always use the final element|A vector holds six entries. What is its largest valid index?|5
By reference to a local that has expired|A callback captures rate 3 by value. The original later becomes 5. Which rate does the callback hold?|3
An arbitrary measurement of zero|A missing optional uses value_or(7). What value is reported?|7
Static|Which destructor keyword supports polymorphic deletion through a public base destructor? Type the keyword.|virtual
Insert a default entry before checking|A map of size 3 receives a find call for a missing key. What size remains?|3
Call reserve again|An empty vector reserves 10 slots. What is its size immediately afterwards?|0
A number read from a file at runtime|The compile-time extent is 3 * 4. How many elements fit?|12`,
 java:`Make the balance field publicly writable|A wallet has 4 credits. A request to spend 5 is rejected. What is the unchanged balance?|4
Compare the object references alone|What does "GO".equals(null) return? Type true or false.|false
Replace all readings with their indexes|Keep the numbers in [3,5,7] that are at least 5 and multiply each by 2. What is the sum?|24
A direct reference to the backing list|A snapshot holds 3 stops. The source later adds 2. How many stops does the snapshot show?|3
Compare object allocation times|Two Strings have separate storage and the same characters. What does equals return? Use lowercase.|true
A combination of mutable status and price|The ticket status changes twice while the ID stays fixed. How many keys represent this ticket when keyed only by ID?|1
A mutable container without equality overrides|Two identical fare records are inserted in a set. What is its size?|1
Close only on the success path|Two successfully opened resources are in try-with-resources. An exception occurs. How many should close?|2
An array of primitive bytes|A List<String> has 4 entries. Another is added through its mutable implementation. What is size() now?|5
Insert a new arbitrary subtype|A read-only total sees numeric values 3, 2 and 8. What sum should it report?|13
Reuse the consumed stream|Each report requires one terminal operation. How many fresh streams do three reports need?|3
Build the fallback before checking the optional|A present value uses orElseGet. How many times is its supplier called?|0
Read, add and write in separate unprotected steps|A counter starts at 3. Two atomic increments complete. What value remains?|5
Round a binary float before parsing|In cents, what exact amount does decimal text "2.30" represent?|230
Suppress the exception and report success|A file could not be opened. How many successful imports should be recorded?|0`,
 rust:`Require an owned String for every read|A function reads a label by shared reference. How many times does ownership move to that function?|0
The string "None"|What is None.unwrap_or(8) for an optional integer?|8
Panic for every rejected edit|A parser returns Result. Which variant carries a failure? Type its name.|Err
Make an owned clone on every inspection|A borrowed ASCII string contains "port". What is its byte length?|4
Hold both mutable references for later use|How many active exclusive mutable borrows of the same value can coexist here?|1
Only the success value|Which Result variant carries a parsed number? Type its name.|Ok
End the whole application|A function propagates an error with ?. How many later statements in that function run on that path?|0
Consume the collection with into_iter|A list has 4 elements. After a shared iteration with iter(), how many remain?|4
A wildcard that accepts future variants silently|An enum has three variants. With one explicit arm per variant, how many arms cover every variant?|3
A specific concrete integer type|Which trait supports normal {} formatting? Type its name.|Display
A reference to an expired local|A function returns newly built owned UTF-8 text. Name the standard owned string type.|String`,
 go:`An unbuffered channel with no receiver|A channel has capacity 3 and two values are queued. How many more sends can complete without a receive?|1
Treat a zero as failure|A successful call has no error. Which Go value does err hold?|nil
Check that count is positive|An existing map entry stores 0. What is ok in a two-result lookup? Use true or false.|true
Print a success summary before checking err|A read returns an error and no usable rows. How many rows should be processed as complete?|0
Keep another slice over the original array|A slice [4,5] is copied into independent storage. The original first item becomes 7. What is the copy’s first value?|4
Defer every close until the entire import finishes|An open file is closed on return from a per-file helper. How many files remain open from that helper after it returns?|0
A guessed sleep duration|A WaitGroup starts at 3. Two workers call Done. How many completions remain?|1
One unbounded goroutine per item|Eight jobs feed a pool of three workers. What is the maximum number running at once?|3`,
 lua:`4|A dense Lua sequence holds five items. What is its last index?|5
Set x to y and then y to x separately|x is 1 and y is 4. After x, y = y, x what does x hold?|4
Stop scanning at the first empty slot|There are 6 numbered slots with a gap at slot 2. How many slots must a complete fixed-range scan inspect?|6
Always use true when a value is falsy|A saved flag is false. Only nil should trigger the default. What flag is loaded?|false
A single global player variable|In a colon method, type the name of the implicit receiver.|self
One shared global counter|Two separately created counters start at zero. One increments once. What is the other value?|0
Discard both values on failure|A load returns nil and an error message. How many return values are provided?|2`,
 ruby:`each without an output accumulator|[2,4,8].map halves each entry. How many output entries are there?|3
nil|What does fetch(:seats, 8) return on an empty hash?|8
A loop that discards every converted result|[2,3].map doubles each item. What is the final item?|6
For every entry, including present keys|A key exists with value false. How many times does fetch run its fallback block?|0
One value overwriting each previous entry|Three names have lengths 2, 3 and 2. How many groups result when grouped by length?|2
Always replace falsy values|A preference is false. What does false.nil? return? Use lowercase.|false
sort! on the original array|[3,1,2] is sorted with sort and its returned array discarded. What is the first original entry?|3`,
 php:`Compare the first character only|What does the strict comparison "0" === 0 return? Use lowercase.|false
A replacement string for any falsy input|A form contains "0". What is its string length after a null-coalescing fallback?|1
Convert every missing field to an empty string|An array contains a key with value null. Does array_key_exists say the key exists? Use lowercase.|true
Remove the field|There are zero remaining seats. What should the integer 0 ?? 3 yield?|0
An array containing a single zero|Which type does the quoted value "0" have? Use the lowercase type name.|string
Assume all null results indicate invalid syntax|Valid JSON null is decoded with JSON_THROW_ON_ERROR. How many exceptions are raised?|0
A second fresh index variable|A by-reference foreach completes over a nonempty array. How many references can its last loop variable retain to an element?|1`
}
export function improveReview(c,r,model,question){
 const original=model.tasks[0]
 if(!original?.choices||original.choices.length!==2||!banks[c.id])return model
 const [wrong,source,answer]=banks[c.id].split("\n")[r.reviewIndex].split("|")
 const feedback=decisions[model.focus]
 const item=question(original.prompt,original.answer,[original.choices.find(s=>s!==original.answer),wrong],feedback?.[1]||original.why)
 item.guide=original.guide
 item.feedback={...original.feedback,[wrong]:"Trace the example with the changed input. Check when the value is read and what can still change it."}
 const write=predict(item.guide,[source,answer,feedback?.[0]||item.guide.trace||item.guide.idea])
 return {...model,revision:"reason2",tasks:[write,item,...model.tasks.slice(1)]}
}
export function installReviews(c){
 if(!Object.hasOwn(banks,c.id))return
 let index=0
 for(const r of c.lessons.slice(100,c.mainCount)){
  if(r.kind!=="Specialist"&&r.kind!=="Language lab")continue
  const t=r.studio.make((prompt,answer,others)=>({choices:[...new Set([answer,...others])]})).tasks[0]
  if(t?.choices?.length===2)r.reviewIndex=index++
 }
}
