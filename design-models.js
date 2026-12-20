import {numbers} from "./workshop-common"

// Canonical viewer order is right, up, depth. Blender's vertical axis is Z.
const teal=0x37d7ba,gold=0xffb44d,navy=0x36548c,light=0xe5edff
const box=(x,y,z,w,h,d,color=navy)=>["box",1,2,24,.18,x,y,z,w,h,d,0,0,color]
const round=(kind,x,y,z,r,h,color,n=12)=>[kind,r,h,n,.18,x,y,z,1,1,1,0,0,color]
const ball=(x,y,z,r,color=gold)=>round("ball",x,y,z,r,2,color)
const post=(x,y,z,h,color=teal)=>round("tube",x,y,z,.25,h,color)
const roof=(x,y,z,r,color=gold)=>round("cone",x,y,z,r,1,color,8)
const builds=[
 ["Planet stand","Support a sphere on a column. Place its centre one radius above the contact point.",[box(0,.1,0,4,.2,3),post(0,1,0,1.6),ball(0,2.5,0,.7),ball(1.5,2.5,0,.25,teal)]],
 ["Market booth","Separate the two supports along the horizontal axis. The canopy spans the gap.",[box(0,.4,0,4,.8,2),post(-1.6,2,0,2.4),post(1.6,2,0,2.4),box(0,3.3,0,4.5,.2,2.5,gold)]],
 ["Signal plaza","A low segment count makes a cone look faceted. Use matching heights to join the pieces.",[box(0,.1,0,5,.2,5),round("tube",0,1.2,0,1,2,light,8),roof(0,2.7,0,1.4),ball(0,3.4,0,.2)]],
 ["Bridge","Align the banks at the same height before stretching a deck across them.",[box(-2,.5,0,1,1,3),box(2,.5,0,1,1,3),box(0,1.1,0,5,.2,2,teal),box(0,1.6,-.9,5,.8,.1,gold)]],
 ["Display shelf","Start with a unit cube. Scale each axis independently for shelves and tall supports.",[box(0,.1,0,4,.2,2),box(0,1.1,-.9,4,2,.2,light),box(0,2.2,0,4,.2,2,teal),ball(0,2.8,0,.5)]],
 ["Clock tower","Move a dial in front of the tower to avoid two surfaces sharing one plane.",[box(0,2,0,2,4,2),roof(0,4.5,0,1.6),box(0,3,1.1,1.4,1.4,.2,light),box(0,3.25,1.25,.1,.5,.1,teal)]],
 ["Garden lights","Keep a repeated pair symmetrical. A single change in the sign of a coordinate mirrors a piece.",[post(-1,1,0,2),ball(-1,2.4,0,.4),post(1,1,0,2),ball(1,2.4,0,.4)]],
 ["Depot","Divide the facade into separate parts. Push the door and marker out from the wall toward the viewer.",[box(0,1.5,0,5,3,2),box(0,1,1.1,2,2,.2,light),box(0,2.5,1.1,3,.5,.2,gold),post(2,1,1.5,2)]],
 ["Harbor","Separate the water, dock and boat along the depth axis. Use the top of the water as your height reference.",[box(0,0,0,6,.2,5,teal),box(-2,.3,0,2,.4,5),box(1,.4,1,3,.6,1.5,light),post(1,1.7,1,2,gold)]],
 ["Solar garden","Build a small scene with a clear base, a raised panel and two visible indicators.",[box(0,.1,0,6,.2,4,teal),post(0,1.2,0,2,light),box(0,2.3,0,4,.2,2),ball(2,1,1,.5)]]
]
function code(py,items){
 const lines=[py?"import bpy":"const scene = new THREE.Scene();"]
 items.forEach(([shape,r,h,n,,x,y,z,w,a,d,,,color],i)=>{
  const key="part"+(i+1)
  if(py){
   const add={box:"cube_add(size=1",ball:"uv_sphere_add(radius="+r+", segments="+n,tube:"cylinder_add(radius="+r+", depth="+h+", vertices="+n,cone:"cone_add(radius1="+r+", radius2=0, depth="+h+", vertices="+n}[shape]
   lines.push("bpy.ops.mesh.primitive_"+add+", location=("+[x,z,y].join(", ")+"))",key+" = bpy.context.object",key+".scale = ("+[w,d,a].join(", ")+")",key+".color = ("+[16,8,0].map(b=>((color>>b&255)/255).toFixed(6)).join(", ")+", 1)")
  }else{
   const geo={box:"BoxGeometry(1,1,1)",ball:"SphereGeometry("+r+","+n+",12)",tube:"CylinderGeometry("+[r,r,h,n]+")",cone:"ConeGeometry("+[r,h,n]+")"}[shape]
   lines.push("const "+key+" = new THREE.Mesh(","  new THREE."+geo+",","  new THREE.MeshStandardMaterial({color: 0x"+color.toString(16)+"})",");",key+".position.set("+[x,y,z]+");",key+".scale.set("+[w,a,d]+");","scene.add("+key+");")
  }
 })
 return lines.join("\n")
}
function describe(py,[shape,r,h,n,,x,y,z,w,a,d,,,color]){
 const hex="0x"+color.toString(16)
 const tint=py?"RGBA ("+[16,8,0].map(b=>((color>>b&255)/255).toFixed(6)).join(", ")+", 1)":hex
 const kind={box:"unit cube",ball:"sphere radius "+r+", "+n+" segments",tube:"cylinder radius "+r+", height "+h+", "+n+" sides",cone:"cone radius "+r+", height "+h+", "+n+" sides"}[shape]
 return kind+" at ("+(py?[x,z,y]:[x,y,z])+"), scale ("+(py?[w,d,a]:[w,a,d])+"), "+tint
}
// Keep the source coordinates in the brief so the learner must work out
// each destination. The renderer uses canonical right/up/depth axes.
export function movedModel(id,j){
 const py=id==="blender", [name,,original]=builds[j]
 const dx=(j%2?-1:1)*(py?-1:1),depth=(j%3-1)*.5
 const mirror=j>=4
 const model=original.map(part=>{
  const row=part.slice()
  row[5]=(mirror?-row[5]:row[5])+dx
  row[7]+=depth
  return row
 })
 const axis=py?"Y":"Z"
 const topic=(py?"Use import bpy and bpy.ops.mesh. Set object colors on bpy.context.object. Z is up.":"Create a THREE.Scene named scene and add each mesh directly with its material color. Y is up.")+
  "\nRelocate the "+name+" from these ORIGINAL coordinates. "+(mirror?"First reflect every centre across X = 0 by negating X. ":"")+
  "Add "+dx+" to X and "+depth+" to "+axis+". Preserve elevation, dimensions and colors. Keep every part unrotated.\n"+original.map(part=>describe(py,part)).join("\n")
 const hint="Change the centre of every part, including the base. "+(mirror?"Reflect before translating. ":"")+"Leave each scale alone."
 const x=j+2,goal=(mirror?-x:x)+dx
 const edge=["A marker starts at X = "+x+". What is its final X under the same move?",String(goal),String(x),String(goal-2*dx),hint]
 return {topic,hint,answer:code(py,model),spec:{model},edge}
}
export function modelExercise(id,j,k){
 const py=id==="blender"
 const [name,note,parts]=builds[j]
 const sets=[[0],[1],[0,1],[2],[0,2],[1,2,3],[0,1,2,3],[0,1,2,3],[0,3]]
 const pieces=sets[k].map(i=>parts[i].slice())
 const move=py?1:-1
 if(k===7)pieces.forEach(s=>s[5]+=move*2)
 const idea=note+(py?" The in-game bpy module simulates mesh placement, scale and object color. Export the Python script to run in a fresh Blender scene.":" Three.js creates the actual meshes. The lab redraws them in an orbit viewer.")
 const target=pieces.map(s=>describe(py,s)).join("\n")
 const topic=(py?"Use import bpy and bpy.ops.mesh. Coordinates and scales are in X,Y,Z order, with Z up. Assign color on bpy.context.object.":"Create a THREE.Scene called scene. Add each Mesh directly. Y is up. Use a material with the specified color.")+"\nCreate just these unrotated parts.\n"+target
 const bad=pieces.map(s=>s.slice())
 bad.at(-1)[k===0?5:k===1?6:8]+=1
 const answer=code(py,pieces),start=k===0||k===1||k===3?code(py,bad):k===2?code(py,pieces.slice(0,1)):""
 const sample=code(py,[box(-1,1,0,1,2,1,teal),ball(-1,2.5,0,.5)])
 const decision=k===1?[name+" · Which position changes only height?",py?"(0,0,1)":"(0,1,0)","(1,0,0)",py?"(0,1,0)":"(0,0,1)",py?"Blender measures elevation on Z.":"This Three.js viewer measures elevation on Y."]:
  k===2?[name+" · How should you place two pieces without changing their dimensions?","Set their positions separately","Apply the same scale to both","Increase both radii","A translation changes where a part sits while preserving its dimensions."]:
  k===3?[name+" · You need twice the width with the same centre. Which property changes?","X scale","X position","Y rotation","Horizontal scale stretches the part around its own origin."]:null
 const trace="For a box, its top is the centre height plus half of its scaled height. For a sphere, add the radius. Drag the preview to check the spacing."
 const height=2+j,centre=k+1
 const prediction=k>=6?null:[(py?"Z":"Y")+" is up. A unit cube is centred at height "+centre+" and scaled vertically by "+height+". What height is its "+(k%2?"bottom":"top")+" face?",centre+(k%2?-1:1)*height/2,trace]
 const title=name+" · "+["Place the base","Repair elevation","Combine two parts","Restore width","Assemble a pair","Add the details","Build the whole scene","Relocate the model","Position two separated parts"][k]
 return {title,topic,decision,start,answer,sample,trace,idea,prediction,debug:k===0||k===1||k===3,
  edge:numbers((py?"Blender":"Three.js")+" · "+name+" · A sphere is at height "+height+" with radius 2. How high is its bottom?",height-2,trace),
  l:{lang:py?"Python":"JavaScript",view:true,model:true,science:py?"blender":null},spec:{model:pieces}}
}
