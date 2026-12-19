from pathlib import Path
import re,json,zipfile
def text(name):return Path(name).read_text(encoding='utf-8-sig')
rows=[]
def kit(i,name,body):
 rows[i]['files'][name]=body.strip()+'\n'
for group in ('projects','specialists'):
 for part in re.split(r'(?m)^@(?=[^\n|]+\|[0-7]\|)',text(group+'.txt'))[1:]:
  hdr,body=part.strip().split('\n',1)
  name,loc,tier,file,goal,extra,command=hdr.split('|')
  source,*notes=body.split('\n?')
  source=source.replace('~party~~','~party~&missing~').replace('"_never_"','').replace(r'"\\n"',r'"\n"')
  matches=re.findall(r'~([^~]+)~([^~]*)~',source)
  assert len(notes)==len(matches)>=5,(name,notes,matches)
  script=re.sub(r'~([^~]+)~([^~]*)~',r'\1',source)
  assert '~' not in script or name=='Unreal Engine C++'
  units=[]
  for n,note in enumerate(notes):
   topic,lesson,err=note.split('|')
   good,bad=matches[n]
   fragments=re.split(r'~[^~]+~[^~]*~',source)
   before=''.join(v+(matches[k][0] if k<n else '') for k,v in enumerate(fragments[:n+1]))
   assert script[len(before):].startswith(good)
   units.append(dict(topic=topic,lesson=lesson,err=err,good=good,bad=bad,offset=len(before),line=before.count('\n')+1))
  rows.append(dict(name=name,loc=int(loc),tier=int(tier),file=file,goal=goal,extra=extra,command=command,script=script,units=units,files={}))
assert len(rows)==45
for i,v in enumerate(rows):print(i,v['name'],len(v['units']))
kit(1,'data/routes.csv','port,time\nHarbor,16:20\nBay,17:15\nHarbor,18:00')
kit(1,'report.py','''import csv
with open("data/routes.csv", newline="") as f:
    for row in csv.DictReader(f):
        print(row["port"], row["time"])''')
kit(2,'route.txt','12:00 Harbor')
kit(3,'morning.csv','id\\nA\\nB\\n""\\nC'.replace('\\n','\n'))
kit(3,'evening.csv','id\n B \nD')
kit(3,'test_manifest.py','''from manifest import load
def test_id_cleanup(tmp_path):
    path = tmp_path / "entries.csv"
    path.write_text('id\\nA\\n A \\n""\\nB\\n')
    assert load([path]) == ['A', 'B']''')
kit(4,'client.jsx','''import React, {useState} from 'react'
import {createRoot} from 'react-dom/client'
function Tickets(){
 const [status,setStatus]=useState('')
 async function book(e){
  e.preventDefault()
  const form=new FormData(e.currentTarget)
  setStatus('Saving…')
  try{
   const res=await fetch('/book',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:form.get('code'),party:Number(form.get('party'))})})
   const data=await res.json()
   setStatus(res.ok ? data.code+' has '+data.party+' confirmed seats' : 'Check the form and try again')
  }catch{setStatus('Start the API and retry')}
 }
 return <form onSubmit={book}><label>Booking <input name="code" required/></label><label>Party <input type="number" min="1" name="party" required/></label><button>Book</button><p role="status">{status}</p></form>
}
createRoot(document.getElementById('root')).render(<Tickets/>)''')
kit(4,'vite.config.mjs',"""import {defineConfig} from 'vite'
export default defineConfig({server:{proxy:{'/book':'http://127.0.0.1:8000'}}})""")
kit(4,'test_api.py',"""from fastapi.testclient import TestClient
from api import app
def test_repeat(tmp_path,monkeypatch):
    monkeypatch.chdir(tmp_path)
    with TestClient(app) as client:
        for n in [3,5]:
            assert client.post('/book',json={'code':'sun','party':n}).json()['party']==3
        assert client.post('/book',json={'code':'bad','party':0}).status_code==422""")
