from pathlib import Path
import json,sys,subprocess,zipfile,tempfile
with tempfile.TemporaryDirectory() as tmp:
 with zipfile.ZipFile('../outputs/ByteQuest-Course-Capstones.zip') as z:z.extractall(tmp)
 files=list(Path(tmp).glob('*/*/Reference/project.cs'))
 assert len(files)==6
 for file in files:
  tc=json.loads((file.parent/'acceptance.json').read_text('utf8'))
  program='public class Test {public static void Main(){\n'
  if 'probes' in tc:
   for expr,expected,setup in tc['probes']:
    program+=setup.replace('const ','var ')+f'\nif({expr}!={expected})throw new System.Exception();\n'
  else:
   for args,y in tc['rows']:
    program+=f"if(Project.{tc['expr']}({','.join(map(str,args))})!={y})throw new System.Exception();\n"
  (file.parent/'Test.cs').write_text(program+'}}')
  subprocess.run(['C:/Windows/Microsoft.NET/Framework64/v4.0.30319/csc.exe','/nologo','/out:check.exe','Test.cs','project.cs'],cwd=file.parent,check=True)
  subprocess.run([str(file.parent/'check.exe')],cwd=file.parent,check=True)
  print(file.parent.parent.name)

