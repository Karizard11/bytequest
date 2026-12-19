import {unit} from "./series-unit"

const batches=[
 [[1,3],[2,5],[3,7],[4,9]],[[1,2],[1,4],[2,5],[5,12]],[[0,0],[2,4],[3,6],[5,10]],[[1,5],[2,3],[4,8],[7,15],[9,16]]
]
const train=(idea,pre,rows)=>unit(idea,batches,"a=[row[0] for row in x]\ny=[row[1] for row in x]\n"+pre,rows,{intro:"Each pair is [crates, actual minutes]. Keep observations in order."})
const trainai=[
 train("Keep the feature available at departure separate from minutes observed after arrival. A provisional rule budgets two minutes per crate.","p=[2*t for t in a]",`list of crate counts|a
list of actual times|y
times predicted by the two-minute rule|p
signed errors, prediction minus actual|[s-t for s,t in zip(p,y)]`),
 train("A constant baseline estimates every trip with the training mean. Hold the final trip aside to check the estimate.","past=y[:-1]\nb=sum(past)/len(past)",`number of training trips|len(past)
mean training time|b
actual time of the held-out trip|y[-1]
absolute error on that trip|abs(y[-1]-b)`),
 train("A slope of two means two more minutes per extra crate. An intercept of one charges one minute even for an empty boat.","p=[2*t+1 for t in a]",`linear predictions|p
last prediction|p[-1]
number predicted exactly|sum(s==t for s,t in zip(p,y))
maximum absolute difference|max(abs(s-t) for s,t in zip(p,y))`),
 train("Compare absolute and squared errors for a fixed slope of two and zero intercept. A few large misses affect squared error disproportionately.","err=[2*v-t for v,t in zip(a,y)]",`absolute errors|[abs(e) for e in err]
squared errors|[e*e for e in err]
mean absolute error|sum(map(abs,err))/len(err)
mean squared error|sum(e*e for e in err)/len(err)`),
 train("For a zero-intercept line, each squared error contributes 2 × (prediction − actual) × crates to the slope gradient. A positive gradient calls for a smaller weight.","w=1\ng=[2*(w*v-t)*v for v,t in zip(a,y)]",`first sample gradient|g[0]
list of individual gradients|g
mean gradient|sum(g)/len(g)
new weight after subtracting 0.01 times the mean gradient|w-0.01*sum(g)/len(g)`),
 train("Each training pass must start with the previous weight. With learning rate 0.01, use the average gradient from the full batch on each of three passes.",`w=0
history=[]
for epoch in range(3):
    gradient=sum(2*(w*v-t)*v for v,t in zip(a,y))/len(a)
    w-=0.01*gradient
    history.append(w)`,`weight after one pass|history[0]
all three weights|history
last prediction using the final weight|w*a[-1]
mean absolute error using the final weight|sum(abs(w*v-t) for v,t in zip(a,y))/len(a)`),
 train("Treat a prediction of six minutes or more as a delay alert. Compare it with observed times of at least six to identify misses.","pairs=[(2*v>=6,t>=6) for v,t in zip(a,y)]",`predicted flags in order|[p for p,t in pairs]
count of true positives|sum(p and t for p,t in pairs)
count of missed delays|sum(not p and t for p,t in pairs)
count of false alerts|sum(p and not t for p,t in pairs)`),
 train("A ReLU unit keeps positive values and clips negative values to zero. Two units can represent separate low-load and high-load effects.","h=[max(0,v-2) for v in a]\nl=[max(0,2-v) for v in a]",`positive excess above two crates for each trip|h
positive shortfall below two for each trip|l
estimates using 5 plus twice the excess minus the shortfall|[5+2*u-v for u,v in zip(h,l)]
number of trips where both units are zero|sum(u==v==0 for u,v in zip(h,l))`),
 train("Compare two fixed slopes on the final two trips. Use a tie rule chosen before inspecting the results. Never use their outcomes to refit the slopes.","test=x[-2:]\ndef mae(w):\n    return sum(abs(w*v-t) for v,t in test)/2",`MAE at slope 1|mae(1)
MAE at slope 2|mae(2)
slope with lower MAE, choosing 1 on ties|1 if mae(1)<=mae(2) else 2
absolute gap between the errors|abs(mae(1)-mae(2))`),
 train("Deliver a fitted model with an honest comparison. Reserve the last row. Fit a line through zero to earlier rows using sum of products divided by sum of squared features.",`pairs=x[:-1]
w=sum(v*t for v,t in pairs)/sum(v*v for v,t in pairs)
base=sum(y[:-1])/len(pairs)
p=w*a[-1]`,`fitted slope|w
held-out prediction|p
held-out absolute error|abs(p-y[-1])
whether the new model beats the training-mean baseline strictly|abs(p-y[-1])<abs(base-y[-1])`)
]

