from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import os
import subprocess
# Release documents, Electron files, wheels and the Unreal project are added
# below with their own rules. Every other tracked file goes into the archive.
SEPARATE={'.gitignore','Read me.md','TypeScript-Notices.txt','Course coverage.csv','Lesson directory.csv',
 'Curriculum review.csv','Specialisation projects.csv','Optional workshops.csv','Advanced projects.csv',
 'Capstone directory.csv','AI workshop.md','Sunrise Bay.md','Sailing guide.md','Course capstones.md',
 'Capstones.md','Signal Lab.md','Course-guide.md','Field guide.md'}
def source_files():
 try:
  names=subprocess.run(['git','ls-files','-z'],capture_output=True,check=True).stdout.decode('utf-8').split('\0')
 except (OSError,subprocess.CalledProcessError):
  # An extracted archive has no Git history. Package what is on disk.
  names=[f.as_posix() for f in Path('.').rglob('*') if f.is_file() and f.parts[0] not in ('node_modules','.git','.venv','__pycache__')]
 return sorted(n for n in names if n and n not in SEPARATE and not n.startswith(('science/','UE/','ports/','node_modules/')))
p=Path(os.environ.get('BYTEQUEST_OUTPUT','../outputs'))/'ByteQuest-source.zip'
with ZipFile(p,'w',compression=ZIP_DEFLATED,compresslevel=6) as archive:
 for f in source_files()+['UE/ByteQuest.uproject']:
  archive.write(f, 'ByteQuest/'+f)
 for doc in ('Read me.md','Course coverage.csv','Lesson directory.csv','Curriculum review.csv','Specialisation projects.csv','Optional workshops.csv','Advanced projects.csv','Capstone directory.csv'):
  archive.write(p.parent/doc if (p.parent/doc).is_file() else doc,'ByteQuest/'+doc)
 for f in Path('science').iterdir():
  if f.suffix in ('.py','.js','.cjs','.txt','.json','.whl','.zip') and not f.name.startswith('demo'):
   archive.write(f,'ByteQuest/'+str(f))
 for name in ['Start Here.txt','desktop.cjs','stage10.py','pack.py','icon.png','icon.icns','icon.cjs','package.json','package-lock.json','transfercheck.py','linux-check.cjs','verify_mac.py']:
  archive.write('ports/'+name,'ByteQuest/ports/'+name)
 # Fresh checkouts have the guides under their archive names in the source tree.
 for suffix,doc in [('AI','AI workshop'),('10','Sunrise Bay'),('Sailing','Sailing guide'),
                    ('Course-Capstones','Course capstones'),('Capstones','Capstones'),
                    ('Signal-Lab','Signal Lab'),('course-guide','Course-guide'),('Field-Guide','Field guide')]:
  generated=p.parent/('ByteQuest-'+suffix+'.md')
  archive.write(generated if generated.is_file() else doc+'.md','ByteQuest/'+doc+'.md')
 archive.write('node_modules/typescript/ThirdPartyNoticeText.txt','ByteQuest/TypeScript-Notices.txt')
 for d in ('Source','Config','Content'):
  for f in (Path('UE')/d).rglob('*'):
   if f.is_file():archive.write(f, 'ByteQuest/'+str(f))
with ZipFile(p) as z:
 assert z.testzip() is None
 print(len(z.filelist), 'files', p.stat().st_size)



