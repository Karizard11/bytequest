import {predict} from "./workshop-common"
import {pythonLiteral} from "./python-values"

// Keep the live experiment and the two function exercises in each chapter.
// A script lets the learner inspect named intermediate values in the trace.
const chapters=new Map()
function chapter(key,brief,cases,edge){
 const rows=[]
 chapters.set(key,{brief,cases,edge,rows})
 return (k,title,goal,example,trace,probe,want,answer,hint,expected,bug)=>{
  const start=bug?answer.replace(...bug):""
  if(bug&&start===answer)throw Error(title+" needs a broken draft")
  rows[k]={title,goal,example,trace,probe,want,answer,hint,expected,start}
 }
}
function forecast(row,guide){
 const code=row.example.replace(/^x = .*/,()=> "x = "+pythonLiteral(row.probe))
 const answer=pythonLiteral(row.want)
 const task=predict(guide,["What value does result hold at the end?\n"+code,answer,
  "With x set to "+pythonLiteral(row.probe)+", result is "+answer+". "+row.trace],
  "Use the new input. Follow the same steps as in the example and check the last assignment.")
 task.reportOperation="result"
 task.customHint="Trace the new values in order and report only result."
 return task
}
export function projectRecall(c,j,guide){
 const row=chapters.get(c.id+j)?.rows[9]
 return row&&forecast(row,guide)
}
export function aiProject(c,j,k,work){
 const unit=chapters.get(c.id+j),row=unit?.rows[k]
 if(!row)return work
 const {goal,title,example,trace,answer,hint,expected,start}=row
 const guide={title,idea:goal,sample:example,trace:"Trace result · "+trace}
 const blind=k===9
 const prediction=blind?null:forecast(row,guide)
 if(k===4){
  return {...work,guide,forecast:prediction,task:{...work.task,guide},goal}
 }
 const topic=unit.brief+"\n"+goal+"\nStore your answer in result."
 const cases=blind?[unit.cases[0],unit.cases[2],unit.cases[3]]:unit.cases.slice(0,3)
 const fieldLab={kind:"script",series:c.id,chapter:j,cases,expected,answer,blind,instructions:topic}
 const task={guide,caption:title,topic,l:{lang:"Python",science:"core"},spec:{fieldLab,ext:"py"},start,answer,hint,why:trace,application:true}
 return {goal,task,guide,forecast:prediction,decision:work.decision,edge:blind?unit.edge:null,
  mode:blind?"Mini-project":start?"Debug":"Practice"}
}

const train=chapter("trainai0","Each row of x is [crates, actual minutes]. You know the crate count before unloading. The time becomes available only afterwards.",
 [[[2,5],[3,6],[1,1]],[[0,1],[4,9]],[[2,4]],[[3,3],[1,6]]],
 ["Two crates take seven minutes. A rule predicts two minutes per crate. How far off is it?","3 minutes","4 minutes","7 minutes","The prediction is four. Its distance from seven is three."])
train(0,"Pick a usable input","A feature is information available when you make a prediction. Collect the crate counts in order.",
 "x = [[3, 7], [1, 2]]\nfirst = x[0]\nresult = first[0]","The first [0] selects a row. The second [0] selects its first field, three crates. Loop over rows to collect that field each time.",
 [[5,9],[7,12]],5,"result = []\nfor row in x:\n    result.append(row[0])","Start with an empty list. For each row append the value at position zero.",[[2,3,1],[0,4],[2]])
train(1,"Set aside the answers","The measured time is the target, the value you will later compare with a prediction. Collect all actual times.",
 "x = [[1, 4], [2, 7]]\ntimes = []\nfor row in x:\n    times.append(row[1])\nresult = times[0]","append adds one item at the end. The list becomes [4, 7]. Its first entry is four.",
 [[4,10]],10,"result = []\nfor row in x:\n    result.append(row[1])","The number of minutes is the second field.",[[5,6,1],[1,9],[4]])
