"""Compile the course paths. The snapshots are kept separate from players' saves."""
import json, pathlib, re
P=pathlib.Path
tracks=json.loads(P('review25/tracks.json').read_text('utf8'))
def source(file):
 values={}
 for line in P(file).read_text('utf-8-sig').splitlines():
  if not line.strip():continue
  if line.startswith('@') and '^' not in line:
   name=line[1:].strip()
   assert name not in values,name
   values[name]=[]
   continue
  a=[]
  for cell in line.split('|'):
   pair=cell.strip().replace('¦','|').replace('↵','\n').rsplit('^',1)
   assert len(pair)==2 and all(pair),(name,cell)
   a.append(pair)
  values[name].append(a)
 return values
notes=source('concepts26.txt')
ops=source('ops26.txt')
extras=source('studio26.txt')
paths=[]
for i,t in enumerate(tracks):
 units=[];name=t['id']
 for j,u in enumerate(t['units']):
  core=i<49;studio=i>=55
  extra=studio and j>=t['current']
  spec=notes if core else extras if studio else ops
  code=spec[name][j-t['current'] if extra else j] if not studio or extra else []
  assert len(code)==(1 if extra else 0 if studio else 7 if not core else 3 if i==47 else 4),(i,j,name,len(code))
  rows=[];at=0
  for n,(kind,title,brief,ref) in enumerate(u['rows']):
   original=None
   if kind=='Existing':original=int(re.search(r'original (\d+)',ref)[1])-1
   if kind=='Studio anchor':original=j
   info=None
   if not studio and original==None and kind not in ['Trace','Recall','Build','Stress test','Checkpoint','Capstone']:
    info=code[at];at+=1
   if not studio and kind=='Stress test':info=code[-1]
   rows.append([title,kind,original,info])
  if not studio: assert at==len(code)-1,(name,j,at)
  units.append(dict(title=u['name'],edge=u['edge'],items=rows,extra=code if extra else None))
 paths.append(dict(i=i,id=name,name=t['name'],prior=t['prior'],goal=t['goal'],group=t['group'],units=units))
assert len(paths)==100
P('courses26.json').write_text(json.dumps(paths,ensure_ascii=False,separators=(',',':')),'utf8')
print('Compiled 100 paths and',sum(len(u['items']) for t in paths for u in t['units']),'lessons')

