export const maths=[
["Decisions and truth tables","logic","A condition is a question with a true (1) or false (0) answer. A truth table lists all the answers for every combination of inputs. A and B are the two inputs here.",`
Name a condition|If a ferry sails only when a seat is free, the condition seats > 0 asks whether the count is greater than zero. With 2 seats the answer is 1.|There are 0 seats. What is seats > 0? Enter 1 or 0.|0|Zero is equal to zero. It does not exceed it.|Compare zero with zero. Does the test allow equality?
Reverse a decision|NOT swaps true and false. When A is 1, NOT A gives 0. Write the word before the input.|A means sold out. A is 0. What is NOT A?|1|The boat still has seats, so the opposite of sold out is true.|Flip the sold-out bit once. Compare the result with the original input.
Require two checks|A AND B is 1 only if both inputs are 1. Setting either input to 0 closes the gate.|A is 1 and B is 0. What is A AND B?|0|The missing second condition keeps the gate shut.|Try the matching row in the table. Both inputs must be true.
Accept either pass|A OR B allows either input and also accepts both. Out of the four rows, only 00 fails.|How many rows in the truth table pass A OR B?|3|The rows 01, 10 and 11 each have a true input.|Check the two mixed rows as well as the row with two true inputs.
Choose exactly one|A XOR B accepts different bits and rejects matching bits. This can enforce a single choice of two routes.|Both routes are selected. What is 1 XOR 1?|0|The rule requires exactly one selection.|Check whether the two selections are different.
Skip unnecessary work|In many languages AND stops when the first test fails. OR stops when the first test succeeds. This is called short-circuiting.|The first input of OR is 1. Must the program check the second input? Enter yes or no.|no|The result is already true regardless of the second test.|Try both possible values for the second input. Can either one change the result?
Write an entry rule|Use NOT to flip an input before combining it. For example (NOT A) AND B asks for B while A is false. Try your rule on all four rows.|A means ticket held. B means cancelled. Write a rule that admits only ticket holders whose tickets are still valid.|A AND NOT B|The only admitted row has A true and B false.|Test the cancelled case even when someone holds a ticket. Only one row should pass.
Group a decision|Parentheses group a calculation. NOT (A AND B) rejects only the row where both inputs are true. Its opposite accepts only that row.|Write an expression that accepts a visitor when neither A nor B is true.|NOT (A OR B)|The inner OR detects any true input. Flipping it leaves only 00.|First detect that at least one input is true, then reverse the result.
Move a negative inside|De Morgan’s rule turns NOT (A AND B) into (NOT A) OR (NOT B). Flip each input and swap AND with OR. The reverse swap works too.|Rewrite NOT (A OR B) with AND and two separate NOT operations.|NOT A AND NOT B|Neither input may be on. Both individual negatives must be true.|Flip each input separately. Combine them using the opposite of OR.
Build an exclusive gate|A OR B includes the case where both inputs are true. Combine that test with a second condition that excludes the unwanted row.|Write a rule for exactly one true input using AND, OR and NOT. Do not use XOR.|(A OR B) AND NOT (A AND B)|The first group removes 00. The second removes 11. Both remaining rows pass.|Start with the inclusive rule. Exclude the row where both inputs are on.
`],
["Sets and relationships","sets","A set contains distinct items. Order does not matter. A relation connects items using pairs. Here each comma separates two names.",`
Remove repeats|A set stores one copy of each member. The list Jo, Bo, Jo becomes the set Jo, Bo.|How many different names occur in Ada, Jo, Ada, Jo, Kim?|3|Ada and Jo each appear twice but each contributes just one member.|Cross out every repeat after the first time each name appears.
Look up membership|An item is a member if it appears in the set. In our lab uppercase Blue and lowercase blue are different text.|Is Blue a member of red, blue, green? Enter yes or no.|no|Only the lowercase spelling is present.|Compare the capital letter with the spelling stored in the set.
Combine lists|Union keeps every name that appears on either list, counting shared names once. A,B together with B,C gives A,B,C.|How many names are in the union of A,B,C and B,C,D?|4|Start with three names. Only D is new.|Start with the first list and add only new items from the second.
Find the overlap|Intersection keeps only items found on both lists. The overlap of A,B and B,C is B.|How many names belong to both Jo,Bo,Sam and Sam,Jo,Li?|2|Jo and Sam occur on both lists.|Underline every name in the first list that also appears in the second.
Find missing jobs|A minus B keeps members of A absent from B. If A is all jobs and B is done jobs, the result lists unfinished work.|A is pack,load,sail. B is pack,sail. Which job remains?|load|Pack and sail were removed from the original list.|Cross completed jobs off the first list. Read the remaining name.
Check a subset|A is a subset of B when every item from A is in B. Equal sets also meet this rule.|Is A,C a subset of C,B,A? Enter yes or no.|yes|Both required names are present regardless of order.|Check the two required items independently. Ignore extra items.
Make ordered pairs|A pair keeps its order. The pair Jo,boat means Jo owns boat. Reversing it gives boat owns Jo and changes the relationship.|Do (red,blue) and (blue,red) represent the same ordered pair? Enter yes or no.|no|The values have swapped roles.|Give the first position and second position different jobs.
Build a product|A Cartesian product pairs each left item with every right item. Two shirts and three hats give six outfits.|Four docks and three routes are paired in every possible way. How many pairs result?|12|Each dock has three possibilities, giving four groups of three.|Count possible routes for one dock first. Repeat for every dock.
Join on a key|In a database a key can identify a person. A join with a matching rule pairs rows only when their keys match. Without a rule all pairs can appear.|Two riders and five tickets are combined with every possible pairing. How many rows appear?|10|Each of the two riders is paired with every ticket.|Draw one row per rider. Each row has space for every ticket.
Count matched rows|A join can reuse one person for several matches. One rider with key 4 and two tickets marked 4 produce two result rows.|Riders have keys 1 and 2. Tickets carry 1, 1, 2 and 3. How many rider-ticket pairs have equal keys?|3|Rider 1 matches twice and rider 2 once. Ticket 3 has no matching rider.|Match tickets one by one. Two different tickets can match the same rider.
`],
["Remainders and wraparound","clock","The remainder is what stays after removing complete groups. For non-negative whole numbers, a % b gives that remainder after division by b. The divisor b must be positive here.",`
Remove full groups|Eleven passengers fill two groups of four with three left over. Write 11 % 4 to get 3.|What is 14 % 4?|2|Three groups use twelve places, leaving two.|Subtract the largest multiple of four that fits.
Test for an exact fit|A remainder of zero means the group size divides the total exactly. An even number leaves zero after division by two.|Is 27 even? Enter yes or no.|no|Thirteen pairs use twenty-six items and leave one.|Try making pairs and check whether a single item is left.
Wrap a clock|On a 24-hour clock the hour after 23 is 0. Add the elapsed hours and take the remainder after dividing by 24.|A trip starts at hour 21 and takes 6 hours. What hour appears at arrival? Enter 0 through 23.|3|The total is 27. Remove one full day.|Add the trip length first. Subtract a full day if you reach midnight.
Shift a local time|A fixed offset adds hours to a reference clock. When moving backwards add a full day before taking the remainder to avoid a negative input.|Reference hour 2 moves back 5 hours. Which hour is it locally on a 24-hour clock?|21|Add twenty-four before subtracting five. The local date is one day earlier.|Move back to midnight. Continue counting backwards from the previous day.
Loop through a list|For a list of length 4 the valid positions are 0,1,2,3. Move forward with (position + 1) % 4.|A five-item list is at position 4. Which position comes next?|0|Five wraps to the first position.|Compare the next position with the length of the list.
Overwrite a slot|A circular buffer reuses a fixed list of cells. Item number 0 uses slot 0. Item n uses slot n % size.|Which slot receives item number 11 in a three-slot buffer?|2|Items 2, 5, 8 and 11 share the same slot.|List slots 0, 1 and 2 over and over. Start numbering items at zero.
Round pages up|A partly filled page still counts. The function ceil rounds up to the nearest whole number, keeping exact integers unchanged. For 7 rows of size 3 use ceil(7 / 3) = 3 pages.|How many pages hold 21 results at 5 per page?|5|Four pages hold twenty. The last result needs a fifth page.|Work out how many results remain after four full pages.
Find a page index|For positions starting at zero, floor rounds down. With four items per page, item at position 5 is on page index floor(5 / 4) = 1.|With ten items per page, which zero-based page index contains item position 30?|3|Indices zero, one and two cover positions 0 through 29.|The first position on each page is a multiple of ten. Label the first page zero.
Handle leap years|In the Gregorian calendar a year divisible by 4 is a leap year except centuries, which must divide evenly by 400. The year 1900 fails that last test.|Is 2000 a leap year? Enter yes or no.|yes|Two thousand is five complete groups of four hundred.|Check the century exception by dividing the year by four hundred.
Design a rotating turn|Number players from 0. Starting at position 2 and moving 4 turns in a group of 5 lands on (2 + 4) % 5 = 1.|A game starts at player 3 of six numbered 0 through 5. Who plays after 17 moves?|2|Twenty divided by six leaves two. Full laps make no difference.|Add the moves to the starting position before taking the remainder.
`],
["Counting and growth","growth","An operation is one step of work. Let n stand for the input size. Compare the number of steps as n changes while keeping the rule the same.",`
Multiply independent choices|If each of two tops goes with all three hats, there are two times three outfits.|Three boats can each fly any of four flags. How many boat and flag combinations exist?|12|Every boat contributes four possibilities.|Choose the boat first. For that boat count the possible flags.
Count repeated choices|For each independent yes or no choice the total doubles. Three choices have 2 × 2 × 2 = 8 possible patterns. We write this as 2³.|How many patterns do five yes or no switches have?|32|Doubling eight twice gives thirty-two.|Start with one pattern before you set any switches. Double once per switch.
Add another position|A code with three positions and ten choices per position has 10 × 10 × 10 possibilities when repeats are allowed.|By what factor does one more position multiply the possibilities when each position allows six symbols?|6|Each old code gains six possible endings.|Imagine adding one final symbol to just one old code. Count the possible endings.
Choose without reuse|For a captain and a mate selected from three people there are three choices then two. One person cannot fill both jobs.|How many ways can four people fill two distinct jobs without reuse?|12|Four choices for the first leave three for the second.|Fill the first job and remove that person before counting the remaining choices.
Ignore the order|If two workers share the same role, choosing A then B gives the same team as B then A. Divide the ordered count by two.|Five people give 20 ordered pairs without repeats. How many different two-person teams are there?|10|Each unordered pair was counted twice.|Count how many orderings describe the same team and divide by that number.
Count a single loop|A loop that visits each item once has linear growth. Twice as many items need twice as many visits.|A list grows from 6 to 18 items. By what factor do the visits grow?|3|Eighteen is three groups of six.|Divide the new number of visits by the old number.
Count nested loops|A loop over n items that starts another full loop of n visits each time takes n × n visits, written n².|Each of 7 rows checks 7 columns. How many cells are checked?|49|There are seven groups of seven.|Trace one complete inner loop for each row.
Compare growth|When n doubles, the square uses twice as many rows and twice as many columns. Both factors change together.|A square grid grows from side 4 to side 8. By what factor does the cell count grow?|4|Sixty-four divided by sixteen is four.|Compare the areas of both squares. Doubling a side changes two dimensions.
Halve the search|If one decision keeps just half the candidates, 8 becomes 4, then 2, then 1. The number of exact halvings is log₂ for powers of two.|How many halvings reduce 32 candidates to one?|5|The remaining counts are 16, 8, 4, 2 and 1.|Write each smaller count down. Count each arrow as one step.
Choose an approach|An ordered list can let a search discard half at a time. A full scan visits every item. Compare just the worst-case counts in our simplified model.|With 16 candidates, which uses fewer steps to narrow to one, halving or scanning? Enter halving or scanning.|halving|Four halvings narrow the range to one item. Checking that item may take a further comparison.|Compare the number of halving steps with the length of the list.
`],
["Graphs, trees and states","graph","A graph is a collection of points called nodes with connections called edges. A directed edge is an arrow. Follow only the direction it points.",`
Map a route|On a map the places are nodes. The ferry links between places are edges. A single trip A to B connects two nodes.|A route visits A, B, C and A again. How many distinct nodes did it visit?|3|The return to A reuses an existing node.|Use a set of places. Mark a place only on the first visit.
Respect one-way links|An arrow A → B lets you travel from A to B. It says nothing about travel back.|If the only edge is B → C, can you travel from C to B? Enter yes or no.|no|You would need a second arrow pointing back.|Look at the arrowhead. Can you start at that end?
Allow a return trip|An undirected link allows travel either way. Represent it with a pair of opposite arrows.|How many directed arrows model two separate two-way links between different pairs of places?|4|Each link needs two arrows.|Draw the arrows for one link and then repeat for the other link.
Trace a path|A path follows connected edges in order. A → B → C takes two moves because it crosses two edges.|How many moves are in A → B → C → D?|3|The starting point costs no move.|Count the arrows between the letters.
Choose a short route|If each move costs one, compare routes by counting edges. An extra direct link can shorten a journey.|A can reach D via B in two moves or go directly to D. How many moves does the shortest path take?|1|The direct edge reaches the destination immediately.|Look for a single edge that starts and ends at the required places.
Detect a cycle|A cycle follows one or more edges back to its start. A → B → A is a cycle.|A → B and B → C already exist. Which node should C point to to close a cycle through all three?|A|The new link sends the journey back to its starting point.|Follow the existing arrows, then connect the end back to the start.
Prevent repeat visits|A visited set remembers nodes already explored. In A → B → A, skipping a visited node prevents endless revisits.|Starting at A, how many distinct nodes can you visit in A → B → C → A?|3|Mark each of A, B and C once. The next A is already marked.|Mark each node when you first reach it. Stop at the first repeat.
Read a rooted tree|A rooted tree starts at one root. Each other node has exactly one parent. A node with no children is a leaf.|A has children B and C. B has child D. No other links exist. How many leaves are there?|2|C and D have no children.|Cross off every node with an outgoing arrow to a child.
Order dependencies|An arrow A → B can mean finish A before B. Following a cycle of these rules would require one job to finish before itself.|Build needs tests first and tests need build first. Can either job start? Enter yes or no.|no|Each is blocked by the other. Break the cycle by separating the build and test stages.|Try to name the first job that has nothing left to wait for.
Model a menu|A state describes the current screen. A transition is an allowed move between screens. A → B means Start moves the menu to Play.|A is Menu, B is Play and C is Pause. Follow A → B → C → B. Which screen is open? Enter Menu, Play or Pause.|Play|The final transition returns to B, the play screen.|Read the symbol after the last arrow, then look up its screen name.
`],
["Recursion and the call stack","recursion","A function can call itself with a smaller problem. This is recursion. A stack holds paused calls, with the most recent one returning first. We use sum(n) for the total from 1 to n.",`
Define a stopping point|A base case gives a direct answer. For the sum of no numbers there is nothing to add, so sum(0) returns 0.|Which input stops our sum function immediately?|0|The empty total needs no further call.|Find the input with a known result that needs no smaller call.
Shrink the problem|To add the integers up to 3, keep 3 and ask for the sum up to 2. In general sum(n) uses sum(n − 1).|Which smaller input does sum(6) pass to its next call?|5|Taking away one leaves the sum up to five.|Remove just the largest term from the sum.
Trace the descent|Each new call pauses its caller. Starting at 2 creates calls for 2, 1 and 0. Count the original call too.|How many calls are created from sum(4), including the base case?|5|The calls use inputs 4, 3, 2, 1 and 0.|Write down all inputs from four down through zero.
Read the stack|With calls for 2, 1 and 0 waiting, the top call is 0. Return from it to resume 1.|From sum(3), which input resumes immediately after sum(0) returns?|1|The call for one made the last request.|Look immediately below the base case on the stack.
Use a returned value|After sum(1) returns 1, sum(2) adds 2 to that result and returns 3.|If sum(3) returns 6, what does sum(4) return?|10|The waiting call adds four to six.|The smaller sum is already known. Add the current input once.
Complete a trace|For sum(2), the returns in order are 0, 1, 3. Each waiting call contributes its own number exactly once.|What is the final result of sum(5)?|15|The returns are 0, 1, 3, 6, 10 and 15.|Trace the return phase. Read the value after the last paused call finishes.
Find a missing step|A recursive call must get closer to its base case. Calling sum(n) again with the same positive n leaves the problem unchanged.|With a stopping point of 0, which choice moves a positive n closer, n − 1 or n + 1? Enter minus or plus.|minus|Subtracting one eventually reaches zero.|Check the distance to zero after each possible change.
Check an input limit|Our rule subtracts one until the input equals zero. A negative start like −1 goes to −2 and keeps moving away.|Should this version accept negative inputs? Enter yes or no.|no|Reject negative inputs or supply a separate rule that reaches a base case.|Try the rule on negative one and see which direction it moves.
Reuse a smaller result|Induction checks a starting case and explains how a correct answer for one size gives a correct answer for the next. To extend a sum through 6, add 6 to the sum through 5.|Assume the sum through 7 is correct. Which number must be added to get the sum through 8?|8|The first seven terms are already included, so just the new term remains.|Which term is present in the larger sum and missing in the smaller sum?
Choose a loop or calls|A loop can keep a running total and the current number. Our recursive version keeps one waiting call per step. Long chains can exhaust stack space.|For a very long straight list, which uses fewer waiting calls here? Enter loop or recursion.|loop|A running total works in one call. Recursion is often useful when a problem naturally branches like a tree.|Compare the number of unfinished calls as the input size increases.
`]
]