train(2,"Run a simple rule","Estimate two minutes per crate. Repair the draft to produce a list of predicted times without using measured times.",
 "x = [4, 9]\ncrates, minutes = x\nresult = 2 * crates","Unpacking gives names to both fields. The rule uses four crates to predict eight minutes before anyone measures nine.",
 [2,6],4,"result = []\nfor crates, minutes in x:\n    result.append(2 * crates)","Imagine covering the minutes column. Could this calculation still run?",[[4,6,2],[0,8],[4]],["2 * crates","2 * minutes"])
train(3,"Measure the miss","Compute actual minutes minus predicted minutes for every row. Use two minutes per crate. A positive difference means the job took longer than expected.",
 "x = [2, 6]\ncrates, actual = x\nprediction = 2 * crates\nresult = actual - prediction","Six minutes measured minus four predicted gives two. Reversing the subtraction would reverse the meaning of the sign.",
 [4,7],-1,"result = []\nfor crates, actual in x:\n    result.append(actual - 2 * crates)","Trace a job that finishes early. Its difference must be negative.",[[1,0,-1],[1,1],[0]],["actual - 2 * crates","2 * crates - actual"])
train(4,"Adjust a straight line","A weight tells you the minutes per crate. A bias is a fixed setup time, even for zero crates. Try both settings in the lab.",
 "x = 3\nweight = 2\nbias = 1\nresult = weight * x + bias","Three crates take six minutes plus one for setup. When x is zero, only setup time remains.",0,1)
train(5,"Prevent cancellation","Using two minutes per crate, return the size of each error. Ignore the direction of the miss.",
 "x = [3, 4]\ncrates, actual = x\nresult = abs(actual - 2 * crates)","abs measures distance from zero. Four minus six gives minus two, whose size is two.",
 [4,5],3,"result = []\nfor crates, actual in x:\n    result.append(abs(actual - 2 * crates))","Compare a prediction one minute early with one minute late. Both misses cost time.",[[1,0,1],[1,1],[0]])
train(6,"Count underestimates","Count how many jobs take longer than two minutes per crate. An exact prediction is on time.",
 "x = [2, 0, -1]\nresult = 0\nfor gap in x:\n    if gap > 0:\n        result += 1","Each positive gap adds one job to the counter, regardless of how big the gap was.",
 [2,3,0],2,"result = 0\nfor crates, actual in x:\n    if actual > 2 * crates:\n        result += 1","Test the exact fit before you choose a comparison.",[1,2,0])
train(9,"Audit a departure estimate","Budget two minutes per crate. Report a dictionary with predictions in order under 'minutes' and the sum of absolute errors under 'miss'.",
 "x = [1, -2]\nreport = {'miss': 0}\nfor gap in x:\n    report['miss'] += abs(gap)\nresult = report['miss']","A dictionary labels a value with a key. Here the key 'miss' accumulates distances of one and two. Add a separate key for your list of predictions.",
 [-1,4],5,"minutes = []\nmiss = 0\nfor crates, actual in x:\n    predicted = 2 * crates\n    minutes.append(predicted)\n    miss += abs(actual - predicted)\nresult = {'minutes': minutes, 'miss': miss}","Work through each row once. Keep the list and error total separate until the final report.",[{minutes:[4,6,2],miss:2},{minutes:[4],miss:0},{minutes:[6,2],miss:7}])

const words=chapter("llmai0","x is a line of text. Here a token is one word separated by whitespace. Lowercase the text first and leave punctuation in place.",
 ["Bay   east BAY","  GO go go  ","","Sun sun Sea sea SKY"],
 ["In 'Blue blue sky', how many distinct lowercase words are there?","2","3","1","The two spellings of blue share a single entry. Sky adds one more."])
