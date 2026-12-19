import * as THREE from 'three'
function build(code,x){
  const scene=new Function('THREE','x','"use strict";\n'+code+'\n;return scene')(THREE,x)
  if(!scene?.isScene)throw Error('Create a THREE.Scene named scene first.')
  const items=[]
  scene.updateMatrixWorld()
  scene.traverse(obj=>{
   if(!obj.isMesh)return
   if(items.length>=50)throw Error('Keep the preview to 50 objects or fewer.')
   const p=obj.geometry.parameters
   const kind=({BoxGeometry:'box',SphereGeometry:'ball',CylinderGeometry:'tube',ConeGeometry:'cone',TorusGeometry:'ring',PlaneGeometry:'tile'})[obj.geometry.type]
   if(!kind)throw Error('This viewer supports Box, Sphere, Cylinder, Cone, Torus and Plane geometries.')
   let size=p.width??p.radius??p.radiusTop
   let h=['tube','cone'].includes(kind)?p.height:2
   let seg=kind==='ball'?p.widthSegments:kind==='ring'?p.tubularSegments:p.radialSegments??24
   let rx=obj.rotation.x*180/Math.PI+(['tile','ring'].includes(kind)?90:0)
   const [x,y,z]=obj.position.toArray(),[sx,sy,sz]=obj.scale.toArray()
   if(obj.rotation.z||obj.parent!==scene)throw Error('This lab previews X and Y rotations on meshes added directly to scene.')
   if(kind==='box'||kind==='tile'){
    if(p.height!==size||kind==='box'&&p.depth!==size)throw Error('Use equal base dimensions in this lab, then stretch the mesh with scale.set().')
   }
   items.push([kind,size,h,seg,p.tube??.18,x,y,z,sx,sy,sz,rx,obj.rotation.y*180/Math.PI,obj.material.color.getHex()])
  })
  return items
}
self.onmessage=({data:{code,frames}})=>{
 try{
  if(frames)postMessage({frames:frames.map(x=>build(code,x))})
  else postMessage({scene:build(code)})
 }catch(e){postMessage({error:String(e).slice(0,380)})}
}