const corpora=["Bay east bay west BAY east","sea sea sky sea","Dock","Reef Bay reef sun reef Bay reef"]
const words=(idea,pre,rows)=>unit(idea,corpora,"w=x.lower().split()\n"+pre,rows,{intro:"x is nonempty text. Split on whitespace after lowercasing. Break ties alphabetically."})
const llmai=[
 words("A vocabulary is the set of distinct tokens. Repeating a word increases the token count without creating a new entry.","v=sorted(set(w))",`token count|len(w)
sorted vocabulary|v
vocabulary size|len(v)
number of occurrences after the first of each word|len(w)-len(v)`),
 words("An integer dictionary compresses text only if the decoder keeps the same ordering. Assign zero-based IDs in alphabetical order.","v=sorted(set(w))\nids=[v.index(t) for t in w]",`ID of the first word|ids[0]
list of all IDs|ids
tokens recovered from the IDs|[v[i] for i in ids]
next unused ID|len(v)`),
 words("A bigram is an ordered adjacent pair. The final word has no outgoing link. Collect only the successors of the first token.","pairs=list(zip(w,w[1:]))\nnexts=[b for a,b in pairs if a==w[0]]",`number of adjacent pairs|len(pairs)
successor list in text order|nexts
distinct successors in sorted order|sorted(set(nexts))
number of times the first token follows itself|nexts.count(w[0])`),
 words("A conditional probability divides the frequency of one continuation by the total outgoing count. A terminal token has an empty distribution.","from collections import Counter\nc=Counter(b for a,b in zip(w,w[1:]) if a==w[0])\nn=sum(c.values())",`outgoing count|n
successor counts as a dictionary|dict(c)
probability of each observed successor as a dictionary|{t:k/n for t,k in c.items()}
largest probability or zero|max(c.values(),default=0)/n if n else 0`),
 words("A greedy decoder chooses the most frequent successor. Stop at an unseen context instead of inventing a continuation.",`from collections import Counter
def follow(token):
    c=Counter(b for a,b in zip(w,w[1:]) if a==token)
    return min(c,key=lambda t:(-c[t],t)) if c else None
first=follow(w[0])`,`seed token|w[0]
first generated token or None|first
second generated token or None|follow(first)
number of distinct tokens with a continuation|len(set(w[:-1]))`),
 words("A two-token history can distinguish contexts that end in the same word. Do not generate a partial context from a one-token document.","contexts=list(zip(w,w[1:],w[2:]))",`number of full triples|len(contexts)
last two tokens or the shorter available history|w[-2:]
continuations of the opening two-token context|[c for a,b,c in contexts if [a,b]==w[:2]]
number of distinct full two-token prefixes with a continuation|len(set((a,b) for a,b,c in contexts))`),
 unit("Similarity depends on direction as well as size. Compute a dot product and two lengths before dividing. Use zero similarity for a zero vector.",[[[1,2],[3,4]],[[0,0],[1,5]],[[1,2],[-2,1]],[[3,4],[-3,-4]]],"import math\na,b=x\ndot=sum(u*v for u,v in zip(a,b))\nna=math.sqrt(sum(u*u for u in a))\nnb=math.sqrt(sum(u*u for u in b))",`dot product|dot
length of the first vector|na
length of the second vector|nb
cosine similarity or zero|dot/(na*nb) if na*nb else 0`,{intro:"x is a pair of vectors."}),
 unit("A softmax gives higher scores more weight without discarding weaker votes. Subtract the maximum before exponentiation to keep large scores finite.",[[[0,0],[2,8]],[[1,2,3],[6,1,5]],[[1001,1000],[1,9]],[[-1],[4]]],`import math
scores,values=x
terms=[math.exp(v-max(scores)) for v in scores]
p=[v/sum(terms) for v in terms]`,`largest score|max(scores)
normalized weights|p
index of the first highest weight|p.index(max(p))
weighted sum of values|sum(a*b for a,b in zip(p,values))`,{intro:"x contains a list of scores and an equally long list of values."}),
 words("Adding one count for every vocabulary token gives unseen continuations a small probability. Include all possible next words in the denominator.","v=sorted(set(w))\nfollowing=[b for a,b in zip(w,w[1:]) if a==w[0]]\nn=len(v)+len(following)",`sorted vocabulary|v
smoothed denominator|n
probabilities in vocabulary order|[(1+following.count(t))/n for t in v]
number of possible successors missing from the raw sample|len(set(v)-set(following))`),
 words("Build a complete local bigram generator. Train on the text, start with its first token, and append at most four successors. A limit also stops cycles.",`from collections import Counter
table={}
for a,b in zip(w,w[1:]):
    table.setdefault(a,Counter())[b]+=1
out=[w[0]]
while len(out)<5 and out[-1] in table:
    row=table[out[-1]]
    out.append(min(row,key=lambda t:(-row[t],t)))`,`number of context rows|len(table)
generated tokens including the seed|out
generated sentence joined with spaces|" ".join(out)
whether the last token has no successor|out[-1] not in table`)
]

