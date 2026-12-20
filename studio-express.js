import {groups,lab,instructions} from "./series-lab"
const routes=[
 ["Create an Express app and return it. A route pairs one method and one path. The workshop sends requests in memory.",[
 ["GET /health returns {ok:true}.","get","health","res.json({ok:true})"],
 ["GET /port returns {name:'Bay'}.","get","port","res.json({name:'Bay'})"],
 ["GET /limit returns {max:8}.","get","limit","res.json({max:8})"],
 ["GET /version returns {api:1}.","get","version","res.json({api:1})"]
 ],"How many servers should create start?","0","1","2"],
 ["Call app.use(express.json()) before routes. Missing keys need explicit defaults. An empty string and a missing value can mean different things.",[
 ["POST /echo returns the whole body.","post","echo","res.json(req.body)"],
 ["POST /keys returns the sorted array of body keys.","post","keys","res.json(Object.keys(req.body).sort())"],
 ["POST /count returns party or zero under count.","post","count","res.json({count:req.body.party??0})"],
 ["POST /label returns port or Bay under name.","post","label","res.json({name:req.body.port??'Bay'})"]
 ],"Which call creates the JSON parser?","express.json()","res.json()","req.body()"],
 ["Route the same resource by method. Each response is JSON. Keep the status code separate from the response body.",[
 ["GET /trip returns {action:'read'}.","get","trip","res.json({action:'read'})"],
 ["POST /trip returns 201 with {action:'create'}.","post","trip","res.status(201).json({action:'create'})"],
 ["PUT /trip returns {action:'replace'}.","put","trip","res.json({action:'replace'})"],
 ["DELETE /trip returns {action:'cancel'}.","delete","trip","res.json({action:'cancel'})"]
 ],"Which status marks creation?","201","404","409"],
 ["Normalize input once at the boundary. Convert numeric strings explicitly. Validate before storing anything.",[
 ["POST /clean returns the trimmed port under port or an empty string if missing.","post","clean","res.json({port:(req.body.port??'').trim()})"],
 ["POST /number returns party converted with Number under n. Default missing to zero.","post","number","res.json({n:Number(req.body.party??0)})"],
 ["POST /typed returns {integer:boolean} for the original party type.","post","typed","res.json({integer:Number.isInteger(req.body.party)})"],
 ["POST /present returns {supplied:boolean} for presence of the party key.","post","present","res.json({supplied:Object.hasOwn(req.body,'party')})"]
 ],"Does Number.isInteger accept a numeric string?","No","Yes","Only zero"],
 ["Guard each write. Use 400 with {error:'party'} for a failed check. Return {ok:true} with 200 otherwise.",[
 ["POST /integer requires an integer party.","post","integer","Number.isInteger(n)"],
 ["POST /positive requires an integer above zero.","post","positive","Number.isInteger(n)&&n>0"],
 ["POST /capacity requires an integer from 1 to 8.","post","capacity","Number.isInteger(n)&&n>0&&n<=8"],
 ["POST /pair requires exactly two as a number.","post","pair","n===2"]
 ].map(([a,b,d,guard])=>[a,b,d,"const n=req.body.party; if(!("+guard+")) return res.status(400).json({error:'party'}); res.json({ok:true})"]),
 "Which party is at the upper boundary?","8","9","1"],
 ["Use middleware to attach req.port, the trimmed body port or Bay when missing. Call next() once so the handler can finish.",[
 ["POST /desk returns the normalized port under desk.","post","desk","res.json({desk:req.port})"],
 ["POST /upper returns the uppercase port under name.","post","upper","res.json({name:req.port.toUpperCase()})"],
 ["POST /size returns its text length under size.","post","size","res.json({size:req.port.length})"],
 ["POST /same returns {bay:boolean} for an exact Bay match.","post","same","res.json({bay:req.port==='Bay'})"]
 ],"How does middleware pass control onward?","next()","listen()","return false"],
 ["Pass new Error with the given code as its message to next. A final handler with four parameters maps errors to status 422 and {error:message}. On success return {ok:true}.",[
 ["POST /required fails with missing when party is absent.","post","required","req.body.party===undefined","missing"],
 ["POST /type fails with type for non-integer party.","post","type","!Number.isInteger(req.body.party)","type"],
 ["POST /over fails with large when party exceeds eight.","post","over","req.body.party>8","large"],
 ["POST /destination fails with port if port is missing or empty.","post","destination","!req.body.port","port"]
 ].map(([a,b,d,condition,msg])=>[a,b,d,"if("+condition+")return next(new Error('"+msg+"'));res.json({ok:true})"]),
 "How many parameters identify Express error middleware?","4","2","3"],
 ["Keep a local counter called used initialized to zero inside create. Only valid integer requests within the remaining capacity may change it. The capacity is eight.",[
 ["POST /add takes a positive integer party if it fits. Return {used} on success or 409 with {used}.","post","add","const n=req.body.party;if(!Number.isInteger(n)||n<1||used+n>8)return res.status(409).json({used});used+=n;res.json({used})"],
 ["GET /used returns {used}.","get","used","res.json({used})"],
 ["GET /left returns remaining seats under free.","get","left","res.json({free:8-used})"],
 ["DELETE /all clears the counter and returns {used}.","delete","all","used=0;res.json({used})"]
 ],"After accepting 5 of 8, a request for 4 is rejected. How many remain?","3","0","4"],
 ["Keep one JSON shape for each route. Use the expected status and exact keys so a client can distinguish a valid decision from invalid data.",[
 ["POST /check returns {fits:boolean} for a positive integer party at most eight.","post","check","const n=req.body.party;res.json({fits:Number.isInteger(n)&&n>0&&n<=8})"],
 ["GET /schema returns the JSON array ['port','party'].","get","schema","res.json(['port','party'])"],
 ["GET /gone returns 410 with {error:'retired'}.","get","gone","res.status(410).json({error:'retired'})"],
 ["POST /queue returns 202 with {status:'pending'}.","post","queue","res.status(202).json({status:'pending'})"]
 ],"Which response signals accepted but pending work?","202","410","400"],
 ["Compose a dispatcher with used starting at zero for each fresh app. Reserve seats in request order and keep failures from changing stored totals.",[
 ["POST /book adds a positive integer party that fits, returns 201 with {used}, otherwise 400 for invalid values or 409 when full, both with {used}.","post","book","const n=req.body.party;if(!Number.isInteger(n)||n<1)return res.status(400).json({used});if(n+used>8)return res.status(409).json({used});used+=n;res.status(201).json({used})"],
 ["GET /status returns {used,free} with capacity eight.","get","status","res.json({used,free:8-used})"],
 ["POST /refund releases one seat if any. Return {used}.","post","refund","used=Math.max(0,used-1);res.json({used})"],
 ["DELETE /reset clears the counter and returns {used}.","delete","reset","used=0;res.json({used})"]
 ],"Which code reports a capacity conflict?","409","400","201"]
]
export function expressLab(c,j,k){
 const [idea,parts,...edge]=routes[j],ids=groups[k]
 const program=is=>["function create(express){","  const app=express()","  app.use(express.json())",...([7,9].includes(j)?["  let used=0"]:[]),
  ...(j===5?["  app.use((req,res,next)=>{req.port=(req.body.port??'Bay').trim();next()})"]:[]),
  ...is.map(i=>{const [,m,path,body]=parts[i];return '  app.'+m+'("/'+path+'",(req,res,next)=>{'+body+'})'}),
  ...(j===6?["  app.use((err,req,res,next)=>res.status(422).json({error:err.message}))"]:[]),"  return app","}"].join("\n")
 const answer=program(ids)
 const inputs=[{party:2,port:" Bay "},{party:9,port:"East"},{party:"3",port:""},{},{party:0},{party:8},{party:-1},{party:1.5}].map(body=>{
  const send=(i,data=body)=>({method:parts[i][1].toUpperCase(),path:"/"+parts[i][2],body:data})
  return [...(ids.includes(0)&&[7,9].includes(j)?[send(0,{party:3})]:[]),...ids.map(i=>send(i)),...(ids.includes(1)&&[7,9].includes(j)?[send(1)]:[]),{method:"GET",path:"/absent",body:{}}]
 })
 if([7,9].includes(j)&&ids.includes(0)){
  const send=(i,party)=>({method:parts[i][1].toUpperCase(),path:"/"+parts[i][2],body:{party}})
  for(const parties of [[3,6,5,1],[8,1],[0,-1,1.5,8]]){
   inputs.push(parties.flatMap(n=>[send(0,n),...(ids.includes(1)?[send(1)]:[])]))
  }
 }
 const goal=idea+"\nWrite function create(express) returning an app. Use app.use(express.json()), exact paths and res.json(). Default to status 200. Leave unmatched routes to the simulator. No listen call.\n"+instructions(parts,ids)
 const title=parts[ids.at(-1)].slice(1,3).join(" /")
 const replay=k<9?trace(j,k,parts,program):null
 const forecast=replay?[replay.question,replay.answer,"Follow the method and path, then check the handler's guards. "+idea]:null
 const result=lab(c,j,k,{lang:"Node.js",ext:"js",idea,title,trace:idea,goal,sample:program([(ids.at(-1)+1)%4]),answer,start:k<8?program(ids.slice(0,-1)):"",
  spec:{routeTrace:replay,webTest:{kind:"express",inputs,reference:answer},blind:k>=9,workshopId:c.id},forecast,edge})
 return result
}

