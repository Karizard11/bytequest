"""Run the 230 offline lesson examples and answers through CPython and a host C++ compiler."""
from pathlib import Path
import os, subprocess, io, contextlib, json, re
folder=Path('station-build').resolve()
folder.mkdir(exist_ok=True)
source=['#include <iostream>']
main=[]
expected=[]
count=0
for device,items in json.loads(Path('devices.json').read_text('utf-8')).items():
 for i,l in enumerate(items):
  label=device+str(i)
  sample=l[3]
  normal,trial=[re.sub(r'@([^@]*)@([^@]*)@',lambda m:m.group(n),sample) for n in [1,2]]
  rule=l[10]['expr']
  if l[11]['lang']=='Python':
   for code,goal in [(normal,l[4][0]),(trial,l[6]['output'])]:
    out=io.StringIO()
    with contextlib.redirect_stdout(out):exec(code,{})
    assert out.getvalue().strip()==goal,(label,out.getvalue(),goal)
    count+=1
   scope={}
   exec(l[9],scope)
   for args,want in l[10]['rows']:
    actual=scope[rule](*args)
    assert type(actual)==type(want) and actual==want,(label,args,actual,want)
    count+=1
  else:
   for n,code in enumerate([normal,trial]):
    fn,printing=code.split('\n\n')
    source.append('namespace '+label+'case'+str(n)+' {\n'+fn+'\nvoid check(){'+printing+'}\n}')
    main.append(label+'case'+str(n)+'::check();')
   expected.extend([l[4][0],l[6]['output']])
   source.append('namespace '+label+' {\n'+l[9]+'\n}')
   for args,want in l[10]['rows']:
    main.append('std::cout << '+label+'::'+rule+'('+','.join(map(str,args))+') << "\\n";')
    expected.append(str(want))
print(count,'Python results verified')
source.append('int main(){\n'+'\n'.join(main)+'\n}')
(folder/'devices.cpp').write_text('\n'.join(source),'utf-8')
def run(args):
 return subprocess.check_output(args,cwd=folder,stderr=subprocess.STDOUT,text=True,creationflags=getattr(subprocess,'CREATE_NO_WINDOW',0))
if os.name=='nt':
 vc=Path(os.environ['ProgramFiles'])/'Microsoft Visual Studio/2022/Community/VC/Auxiliary/Build/vcvars64.bat'
 (folder/'env.cmd').write_text('@call "'+str(vc)+'" >nul && set')
 for line in run(['cmd.exe','/d','/c','env.cmd']).splitlines():
  k,_,v=line.partition('=')
  if k and k.upper() in ('INCLUDE','LIB','LIBPATH','PATH'):os.environ[k]=v
 cmd=['cl.exe','/nologo','/EHsc','/std:c++17','devices.cpp']
 exe='devices.exe'
else:
 cmd=['c++','-std=c++17','devices.cpp','-o','devices']
 exe='devices'
try:run(cmd)
except subprocess.CalledProcessError as err:
 print(err.output[:2000])
 raise
assert run([str(folder/exe)]).splitlines()==expected
print(len(expected),'C++ results verified')

