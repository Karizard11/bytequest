import {practiceCases} from "./debug-practice"
import {predict} from "./workshop-common"

// The runner provides x in a fresh namespace for each attempt. A beginner
// edits ordinary statements, with no function wrapper or hidden return line.
export const debugChapters = [
  "Read the first error", "Follow a changing value", "Isolate the broken line",
  "Find the boundary", "Test the rule out loud",
  "Keep a regression case", "Reproduce a reported failure", "Trace state in a loop",
  "Compare two logs", "Regression casebook"
]
const chapters = Array.from({length:10},()=>[])
function lesson(j,title,goal,example,trace,probe,expected,draft,answer,hint,inputs,outputs){
  chapters[j].push({title,goal,example,trace,probe,expected,draft,answer,hint,inputs,outputs})
}
const read=(...args)=>lesson(0,...args)
const follow=(...args)=>lesson(1,...args)
const isolate=(...args)=>lesson(2,...args)
const limit=(...args)=>lesson(3,...args)
const explain=(...args)=>lesson(4,...args)

read("Match the name","The lab gives you a number called x. Copy it into result. Run the draft, open Runner message and read the last line.",
  "x = 4\nresult = x","A name holds a value. Read = as ‘store the value on the right under the name on the left’. Here result holds 4. NameError means Python tried to read a name it couldn’t find.",
  7,7,"result = X","result = x","Look at the case of the letter in the error. Python treats a capital letter and a lowercase letter as two different names.",[3,0,12],[3,0,12])
read("Read a line number","The counter should show one more than x. Find the name Python cannot read on line 2.",
  "x = 5\nnext_stop = x + 1\nresult = next_stop","The second line saves 6. The last line copies 6. When Python names a line, start there and compare each name with the line that first created it.",
  8,9,"total = x + 1\nresult = totla","total = x + 1\nresult = total","Read the last two letters of the name on each line slowly.",[2,0,9],[3,1,10])
read("Close the pair","Two passengers get on, then one gets off. Repair the punctuation so the count changes in that order.",
  "x = 3\nresult = (x + 4) - 2","Parentheses group a calculation. First 3 plus 4 gives 7. Then 7 minus 2 gives 5. A SyntaxError can mean a pair of parentheses is incomplete.",
  6,8,"result = (x + 2 - 1","result = (x + 2) - 1","Find the opening parenthesis. Close the group just after the passengers get on.",[0,1,8],[1,2,9])
read("Separate two instructions","A box has x red balls and three blue ones. Keep the total in result. Put one instruction on each line.",
  "x = 2\nred = x\nresult = red + 4","Read from the top. The middle line gives red the value 2, then the last adds 4. Two instructions run together can make a line impossible to read.",
  5,9,"red = x result = red + 3","red = x\nresult = red + 3","Put a line break before the second name being assigned.",[2,5,0],[5,8,3])
read("Digits or text","Add two points to x. Find the value that looks like a number but is actually text.",
  'x = 4\nresult = x + 3','4 + 3 gives 7. Quotes make "3" text. Python reports TypeError if you try to add that text to the number 4. Use numbers for arithmetic.',
  1,4,'result = x + "2"',"result = x + 2","Look for quotation marks around a number that should take part in the calculation.",[0,4,8],[2,6,10])
read("Convert the label","A scanner supplies x as digits inside quotes. Convert the text before adding one.",
  'x = "5"\nresult = int(x) + 2','int reads a string of digits as a whole number. That gives 5, then 2 more makes 7. The two parentheses surround the value to convert.',
  "3",5,"result = x + 1","result = int(x) + 1","Use int on the incoming value before you do any addition.",["0","7","12"],[1,8,13])
read("Find the missing operator","Each tray holds four cups. There are x trays. Repair the broken expression.",
  "x = 3\nresult = x * 2","The star means multiply. Three groups of two give 6. Python needs a symbol between the two numbers to know what to do.",
  6,12,"result = x 4","result = x * 4","Put the multiplication sign between the number of trays and the cups per tray.",[0,1,3],[0,4,12])
