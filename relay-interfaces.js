import {panelRevision,controlRevision} from "./relay-controls"
import {serviceRevision} from "./relay-services"
import {visualRevision} from "./relay-visuals"
import {movedModel} from "./design-models"
import {dockRevision} from "./series-dock"
import {rows} from "./series-lab"

const previews=rows(`Return {ready:true} with status 200.~res.json({ready:true})~What status should GET /preview have when only POST is defined?~404~200~201~The method and path must both match.
Return {name} with the trimmed port or Bay for blank or missing text.~res.json({name:(req.body.port??"").trim()||"Bay"})~A port contains only spaces. Which name should preview return?~Bay~An empty string~The original spaces~Trim before deciding whether a meaningful name was supplied.
Return status 202 with {action:"preview"}.~res.status(202).json({action:"preview"})~Which code should the preview client see despite the other POST creating a record?~202~201~404~The new preview acknowledges a request without creating a trip.
Return {whole} indicating whether Number(party) is an integer. A missing party gives false.~res.json({whole:Number.isInteger(Number(req.body.party))})~The party is the string "3". What is whole?~true~false~null~Convert before testing the number in this route.
Accept only numeric integers from 1 to 6. Return {ok:true} or status 400 with {ok:false}.~const n=req.body.party,ok=Number.isInteger(n)&&n>=1&&n<=6;res.status(ok?200:400).json({ok})~What status does the string "6" receive?~400~200~409~The range includes six but this route requires a number.
Use the middleware port. Return {key} containing the trimmed port in lowercase.~res.json({key:req.port.toLowerCase()})~A port is missing. Which key should appear?~bay~Bay~undefined~The middleware provides Bay first. The handler then normalizes the case.
Pass Error("zero") to error middleware for numeric zero. Otherwise return {ok:true}.~if(req.body.party===0)return next(new Error("zero"));res.json({ok:true})~The party is numeric zero. What code comes from the error handler?~422~200~404~Passing an error skips normal success handling and reaches the shared error response.
Return {pairs} giving how many complete pairs still fit without changing used.~res.json({pairs:Math.floor((8-used)/2)})~Five of eight seats are taken. How many full pairs fit?~1~2~3~Three seats remain. One pair fits and a single seat is left.
Return {supplied} indicating whether party is present, including a value of zero.~res.json({supplied:Object.hasOwn(req.body,"party")})~The party is zero. What is supplied?~true~false~null~Presence checks the key independently of its value.
Return {fits} for a positive integer party that fits the current free space. Never change used.~const n=req.body.party;res.json({fits:Number.isInteger(n)&&n>0&&n<=8-used})~Five seats are booked. A preview for three succeeds. How many seats remain free immediately afterwards?~3~0~8~A preview reads availability. Only a successful write takes seats.`)

function routeRevision(j,t){
 const [goal,body,...edge]=previews[j]
 const web=t.spec.webTest
 // Errors travel forward through the middleware stack.
 const anchor=j===6?"  app.use((err,":"  return app"
 const answer=t.answer.replace(anchor,'  app.post("/preview",(req,res,next)=>{'+body+'})\n'+anchor)
 const inputs=web.inputs.map(requests=>requests.flatMap(r=>[r,{method:"POST",path:"/preview",body:r.body}]))
 inputs.push([{method:"GET",path:"/preview",body:{}},...[6,7,"6",0,1.5].map(party=>({method:"POST",path:"/preview",body:{party,port:"   "}}))])
 const topic=t.topic+"\nAlso add POST /preview. "+goal+" Keep this a read-only operation. Other methods on /preview should remain unmatched."
 return {topic,answer,hint:edge[4],edge,spec:{webTest:{...web,inputs,reference:answer}}}
}

export function interfaceRevision(c,j,t){
 const id=c.id
 const change=id==="front"||id==="react"?panelRevision(id,j):
  id==="three"||id==="blender"?movedModel(id,j):
  id==="studio12"?dockRevision(j):
  id==="studio23"||id==="studio25"?controlRevision(c,j,t):
  id==="studio24"?routeRevision(j,t):
  serviceRevision(c,j)||visualRevision(id,j,t)
 if(!change)return null
 const {edge,topic,answer,hint}=change
 const spec={...t.spec,...change.spec,interfaceRevision:true}
 return {edge,task:{...t,l:change.l||t.l,caption:"New request · "+c.units[j].title,topic,answer,hint,why:edge[4],spec}}
}