const archives=[
 ["east ferry",["East ferry at noon","West ferry","East east bay"],[1,1,0],[1,1,1]],
 ["pier",["Pier 4","Pier 5","Bay"],[1,1,1],[0,1,1]],
 ["night train",["day bus","next ferry"],[1,0],[1,1]],
 ["blue ferry",["blue ferry","ferry blue","blue","orange ferry"],[0,1,1,1],[1,1,1,0]]
]
const search=(idea,pre,rows)=>unit(idea,archives,"query,docs,public,fresh=x\nq=set(query.lower().split())\nd=[set(t.lower().split()) for t in docs]\n"+pre,rows,{intro:"x holds a query, documents, public flags and fresh flags. Use lowercase whitespace tokens. Document IDs start at zero. A flag of 1 means yes."})
const ragai=[
 search("Identify a usable source before drafting an answer. Even a perfect text match can be unavailable to the caller.","ids=[i for i in range(len(d)) if public[i] and fresh[i]]",`document count|len(d)
IDs both public and fresh|ids
texts for those IDs|[docs[i] for i in ids]
number excluded|len(d)-len(ids)`),
 search("Keep stable document IDs when filtering. A row number in a filtered list is not the original citation.","records={str(i):t for i,t in enumerate(docs)}",`mapping from string ID to original text|records
numeric IDs of public records|[i for i,v in enumerate(public) if v]
numeric IDs of expired records|[i for i,v in enumerate(fresh) if not v]
mapping restricted to current public records with string keys|{str(i):t for i,t in enumerate(docs) if public[i] and fresh[i]}`),
 search("A chunk should remember where it came from. Split the original text into consecutive two-word chunks, retaining the final short fragment.",`chunks=[]
for i,text in enumerate(docs):
    tokens=text.split()
    for start in range(0,len(tokens),2):
        chunks.append([i," ".join(tokens[start:start+2])])`,`number of chunks|len(chunks)
original document ID of each chunk|[c[0] for c in chunks]
chunk texts in order|[c[1] for c in chunks]
full list of ID and text pairs|chunks`),
 search("A distinct-word search should not give a document extra points for repeating a word. Measure overlap before applying access controls.","scores=[len(q.intersection(words)) for words in d]",`overlap counts|scores
number of positive scores|sum(v>0 for v in scores)
highest score|max(scores)
first index with the highest positive score or -1|scores.index(max(scores)) if max(scores) else -1`),
 search("Expand the query with an explicit synonym list. This is a transparent keyword approximation, so compare it with the unexpanded result.","terms={'pier':'bay','train':'bus','ferry':'boat'}\nexpanded=q.union(terms[t] for t in q if t in terms)",`sorted additional query words|sorted(expanded-q)
overlap counts after expansion|[len(expanded.intersection(s)) for s in d]
IDs matching only after expansion|[i for i,s in enumerate(d) if not s.intersection(q) and s.intersection(expanded)]
size of expanded set|len(expanded)`),
 search("Ranking needs a tie rule. Sort positive overlaps by decreasing score, preserving smaller document IDs first on ties.","scores=[len(s.intersection(q)) for s in d]\norder=sorted((i for i,s in enumerate(scores) if s),key=lambda i:(-scores[i],i))",`ranked IDs|order
first two matching documents as original text|[docs[i] for i in order[:2]]
scores in ranked order|[scores[i] for i in order]
top ID or -1 when nothing matches|order[0] if order else -1`),
 search("Rank only documents the caller can access. An excluded top hit must not displace a weaker usable document.","ok=[i for i in range(len(d)) if public[i] and fresh[i]]\nscores=[len(q.intersection(s)) if i in ok else 0 for i,s in enumerate(d)]",`usable IDs including nonmatches|ok
scores with excluded records assigned zero|scores
first best positive ID or -1|scores.index(max(scores)) if max(scores) else -1
number of excluded matching records|sum(i not in ok and bool(q.intersection(s)) for i,s in enumerate(d))`),
 search("A quote must come from an accessible, current record. For this check require the complete query as a case-insensitive substring. A word overlap alone does not suffice.","matches=[i for i,t in enumerate(docs) if public[i] and fresh[i] and query.lower() in t.lower()]",`IDs supporting the exact phrase|matches
number of sources supporting it|len(matches)
first supporting text or empty string|docs[matches[0]] if matches else ""
whether to abstain when nothing supports it|not matches`),
 search("Separate retrieval volume from usefulness. Here retrieval returns all documents with at least one shared word. A result is useful only if it is public and fresh.","hits=[i for i,s in enumerate(d) if q.intersection(s)]\ngood=[i for i in hits if public[i] and fresh[i]]",`retrieved count|len(hits)
useful count|len(good)
useful fraction or zero if nothing returned|len(good)/len(hits) if hits else 0
rejected IDs in original order|[i for i in hits if i not in good]`),
 search("Build a small TF-IDF retriever. After filtering, use binary term frequency. Each query term weighs 1 + ln((N+1)/(df+1)). Sum weights for distinct matching terms, breaking ties by smaller original ID.",`import math
ok=[i for i in range(len(d)) if public[i] and fresh[i]]
weights={t:1+math.log((len(ok)+1)/(1+sum(t in d[i] for i in ok))) for t in sorted(q)}
scores={i:sum(w for t,w in weights.items() if t in d[i]) for i in ok}
order=sorted((i for i in ok if scores[i]>0),key=lambda i:(-scores[i],i))`,`term weights keyed by query word|weights
ranked positive IDs|order
best matching original document or empty string|docs[order[0]] if order else ""
whether to abstain|not order`)
]