kit(5,'race.sql',"""BEGIN;
WITH won AS (
 UPDATE route SET seats=seats-1 WHERE id=1 AND seats>0 RETURNING id
)
INSERT INTO ticket(route_id) SELECT id FROM won RETURNING id;
COMMIT;
SELECT * FROM route;
SELECT * FROM ticket;""")
kit(5,'rehearse.sql',"""BEGIN;
ALTER TABLE ticket ADD COLUMN created_at timestamptz DEFAULT now();
SELECT id, created_at FROM ticket;
ROLLBACK;""")
kit(11,'boat.py',"""import bpy
# Run in a fresh Blender scene. Only export the newly created blocks.
parts=[]
for loc,size,tint in [((0,0,0),(2,1,.44),(.05,.68,.6,1)),((0,0,.46),(1.4,.8,.54),(.9,.9,1,1))]:
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc)
    item=bpy.context.object
    item.scale=size
    mat=bpy.data.materials.new("Harbor")
    mat.diffuse_color=tint
    item.data.materials.append(mat)
    parts.append(item)
bpy.ops.object.select_all(action='DESELECT')
for item in parts:item.select_set(True)
bpy.ops.export_scene.gltf(filepath=bpy.path.abspath("//ferry.glb"),use_selection=True,export_format='GLB')""")
kit(11,'load-boat.mjs',"""import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
export async function replaceBoat(parent) {
 const {scene}=await new GLTFLoader().loadAsync('/ferry.glb')
 parent.material.visible=false
 parent.add(scene)
}""")
kit(12,'gate.py',rows[0]['script'])
kit(12,'test_gate.py','''from gate import can_board
def test_gate():
    assert can_board(5,3,8)
    assert not can_board(5,4,8)
    assert not can_board(1,0,8)''')
kit(12,'Dockerfile',"""FROM python:3.12-slim
WORKDIR /demo
COPY gate.py test_gate.py ./
RUN python -m pip install --no-cache-dir pytest && python -m pytest -q
CMD ["python", "gate.py"]""")
rows[12]['file']='.github/workflows/workflow.yml'
for i,deps in {3:'pytest',4:'fastapi pydantic uvicorn pytest httpx',7:'matplotlib',8:'pandas',9:'numpy pvlib==0.13.0',10:'numpy scikit-learn',14:'django',15:'flask',16:'fastapi uvicorn',17:'torch',18:'tensorflow',19:'matplotlib',20:'plotly',21:'pytest',12:'pytest'}.items():
 kit(i,'requirements.txt','\n'.join(deps.split()))
for i,deps in {4:'react react-dom vite',11:'three vite',22:'next react react-dom',23:'express',24:'vue vite @vitejs/plugin-vue',25:'d3 vite'}.items():
 versions={'vite':'^6.4.0','@vitejs/plugin-vue':'^5.2.4','three':'^0.187.0','next':'^16.0.0','react':'^19.2.0','react-dom':'^19.2.0','vue':'^3.5.0','express':'^5.1.0','d3':'^7.9.0'}
 kit(i,'package.json',json.dumps(dict(private=True,type='module',scripts={'dev':'next dev -H 127.0.0.1' if i==22 else 'node server.mjs' if i==23 else 'vite --host 127.0.0.1'}, dependencies={d:versions[d] for d in deps.split()}),indent=2))
 if i in [4,11,24,25]:
  entry={4:'client.jsx',11:'ferry.mjs',24:'main.mjs',25:'bars.mjs'}[i]
  kit(i,'index.html',f'<!doctype html><html lang="en"><title>Harbor</title><div id="root"></div><script type="module" src="/{entry}"></script></html>')
  if i!=4:rows[i]['command']='npm run dev'
kit(22,'app/layout.jsx','export default function Root({children}) { return <html lang="en"><body>{children}</body></html> }')
kit(24,'main.mjs',"import {createApp} from 'vue'\nimport App from './src/App.vue'\ncreateApp(App).mount('#root')")
kit(24,'vite.config.mjs',"import {defineConfig} from 'vite'\nimport vue from '@vitejs/plugin-vue'\nexport default defineConfig({plugins:[vue()]})")
kit(27,'trip.json','{"Port":"Bay","Aboard":5}')
for i in range(27,31):
 web=i==28
 kit(i,'Harbor.csproj','<Project Sdk="Microsoft.NET.Sdk'+('.Web' if web else '')+'"><PropertyGroup><OutputType>Exe</OutputType><TargetFramework>net8.0</TargetFramework><ImplicitUsings>enable</ImplicitUsings><Nullable>enable</Nullable></PropertyGroup>'+('<ItemGroup><PackageReference Include="Microsoft.EntityFrameworkCore.Sqlite" Version="8.0.*"/></ItemGroup>' if i==30 else '')+'</Project>')