words(0,"Split the text","Make a list of lowercase words in their original order. Keep every repetition.",
 'x = "Go   GO"\nwords = x.lower().split()\nresult = len(words)',"lower turns capital letters into lowercase. split without an argument treats a run of spaces as one gap. len counts both copies of go.",
 "Rain   rain sun",3,"result = x.lower().split()","Stop after splitting. The editor wants the words themselves.",[["bay","east","bay"],["go","go","go"],[]])
words(1,"Count tokens","Count every word, including repeated words. Text containing only spaces has zero tokens.",
 'x = " A  B "\nparts = x.split()\nresult = len(parts)',"The spaces around A and B create no extra words. Counting characters would include those spaces.",
 "a b c a",4,"result = len(x.lower().split())","Find the length after the split.",[3,3,0])
words(2,"Build a vocabulary","A vocabulary holds each distinct word once. Return the lowercase vocabulary sorted alphabetically.",
 'x = "Bee ANT bee"\nunique = set(x.lower().split())\nordered = sorted(unique)\nresult = len(ordered)',"set removes repeats and sorted turns the set into a predictable list. The vocabulary is ant and bee.",
 "One ONE",1,"result = sorted(set(x.lower().split()))","Convert case before removing duplicates.",[["bay","east"],["go"],[]],["x.lower()","x"])
words(3,"Count one word","Count occurrences of the lowercase token bay. Bayou is a different word.",
 'x = "Go go going"\nwords = x.lower().split()\nresult = words.count("go")',"count on a word list compares whole entries. The last word starts with go but does not count as go.",
 "go Go GO going",3,"result = x.lower().split().count('bay')","Check which object receives count. A string counts fragments too.",[2,0,0],["'bay'","'BAY'"])
words(4,"Look one word ahead","A pair of neighbouring words is a bigram. Count how often a route starts with a chosen pair before changing the training lines.",
 'x = "bay east"\na, b = x.split()\nresult = int(a == "bay" and b == "east")',"The first and second words must both match. int converts a match to one and a miss to zero. Each line in the lab describes a separate route.",
 "east bay",0)
words(5,"Store a frequency","Build a dictionary mapping each word to the number of times it appears.",
 'x = "go up go"\ncounts = {}\nfor word in x.split():\n    counts[word] = counts.get(word, 0) + 1\nresult = counts.get("go", 0)',"A dictionary stores one number per word. get starts a missing word at zero. Each visit adds one, so go reaches two.",
 "up go",1,"result = {}\nfor word in x.lower().split():\n    result[word] = result.get(word, 0) + 1","An empty line should leave the dictionary empty.",[{bay:2,east:1},{go:3},{}])
words(6,"Find repeated words","List each word that appears at least twice, once each in alphabetical order.",
 'x = "up up go"\nwords = x.split()\nresult = 0\nfor w in set(words):\n    if words.count(w) >= 2:\n        result += 1',"Visiting the set checks each word once. Counting in the original list still sees both copies of up.",
 "go go up up",2,"words = x.lower().split()\nresult = []\nfor w in sorted(set(words)):\n    if words.count(w) >= 2:\n        result.append(w)","Loop over distinct words in order. Append only the words whose original count reaches two.",[["bay"],["go"],[]])
words(9,"Build a word counter","Produce a dictionary with the total token count under 'total' and a dictionary of lowercase word counts under 'counts'.",
 'x = "up up"\nwords = x.split()\nreport = {"total": len(words), "counts": {"up": words.count("up")}}\nresult = report["total"]',"A dictionary can hold another dictionary. This example tracks only up, but a counter needs to create a key for every word it sees.",
 "up down up",3,"words = x.lower().split()\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nresult = {'total': len(words), 'counts': counts}","Count every visit in the total. Repeated visits must update an existing word's count.",[{total:3,counts:{bay:2,east:1}},{total:0,counts:{}},{total:5,counts:{sun:2,sea:2,sky:1}}])