read("Define before reading","Save the price of two tickets costing x each, then add a booking fee of one.",
  "x = 3\ncost = x * 3\nresult = cost + 2","Python runs these lines in order. cost becomes 9 before the last line uses it. If you swap the final lines Python has no value for cost yet.",
  2,8,"result = cost + 1\ncost = x * 2","cost = x * 2\nresult = cost + 1","Move the line that creates cost above the first line that reads it.",[0,2,5],[1,5,11])
read("Fix one error at a time","Three bikes have x bells each. Start with the first error. Run again after each edit until the count is correct.",
  "x = 4\nbikes = 2\nresult = bikes * x","With two bikes and four bells each, the total is 8. A missing symbol stops Python from reading the program. A misspelled name may only appear after the symbol is fixed.",
  3,6,"bikes = 3\nresult = bike x","bikes = 3\nresult = bikes * x","Check the operator first. Then compare the name with the one on the first line.",[1,4,0],[3,12,0])
read("Repair the ticket desk","The scanner gives you x as text. Two tickets cost that amount each. Add a single fee of three to the combined price.",
  'x = "4"\nprice = int(x)\nresult = price * 3 + 1',"For three tickets at 4 each, multiplication gives 12. One fee makes 13. Test zero to see whether your fee is still charged.",
  "2",7,"","price = int(x)\nresult = price * 2 + 3","Turn the text into a number, work out the price of both tickets, then add one fee.",["5","0","12"],[13,3,27])

follow("Keep the latest score","Start with x points. Award three more. Fix the display so it shows the new score.",
  "x = 3\nscore = x\nscore = score + 2\nresult = score","Read the right side first. The old score is 3, so the new score becomes 5. The name x still holds 3. Write down the latest value beside each name.",
  6,8,"score = x\nscore = score + 3\nresult = x","score = x\nscore = score + 3\nresult = score","Which name changed after you awarded the points?",[1,0,9],[4,3,12])
follow("Keep a deduction","You start with x tokens and spend two. Find the line that throws the deduction away.",
  "x = 6\nleft = x - 1\nresult = left","left is 5. Writing left = x again would replace 5 with the original 6. Trace the last assignment to each name.",
  4,3,"left = x - 2\nleft = x\nresult = left","left = x - 2\nresult = left","After subtracting, does a later line put the old value back?",[2,4,10],[0,2,8])
follow("Save the calculation","Double the number of stickers, then add one bonus sticker.",
  "x = 2\nn = x * 3\nn = n + 1\nresult = n","The multiplication gives 6. Assigning the sum back to n changes it to 7. Writing n + 1 on a line by itself would leave n unchanged.",
  4,13,"n = x * 2\nn + 1\nresult = n","n = x * 2\nn = n + 1\nresult = n","Make sure the addition stores its answer somewhere.",[0,2,7],[1,5,15])
follow("Charge once","You buy x books for five each and pay one fee of two. Find the fee that gets charged more than once.",
  "x = 3\nbooks = x * 4\nresult = books + 2","Three books cost 12. A single fee makes 14. Compare that with charging a fee on each book, which would give 18.",
  2,10,"result = x * (5 + 2)","result = x * 5 + 2","Keep the fixed fee outside the quantity you multiply.",[0,1,4],[2,7,22])
follow("Remember the starting value","A garden starts with x plants. It grows to three times its size. Report how many plants were added.",
  "x = 5\nbefore = x\nafter = x * 2\nresult = after - before","The garden grew from 5 to 10. Subtract the earlier count from the later count to measure the change, which is 5.",
  7,7,"before = x\nafter = x * 3\nresult = after","before = x\nafter = x * 3\nresult = after - before","Keep both counts so you can subtract the original from the final count.",[2,5,0],[4,10,0])
follow("Follow the sign","The lift starts at floor x. It goes down three floors and up one. Ground level is zero.",
  "x = 1\nfloor = x - 2\nresult = floor + 3","Moving down from 1 by two gives −1. Moving up three from there gives 2. Negative numbers represent floors below ground.",
  0,1,"floor = x + 3\nresult = floor + 1","floor = x - 3\nresult = floor + 1","Trace the direction of the first move. Going down makes a floor number smaller.",[0,5,2],[-2,3,0])
