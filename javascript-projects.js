// Attach project prompts by the permanent studio id. Each short case doubles
// as an editable first run and an independent check of the reference program.
const projects=new Map()
function group(prefix,params,rows){
 rows.forEach(([name,input,output,hint,why],i)=>{
  const parameter=Array.isArray(params)?params[i]:params
  projects.set(prefix+i,{name,parameter,input,output,hint,why})
 })
}
group("idiom_js_",["readings","player","names","scores","votes","crates","quantities","charges","player","moves","fields","round"],[
 ["fillReadings",[null,0,null],[-1,0,-1],"Which entries really mean missing? Test the number zero separately.","Zero records a real measurement. The two null entries mark gaps and get the fallback."],
 ["profileName",{profile:{name:""}},"","Try a profile with an empty name. How does that differ from a missing profile?","Optional chaining lets the lookup stop safely. An empty string still counts as a supplied name."],
 ["countGuests",[" Mai ","mai"," ","MAI"],1,"At which point should you check for a blank name?","Trimming and changing case before adding names to a set turns three spellings into one guest."],
 ["rankScores",[10,2,11],[11,10,2],"Try sorting 10 next to 2. Which value comes first as text?","A numeric comparator orders by size. Sorting a copy keeps the original finishing order available."],
 ["countVotes",["B","A","B"],[["B",2],["A",1]],"What should happen to B's position on its second vote?","Updating a Map entry changes the count while preserving its first position."],
 ["unpackCrates",[["red",0],["blue",2]],["blue","blue"],"What list should a crate of size zero contribute?","Each pair expands to a list. Flattening once joins those lists without inserting empty slots."],
 ["validQuantities",[1,0.5],false,"A half is positive. Can it count a whole item?","The sign check and the integer check rule out different mistakes. An empty order also needs its own check."],
 ["totalCharges",[-8,3,0,1],4,"Should a refund cancel a charge in this report?","Filtering first keeps the refund out of the sum. Starting at zero also covers a day with no charges."],
 ["recordWin",{stats:{wins:1,ties:2},id:7},{stats:{wins:2,ties:2},id:7},"Which inner object would still be shared after a shallow copy?","The new record needs a new stats object too. Keeping ties shows why copying the other fields matters."],
 ["recentMoves",["A","B","C","D"],["D","C","B"],"Cut out the recent moves before changing their order.","The slice contains the last three moves and can be reversed safely because it is a separate array."],
 ["parseReadings",[" ","0","4.5","3x"],[0,4.5],"Compare converting a space with converting the text 0.","A blank can become zero during conversion. Checking the text first keeps a real zero and drops missing data."],
 ["qualifiers",[3,2,3,4],[3,4],"Separate the rule in position zero from the entries being tested.","The first three sets the threshold. Only the second three belongs to a candidate."]
])
group("production_js_",["bookings","jumps","transactions","letters","history","batch","scores","chunks","orders","visits","samples","routes"],[
 ["mergeBookings",[[4,5],[1,4],[7,8]],[[1,5],[7,8]],"After sorting by start, which booking could still overlap the next one?","Touching endpoints join the first two bookings. The gap before seven starts a new block."],
 ["hasLoop",[2,-1,0],1,"Keep track of positions visited. Which position would you visit twice?","The jumps go from zero to two and back to zero. Repeating a position means every later jump would repeat too."],
 ["accountTotals",[["T",3],["U",1],["T",-3]],[["T",0],["U",1]],"Should a balance of zero remove the account from the report?","T still appears first even when its last transaction cancels the first one."],
 ["packRuns",["a","a","b","a"],[["a",2],["b",1],["a",1]],"Compare each letter only with the last run.","The final a starts a fresh run because a b came between it and the first two."],
 ["walletBalance",[4,-2,"undo","undo","undo"],0,"An undo with no entries left should change nothing.","The first undo removes the debit, then the deposit disappears. The empty history absorbs the extra undo."],
 ["windowTotals",[2,1,4,2],[5,6],"Draw a box two items wide and slide it by one. Which item stays inside?","The middle four appears in both sums. Only a full box contributes an answer."],
 ["denseRanks",[2,8,8,4],[3,1,1,2],"Assign positions to distinct scores before going back to the original list.","The two eights share first place. Four takes second because there is just one distinct score above it."],
 ["completeMessages",["he","y||ta","il"],["hey",""],"Where does one message end when data arrives in pieces?","Joining the chunks restores hey. Two bars leave an empty message between them. The unfinished tail must wait."],
 ["orderNames",[[[1,""],[2,"Rio"]],[2,1,3]],["Rio","","Unknown"],"Check the difference between a missing id and a known id with an empty name.","The lookup finds the empty name for id 1. Only id 3 needs the fallback."],
 ["peakAttendance",[[1,3],[3,5],[4,6]],2,"If two events have the same time, which must be processed first?","Departures free a place at the end time. The overlap at four brings attendance to two."],
 ["splitAtTime",[5,[5,1],[4,2],[6,3]],[[2],[1,3]],"Choose a side for the cutoff itself before writing the condition.","Only times strictly before five belong in training. Sorting would change the order within each group."],
 ["fewestHops",[[1,2],[0],[3],[]],2,"Explore all places one hop away before expanding the next layer. Mark places as you add them.","The first route back to zero is a loop. Visiting in layers finds the two-hop route through position two."]
])
group("build_5_","roster",[
 ["displayNames",[{id:"a",name:"  "},{id:"b",name:" Bo "}],["a","Bo"],"When should a name made only of spaces fall back to the id?","Trimming before choosing a fallback prevents an empty label on the board."],
 ["activeIds",[{id:"a",active:1},{id:"b",active:true}],["b"],"Compare the number 1 and the Boolean true with strict equality.","A truthy number can slip through a loose condition. Only a Boolean true confirms participation."],
 ["numericScores",[{id:"a",score:"4"},{id:"b",score:0}],[0],"Which values already have the correct type?","Number.isFinite keeps zero and rejects numeric text without converting it."],
 ["firstMissingName",[{id:"a",name:"A"},{id:"b",name:" "}],"b","Stop as soon as you have the first failing record.","A blank after trimming needs attention even though the name field exists."],
 ["duplicateNames",[{id:"a",name:" Jo"},{id:"b",name:"JO"},{id:"c",name:"jo"}],["jo"],"Keep separate lists of names seen and names seen more than once.","All three names normalise to the same text. A set of duplicates lists that problem only once."],
 ["teamCounts",[{id:"a",team:"B"},{id:"b",active:true}],[["B",0],["Unassigned",1]],"Create the team entry even for an inactive player.","B exists with zero active players. Filtering early would hide that team."],
 ["latestPlayers",[{id:"a",score:9},{id:"a",name:"Nu"}],[{id:"a",name:"Nu"}],"Should any old field survive a full replacement?","Storing the entire last record removes the stale score. Merging would keep it by mistake."],
 ["scoreboard",[{id:"z",active:true,score:4},{id:"a",active:true,score:4}],["z","a"],"What should the comparator return for tied scores?","A tie preserves roster order. An alphabetical tie breaker would move a ahead of z."],
 ["rosterSummary",[{id:"a",active:true,score:9},{id:"a",active:false,score:9}],[1,0,0],"Resolve repeated ids before deciding who is active.","The newer record deactivates the player. Counting first would incorrectly keep nine points."]
])
group("build_6_","actions",[
 ["additions",["+cat","-","+!"],["cat","!"],"Check the first character before slicing the text.","The minus changes the editor but creates no addition. Each plus contributes its whole payload."],
 ["editedText",["-","+ab","-","U"],"a","Follow the current text one edit at a time. Ignore history commands here.","Deleting from empty changes nothing. The second deletion removes only the final b."],
 ["lengthHistory",["+ab","R","-"],[2,2,1],"How many outputs should three commands produce?","An ignored command still occupies a step. Repeating the length keeps the timeline aligned."],
 ["undoText",["+ab","+cd","U"],"ab","Save one old version per action, regardless of how many letters arrived.","Undo restores the state before the whole addition, so both c and d disappear."],
 ["ignoredEdits",["-","+a","U","U","R"],[0,3,4],"Which commands do nothing at the beginning and after the undo?","The first undo succeeds even though it restores empty text. The next undo has no past left."],
 ["replayText",["+a","+b","U","+c","R"],"ac","Draw a past stack and a future stack. Which one should a new edit clear?","Typing c creates a new branch of history. Redo must never bring back the old b."],
 ["historyButtons",["+a","U","-"],[false,true],"Can an ignored deletion erase the future?","Undo leaves a version ready to redo. A deletion on empty text leaves that version intact."],
 ["editTimeline",["+ab","-","U","R"],["ab","a","ab","a"],"Record a snapshot after each action finishes.","The two middle versions show that undo restores the deleted character. Redo repeats that deletion."],
 ["boundedHistory",["+a","+b","+c","U","U","U"],["a",0,2],"When a third saved version arrives, which one is too old?","Only the two most recent previous versions survive. Two undos reach a and the third cannot go further."]
])


