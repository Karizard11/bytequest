# Minimal in-game scene API. Only generated lesson scripts use the real bpy module in Blender.
import sys, types, math
_objects=[]
_ctx=types.SimpleNamespace()
class _Mesh:
    pass
def _create(kind,**kw):
    if len(_objects)>=50: raise ValueError('The preview supports up to 50 objects.')
    shape=_Mesh()
    shape.kind=kind
    shape.size=kw.get('size',kw.get('radius',kw.get('radius1',kw.get('major_radius',1))))
    shape.height=kw.get('depth',2)
    shape.edges=kw.get('vertices',kw.get('major_segments',kw.get('segments',24)))
    shape.minor=kw.get('minor_radius',0.18)
    shape.location=kw.get('location',(0,0,0))
    shape.rotation_euler=kw.get('rotation',(0,0,0))
    shape.scale=(1,1,1)
    shape.color=(1,1,1,1)
    _objects.append(shape)
    _ctx.object=shape
    return {'FINISHED'}
_mesh=types.SimpleNamespace()
for _name,_kind in [('cube','box'),('plane','tile'),('cone','cone'),('torus','ring'),('cylinder','tube'),('uv_sphere','ball')]:
    setattr(_mesh,'primitive_'+_name+'_add',lambda _type=_kind,**kw:_create(_type,**kw))
_bpy=types.ModuleType('bpy')
_bpy.context=_ctx
_bpy.ops=types.SimpleNamespace(mesh=_mesh)
sys.modules['bpy']=_bpy
def _scene():
    result=[]
    for item in _objects:
        x,z,y=item.location
        sx,sz,sy=item.scale
        rx,rz,ry=item.rotation_euler
        if rz:raise ValueError('This lab previews Blender rotations about X or Z.')
        color=sum(int(round(v*255))<<n for v,n in zip(item.color,(16,8,0)))
        result.append([item.kind,item.size,item.height,item.edges,item.minor,x,y,z,sx,sy,sz,math.degrees(rx),math.degrees(ry),color])
    return result