follow("Carry the discount","A game costs x coins. Subtract two coins per copy, then buy three copies.",
  "x = 6\nsale = x - 1\nresult = sale * 2","The sale price is 5. Two copies cost 10. The last line must use the name that holds the discounted price.",
  4,6,"sale = x - 2\nresult = x * 3","sale = x - 2\nresult = sale * 3","Find the name containing the lower price and use it for each copy.",[2,4,10],[0,6,24])
follow("Change the order","A game adds two points, then doubles the new score. Repair the order of the two actions.",
  "x = 4\nn = x + 1\nresult = n * 3","First 4 becomes 5. Tripling 5 gives 15. Tripling before adding would give 13. Order matters even with the same numbers.",
  2,9,"n = x * 2\nresult = n + 2","n = x + 2\nresult = n * 2","Write the score immediately after the bonus and use that value in the next calculation.",[1,3,0],[6,10,4])
follow("Explain the difference","A shop has x apples. It receives eight and sells three. Starting with a blank editor, store the final stock in result.",
  "x = 5\nstock = x + 4\nstock = stock - 2\nresult = stock","Read each update aloud. I have 5, I receive 4, I have 9, I sell 2, I have 7. A story gives you a way to check the arithmetic.",
  8,10,"","stock = x + 8\nresult = stock - 3","Add the delivery before taking away the sales.",[2,0,10],[7,5,15])
follow("Rebuild the points display","A player starts with x points, earns four, doubles the entire score and spends three. Show what remains.",
  "x = 2\nn = x + 3\nn = n * 2\nresult = n - 1","Track one change per line. The score goes from 2 to 5 to 10 to 9. Check your own program by following the same route with new numbers.",
  1,7,"","n = x + 4\nn = n * 2\nresult = n - 3","Check the value after the bonus, after doubling and after spending.",[0,3,11],[5,11,27])

isolate("Silence a test line","A test bonus of 50 is still active. Turn it into a comment so the player receives only two points.",
  "x = 4\nn = x + 1\n# n = n + 20\nresult = n","Python skips text after #. With the experimental line switched off, 4 becomes 5. A comment lets you test an idea without deleting the line.",
  2,3,"n = x + 2\nn = n + 50\nresult = n","n = x + 2\n# n = n + 50\nresult = n","Put # at the start of the temporary change.",[0,5,1],[2,7,3])
isolate("Restore a missing step","Three people join the queue. The draft has switched off the update that counts them.",
  "x = 2\nn = x\n# n = n + 1\nresult = n","The commented line does nothing. With it disabled the count stays at 2. Remove # to let Python run a line again.",
  7,7,"n = x\n# n = n + 3\nresult = n","n = x\nn = n + 3\nresult = n","Find the line that should run and remove its comment marker.",[1,3,7],[4,6,10])
isolate("Check the halfway point","The machine doubles x then adds five. Temporarily set result to the middle value. If that is right, inspect the second half.",
  "x = 3\nmid = x * 2\nresult = mid","Expect 6 halfway through. Seeing 6 rules out the doubling step for this input. Restore the rest of the program after your check.",
  5,10,"mid = x * 2\nresult = mid - 5","mid = x * 2\nresult = mid + 5","Compare the last sign with the word adds.",[1,0,6],[7,5,17])
isolate("Search the first half","Add two before multiplying by four. Check the intermediate value for x equal to one. Is it three?",
  "x = 4\nmid = x + 3\nresult = mid * 2","The middle value is 7. If it were already wrong there would be no reason to inspect the multiplication yet. First fix the earliest wrong value.",
  1,8,"mid = x - 2\nresult = mid * 4","mid = x + 2\nresult = mid * 4","Check the operation that sets mid.",[1,2,0],[12,16,8])
