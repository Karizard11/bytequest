# Developer verification of shipped examples only. Player input never goes to these compilers.
from pathlib import Path
import json,subprocess,os
examples=json.loads(Path('programs.json').read_text('utf-8'))
base=Path('standalone').resolve()
base.mkdir(exist_ok=True)
vs=Path(os.environ['ProgramFiles'])/'Microsoft Visual Studio/2022/Community'
def run(cmd):
 r=subprocess.run(cmd,cwd=base,creationflags=subprocess.CREATE_NO_WINDOW,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)
 if r.returncode: raise RuntimeError(r.stdout[:2000])
 return r.stdout
(base/'env.cmd').write_text('@call "'+str(vs/'VC/Auxiliary/Build/vcvars64.bat')+'" >nul && set')
environment=run(['cmd.exe','/d','/c','env.cmd'])
for line in environment.splitlines():
 k,_,v=line.partition('=')
 if k and k.upper() in ('INCLUDE','LIB','LIBPATH','PATH'):os.environ[k]=v
for lang in ['Java','C#','C++']:
 items=[p for p in examples if p['lang']==lang]
 for j,p in enumerate(items):
  file={'C#':'Program.cs','Java':'Main.java','C++':'lesson.cpp'}[lang]
  (base/file).write_text(p['source'],encoding='utf-8')
  if lang=='Java':
   run(['javac',file])
   out=run(['java','-cp','.','Main'])
  elif lang=='C#':
   run([str(vs/'MSBuild/Current/Bin/Roslyn/csc.exe'),'/nologo',file])
   out=run([str(base/'Program.exe')])
  else:
   run(['cl.exe','/nologo','/EHsc','/std:c++17',file])
   out=run([str(base/'lesson.exe')])
  if out.strip()!=p['expected'].strip():raise AssertionError([p['id'],out,p['expected']])
 print(lang,len(items),'compiled and matched',flush=True)

