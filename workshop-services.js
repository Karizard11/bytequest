import {combinations} from "./workshop-common"
const routes=[
 ["A read-only endpoint accepts GET on /status. Check method before route and return a status that describes why a request failed.",
  'req.method!=="GET"','req.path!=="/status"',405,404,200,'"ready"',"read-only route","unknown path"],
 ["Distinguish an absent catalog entry from a malformed query. Require an integer ID above zero. Only item 3 exists.",
  '!Number.isInteger(req.id)||req.id<=0','req.id!==3',400,404,200,'"canoe"',"invalid ID","unknown ID"],
 ["Creating a booking requires a signed-in user and at least one seat. Test authentication before checking the seat count.",
  '!req.user','req.qty<1',401,422,201,'req.qty',"missing user","invalid seat count"],
 ["A listing has pages one through three. Zero and negative pages are invalid. A larger page has no matching resource.",
  'req.page<1','req.page>3',400,404,200,'[req.page*2-1,req.page*2]',"invalid page","past last page"],
 ["Search requires nonempty text after trimming. Accept a limit of one through ten. Return the cleaned query in lowercase.",
  '!req.q.trim()','req.limit<1||req.limit>10',400,422,200,'req.q.trim().toLowerCase()',"blank search","invalid limit"],
 ["Profile changes require a user and a matching owner. An identified visitor who owns another account should be denied.",
  '!req.user','req.user!==req.owner',401,403,200,'req.name.trim()',"visitor","wrong owner"],
 ["Each successful order reserves a unique key in store. A repeated key within the same run is a conflict. Missing keys take priority.",
  '!req.key','store[req.key]===true',400,409,201,'req.key',"no key","repeat key",'store[req.key]=true;'],
 ["A run starts with five seats. Reject requests below one or above the remaining stock. Only successful requests consume seats. Return the balance.",
  'req.qty<1','req.qty>(store.left??5)',422,409,200,'store.left',"invalid quantity","insufficient seats",'store.left=(store.left??5)-req.qty;'],
 ["Only shelf A exists. Report an unchanged version with status 304 when the request version equals 7. Return the current quantity on a fresh read.",
  'req.shelf!=="A"','req.version===7',404,304,200,'12',"missing shelf","unchanged version"],
 ["A booking needs a user and an unused seat ID. Reserve each seat once per run. A denied request must leave the seat available.",
  '!req.user','store[req.seat]===true',401,409,201,'req.seat',"missing identity","occupied seat",'store[req.seat]=true;']
]
// Inputs are ordered requests in a single session. The fourth session is
// held back for the project and deliberately starts with a rejected request.
const requests=[
 [{method:"GET",path:"/status"},{method:"POST",path:"/status"},{method:"GET",path:"/lost"}],
 [{id:3},{id:0},{id:2}],
 [{user:"Jo",qty:1},{user:null,qty:2},{user:"Li",qty:0}],
 [{page:3},{page:0},{page:4}],
 [{q:" Bay ",limit:10},{q:" ",limit:2},{q:"Pier",limit:0}],
 [{user:"a",owner:"a",name:" Jo "},{user:null,owner:"a",name:"Li"},{user:"b",owner:"a",name:"Mo"}],
 [{key:"order-a"},{key:""},{key:"order-a"}],
 [{qty:3},{qty:0},{qty:4}],
 [{shelf:"A",version:5},{shelf:"B",version:7},{shelf:"A",version:7}],
 [{user:"Jo",seat:"A1"},{user:null,seat:"A1"},{user:"Li",seat:"A1"}]
]
const extra=[
 {method:"GET",path:"/status"},{id:3},{user:"P",qty:4},{page:1},{q:" DOCK",limit:1},
 {user:"b",owner:"b",name:" Kai "},{key:"order-b"},{qty:2},{shelf:"A",version:1},{user:"Kai",seat:"B1"}
]
export function handlerExercise(j,k,relay=false){
 const [idea,a,b,one,two,status,body,whyA,whyB,update=""]=routes[j]
 const [ok,first,second]=requests[j]
 const project=k===6||k===7
 const inputs=[[ok,first,second],[first,ok,extra[j],second],[extra[j],ok,second,first],[first,second,extra[j],ok,ok]].slice(0,project?4:3)
 // Increase responsibility gradually without accepting a body or status
 // that happens to match only the very first request.
 const flags=[
  [0,0,0,0],[1,0,0,0],[0,1,0,0],[1,1,0,0],[0,0,1,0],[1,1,1,0],[1,1,1,1],[1,1,1,2],[1,0,1,0],[0,1,1,0],[1,1,0,1],[1,1,0,2]
 ]
 const title=["Success response","First guard","Second guard","Order the checks","Response body","Join status and body","Add response metadata","Publish a client contract","Validate and transform","Handle the second failure","Trace a response","Publish a status endpoint"][k]
 const success=body==="store.left"?"the number remaining":body
 function program([useA,useB,rich,head]){
  const lines=[]
  if(head)lines.push('res.setHeader("X-Station","'+(head===1?"bay":"pier")+'");')
  if(relay)lines.push('res.setHeader("X-Result","accepted");')
  function guard(test,n){
   const header=relay?'res.setHeader("X-Result","'+(test===a?"first":"second")+'"); ':""
   lines.push('if ('+test+') { '+header+'res.statusCode='+n+'; res.end(null); return; }')
  }
  if(useA)guard(a,one)
  if(useB)guard(b,two)
  if(update)lines.push(update)
  lines.push("res.statusCode="+status+";","res.end("+(relay?"{data:"+body+", status:"+status+"}":rich?body:'"ok"')+");")
  return "function handle(req,res,store) {\n  "+lines.join("\n  ")+"\n}"
 }
 const [A,B,rich,head]=flags[k]
 const answer=program(flags[k])
 const previous=[1,0,1,1,0,3,5,6,1,2,3,10][k]
 const sample=program(flags[previous])
 const debug=k===1||k===3
 const start=k===0?answer.replace("="+status+";","=503;"):debug?answer.replace("="+one+";","="+status+";"):""
 // Early activities deliberately use smaller request sets so an omitted
 // guard never forces an attempt to process invalid data.
 const runs=inputs.map(row=>row.filter(r=>r===first?A:r===second?B:true))
 const call='Supply function handle(req,res,store). Each input is an ordered sequence sharing its own empty store. Set res.statusCode and call res.end(value) exactly once. '
 const rule=(A?"Reject "+whyA+" ("+a+") with "+one+". ":"")+(B?"Reject "+whyB+" ("+b+") with "+two+". ":"")
 const topic=call+(rule?"Use just these guards in order, ending rejected responses with null. "+rule:"For this step, handle only the success path. ")+
  "On success send "+status+" and "+(relay?"an object with data equal to "+success+" and status equal to the numeric success code":rich?success:'the string "ok"')+". "+(update?"Apply this update on every success before sending the body. "+update+" ":"")+(head?'Use res.setHeader to attach X-Station with value '+(head===1?"bay":"pier")+" on every response.":"Send no extra headers.")
 const contract=relay?" Also set X-Result on every response. Use first for the first guard, second for the second guard, and accepted for success.":""
 const edge=["API · "+whyA+" · Which status should win when the first guard fires?",String(one),String(two),String(status),idea]
 const key=k%3,input=[ok,first,second][key]
 const prediction=project?null:k===3?[
  "The client sends two requests in order.\n"+JSON.stringify([first,ok])+"\n"+program([1,1,0,0])+"\nHow many requests reach the final success response?",
  1,"Each guard with return ends just one request. Start the next call at the top."
 ]:k===5?[
  "The store starts empty. Type the three response statuses in order, one per line.\n"+JSON.stringify([ok,second,first])+"\n"+program([1,1,1,0]),
  [status,two,one].join("\n"),"Keep store between requests. Each return ends one call."
 ]:k===4?["Starting with an empty store, what JSON body does this handler send for "+JSON.stringify(extra[j])+"?\n"+program([0,0,1,0]),JSON.stringify(["ready","canoe",4,[1,2],"dock","Kai","order-b",3,12,"B1"][j]),"Use an empty store and follow the expression passed to res.end. Include double quotes around a string."]:["The complete endpoint receives "+JSON.stringify(input)+(key===2?" after accepting "+JSON.stringify(ok):"")+". Which status should it send?\nFirst guard "+a+" → "+one+"\nSecond guard "+b+" → "+two+"\nOtherwise → "+status,[status,one,two][key],"Walk the conditions in order. A successful request changes store before the next call."]
 return {title,topic:topic+contract,answer,start,debug,idea,sample,trace:"Each return stops the handler immediately. The next request gets a fresh response object, while store lasts until the session ends.",edge,prediction,l:{lang:"JavaScript"},spec:{webTest:{kind:"back",reference:answer,inputs:runs}}}
}

