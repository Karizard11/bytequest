// A first encounter with each Studio subject. The worked rule is visible
// before the optional question. No grade, attempt or saved state is involved.
const cards={
 2:["A path is a folder address. From /home, moving into maps puts you in /home/maps.","From /work, you enter photos. What would pwd print?","/work/photos","/photos","Keep the starting folder. pwd prints the full address of your current folder."],
 3:["Git keeps a list of changes ready to save. Running git add puts the current version of a file on that list.","You stage the word Bay, then edit it to Pier. Which word is ready to commit?","Bay","Pier","The staged copy still says Bay. Another git add would replace it with Pier."],
 4:["A CSV file stores text in rows. In the row Bay,04 the second field starts as the two characters 0 and 4.","Before conversion, what do you read from the field 07?","The text 07","The number 7","Converting to a number would drop the leading zero. Keep the text if it is part of an identifier."],
 5:["A request includes an action called the method and an address called the path. In GET /trips the action is GET.","Which part of POST /bookings is the method?","POST","/bookings","POST tells the server what kind of request it received. The path tells it which resource to use."],
 6:["A primary key identifies one row. Once a table has a row with key 4, another row in that table needs a different key.","A table contains keys 2 and 8. Which key can a new row use?","5","8","Five is unused. Reusing eight would make the identifier ambiguous."],
 7:["Contrast is the difference between text and its background. For this exercise, ordinary text needs a ratio of at least 4.5 to 1.","Which pair meets the target?","5 to 1","3 to 1","Five exceeds the minimum. A higher ratio means a stronger difference between light and dark."],
 8:["A delay of zero means the trip was on time. A missing reading means we do not know how late it was.","For delays of 0, missing and 8 minutes, how many trips have a known delay?","2","1","Both 0 and 8 are measurements. Only the missing entry stays out of the calculation."],
 9:["A UTC offset tells how far a local clock is ahead of or behind UTC. At UTC+2, local noon is 10:00 UTC.","A train leaves at 09:00 in UTC+2. What is that in UTC?","07:00","11:00","Subtract the two hours the local clock is ahead. Both times describe the same instant."],
 10:["Power is a rate. Multiply a steady power in watts by the time in hours to get energy in watt-hours. At 10 W for two hours you get 20 Wh.","How much energy does a steady 60 W produce in half an hour?","30 Wh","120 Wh","Half an hour is 0.5 hours. Multiplying 60 by 0.5 gives 30."],
 11:["A feature is an input used to make a prediction. A target is the answer used to check it.","To predict tomorrow’s sales from today’s visitor count, which value is the feature?","Today’s visitors","Tomorrow’s sales","You know today’s visitor count when making the forecast. Tomorrow’s sales become available later."],
 12:["An object’s local position is measured from its parent. With no turning or scaling, a parent at 3 and offset 2 place the child at 5.","A boat is at 6 and the cabin offset is −1. Where is the cabin?","5","7","Add the signed offset to the boat position. A negative offset moves toward smaller coordinates."],
 13:["A trigger is the event that starts a workflow. A workflow set to start on a push waits until someone sends a revision to the repository.","Which action starts that workflow?","Pushing a commit","Editing a local file","Saving a local edit sends no event to the remote repository."],
 14:["Jobs can finish in a different order from the one they started in. If two start together, the shorter one finishes first.","Job A takes 6 seconds and B takes 2. Both start now. Which finishes first?","B","A","After two seconds B is done and A still has four seconds left."],
 15:["A URL pattern describes the part of a path Django should match. In the root configuration /news/ matches the pattern news/.","Which root pattern matches /trips/?","trips/","/trips/","The starting slash is already accounted for. Keep the final slash."],
 16:["A Flask app has a name. Flask('harbour') creates an app whose name is harbour.","What is the name of Flask('tides')?","tides","Flask","Flask creates the application. The text inside the parentheses supplies its name."],
 17:["A schema describes the fields a request can contain. In seats: int, the field name is seats and int describes an integer.","Which is the field name in party: int?","party","int","Look left of the colon for the name. The type on the right describes acceptable values."],
 18:["A batch groups several examples. A table of 3 examples with 2 measurements each has shape [3, 2].","What is the shape of 4 examples with one measurement each?","[4, 1]","[1, 4]","Count examples first. A single measurement still takes one column."],
 19:["Each row pairs an input with its target. Inputs [2, 4] and targets [3, 5] give the pairs (2, 3) and (4, 5).","With inputs [6, 8] and targets [7, 9], what belongs with 8?","9","7","Eight is the second input. Read the second target to keep the examples aligned."],
 20:["A Figure is the entire picture. Each Axes is one plotting area inside it, with its own labels and lines.","Where do you add a line that belongs only to the left plot?","The left Axes","The whole Figure","Each plot has its own Axes. Choosing the left one keeps the right plot unchanged."],
 21:["A trace describes a series of data. Layout holds settings for the whole chart, including its title.","Where would you change the chart height?","Layout","A data trace","Height applies to the entire chart, even when the chart contains several data series."],
 22:["An assertion checks a claim. If double(2) produces 4, then assert double(2) == 4 passes.","If double(3) produces 6, what happens to assert double(3) == 5?","It fails","It passes","The call finishes normally, but the actual value 6 differs from the expected value 5."],
 23:["A component can calculate a display value from its current data. If capacity is 5 and 2 seats are taken, it shows 3 free.","One more person boards. What should the display show?","2 free","3 free","Recalculate after the change. Five seats minus three occupied leaves two."],
 24:["A route pairs a method with a path. GET /news and GET /trips share the method but have different paths.","Which request matches the route GET /health?","GET /health","POST /health","Check both parts. The path matches in both options, but the second request uses a different method."],
 25:["State is a value a page remembers. A counter that starts at 2 becomes 3 when its button adds one.","The count is now 3. What should two more clicks show?","5","4","The second click starts from the updated count. Three becomes four and then five."],
 26:["A linear scale can turn a value into a width. If 0 maps to 0 pixels and 10 maps to 100 pixels, each unit adds 10 pixels.","On that scale, how wide is a bar for 4?","40 pixels","4 pixels","Multiply four data units by ten pixels per unit."],
 27:["An id names one element. A selector like #name finds the element whose id is name.","Which selector finds an element with id port?","#port","#name","The hash marks an id selector. The text after it must match the element’s id."],
 28:["Reading a JSON document into an object makes each named field available. A Port field containing Bay gives trip.Port the value Bay.","Port contains East and Aboard contains 3. What is trip.Port?","East","3","Read the field named after the dot. Aboard holds the count."],
 29:["Configuration supplies settings at startup. In localhost:5000, the host is localhost and the port number is 5000.","In station:8080, which part is the host?","station","8080","The host identifies the destination. The number identifies a port there."],
 30:["A filter keeps rows matching a rule. For counts 0, 2 and 4, keeping counts above zero leaves 2 and 4.","How many counts survive that rule in [3, 0, −1, 6]?","2","3","Only 3 and 6 are strictly greater than zero."],
 31:["An object can exist in memory before a database contains its row. Saving changes writes a pending addition.","There are two stored tickets. You add one locally without saving. How many are stored?","2","3","The third ticket is pending. A separate database query still sees the two saved rows."],
 32:["A Spring context manages objects called beans. A singleton lookup in the same context returns the same bean each time.","Two callers request the same singleton. How many instances do they share?","1","2","The callers each get a reference to one shared object."],
 33:["In a Maven project file, a tag names a piece of information. The text inside <name>Trips</name> is Trips.","What does <name>Routes</name> supply as the name?","Routes","name","Read between the opening and closing tags. The tag tells you what the text means."],
 34:["assertEquals(expected, actual) checks whether the result on the right matches the value on the left.","A method returns 8. Does assertEquals(6, result) pass?","No","Yes","The test expected six and received eight. That mismatch fails the assertion."],
 35:["A new object may have no database identifier yet. In this example null means no key has been assigned.","A ticket’s id is null. Does it already have an assigned key?","No","Yes","The object exists in memory even though the key is still missing."],
 36:["An owner manages an object’s lifetime. A unique owner can move that responsibility to another variable.","You move ownership from a to b. Which one owns the object now?","b","a","The transfer leaves a empty. The object stays alive while b owns it."],
 37:["An optional value can hold a number or be empty. The number zero is still a value.","A trip has exactly zero free seats. Is that count present?","Yes","No","The count is known. An empty optional would mean there was no count to read."],
 38:["A flag is a single on or off setting inside a number. The lowest bit is on in odd numbers and off in even numbers.","The flag value is 5. Is the lowest bit on?","Yes","No","Five is odd. In binary it is 101, whose last digit is 1."],
 39:["A timer gives readings. Subtract the start reading from the end to find the duration.","The timer starts at 12 and ends at 19 microseconds. What was the duration?","7 microseconds","19 microseconds","Nineteen is the final reading. Seven microseconds elapsed between the readings."],
 40:["A signed count can fall below zero. Capacity 3 minus 5 arrivals gives −2, meaning two people cannot fit.","Capacity is 6 and 8 people arrive. What is the signed count left?","−2","0","Keep the shortage visible by subtracting all eight arrivals."],
 41:["A result can describe success or an error. Ok(0) means the calculation worked and returned zero.","Does Ok(0) represent a successful calculation?","Yes","No","Read the outer label first. Zero is the value inside the successful result."],
 42:["A property is a value kept on an object. If trip.seats is 4, then trip.seats * 2 gives 8.","A trip has 5 seats. What does trip.seats * 2 give?","10","5","Read the property first, then multiply that value by two."],
 43:["A stored property belongs to a particular value. Two trips can have different seat counts.","A has 4 seats and B has 7. Which value does B.seats read?","7","4","The name before the dot selects the trip. The name after it selects the property."],
 44:["A final variable can be assigned once. Reading the stored value repeatedly is allowed.","After final seats = 4, can you read seats twice?","Yes","No","Reading leaves the assignment unchanged. Assigning a new number to seats would fail."],
 45:["A string is text. Quotation marks keep digits as text, so '8' starts as a string even though it looks numeric.","What type is '12' before any conversion?","A string","An integer","The quotes make it text. Converting it to an integer would let you use it as a whole number."]
}
export function warmup(n){
 const [rule,question,right,wrong,why]=cards[n]
 return {rule,question,options:n%2?[right,wrong]:[wrong,right],right,why}
}
export function showWarmup(host,card){
 if(!card)return
 const node=(tag,text)=>{
  const el=document.createElement(tag)
  el.textContent=text
  host.append(el)
  return el
 }
 node("strong","Warm-up · no points at stake")
 node("p",card.rule)
 node("p",card.question)
 const buttons=card.options.map(option=>{
  const button=node("button",option)
  button.type="button"
  button.className="subtle"
  button.onclick=()=>{
   for(const b of buttons)b.setAttribute("aria-pressed",String(b===button))
   result.textContent=(option===card.right?"Correct. ":"The answer is "+card.right+". ")+card.why
  }
  return button
 })
 const result=node("p","")
 result.setAttribute("role","status")
}
