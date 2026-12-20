import {typedRevision,asyncRevision} from "./relay-functions"

// A revision replaces only the named fields, even for false, 0 or [].
// Include a no-op and an override that can be masked by the final rule.
const proposals={
 arch:[
  [{member:false},{night:true},{cancel:false}],
  [{board:false},{pay:true,board:true},{cancel:true}],
  [{pickup:false},{fast:true},{abroad:false}],
  [{free:1},{paid:false},{name:"Jo",paid:true}],
  [{private:true},{name:"  "},{private:false}],
  [{times:[12,4,4,0]},{times:[]},{times:[-1,2]}],
  [{rows:[" #note"," A "]},{rows:[]},{rows:["NEW",""]}],
  [{manager:false},{freeze:false},{percent:60}],
  [{booked:0},{returns:8},{booked:12}],
  [{sent:[]},{sent:[1,2,3,4]},{awards:[7,7,0,1]}]
 ],
 solid:[
  [{member:false},{sale:true},{guest:true}],
  [{void:true},{currency:"EUR"},{name:"  "}],
  [{stock:1},{closed:true},{qty:4.5}],
  [{sub:false},{fast:true},{pickup:true}],
  [{limit:0},{limit:3},{rules:["B","b","A"]}],
  [{premium:false},{blocked:true},{value:9}],
  [{hidden:[]},{hidden:["a","d"]},{items:["d","x"]}],
  [{consent:true},{down:[]},{muted:true}],
  [{done:[]},{done:["a","b","c"]},{hold:true}],
  [{streak:false},{points:4},{seen:true}]
 ],
 patterns:[
  [{bulk:false},{fast:true},{replace:true}],
  [{undo:true},{event:9},{clear:true}],
  [{stock:0},{paid:true},{sent:true}],
  [{dark:false},{contrast:true},{print:true}],
  [{cached:[]},{cached:[0,2,3]},{ids:[2,null,9]}],
  [{nodes:[["x",null],"y"]},{nodes:[]},{nodes:["hidden",["A","B"]]}],
  [{days:31},{days:30},{paid:true}],
  [{back:true},{next:"Log"},{home:true}],
  [{stock:1},{manager:true},{seen:true}],
  [{limit:0},{next:8},{versions:[]}]
 ]
}

function comparePolicies(id,j,t,w){
 const changes=proposals[id][j]
 const inputs=w.inputs.flatMap(input=>changes.map(proposal=>({...input,proposal})))
 inputs.push({...w.inputs[0],proposal:{}})
 const answer=t.answer.replace("return "+w.fn+"(x);","return ["+w.fn+"(x), "+w.fn+"({...x, ...x.proposal})];")
 const topic=t.topic+"\nA client wants to preview an edit. Keep "+w.fn+"(x) as the single-record policy. Change "+w.entry+"(x) to return [current, proposed]. Call the policy once on the original and again on a copy with the fields in x.proposal replaced. A supplied list replaces the whole list. Missing fields stay unchanged. Do not mutate either input."
 const hint="Run the same policy twice. Start the preview with a copy of x and apply the proposed fields last. A proposed false, zero or empty list still overrides the original."
 return {answer,topic,hint,inputs,compare:true}
}

function capacity(j,t,w){
 const worker=[0,3,5,6,9].includes(j)
 const key=worker?"workers":"queue",amount=worker?1:2
 const edit=key+": x."+key+" + "+amount
 const topic=t.topic+"\nCompare two configurations for this same burst. Return {current, expanded}, each a complete report with the keys above. For expanded, add "+(worker?"one worker":"two waiting slots")+" and keep every other input fixed. Do not modify x."
 const answer=t.answer.replace("function "+w.entry+"(","function measure(")+
  "\nfunction "+w.entry+"(x) {\n  return {current: measure(x), expanded: measure({...x, "+edit+"})};\n}"
 const hint="Reuse a function for one burst. Recalculate both the cost and the outcome with the new capacity. Even an idle resource adds to the bill."
 return {answer,topic,hint,inputs:[...w.inputs,{workers:1,requests:3,queue:0,hits:1,ms:12}]}
}

function game(j,t,w){
 const charger=[1,3,4,2,0,1,2,3,5,6][j]
 const restored=4+j%3
 const topic=t.topic+"\nNew charging rule. After the tile effect and the normal energy cost, recharge to "+restored+" only if the player actually changed position and ended on tile "+charger+". Staying there after a blocked move gives no charge."
 const rule="  if (p !== x.pos && p === "+charger+") s.energy = "+restored+";\n"
 const answer=t.answer.replace("  s.pos = p;",rule+"  s.pos = p;")
 const state={...w.inputs[0].state,pos:charger===0?1:charger-1,energy:3}
 const inputs=[...w.inputs,{state,moves:[charger===0?-1:1,-1,1,1]}]
 const hint="Keep the old position until all tile effects finish. Compare it with the final position before recharging. A key, fall or teleport can change where a move ends."
 return {answer,topic,hint,inputs}
}

export function webRevision(c,j,t){
 const w=t.spec?.webTest
 if(!w)return null
 const row=proposals[c.id]?comparePolicies(c.id,j,t,w):
  c.id==="systems"?capacity(j,t,w):c.id==="game"?game(j,t,w):
  c.id==="ts"?typedRevision(j,w):c.id==="studio14"?asyncRevision(j,w):null
 if(!row)return null
 const {topic,answer,hint,inputs,reference=answer,compare=false}=row
 const webTest={...w,inputs,reference,compare,revision:true}
 return {...t,caption:"Change request · "+c.units[j].title,answer,topic,hint,why:hint+"\n"+t.guide.idea,spec:{...t.spec,webTest}}
}
