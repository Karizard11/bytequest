import os, unreal as u
dst='/Game/World'
ed=u.get_editor_subsystem(u.EditorAssetSubsystem)
tools=u.AssetToolsHelpers.get_asset_tools()
mel=u.MaterialEditingLibrary
def make(name):
    m=tools.create_asset(name,dst,u.Material,u.MaterialFactoryNew())
    m.set_editor_property('two_sided',True)
    m.set_editor_property('shading_model',u.MaterialShadingModel.MSM_UNLIT)
    return m
def node(m,cls,x,y):
    return mel.create_material_expression(m,cls,x,y)
def emit(m,src,mult):
    mul=node(m,u.MaterialExpressionMultiply,-160,20)
    mul.set_editor_property('const_b',mult)
    mel.connect_material_expressions(src,'',mul,'A')
    mel.connect_material_property(mul,'',u.MaterialProperty.MP_EMISSIVE_COLOR)
    m.set_editor_property("two_sided",True)
    ed.save_loaded_asset(m)
for name,v in [('Color',1.0),('Light',5.5)]:
    m=make('M_'+name)
    emit(m,node(m,u.MaterialExpressionVertexColor,-400,20),v)
for n in ['valley','forest','harbor']:
    job=u.AssetImportTask()
    job.filename=os.path.join(os.path.dirname(__file__),n+'.png')
    job.destination_path=dst
    job.automated=True
    job.save=True
    tools.import_asset_tasks([job])
    tex=ed.load_asset(job.imported_object_paths[0])
    tex.set_editor_property('compression_settings', u.TextureCompressionSettings.TC_DEFAULT)
    tex.set_editor_property('srgb',True)
    tex.set_editor_property('lod_group',u.TextureGroup.TEXTUREGROUP_WORLD)
    ed.save_loaded_asset(tex, False)
    m=make('M_'+n)
    sampler=node(m,u.MaterialExpressionTextureSample,-480,20)
    sampler.set_editor_property("texture",tex)
    emit(m,sampler,1.1)
u.log('BYTEQUEST MATERIALS COMPLETE')