// Parse the tiny expression language directly. No host language execution.
export function rule(source){
 const tokens=source.toUpperCase().match(/[A-Z]+|[^\s]/g)||[]
 if(!tokens.length||tokens.length>60)throw Error("Write a rule with 1 to 60 words and parentheses.")
 let i=0
 function atom(){
  const token=tokens[i++]
  if(token==="A")return (a,b)=>a
  if(token==="B")return (a,b)=>b
  if(token==="NOT"){
   const inner=atom()
   return (a,b)=>!inner(a,b)
  }
  if(token==="("){
   const inner=expression(0)
   if(tokens[i++]!==")")throw Error("Close the group with a right parenthesis.")
   return inner
  }
  throw Error("Expected A, B, NOT or an opening parenthesis at token "+i+".")
 }
 const precedence=["OR","XOR","AND"]
 function expression(level){
  if(level===precedence.length)return atom()
  const op=precedence[level]
  let read=expression(level+1)
  while(tokens[i]===op){
   i++
   const left=read,right=expression(level+1)
   read=(a,b)=>op==="AND"?left(a,b)&&right(a,b):op==="OR"?left(a,b)||right(a,b):left(a,b)!==right(a,b)
  }
  return read
 }
 const run=expression(0)
 if(i!==tokens.length)throw Error("Check the operator or parenthesis at token "+(i+1)+".")
 return (a,b)=>Number(run(!!a,!!b))
}
export const pairs=[[0,0],[0,1],[1,0],[1,1]]
const targets={6:"0010",7:"1000",8:"1000",9:"0110"}
export function logicChallenge(p){
 if(!targets[p])return
 return {lang:"Logic",check(source){
  try{
   const read=rule(source)
   if(p===8&&(/\b(?:OR|XOR)\b/i.test(source)||(source.match(/\bNOT\b/gi)||[]).length!==2||!/\bAND\b/i.test(source)))return "Use AND and two separate NOT operations."
   if(p===9&&/\bXOR\b/i.test(source))return "Build this rule from AND, OR and NOT."
   for(const [i,[a,b]] of pairs.entries()){
    if(read(a,b)!==Number(targets[p][i]))return "Try A = "+a+" and B = "+b+". Your rule gives "+read(a,b)+". Which condition changes that row?"
   }
   return ""
  }catch(e){return e.message}
 }}
}