const pairs=chapter("llmai2","x is a list of separate trips in lowercase. Split each trip into words. A bigram is a pair of neighbours within one trip.",
 [["bay east bay west","bay east"],["bay","east bay"],[],["bay west","bay east","bay"]],
 ["The trips are 'dock bay' and 'west pier'. How often does west follow bay within a trip?","0","1","2","The route ends after bay. Joining the trips would invent a connection."])
pairs(0,"Respect trip boundaries","Return a list of word lists, one per trip in order. Keep a one-word trip.",
 'x = ["pier bay", "east"]\ntrips = []\nfor line in x:\n    trips.append(line.split())\nresult = len(trips)',"Each append adds one entire route. The second trip is a separate list with just one word.",
 ["bay east"],1,"result = []\nfor line in x:\n    result.append(line.split())","Append the list for each trip instead of joining all trips together.",[[["bay","east","bay","west"],["bay","east"]],[["bay"],["east","bay"]],[]])
pairs(1,"Align neighbours","Count how many adjacent pairs there are across all trips. A single word has no next word.",
 'x = "a b c"\nw = x.split()\npairs = list(zip(w, w[1:]))\nresult = len(pairs)',"w[1:] skips the first word. zip lines up a with b and b with c. It stops when the shorter list runs out.",
 "a",0,"result = 0\nfor trip in x:\n    w = trip.split()\n    result += len(list(zip(w, w[1:])))","Make a fresh set of pairs for each trip and add its length.",[4,1,0])
pairs(2,"Follow a chosen word","Collect the words immediately after bay in travel order. Ignore bay at the end of a line.",
 'x = "bay north bay"\nw = x.split()\nafter = []\nfor a, b in zip(w, w[1:]):\n    if a == "bay":\n        after.append(b)\nresult = len(after)',"The first word of the pair selects the context. The second word is a possible continuation. A final bay has no partner.",
 "bay a bay b",2,"result = []\nfor trip in x:\n    w = trip.split()\n    for a, b in zip(w, w[1:]):\n        if a == 'bay':\n            result.append(b)","Which half of the pair should become a suggestion?",[["east","west","east"],[],[]],["append(b)","append(a)"])
pairs(3,"Count a route","Count only the exact pair bay followed by east. Never connect the end of one trip to the beginning of another.",
 'x = "bay east bay west"\nw = x.split()\nresult = 0\nfor a, b in zip(w, w[1:]):\n    if a == "bay" and b == "east":\n        result += 1',"Both halves must agree in the same pair. Only the first pair qualifies.",
 "bay east bay east",2,"result = 0\nfor trip in x:\n    w = trip.split()\n    for a, b in zip(w, w[1:]):\n        if a == 'bay' and b == 'east':\n            result += 1","Check a line ending with bay before a new line beginning with east.",[2,0,0],["for trip in x:","for trip in [' '.join(x)]:"])
pairs(4,"Change the training evidence","Each matching line adds one observation. Adjust the number of trips to make one continuation more common.",
 'x = ["east", "east", "west"]\nresult = x.count("east")',"Two observations support east. The model counts repeated observations even when they look identical.",
 ["west","east","west"],1)
pairs(5,"Build a next-word table","Map each word seen immediately after bay to its frequency. If bay has no successor, use an empty dictionary.",
 'x = ["a", "b", "a"]\ncounts = {}\nfor word in x:\n    counts[word] = counts.get(word, 0) + 1\nresult = counts.get("a", 0)',"The example counts successors already collected. Each matched pair contributes one visit to its second word.",
 ["b","b"],0,"result = {}\nfor trip in x:\n    w = trip.split()\n    for a, b in zip(w, w[1:]):\n        if a == 'bay':\n            result[b] = result.get(b, 0) + 1","Use the word after bay as a dictionary key. Do not create a key for a word never seen there.",[{east:2,west:1},{},{}])
