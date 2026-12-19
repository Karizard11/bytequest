"""Verify only the supplied object curriculum with JDK, Roslyn and MSVC."""
import subprocess,os,json,re
from pathlib import Path
base=Path('standalone').resolve()
base.mkdir(exist_ok=True)
vs=Path(os.environ['ProgramFiles'])/'Microsoft Visual Studio/2022/Community'
def run(cmd):
 r=subprocess.run(cmd,cwd=base,creationflags=subprocess.CREATE_NO_WINDOW,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)
 if r.returncode:raise RuntimeError(r.stdout[:1800])
 return r.stdout
(base/'env.cmd').write_text('@call "'+str(vs/'VC/Auxiliary/Build/vcvars64.bat')+'" >nul && set')
for line in run(['cmd.exe','/d','/c','env.cmd']).splitlines():
 k,_,v=line.partition('=')
 if k and k.upper() in ('INCLUDE','LIB','LIBPATH','PATH'):os.environ[k]=v
for course in json.loads(Path('obj7.json').read_text('utf-8')):
 lang=course['lessons'][0]['lang']
 if lang not in ['Java','C++','C#']:continue
 cpp=lang=='C++'
 java=lang=='Java'
 text='#include <iostream>\n' if cpp else 'public class ObjectTests {\n' if java else 'using System;\n'
 calls=[];expected=[]
 for i,l in enumerate(course['lessons']):
  for name in ['example','trial','answer']:
   ns='Case'+str(i)+name
   text+=('static class ' if java else 'namespace ')+ns+' {\n'
   code=l[name].replace('#include <iostream>\n','').replace('using System;\n','')
   if name=='answer':
    if not cpp:code+='\nclass Main {\npublic static void main(String[] args) {\n' if java else '\nclass Program {\npublic static void Main() {\n'
    else:code+='\nint main() {\n'
    for expr,want,*more in l['test']['probes']:
     if more:
      initial=more[0].replace('const ',l['poly']['name']+' ')
      if cpp: initial=initial.replace('new ','')
      code+=initial+'\n'
     code+=('std::cout << '+expr+' << "\\n";' if cpp else ('System.out.println' if java else 'Console.WriteLine')+'('+expr+');')+'\n'
     expected.append(str(want))
    code+='}' if cpp else '}}'
   else:expected.append(l['options'][0] if name=='example' else l['practice']['output'])
   if java:code=code.replace('class ','static class ')
   if lang=='C#':code=code.replace('static void Main','static void Main' if 'public static void Main' in code else 'public static void Main')
   if cpp:code=code.rstrip()[:-1]+'return 0;}'
   text+=code+'\n}\n'
   calls.append(ns+('::main();' if cpp else '.Main.main(null);' if java else '.Program.Main();'))
 text+=('int main(){' if cpp else 'public static void main(String[] args){' if java else 'class ObjectTests {public static void Main(){')+'\n'.join(calls)+('}' if cpp else '}}')
 file='ObjectTests.'+('cpp' if cpp else 'java' if java else 'cs')
 (base/file).write_text(text)
 if java:run(['javac',file]);output=run(['java','ObjectTests'])
 elif cpp:run(['cl.exe','/nologo','/EHsc','/std:c++17',file]);output=run([str(base/'ObjectTests.exe')])
 else:run([str(vs/'MSBuild/Current/Bin/Roslyn/csc.exe'),'/nologo','/main:ObjectTests',file]);output=run([str(base/'ObjectTests.exe')])
 assert output.splitlines()==expected
 print(lang,'90 examples and solutions,',len(expected),'outputs matched',flush=True)
