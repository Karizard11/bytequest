"""Independently verify project fixtures with the platform compilers.
Run python native13.py java or python3 native13.py cpp. Developer sources only."""
import subprocess,json,sys,tempfile
from pathlib import Path
lang=sys.argv[1]
assert lang in ['java','cpp']
java=lang=='java'
source=['public class Verify {' if java else '#include <vector>\n#include <iostream>']
calls=['public static void main(String[] args){' if java else 'int main(){']
expected=[]
count=0
for book in json.loads(Path('practice13.json').read_text(encoding='utf8')):
 if book['lang']!=lang:continue
 for entry in book['exercises']:
  name='s'+str(count)
  source.append(entry['head'].replace('solve',name)+'\n'+entry['body']+'\n}')
  for x,answer in zip(book['inputs'],entry['expect']):
   call=name+'('+('new int[]' if java else 'std::vector<int>')+'{'+','.join(map(str,x))+'})'
   calls.append('System.out.println('+call+');' if java else 'std::cout << '+call+' << "\\n";')
   expected.append(answer)
  count+=1
assert count>0
with tempfile.TemporaryDirectory() as d:
 file=Path(d)/('Verify.java' if java else 'verify.cpp')
 file.write_text('\n'.join(source+calls+['}}' if java else '}']),encoding='utf8')
 if java:
  subprocess.run(['javac',file.name],cwd=d,check=True)
  result=subprocess.check_output(['java','-cp','.','Verify'],cwd=d,timeout=20)
 else:
  subprocess.run(['g++','-std=c++17','-D_GLIBCXX_ASSERTIONS',file.name,'-o','verify'],cwd=d,check=True)
  result=subprocess.check_output(['./verify'],cwd=d,timeout=20)
 actual=list(map(int,result.splitlines()))
 assert actual==expected,[(i,a,e) for i,(a,e) in enumerate(zip(actual,expected)) if a!=e][:6]
 print(lang,count,'programs',len(expected),'native outputs agree')