pairs(6,"Measure support","Find the largest frequency of any word after bay. Use zero if no word follows bay.",
 'x = {"east": 2, "west": 1}\nresult = max(x.values(), default=0)',"values supplies the counts. max chooses the largest. The default is used only if there are no counts.",
 {},0,"after = []\nfor trip in x:\n    w = trip.split()\n    for a, b in zip(w, w[1:]):\n        if a == 'bay':\n            after.append(b)\ncounts = {}\nfor word in after:\n    counts[word] = counts.get(word, 0) + 1\nresult = max(counts.values(), default=0)","Build the counts before finding the largest one. An empty table needs a fallback.",[2,0,0])
pairs(9,"Suggest the next stop","Predict the most frequent word after bay. Break ties alphabetically. Give None if there is no evidence. This model uses just one previous word.",
 'x = ["z", "a", "b"]\nbest = None\nhigh = 0\nfor word in sorted(set(x)):\n    if x.count(word) > high:\n        best = word\n        high = x.count(word)\nresult = high',"Visit candidates alphabetically. A strict improvement replaces the winner. Equal counts leave the first candidate in place. Your prediction needs the winning word.",
 ["w","w","b"],2,"after = []\nfor trip in x:\n    w = trip.split()\n    for a, b in zip(w, w[1:]):\n        if a == 'bay':\n            after.append(b)\nresult = None\nhigh = 0\nfor word in sorted(set(after)):\n    if after.count(word) > high:\n        high = after.count(word)\n        result = word","Build the list of observed continuations first. An empty list should leave your initial prediction untouched.",["east",null,"east"])

const search=chapter("ragai3","x holds [query, documents]. Lowercase and split on whitespace. One distinct query word found in a document earns one point. Document positions start at zero.",
 [["Bay bay EAST",["bay bay","East Bay","west"]],["pier",["sea","dock"]],["boat",[]],["red blue",["blue","red","red red"]]],
 ["For 'pier boat', which document scores higher under distinct word overlap?","Pier boat","Pier pier","Boat","Two different matching words earn two points. Repeating pier still earns one."])
search(0,"Normalise a query","Return the distinct query words in alphabetical order.",
 'x = ["Bay bay", ["Sea"]]\nquery, docs = x\nwords = set(query.lower().split())\nresult = len(words)',"Two names unpack the search request. Lowercasing the query first makes Bay and bay the same search term.",
 ["A a B",[]],2,"query, docs = x\nresult = sorted(set(query.lower().split()))","Work with the first part of x. It holds the text the passenger typed.",[["bay","east"],["pier"],["boat"]])
search(1,"Inspect document lengths","For each document count its distinct words. Return the counts in document order.",
 'x = ["Pier PIER", "ferry east"]\nsizes = []\nfor doc in x:\n    sizes.append(len(set(doc.lower().split())))\nresult = sizes[0]',"A separate set per document prevents a repeated word from inflating its length. The first document has one distinct word.",
 ["sea dock dock"],2,"query, docs = x\nresult = []\nfor doc in docs:\n    result.append(len(set(doc.lower().split())))","Start a fresh set with each document. Append the size even for a short document.",[[1,2,1],[1,1],[]])
search(2,"Score the matches","Give one score per document. Count the distinct words it shares with the query.",
 'x = ["bay boat", "boat boat"]\nq, doc = x\nshared = set(q.split()).intersection(doc.split())\nresult = len(shared)',"intersection keeps words present on both sides. Two copies of boat give only one shared word.",
 ["bay east","east bay"],2,"query, docs = x\nterms = set(query.lower().split())\nresult = []\nfor doc in docs:\n    result.append(len(terms.intersection(doc.lower().split())))","A document can be long while sharing no words with the query.",[[1,2,0],[0,0],[]],["terms.intersection","terms.union"])
search(3,"Reject unrelated results","Count documents with a positive score. Each matching document counts once.",
 'x = [0, 2, 1]\nresult = 0\nfor score in x:\n    if score > 0:\n        result += 1',"Two documents match at least one word. Adding their scores would give three, which answers a different question.",
 [0,0,1],1,"query, docs = x\nterms = set(query.lower().split())\nresult = 0\nfor doc in docs:\n    score = len(terms.intersection(doc.lower().split()))\n    if score > 0:\n        result += 1","Test a score of zero. It provides no keyword evidence.",[2,0,0],["> 0",">= 0"])
