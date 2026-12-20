
"""Validate published reference files from this trusted build only."""
import json
from pathlib import Path
import subprocess
import tempfile
import zipfile
import sys
import sqlite3
from collections import Counter

checks=Counter()
problems=[]
def run(cmd,cwd):
 proc=subprocess.run(cmd,cwd=cwd,capture_output=True,text=True,encoding='utf-8',errors='replace',timeout=60)
 if proc.returncode:
  problems.append((cwd.parent.name,proc.stderr[:340]))
 else:checks[Path(cmd[0]).stem]+=1

def validate(folder):
 tc=json.loads((folder/'acceptance.json').read_text('utf-8'))
 filename=next(folder.glob('project.*'),folder/'App.jsx')
 kind=filename.suffix
 if 'cpp' in sys.argv:
  if kind=='.cpp':
   program=filename.read_text('utf8')+'\nint main() {\n'
   if 'probes' in tc:
    for expr,expected,setup in tc['probes']:
     name=setup.split('new ')[1].split('(')[0]
     code=setup.replace('const ',name+' ').replace('new ','')
     program+=code+f'\nif({expr}!={expected})return 1;\n'
   else:
    for args,expected in tc['rows']:
     program+=f"if({tc['expr']}({','.join(map(str,args))})!={expected})return 1;\n"
   (folder/'test.cpp').write_text(program+'}\n')
   run(['g++','-Wall','-std=c++17','test.cpp','-o','check'],folder)
   if (folder/'check').exists():run(['./check'],folder)
  return
 if kind=='.py' and (folder/'check.py').exists():run([sys.executable,'-X','utf8','check.py'],folder)
 if kind=='.js' and (folder/'check.cjs').exists():run(['node','check.cjs'],folder)
 if kind=='.java':
  program='class Test { public static void main(String[] args){\n'
  if 'probes' in tc:
   for expr,expected,setup in tc['probes']:
    program+=setup.replace('const ','var ')+f'\nif({expr}!={expected})throw new AssertionError();\n'
  else:
   for args,expected in tc['rows']:
    program+=f"if(Project.{tc['expr']}({','.join(map(str,args))})!={expected})throw new AssertionError();\n"
  (folder/'Test.java').write_text(program+'}}\n')
  run(['javac','project.java','Test.java'],folder)
  run(['java','Test'],folder)
 if kind=='.ts':
  run(['node',str(Path('node_modules/typescript/bin/tsc').resolve()),'--strict','--skipLibCheck','--noEmit','--target','es2022','project.ts'],folder)
 if kind=='.sql':
  db=sqlite3.connect(':memory:')
  db.executescript((folder/'seed.sql').read_text())
  db.executescript(filename.read_text())
  if tc['mode']=='query':
   db.executescript((folder/'extra.sql').read_text())
   assert db.execute(filename.read_text()).fetchall()
  else:
   for test in tc['tests']:
    try:db.execute(test['sql'])
    except sqlite3.IntegrityError:assert 'reason' in test
    else:assert 'reason' not in test
  db.close()
  checks['sqlite']+=1
with tempfile.TemporaryDirectory(dir=None if 'cpp' in sys.argv else '.') as temp:
 with zipfile.ZipFile('../outputs/ByteQuest-Course-Capstones.zip') as z:
  assert not z.testzip()
  z.extractall(temp)
 dirs=list(Path(temp).glob('*/*/Reference'))
 assert len(dirs)==147 and len(list(Path(temp).glob('*/*/Starter')))==147
 for d in dirs:
  validate(d)
  if problems:
   print(problems,flush=True)
   break
print(checks,flush=True)
assert not problems

