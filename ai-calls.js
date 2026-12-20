import {pythonLiteral} from "./python-values"

// One independent walkthrough for each pair of repair and rebuild lessons.
// Keep these examples separate from the two calls the learner must predict.
const examples={
 trainai:[
 [[3],6,"Three crates at two minutes each give six minutes. Doubling the input also doubles the estimate."],
 [[[3,5]],4,"Add the two measured times to get eight. Dividing by two jobs gives a baseline of four minutes per job."],
 [[3,4,2],14,"Multiply three items by the weight four, then add two minutes of setup. The fixed part is added only once."],
 [[6,4],4,"The prediction misses by minus two. Squaring that difference gives four. A miss of plus two would cost the same."],
 [[1,5,2],-6,"The model predicts two and the target is five. Multiply the difference of minus three by two and by the input one. The negative slope points toward increasing the weight."],
 [[4,0.5,-2],5,"Half the slope is minus one. Subtracting minus one moves the weight from four to five."],
 [[0.6,0.5],true,"The score clears the threshold. The rule also accepts a score exactly on the threshold."],
 [[2,3,-1],5,"The weighted input is six. Adding minus one leaves five. The zero floor only changes negative totals."],
 [[3,8,2],2,"On this unseen job the model predicts six minutes. The absolute distance from eight is two."],
 [[[1],[6],0.25,1],3,"One pass sees one job. Start at zero. The slope is twice the difference of zero and six, times one. Subtract a quarter of minus twelve to reach three."]
 ],
 llmai:[
 [[["go","go","up","up"]],2,"A set keeps one copy of each token. Four positions contain only two different words."],
 [["  Sea   SEA sky "],["sea","sea","sky"],"Lowercase the text, then split at runs of whitespace. This step keeps repeated words."],
 [[["a","b","c","d"]],3,"Four words leave three gaps. Each gap connects a neighbouring pair. With fewer than two words there are no pairs."],
 [[1,4],0.25,"One matching continuation among four observations gives one quarter. For no observations the exercise uses zero as a fallback."],
 [[1,3],"West","West was observed three times and East once. Choose the larger count. Only a tie needs the East preference."],
 [[["bay","sea","sun","sky"]],["sun","sky"],"A two-word context keeps the last two words in their original order. A shorter list keeps everything available."],
 [[[2,3],[1,-1]],-1,"Multiply matching positions. Two times one gives two and three times minus one gives minus three. Their sum is minus one."],
 [[8,4,0.25],5,"Take a quarter of eight and the remaining three quarters of four. The contributions are two and three."],
 [[true],"lookup","A frequently changing fact needs a fresh lookup. True acts like the flag 1 and False like 0."],
 [[["go","up","go","up"],"go"],{up:2},"Inspect each go that has a following word. Both are followed by up, so the one dictionary key gets two visits."]
 ],
 ragai:[
 [[[8]],true,"There is one record to inspect. Availability alone tells us nothing about whether its contents are relevant."],
 [[1,6,4],true,"Day four lies between the start and end. The start counts as current, while the end day is the first expired day."],
 [["Tue","09:15"],"Tue 09:15","Join the day and time with one space. Keeping them together lets a search result retain the meaning of the time."],
 [[["sun","sun","sea"],["sun","sea","bay"]],2,"Turn each list into a set. The shared words are sun and sea. Repeating sun cannot add a third point."],
 [[8,4],5,"Take one quarter of the exact-word score and three quarters of the meaning score. Two plus three gives five."],
 [[[2,8,5],2],[8,5],"Order the scores from largest to smallest, then keep at most two. An oversized limit would keep all available scores."],
 [[0,0],false,"The document is both private and stale. Both checks must pass before a document can be used."],
 [["Bay","East Bay"],true,"The claim is nonempty and appears exactly in the passage. This simple text check cannot tell whether the passage contradicts the claim."],
 [[3,5],0.6,"Of five returned passages, three are useful. Precision divides the useful count by the returned count."],
 [["red blue",["red blue","red"]],0,"The first document shares two words and the second shares one. Return the winning position, starting at zero. A search without any match uses minus one here."]
 ],
 agentai:[
 [[6,2],4,"Six total places minus two taken leaves four. The lower bound prevents an overbooked trip from showing negative availability."],
 [[" North "],"lookup","Trimming leaves a route name, so a lookup is possible. An empty name would require a question first."],
 [["waiting"],false,"Waiting means the action is still pending. Only the exact status done confirms completion."],
 [[4,4],true,"Four people fall inside the allowed range and exactly fill four seats. Both limits must hold."],
 [["compare"],"prompt","In this example lookup means a tool, schedule means a resource and every other name selects a prompt."],
 [["book",0],false,"Booking changes a reservation. With no approval the agent must stop before acting. A read has a different rule."],
 [["East","Jo"],{route:"East"},"The receiving step only needs the route. Give it a dictionary with that one key and leave the name out."],
 [[2,3,6],true,"Two units already used plus three requested makes five. That fits the limit of six."],
 [["C",["A","B"]],true,"C has no earlier entry. A new key permits a first attempt. Seeing it again would require a different decision."],
 [["book",1,0,0],"stop","The action budget is exhausted. Check that limit first, even when the proposed booking already has approval."]
 ],
 evalai:[
 [[1,2],0.5,"One correct answer out of two gives a rate of one half. Zero trials need an explicit fallback to avoid division by zero."],
 [[[2,4],[1,3]],true,"The two sets share no item. This check protects a test set from containing a training example with the same id."],
 [["Bay "," Bay"],true,"Trim the outside spaces from both strings. Here case still matters, so changing a capital letter could change the verdict."],
 [[1,1],false,"There was a real event and an alert. A miss requires an event without an alert."],
 [[7,8],1,"Subtract the earlier count from the newer count. The improvement is one. A negative answer would indicate a drop."],
 [[[1,1,1]],true,"The list is nonempty and all three trials pass. Requiring some evidence prevents an empty set of trials from passing."],
 [[[7,4,2]],7,"A slowest-time report keeps the largest observation, even if most requests finish sooner."],
 [[9,3],3,"Divide the nine credits spent by the three successful answers. The exercise reserves minus one for no successes."],
 [[[75,90]],75,"The lower score identifies the weakest group. An average could conceal that group's poorer result."],
 [[80,84,0,4],false,"The score improved and there are no disclosures. Four slow requests still exceed the limit of three, so the candidate fails."]
 ]
}
export function callGuide(id,j,task,repair){
 const [args,output,trace]=examples[id][j]
 const call=task.spec.expr+"("+args.map(pythonLiteral).join(", ")+")"
 const [previous,answer]=task.spec.rows[0]
 const changes=repair?[]:[["Compare the earlier call",task.spec.expr+"("+previous.map(pythonLiteral).join(", ")+") → "+pythonLiteral(answer),"Which input changes in the new call? Apply the same rule before rebuilding the function."]]
 return {changes,title:task.spec.expr+" · Follow one call",idea:task.caption.replace("Repair the suggested function. ",""),
  sample:"result = "+call,trace:trace+"\nThe example stores "+pythonLiteral(output)+" in result.",
  workedCall:{args,output}}
}