const on=["on","news","Jo"], send=["emit","news","Hi"], off=["off","news","Jo"]
group("build_7_","events",[
 ["channels",[send,["off","music","Jo"],on],["news","music"],"Does a channel need a listener before it appears in this list?","The music channel appears even though the unsubscribe changes nothing. Count the mentions in order."],
 ["messages",[on,send,send],[["news","Hi"],["news","Hi"]],"Compare the first item of each triple with the action you want.","Two identical sends still represent two separate messages."],
 ["subscriptionCount",[on,on,["on","music","Jo"]],2,"Where can the same person subscribe twice legitimately?","Jo can join two channels. Repeating a subscription on the same channel adds nothing."],
 ["ignoredEvents",[off,on,on,off],[0,2],"Check membership before changing it. Use the original position in the stream.","The first removal has no target. The second signup repeats one that is already active."],
 ["missedMessages",[send,on,send,off,send],["Hi","Hi"],"Count listeners at the moment of each send.","Only the middle message reaches Jo. The first and last sends happen outside the subscription."],
 ["deliveries",[on,["on","news","Ali"],send],[["Jo","Hi"],["Ali","Hi"]],"For one send, visit listeners in the order they joined.","One send creates two deliveries. Sorting names would change the order."],
 ["oneTimeDeliveries",[on,send,send],[["Jo","Hi"]],"Which channel should lose listeners immediately after the first delivery?","Jo is removed from news on the first send. The next send has no recipient."],
 ["deliveryStats",[send,on,send,send],[3,2,1],"Count a send before checking how many people receive it.","There are three sends, two deliveries and never more than one recipient at a time."]
])
const zero=[3,"ok",0], late=[1,"ok",5], fail=[4,"fail",null]
group("build_8_","replies",[
 ["latestRequest",[fail,late],4,"Which field tells you when a request began?","The failure belongs to request four. The success arriving later still belongs to an older request."],
 ["latePositions",[fail,late,zero],[1,2],"Compare each number with the highest seen so far, including earlier rows.","Three is newer than one but still older than four. Both later positions count."],
 ["latestSuccess",[zero,fail,late],0,"Test the status before comparing ids. Can zero be a successful value?","The failure does not displace the newest success. Zero is its real value."],
 ["conflictingIds",[zero,zero,[3,"ok",2]],[3],"Track distinct successful values separately for each request.","Two identical successes alone agree. The third response creates the conflict."],
 ["lastStatuses",[zero,late,[3,"fail",null]],[[1,"ok"],[3,"fail"]],"Keep the last status first. Sort the remaining ids numerically.","The failure replaces the earlier success for request three. Arrival order and display order serve different purposes."],
 ["missingRequests",[[6,"ok",2],fail,fail],[5],"Start just after the smallest id. Where should the search stop?","The observed span is four through six. Repeating four leaves exactly one gap."],
 ["visibleValues",[fail,zero,late,[3,"ok",9]],[null,0,0,0],"Track the best successful id independently of the displayed value.","No success means null. Request three sets the display to zero and neither an older response nor a retry replaces it."],
 ["feedState",[late,fail],"stale","Compare the newest request's status with the availability of older data.","An older success can still populate the view, but the newest request failed. The reader needs a stale indicator."]
])
const tag=["tag","red"], blue=["tag","blue"], blank=["q","  "]
group("build_9_","fields",[
 ["filledFields",[blank,["q"," A "]],[["q"," A "]],"Which value should you test and which one should you return?","Trimming decides whether the value is blank. The saved pair keeps the original spaces."],
 ["tags",[tag,["q","map"],tag],["red","red"],"Would a set keep every selection?","A repeated tag is still a separate form entry. Filtering by key preserves both occurrences."],
 ["encodedValues",[["q","a+b c"]],["a%2Bb%20c"],"Try a plus sign next to a space.","Encoding separates a literal plus sign from a space so the server can recover both."],
 ["queryString",[["a&b","x=y"],tag],"a%26b=x%3Dy&tag=red","Which symbols come from the user and which join the entries?","Encode each key and value on its own. Only the joining ampersand and equals signs keep their special roles."],
 ["distinctFields",[tag,blue,tag],[tag,blue],"Compare the full pair before skipping an entry.","Two tags can share a key while carrying different values. Only the repeated red entry disappears."],
 ["orderedFields",[tag,["a","1"],blue],[["a","1"],tag,blue],"What should happen to two entries with the same key?","The a field moves first. Returning zero for equal keys keeps red before blue."],
 ["groupFields",[tag,["a","1"],blue],[["tag",["red","blue"]],["a",["1"]]],"Create a list when you first encounter a key and append later values to it.","A Map remembers the first appearance of each key. Each list remembers its own value order."],
 ["searchPath",[["tag"," red "],tag,blank,["a","x & y"]],"/search?a=x%20%26%20y&tag=red","Draw the rows after trimming, removing duplicates and sorting. Encode only at the end.","Trimming reveals the duplicate red tag. Removing the blank leaves two fields, and encoding protects the ampersand inside the value."]
])

