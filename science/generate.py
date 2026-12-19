# Compile trusted course examples, never player submissions.
from pathlib import Path
import json,math,copy,os
os.environ['OMP_NUM_THREADS']='1'
os.environ['OPENBLAS_NUM_THREADS']='1'
p=Path(__file__).parent
pool={
'a':[[2,4,8,10],[3,7,9,13],[0,1,2,3],[1,3,2,6]],
'b':[[4,1,7,2,6],[2,9,4],[1,1,3,0,5],[6,3,2,8]],
'c':[[4,2,4,2],[3,5,5,5],[7,7,9,10],[4,3,4,6]],
'n':[2,4,1,3,5],
'f':[1,2,0,3,4],
'g':[800,500,0,1000,250],
'h':[20,45,5,60,30],
't':[35,15,25,50,0],
'k':[2,4,1,3],
'y':[[2,4,6,8,10,12],[1,2,3,4,5,6],[2,2,4,4,6,6],[3,6,9,12,15,18]],
'z':[[0,0,1,1],[1,0,1,1],[1,0,0,1],[0,1,0,0],[1,1,1,1]],
}
def plain(x):
 if hasattr(x,'tolist'):return plain(x.tolist())
 if isinstance(x,(list,tuple)):return list(map(plain,x))
 if isinstance(x,dict):return {str(k):plain(v) for k,v in x.items()}
 return x
items=[]
for line in (p/'curriculum.txt').read_text('utf-8-sig').splitlines():
 if not line:continue
 if line.startswith('#'):tag=line[1:];continue
 if line.startswith('>'):group=line[1:];continue
 if line.startswith('!'):pre=line[1:].replace('\\n','\n');continue
 if line.startswith('$'):name,vals=line[1:].split(' ',1);pool[name]=json.loads(vals);continue
 try:
  title,why,goal,src,key,tip=line.split('~')
  a=src.replace('\\n','\n').split('@')
  if len(a)==4:demo,answer=[a[0]+a[i]+a[3] for i in [1,2]]
  else:demo,answer=a
  def program(b,name):
   body=b[1:] if b.startswith(':') else 'return '+b
   return pre+'\n\ndef '+name+'(x):\n'+'\n'.join('    '+s for s in body.split('\n'))
  inputs=pool[key] if key in pool else json.loads(key)
  sample=program(demo,'sample')
  solution=program(answer,'solve')
  ns={}
  exec(sample+'\n'+solution,ns)
  outputs=[plain(ns['sample'](copy.deepcopy(x))) for x in inputs]
  wants=[plain(ns['solve'](copy.deepcopy(x))) for x in inputs]
  if len(set(map(str,outputs)))<2 or wants==outputs or len(set(map(str,wants)))<2:print('CHECK',title,outputs,wants)
  items.append(dict(group=group,tag=tag,title=title,why=why,goal=goal,example=sample,answer=solution,start=program(':# '+goal+'\npass','solve'),inputs=inputs,samples=outputs,values=wants,shown=list(map(str,outputs)),tip=tip))
 except Exception as exc:print(line);raise
(p/'lessons.json').write_text(json.dumps(items,ensure_ascii=True,allow_nan=False))
print(len(items),'Python lessons')

