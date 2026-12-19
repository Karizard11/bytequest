from pathlib import Path
import json
a=[]
for line in Path('ai-topics.txt').read_text('utf-8-sig').splitlines():
 if not line.strip():continue
 if line.startswith('@'):
  key,title,prior,desc,project=line[1:].split('|')
  a.append(dict(id=key,name=title,prior=prior,desc=desc,project=project,units=[]))
 else:
  title,x,y,z,prompt,good,bad,why=line.split('|')
  facts=[f.split('~') for f in [x,y,z]]
  assert all(len(f)==3 and all(f) for f in facts)
  a[-1]['units'].append(dict(title=title,facts=facts,prompt=prompt,good=good,bad=bad,why=why.rstrip('.')+'.'))
assert len(a)==10 and all(len(c['units'])==10 for c in a)
Path('ai-topics.json').write_text(json.dumps(a,ensure_ascii=False,separators=(',',':')),'utf8')