isolate("Remove a double charge","Subtract a delivery fee of two exactly once. Use a comment to isolate the duplicate deduction.",
  "x = 9\nn = x - 1\nn = n - 1\nresult = n","These identical deductions really do run twice. Starting with 9 gives 8 then 7. A temporary comment can test whether one deduction was enough.",
  5,3,"n = x - 2\nn = n - 2\nresult = n","n = x - 2\nresult = n","Keep the first deduction and check what happens without the second.",[2,4,10],[0,2,8])
isolate("Restore live data","A test value replaced the input. Give every visitor one welcome token on top of their own balance.",
  "x = 7\nn = x\nn = 2\nresult = n + 3","The test assignment replaces the input. Even with x equal to 7, the result is 5. Try another input to see whether the program responds.",
  9,5,"n = x\nn = 6\nresult = n + 1","n = x\nresult = n + 1","Which line forces every visitor to have the same balance?",[0,6,12],[1,7,13])
isolate("Find the first wrong value","The desk adds three tickets, doubles the count, then hands out one. Check each step with x equal to two.",
  "x = 2\na = x + 1\nb = a * 3\nresult = b - 1","Checkpoints give 3, 9 and 8. If the first two agree with your plan, leave them alone while you check the last line.",
  4,14,"a = x + 3\nb = x * 2\nresult = b - 1","a = x + 3\nb = a * 2\nresult = b - 1","Does the doubling use the new total or the original count?",[2,3,0],[9,11,5])
isolate("Keep the useful half","Add one, double, add three, then subtract two. Check the value after doubling before you change anything.",
  "x = 1\nn = x + 2\nn = n * 2\n# n = n + 1\n# n = n - 2\nresult = n","Switching off the last two changes gives 6. You just cut the search area in half. Put those lines back after checking the first two.",
  3,10,"n = x + 1\nn = n * 2\nn = n - 3\nresult = n - 2","n = x + 1\nn = n * 2\nn = n + 3\nresult = n - 2","Temporarily stop after doubling. If that total is right, compare the last two signs with the instructions.",[0,3,5],[3,9,13])
isolate("Leave a useful comment","A ride costs two per stop and three to board. Work out the fare for x stops. You can add a comment explaining why the boarding fee is outside the multiplication.",
  "x = 3\n# Pay for a pass only once\nresult = x * 4 + 2","A useful comment records a reason. Here the pass costs 2 once, so the total is 14.",
  2,10,"","# Boarding is charged once per ride\nresult = x * 2 + 3","Multiply the stop count by the rate. Then add the fixed fee.",[0,1,7],[3,5,17])
isolate("Recover the lost score","The original game added three, tripled the total and removed two. Rebuild it from scratch. Try checking the middle value first.",
  "x = 1\nmid = x + 2\nresult = mid * 2 - 1","First confirm that mid is 3. Then check that the final value is 5. Knowing where a result first goes wrong makes a repair smaller.",
  2,7,"","mid = x + 3\nresult = mid * 3 - 2","Group the addition before the multiplication.",[0,3,5],[7,16,22])

limit("Include the last seat","A group of up to six fits. Groups are positive. Store True or False in result. Try exactly six.",
  "x = 4\nresult = x <= 4","A comparison gives True or False. The symbol <= means less than or equal to. Four fits a limit of four, so this gives True. A plain < excludes equality.",
  5,false,"result = x < 6","result = x <= 6","Check which sign lets a group equal the limit.",[5,6,7],[true,true,false])
limit("Reject zero","A group must have more than zero members. Fix the rule that accepts an empty group.",
  "x = 2\nresult = x > 1","The sign > means strictly greater than. Two is greater than one. The result is True. Equality would give False.",
  1,false,"result = x >= 0","result = x > 0","Zero itself must fail. Use a strict comparison.",[-1,0,1],[false,false,true])
limit("Meet the target","A score of at least ten wins. Fix the program for a score of exactly ten.",
  "x = 7\nresult = x >= 7","The sign >= includes the number on the right. Test one below, exactly at and one above the target. Seven earns True here.",
  6,false,"result = x > 10","result = x >= 10","At least means equality counts.",[9,10,11],[false,true,true])