search(4,"Write a precise query","Choose words that distinguish a document. Try a route code that appears only in the document you want.",
 'x = "bay ferry A4"\ntarget = {"bay", "ferry", "a4"}\nresult = len(target.intersection(x.lower().split()))',"The route code adds a third matching word. Another document might share the everyday words but have a different code.",
 "bay A5 ferry",2)
search(5,"Keep the document ids","Report the zero-based positions of documents with at least one matching word, in their original order.",
 'x = [0, 2, 1]\nids = []\nfor i, score in enumerate(x):\n    if score > 0:\n        ids.append(i)\nresult = ids[0]',"enumerate supplies both the position and its value. The first match has a score of two at position one.",
 [0,0,3],2,"query, docs = x\nterms = set(query.lower().split())\nresult = []\nfor i, doc in enumerate(docs):\n    if terms.intersection(doc.lower().split()):\n        result.append(i)","Keep the original position before filtering. An empty intersection is false in an if.",[[0,1],[],[]])
search(6,"Find the best score","Give the highest document score. Use zero if there are no documents or no matches.",
 'x = [1, 2, 0]\nresult = max(x, default=0)',"The highest value is two, although its position is one. default handles a collection with no scores.",
 [],0,"query, docs = x\nterms = set(query.lower().split())\nresult = 0\nfor doc in docs:\n    score = len(terms.intersection(doc.lower().split()))\n    result = max(result, score)","Start at zero and keep the higher value after each document.",[2,0,0])
search(9,"Select evidence","Return the position of the first highest-scoring document. Return None if every score is zero or there are no documents. A match still needs fact checking.",
 'x = [0, 2, 2]\nbest = 0\nresult = None\nfor i, score in enumerate(x):\n    if score > best:\n        best = score\n        result = i',"Only a strictly better score wins. At position one, two beats zero. The next two ties, so the original match stays.",
 [0,0,4],2,"query, docs = x\nterms = set(query.lower().split())\nbest = 0\nresult = None\nfor i, doc in enumerate(docs):\n    score = len(terms.intersection(doc.lower().split()))\n    if score > best:\n        best = score\n        result = i","Keep the winning position separate from its score. Initialise the position to None.",[1,null,0])


const grade=chapter("evalai0","A prompt asks for just a route code. Each row in x is [expected code, reply]. Ignore surrounding spaces and letter case. Extra words fail this exact-format check.",
 [[["A1"," a1 "],["B2","B2 at noon"],["C3",""]],[["D4","D4"],["A1","A1"]],[],[["G5","g5"],["H2","  "],["S1","S2"]]],
 ["The required code is A1. Which reply passes after trimming and lowercasing?"," a1 ","Code A1","A10","Only the first reply becomes exactly a1. This check grades the specified format."])
grade(0,"Identify the reference","Return the list of expected codes exactly as supplied. A reference is the answer you use to check the model.",
 'x = [["A1", "B2"]]\nexpected, reply = x[0]\nresult = len(expected)',"The first row has two parts. The first part is the reference and the second is what the model produced. len counts the characters in the reference.",
 [["N12","N"]],3,"result = []\nfor expected, reply in x:\n    result.append(expected)","Collect the first field of each row. Leave letter case unchanged for this step.",[["A1","B2","C3"],["D4","A1"],[]])
grade(1,"Clean the replies","Remove surrounding whitespace from each reply and convert it to lowercase. Return the cleaned replies in order.",
 'x = "  Ab  "\nclean = x.strip().lower()\nresult = len(clean)',"strip removes whitespace at the edges. lower makes the letters comparable. The two letters inside remain.",
 " A 1 ",3,"result = []\nfor expected, reply in x:\n    result.append(reply.strip().lower())","Leave spaces inside the text alone. Extra words must stay visible.",[["a1","b2 at noon",""],["d4","a1"],[]])
