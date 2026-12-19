"""Compile authored offline cases. Only local curriculum expressions are evaluated here."""
from pathlib import Path
import ast, json
def cpp(s):
 return s.replace(' and ',' && ').replace(' or ',' || ').replace('//','/')
def body(s):
 if ' if ' in s:
  value,pair=s.split(' if ',1)
  condition,alt=pair.split(' else ',1)
  return 'if ('+cpp(condition)+') {\n    return '+cpp(value)+';\n  }\n  '+body(alt)
 return 'return '+cpp(s)+';'
def solution(expr,params,values):
 if typed:expr=expr.replace('//','/')
 result=eval(expr,{'__builtins__':{},'min':min,'max':max,'abs':abs,'len':len,'int':int,'sum':sum,'str':str,'round':round,'sorted':sorted},dict(zip(params,values)))
 return int(result) if typed else result
def make(line):
 title,head,data,demo,rule,text,task=line.split('|')
 name,*params=head.split()
 rows=[ast.literal_eval('['+part+']') for part in data.split(';')]
 assert len(rows)>=3 and all(len(r)==len(params) for r in rows)
 demo=demo.strip();rule=rule.strip()
 sample=[solution(demo,params,r) for r in rows]
 expected=[solution(rule,params,r) for r in rows]
 assert len(set(map(repr,expected)))>=2 and expected!=sample
 a=rows[0]
 j=next(i for i,b in enumerate(rows) if sample[0]!=sample[i] and sum(x!=y for x,y in zip(a,b))==1)
 b=rows[j]
 values=', '.join(str(x) if x==y else '@'+str(x)+'@'+str(y)+'@' for x,y in zip(a,b))
 if typed:
  assert all(type(x)==int for x in sample+expected)
  def fn(label,expr):
   return 'int '+label+'('+', '.join('int '+p for p in params)+') {\n  '+(body(expr) if expr else '')+'\n}'
  call='std::cout << preview('+values+') << "\\n";'
 else:
  def fn(label,expr):
   return 'def '+label+'('+', '.join(params)+'):\n    '+('return '+expr if expr else '')
  call='print(preview('+values+'))'
 example=fn('preview',demo)+'\n\n'+call
 options=list(dict.fromkeys(map(str,[sample[0],sample[j],*expected,*sample,'No output','0','1'])))[:3]
 intro,note=text.split('. ',1)
 def show(i):return ', '.join(p+' = '+str(x) for p,x in zip(params,rows[i]))
 because='With '+show(0)+', the example returns '+str(sample[0])+'. '+note
 changed='With '+show(j)+', the example returns '+str(sample[j])+'. '+note
 contrast=next(i for i in range(len(rows)) if expected[i]!=sample[i])
 hint='Try '+show(contrast)+'. The example gives '+str(sample[contrast])+'. Your rule needs '+str(expected[contrast])+'. '+note
 tour='1|'+intro+'. / '+str(len(example.splitlines()))+'|The game supplies '+show(0)+'. / 2|'+note+' / '+str(len(example.splitlines()))+'|The output is '+str(sample[0])+'. Change one input and predict what happens.'
 assert len(tour.split(' / '))==4 and '@' not in text
 return [title,intro+'.',text.replace('. ','.|',1),example,options,because,dict(output=str(sample[j]),hint=changed),task,fn(name,''),fn(name,rule),dict(expr=name,rows=list(zip(rows,expected)),hint=hint),dict(lang='C++' if typed else 'Python',group=group,tour=tour,changed=changed,contrast=hint,samples=sample,bench=subject)]
records={}
for line in Path('devices.txt').read_text('utf-8-sig').splitlines():
 if not line.strip():continue
 if line.startswith('##'):
  subject=line[2:];typed=subject in ['arduino','stm32'];records[subject]=[]
 elif line.startswith('#'):group=line[1:]
 else:
  try:records[subject].append(make(line))
  except Exception as exc:raise ValueError(subject+' '+line) from exc
for subject,lessons in records.items():
 print(subject,len(lessons))
 assert len(lessons)==(50 if subject=='modbus' else 30) and len({l[0] for l in lessons})==len(lessons)
# Keep the project solution readable so the student can compare responsibilities.
records['modbus'][-1][9]='''def signed_power(word):
    if word >= 32768:
        return word - 65536
    return word

def snapshot(pv, pcs, grid, soc, age):
    if pv == 65535 or not 0 <= soc <= 1000 or not 0 <= age <= 15:
        return []
    load = pv + signed_power(pcs) + signed_power(grid)
    return [load, soc / 10]'''
Path('devices.json').write_text(json.dumps(records,ensure_ascii=False,separators=(',',':')),'utf-8')
