const patterns=[
 ["Match exactly two uppercase ASCII letters followed by one or two digits. Do not capture.",String.raw`^[A-Z]{2}\d{1,2}$`,["AB0","XY99","A2","ABC1"],["DD","aa1","AB123","TT1!"],"Treat the prefix length and suffix length separately."],
 ["Match ID, a dash and exactly three digits. The first digit must be nonzero. Do not capture.",String.raw`^ID-[1-9]\d{2}$`,["ID-120","ID-001","ID-9"],["ID-100","ID-999","id-432","ID-0123"],"Validate the first digit separately from the remaining two."],
 ["Match two uppercase letters, a slash and three digits. Capture the letters and digits separately.",String.raw`^([A-Z]{2})/(\d{3})$`,["AZ/003","XX/34","XX34"],["Aa/000","ABC/123","XY/100","AB/1234"],"The slash belongs between the captures."],
 ["Match Surname, a comma and one space, then Given. Each name starts uppercase and continues with at least one lowercase letter. Capture the two names without punctuation.",String.raw`^([A-Z][a-z]+), ([A-Z][a-z]+)$`,["Li, Jo","A, Bo","Jo Li"],["Kai,Lee","Bo, Sam","Jo,  Li","Jo, X"],"Both names need a lowercase tail. Put the separator outside the captures."],
 ["Match a signed or unsigned integer or decimal followed by F. Capture the number with its optional plus or minus sign, excluding F. Require digits on both sides of a decimal point.",String.raw`^([+-]?\d+(?:\.\d+)?)F$`,["+2F","-4.5F","2.F",".5F"],["0F","++3F","2x1F","5.02F","4C"],"Include the sign in the outer capture and make the decimal suffix noncapturing."],
 ["Match a nonempty name, a vertical bar, digits and another vertical bar followed by OK or HOLD. Names cannot contain a vertical bar. Capture name, digits and status.",String.raw`^([^|]+)\|(\d+)\|(OK|HOLD)$`,["Bay|03|OK","Jo|2|HOLD","|1|OK"],["A|x|OK","A|2|ON","A,B|0|OK","x|y|2|OK"],"Escape the separator. Inside the status group the vertical bar means a choice."],
 ["Match an ASCII word made of letters, a dash and the exact same word again with matching case. Capture only the first word.",String.raw`^([A-Za-z]+)-\1$`,["go-go","Go-go","A-A"],["a-b","aa-aa","X X","bay-bay-bay"],"A second independent word pattern would accept different words. Reuse the first capture."],
 ["Match WARN or ERR in square brackets, one space and a nonempty ASCII token of letters, digits or underscores. Capture level and token.",String.raw`^\[(WARN|ERR)\] (\w+)$`,["[WARN] A_1","[INFO] test","ERR A"],["[ERR] x","[ERR]  x","[WARN] ","[WARN] a-b"],"Brackets are literal punctuation here. Capture their contents separately from the token."],
 ["Match an uppercase letter, a colon and digits with an optional space followed by ok or late. Capture only the letter and digits.",String.raw`^([A-Z]):(\d+)(?: (?:ok|late))?$`,["A:02 late","B:1","A:1late"],["A:3 ok","A:3 ","C:2 bad","a:1 late"],"Make the entire space and status optional as a unit. Do not add a capture for the status."],
 ["Match uppercase port codes separated by -> followed by a colon and a positive integer without leading zeros. Capture origin, destination and number.",String.raw`^([A-Z]+)->([A-Z]+):([1-9]\d*)$`,["A->B:12","XY->Q:0","A>B:2"],["A->B:01","Q->PORT:1","A->:1","A->b:5"],"Use a nonzero first digit and keep the arrow outside both name groups."]
]
const functions=[
 ["Return a copy rotated right by one. Return [] for empty input.","x.slice(-1).concat(x.slice(0,-1))",[],"Move the last slice to the front. Both slices should work on an empty list."],
 ["Keep the odd integers, including negative odds. Return their squares in order.","x.filter(n=>n%2!==0).map(n=>n*n)",[-3,0,2,3],"Test for a nonzero remainder. The remainder can be negative."],
 ["Given [base, overrides], return a copy of base merged with overrides. Set volume to the override, then base, then 5 in order of preference. Treat null and missing values as absent and preserve zero.","{...x[0],...x[1],volume:x[1].volume??x[0].volume??5}",[{volume:9,mode:"x"},{volume:null}],"Apply the final volume after merging so a null override cannot erase the fallback."],
 ["Return the sum of squares of negative integers only. An empty sum is zero.","x.filter(n=>n<0).reduce((s,n)=>s+n*n,0)",[-3,-1,0,9],"Filter on the sign before squaring removes it."],
 ["Return all zero-based positions where a number is below 4. Keep their original order.","x.map((n,i)=>i).filter(i=>x[i]<4)",[4,3,4,0],"Create indices before filtering. The output positions refer to the original list."],
 ["Given two arrays, return pairwise differences, first minus second. Keep only positions present in both.","x[0].slice(0,x[1].length).map((v,i)=>v-x[1][i])",[[3,4,5],[2]],"Limit the first list to the length available in the second before pairing."],
 ["Return up to three largest distinct numbers, greatest first.","[...new Set(x)].sort((a,b)=>b-a).slice(0,3)",[11,11,2,8,9],"Remove duplicates before truncating. Sort numerically on a copy."],
 ["Given [discount percent, prices in cents], return the total after discounting each item and rounding it individually to the nearest cent, halves up.","x[1].reduce((s,n)=>s+Math.round(n*(100-x[0])/100),0)",[50,[1,1,3]],"A single round on the final total can lose a cent. Round each item first."],
 ["Copy a profile. Increase stats.score by 3 only if active. Preserve all other fields including nested ones.","{...x,stats:{...x.stats,score:x.stats.score+(x.active?3:0)}}",{name:"Jo",active:true,stats:{score:1,level:5,badge:"B"}},"Copy both the outer record and its nested stats before replacing the score."],
 ["Start at zero. For each signed change, update the balance, clamping it to the interval 0 through 10 at every step. Return the final balance.","x.reduce((n,d)=>Math.min(10,Math.max(0,n+d)),0)",[15,-6],"A limit applied at each step can change what a later withdrawal does."]
]
export function revisedField(id,j,t){
 if(id!=="regex"&&id!=="fp")return null
 const lab=t.spec.fieldLab
 let topic,answer,cases,hint
 if(id==="regex"){
  const [goal,pattern,visible,other,tip]=patterns[j]
  const good=visible[0]
  topic="Write a JavaScript regular expression without slashes or flags. Match the entire string. Use ASCII letters and digits.\n"+goal
  answer=pattern
  hint=tip
  cases=[visible,other,["","!"+good,good+"!",good+good,good.toLowerCase(),good," "+good,good+" "]]
 }else{
  const [goal,expr,extra,tip]=functions[j]
  topic="Write JavaScript solve(x). The input is frozen. Keep it unchanged and return the same result on repeat calls.\n"+goal
  answer="function solve(x) {\n  return "+expr+";\n}"
  hint=tip
  cases=[lab.cases[0],...lab.cases.slice(1),extra]
 }
 return {topic,answer,hint,spec:{...t.spec,fieldLab:{...lab,entry:undefined,reportKeys:undefined,cases,answer,instructions:topic}}}
}
