// The relay changes the contract of a familiar program. Input and expected
// result pairs are separate from the learner solution.
const py=[
 ["Read a passenger name then a dock. Print Dock and the dock name on one line, then Next and the passenger on the next. Use one space after each label. Keep multi-word replies intact.",
 `name = input()
dock = input()
print("Dock", dock)
print("Next", name)`,
 "Store both replies before printing. Output order can differ from input order.",
 (name,dock)=>"Dock "+dock+"\nNext "+name,["Jo Lane","Pier 2"]],
 ["Read an item, quantity and unit price. Print the trimmed uppercase item. On the next line print Due and the total. Charge delivery of 3 once for a positive quantity and nothing for an empty order.",
 `item = input().strip().upper()
quantity = int(input())
price = int(input())
total = quantity * price
if quantity > 0:
    total += 3
print(item)
print("Due", total)`,
 "A free item can still incur delivery. Test quantity before adding the fixed charge.",
 (item,n,p)=>item.trim().toUpperCase()+"\nDue "+(Number(n)>0?n*p+3:0),["  ferry pass ","1","0"]],
 ["Read a pass, party size and free seats. Ignore spaces around the pass and letter case. Print Check for anything except day or week. For recognized passes print Invalid for a nonpositive party, Wait if it cannot fit, Full for an exact fit, otherwise Open.",
 `ticket = input().strip().lower()
party = int(input())
free = int(input())
if ticket not in ["day", "week"]:
    print("Check")
elif party <= 0:
    print("Invalid")
elif party > free:
    print("Wait")
elif party == free:
    print("Full")
else:
    print("Open")`,
 "The first matching branch wins. Check the pass first and separate an exact fit from overflow.",
 (pass,n,s)=>!["week","day"].includes(pass.trim().toLowerCase())?"Check":+n<=0?"Invalid":+n>+s?"Wait":+n===+s?"Full":"Open",[" week ","10","11"]],
 ["Read a single line of integer weights separated by spaces. Keep weights from 1 through 10. Print Rejected and the number outside this range, then Heaviest and the largest valid weight on a new line. Use zero if none qualify.",
 `rejected = 0
heaviest = 0
for token in input().split():
    weight = int(token)
    if 1 <= weight <= 10:
        heaviest = max(heaviest, weight)
    else:
        rejected += 1
print("Rejected", rejected)
print("Heaviest", heaviest)`,
 "Only compare a weight with the current maximum after it passes the range check. Start at zero for empty input.",
 line=>{const values=(line.match(/-?\d+/g)||[]).map(Number),valid=values.filter(v=>v>0&&v<=10)
  return "Rejected "+(values.length-valid.length)+"\nHeaviest "+Math.max(0,...valid)},["10 10 11 7"]],
 ["Define manifest(crates, limit). Each dictionary has a tag and may have a weight. Return only the tags that require inspection, in order, including repeats. Flag a missing weight or one outside 1 through limit.",
 `def manifest(crates, limit):
    flagged = []
    for crate in crates:
        weight = crate.get("weight", 0)
        if weight <= 0 or weight > limit:
            flagged.append(crate["tag"])
    return flagged`,
 "A missing weight can use a fallback that is already outside the allowed range.",
 (crates,limit)=>crates.filter(c=>!(c.weight>0&&c.weight<=limit)).map(c=>c.tag),[[{tag:"P",weight:2},{tag:"P"},{tag:"P",weight:0}],2]],
 ["Write cargo(lines, limit). Each line should contain a tag and integer weight separated by whitespace. Skip malformed lines and weights outside 1 through limit. Return a dictionary summing accepted weights by uppercase tag. The combined total can exceed limit.",
 `def cargo(lines, limit):
    totals = {}
    for line in lines:
        parts = line.split()
        if len(parts) != 2:
            continue
        try:
            weight = int(parts[1])
        except ValueError:
            continue
        if 1 <= weight <= limit:
            tag = parts[0].upper()
            totals[tag] = totals.get(tag, 0) + weight
    return totals`,
 "Check individual weights before grouping. Normalize the tag before looking up the running total.",
 (lines,limit)=>{
  const totals={}
  for(const line of lines){
   const [tag,w,...extra]=line.trim().split(/\s+/)
   if(!extra.length&&/^\+?\d+$/.test(w)&&+w>0&&+w<=limit){
    const key=tag.toUpperCase()
    totals[key]=(totals[key]||0)+Number(w)
   }
  }
  return totals
 },[["a 4","A 4","a 5","b ?"],4]],
 ['Write balance(start, changes). Integers change stock. Ignore a change that would make stock negative. Store accepted changes including zero. "undo" removes the most recent accepted change if possible. Return [final stock, number of changes still applied].',
 `def balance(start, changes):
    history = [start]
    for change in changes:
        if change == "undo":
            if len(history) > 1:
                history.pop()
        elif history[-1] + change >= 0:
            history.append(history[-1] + change)
    return [history[-1], len(history) - 1]`,
 "Include the starting stock in history for undo, but leave it out of the count of changes.",
 (start,changes)=>{
  const stack=[]
  let n=start
  for(const d of changes){
   if(d==="undo")n-=stack.pop()??0
   else if(n+d>=0){n+=d;stack.push(d)}
  }
  return [n,stack.length]
 },[1,[0,0,-3,"undo"]]],
 ["Write duplicates(tags). Ignore blank tags, trim the rest and use uppercase. Return each repeated tag just once, at its second appearance, in the order it became a duplicate.",
 `def duplicates(tags):
    seen = set()
    repeated = []
    for raw in tags:
        tag = raw.strip().upper()
        if tag and tag in seen and tag not in repeated:
            repeated.append(tag)
        seen.add(tag)
    return repeated`,
 "A name can be new, seen once or already reported. Keep track of both earlier sightings and reported duplicates.",
 tags=>tags.map(t=>t.trim().toUpperCase()).filter((v,i,a)=>v&&a.indexOf(v)<i&&a.indexOf(v,a.indexOf(v)+1)===i),[[" b","A","a","B","A",""," "]]],
 ["Write dispatch(path). Read a UTF-8 CSV without a header. Each valid row has exactly two fields, a nonempty name and an integer priority. Return the names with positive priority in file order, preserving duplicates and quoted commas. Ignore invalid rows.",
 `import csv

def dispatch(path):
    names = []
    with open(path, encoding="utf-8", newline="") as source:
        for row in csv.reader(source):
            if len(row) != 2 or not row[0]:
                continue
            try:
                priority = int(row[1])
            except ValueError:
                continue
            if priority > 0:
                names.append(row[0])
    return names`,
 "A comma inside quotes is part of a name. Parse the CSV first and check each row before converting its priority.",
 null,[[["A,2\nB,10\n"],["A","B"]],[[""],[]],[['"Bay, East",3\nA,0\n'],["Bay, East"]],[["bad\n,4\nC,?\nD,02\nX,1,2\n"],["D"]],[['"A ""Q""",2\nZ,-1'],['A "Q"']],[["Z,1\nZ,1\n"],["Z","Z"]]]],
 ["Write bulletin(lines). Parse each line as a site and integer reading separated by exactly one comma. Strip whitespace and preserve case. Skip malformed readings and blank sites. For each site return [lowest reading, highest reading, count] in a dictionary.",
 `def bulletin(lines):
    groups = {}
    for line in lines:
        parts = line.split(",")
        if len(parts) != 2 or not parts[0].strip():
            continue
        try:
            n = int(parts[1])
        except ValueError:
            continue
        groups.setdefault(parts[0].strip(), []).append(n)
    return {name: [min(nums), max(nums), len(nums)] for name, nums in groups.items()}`,
 "Collect valid readings first. Derive the minimum from the data so an all-positive or all-negative series works.",
 lines=>{
  const groups=new Map()
  for(const line of lines){
   const [name,v,...extra]=line.split(",").map(s=>s.trim())
   if(!name||extra.length||!/^[-+]?\d+$/.test(v))continue
   const [lo,hi,n]=groups.get(name)||[+v,+v,0]
   groups.set(name,[Math.min(lo,+v),Math.max(hi,+v),n+1])
  }
  return Object.fromEntries(groups)
 },[["A,-3","A,-1","B,2","A,-2"]]]
]