for i in (31,33,34):
 extra={31:'<parent><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-parent</artifactId><version>3.5.7</version></parent>',33:'',34:''}[i]
 deps={31:[('org.springframework.boot','spring-boot-starter-web','3.5.7')],33:[('org.junit.jupiter','junit-jupiter','5.11.4')],34:[('org.hibernate.orm','hibernate-core','6.6.16.Final'),('com.h2database','h2','2.3.232')]}[i]
 dep=''.join(f'<dependency><groupId>{g}</groupId><artifactId>{a}</artifactId><version>{v}</version></dependency>' for g,a,v in deps)
 plug='<plugin><groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId></plugin>' if i==31 else ''
 kit(i,'pom.xml',f"""<project xmlns="http://maven.apache.org/POM/4.0.0"><modelVersion>4.0.0</modelVersion>{extra}
<groupId>port</groupId><artifactId>harbor</artifactId><version>1.0</version>
<properties><java.version>17</java.version><maven.compiler.source>17</maven.compiler.source><maven.compiler.target>17</maven.compiler.target></properties>
<dependencies>{dep}</dependencies>
<build><plugins>{plug}<plugin><groupId>org.apache.maven.plugins</groupId><artifactId>maven-surefire-plugin</artifactId><version>3.5.2</version></plugin></plugins></build></project>""")
kit(32,'src/test/java/GateTest.java','''import org.junit.Test;
import static org.junit.Assert.assertTrue;
public class GateTest { @Test public void exactFit() { assertTrue(5+3<=8); } }''')
tips={1:'Use Linux or macOS with Python 3 and venv. Run in a disposable project directory.',2:'Use a fresh disposable directory with Git installed and a local author identity. Only run this once per fresh copy.',4:'Start the Python API. In another terminal run npm install and npm run dev. Submit the same code twice with different counts. The first count should survive. Run python -m pytest for a local check.',5:'Use a fresh practice PostgreSQL database. After booking.sql, reset it with TRUNCATE ticket and UPDATE route SET seats=1. Run race.sql in two sessions. Expect one ticket. Try rehearse.sql to practice rollback.',11:'Save a fresh Blender project before running boat.py. Copy ferry.glb to public and add import {replaceBoat} from "./load-boat.mjs" to ferry.mjs. Call replaceBoat(boat) after the mesh is created.',12:'Run python -m pytest first. With Docker installed run docker build -t harbor:v1 . and docker run --rm harbor:v1. Build a revised v2 from another copy. To roll back the demo, run the original v1 again. The workflow is included for inspection and local use in a practice repository.',14:'Open /departures/?port=Bay on the local development server.',15:'Visit /seats?aboard=3 on the local server.',16:'Use the service at /docs to submit a positive and a zero party.',23:'Send a POST with application/json to /book using a local client and body {"party":3}.',28:'Visit /free/3 on the local HTTP port printed on startup.',31:'Visit /seats?aboard=2 locally.',40:'Run the compiled executable after building.',41:'Run java -jar ferry.jar after building.'}
for i,t in enumerate(rows):
 setup=[]
 if 'requirements.txt' in t['files']:setup+=['Use an appropriate local Python environment and python -m pip install -r requirements.txt.']
 if 'package.json' in t['files']:setup+=['Use Node.js 22.12 or later and run npm install.']
 if i in [27,28,29,30]:setup+=['Use the .NET 8 SDK.']
 if i in [31,32,33,34]:setup+=['Use JDK 17 and Maven.']
 if i in [35,36,38]:setup+=['Run ./lesson after building on Unix.']
 t['setup']=' '.join(setup+[tips.get(i,'')])
 guide=f"# {t['name']}\n\n{t['goal']}\n\n{t['setup']}\n\n`{t['command']}`\n\n## Change one thing at a time\n\n"
 for n,u in enumerate(t['units'],1):guide+=f"{n}. **{u['topic']}** · Line {u['line']}  \n   {u['lesson']} Try substituting `{u['bad']}`. {u['err']}\n\n"
 guide+='## Independent task\n\n'+t['extra']
 kit(i,'README.md',guide)
Path('kits.json').write_text(json.dumps(rows,ensure_ascii=False),'utf8')
with zipfile.ZipFile('../outputs/ByteQuest-Project-Kits.zip','w',zipfile.ZIP_DEFLATED) as z:
 for i,t in enumerate(rows):
  folder=f'{i+1:02}-'+re.sub(r'[^a-z0-9]+','-',t['name'].lower()).strip('-')+'/'
  for k,v in {**t['files'],t['file']:t['script']}.items():z.writestr(folder+k,v)
print(sum(len(r['units']) for r in rows),'repairs')

