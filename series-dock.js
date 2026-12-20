import {groups,lab} from "./series-lab"

const chapters=[
 ["Locate a buoy relative to the frame centre. In this scene X points right, Y points up and Z points toward the viewer.","x.center",x=>x.center,"the frame centre","If the centre is at −2, where is a buoy one unit to its right?","−1","1","−3"],
 ["Choose a material by function. A dark hull separates it from the gold beacon. Supply the color on the material, independently of geometry.","x.start",x=>x.start,"the starting X coordinate","Which property changes the hull tint?","material.color","position.y","scale.z"],
 ["Keep a common origin for the boat. Add each part’s local offset to the parent coordinate. This viewer uses direct children of scene, so compute the world coordinates yourself.","x.start + x.center",x=>x.start+x.center,"start plus center","A boat at 3 has a lamp at local −1. What is the world X?","2","4","−1"],
 ["Time comes in milliseconds. Convert to seconds before calculating distance. Here the boat moves one unit per second from zero.","x.ms / 1000",x=>x.ms/1000,"elapsed seconds from ms","How far does a one-unit-per-second boat move in 250 ms?","0.25","250","4"],
 ["Velocity is signed. Multiply it by elapsed seconds, then add the starting coordinate. A negative velocity moves left.","x.start + x.v * x.ms / 1000",x=>x.start+x.v*x.ms/1000,"start plus velocity v times elapsed seconds","Which direction does negative velocity take?","Left","Right","Up"],
 ["Rebuild a frame from a tick number. Use a fixed simulation step of 0.05 seconds so rendering twice never advances the world twice.","x.start + x.v * x.tick * 0.05",x=>x.start+x.v*x.tick*.05,"start plus v times tick times 0.05","At 0.05 seconds per tick, how much time do four ticks represent?","0.2 s","4 s","0.05 s"],
 ["A slow frame can produce an enormous move. Bound a single integration step to 100 ms. This simple model discards excess time.","x.start + x.v * Math.min(100,x.ms) / 1000",x=>x.start+x.v*Math.min(100,x.ms)/1000,"start plus v times elapsed seconds capped at 0.1 seconds","How many milliseconds does this step use after a 300 ms pause?","100","300","200"],
 ["The bow extends one unit right from the centre. Stop the boat before the bow crosses a wall at X = 3. No bounce is modelled.","Math.min(2,x.start + x.v * x.ms / 1000)",x=>Math.min(2,x.start+x.v*x.ms/1000),"start plus v times elapsed seconds, limiting the resulting centre to at most 2","What is the largest safe centre for a one-unit bow and wall at 3?","2","3","4"],
 ["Budget work by counting fixed ticks. Run at most four ticks per frame and draw once. Check the triangle counter in the preview. Each box contributes twelve triangles.","x.start + x.v * Math.min(x.tick,4) * 0.05",x=>x.start+x.v*Math.min(x.tick,4)*.05,"start plus v times 0.05 times at most four ticks","How many triangles are in three boxes?","36","12","24"],
 ["Steer into the berth using signed velocity. Bound the boat centre to the closed interval from −2 to 2. The dock stays fixed while the vessel moves.","Math.max(-2,Math.min(2,x.start + x.v * x.ms / 1000))",x=>Math.max(-2,Math.min(2,x.start+x.v*x.ms/1000)),"start plus v times elapsed seconds, clamped to [−2, 2]","A proposed centre of −3 is clamped to which position?","−2","−3","2"]
]
const frames=[
 {start:-1,center:0,ms:0,v:2,tick:0},
 {start:-.5,center:1,ms:50,v:3,tick:1},
 {start:1,center:-1,ms:150,v:2,tick:3},
 {start:-1,center:-2,ms:650,v:-3,tick:13},
 {start:1,center:2,ms:500,v:4,tick:10}
]
const hex=n=>"0x"+n.toString(16).padStart(6,"0")
const pieces=[
 ["hull",0,.3,0,2,.6,1,0x275782],
 ["cabin",-.25,.9,0,.8,.6,.7,0x37d7ba],
 ["lamp",.5,1,0,.16,1.4,.16,0xffbb33],
 ["pier",3,.25,0,1,.5,3,0xa46e52]
]
const position=(n,i)=>i===3?3:n+pieces[i][1]
const preview=(i,x)=>["box",1,2,24,.18,position(x,i),...pieces[i].slice(2,7),0,0,pieces[i][7]]
function source(ids,expr){
 return "const scene = new THREE.Scene()\nconst boat = "+expr+"\n"+ids.map(i=>{
  const [name,dx,y,z,w,h,d,color]=pieces[i]
  return "const "+name+" = new THREE.Mesh(new THREE.BoxGeometry(1,1,1), new THREE.MeshBasicMaterial({color:"+hex(color)+"}))\n"+
   name+".position.set("+(i===3?"3":dx===0?"boat":"boat + ("+dx+")")+", "+y+", "+z+")\n"+name+".scale.set("+[w,h,d].join(", ")+")\nscene.add("+name+")"
 }).join("\n")
}
export function dockRevision(j){
 const [,expr,compute,rule]=chapters[j]
 const ids=[0,1,2,3]
 const shift=(j%2?-1:1)*.5
 const samples=[...frames,{start:1.5,center:-1,ms:250,v:-2,tick:5}]
 // Offset the whole coordinate system together, including the static dock.
 const models=samples.map(x=>ids.map(i=>{
  const box=preview(i,compute(x))
  box[5]+=shift
  return box
 }))
 const answer=source(ids,"("+expr+") + ("+shift+")").replace("pier.position.set(3,","pier.position.set("+(3+shift)+",")
 const hint="Compute local motion first. Apply the offset once to the whole boat and once to the fixed dock. Preserve the distances between parts."
 const topic="The worker supplies THREE and a new x each frame, such as "+JSON.stringify(samples.at(-1))+". Create a THREE.Scene named scene. In local coordinates the boat X is "+rule+". Then shift every X coordinate, including the dock, by "+shift+" to place this berth in world space. Add these unit boxes directly with MeshBasicMaterial. Centres below are LOCAL. Scale is XYZ.\n"+
  pieces.map(([name,dx,y,z,w,h,d,color],i)=>name+" · X "+(i===3?"fixed at 3":"boat plus "+dx)+", Y "+y+", Z "+z+" · scale "+[w,h,d].join(", ")+" · color "+hex(color)).join("\n")
 const local=Number(compute(samples.at(-1)).toFixed(4))
 return {topic,answer,hint,spec:{model:models[0],models,frames:samples},
  edge:["Local boat X is "+rule+". Apply a world offset of "+shift+". For x = "+JSON.stringify(samples.at(-1))+", what is the hull centre X in world space?",String(local+shift),String(local),String(local-shift),"The local motion gives "+local+". Add the berth offset of "+shift+" after computing motion."]}
}
export function dockSeries(c,j,k){
 const [idea,expr,compute,rule,...edge]=chapters[j],ids=groups[k]
 const samples=k>=9?frames:[...frames.slice(0,3),frames[4]]
 const models=samples.map(x=>ids.map(i=>preview(i,compute(x))))
 const answer=source(ids,expr)
 const goal="The worker supplies THREE and a fresh x for each frame, such as "+JSON.stringify(samples[1])+". Create a THREE.Scene named scene. Boat X is "+rule+". Add these unit boxes directly to scene with MeshBasicMaterial. Positions are centres. Apply scale in X, Y, Z order.\n"+
 ids.map(i=>{
  const [name,dx,y,z,w,h,d,color]=pieces[i]
  return name+" · X "+(i===3?"fixed at 3":"boat X plus "+dx)+", Y "+y+", Z "+z+" · scale "+[w,h,d].join(", ")+" · color "+hex(color)
 }).join("\n")
 const example=source([(ids.at(-1)+1)%4],"x.start")
 const x={...samples[k%samples.length],start:k-4,center:k-2,ms:50*k,v:k%2?3:-2,tick:k}
 const trace="Evaluate the motion first, then add local offsets. Check the other frames too. "+idea
 const step=Number(compute(x).toFixed(5))
 const forecast=["For x = "+JSON.stringify(x)+"\nconst boat = "+expr+"\nWhat is boat? Give a number without trailing zeros after the decimal point.",step,trace]
 const result=lab(c,j,k,{lang:"JavaScript",ext:"js",view:true,idea,sample:example,trace,title:ids.map(i=>pieces[i][0]).join(" + "),goal,answer,
  start:k<3?source(ids,"0"):k<8?source(ids.slice(0,-1),"x.start"):"",spec:{model:models[0],frames:samples,models,workshopId:c.id},forecast,edge})
 result.task.l.model=true
 return result
}