limit("Check equality","The gate opens only on floor three. Fix the line that confuses storing a value with checking it.",
  "x = 4\nresult = x == 4","A single = stores a value. The pair == asks whether two values are equal. Here that question gives True, which is stored in result.",
  2,false,"result = x = 3","result = x == 3","Keep the first assignment. Change the sign that should ask a question.",[2,3,4],[false,true,false])
limit("Start counting at zero","x is a nonempty list of prices. Show the first price. The draft reads too far along.",
  "x = [8, 2]\nresult = x[0]","Square brackets hold an ordered list. The number after x selects a position. Position 0 is the first item, so this reads 8. Position 1 would give 2.",
  [7,9],7,"result = x[1]","result = x[0]","Use the position Python gives to the very first entry.",[[2,5],[9],[4,7,1]],[2,9,4])
limit("Count every item","Report how many entries there are in the list x. Include the empty list in your tests.",
  "x = [3, 5, 8]\nresult = len(x)","len counts entries. There are three, even though their positions are 0, 1 and 2. An empty list has length zero.",
  [4,8],2,"result = len(x) - 1","result = len(x)","A count and the last position differ by one. You need the count.",[[],[8],[3,3,7]],[0,1,3])
limit("Read the last entry","Find the last price in a nonempty list. Run the draft and use IndexError to locate the position that goes too far.",
  "x = [8, 6, 2]\ni = len(x) - 1\nresult = x[i]","Three entries end at position 2. Asking for position 3 raises IndexError because there is no fourth item. Subtract one from the length to get the last position.",
  [3,9],9,"i = len(x)\nresult = x[i]","i = len(x) - 1\nresult = x[i]","The positions start at zero, so the last position is one below the count.",[[1],[6,9],[2,5,7]],[1,9,7])
limit("Stop at the right number","Count from one through x, including x. Store the sum in result.",
  "x = 3\ntotal = 0\nfor n in range(1, x + 1):\n    total = total + n\nresult = total","range stops before its second number. The indented line runs once for each n, here 1, 2 and 3. The total goes from 0 to 1, 3 and 6.",
  2,3,"total = 0\nfor n in range(1, x):\n    total = total + n\nresult = total","total = 0\nfor n in range(1, x + 1):\n    total = total + n\nresult = total","If you want to visit 3, what number should stop the loop?",[1,3,5],[1,6,15])
limit("Test both ends","Write a check for ages from five to eight, including both endpoints.",
  "x = 3\nresult = 2 <= x <= 4","Read the two comparisons separately. Three is at least two and at most four. Both tests must pass for the whole expression to be True.",
  5,false,"","result = 5 <= x <= 8","Put the smaller limit on the left and the larger one on the right. Include both.",[4,5,8],[false,true,true])
limit("Protect the boarding gate","A group must be positive and no larger than four. Return the decision by setting result to True or False.",
  "x = 0\nresult = 0 < x <= 2","The first comparison rejects zero. The second accepts two. Try both boundaries, because testing only a group of one misses both mistakes.",
  2,true,"","result = 0 < x <= 4","Use a strict lower bound and an inclusive upper bound.",[0,4,5],[false,true,false])

explain("Say the rule first","Explain this to a friend. A passenger needs a positive balance. Return 1 for yes and 0 for no.",
  "x = 2\nresult = 0\nif x > 1:\n    result = 1","Start with no. The indented line runs only if the test is true. For 2 it runs and changes result to 1. Say the rule aloud before comparing it with the code.",
  1,0,"result = 0\nif x >= 0:\n    result = 1","result = 0\nif x > 0:\n    result = 1","Zero is the smallest example that exposes the mistake.",[0,1,-2],[0,1,0])
explain("Describe the other case","Give a free pass to anyone under five. Charge 3 for everyone else. What happens on the fifth birthday?",
  "x = 4\nif x < 3:\n    result = 0\nelse:\n    result = 2","The else branch handles every case that fails the if test. Four is not below three, so the second branch sets result to 2.",
  2,0,"if x <= 5:\n    result = 0\nelse:\n    result = 3","if x < 5:\n    result = 0\nelse:\n    result = 3","Compare the words under five with the sign on the first line.",[4,5,6],[0,3,3])
