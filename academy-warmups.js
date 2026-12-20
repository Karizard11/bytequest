// The rule is visible before both choices. These are separate from the
// graded example, so a learner can practise a smaller decision first.
const topics={
 ds:[
 ["A stack takes the newest item first. In a history of red then blue, undo removes blue.","You chose grey, gold, then teal. Which colour returns after one undo?","Gold","Grey","Teal comes off the top. Gold is now the newest remaining choice."],
 ["A queue serves the oldest arrival first. Moving the first ticket to the back gives the second ticket its turn.","Tickets arrive as 7, 2, 5. Move 7 to the back. Who is first?","2","5","The line now reads 2, 5, 7. The numbers are names, not priorities."],
 ["A folder name takes you down one level. Two dots take you up one level, stopping at the root.","From the root you enter art, then icons, then go up once. Where are you?","/art","/","Going up removes only icons. Another step up would reach the root."],
 ["A slice includes its starting position and stops before its end. Positions start at zero.","What does [4, 6, 8, 9][1:3] keep?","[6, 8]","[6, 8, 9]","Positions 1 and 2 stay. The item at position 3 is outside the slice."],
 ["A history with room for two events drops the oldest when a third arrives.","Events arrive as A, B, C, D. What remains?","C, D","A, B","C displaces A and D displaces B."],
 ["A frequency table adds one to a label’s count every time it appears.","In red, blue, red, red, how many times does red appear?","3","2","There are two distinct colours. Red itself occurs three times."],
 ["A run contains equal neighbours. In A, A, B there are two runs.","How many runs are in A, B, A, A?","3","2","The two groups of A are separated by B. Only the last two entries share a run."],
 ["A set contains each identifier once. Two scans of bin 3 still mark only one bin occupied.","Bins 1, 2 and 3 are available. Scans show 2, 2, 1. Which bin is free?","3","None","The second scan of 2 leaves the same two occupied bins."],
 ["A breadth-first search visits all immediate neighbours before going one step farther.","A leads to B then C. B leads to D. After A and B, where do you go?","C","D","C was already waiting when D joined the queue."],
 ["In a two-way map a link can be followed in either direction.","A links to B, and B links to C. How many direct neighbours does B have?","2","1","B can go directly to A or C."]
 ],
 algo:[
 ["An insertion position is the gap before the first value at least as large as the target. Start counting gaps at zero.","Where does another 5 belong in [2, 5, 5, 8]?","1","3","Only 2 is smaller. Insert before the first 5 to keep the earliest position."],
 ["A sliding pair drops its first value and takes the next one. Moving from [2, 3] to [3, 7] changes the sum from 5 to 10.","For [4, 1, 6], what is the second pair’s sum?","7","11","Remove 4 from the first total, then add 6. Only 1 and 6 remain."],
 ["A stack visits the last neighbour put on it first.","To visit B before C, which one should you push first?","C","B","Push C, then B. B is now on top."],
 ["Distance along a line is the size of the gap between two positions. A tie goes to the smaller index.","From position 2, both 1 and 3 are open. Which wins?","1","3","Each is one step away. The tie rule selects 1."],
 ["One bubble pass compares neighbours from left to right, swapping them when the larger comes first.","What happens to [3, 2, 1] after just one pass?","[2, 1, 3]","[1, 2, 3]","Swap 3 and 2, then 3 and 1. Another pass is needed to order 2 and 1."],
 ["Merge two sorted lists by taking the smaller front item each time.","After taking 1 from [1, 8] and [3, 4], what comes next?","3","8","Compare the new front 8 with 3. Three goes first."],
 ["Find a peak in each half and take the higher one. If heights match, keep the earlier position.","[2, 9] and [9, 5] are the halves. Which half holds the first peak?","Left","Right","Both reach 9. The left half reaches it earlier."],
 ["Each crate can belong to one pair. Once a pair matches the target, remove both crates from consideration.","With weights 1, 2, 3 and a target of 4, how many pairs can you make?","1","2","Use 1 and 3. The remaining 2 cannot be paired with itself."],
 ["A shared pack size divides both quantities without leftovers.","Which size divides both 12 and 18?","6","9","Twelve makes two packs of six, and eighteen makes three. Nine would leave three from twelve."],
 ["An earlier event can affect a later one. A later value cannot change an earlier decision.","In [8, 6, 3], can you gain by buying at 3 and then selling at 8?","No","Yes","The 8 happened first. Skipping every trade leaves the best gain at zero."]
 ],
 regex:[
 ["[A-Z] matches one uppercase letter. Adding + repeats that match one or more times.","Which part of abCD2 does [A-Z]+ find?","CD","abCD","The lowercase letters are skipped and the digit ends the run."],
 ["^ checks the start and $ checks the end. Together they require the whole input to match.","Does ^AB$ match XAB?","No","Yes","X comes before AB, so A is not at the start."],
 ["The number in braces gives a repeat count. [0-9]{2} matches exactly two digits in a row.","Which text fits ^Q[0-9]{2}$?","Q07","Q7","The leading zero is a digit, so 07 fills the two positions."],
 ["A word boundary lies between a word character and a non-word character. An underscore counts as a word character here.","Is there a word boundary between A and _ in A_B?","No","Yes","Both sides count as word characters."],
 ["An unescaped dot matches many characters. A backslash before the dot makes it literal.","Which pattern requires a decimal point?","3\\.5","3.5","The escaped dot excludes 3x5. The plain dot would accept it."],
 ["[^,]+ takes one or more characters other than a comma.","What does it find first in red,blue?","red","red,blue","The comma is the first excluded character."],
 ["A backreference repeats the exact text captured by a group. In (.)\\1 the second character must equal the first.","Which pair matches (.)\\1?","TT","TA","The first T is captured. The reference requires another T."],
 ["A vertical bar separates alternatives. Parentheses keep those alternatives together.","Does ^(red|blue)$ accept redder?","No","Yes","After red the end anchor must match immediately."],
 ["A lookahead checks the next text without taking it into the match.","What does A(?=B) select in AB?","A","AB","The B must be present, but the selected span ends after A."],
 ["A noncapturing group (?:...) groups a pattern without adding a captured value.","How many groups capture text in ^(?:ID-)([0-9]+)$?","1","2","Only the digits are captured. The prefix still has to match."]
 ]
}
const basics={
 fp:["Spread copies array entries into a new array. A new item can go before or after those entries.","If a is [2, 5], what does [8, ...a] contain?","[8, 2, 5]","[2, 5, 8]","Read from left to right. The 8 goes in first and the original array stays unchanged."],
 data:["A row can exist even when its measurement is missing. A recorded zero still counts.","A column holds 2, missing, 0 and 4. How many measurements were recorded?","3","4","Four rows exist, but only three contain a measurement."],
 science:["A table’s shape lists rows first, then columns. Each row here is one time and each column is one sensor.","Three times and two sensors give which shape?","[3, 2]","[2, 3]","The three observations form the rows. Two readings sit side by side in each one."],
 ml:["Training examples teach the model. Later examples test how well it predicts unfamiliar outcomes.","There are 8 rows and the final 3 are held back. How many may the model learn from?","5","8","The final three are reserved. Only the first five belong to training."],
 solar:["Elevation measures up from the horizon. Zenith measures away from directly overhead. The two angles add to 90 degrees.","At an elevation of 30 degrees, what is the zenith angle?","60°","30°","Subtract 30 from 90. Both angles describe the same direction."],
 pi:["A digital switch has two states. In this simulation 1 means pressed, 0 means released.","The last two switch samples are 1, 0. What happened?","A release","A press","The value changed from pressed to released."],
 arduino:["A digital input describes a state. An analog reading describes a level, such as the brightness of a light.","Which reading can take the value 511 in this lab?","Analog","Digital","The simulated analog sensor ranges from 0 to 1023. The button has only two levels."],
 stm32:["A one-second cycle repeats every 1,000 milliseconds. The first half runs from 0 through 499.","At 1,250 milliseconds, which half of the cycle are you in?","First","Second","Remove one complete cycle. The remaining 250 is below 500."],
 i2c:["The last bit of an address byte indicates direction. A write uses twice the device address. A read adds one to that value.","A device has address 9. Which byte requests a read?","19","18","Double 9 to get 18. Add the read bit to make 19."],
 rs485:["In this simulation we subtract B from A. The sign says which input is higher.","If A is 150 and B is 400, what is A minus B?","−250","250","A is lower. The difference has a size of 250 and a negative sign."],
 modbus:["A unit ID picks the meter. A register address picks a storage location inside that meter.","To read another location on the same meter, which value changes?","Register address","Unit ID","Keep the same meter selected and change the location."],
 netplus:["In this IPv4 example /24 fixes the first three numbers of the network address. The final number identifies a host.","Which address shares the network of 192.0.2.8/24?","192.0.2.19","192.0.3.8","Only the last number may differ in this /24 example."],
 devops:["A revision identifies one version of the code. A check applies to the version it tested.","A passed its tests. A new edit creates B. Which version is known to have passed?","A","B","B has different code. Run the checks again on that version."],
 containers:["A base image supplies the starting files. COPY adds files from your build folder.","Which instruction brings a local file into the image?","COPY","FROM","FROM chooses the base. COPY can add your program to it."],
 iac:["A plan compares what exists with the state you requested. The plan describes changes before they happen.","Two workers exist. You request three. How many must be added?","1","3","The existing two already count toward the desired total."],
 sre:["Each request is a row. In this simulator only a completed booking marked ok counts as good.","What fraction is good in ok, partial, ok, failed?","2 of 4","3 of 4","Partial still belongs in the total, but only two bookings completed."],
 front:["A label tells a reader what a value means. In Seats left 4, the number is the part that changes.","After one booking, which part needs replacing?","4","Seats left","The label still describes the new number 3."],
 react:["JSX uses braces to read a JavaScript value. Plain text stays literal.","With name set to Bay, what appears inside <p>{name}</p>?","Bay","name","The braces ask JavaScript to look up name."],
 db:["A unique key can occur only once in its table. A new row needs a different key.","Code BAY is already taken. Can a second row reuse it if its id is different?","No","Yes","A uniqueness rule on code checks code independently of id."],
 back:["A handler receives a method and a path. A rule that only allows GET checks the method first.","A POST arrives at the right path. Does it meet the GET rule?","No","Yes","The path matches but the method does not."],
 qa:["Boundary tests use values on either side of the point where a rule changes.","A discount begins at 20. Which pair most closely checks the change?","19 and 20","20 and 21","Nineteen is just below the limit. Twenty is the first value that qualifies."],
 three:["In this scene Y points up. A box with height 2 reaches one unit above its centre.","If its centre is at Y = 4, where is the top?","Y = 5","Y = 6","Add half the height to the centre."],
 blender:["In this scene Z points up. The bottom of a sphere sits one radius below its centre.","A sphere has radius 2 and centre Z = 5. Where is its bottom?","Z = 3","Z = 1","Subtract the radius once. Subtracting the full diameter would put you below the sphere."]
}
export function academyWarmup(id,j,index){
 if(index!==0)return
 const row=topics[id]?.[j]||(!j&&basics[id])
 if(!row)return
 const [rule,question,right,wrong,why]=row
 return {rule,question,right,why,options:(id.length+j)%2?[right,wrong]:[wrong,right]}
}