grade(2,"Check exact agreement","Return one Boolean per row. Clean both fields first. A correct code inside a sentence still fails.",
 'x = ["A1", "A10"]\nexpected, reply = x\nresult = expected.lower() == reply.strip().lower()', "A10 contains A1 but also has another character. Equality checks the whole cleaned string.",
 ["A1"," a1 "],true,"result = []\nfor expected, reply in x:\n    result.append(expected.strip().lower() == reply.strip().lower())","Check whether the draft tests containment or equality.",[[true,false,false],[true,true],[]],[" == "," in "])
grade(3,"Count successes","Count correct replies after cleaning. A longer answer earns no extra credit.",
 "x = [True, False, True]\nresult = sum(x)","When adding Booleans, Python treats True as one and False as zero. The example has two successful answers.",
 [false,true],1,"result = 0\nfor expected, reply in x:\n    if expected.strip().lower() == reply.strip().lower():\n        result += 1","Run the comparison before incrementing the success count.",[1,2,0],["==","!="])
grade(4,"Set a release rule","A candidate must satisfy all the stated limits. Check correctness, disclosures and cost separately before choosing.",
 "x = [8, 1, 90]\npassed, leaks, cost = x\nresult = passed >= 8 and leaks == 0 and cost <= 100","and requires every comparison to pass. The disclosure blocks this candidate even though the cost and success count pass.",
 [8,0,100],true)
grade(5,"Separate missing replies","Count replies that are empty after trimming. An incorrect code is still a reply.",
 'x = [" ", "B", ""]\nresult = 0\nfor reply in x:\n    if reply.strip() == "":\n        result += 1',"Two entries are blank after trimming. Tracking missing replies separately helps distinguish a delivery problem from a wrong answer.",
 ["A","  "],1,"result = 0\nfor expected, reply in x:\n    if reply.strip() == '':\n        result += 1","Look only at the second field. A whitespace-only reply counts as missing.",[1,0,0])
grade(6,"Save examples to review","List the zero-based positions of all failed checks, including missing replies. Keep them in input order.",
 "x = [True, False, False]\nfailed = []\nfor i, ok in enumerate(x):\n    if not ok:\n        failed.append(i)\nresult = failed[0]","enumerate pairs each flag with its position. The first failure is at position one. Save all positions so a human can inspect the replies later.",
 [false,true],0,"result = []\nfor i, row in enumerate(x):\n    expected, reply = row\n    if expected.strip().lower() != reply.strip().lower():\n        result.append(i)","Save the original index before dropping the correct replies.",[[1,2],[],[]])
grade(9,"Build a prompt evaluator","Report a dictionary with 'passed', 'blank' and 'wrong' counts. Each reply belongs in exactly one group. A blank is separate from a wrong code. This checks short codes only.",
 'x = ["", "OK"]\ncounts = {"blank": 0, "other": 0}\nfor s in x:\n    if s == "":\n        counts["blank"] += 1\n    else:\n        counts["other"] += 1\nresult = counts["blank"]',"A dictionary keeps named totals. The branches ensure only one count changes per reply. Split the nonblank branch again to check correctness.",
 ["","","A"],2,"result = {'passed': 0, 'blank': 0, 'wrong': 0}\nfor expected, reply in x:\n    clean = reply.strip().lower()\n    if not clean:\n        result['blank'] += 1\n    elif clean == expected.strip().lower():\n        result['passed'] += 1\n    else:\n        result['wrong'] += 1","Clean the reply first. Classify empty replies before checking agreement. Add all totals to check that no row was counted twice.",[{passed:1,blank:1,wrong:1},{passed:0,blank:0,wrong:0},{passed:1,blank:1,wrong:1}])