explain("Handle an empty list","Report the first item of x or zero when the list is empty. Say which line must run before you try to read an item.",
  "x = []\nresult = 0\nif len(x) > 0:\n    result = x[0]","An empty list has no position 0. Check the length first. Here the test fails and result stays 0.",
  [6,1],6,"result = x[0]\nif len(x) == 0:\n    result = 0","result = 0\nif len(x) > 0:\n    result = x[0]","Make sure Python reaches x[0] only when an entry exists.",[[],[5],[7,9]],[0,5,7])
explain("Keep rejected bookings out","A bus has six seats. Subtract the group size only if the whole group fits and is positive. Otherwise keep six.",
  "x = 5\nresult = 4\nif 0 < x <= 4:\n    result = 4 - x","Five people cannot fit. The test fails, leaving all four seats free. Try zero and an exact fit too.",
  3,1,"result = 6\nif x <= 6:\n    result = 6 - x","result = 6\nif 0 < x <= 6:\n    result = 6 - x","A negative request must never create extra seats.",[-1,6,7],[6,0,6])
explain("Count only successes","Count the positive entries in x. Explain why adding the entries would answer a different question.",
  "x = [2, 0, 4]\nresult = 0\nfor n in x:\n    if n > 0:\n        result = result + 1","The loop visits each item. Only 2 and 4 pass. Count one for each success, giving 2. The extra indentation puts the update inside the test.",
  [1,0,0],1,"result = 0\nfor n in x:\n    if n > 0:\n        result = result + n","result = 0\nfor n in x:\n    if n > 0:\n        result = result + 1","How much should one successful item add to a count?",[[2,0,3],[],[-1,6]],[2,0,1])
explain("Keep a running total","Add the positive payments. A zero or negative entry contributes nothing.",
  "x = [2, 3]\ntotal = 0\nfor n in x:\n    total = total + n\nresult = total","Before the loop, total is zero. After the first payment it is 2. The next step needs that 2 to reach 5. Resetting inside the loop would erase it.",
  [4,2],6,"total = 0\nfor n in x:\n    total = 0\n    if n > 0:\n        total = total + n\nresult = total","total = 0\nfor n in x:\n    if n > 0:\n        total = total + n\nresult = total","Find the line inside the loop that forgets earlier payments.",[[2,3,0],[-3,4],[]],[5,4,0])
explain("Name both values","One booking is a pair holding group size first and seats second. Report the number of seats.",
  "x = [3, 7]\nparty, seats = x\nresult = party","Two names take values in order. party gets 3 and seats gets 7. This is called unpacking. Read the final line to see which name is reported.",
  [2,9],2,"seats, party = x\nresult = seats","party, seats = x\nresult = seats","Compare the order of the names with the order in the pair.",[[1,4],[3,2],[0,5]],[4,2,5])
explain("Choose a revealing pair","Each row holds a group size and free seats. Check whether the first group is positive and fits. Use a group of zero to expose a missing check.",
  "x = [[2, 3], [4, 1]]\np, s = x[0]\nresult = p <= s","Take the first row, [2, 3]. Its first value goes into p and the second into s. Two fits into three. This comparison alone would also let zero through.",
  [[5,2],[1,3]],false,"p, s = x[0]\nresult = p <= s","p, s = x[0]\nresult = 0 < p <= s","Add the lower bound as well as the capacity check.",[[[0,3]],[[2,2]],[[4,3]]],[false,true,false])
explain("Write down the expected result","For each number in x, record whether it is positive. Return the list in the original order.",
  "x = [1, 4]\nresult = []\nfor n in x:\n    result.append(n > 2)","Start with an empty list. append adds one item at the end. The two tests produce [False, True]. Write True or False with the capital letter.",
  [5,1],[true,false],"","result = []\nfor n in x:\n    result.append(n > 0)","Start with an empty list. Add the outcome of each comparison, including failed ones.",[[0,2],[],[-1,5,0]],[[false,true],[],[false,true,false]])
