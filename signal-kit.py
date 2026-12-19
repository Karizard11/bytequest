"""Export the authored lesson functions with offline self-checks and no hardware dependencies."""
import json, re, io, contextlib, subprocess, tempfile
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
library=json.loads(Path('devices.json').read_text('utf-8'))
names=['Raspberry Pi','Arduino','STM32','I2C','RS-485','Modbus','Network Plus']
root='ByteQuest Signal Kit/'
folder=Path('../outputs')
path=folder/'ByteQuest-Signal-Kit.zip'
intro="""# ByteQuest · Signal Kit

Each folder follows its course in the game. Find the file with the matching lesson number in Exercises. Run it once to see a worked example and the tests for your task. A fresh exercise intentionally fails. Replace the TODO in the named function and run it again. Read the first failed case, explain the expected value, and try another input. Compare your solution with the corresponding file in Answers.

## Run on your computer

Python exercises use Python 3. Open an Exercises folder in your terminal and run one file.

```sh
python3 01.py
```

On Windows use py -3 01.py if that is the name of your Python launcher.

Arduino and STM32 exercises are desktop C++ programs. On Linux or macOS, use an installed C++ compiler.

```sh
c++ -std=c++17 01.cpp -o lesson01
./lesson01
```

In a Visual Studio developer command prompt on Windows you can use these commands.

```bat
cl /EHsc /std:c++17 01.cpp
01.exe
```

Each example uses simulated inputs. The programs run locally and do not contact equipment, open network connections or install device software. Hardware-specific board support, GPIO drivers, clocks and peripherals are outside these exercises. Open Signal Lab in the game for the interactive diagrams.

## Microgrid replay

After Modbus lesson 50, extract the complete Microgrid folder. Run python3 exercise.py. Implement the three TODO functions and run the tests again. Use captures.json to inspect the raw bytes behind the readings. Try a damaged reply, a stale pack, a timeout and a mixed set of site readings. Compare your code with answer.py. The simulated snapshots come from the same model used by Signal Lab.

## Course folders

"""
def write_cpp(code,l):
 normal=re.sub(r'@([^@]*)@([^@]*)@',r'\1',l[3])
 fn,sample=normal.split('\n\n')
 test=['    '+sample,'    int failures = 0;']
 for n,(inputs,value) in enumerate(l[10]['rows']):
  call=l[10]['expr']+'('+', '.join(map(str,inputs))+')'
  test.extend([f'    int result{n} = {call};',f'    std::cout << "{call} expected {value}, got " << result{n} << "\\n";',f'    if (result{n} != {value}) ++failures;'])
 test+=['    if (failures == 0) std::cout << "All checks passed.\\n";','    return failures ? 1 : 0;']
 return '#include <iostream>\n\n'+fn+'\n\n'+code+'\n\nint main() {\n'+'\n'.join(test)+'\n}\n'
def write_py(code,l):
 normal=re.sub(r'@([^@]*)@([^@]*)@',r'\1',l[3])
 return normal+'\n\n\n'+code+'\n\n\ncases = '+repr(l[10]['rows'])+'''
failures = 0
for inputs, expected in cases:
    actual = '''+l[10]['expr']+'''(*inputs)
    check_passed = type(actual) is type(expected) and actual == expected
    print("OK" if check_passed else "Check", inputs, "expected", repr(expected), "got", repr(actual))
    failures += int(not check_passed)
if failures:
    raise SystemExit(1)
print("All checks passed.")
'''
with ZipFile(path,'w',ZIP_DEFLATED) as z:
 for number,(key,lessons) in enumerate(library.items()):
  directory=f'{number+1:02d} {names[number]}'
  intro+='- '+directory+' · '+lessons[-1][0]+'\n'
  outline=['# '+names[number],'']
  for i,l in enumerate(lessons,1):
   cpp=l[11]['lang']=='C++'
   ext='cpp' if cpp else 'py'
   name=f'{i:02d}.{ext}'
   outline.extend([f'{i}. [{l[0]}](Exercises/{name})','   '+l[1],''])
   prefix='// ' if cpp else '# '
   notes='\n'.join(prefix+s for s in [l[0],l[2].replace('|',' '),'Mission',l[7]])+'\n\n'
   starter=l[8].replace('\n  \n','\n  // TODO: replace this placeholder\n  return 0;\n') if cpp else l[8]+'return None  # TODO: replace this placeholder'
   for part,code in [('Exercises',starter),('Answers',l[9])]:
    packaged=notes+(write_cpp(code,l) if cpp else write_py(code,l))
    z.writestr(root+directory+'/'+part+'/'+name,packaged)
    if not cpp:
     with contextlib.redirect_stdout(io.StringIO()):
      try:exec(packaged,{})
      except SystemExit as e:assert e.code==1 and part=='Exercises'
      else:assert part=='Answers'
  z.writestr(root+directory+'/Contents.md','\n'.join(outline))
 answer=Path('grid-report.py').read_text('utf-8-sig')
 exercise=re.sub(r'    # BEGIN ANSWER.*?    # END ANSWER', '    return None',answer,flags=re.S)
 captures=subprocess.check_output(['node','microgrid-export.cjs']).decode('utf8')
 with tempfile.TemporaryDirectory() as tmp:
  for filename,content in [('captures.json',captures),('exercise.py',exercise),('answer.py',answer)]:
   z.writestr(root+'Microgrid/'+filename,content)
   (Path(tmp)/filename).write_text(content,'utf8')
  for filename,expected in [('exercise.py',1),('answer.py',0)]:
   check=subprocess.run([__import__('sys').executable,filename],cwd=tmp,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
   assert check.returncode==expected and not check.stderr,check
   if not expected:print(check.stdout.decode())
 z.writestr(root+'Start here.md',intro)
 z.write(folder/'ByteQuest-Signal-Lab.md',root+'Signal Lab.md')
with ZipFile(path) as z:
 assert len(z.namelist())==sum(map(len,library.values()))*2+len(library)+5 and z.testzip() is None
 out=Path('station-build')
 out.mkdir(exist_ok=True)
 checks=[]
 def combine(part):
  lines=['#include <iostream>']
  main=['int main(){','int failures = 0;']
  for i,name in enumerate(z.namelist()):
   if name.endswith('.cpp') and '/'+part+'/' in name:
    ns='program'+str(i)
    body=z.read(name).decode('utf-8').replace('#include <iostream>','').replace('int main()', 'int run()')
    lines+=['namespace '+ns+' {',body,'}']
    main+=['failures += '+ns+'::run();']
  (out/(part+'.cpp')).write_text('\n'.join(lines+main+['return failures == '+('60' if part=='Exercises' else '0')+' ? 0 : 1;','}']),'utf-8')
 combine('Exercises')
 combine('Answers')
 print('Archive verified. All Python starters fail and answers pass.')

