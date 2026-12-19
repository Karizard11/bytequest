const cases=`Signed inputs~double a number~A negative input exposes implementations that accidentally discard the sign.~2~-3~x*2~Math.abs(x)*2
Zero is data~return the input unchanged~A truthy fallback silently replaces a valid zero. Compare the value directly.~5~0~x~x||1
Inclusive cutoffs~accept numbers at least 5~One value at the cutoff distinguishes inclusive from strict comparisons.~8~5~x>=5~x>5
Upper bounds~cap a number at 10~Values below a cap take the easy path. Include an out-of-range input to exercise the clamp.~4~11~Math.min(x,10)~x
Rounding policy~round down to an integer~Truncation goes toward zero. Floor goes toward negative infinity. They disagree for negative fractions.~2.3~-1.2~Math.floor(x)~Math.trunc(x)
Remainder classes~accept multiples of 3~Two examples from the same class cannot rule out a constant answer. Include a nearby nonmember.~6~7~x%3===0~true
Preserve case~return uppercase text~Already normalized input can hide a missing transformation. Use mixed case to exercise the conversion.~"BAY"~"Jo"~x.toUpperCase()~x
Trim both ends~trim outer whitespace~A leading-only trim leaves trailing whitespace. Include both and protect internal spaces.~" A"~" A B "~x.trim()~x.trimStart()
Empty string~return the string length~Using a default string changes the empty case. Include a zero-length string as a genuine input.~"Sky"~""~x.length~(x||"x").length
Substring position~find the first position of a~The first and final occurrences coincide until a character repeats.~"bay"~"area"~x.indexOf("a")~x.lastIndexOf("a")
Missing match~find the first position of z~Position zero and a failed search are distinct outcomes. Match absence explicitly.~"az"~"bay"~x.indexOf("z")~Math.max(0,x.indexOf("z"))
Separator handling~join words with a hyphen~With only one word the separator is invisible. Two words reveal a wrong separator.~["a"]~["a","b"]~x.join("-")~x.join(",")
Count duplicates~count all entries~The number of distinct entries equals the total until an item repeats.~[1,2]~[1,1]~x.length~new Set(x).size
Single-element lists~return the last number of a nonempty list~The first and last positions coincide for singletons. A longer input must use distinct endpoints.~[4]~[2,7]~x[x.length-1]~x[0]
Negative maxima~return the largest item in a nonempty array~Starting a running maximum at zero only works if some value is nonnegative.~[1,4]~[-5,-2]~Math.max(...x)~Math.max(0,...x)
False versus missing~return the enabled flag or true if absent~An explicit false is meaningful. A logical OR default would erase it.~{}~{"enabled":false}~x.enabled??true~x.enabled||true
Nested fields~return user.id~The same name at different depths makes a convincing false positive. Use different values to expose it.~{"id":1,"user":{"id":1}}~{"id":3,"user":{"id":7}}~x.user.id~x.id
Order sensitivity~return the second number~A sorted fixture cannot expose accidental sorting. Choose a second example out of order.~[1,2]~[5,2]~x[1]~[...x].sort()[1]
Missing charges~add 3 to positive amounts and keep zero unchanged~A surcharge applied unconditionally can go unnoticed if every fixture is positive.~4~0~x>0?x+3:0~x+3
Project · Shipping tests~charge zero at 10 or more and 2 otherwise~Protect both sides of a shipping threshold. Check exactly 10 and the largest smaller integer separately.~9~10~x>=10?0:2~x>10?0:2`
export function newTests(id,add){
 if(id!=='qa')return
 cases.split('\n').forEach((row,i)=>{
 const [title,goal,why,a,b,good,bad]=row.split('~')
 const out=JSON.stringify(qacases[i][0]),other=JSON.stringify(qacases[i][1]),fault=JSON.stringify(qacases[i][2])
 const example='const candidate = x => '+bad+';\nconst input = @'+a+'@'+b+'@;\nconsole.log([input, candidate(input)]);'
 const answer='function check(candidate) {\n  return candidate('+a+') === '+out+' &&\n    candidate('+b+') === '+other+';\n}'
 const probes=[[good,true,'Correct behavior'],[bad,false,'Subtle defect'],[JSON.stringify(qacases[i][0]),false,'Constant answer'],['undefined',false,'Missing return']].filter((_,j)=>j!==2||out!==other).map(([body,want,label])=>['check(x=>('+body+'))',want,'',label])
 if(i===19)probes.push(['check(x=>x>=9?0:2)',false,'','Discount too early'])
 add(title,'The contract is to '+goal+'. The sample has a bug. Predict what it actually does.','A test compares an observed value with a result you calculated independently.|'+why+'|Use strict equality for each result. Combine checks with ~&&~ so one failing case rejects the implementation.',example,[JSON.stringify([JSON.parse(a),qacases[i][0]]),JSON.stringify([JSON.parse(b),qacases[i][2]]),'Throws an error'],'The bug is hidden for '+a+'. The contract and the implementation agree on '+out+'.',{output:JSON.stringify([JSON.parse(b),qacases[i][2]]),hint:why},'Write ~check(candidate)~ for this contract — '+goal+'. Return true for correct functions and false for broken ones. Try both ~'+a+'~ and ~'+b+'~.','function check(candidate) {\n  \n}',answer,{probes,hint:'Expect '+out+' from '+a+' and '+other+' from '+b+'. '+why},{group:i<10?'Boundary testing':'Detecting regressions',tour:'1|'+why+' / 2|The first fixture is '+a+'. Both versions produce '+out+' for it. / 3|With '+b+' the example gives '+fault+' but the contract requires '+other+'. One passing test cannot prove correctness.',changed:'This is the bug. The program produced '+fault+' but the specification calls for '+other+'. Write a test to catch it.'})
 })
}
import qacases from './qa.json'