// The oracle describes the rule. Each mutant changes one outcome for
// a particular input class, so alternate test data can expose the same bug.
const transfers=[
 ["Which order distinguishes below 50 from at most 50?","50","49","51"],
 ["Which input exposes accidental deduplication?","Jo, Jo","Li, Jo","An empty list"],
 ["Which single change should silence a paid opted-in guest?","Cancel the booking","Keep paid true","Keep optIn true"],
 ["Which credit distinguishes a maximum of 100 from a maximum of 99?","100","99","101"],
 ["Which weight is the first one in the middle price band?","501","500","1001"],
 ["What should a label of three spaces become?","UNKNOWN","Three spaces","An empty string"],
 ["Which term reveals a case-sensitive search for bay?","BAY","bay","ba"],
 ["How many fields are in a,,b under the simple CSV rule?","3","2","1"],
 ["A name has seven letters and two extra spaces on each side. What length matters?","7","11","9"],
 ["What is the overseas cost on a total of exactly 30?","8","0","12"]
]
const policies=[
 ["The fee is 0 for an empty order, 5 below 50 and 0 at or above 50. Negative totals are invalid and give −1.","x<0?-1:x===0||x>=50?0:5",[
 [0,"empty order","x===0",0],[49,"just below waiver","x>0&&x<50",5],[50,"exact waiver","x===50",0],[-1,"negative order","x<0",-1],[72,"above waiver","x>50",0]]],
 ["Sort the guest names in ascending alphabetical order and keep duplicate entries. The input is an array of simple ASCII names.","[...x].sort()",[
 [[], "empty list","!x.length",[]],[["Jo"],"one name","x.length===1",["Jo"]],[["Jo","Ada"],"reversed names","x.length===2&&x[0]>x[1]",["Ada","Jo"]],[["Li","Li"],"duplicates","x.length===2&&x[0]===x[1]",["Li","Li"]],[["B","A","C"],"long list","x.length>=3",["A","B","C"]]]],
 ["Notify only when the booking is paid, the guest opted in and the booking was not cancelled. Use boolean fields paid, optIn and cancelled.","x.paid&&x.optIn&&!x.cancelled",[
 [{paid:true,optIn:true,cancelled:false},"eligible guest","value",true],[{paid:false,optIn:true,cancelled:false},"unpaid","!x.paid&&x.optIn&&!x.cancelled",false],[{paid:true,optIn:false,cancelled:false},"opted out","x.paid&&!x.optIn&&!x.cancelled",false],[{paid:true,optIn:true,cancelled:true},"cancelled","x.paid&&x.optIn&&x.cancelled",false],[{paid:false,optIn:false,cancelled:false},"both flags off","!x.paid&&!x.optIn",false]]],
 ["A balance starts at 20. A positive credit up to 100 increases it. Zero leaves it unchanged. Negative credits and credits above 100 return −1.","x<0||x>100?-1:20+x",[
 [1,"small credit","x>0&&x<100",21],[100,"upper limit","x===100",120],[0,"zero","x===0",20],[-5,"negative amount","x<0",-1],[101,"over limit","x>100",-1]]],
 ["Weight in grams must be positive. Up to 500 costs 3, up to 1000 costs 6, heavier costs 10. Invalid weights cost zero.","x<=0?0:x<=500?3:x<=1000?6:10",[
 [1,"light parcel","x>0&&x<500",3],[500,"500 grams","x===500",3],[1000,"1000 grams","x===1000",6],[0,"invalid weight","x<=0",0],[1001,"oversize","x>1000",10]]],
 ["Trim outer whitespace and uppercase an ASCII label. A blank label becomes UNKNOWN.","x.trim().toUpperCase()||'UNKNOWN'",[
 ["port","lowercase","x==='port'","PORT"],[" bay ","padding","x.trim()!==x&&!!x.trim()","BAY"],["","empty","!x","UNKNOWN"],["  ","whitespace only","!!x&&!x.trim()","UNKNOWN"],["A3","digits","/\\d/.test(x)","A3"]]],
 ["Search for the text bay anywhere in a string without regard to letter case. Return a boolean.","x.toLowerCase().includes('bay')",[
 ["bay","exact match","x==='bay'",true],["BAY","different case","value&&x!==x.toLowerCase()",true],["near bay","inside text","x.indexOf('bay')>0",true],["ba","partial word","x==='ba'",false],["","empty input","!x",false]]],
 ["Count comma-separated fields, including empty fields. An entirely empty line means zero fields. Quoted commas are outside this format.","x===''?0:x.split(',').length",[
 ["a","one field","!!x&&!x.includes(',')",1],["a,b","two populated fields","/^[^,]+,[^,]+$/.test(x)",2],["a,","trailing empty field","x.endsWith(',')",2],["","empty row","!x",0],[",a,b","leading empty field","x.startsWith(',')",3]]],
 ["A trimmed profile name must have three through eight characters inclusive. Return true if valid.","x.trim().length>=3&&x.trim().length<=8",[
 ["Ann","minimum length","x.length===3&&value",true],["abcdefgh","maximum length","x.length===8&&value",true],["Jo","too short","x.trim().length<3",false],["abcdefghi","too long","x.trim().length>8",false],[" LiZ ","padding","x!==x.trim()&&value",true]]],
 ["Local shipping is 4 below 30 and free from 30. Overseas shipping adds 8 to that price. Use fields total and abroad.","(x.total<30?4:0)+(x.abroad?8:0)",[
 [{total:20,abroad:false},"local below","x.total<30&&!x.abroad",4],[{total:30,abroad:false},"local exact","x.total===30&&!x.abroad",0],[{total:30,abroad:true},"overseas exact","x.total===30&&x.abroad",8],[{total:1,abroad:true},"overseas below","x.total<30&&x.abroad",12],[{total:40,abroad:true},"overseas above","x.total>30&&x.abroad",8]]]
]
const extraFault=[
 [1,"first paid order","x===1",5],
 [["Z","A","A"],"long list with a repeated name","x.length>=3&&new Set(x).size<x.length",["A","A","Z"]],
 [{paid:false,optIn:false,cancelled:true},"cancelled with both flags off","!x.paid&&!x.optIn&&x.cancelled",false],
 [99,"one below the maximum","x===99",119],
 [501,"first gram in the second band","x===501",6],
 ["Jo  Li","two internal spaces","x.includes('  ')&&!!x.trim()","JO  LI"],
 ["Bayfront","mixed case at the start of a longer word","x.startsWith('Bay')&&x.length>3",true],
 ["a,,b","empty middle field","x.includes(',,')",3],
 ["  Li ","short name padded into range","x.length>=3&&x.trim().length<3",false],
 [{total:0,abroad:true},"empty overseas order","x.total===0&&x.abroad",12]
]
export function testExercise(j,k,relay=false){
 const [idea,expr,rows]=policies[j]
 const chosen=(k===6?[0,1,2,3]:k===7?[1,2,3,4]:combinations[k]).map(i=>rows[i])
 if(relay)chosen.push(rows[4],extraFault[j])
 const good="function subject(x){return "+expr+"}"
 const bugs=chosen.map(([,label,test])=>[label,"function subject(x){const value="+expr+";return ("+test+")?"+(j===1?'["wrong"]':j===5?'"bad"':typeof rows[0][3]==="boolean"?"!value":"value+1")+":value}"])
 const line=([input,,,out])=>"check("+JSON.stringify(input)+", "+JSON.stringify(out)+");"
 const answer=chosen.map(line).join("\n"),sample=line(rows[4])
 const title=chosen.map(r=>r[1]).join(" • ")
 const debug=k===1||k===3
 const start=k===0?sample:k===1?line(rows[0]):k===3?line(chosen[0]):""
 // Ask for paired outputs in the second half. An input on either side of
 // a boundary should catch an implementation that returns a constant.
 const pair=[[0,1],[2,3],[3,0]][k-3]
 const row=rows[(k+2)%4]
 const prediction=k>=6?null:pair?[
  idea+"\nPredict both results in order for these separate inputs.\n"+pair.map(i=>JSON.stringify(rows[i][0])).join("\n")+"\nReturn one compact JSON array of the two results.",
  JSON.stringify(pair.map(i=>rows[i][3])),
  "Evaluate each call separately. These inputs exercise "+pair.map(i=>rows[i][1]).join(" and ")+". Check that your tests would detect a mistake in either case."
 ]:[idea+"\nExpected output for "+JSON.stringify(row[0])+"? Use JSON notation.",JSON.stringify(row[3]),"Identify the input class and apply the rule before checking the boundary."]
 const topic="Write JavaScript tests using check(input, expected). Each must pass on the working version. Together they must expose every listed bug. Use JSON-compatible inputs.\n"+idea+"\nFaults affect "+title+"."
 return {title,topic,answer,start,debug,idea,sample,trace:"The example asserts the expected result for a different input. A passing example can still miss a broken version if it never reaches the changed rule.",prediction,edge:[...transfers[j],idea],l:{lang:"JavaScript"},spec:{webTest:{kind:"qa",good,bugs}}}
}