explain("Build a booking checker","Each row of x holds a group size and the seats available for that trip. Record one decision per row. Accept only positive groups that fit. Test zero, an exact fit and a group that is too large.",
  "x = [[1, 2], [3, 2]]\nresult = []\nfor p, s in x:\n    result.append(p == s)","The loop unpacks each pair. Here the question is whether a trip fills exactly. Neither pair matches, so result is [False, False]. For your program, describe all the groups you will allow before writing the comparison.",
  [[2,2]],[true],"","result = []\nfor p, s in x:\n    result.append(0 < p <= s)","Start with an empty list. For each pair, append the outcome of both checks together.",[[[0,4],[4,4]],[[5,4],[2,3]],[]],[[false,true],[false,true],[]])

practiceCases(lesson)

function literal(x) {
  if (Array.isArray(x)) return "["+x.map(literal).join(", ")+"]"
  return typeof x==="boolean" ? x?"True":"False" : JSON.stringify(x)
}
function forecast(row,guide) {
  const source = row.example.replace(/^x = .*/, "x = "+literal(row.probe))
  const answer=literal(row.expected)
  const question="What value does result hold at the end?\n"+source+
    (Array.isArray(row.expected)?"\nPut a space after each comma in the list.":"")
  const t=predict(guide,[question,answer,"With x set to "+literal(row.probe)+", the final value of result is "+answer+". "+row.trace],
    "Change the starting value in the example. Follow each assignment to result and keep the last value.")
  t.reportOperation="result"
  t.customHint="Start with the new x. Trace only the lines that run."
  return t
}
export function debugRecall(j,guide) {
  return forecast(chapters[j][9],guide)
}
export function debugLesson(j,k) {
  const row=chapters[j][k]
  const {title,goal,example,trace,draft,answer,hint,inputs,outputs}=row
  const idea=goal
  const guide={title,idea,sample:example,trace:"Trace result · "+trace}
  const topic=goal+"\nUse the supplied x. Store your answer in result."
  const blind=k===9
  const fieldLab={kind:"script",series:"studio1",chapter:j,cases:inputs,expected:outputs,answer,blind,instructions:topic}
  const task={caption:title,guide,topic,l:{lang:"Python",science:"core"},spec:{fieldLab,ext:"py"},answer,start:draft,application:true,why:trace,hint}
  const edge=blind?[
    ['One ticket costs "7". What do two tickets and a single fee of three cost?', "17","20","14","Convert the price first. Two sevens make fourteen and a single fee brings it to seventeen."],
    ["Start at 2, add four, double, then spend three. What remains?", "9","7","12","Two becomes six, then twelve. Spending three leaves nine."],
    ["Start at 1, add three, triple the total and remove two. What remains?", "10","8","12","The first change gives four. Triple four to get twelve and subtract two."],
    ["Exactly one person arrives for four seats. What is the decision?", "True","False","No result","One is positive and below the limit, so both checks pass."],
    ["Two trips have requests [[1, 3], [0, 4]]. What decisions do you record?", "[True, False]","[True, True]","[False, True]","One fits in three seats. The second party has zero people, so it fails the lower bound."],
    ["A check expected False and received False. Did this check pass?","Yes","No","Only for positive inputs","The values agree. A rule can correctly reject an invalid request."],
    ["A name must contain visible text. What happens to a name made of two spaces after strip()?","It is empty","One space remains","It becomes None","strip removes spaces from both ends. With no other characters left, the name is empty."],
    ["Start at zero. Add five, try to spend six and then spend two. How many coins remain if overdrafts are refused?","3","-3","0","The six is refused. Two comes out of the five still available."],
    ["One log contains [2] and the other [2, 4]. How many readings have no partner?","1","0","2","The twos match. The four has no partner in the shorter list."],
    ["A party of two fits in two seats. The test expected False. What should the casebook report?","A disagreement","A match","No check","True and False differ. Investigate the expectation as well as the function."]
  ][j]:null
  return {task,guide,goal,mode:blind?"Mini-project":draft?"Debug":"Practice",forecast:blind?null:forecast(row,guide),edge}
}
