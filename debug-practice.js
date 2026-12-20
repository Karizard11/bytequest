// Each chapter returns to a single bug report, from reproduction to a
// regression check. The example and prediction share code, but change x.
export function practiceCases(lesson){
 const T=true,F=false
 function step(j,title,goal,example,trace,input,expected,answer,hint,cases,outputs,change){
   const draft=change?answer.replace(...change):""
   if(draft===answer)throw Error("Broken starter missing in "+title)
   lesson(j,title,goal,example,trace,input,expected,draft,answer,hint,cases,outputs)
 }
 const test=(...args)=>step(5,...args)
 const flags=[[T,F,T],[],[F,F]]
 const pairs=[[[1,1],[0,4],[5,3]],[],[[3,4],[2,2]]]
 const results=[[[T,F],[F,F],[T,T]],[],[[F,T],[F,T]]]
 test("Keep a failing input","Each pair holds party size and seats. Record a Boolean for each party. Reject zero and accept an exact fit.",
 "x = [[2, 2], [0, 1]]\nresult = [p == s for p, s in x]","Read the loop after for first. It takes one pair at a time. Equality gives [True, False]. This compact loop is called a list comprehension.",
 [[3,2],[1,1]],[F,T],"result = [0 < p <= s for p, s in x]","The original rule lets a group of zero aboard. Make that case fail.",pairs,[[T,F,F],[],[T,T]],["0 < p","0 <= p"])
 test("Compare actual and expected","Each pair is [expected, actual]. Record True when the two decisions agree, including when both are False.",
 "x = [[True, True], [False, False]]\nresult = [a != b for a, b in x]","The != operator detects a difference. Both pairs match, so this example gives [False, False]. Agreement needs the opposite comparison.",
 [[T,F],[T,T]],[T,F],"result = [a == b for a, b in x]","A rejected booking can be the correct outcome. Compare both values.",results,[[F,T,T],[],[F,F]],["==","!="])
 test("Count broken checks","Each item tells you whether a test passed. Count failures.",
 "x = [True, False]\nresult = sum(x)","When added, True counts as one and False as zero. The sum here is 1. Flipping each flag before summing counts the other outcome.",
 [T,T,F],2,"result = sum(not ok for ok in x)","Check the case where every test failed.",flags,[1,0,2],["not ok","ok"])
 test("Keep the failure positions","List the zero-based positions of all failed checks. Include repeated failures.",
 "x = [False, True, False]\nresult = [i for i, ok in enumerate(x) if ok]","enumerate gives the position and its value. The if keeps only passing positions, so this example produces [1].",
 [T,F,T],[0,2],"result = [i for i, ok in enumerate(x) if not ok]","A position can be zero. Test the flag, not the position.",flags,[[1],[],[0,1]],["if not ok","if ok"])
 test("Check both decisions","Return True only if the tested outcomes include both True and False.",
 "x = [True, True, False]\nresult = len(set(x))","A set keeps different values once. Three observations cover two possible outcomes. The number of tests alone cannot tell you that.",
 [F,F],1,"result = len(set(x)) == 2","Ask how many distinct Boolean values are present.",flags,[T,F,F])
 test("Catch a strict comparison","For each positive party and seat count, count how often using < instead of <= changes the decision.",
 "x = [[1, 1], [2, 3]]\nresult = sum(a < b for a, b in x)","Only 2 is smaller than 3. A strict test rejects the first row even though the seat count is exactly right.",
 [[4,4],[2,1]],0,"result = sum(p == s for p, s in x)","Find the boundary where the two rules disagree.",[[[2,2],[1,2]],[],[[4,4],[3,3]]],[1,0,2],["==","<"])
 test("Keep evidence of a mismatch","Each row holds an expected Boolean and the actual one. Keep the complete mismatching rows in order.",
 "x = [[1, 1], [2, 5]]\nresult = [row for row in x if row[0] == row[1]]","The loop saves the entire matching pair [1, 1]. Retaining both values lets another person see what happened.",
 [[3,4],[5,5]],[[5,5]],"result = [row for row in x if row[0] != row[1]]","Compare the two fields while preserving both.",results,[[[T,F]],[],[[F,T],[F,T]]])
 test("Avoid a false green light","Report True only when at least one test ran and all tests passed.",
 "x = [True, False]\nran = bool(x)\nresult = all(x)","bool on a list tells you whether it contains anything. Here ran is True. all needs every value to pass. An empty list contains no failure, so all([]) gives True. Check that a test ran as a separate condition.",
 [],T,"result = bool(x) and all(x)","Use bool on the list before accepting a clean run.",[[T,T],[],[T,F]],[T,F,F],["bool(x) and ",""])
 test("Return the first disagreement","Each pair is [expected, actual]. Return the first mismatch position or -1 when all agree.",
 "x = [3, 6, 7]\nresult = -1\nfor i, n in enumerate(x):\n    if n > 4:\n        result = i\n        break","The loop stops at 6 in position 1. Without break a later match would overwrite the first position.",
 [1,2,8,9],2,"result = -1\nfor i, row in enumerate(x):\n    if row[0] != row[1]:\n        result = i\n        break","Initialise a no-failure value before the loop.",results,[0,-1,0])
 test("Build a regression report","Each row is [party, seats, expected]. List the positions where the rule 0 < party <= seats disagrees with the expected decision.",
 "x = [[2, 3, True], [0, 1, False]]\nresult = [p <= s for p, s, expected in x]","Three names unpack each row. This example ignores the expectation and counts zero as a fit. Compare the real decision to the third field in your report.",
 [[3,1,F],[1,1,T]],[F,T],"result = []\nfor i, (p, s, expected) in enumerate(x):\n    actual = 0 < p <= s\n    if actual != expected:\n        result.append(i)","Save a row number only when the observed and intended decisions differ.",[[[2,2,T],[0,2,T]],[],[[5,4,T],[1,4,F],[2,1,F]]],[[1],[],[0,1]])

 const text=(...args)=>step(6,...args)
 const lines=[[" A ","","B ","  "],[],["x","x"," y"]]
 const readings=[[" 3 ","bad","-1","0"],[],["2","4","oops"]]
 text("Reproduce the extra space","Count how many entries are blank after trimming spaces.",
 'x = [" ", "bay"]\nresult = [len(s.strip()) for s in x]',"strip removes whitespace from both ends. The first string shrinks to length 0. A space alone still counts as a character before trimming.",
 [" A ",""," ok"],[1,0,2],"result = sum(s.strip() == '' for s in x)","Compare the cleaned text against an empty string.",lines,[2,0,0],["s.strip()","s"])
 text("Reduce a case mismatch","Count entries that say yes regardless of capitals or outer spaces.",
 'x = ["OK", "ok"]\nresult = [s.lower() == "ok" for s in x]',"lower produces a copy in lowercase. Both spellings match. It leaves spaces intact, so a report involving spaces needs a second operation.",
 ["Ok"," OK "],[T,F],"result = sum(s.strip().lower() == 'yes' for s in x)","Try a response that has both capitals and spaces.",[["Yes"," YES ","no"],[],["yes","yesterday"]],[2,0,1],[".lower()",""])
 text("Preserve the middle","Measure the length of each label after trimming its ends. Keep internal spaces.",
 'x = ["a b", " c "]\nresult = [len(s.replace(" ", "")) for s in x]',"replace removes every matching space here. The first length becomes 2. A place name can contain a meaningful space.",
 ["A B C","D"],[3,1],"result = [len(s.strip()) for s in x]","Use the operation that leaves the middle alone.",[["Blue Bay"," A "],[],["a  b"," "]],[[8,1],[],[4,0]],["s.strip()","s.replace(' ', '')"])
 text("Match a whole word","Count lines containing the separate lowercase word bus. Spaces separate the words.",
 'x = "red   bus"\nresult = len(x.split())',"split with no argument groups repeated spaces. Here it finds two words. Testing membership in the list compares complete words.",
 "a  b c",3,"result = sum('bus' in line.split() for line in x)","Business and busy should not count as bus.",[["busy","red bus","bus bus"],[],["bus","minibus"]],[2,0,1],["line.split()","line"])
 text("Keep only digit strings","After trimming, convert nonempty strings of decimal digits to integers. Skip signs and words.",
 'x = ["7", "a", ""]\nresult = [s.isdecimal() for s in x]',"isdecimal gives True only for a nonempty run of decimal digits. That gate keeps int away from the two invalid values.",
 ["00","-2"],[T,F],"result = [int(s) for s in x if s.strip().isdecimal()]","Clean each value before testing it. Zero is valid.",readings,[[3,0],[],[2,4]])
 text("Catch the actual error","The lab gives x as a string. Convert it to an integer. Return -1 when conversion raises ValueError.",
 'x = "bad"\ntry:\n    result = int(x)\nexcept ValueError:\n    result = 0',"The failed conversion raises ValueError. Python jumps to the matching except block and stores the fallback. Good input skips that block.",
 "9",9,"try:\n    result = int(x)\nexcept ValueError:\n    result = -1","Read the exception name printed for invalid text.",["3","bad","-2"],[3,-1,-2],["ValueError","TypeError"])
 text("Carry on after a bad line","Convert each string to an integer and keep the successes. Skip invalid text and keep negative numbers.",
 'x = ["2", "?", "1"]\nresult = 0\nfor s in x:\n    try:\n        result += int(s)\n    except ValueError:\n        continue',"continue skips the rest of this pass only. The final 1 is still visited and brings the sum to 3.",
 ["3","x","4"],7,"result = []\nfor s in x:\n    try:\n        result.append(int(s))\n    except ValueError:\n        continue","Keep the protected conversion inside the loop.",readings,[[3,-1,0],[],[2,4]])
 text("Keep the original line number","List one-based line numbers of invalid integer strings.",
 'x = ["a", "b"]\nresult = [i for i, s in enumerate(x, 1)]',"An extra argument sets the first number for enumerate. A reader sees lines 1 and 2 even though list positions start at zero.",
 ["a","b","c"],[1,2,3],"result = []\nfor i, s in enumerate(x, 1):\n    try:\n        int(s)\n    except ValueError:\n        result.append(i)","Number the original lines before trying the conversion.",readings,[[2],[],[3]],[", 1)",")"])
 text("Split a record safely","For each line report whether splitting on the vertical bar gives exactly two parts, even if a part is blank.",
 'x = "Oak|2|extra"\nresult = len(x.split("|"))',"Two separators make three fields. A trailing separator still creates a final empty field.",
 "Oak|",2,"result = [len(s.split('|')) == 2 for s in x]","Count parts rather than searching for one separator.",[["A|1","B","|"],[],["a|b|c"]],[[T,F,T],[],[F]])
 text("Recover a passenger count","Each line should be name|count. Require a nonblank name and a positive whole count written in digits. Trim both fields and sum valid counts.",
 'x = "Jo| 3 "\nname, count = x.split("|")\nresult = int(count.strip())',"Unpacking assumes two pieces. Guard the number of fields first so that an incomplete record does not stop the report.",
 "Bo| 5 ",5,"result = 0\nfor line in x:\n    parts = line.split('|')\n    if len(parts) != 2:\n        continue\n    name, count = parts\n    if name.strip() and count.strip().isdecimal():\n        result += int(count)","Adding zero makes no difference to the total. A missing name should contribute nothing.",[["A|3","bad","B| 2 "],[],[" |9","A|-3","B|2|1","C|1"]],[5,0,1])


 const state=(...args)=>step(7,...args)
 const moves=[[3,-4,1],[],[-1,2,-2]], bank=[[4,-6,-2],[],[-1,2,-2]]
 state("Opening balance","A wallet starts with five coins. Apply all changes in x, including negative changes. Find the closing balance.",
 "x = [2, -1]\nresult = 3\nfor change in x:\n    result += change","Set the opening balance once, before the loop. Three becomes five and then four.",
 [-2,4],5,"result = 5\nfor change in x:\n    result += change","Check what remains when the list is empty.",moves,[5,5,4],["= 5","= 0"])
 state("Keep each balance","Start at zero and record the balance after every change. Leave the opening zero out of the list.",
 "x = [4, -1]\nbalance = 0\nresult = []\nfor change in x:\n    balance += change\n    result.append(balance)","append takes a snapshot of the number now. The second entry records three, the new balance after spending one.",
 [1,2],[1,3],"balance = 0\nresult = []\nfor change in x:\n    balance += change\n    result.append(balance)","Write the new total down while still inside the loop.",moves,[[3,-1,0],[],[-1,1,-1]])
 state("Look before spending","Start at zero. Ignore a change if it would make the balance negative. Find the final balance.",
 "x = [2, -5]\nresult = 0\nfor change in x:\n    candidate = result + change\n    if candidate >= 0:\n        result = candidate","A candidate is a possible next value. Two minus five would be negative, so the last assignment is skipped and two stays in the wallet.",
 [5,-3,-4],2,"result = 0\nfor change in x:\n    if result + change >= 0:\n        result += change","Check the proposed balance before committing to it.",bank,[2,0,0])
 state("Spend the last coin","A purchase may use exactly the available balance. Repair the check and ignore only unaffordable changes. Start at zero.",
 "x = [3, -3]\nresult = 0\nfor n in x:\n    if result + n >= 0:\n        result += n","The second proposed balance is zero. The equals sign includes that boundary.",
 [1,-1,4],4,"result = 0\nfor n in x:\n    if result + n >= 0:\n        result += n","Compare buying three items with three coins and buying four.",bank,[2,0,0],[">=",">"])
 state("Count refusals","Start at zero. Count the changes that would overdraw the wallet. Rejected changes leave the balance alone.",
 "x = [2, -4, -1]\nbalance = 0\nresult = 0\nfor n in x:\n    if balance + n < 0:\n        result += 1\n    else:\n        balance += n","Use separate names for coins and refusals. Refusing the four leaves two coins, enough to spend one.",
 [-1,-2,3],2,"balance = 0\nresult = 0\nfor n in x:\n    if balance + n < 0:\n        result += 1\n    else:\n        balance += n","At the end, which name measures events and which measures money?",[[1,-3,-2,-1],[],[3,-3]],[2,0,0])
 state("Mark every attempt","For each change, record True if accepted and False if refused. Start at zero and never allow a negative balance.",
 "x = [-2, 3]\nbalance = 0\nresult = []\nfor n in x:\n    allowed = balance + n >= 0\n    result.append(allowed)\n    if allowed:\n        balance += n","A comparison gives a Boolean you can both save and use in an if. Log the decision even if the wallet stays empty.",
 [2,-3],[T,F],"balance = 0\nresult = []\nfor n in x:\n    allowed = balance + n >= 0\n    result.append(allowed)\n    if allowed:\n        balance += n","Every input needs one decision. Only accepted changes move the balance.",bank,[[T,F,T],[],[F,T,T]])
 state("Find the peak","Allow debt for this report. Find the highest balance ever reached, including the opening zero.",
 "x = [3, -2]\ntotal = 0\nresult = 0\nfor n in x:\n    total += n\n    result = max(result, total)","max keeps the larger of two values. Even as the balance drops to one, the record stays at three.",
 [1,4,-2],5,"total = 0\nresult = 0\nfor n in x:\n    total += n\n    result = max(result, total)","Keep the running total separate from the best total seen so far.",[[2,3,-2],[],[-1,-2]],[5,0,0])
 state("Find the first overdraft","Allow debt. Report the first step that takes the balance below zero, counting from one. Use zero for no overdraft.",
 "x = [1, -2, -1]\ntotal = 0\nresult = 0\nfor step, n in enumerate(x, 1):\n    total += n\n    if total < 0:\n        result = step\n        break","enumerate(x, 1) pairs each change with a number starting at one. break exits the loop as soon as step two goes below zero.",
 [0,1,-4],3,"total = 0\nresult = 0\nfor step, n in enumerate(x, 1):\n    total += n\n    if total < 0:\n        result = step\n        break","A later overdraft must leave the first step number untouched.",[[2,-3,-1],[],[1,-1]],[2,0,0],["        break",""])
 state("Separate the days","Each inner list holds one day's changes. Start each day with zero, allow debt and record one closing balance per day.",
 "x = [[1, 2], [4]]\nresult = []\nfor day in x:\n    total = 0\n    for n in day:\n        total += n\n    result.append(total)","The outer loop picks a day. Its first line resets the total. The inner loop finishes that day before append runs.",
 [[2],[-2,1]],[2,-1],"result = []\nfor day in x:\n    result.append(sum(day))","A day with no changes still needs a closing balance.",[[[3,2],[],[1]],[],[[-1],[3,-2]]],[[5,0,1],[],[-1,1]])
 state("Wallet incident report","Open with zero coins. Refuse changes that would overdraw the wallet. Return [closing balance, number refused, highest balance] in result.",
 "x = [3, -4]\ncoins = 0\nmisses = 0\nfor n in x:\n    if coins + n < 0:\n        misses += 1\n    else:\n        coins += n\nresult = [coins, misses]","The example reports two facts. A refusal changes only the count. For the full report, update a third record after each successful change.",
 [5,-3,-9],[2,1],"coins = misses = peak = 0\nfor n in x:\n    if coins + n < 0:\n        misses += 1\n    else:\n        coins += n\n        peak = max(peak, coins)\nresult = [coins, misses, peak]","Track three numbers separately. Compare the current balance with the peak after a change.",bank,[[2,1,4],[0,0,0],[0,1,2]])


 const compare=(...args)=>step(8,...args)
 const logs=[[[2,3],[2,4]],[[],[]],[[3,1,4],[0,1,5]]]
 compare("Compare complete logs","x holds the expected list and the observed list. Check whether all values, their order and the lengths match.",
 "x = [[2, 3], [3, 2]]\nwant, got = x\nresult = want == got","List equality compares positions as well as length. Moving the same two numbers around changes the list.",
 [[1],[1]],T,"want, got = x\nresult = want == got","Compare the lists directly. Matching totals can hide a swap.",[[[2,1],[1,2]],[[],[]],[[1],[1,0]]],[F,T,F])
 compare("Line up readings","x holds two lists. Use zip to record each pair of readings as a two-item list. Stop when one list runs out.",
 "x = [[4, 1], [2, 3]]\nleft, right = x\nresult = []\nfor a, b in zip(left, right):\n    result.append([a, b])","zip takes one item from each list at a time. Four goes with two, then one goes with three. It stops at the shorter list.",
 [[3,5],[9]],[[3,9]],"left, right = x\nresult = []\nfor a, b in zip(left, right):\n    result.append([a, b])","Put the first list's reading first within each pair.",[[[1],[4,3]],[[],[1]],[[1,2],[3,4]]],[[[1,4]],[],[[1,3],[2,4]]])
 compare("Find the signed errors","For each paired position calculate observed minus expected. x contains expected readings first, observed readings second.",
 "x = [[3, 4], [5, 1]]\nwant, got = x\nresult = [b - a for a, b in zip(want, got)]","Read the loop after for first. zip takes matching positions. Subtracting the expected value gives two for the first pair and minus three for the second.",
 [[1,3],[3,2]],[2,-1],"want, got = x\nresult = [b - a for a, b in zip(want, got)]","If the observed value is lower, the answer for that pair should be negative.",logs,[[0,1],[],[-3,0,1]])
 compare("Remove a misleading total","A gain can cancel a loss. Sum the size of each difference between the two lists, ignoring its sign. Both lists have the same length.",
 "x = [[3, 2], [2, 3]]\nwant, got = x\nresult = sum(abs(a - b) for a, b in zip(want, got))","abs gives distance from zero. Both minus one and one contribute one, so the total distance is two.",
 [[1,5],[4,4]],4,"want, got = x\nresult = sum(abs(a - b) for a, b in zip(want, got))","Remove the sign before adding the differences.",logs,[1,0,4],["abs(a - b)","a - b"])
 compare("Flag the mismatches","Produce one Boolean per paired position. True means the expected and observed values differ.",
 "x = [[1], [2]]\nwant, got = x\nresult = [a != b for a, b in zip(want, got)]","The exclamation mark in != asks whether two values differ. Each comparison creates one flag.",
 [[1,2],[1,0]],[F,T],"want, got = x\nresult = [a != b for a, b in zip(want, got)]","Keep both matches and differences in the list of flags.",logs,[[F,T],[],[T,F,T]])
 compare("Count changes once","Count the positions with different readings in two equal-length lists. A large difference still counts as one change.",
 "x = [[1, 3], [1, 8]]\nwant, got = x\nresult = sum(a != b for a, b in zip(want, got))","sum counts each True as one. A match contributes zero. The size of the gap has no effect on this count.",
 [[1,1],[3,4]],2,"want, got = x\nresult = sum(a != b for a, b in zip(want, got))","Count changed positions instead of adding distances.",logs,[1,0,2])
 compare("Count missing readings","Calculate how many readings have no partner, whichever list is longer. Ignore differences within pairs.",
 "x = [[2, 1, 0], [2]]\nwant, got = x\nresult = abs(len(want) - len(got))","Lengths of three and one leave two unpaired positions. abs also works if the second list is longer.",
 [[],[5]],1,"want, got = x\nresult = abs(len(want) - len(got))","Use the difference between the two lengths. A count cannot be negative.",[[[1,2],[1]],[[],[1,2]],[[3],[2]]],[1,2,0])
 compare("Notice a missing last line","Repair the check for identical logs. A missing or extra reading should fail even if every available pair matches.",
 "x = [[7], [7, 9]]\nwant, got = x\nresult = all(a == b for a, b in zip(want, got))","all is True when every comparison passes, including when there are no comparisons. Here zip never sees the nine. Check lengths as well in your repair.",
 [[1,2],[1]],T,"want, got = x\nresult = len(want) == len(got) and all(a == b for a, b in zip(want, got))","One check can cover the lengths and another can cover the values.",[[[1,2],[1]],[[],[]],[[2],[3]]],[F,T,F],["len(want) == len(got) and ",""])
 compare("Allow a small variation","Check whether both lists have the same length and every pair is at most one apart. Two empty lists pass.",
 "x = [[2, 4], [1, 5]]\nwant, got = x\nresult = all(abs(a - b) <= 1 for a, b in zip(want, got))","For equal lengths each pair has a distance to check. Both distances are exactly one, which is allowed.",
 [[1,2],[0,5]],F,"want, got = x\nresult = len(want) == len(got) and all(abs(a - b) <= 1 for a, b in zip(want, got))","Add a length check before comparing distances.",[[[3,2],[2,3]],[[2],[4]],[[1],[1,2]]],[T,F,F])
 compare("Log comparison report","For two lists, record [number of unequal pairs, number of unpaired readings]. Count extra readings on either side.",
 "x = [[2, 3], [5]]\na, b = x\npaired = list(zip(a, b))\nresult = [len(paired), abs(len(a) - len(b))]","list saves the pairs so len can count them. Here one pair exists and one reading is left over. Your report counts only unequal pairs in the first slot.",
 [[4,3],[4,8,9]],[2,1],"a, b = x\nresult = [sum(v != w for v, w in zip(a, b)), abs(len(a) - len(b))]","Look for differences inside zip first. Use lengths to recover what zip leaves out.",[[[2,3],[2,4,5]],[[],[]],[[1,2,3],[1]]],[[1,1],[0,0],[0,2]])


 const fn=(...args)=>step(9,...args)
 const sizes=[0,2,5]
 fn("Call the helper","Define a function called twice that doubles its input. Call it on x and save the returned number in result.",
 "x = 3\ndef plus_one(n):\n    return n + 1\nresult = plus_one(x)","def names a function and n is a temporary name for its input. The indented line runs when plus_one(x) calls the function. return sends four back to the caller.",
 6,7,"def twice(n):\n    return n * 2\nresult = twice(x)","Write the call outside the indented body. Multiplication uses *.",sizes,[0,4,10],["n * 2","n + 2"])
 fn("Supply both inputs","Define cost(count, price) to multiply its two inputs. x holds a ticket count followed by a price. Call cost with those values.",
 "x = [2, 4]\ndef difference(a, b):\n    return a - b\nfirst, second = x\nresult = difference(first, second)","A comma separates the two inputs. In this call a receives two and b receives four, so the difference is minus two.",
 [7,3],4,"def cost(count, price):\n    return count * price\ncount, price = x\nresult = cost(count, price)","Unpack the list into two names before the call.",[[2,7],[0,5],[3,4]],[14,0,12])
 fn("Spot a missing return","Repair the function so the caller receives the price with a fee of three added just once.",
 "x = 2\ndef fee(n):\n    total = n + 1\nresult = fee(x) is None","A function that finishes without return sends back None, meaning no value here. The test is None detects it, even though total was calculated.",
 8,T,"def price(n):\n    total = n + 3\n    return total\nresult = price(x)","A calculation inside the function only reaches the caller if you send it back.",sizes,[3,5,8],["    return total\n",""])
 fn("Cover the other path","Repair the helper so it returns True for any positive count and False for every other count.",
 "x = 2\ndef allowed(n):\n    if n > 0:\n        return True\n    return False\nresult = allowed(x)","return ends the call immediately. The second return is reached only when the first one was skipped.",
 -1,F,"def allowed(n):\n    if n > 0:\n        return True\n    return False\nresult = allowed(x)","Try zero. Follow the indentation to see which line the call reaches.",[-2,0,1],[F,F,T],["    return False\n",""])
 fn("Keep a local name local","Fix the call so a helper adds two to the supplied number. A name inside the function should leave the outer bonus unchanged.",
 "x = 5\nbonus = 1\ndef reward(n):\n    bonus = 3\n    return n + bonus\nresult = reward(x) + bonus","An assignment inside reward creates a local bonus. The call adds three. Outside the function bonus still means one, so the total is nine.",
 1,5,"bonus = 9\ndef add_two(n):\n    bonus = 2\n    return n + bonus\nresult = add_two(x)","Look at the extra addition after the call. The helper already added the local bonus.",sizes,[2,4,7],["add_two(x)","add_two(x) + bonus"])
 fn("Reuse one rule","Write fits(party, seats) and use it for each pair in x. Record whether the party is positive and fits the seats.",
 "x = [0, 3]\ndef positive(n):\n    return n > 0\nresult = [positive(n) for n in x]","Each pass through the list calls positive with a fresh input. Zero gives False and three gives True.",
 [1,0],[T,F],"def fits(party, seats):\n    return 0 < party <= seats\nresult = [fits(p, s) for p, s in x]","Put the two comparisons in one function. Call it once per pair.",pairs,[[T,F,F],[],[T,T]])
 fn("Check an expected value","x contains a number and the expected double. Compare the actual output of a doubling function with the expected number. Report a Boolean.",
 "x = [4, 6]\ndef triple(n):\n    return n * 3\nn, expected = x\nresult = triple(n) == expected","An expected value is a prediction made before running the code. This check fails because twelve differs from six.",
 [3,9],T,"def twice(n):\n    return n * 2\nn, expected = x\nresult = twice(n) == expected","Keep the expected number independent from the calculation you are checking.",[[0,0],[2,5],[3,6]],[T,F,T])
 fn("Wait for the whole list","Repair the total function. Every number should contribute and an empty list should give zero.",
 "x = [1, 3]\ndef total(items):\n    value = 0\n    for n in items:\n        value += n\n    return value\nresult = total(x)","The return lines up with for. Moving it inside the loop would stop the function after the first item, or skip the return on empty input.",
 [2,5,-1],6,"def total(items):\n    value = 0\n    for n in items:\n        value += n\n    return value\nresult = total(x)","Check which block owns the return line by following its left edge.",[[4,2],[],[-3,1]],[6,0,-2],["    return","        return"])
 fn("Retain a failing case","Each pair holds a number and its expected double. Keep only the input numbers for which doubling disagrees with the expectation. Preserve their order.",
 "x = [[2, 4], [3, 7]]\ndef twice(n):\n    return n * 2\nresult = [n for n, want in x if twice(n) != want]","The if at the end filters the list. Two passes its check. Three produces six instead of seven, so keep three for investigation.",
 [[1,3],[4,8]],[1],"def twice(n):\n    return n * 2\nresult = [n for n, want in x if twice(n) != want]","Keep the input that exposed the problem, even if the expected answer was mistaken.",[[[1,2],[0,1]],[],[[2,3],[1,1]]],[[0],[],[2,1]])
 fn("Seat check casebook","Each row holds party size, seats and an expected Boolean. A positive party fits up to the seat limit. Record the one-based row numbers where your decision disagrees with the expectation.",
 "x = [[3, 2, False]]\ndef fits(p, s):\n    return 0 < p <= s\nresult = [fits(p, s) == want for p, s, want in x]","Unpack three values per case. A party of three cannot fit in two seats. False matches the expected False, so this check passes. Your report should identify only failing rows.",
 [[1,1,F],[0,4,F]],[F,T],"def fits(p, s):\n    return 0 < p <= s\nresult = []\nfor i, row in enumerate(x, 1):\n    p, s, want = row\n    if fits(p, s) != want:\n        result.append(i)","Use enumerate starting at one. Unpack each row, call your rule and compare it with the last field.",[[[1,1,T],[0,3,T],[2,2,F]],[],[[5,2,T],[3,3,T]]],[[2,3],[],[1]])
}