function program(t,row){
 const [topic,answer,hint,calculate,extra]=row
 const spec={...t.spec}
 if(!calculate)spec.rows=extra
 else if(spec.loader)spec.loader={...spec.loader,cases:[...spec.loader.cases,extra].map(([reply,args])=>[reply,args,calculate(reply,...args)])}
 else{
  const key=spec.stdin?"stdin":"rows",inputs=spec.logCases||spec
  const rows=[...inputs[key].map(([args])=>args),extra].map(args=>[args,calculate(...args)])
  if(spec.logCases)spec.logCases={...spec.logCases,rows}
  else spec[key]=rows
 }
 // Original lessons may have fixed examples. Let previewCases derive the
 // function targets from these new rows, and format the two JS-only cases.
 let target
 if(spec.logCases){
  const {names,rows}=spec.logCases
  target=rows.slice(0,2).map(([args,result])=>
   names.map((name,i)=>name+" = "+JSON.stringify(args[i])).join(", ")+" → "+result).join("\n")
 }else if(spec.loader){
  const [reply,[minimum],result]=spec.loader.cases[1]
  target="Local reply · "+reply+"\nMinimum · "+minimum+"\nReturn · "+JSON.stringify(result)
 }
 return {topic,answer,hint,spec,target}
}

const js=[
 ["Read the player name, starting score and bonus with prompt(). The bonus now counts twice. Log Player and the name on one line, then Final and the adjusted score on the next. Use a space after each label.",
 `const name = prompt();
const score = Number(prompt());
const bonus = Number(prompt());
console.log("Player", name);
console.log("Final", score + 2 * bonus);`,
 "Convert both numeric replies before you add. Only the bonus doubles.",
 (name,n,m)=>"Player "+name+"\nFinal "+(+n+2*m),["Jo","12","1"]],
 ["Read event name, adult count, child count and child price with prompt(). Adults pay twice that price. Log Event and the name, then Due and the total on a new line. Use a space after each label.",
 `const eventName = prompt();
const adults = Number(prompt());
const children = Number(prompt());
const price = Number(prompt());
console.log("Event", eventName);
console.log("Due", (adults * 2 + children) * price);`,
 "Keep the name as text even if it looks numeric. Price the two groups separately before combining their costs.",
 (name,a,c,p)=>"Event "+name+"\nDue "+(2*a*p+c*p),["01","3","2","4"]],
 ["The lab supplies team and a zero-based index. Log Missing for an absent player. Otherwise log their name, one space and either Pending for a missing or null score, Ready for at least five points or Training for fewer.",
 `const player = team[index];
if (player === undefined) {
  console.log("Missing");
} else if (player.score == null) {
  console.log(player.name, "Pending");
} else {
  console.log(player.name, player.score >= 5 ? "Ready" : "Training");
}`,
 "Check the player before reading its fields. A recorded zero differs from no score.",
 (players,i)=>{const v=players[i];return v?v.name+" "+(v.score==null?"Pending":v.score>=5?"Ready":"Training"):"Missing"},[[{name:"Tia",score:5}],0]],
 ["Write transform(scores, factor, bonus). Add the bonus to each score before multiplying by the factor. Keep every result between 0 and 10 inclusive by clamping it. Return a new array in order.",
 `function transform(scores, factor, bonus) {
  return scores.map(n => Math.max(0, Math.min(10, (n + bonus) * factor)));
}`,
 "Parentheses determine which amount is multiplied. Apply both bounds after scaling.",
 (scores,f,b)=>scores.map(n=>Math.min(10,Math.max(0,n*f+b*f))),[[1,2,6],2,1]],
 ["Write async results(load, minimum). Await load() for JSON text containing an array of players with names and numeric scores. Return the names scoring at least minimum, once each in order of first qualifying appearance. Return [] for a rejected request, malformed JSON or a non-array.",
 `async function results(load, minimum) {
  try {
    const team = JSON.parse(await load());
    if (!Array.isArray(team)) return [];
    return [...new Set(team.filter(p => p.score >= minimum).map(p => p.name))];
  } catch {
    return [];
  }
}`,
 "Filter before removing duplicate names. A low first score must not hide a later qualifying score.",
 (reply,min)=>{
  let a
  try{a=JSON.parse(reply)}catch{return []}
  const out=[]
  if(Array.isArray(a))for(const p of a)if(p.score>=min&&!out.includes(p.name))out.push(p.name)
  return out
 },['[{"name":"A","score":1},{"name":"B","score":4},{"name":"A","score":4},{"name":"B","score":7}]',[4]]]
]
const web=[
 ["Return the sum of distinct nonnegative readings. Ignore repeats after the first occurrence.","[...new Set(x.filter(n=>n>=0))].reduce((s,n)=>s+n,0)",[3,3,-3,0],"Filter invalid values before deduplicating. An empty sum starts at zero."],
 ["Return all names tied for the highest score in original order. Return [] for an empty team.","x.filter(p=>p.score===Math.max(...x.map(v=>v.score))).map(p=>p.name)",[{name:"Q",score:0},{name:"R",score:0}],"Determine the best score, then keep every player at that score."],
 ["Rename every Ada to Adi, then remove duplicates in first-appearance order.","[...new Set(x.map(name=>name==='Ada'?'Adi':name))]",["Ada","Adi","Bo","Ada"],"Two different inputs can produce the same new name. Deduplicate after the rename."],
 ["Return JSON text for an array of names whose score is positive, in input order.","JSON.stringify(x.filter(p=>p.score>0).map(p=>p.name))",[{name:"E",score:0},{name:"Jo",score:1}],"Keep only the name after checking the score. Encode the complete array once."],
 ["Return one [name, highest score] pair per name, in order of first appearance.","[...new Set(x.map(p=>p.name))].map(name=>[name,Math.max(...x.filter(p=>p.name===name).map(p=>p.score))])",[{name:"K",score:0},{name:"S",score:8},{name:"K",score:4}],"Use the first occurrence to set the order and all occurrences to find the maximum."]
]

