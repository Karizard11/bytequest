// The same modeling brief can be explored in two different coordinate systems.
const types={box:['Box','cube','size'],ball:['Sphere','uv_sphere','radius'],tube:['Cylinder','cylinder','radius'],cone:['Cone','cone','radius1'],ring:['Torus','torus','major_radius'],tile:['Plane','plane','size']}
const rows=[
 ['First solid','box','size',1,2,3,'Size is the length of an edge. Doubling a cube’s edge makes it eight times as large by volume.'],
 ['A round surface','ball','size',1,1.5,2,'A radius runs from the center to the surface. Diameter is twice the radius, so a radius of two gives a width of four.'],
 ['Cylinder depth','tube','height',2,1,4,'A cylinder has two parallel circular caps. Change their separation to control depth without widening either cap.'],
 ['Taper a cone','cone','size',1,1.5,2,'A cone tapers to an apex. Its base radius changes the slope of the sides when height stays fixed.'],
 ['Ring thickness','ring','minor',0.2,0.4,0.3,'A torus has two radii. The major radius locates the tube center and the minor radius controls its thickness.'],
 ['A flat surface','tile','size',2,3,4,'A plane has two dimensions and no thickness. It can serve as a floor, a sign or a surface for a texture.'],
 ['Build a hexagonal post','tube','edges',8,4,6,'A cylinder joins two polygons. A smaller segment count reveals those straight sides and reduces geometry.'],
 ['Four-sided pyramid','cone','edges',6,3,4,'A cone with four base vertices forms a pyramid. Count the side faces separately from the base.'],
 ['Polygonal globe','ball','edges',12,16,8,'Longitude segments divide a sphere around its vertical axis. Low counts produce a faceted silhouette.'],
 ['Faceted ring','ring','edges',16,10,6,'Major segments divide the path around the ring. A six-segment path creates a hexagonal loop.'],
 ['Translate horizontally','box','right',1,-1,2,'Translation moves a mesh without changing its shape. Positive horizontal values move it along the red axis.'],
 ['Lift an object','ball','up',1,2,3,'The origin of this sphere is its center. Lifting it by its radius puts its bottom at ground level.'],
 ['Move into depth','cone','depth',1,-1,2,'The third spatial direction can look like a size change in perspective. Drag the preview sideways to judge distance.'],
 ['Stretch one axis','box','wide',2,3,4,'Scale multiplies local dimensions. A scale of four on one axis turns a unit cube into a long beam.'],
 ['Flatten a sphere','ball','tall',0.5,0.75,0.25,'Nonuniform scaling changes a sphere into an ellipsoid. A positive multiplier below one compresses an axis.'],
 ['Rotate around the vertical','box','yaw',30,45,60,'Angles in the program use radians. A quarter turn is 90 degrees or half of pi. An elongated block makes rotation visible.'],
 ['Tilt a mast','tube','tilt',15,30,45,'Rotation takes place around the local origin. The middle of this cylinder stays fixed while both ends move.'],
 ['Stand a hoop upright','ring','tilt',30,60,90,'Starting with a horizontal hoop, a quarter turn around the horizontal axis makes it upright.'],
 ['Material color','box','color','jade','amber','violet','A material determines how a surface appears. Geometry describes its shape. Keep these decisions separate when reusing a model.'],
 ['A raised platform','box','platform',1,2,3,'Translation and scaling work together. A box centered at half its height rests exactly on the ground.'],
 ['Symmetry','ball','pair',1,1.5,2,'Mirroring the center position creates a symmetric pair. The separation is twice the distance of each center from the origin.'],
 ['Repeated posts','tube','row',3,2,4,'A loop creates one post per index. Center the entire row by subtracting half the distance between its endpoints.'],
 ['Step spacing','box','spacing',1.5,2,2.5,'Separate the number of objects from their spacing. Multiply the index by the distance between neighboring centers.'],
 ['Vertical stack','box','stack',2,3,4,'When the step equals the height, adjacent blocks meet face to face with no gap.'],
 ['Stepping stones','box','stairs',3,4,5,'Each iteration advances horizontally and raises the next center. Changing the rise alters the steepness independently of run.'],
 ['Circular placement','ball','orbit',4,6,8,'Sine and cosine locate points on a circle. Divide a full turn by the count and stop before repeating the first point.'],
 ['A marker tower','cone','tower',2,3,4,'To join parts, add half the height of each part to locate its center. Check the joint by rotating the preview.'],
 ['Two supports and a beam','box','bridge',2,3,4,'A beam spans the distance between the outer faces of both supports. Include the width of the posts in its length.'],
 ['Build a solar rack','box','rack',15,30,45,'Build the base separately from the sloped panel. Place the pivot at the panel center before setting its tilt.'],
 ['Project · Solar garden','box','garden',2,3,4,'A reusable assembly combines support and panel. Use the same loop coordinate for both pieces so changing the spacing cannot detach them.']
]
const colors={jade:0x37d7ba,amber:0xffaa35,violet:0x9d83ff}
export function modeling(add,bl){
 const py=bl,up=py?'Z':'Y',deep=py?'Y':'Z',lib=bl?'Blender Python':'Three.js'
 const intro=py?'import bpy\nimport math\n':'const scene = new THREE.Scene();\n'
 const guide=py?'bpy.ops.mesh adds the mesh to the active collection. bpy.context.object then identifies the new object. Blender uses Z for height.':'A geometry supplies vertices and faces. A material controls their appearance. A Mesh combines both and scene.add makes the object visible. Three.js uses Y for height here.'
 for(const [n,[title,kind,attr,a,b,v,why]] of rows.entries()){
  const unit=['tilt','yaw','rack'].includes(attr)?'°':''
  const feature=({size:['box','tile'].includes(kind)?'side length':'radius',height:'height',minor:'tube radius',edges:'segments',right:'X position',up:up+' position',depth:deep+' position',wide:'X scale',tall:up+' scale',yaw:'vertical rotation',tilt:'X rotation',color:'surface color',platform:'height',pair:'distance of each center from the origin',row:'post count',spacing:'spacing',stack:'block count',stairs:'step count',orbit:'sphere count',tower:'mast height',bridge:'center spacing between supports',rack:'panel tilt',garden:'panel count'})[attr]
  const caption=x=>feature+' · '+x+unit
  function scene(value,edit=false,mode='example'){
   const sequence=[],code=[],sym=py?'amount':'amount'
   const literal=x=>attr==='color'?(py?'('+[16,8,0].map(i=>((colors[x]>>i&255)/255).toFixed(6)).join(', ')+', 1)':'0x'+colors[x].toString(16)):String(x)
   const marker=edit?'@'+literal(a)+'@'+literal(b)+'@':literal(value)
   code.push(intro+(py?'amount = '+marker:'const amount = '+marker+';'))
   const xyz=(x,y,z)=>py?[x,z,y]:[x,y,z]
   const angle=str=>py?'math.radians('+str+')':str+' * Math.PI / 180'
   let index=0,loop='',indent=''
   const calc=(s,i)=>typeof s==='number'?s:Function('amount','i','return ('+s.replaceAll('math.','Math.').replaceAll('Math.pi','Math.PI')+')')(value,i)
   function part(type,opt={}){
    const {size=1,h=2,edges=24,minor=0.18,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,color='jade'}=opt
    const id='part'+(++index),[geom,op,field]=types[type], pos=xyz(x,y,z),scale=xyz(sx,sy,sz),rot=xyz(rx,ry,0)
    const ring=type==='ring',sphere=type==='ball',round=['tube','cone'].includes(type)
    const printedColor=color==='amount'?sym:literalColor(color,py)
    function emit(s){if(mode!=='capture')code.push(indent+s)}
    if(mode!=='capture'){
     if(py){
      const kw=[field+'='+size]
      if(round)kw.push('depth='+h,'vertices='+edges)
      if(ring)kw.push('minor_radius='+minor,'major_segments='+edges,'minor_segments=10')
      if(sphere)kw.push('segments='+edges,'ring_count=12')
      if(pos.some(Boolean))kw.push('location=('+pos.join(', ')+')')
      emit('bpy.ops.mesh.primitive_'+op+'_add('+kw.join(', ')+')')
      emit(id+' = bpy.context.object')
      if(scale.some(x=>x!==1))emit(id+'.scale = ('+scale.join(', ')+')')
      if(rot.some(Boolean))emit(id+'.rotation_euler = ('+rot.map(x=>x?angle(x):0).join(', ')+')')
      emit(id+'.color = '+printedColor)
     }else{
      const args=type==='box'?[size,size,size]:type==='tile'?[size,size]:ring?[size,minor,10,edges]:sphere?[size,edges,12]:type==='tube'?[size,size,h,edges]:[size,h,edges]
      emit('const '+id+' = new THREE.Mesh(')
      emit('  new THREE.'+geom+'Geometry('+args.join(', ')+'),')
      emit('  new THREE.MeshStandardMaterial({color: '+printedColor+'})')
      emit(');')
      if(pos.some(Boolean))emit(id+'.position.set('+pos.join(', ')+');')
      if(scale.some(x=>x!==1))emit(id+'.scale.set('+scale.join(', ')+');')
      if(ring||type==='tile')emit(id+'.rotation.x = -Math.PI / 2'+(rx?' + '+angle(rx):'')+';')
      else if(rx)emit(id+'.rotation.x = '+angle(rx)+';')
      if(ry)emit(id+'.rotation.y = '+angle(ry)+';')
      emit('scene.add('+id+');')
     }
    }
    for(let i=0;i<(loop||1);i++){
     const arr=[size,h,edges,minor,x,y,z,sx,sy,sz,rx,ry].map(s=>calc(s,i))
     sequence.push([type,...arr,colors[color==='amount'?value:color]])
    }
   }
   function literalColor(key,py){return py?'('+[16,8,0].map(i=>((colors[key]>>i&255)/255).toFixed(6)).join(', ')+', 1)':'0x'+colors[key].toString(16)}
   function repeat(count){
    loop=count==='amount'?value:count
    code.push(py?'for i in range('+count+'):':'for (let i = 0; i < '+count+'; i++) {')
    indent=py?'    ':'  '
   }
   const simple={size:{size:sym},height:{h:sym},minor:{minor:sym},edges:{edges:sym},right:{x:sym},up:{y:sym},depth:{z:sym},wide:{sx:sym},tall:{sy:sym},yaw:{ry:sym,sx:2},tilt:{rx:sym},color:{color:sym},platform:{sy:sym,sx:3,sz:2,y:'amount / 2'}}
   if(simple[attr])part(kind,simple[attr])
   if(attr==='pair'){part(kind,{size:.5,x:'-amount'});part(kind,{size:.5,x:sym,color:'amber'})}
   if(attr==='row'){repeat(sym);part(kind,{size:.32,x:'i - (amount - 1) / 2',y:1})}
   if(attr==='spacing'){repeat(3);part(kind,{x:'(i - 1) * amount'})}
   if(attr==='stack'){repeat(sym);part(kind,{y:'i + 0.5'})}
   if(attr==='stairs'){repeat(sym);part(kind,{x:'i',y:'i * 0.4',sy:.35,sz:1.8})}
   if(attr==='orbit'){
    repeat(sym)
    const trig=py?'math.':'Math.',r='(i * 2 * '+(py?'math.pi':'Math.PI')+' / amount)'
    part(kind,{size:.36,x:'2 * '+trig+'cos'+r,z:'2 * '+trig+'sin'+r})
   }
   if(attr==='tower'){part('tube',{size:.35,h:sym,y:'amount / 2'});part('cone',{size:.8,h:1,y:'amount + 0.5',color:'amber'})}
   if(attr==='bridge'){for(const sign of ['-',''])part('box',{x:sign+'amount / 2',y:1,sy:2,sx:.5});part('box',{sx:'amount + 0.5',y:2.2,sy:.4,color:'amber'})}
   if(attr==='rack'||attr==='garden'){
    const garden=attr==='garden'
    if(garden)repeat(sym)
    const offset=garden?'(i - (amount - 1) / 2) * 2.5':0
    part('tube',{size:.10,h:1.5,y:.75,x:offset})
    part('box',{y:1.5,x:offset,sx:2,sy:.12,sz:1.4,rx:garden?30:sym,color:'violet'})
   }
   if(loop&&!py)code.push('}')
   return {source:code.join('\n'),objects:sequence}
  }
  const demo=scene(a,true),trial=scene(b),final=scene(v)
  const line=py?3:2,code=final.source
  const lines=code.split('\n')
  const edit=lines.findIndex((s,i)=>i>=line&&s.includes('amount'))
  const start=n===29?lines.slice(0,line).join('\n')+'\n'+(py?'# ':'// ')+'Build the row of solar panels here.':lines.map((s,i)=>i===edit&&n===17&&!py?'part1.rotation.x = -Math.PI / 2;':i===edit?((py?'    '.repeat(Number(s.startsWith('    ')))+'# ':'// ')+'Write the missing instruction here'):s).join('\n')
  const label=caption(v),how=n===29?'Build four assemblies in a loop. Space the centers 2.5 units apart along X, centered on the origin. Each support is a teal cylinder of radius 0.10 and height 1.5, resting on the ground. Place a violet panel at height 1.5. Scale a unit cube to width 2, height 0.12 and depth 1.4. Tilt it 30° about X. Refer to Learn for the material values and segment count.':'Set '+feature+' to '+v+unit+'. '+(attr==='color'?'Use the violet value supplied in amount.':'Keep the other dimensions and transforms from the example.')
  const test={model:final.objects,hint:n===29?'Start with a loop. Use (i - (amount - 1) / 2) * 2.5 for both X coordinates. Copy the color constants from Learn.':why+' The starter gives you amount. Use it in the missing line. '+guide}
  add(title,why,guide+'|The variable ~amount~ controls '+feature+'. Trace it to the expression that uses it.|Drag the preview to inspect the model from another side. Scroll to zoom. The three colored axes meet at the origin.',demo.source,[caption(a),caption(b),label],'The example sets '+feature+' to '+a+unit+'. '+why,{model:trial.objects,hint:'Change the assignment near the top. '+why},'Complete the '+lib+' scene. '+how,start,code,test,{lang:py?'Python':'JavaScript',model:true,science:py?'blender':null,view:true,group:['Mesh primitives','Transforms and appearance','Procedural assemblies'][Math.floor(n/10)],tour:'1|'+guide+' / '+line+'|Read the starting value for '+feature+'. It is '+a+unit+'. / '+(edit+1)+'|'+why+' / '+lines.length+'|Run the program, then drag across the model. The check compares the object shapes, placements, rotations and colors.'})
 }
}
