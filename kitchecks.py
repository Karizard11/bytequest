from pathlib import Path
import json,subprocess as sp,sys,os,ast,tempfile
from xml.etree import ElementTree
root=Path('tests8').resolve(); root.mkdir(exist_ok=True)
rows=json.loads(Path('kits.json').read_text('utf-8'))
env=dict(os.environ,MPLBACKEND='Agg',MPLCONFIGDIR=str(root/'mpl'),OMP_NUM_THREADS='1')
for i,k in enumerate(rows):
 p=root/str(i);p.mkdir(exist_ok=True)
 for f,v in {**k['files'],k['file']:k['script']}.items():
  f=p/f;f.parent.mkdir(parents=True,exist_ok=True);f.write_bytes(v.encode('utf-8'))
  if f.suffix=='.py':ast.parse(v)
  if f.suffix=='.mjs':sp.run(['node','--check',str(f)],check=True)
  if f.suffix in ('.xml','.csproj'):ElementTree.parse(f)
 for u in k['units']:
  assert k['script'][u['offset']:].startswith(u['good'])
 def run(*args):
  r=sp.run(list(args),cwd=p,env=env,stdout=sp.PIPE,stderr=sp.STDOUT,timeout=90)
  print(i,r.returncode,r.stdout.decode('utf8','replace')[-230:],flush=True)
  assert r.returncode==0
 if i in [0,3,7,8,9,10,15,16]:run(sys.executable,k['file'])
 if i==4:run(sys.executable,'-c','from test_api import test_repeat; import os;test_repeat(".",os)')
 if i==13:run('node',k['file'])
print('Verified structure, syntax and local programs')