const eng=[
 ["board(seats, group)","Keep one seat free for crew. Accept only positive groups that fit. Return the remaining seats or the unchanged seats on rejection.","seats-group if 0 < group < seats else seats",(n,g)=>g>0&&g+1<=n?n-g:n,[3,2],"An exact passenger fit leaves no room for crew."],
 ["fits(seats, group, held)","Return whether a positive group fits after holding back held seats and one additional seat.","0 < group <= seats - held - 1",(n,g,h)=>g>0&&g+h<n,[4,2,1],"Subtract both reservations before comparing."],
 ["allowed(group, limit)","Only positive, even-sized groups up to and including limit can use paired seating. Return a boolean.","0 < group <= limit and group % 2 == 0",(g,n)=>g>=1&&g<=n&&g%2===0,[4,4],"Check positivity as well as the remainder. Zero is even."],
 ["invoice(group, cents, free)","Each passenger beyond the free allowance pays cents. Add a single 5-cent service fee only if someone exceeds the allowance.","(group-free)*cents + 5 if group > free else 0",(g,c,f)=>g<=f?0:c*(g-f)+5,[2,0,2],"Decide whether any paying places exist before adding the fee."],
 ["quote(group, rate)","Charge rate per passenger and three per pair, including an incomplete pair. Return zero for nonpositive groups.","group*rate + 3*((group+1)//2) if group > 0 else 0",(g,r)=>g>0?r*g+3*Math.ceil(g/2):0,[3,1],"Odd group sizes need another pair. Round the number of pairs up."],
 ["discount(count, price, coupon)","Return the coupon saving, capped at half the total charge rounded down. All parameters are nonnegative integers.","min(coupon, count*price//2)",(n,p,c)=>Math.min(c,Math.floor(n*p/2)),[3,7,14],"Apply the half-price cap to the whole basket before rounding."],
 ["reserve(free, group, paid)","Return the number of people admitted. For a paid positive group accept as many as fit, otherwise admit nobody.","min(free, group) if paid and group > 0 else 0",(n,g,p)=>p&&g>0?Math.min(n,g):0,[3,1,true],"Partial admission is allowed. Return the accepted count, not the seats left."],
 ["reconcile(held, new, cancelled)","Cancel only from the existing held seats. Then add all new bookings. All counts are nonnegative.","max(0, held-cancelled) + new",(h,n,c)=>h+n-Math.min(c,h),[2,5,4],"Old cancellations cannot consume new bookings."],
 ["promote(passed, errors, slow)","Return whether a build passes. Require at least six passing checks, no errors and at most one slow check.","passed >= 6 and errors == 0 and slow <= 1",(p,e,s)=>p>=6&&!e&&s<2,[8,0,2],"Both six passes and one slow check are valid boundaries."],
 ["dispatch(free, group, seen, paid)","For paid, unseen, positive groups return [admitted, waitlisted] and allow partial admission. Return [0, 0] for every other request.","[min(free, group), max(0, group-free)] if paid and not seen and group > 0 else [0, 0]",(n,g,s,p)=>p&&!s&&g>0?[Math.min(n,g),g-Math.min(n,g)]:[0,0],[0,3,0,true],"Check payment and duplicate status before splitting the group. The two parts of an eligible group should sum to the request."]
]
export function revisedProgram(id,j,t){
 if(id==="py")return program(t,py[j])
 if(id==="engai"){
  const [signature,goal,expr,calc,extra,hint]=eng[j]
  return program(t,["Write "+signature+" in Python. "+goal,"def "+signature+":\n    return "+expr,hint,calc,extra])
 }
 if(id!=="js")return null
 if(j<5)return program(t,js[j])
 const [goal,expr,extra,hint]=web[j-5]
 const answer="function solve(x) {\n  return "+expr+";\n}"
 const w=t.spec.webTest
 return {topic:"Write JavaScript solve(x). Keep the supplied array unchanged. "+goal,answer,hint,
  spec:{...t.spec,webTest:{...w,reference:answer,inputs:[...w.inputs,extra]}}}
}