const jobs=[
 [["read","A",1,0],["book","B",2,1],["book","B",2,1]],
 [["book","A",0,1],["book","C",4,0],["delete","Y",1,1]],
 [["book","D",7,1],["book","D",1,1],["read","D",1,0],["read","E",1,0]],
 [["read","X",1,1],["book","Y",3,1],["book","Z",1,1],["book","Q",1,1]]
]
const agent=(idea,pre,rows)=>unit(idea,jobs,pre,rows,{intro:"x is a local queue of [action, key, requested seats, approval flag]. A flag of 1 means approved. Nothing contacts an external tool."})
const agentai=[
 agent("Separate lookups from actions that could change state. Reject unknown operations even if they include approval.","names=[row[0] for row in x]",`action names in order|names
read count|names.count("read")
booking count|names.count("book")
keys with unknown actions|[k for a,k,n,p in x if a not in ("read","book")]`),
 agent("A local tool contract has an operation name and required fields. Limit the available tools to reading and booking.","valid=[r for r in x if r[0] in ('read','book')]",`names of supported operations requested in sorted unique order|sorted(set(r[0] for r in valid))
keys of supported calls including repeats|[r[1] for r in valid]
unsupported operation count|len(x)-len(valid)
booking arguments as key and quantity pairs|[[k,n] for a,k,n,p in valid if a=="book"]`),
 agent("Recording a request and observing its result are separate steps. In this exercise only reads receive a reply.","log=[[k,'done' if a=='read' else 'pending'] for a,k,n,p in x]",`complete key and state log|log
completed keys in order|[k for k,s in log if s=="done"]
pending count|sum(s=="pending" for k,s in log)
whether all calls finished|all(s=="done" for k,s in log)`),
 agent("Check booking arguments before asking for approval. For this tool a group must contain one to four passengers inclusive.","orders=[(k,n) for a,k,n,p in x if a=='book']\nvalid=[(k,n) for k,n in orders if 1<=n<=4]",`number of booking requests|len(orders)
valid keys including repeats|[k for k,n in valid]
invalid quantities|[n for k,n in orders if not 1<=n<=4]
sum of valid quantities|sum(n for k,n in valid)`),
 agent("Model a local catalogue with read-only resources and an action tool. A catalogue entry alone never grants permission.","catalog={'read':'resource','book':'tool'}\ntypes=[catalog.get(r[0],'unknown') for r in x]",`classification of each request in order|types
resource count|types.count("resource")
tool count|types.count("tool")
unknown keys|[r[1] for r,t in zip(x,types) if t=="unknown"]`),
 agent("A read is allowed. A booking requires approval. No other verb is permitted. Ignore quantities for this permission check.","allowed=[a=='read' or (a=='book' and p==1) for a,k,n,p in x]",`permission flags|allowed
permitted keys in order|[r[1] for r,ok in zip(x,allowed) if ok]
denied keys in order|[r[1] for r,ok in zip(x,allowed) if not ok]
number of approved bookings|sum(a=="book" and p==1 for a,k,n,p in x)`),
 agent("Keep only the last two requests in short-term context. Summarise older actions as a count and exclude the approval field from the handoff.","recent=x[-2:]",`how many older calls were trimmed|len(x)-len(recent)
recent keys in order|[r[1] for r in recent]
recent records as action and key pairs|[r[:2] for r in recent]
number of different keys in recent context|len(set(r[1] for r in recent))`),
 agent("A read costs one credit. Every other request costs two. Start with four credits and stop before the first unaffordable request. Do not skip it to process cheaper work.",`left=4
ran=[]
for a,k,n,p in x:
    cost=1 if a=="read" else 2
    if cost>left:
        break
    ran.append(k)
    left-=cost`,`processed keys in order|ran
remaining credits|left
untouched request count|len(x)-len(ran)
whether the budget stopped processing early|len(ran)<len(x)`),
 agent("Only a successful booking consumes a key. For this exercise success requires approval and a group from one to four. Block later successful candidates with the same key.",`accepted=[]
repeated=[]
for a,k,n,p in x:
    if a=="book" and p and 1<=n<=4:
        if k in accepted:
            repeated.append(k)
        else:
            accepted.append(k)`,`accepted keys in order|accepted
blocked repeated keys|repeated
accepted count|len(accepted)
number of requests that created no booking|len(x)-len(accepted)`),
 agent("Simulate a dispatcher with five seats and at most three requests. A read reports free seats. Verify an accepted duplicate before checking approval. Book only approved groups of one to four that fit. Deny everything else.",`left=5
seen=[]
log=[]
for a,k,n,p in x[:3]:
    if a=="read":
        log.append(left)
    elif a=="book" and k in seen:
        log.append("verify")
    elif a=="book" and p and 1<=n<=4 and n<=left:
        left-=n
        seen.append(k)
        log.append("book")
    else:
        log.append("deny")`,`ordered log with integers for reads and strings for other decisions|log
remaining seats|left
accepted keys|seen
unprocessed request count|len(x[3:])`)
]