// A small trace for each forecast. A separate test executes the same requests
// through the router so the recorded answer cannot drift from the example.
function trace(j,k,parts,program){
 const parties=[0,1,2,3,8,9,"2",-1,1.5]
 const n=parties[k]
 const request=(index,body={},method)=>({method:method||parts[index][1].toUpperCase(),path:"/"+parts[index][2],body})
 let ids=[0],requests,field,answer
 if(j===0){
  const methods=["GET","POST","PUT","DELETE"]
  ids=[k%4]
  requests=[request(ids[0],{},methods[Math.floor(k/4)])]
  answer=k<4?200:404
 }else if(j===1){
  ids=[2]
  const x=[undefined,0,1,2,8,9,null,10,12][k]
  requests=[request(2,x===undefined?{}:{party:x})]
  field="count";answer=x??0
 }else if(j===2){
  // Change the registered methods independently of the incoming verb.
  const [routes,verb,readBody]=[
   [[0],0,true],[[0],1],[[1],1],[[1,2],2,true],[[1,2],0],
   [[0,3],3,true],[[0,3],0],[[0,1,2],3],[[0,1,2,3],1,true]
  ][k]
  ids=routes
  requests=[request(verb)]
  if(readBody){field="action";answer=["read","create","replace","cancel"][verb]}
  else answer=!ids.includes(verb)?404:verb===1?201:200
 }else if(j===3){
  const [route,body]=[
   [2,{party:2}],[2,{party:"2"}],[1,{party:"2"}],[1,{party:" 07 "}],
   [3,{}],[3,{party:null}],[1,{}],[2,{party:1.5}],[1,{party:"-4"}]
  ][k]
  ids=[route];requests=[request(route,body)]
  field=[null,"n","integer","supplied"][route]
  answer=route===1?Number(body.party??0):route===2?Number.isInteger(body.party):Object.hasOwn(body,"party")
 }else if(j===6){
  const [route,body,error]=[
   [0,{},"missing"],[0,{party:0}],[1,{party:"2"},"type"],
   [1,{party:2}],[2,{party:8}],[2,{party:9},"large"],
   [3,{port:""},"port"],[3,{port:"Bay"}],[3,{},"port"]
  ][k]
  ids=[route];requests=[request(route,body)]
  if(error&&k%2===0){field="error";answer=error}
  else answer=error?422:200
 }else if(j===4||j===8){
  ids=[j===8?0:2]
  requests=[request(ids[0],{party:n})]
  const fits=Number.isInteger(n)&&n>0&&n<=8
  if(j===8){field="fits";answer=fits}
  else answer=fits?200:400
 }else if(j===5){
  ids=[2]
  const port=[" Bay ","","   ","Pier","Up Town","N "," East"," Bay City ",undefined][k]
  requests=[request(2,port===undefined?{}:{port})]
  field="size";answer=(port??"Bay").trim().length
 }else{
  const first=j===7?[1,6,2,5,4,3,2,7,5][k]:6
  requests=[request(0,{party:first}),request(0,{party:n})]
  if(j===7){
   field="used";answer=Number.isInteger(n)&&n>0&&first+n<=8?first+n:first
  }else answer=!Number.isInteger(n)||n<=0?400:n>2?409:201
 }
 const source=program(ids)
 const question="Read the example. A fresh app receives these requests in order. An unmatched request returns 404. What is the last response’s "+(field?"JSON field "+field+"? Use lowercase for a boolean and omit quotes around text.":"status code?")+"\n"+source+"\n"+requests.map(r=>r.method+" "+r.path+" "+JSON.stringify(r.body)).join("\n")
 return {source,requests,field,answer,question}
}
