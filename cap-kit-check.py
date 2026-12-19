
from pathlib import Path
import csv,zipfile,tempfile,subprocess,sys
with tempfile.TemporaryDirectory() as tmp:
 with zipfile.ZipFile('../outputs/ByteQuest-Capstones.zip') as z:
  assert not z.testzip()
  z.extractall(tmp)
 for program in sorted(Path(tmp).glob('*/Reference/project.*')):
  cmd={'.py':[sys.executable,'project.py'],'.cpp':['./project'],'.js':['node','project.js']}[program.suffix]
  for kind in ['Starter','Reference']:
   cwd=program.parent.parent/kind
   if program.suffix=='.cpp':subprocess.run(['g++','-std=c++17','-Wall','-Wextra','-pedantic','project.cpp','-o','project'],cwd=cwd,check=True,capture_output=True)
   p=subprocess.run(cmd,cwd=cwd,capture_output=True,text=True)
   assert (p.returncode==0)==(kind=='Reference'),(program,p.stderr)
   if kind=='Starter':continue
   print(program.parent.parent.name,p.stdout.strip(),flush=True)
   subprocess.run([sys.executable,'batch.py','events.csv','report.csv'],cwd=cwd,check=True,capture_output=True)
   results=list(csv.DictReader((cwd/'report.csv').read_text('utf-8-sig').splitlines()))
   assert len(results)>=8 and all(x['status']=='PASS' for x in results)
   if cwd.parent.name=='harvest':
    (cwd/'input.csv').write_text('raw,bias,age,previous,expected\n90,0,22,1,watch\nbad,row\n90,0,22,1,\n')
    trial=subprocess.run([sys.executable,'batch.py','input.csv','trial.csv'],cwd=cwd,capture_output=True)
    assert trial.returncode!=0
    assert [x['status'] for x in csv.DictReader((cwd/'trial.csv').read_text('utf-8-sig').splitlines())]==['MISMATCH','INVALID_ROW','PROCESSED']
   for row in list(csv.reader((cwd/'events.csv').read_text().splitlines()))[1:]:
    assert subprocess.check_output(cmd+row[:-1],cwd=cwd,text=True).strip()==row[-1],row

