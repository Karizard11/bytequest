"""Export editable practice programs and course solutions. Run tools-export.cjs first."""
from pathlib import Path
import json, zipfile, textwrap, re, io, contextlib, os, subprocess
os.environ.update(OMP_NUM_THREADS='1',OPENBLAS_NUM_THREADS='1')
read=lambda f:json.loads(Path(f).read_text('utf-8-sig'))
base=Path('../outputs/ByteQuest-Practice.zip')
files={}
def emit(name,code):
 assert name not in files
 files[name]=code.strip()+'\n'
def comment(prefix,text):
 return '\n'.join(prefix+' '+line for line in textwrap.wrap(text,80))
def key(n,t):
 return f'{n:02}-'+re.sub(r'[^a-z0-9]+','-',t.lower()).strip('-')
def verify(code,language):
 if language=='py':
  with contextlib.redirect_stdout(io.StringIO()) as capture:exec(code,{})
  return capture.getvalue().splitlines()
 if language=='js':return subprocess.check_output(['node','-'],input=code,text=True,creationflags=getattr(subprocess,'CREATE_NO_WINDOW',0)).splitlines()
for c in read('obj7.json'):
 lang=c['id'][3:]
 py=lang=='py'
 js=lang=='js'
 cpp=lang=='cpp'
 java=lang=='java'
 entry={'py':'lesson.py','js':'lesson.js','cpp':'lesson.cpp','cs':'Program.cs','java':'Main.java'}[lang]
 for i,l in enumerate(c['lessons'],1):
  folder='Object design/'+key(i,l['title'])+'/'
  expected=[]; lines=[]
  for expr,want,*more in l['test']['probes']:
   if more:
    init=more[0]
    if not js:init=init.replace('const ',l['poly']['name']+' ')
    if cpp:init=init.replace('new ','')
    lines.extend(init.splitlines())
   output=('std::cout << '+expr+' << "\\n";' if cpp else ('print' if py else 'console.log' if js else 'System.out.println' if java else 'Console.WriteLine')+'('+expr+')'+('' if py else ';'))
   lines.append(output+'  '+('#' if py else '//')+' expected '+str(want))
   expected.append(str(want))
  body='\n'.join(lines)
  if not py and not js:
   if cpp:body='int main() {\n'+textwrap.indent(body,'  ')+'\n}'
   else:body=('class Main {\n  public static void main(String[] args) {' if java else 'class Program {\n  public static void Main() {')+'\n'+textwrap.indent(body,'    ')+'\n  }\n}'
  heading=comment('#' if py else '//',l['why']+' '+l['goal'])
  code=heading+'\n\n'+l['answer']+'\n\n'+body
  if py or js:assert verify(code,lang)==expected,(lang,i)
  emit(folder+entry,code)
print('150 object programs prepared',flush=True)
for tag,name in [('science','Scientific Python'),('ml','Machine Learning'),('solar','Solar Energy')]:
 rows=[r for r in read('science/lessons.json') if r['tag']==tag]
 for i,r in enumerate(rows,1):
  header=comment('#',r['why'])+'\n'+comment('#',r['goal'])+'\n'
  tests='\n\nfor x, expected in '+repr(list(zip(r['inputs'],r['values'])))+':\n    result = solve(x)\n    print(x, "->", result)\n    assert result == expected, (x, result, expected)\n'
  label=name+'/'+key(i,r['title'])+'.py'
  emit('Try/'+label,header+'\n'+r['example']+'\n\nprint("Example", sample('+repr(r['inputs'][0])+'))\n\n'+r['start']+tests)
  code=header+'\n'+r['answer']+tests
  verify(code,'py')
  emit('Solutions/'+label,code)
 print('Verified',name,len(rows),flush=True)
emit('JavaScript Libraries/package.json',json.dumps({'private':True,'type':'module','dependencies':{k:read('package-lock.json')['packages']['node_modules/'+k]['version'] for k in ('lodash','d3-array')}},indent=2))
combined=''
for i,r in enumerate(read('tools-course.json'),1):
 intro=comment('//',r['why']+' '+r['goal'])+'\n'+("import _ from 'lodash'" if i<=15 else "import * as d3 from 'd3-array'")+"\nimport { deepStrictEqual } from 'node:assert'\n"
 code='function solve(xs) {\n  return '+r['answer']+';\n}\n'
 tests='\nfor (const [xs, expected] of '+json.dumps(list(zip(r['inputs'],r['values'])))+') {\n  const actual = solve(xs);\n  console.log(xs, "->", actual);\n  deepStrictEqual(actual, expected);\n}\n'
 combined+='\n{\n'+code+tests+'}\n'
 emit('JavaScript Libraries/'+key(i,r['title'])+'.mjs',intro+'\n'+code+tests)
subprocess.run(['node','--input-type=module','-'],input="import _ from 'lodash';import * as d3 from 'd3-array';import { deepStrictEqual } from 'node:assert';\n"+combined,text=True,stdout=subprocess.DEVNULL,check=True,creationflags=getattr(subprocess,'CREATE_NO_WINDOW',0))
print('Verified 30 JavaScript programs',flush=True)
emit('Start here.md',"""# ByteQuest practice files

These files are optional. Everything in the game runs offline with its own libraries. Use this pack to try your ideas in a full development environment. Work on a copy and run one lesson at a time.

## Python

1. Start with Try → Scientific Python → 01-arrays-versus-lists.py. Predict what the sample will print. Run the file. The first check should fail because solve is empty.
2. Replace pass with a return statement. The first input is [2, 4, 8, 10]. You want [6, 12, 24, 30]. Repeating the list three times would give twelve entries. Convert the list to an array before multiplying.
3. Compare your result with Solutions. Invent a new input, work out the expected return by hand and add your case to the list of pairs. A failed assertion shows the input, actual result and expected result.

Use Python 3 with NumPy, pandas, SciPy, scikit-learn and pvlib installed. You can use a fresh virtual environment and run python -m pip install -r requirements.txt from this directory. Initial setup requires internet access. The data is synthetic. Small rounding differences can occur across platforms.

## Object design

Open one numbered directory. Read the same design in two languages. Locate the constructor, the field it writes and the method that reads or changes it. Cover the expected comments and trace the calls on paper, especially when an object is reused.

Each file is independent. With the corresponding toolchain installed, run python lesson.py, node lesson.js, or javac Main.java followed by java Main. Compile C++ with a C++17 compiler. For C#, replace Program.cs in a fresh console project and run dotnet run. Compare each printed line with the adjacent comment.

## JavaScript Libraries

Use a current Node.js installation. Run npm install in the JavaScript Libraries directory once. Run a single file with node followed by its filename. Try writing a version without the library, then check it against the same cases.
""")
emit('requirements.txt','numpy==2.2.5\npandas==2.3.1\nscipy==1.14.1\nscikit-learn==1.7.0\npvlib==0.13.0')
with zipfile.ZipFile(base,'w',compression=zipfile.ZIP_DEFLATED) as z:
 for name,code in files.items():z.writestr(name,code)
print(len(files),'files')