// The short goal is shown in the directory. Full requirements remain in the editor.
const goals={
 101:"Follow two calls to a counter and identify which value its closure remembers.",
 102:"Predict when a promise callback runs compared with the surrounding log statements.",
 103:"Preserve a sold-out capacity of zero while supplying a fallback for missing data.",
 104:"Trace a property lookup from an object to its prototype.",
 105:"Keep a battery gauge in the range from 0 to 80, including both endpoints.",
 106:"Design a test that catches the loss of a score exactly at the qualifying threshold.",
 107:"Distinguish the first matching position from the last by testing a repeated value.",
 108:"Choose inputs that expose the difference between every value passing and only some passing.",
 109:"Test the starting value of a product using an empty list and a nonempty list.",
 110:"Check how many leading items the function removes before returning the tail.",
 111:"Distinguish missing experience points from a real score of zero.",
 112:"Check the fallback for a missing team and for a team with a name.",
 113:"Test the leaderboard with players who differ in score and eligibility.",
 200:"Use the minimum game count and unresolved scores to decide when to publish a leaderboard."
}
const checks=[
 "Compare a missing score with a recorded zero before choosing a default.",
 "Decide whether a score may be submitted when one permission changes.",
 "Check when a change to the source data should refresh the displayed result.",
 "Test a click on a child element inside a delegated control.",
 "Check what must be released when a component leaves the page.",
 "Compare the result of activating a control by keyboard and by pointer.",
 "Determine which round a callback should remember.",
 "Test when saved data is safe to restore as a score.",
 "Decide whether an arriving response still belongs to the current view.",
 "Distinguish a completed refresh from a request still in progress.",
 "Check pasted text before relying on the number it converts to.",
 "Test a missing stats object separately from an invalid wins field.",
 "Test a sort with numbers whose text order differs from their numeric order.",
 "Decide which records represent the same player when objects differ.",
 "Check whether a grouped total still reflects a changed record.",
 "Identify which original values must survive an update.",
 "Check what a reducer should do with its initial value and an empty input.",
 "Trace which fields survive a round trip through JSON.",
 "Identify when a cached calculation can be reused after an input changes.",
 "Resolve conflicting scores by checking which source is authoritative."
]
function projectModel(model,project){
 const {name,parameter,input,output,why,hint}=project
 const t=model.tasks[0]
 const rename=s=>s.replace(/\bsolve\b/g,name).replace(/\bx\b/g,parameter)
 const signature=name+"("+parameter+")"
 const setup=t.topic.split("Keep solve")[0].trim()
 const topic="Write "+signature+". Return the answer and leave the input unchanged."+(setup?"\n"+rename(setup):"")
 const sample=JSON.stringify(input)
 const changes=[["Trace this call",name+"("+sample+") → "+JSON.stringify(output),why],
  ...t.guide.changes.map(([label,call,note])=>[label,call.replace(/^solve\(/,name+"("),note])]
 const guide={...t.guide,trace:rename(t.guide.trace),changes}
 const spec={...t.spec,expr:name,rows:[...t.spec.rows]}
 if(!spec.rows.some(([[arg]])=>JSON.stringify(arg)===sample))spec.rows.push([[input],output])
 return {...model,revision:"named2",meaning:guide.trace,tasks:[{...t,guide,topic,why,hint,spec,
  experiment:{input,output},answer:rename(t.answer),start:rename(t.start)}]}
}
export function javascriptProjects(c){
 for(const r of c.lessons.slice(0,c.mainCount)){
  const n=r.p+1
  if(r.foundation)continue
  const studio=r.studio
  if(!studio||n<101)continue
  const project=projects.get(studio.id)
  if(project){
   const build=()=>projectModel(studio.make(),project)
   r.studio={...studio,goal:build().tasks[0].caption,make:build}
  }else{
   const goal=goals[n]||checks[Number(studio.id.split("case_")[1])]
   if(goal)r.studio={...studio,goal}
  }
 }
}