const observations=[
 [[1,1,40,3],[0,1,80,1],[1,0,50,2],[0,0,10,1]],[[1,1,20,1],[0,0,30,2],[1,1,40,2]],
 [[1,0,110,4],[0,1,150,6]],[[0,0,5,2],[1,1,25,1],[0,0,35,1],[0,1,105,3],[1,0,95,2]]
]
const audit=(idea,pre,rows)=>unit(idea,observations,"n=len(x)\n"+pre,rows,{intro:"x contains [expected flag, predicted flag, latency in ms, cost in credits]. Each row is a separate trial."})
const evalai=[
 audit("Define success before measuring it. Here one correct decision means the two flags agree, whether they are both zero or both one.","ok=[a==b for a,b,t,c in x]",`correctness flags|ok
correct count|sum(ok)
mistake count|n-sum(ok)
accuracy as a fraction|sum(ok)/n`),
 audit("Reserve the last trial for an independent check. The rest are development rows. A holdout with only one label cannot show performance for both labels.","dev=x[:-1]\ntest=x[-1]",`development size|len(dev)
development target labels in order|[r[0] for r in dev]
held-out expected flag|test[0]
whether that flag appears in development|any(r[0]==test[0] for r in dev)`),
 audit("A strict grader requires correctness and latency at most 80 ms. Keep evidence for failures even if the answers were correct.","passed=[a==b and t<=80 for a,b,t,c in x]",`pass flags|passed
indices that failed, starting at zero|[i for i,v in enumerate(passed) if not v]
fraction passing|sum(passed)/n
count too slow regardless of correctness|sum(r[2]>80 for r in x)`),
 audit("A false positive raises a needless alert. A false negative misses a real incident. Count each direction before choosing how to respond.","def count(a,b):\n    return sum(r[0]==a and r[1]==b for r in x)",`true positives|count(1,1)
false positives|count(0,1)
false negatives|count(1,0)
true negatives|count(0,0)`),
 audit("Compare the predictions against an always-zero baseline on identical trials. A tie counts as neither an improvement nor a regression.","wins=sum(a==b==1 for a,b,t,c in x)\nloss=sum(a==0 and b==1 for a,b,t,c in x)",`candidate wins|wins
candidate losses|loss
ties|n-wins-loss
candidate accuracy minus baseline accuracy|(wins-loss)/n`),
 audit("A long streak of errors can matter more than a single average. Reset the current streak immediately after a success.",`run=0
streaks=[]
for a,b,t,c in x:
    run=0 if a==b else run+1
    streaks.append(run)`,`failure streak after each trial|streaks
longest failure streak|max(streaks)
ending failure streak|streaks[-1]
number of consecutive trial pairs that both failed|sum(s>=2 for s in streaks)`),
 audit("Use a nearest-rank percentile. Sort the latencies and round 0.75 times the sample size up before converting to a zero-based index.","import math\ntimes=sorted(r[2] for r in x)",`sorted times|times
mean time|sum(times)/n
75th percentile time|times[math.ceil(.75*n)-1]
number above 80 ms|sum(t>80 for t in times)`),
 audit("Count the cost of unsuccessful calls too. Use None when no trial succeeded so an unavailable ratio cannot resemble free service.","spent=sum(r[3] for r in x)\ngood=sum(a==b for a,b,t,c in x)",`total credits|spent
mean cost per trial|spent/n
credits per correct response or None|spent/good if good else None
whether spending is within eight credits|spent<=8`),
 audit("Inspect a slow slice separately. A high overall score may conceal failures on trials over 80 ms. Report None for an empty slice.","slow=[a==b for a,b,t,c in x if t>80]\nfast=[a==b for a,b,t,c in x if t<=80]",`number of slow trials|len(slow)
accuracy of slow trials or None|sum(slow)/len(slow) if slow else None
accuracy of remaining trials or None|sum(fast)/len(fast) if fast else None
whether any slow response was incorrect|not all(slow)`),
 audit("Build an evaluation report. Release only when accuracy reaches 75 percent, no response exceeds 100 ms and total credits are at most eight. All three gates matter.","accuracy=sum(a==b for a,b,t,c in x)/n\nworst=max(r[2] for r in x)\ncost=sum(r[3] for r in x)",`accuracy fraction|accuracy
worst latency|worst
total cost|cost
release decision as a Boolean|accuracy>=.75 and worst<=100 and cost<=8`)
]
export const aiBanks={trainai,llmai,ragai,agentai,evalai}
