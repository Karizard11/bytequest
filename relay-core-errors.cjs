// Test only. Change one decision per exercise and retain a well-formed submission.
const errors={
 py:[
  ['"Next", name','"Next", dock'],["quantity > 0","quantity >= 0"],["party > free","party >= free"],["<= 10","< 10"],
  ["weight <= 0","weight < 0"],["totals.get(tag, 0)","0"],["len(history) - 1","len(history)"],
  [" and tag not in repeated",""],["priority > 0","priority >= 0"],["max(nums)","min(nums)"]
 ],
 js:[
  ["2 * bonus","bonus"],["adults * 2","adults"],["score == null","score === null"],["(n + bonus) * factor","n * factor + bonus"],
  ["score >= minimum","score > minimum"],["new Set(x.filter(n=>n>=0))","x.filter(n=>n>=0)"],
  [".map(p=>p.name)",".slice(0,1).map(p=>p.name)"],["new Set(x.map(name=>name==='Ada'?'Adi':name))","[...new Set(x)].map(name=>name==='Ada'?'Adi':name)"],
  ["score>0","score>=0"],["Math.max","Math.min"]
 ],
 engai:[
  ["group < seats","group <= seats"],["held - 1","held"],["0 < group","0 <= group"],
  ["group > free","group >= free"],["group+1","group"],["count*price//2","count*price"],
  ["paid and ",""],["max(0, held-cancelled) + new","max(0, held-cancelled+new)"],["slow <= 1","slow < 1"],["not seen and ",""]
 ],
 sql:[
  ["hours<=2","hours<2"],["id DESC","id ASC"],["HAVING COUNT(DISTINCT pilot_id)","HAVING COUNT(pilot_id)"],
  ["LEFT JOIN flights","JOIN flights"],["total<4","total<=4"],[" OR callsign=''",""],["starts>=","starts>"],
  ["INTERSECT","UNION"],["PARTITION BY pilot_id ",""],["DENSE_RANK()","ROW_NUMBER()"]
 ],
 studio6:[
  ["UNIQUE(port,ref)","UNIQUE(ref)"],["0 AND qty","0 AND 6"],["UNIQUE(trip,seat)","UNIQUE(seat)"],
  ["version, seats, port","seats, version, port"],["seats>=2","seats>2"],["seats>=2","seats>2"],
  ["DEFAULT 2","DEFAULT 1"],["seats >= 2","seats > 0"],[" OR "," AND "],["version=2","version=1"]
 ],
 html:[
  ["<h2>West</h2>","<p>West</p>"],['href="#fares"','href="#times"'],['type="button"','type="submit"'],
  ['scope="row"','scope="col"'],["details open","details"],["1911-07-04","1911-04-07"],
  [" disabled"," readonly"],['value="bag" checked','value="bag"'],['step="2"','step="1"'],[" required"," required checked"]
 ],
 studio7:[
  ["#163453","white"],["3px","1px"],['for="to"','for="from"'],['id="cancel"','id="cancel" disabled'],
  ['role="alert"','role="status"'],["date-error","time-error"],['href="#results"','href="#choose"'],
  ["1.2rem","18px"],['aria-atomic="true"','aria-atomic="false"'],["aria-invalid=\"true\"","aria-invalid=\"false\""]
 ],
 css:[
  ["1.25rem","20px"],["6px","2px"],["border-box","content-box"],["520px","521px"],["1.125rem","18px"],
  ["anywhere","normal"],["4vw","3vw"],["640px","641px"],["440px","441px"],["700px","701px"]
 ],
 regex:[
  ["{1,2}","{1}"],["[1-9]","[0-9]"],["{3}","{2}"],["[a-z]+","[a-z]*"],["[+-]?","-?"],
  ["(OK|HOLD)","(OK)"],["\\1","[A-Za-z]+"],["WARN|ERR","INFO|WARN|ERR"],["ok|late","ok"],["[1-9]","[0-9]"]
 ],
 fp:[
  ["slice(-1)","slice(1)"],["!==0","===1"],["x[1].volume??x[0].volume??5","x[1].volume||x[0].volume||5"],
  ["n<0","n>0"],["x[i]<4","x[i]<=4"],["v-x[1][i]","x[1][i]-v"],["b-a","a-b"],
  ["Math.round","Math.floor"],["x.active?3:0","3"],["Math.min(10,","Math.min(100,"]
 ]
}
exports.coreMiss=(id,j,answer)=>{
 const [from,to]=({
  workai:[/$/,"\nContact: dispatch@demo.invalid"],
  promptai:["keep ","keep internal "],
  vibeai:[/Button: .+/,"Button: Continue"],
  skillai:[/"exclude": "[^"]+"/,'"exclude": "other"'],
  db:j===3?["DEFAULT 0","DEFAULT 1"]:[/trim\((\w+)\)/,"$1"]
 })[id]||errors[id][j]
 const wrong=answer.replace(from,to)
 if(wrong===answer)throw Error("Missing regression case "+id+" "+j)
 return wrong
}
