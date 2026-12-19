import bpy,json,math,re,zipfile
from pathlib import Path
base=Path(__file__).parent
src=json.loads((base/'models7.json').read_text(encoding='utf8'))
bpy.ops.wm.read_factory_settings(use_empty=True)
master=bpy.context.scene
items=[]
for i,entry in enumerate(src['bpy']):
 for stage in ['example','trial','answer']:
  before=set(bpy.data.objects)
  exec(entry[stage],{})
  added=set(bpy.data.objects)-before
  assert added and all(obj.type=='MESH' and len(obj.data.polygons)>0 for obj in added)
  if stage!='answer':
   for obj in added:bpy.data.objects.remove(obj,do_unlink=True)
  else:
   assert len(added)==len(entry['test']['model'])
   title=f"{i+1:02d}  {entry['title']}"
   coll=bpy.data.collections.new(title)
   master.collection.children.link(coll)
   for obj in added:
    coll.objects.link(obj)
    master.collection.objects.unlink(obj)
    obj.location.x+=((i%6)-2.5)*10
    obj.location.y+=(2-i//6)*9
    obj.name=title+" - "+obj.name
    key="Surface "+"".join(f"{round(v*255):02X}" for v in obj.color[:3])
    mat=bpy.data.materials.get(key) or bpy.data.materials.new(key)
    mat.diffuse_color=obj.color
    obj.data.materials.append(mat)
    obj.select_set(False)
   items.append(title)
for block in list(bpy.data.meshes):
 if not block.users:bpy.data.meshes.remove(block)
for screen in bpy.data.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   space=area.spaces.active
   space.region_3d.view_distance=57
   space.region_3d.view_location=(0,0,1)
   space.shading.color_type='MATERIAL'
   space.overlay.show_floor=False
   space.overlay.show_axis_x=False
   space.overlay.show_axis_y=False
   space.overlay.show_cursor=False
master.name='ByteQuest · Modeling workshop'
text=bpy.data.texts.new('START HERE')
text.write("Each collection is one lesson. Its objects are offset for this gallery. Open a supplied Python solution in a new empty file to see the original coordinates.\n\n"+'\n'.join(items))
for i,e in enumerate(src['bpy']):
 text=bpy.data.texts.new(f"{i+1:02d} - {e['title']}.py")
 text.write(e['answer']+'\n')
bpy.ops.wm.save_as_mainfile(filepath=str(base/'Modeling workshop.blend'),compress=True)
with zipfile.ZipFile(base.parent/'outputs/ByteQuest-3D-Workshop.zip','w',compression=zipfile.ZIP_DEFLATED) as z:
 z.write(base/'Modeling workshop.blend','Modeling workshop.blend')
 z.writestr('Start here.txt','Open Modeling workshop.blend in Blender 5.3 to inspect 30 collections. Each collection has been moved to fit the gallery. Select a model and press the numpad period key to frame it. The Text Editor contains the original Python scripts.\n\nRun individual scripts in an empty Blender scene. For object colors choose Solid shading and set Color to Object. The Three.js snippets use the THREE namespace supplied by ByteQuest. They define a scene. The game supplies the camera and preview renderer. Select the matching lesson and paste a solution into its Mission editor. Study the Learn and Practice steps first.\n')
 for k,ext in [('bpy','py'),('three','js')]:
  for i,e in enumerate(src[k]):
   name=re.sub('[^a-zA-Z0-9]+','-',e['title']).strip('-')
   z.writestr(f'{k}/{i+1:02d}-{name}.{ext}',e['answer']+'\n')
print('VERIFIED 90 Blender runs, 30 collections',flush=True)
