import {suitePython} from "../studio-tests"
import {fieldPython} from "./field"
import {gunzipSync} from 'fflate'
// All runtime data is shipped in the page. No network loader or host Python.
let runtime
const assets={}
const base='https://bytequest.invalid/'
self.fetch=async uri=>{
 const filename=String(uri.url||uri).split('/').pop()
 const raw=assets[filename]
 if(!raw)throw Error('Not installed in this lab: '+filename)
 let bytes
 if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(raw)
 else{
  const decoded=atob(raw)
  bytes=new Uint8Array(decoded.length)
  for(let i=0;i<bytes.length;i++)bytes[i]=decoded.charCodeAt(i)
 }
 if(filename.endsWith('.wasm'))bytes=gunzipSync(bytes)
 return new Response(bytes,{headers:{'content-type':filename.endsWith('.wasm')?'application/wasm':'application/octet-stream'}})
}
async function setup(){
 runtime=await self.loadPyodide({indexURL:base,lockFileContents:atob(assets['pyodide-lock.json']),packageBaseUrl:base,stdout:()=>{},stderr:()=>{}})
}
const prepared=new Set()
async function prepare(tag){
 if(prepared.has(tag))return
 let names={matplotlib:['matplotlib'],pytest:['pytest'],flask:['click','jinja2'],fastapi:['pydantic','anyio','idna'],science:['numpy','pandas','scipy'],ml:['scikit-learn','pandas'],solar:['tzdata','h5py','numpy','pandas','scipy','requests'],blender:[],poly:[],core:[]}[tag]
 if(names.length)await runtime.loadPackage(names,{messageCallback:()=>{},errorCallback:m=>console.warn(m)})
 if(tag==="flask"||tag==="fastapi"){
  const packages=tag==="flask"?["werkzeug","blinker","itsdangerous","flask"]:["starlette","fastapi"]
  for(const name of packages){
   const wheel=Object.keys(assets).find(n=>n.toLowerCase().startsWith(name+"-"))
   const buf=await (await fetch(base+wheel)).arrayBuffer()
   runtime.unpackArchive(new Uint8Array(buf),"zip",{extractDir:"/lib/python3.13/site-packages"})
  }
 }
 if(tag==='solar'){
  const wheel=Object.keys(assets).find(n=>n.startsWith('pvlib-'))
  const buf=await (await fetch(base+wheel)).arrayBuffer()
  runtime.unpackArchive(new Uint8Array(buf),'zip',{extractDir:'/lib/python3.13/site-packages'})
 }
 // Import trusted modules before the timed student snippet starts.
 const warm={
  flask:"import flask",fastapi:"import fastapi, pydantic",pytest:"import pytest",
  matplotlib:"import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt; plt.close('all')",
  science:'import numpy, pandas, scipy.stats, scipy.spatial, scipy.integrate, scipy.signal, scipy.optimize, scipy.interpolate',
  ml:'import sklearn.model_selection, sklearn.dummy, sklearn.metrics, sklearn.preprocessing, sklearn.impute, sklearn.linear_model, sklearn.tree, sklearn.neighbors, sklearn.pipeline, sklearn.cluster, sklearn.decomposition',
  solar:'import pvlib, pandas, numpy'
 }
 if(warm[tag])runtime.runPython(warm[tag])
 prepared.add(tag)
}
export const execute=fieldPython+suitePython+String.raw`
def _quest_execute(msg):
    import contextlib,io,traceback,json,math,sys,re
    data=json.loads(msg)
    code,spec=data['code'],data.get('spec') or {}
    env={'__name__':'__main__'}
    class Console(io.StringIO):
        def write(self,text):
            if self.tell()<4000:super().write(text[:4000])
            return len(text)
    log=Console()
    error=''
    results=[]
    scene=None
    def plain(x):
        if hasattr(x,'tolist'):return plain(x.tolist())
        if isinstance(x,(list,tuple)):return [plain(t) for t in x]
        if isinstance(x,dict):return {str(k):plain(v) for k,v in x.items()}
        return x
    def same(a,b):
        if isinstance(a,bool) or isinstance(b,bool):return a is b
        if isinstance(a,dict) and isinstance(b,dict):return a.keys()==b.keys() and all(same(a[k],b[k]) for k in a)
        if isinstance(a,(int,float)) and isinstance(b,(int,float)):return math.isclose(a,b,rel_tol=1e-6,abs_tol=0.00001)
        if isinstance(a,list) and isinstance(b,list):return len(a)==len(b) and all(same(i,j) for i,j in zip(a,b))
        return a==b
    if 'pySuite' in spec:
        try:return json.dumps(dict(output=check_suite(code,spec["pySuite"]),error=""))
        except BaseException as exc:return json.dumps(dict(output="",error=str(exc)[:500]))
    if 'fieldLab' in spec:return _field_run(spec['fieldLab'],code,plain,same)
    try:
        with contextlib.redirect_stdout(log),contextlib.redirect_stderr(io.StringIO()):
            if data['tag']=='blender':
                exec(data['bridge'],env)
            exec(compile(code,'editor.py','exec'),env)
            if data['tag']=='blender':scene=env['_scene']()
            for args,want in spec.get('rows',[]):
                func=env.get(spec['expr'])
                if not callable(func):raise ValueError('Define '+spec['expr']+' before running the tests.')
                expr=spec['expr']+'('+', '.join(map(repr,args))+')'
                if spec.get('fileInput'):
                    import tempfile,os
                    expr='File contents · '+repr(args[0])[:200]
                    with tempfile.TemporaryDirectory() as folder:
                        path=os.path.join(folder,'records.csv')
                        with open(path,'w',encoding='utf-8',newline='') as fixture:
                            fixture.write(args[0])
                        got=plain(func(path))
                else:
                    got=plain(func(*args))
                ok=same(got,want)
                results.append(('✓ ' if ok else '× ')+expr+' → '+repr(got)[:160])
                if not ok and not error:error=expr+' should return '+repr(want)+'. Got '+repr(got)[:160]+'.'
            if 'output' in spec and log.getvalue().rstrip('\n')!=str(spec['output']):error='Expected '+str(spec['output'])+'. Check the example input and printed result.'
            if not error and spec.get('need') and not re.search(spec['need'],re.sub(r'#.*','',code)):error='The value matches. Use the library operation from the lesson too.'
    except BaseException as e:
        stack=[s for s in traceback.extract_tb(e.__traceback__) if s.filename=='editor.py']
        line=(stack[-1].lineno if stack else getattr(e,'lineno',None))
        error=('Line '+str(line)+' · ' if line else '')+type(e).__name__+': '+str(e)[:350]
        if data['tag']=='blender' and isinstance(e,AttributeError):
            bpy=env.get('_bpy')
            for path,obj in [('bpy',bpy),('bpy.ops',getattr(bpy,'ops',None)),('bpy.ops.mesh',env.get('_mesh')),('bpy.context',env.get('_ctx'))]:
                if obj is not None and e.obj is obj:
                    error='This offline simulation does not include '+path+'.'+str(e.name)+'. Try the mesh tools in the lesson example.'
                    break
    finally:
        if data['tag']=='blender':sys.modules.pop('bpy',None)
    return json.dumps({'error':error,'output':'\n'.join([v for v in [log.getvalue().rstrip('\n')]+results if v]),'scene':scene},allow_nan=False)
`
self.onmessage=async({data})=>{
 try{
  Object.assign(assets,data.assets)
  if(!runtime){await setup();runtime.runPython(execute)}
  delete data.assets
  await prepare(data.tag)
  self.postMessage({ready:true})
  const fn=runtime.globals.get('_quest_execute')
  try{ self.postMessage(JSON.parse(fn(JSON.stringify(data)))) }finally{fn.destroy()}
 }catch(e){self.postMessage({error:String(e).slice(-800)})}
}

