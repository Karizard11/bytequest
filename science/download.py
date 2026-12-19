from pathlib import Path
import json,hashlib,subprocess,concurrent.futures
here=Path(__file__).resolve().parent
lock=json.loads((here.parent/'node_modules'/'pyodide'/'pyodide-lock.json').read_bytes())
url='https://cdn.jsdelivr.net/pyodide/v0.28.3/full/'
wheels={}
def visit(n):
 if n in wheels:return
 row=lock['packages'][n];fn=row['file_name']
 wheels[n]=(url+fn,row['sha256'])
 for d in row['depends']: visit(d)
for n in ('scikit-learn','pandas','h5py','requests','tzdata'):visit(n)
pv=json.loads(subprocess.check_output(['curl','-fsSL','--retry','3','https://pypi.org/pypi/pvlib/0.13.0/json']))
w=next(x for x in pv['urls'] if x['filename'].endswith('.whl'))
wheels['pvlib']=(w['url'],w['digests']['sha256'])
def get(k):
 link,digest=wheels[k];p=here/link.split('/')[-1]
 if not p.exists() or hashlib.sha256(p.read_bytes()).hexdigest()!=digest:
  subprocess.run(['curl','-fsSL','--max-time','180','--retry','3',link,'-o',str(p)],check=True)
 if hashlib.sha256(p.read_bytes()).hexdigest()!=digest:raise Exception(k)
 print(k,p.stat().st_size,flush=True)
with concurrent.futures.ThreadPoolExecutor(5) as pool:list(pool.map(get,wheels))
(here/'manifest.json').write_text(json.dumps(wheels,indent=2))

