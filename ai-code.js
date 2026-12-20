// Each row supplies an executable function, a plausible regression and independent calls.
export const programs={
3:[
['remaining(seats, group)','Return the available seats after a valid group boards.','seats - group','group - seats',[[[7,2],5],[[3,3],0],[[9,0],9]]],
['fits(seats, group)','Return True for positive groups that fit, including the last seat.','0 < group <= seats','0 < group < seats',[[[3,3],true],[[5,1],true],[[6,0],false],[[2,3],false]]],
['valid(group)','Allow integer groups from one through eight inclusive.','1 <= group <= 8','0 <= group <= 8',[[[0],false],[[1],true],[[8],true],[[9],false]]],
['charge(group, cents)','Charge each passenger the given price in cents.','group * cents','group + cents',[[[2,125],250],[[0,320],0],[[3,15],45]]],
['quote(group, rate)','Return the full integer price with a fixed booking fee of 3.','group * rate + 3','3',[[[0,5],3],[[2,4],11],[[1,10],13]]],
['fare(count, price_cents)','Return the price in cents after a fixed discount of 50 cents. Never return a negative price.','max(0, count * price_cents - 50)','count * price_cents - 50',[[[2,125],200],[[1,10],0],[[1,50],0]]],
['reserve(free, group)','Subtract a valid positive booking. Leave capacity unchanged on failure.','free - group if 0 < group <= free else free','free - group',[[[2,1],1],[[2,3],2],[[4,-1],4],[[3,3],0]]],
['total_saved(held, new)','Count both confirmed groups. Inputs are nonnegative passenger counts.','held + new','new',[[[2,3],5],[[0,7],7],[[8,0],8]]],
['promote(passed, errors)','Allow release only with at least one passed check and zero errors.','passed > 0 and errors == 0','errors == 0',[[[3,0],true],[[0,0],false],[[2,1],false]]],
['book(free, group, seen)','Return remaining seats. Reject duplicates, nonpositive and oversized groups without changing free seats. seen is 1 for a repeat and 0 otherwise.','free - group if not seen and 0 < group <= free else free','free - group if group <= free else free',[[[5,2,0],3],[[3,3,0],0],[[3,3,1],3],[[2,-1,0],2],[[2,4,0],2]]]
],
4:[
['minutes(crates)','Use the provisional rule of two minutes per crate.','2 * crates','crates + 2',[[[0],0],[[1],2],[[4],8]]],
['baseline(times)','Compute the mean of a nonempty list of times.','sum(times) / len(times)','sum(times)',[[[[2,4,6]],4],[[[2,3]],2.5],[[[8]],8]]],
['predict(x, w, b)','Use input x, weight w and bias b to calculate the linear prediction.','w * x + b','w * (x + b)',[[[2,3,1],7],[[0,5,4],4],[[5,2,-1],9]]],
['loss(y, prediction)','Square the difference between actual and predicted values.','(prediction - y) ** 2','abs(prediction - y)',[[[5,2],9],[[4,4],0],[[1,3],4]]],
['gradient(x, y, w)','For prediction w*x and one squared error, return two times the prediction error times x.','2 * (w*x - y) * x','2 * (w*x - y)',[[[2,4,1],-8],[[3,3,2],18],[[0,8,2],0]]],
['update(weight, rate, slope)','Apply one step of gradient descent. Subtract rate times slope.','weight - rate * slope','weight + rate * slope',[[[1,0.1,-8],1.8],[[2,0.5,2],1],[[1,0,9],1]]],
['alert(score, threshold)','Flag a score at or above the selected threshold.','score >= threshold','score > threshold',[[[0.5,0.5],true],[[0.2,0.4],false],[[0.9,0.7],true]]],
['relu(x, weight, bias)','Compute a weighted input plus bias. If the result is negative, use zero.','max(0, weight * x + bias)','weight * x + bias',[[[-3,2,1],0],[[3,2,1],7],[[0,1,0],0]]],
['holdout_error(x, y, weight)','Return absolute error for an unseen sample without refitting the zero-bias model.','abs(y - weight*x)','y - weight*x',[[[4,6,2],2],[[1,4,2],2],[[5,10,2],0]]],
['train(xs, ys, rate, epochs)','Fit a zero-bias model. Start at zero. For each epoch and each pair in order, subtract rate times 2 times (weight*x minus y) times x. Return the final weight.','@w = 0\nfor _ in range(epochs):\n    for x, y in zip(xs, ys):\n        w -= rate * 2 * (w*x - y) * x\nreturn w','0',[[[[1,2],[2,4],0.125,1],2],[[[1],[4],0.25,2],3],[[[1,2],[3,6],0.125,3],3],[[[2],[4],0.125,0],0]]]
],
5:[
['vocab(words)','Count distinct words using a set.','len(set(words))','len(words)',[[[['a','b','a']],2],[[[]],0],[[['red']],1]]],
['split_words(text)','Lowercase and split on whitespace.','text.lower().split()','text.split()',[[[' Bay  EAST '],['bay','east']],[[''],[]],[['A a'],['a','a']]]],
['pairs(words)','Count adjacent pairs within a single sequence. Empty input has none.','max(0, len(words)-1)','len(words)-1',[[[['a','b','c']],2],[[[]],0],[[['a']],0]]],
['chance(hits, total)','Return the fraction of matches, or zero if no observations exist.','hits / total if total else 0','hits / total',[[[2,4],0.5],[[0,0],0],[[3,3],1]]],
['choose(east, west)','Return East if its count is at least West’s, otherwise West.','"East" if east >= west else "West"','"East" if east > west else "West"',[[[3,1],'East'],[[2,2],'East'],[[0,1],'West']]],
['history(words)','Keep only the last two words as a list.','words[-2:]','words[:2]',[[[['x','red','bay']],['red','bay']],[[['x']],['x']],[[[]],[]]]],
['dot(a, b)','Return the dot product of two two-dimensional vectors.','a[0]*b[0] + a[1]*b[1]','a[0]*b[0]',[[[[1,2],[3,4]],11],[[[0,2],[1,2]],4],[[[1,1],[1,-1]],0]]],
['blend(a, b, p)','Return the weighted sum. Give a weight p and b the remaining weight, 1 minus p.','p*a + (1-p)*b','p*a + p*b',[[[2,8,0.5],5],[[4,6,1],4],[[1,2,0],2]]],
['source(frequent_changes)','Input 1 means the facts change often. Return lookup then, otherwise stable.','"lookup" if frequent_changes else "stable"','"stable"',[[[1],'lookup'],[[0],'stable']]],
['learn(words, token)','Train one bigram row. Count every word directly after token and return the counts as a dictionary. An unseen token returns an empty dictionary.','@row = {}\nfor i in range(len(words)-1):\n    if words[i] == token:\n        word = words[i+1]\n        row[word] = row.get(word, 0) + 1\nreturn row','{}',[[[['bay','a','bay','b','bay','a'],'bay'],{a:2,b:1}],[[['bay'],'bay'],{}],[[['west','sea','sea'],'sea'],{sea:1}]]]
],
6:[
['available(records)','Return True only if there is at least one source record.','len(records) > 0','len(records) >= 0',[[[[]],false],[[[1,2]],true]]],
['current(start, end, today)','Include the first day and exclude the expiry day.','start <= today < end','start < today <= end',[[[2,5,2],true],[[2,5,5],false],[[2,5,4],true]]],
['passage(day, time)','Retain the day before the time, separated by one space.','day + " " + time','time',[[['Sat','08:00'],'Sat 08:00'],[['Sun','12:00'],'Sun 12:00']]],
['overlap(a, b)','Count distinct common words in two lists.','len(set(a).intersection(set(b)))','len(a)',[[[['bay','bay','east'],['bay']],1],[[['east'],['west']],0]]],
['hybrid(lex, semantic)','Give the lexical score 25 percent of the weight and the semantic score 75 percent.','0.25*lex + 0.75*semantic','0.75*lex + 0.25*semantic',[[[4,0],1],[[0,4],3],[[2,2],2]]],
['top(scores, k)','Return the k highest scores from highest to lowest.','sorted(scores, reverse=True)[:k]','sorted(scores)[:k]',[[[[3,5,1],2],[5,3]],[[[4],0],[]],[[[2],3],[2]]]],
['permit(public, fresh)','Return a Boolean. Both flags must be 1.','public == 1 and fresh == 1','public == 1 or fresh == 1',[[[1,1],true],[[1,0],false],[[0,1],false]]],
['supported(claim, source)','Check whether this exact case-sensitive quote occurs in source. Empty text is never evidence.','len(claim)>0 and claim in source','claim in source',[[['East','Bay East'],true],[['','Bay'],false],[['West','Bay'],false]]],
['precision(useful, returned)','Divide useful by returned. Use 0 for this exercise when no results exist.','useful / returned if returned else 0','returned / useful',[[[2,4],0.5],[[0,0],0],[[1,1],1]]],
['retrieve(query, docs)','Find the highest positive count of distinct shared words. Return its first zero-based index. Lowercase and split on whitespace. Return -1 if none match.','@best = -1\nhigh = 0\nfor i, doc in enumerate(docs):\n    score = len(set(query.lower().split()).intersection(doc.lower().split()))\n    if score > high:\n        high, best = score, i\nreturn best','0',[[['east ferry',['West ferry','East ferry']],1],[['ice',['wind']],-1],[['a',['A','a']],0],[['a',[]],-1]]]
],
7:[
['seats(total, taken)','Return the nonnegative number of free seats.','max(0, total-taken)','total-taken',[[[4,1],3],[[1,2],0]]],
['tool(route)','Return lookup for a nonempty route after trimming spaces and ask otherwise.','"lookup" if route.strip() else "ask"','"lookup" if route else "ask"',[[['East'],'lookup'],[['  '],'ask'],[[''],'ask']]],
['confirmed(status)','Return True only for recorded status done.','status == "done"','status != "error"',[[['proposed'],false],[['done'],true],[['error'],false]]],
['allowed(n, free)','An integer booking must be between 1 and 8 and fit available seats.','1 <= n <= 8 and n <= free','1 <= n <= 8',[[[3,2],false],[[8,9],true],[[9,10],false],[[0,2],false]]],
['kind(name)','Return tool for lookup, resource for schedule and prompt for any other sample.','"tool" if name=="lookup" else "resource" if name=="schedule" else "prompt"','"tool"',[[['lookup'],'tool'],[['schedule'],'resource'],[['compare'],'prompt']]],
['may_run(action, approved)','Permit read. Permit book only when the approval flag is 1. Refuse all others.','action=="read" or (action=="book" and approved==1)','action=="read" or approved==1',[[['read',0],true],[['book',1],true],[['book',0],false],[['other',1],false]]],
['handoff(route, name)','Return a dictionary containing only the route key. Leave out the passenger name.','{"route": route}','{"route": route, "name": name}',[[['A','Test'],{route:'A'}],[['B','Sample'],{route:'B'}]]],
['budget(used, requested, cap)','Return True if all requested calls fit the inclusive budget.','used + requested <= cap','used < cap',[[[1,2,3],true],[[1,5,3],false],[[3,1,3],false]]],
['again(key, seen)','Return True only when the request key has not been seen.','key not in seen','key in seen',[[['B',['B']],false],[['A',['B']],true]]],
['decide(action, approved, seen, left)','Return stop if the budget is gone, read for a lookup, verify for a repeated booking, book for a new approved booking and ask otherwise. Flags are 0 or 1.','@if left <= 0:\n    return "stop"\nif action == "lookup":\n    return "read"\nif action == "book" and seen:\n    return "verify"\nif action == "book" and approved:\n    return "book"\nreturn "ask"','"book"',[[['lookup',0,0,1],'read'],[['book',1,1,1],'verify'],[['book',0,0,1],'ask'],[['book',1,0,1],'book'],[['book',1,0,0],'stop'],[['other',1,0,1],'ask']]]
],
9:[
['rate(ok, n)','Return successful fraction, or 0 when n is zero.','ok/n if n else 0','ok/n',[[[3,4],0.75],[[0,0],0]]],
['separate(train, test)','Return True for disjoint lists of IDs.','len(set(train).intersection(test)) == 0','train != test',[[[[1,2],[2,3]],false],[[[1],[2]],true]]],
['grade(got, target)','Ignore surrounding spaces and compare exact remaining text.','got.strip()==target.strip()','got==target',[[[' East ','East'],true],[['West','East'],false]]],
['missed(actual, alert)','A missed event has actual flag 1 and alert flag 0.','actual==1 and alert==0','actual != alert',[[[1,0],true],[[0,1],false],[[0,0],false]]],
['compare(a, b)','Return B minus A to measure the candidate improvement.','b - a','abs(b-a)',[[[8,5],-3],[[8,10],2]]],
['reliable(passes)','Require a nonempty list in which every flag is 1.','len(passes)>0 and all(passes)','any(passes)',[[[[1,0,1]],false],[[[1,1]],true],[[[]],false]]],
['slowest(times)','Find the longest observed request, or 0 for no requests.','max(times) if times else 0','min(times)',[[[[1,2,8]],8],[[[]],0]]],
['unit_cost(spend, solved)','Divide credits by successes. Use -1 as the classroom marker for no successes.','spend/solved if solved else -1','spend/solved',[[[120,60],2],[[10,0],-1]]],
['weakest(scores)','Return the smallest route score in a nonempty list.','min(scores)','sum(scores)/len(scores)',[[[[90,80,50]],50],[[[100]],100]]],
['release(base, candidate, private, slow)','Approve when candidate accuracy at least matches baseline, there are zero private disclosures and latency is at most 3 seconds.','candidate >= base and private == 0 and slow <= 3','candidate >= base',[[[90,94,1,2],false],[[80,80,0,3],true],[[90,95,0,4],false],[[90,89,0,2],false],[[90,92,0,2],true]]]
]}
export function codeTask(course,j,debug){
 const [signature,caption,body,broken,rows]=programs[course][j]
 const wrap=b=>'def '+signature+':\n    '+(b.startsWith('@')?b.slice(1):'return '+b).replace(/\n/g,'\n    ')
 const answer=wrap(body),spec={expr:signature.split('(')[0],rows}
 return {answer,spec,start:debug?wrap(broken):wrap('@pass'),caption:(debug?'Repair the suggested function. ':'')+caption,topic:signature,why:'Try another input. '+caption,l:{lang:'Python',test:spec,answer}}
}
