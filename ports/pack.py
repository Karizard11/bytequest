"""Package the self-contained game on Linux. Keep Mac symlinks on a POSIX filesystem."""
from pathlib import Path
import sys, subprocess, json, plistlib, os, shutil, hashlib
here=Path(__file__).resolve().parent
out=here.parent.parent/'outputs'
release=out/'ByteQuest-13'
release.mkdir(exist_ok=True)
page=here/'ByteQuest.html'
labs=here.parent/'UE/Content/UI/labs'
def launch_page(folder,relative):
 html=page.read_text('utf-8')
 assert html.count("window.QUEST_LABS='../UE/Content/UI/labs/';")==1
 (folder/page.name).write_text(html.replace("window.QUEST_LABS='../UE/Content/UI/labs/';","window.QUEST_LABS='"+relative+"';"),encoding='utf8',newline='')
target=sys.argv[1]
staging=Path(sys.argv[2]).resolve()/target
staging.mkdir(parents=True,exist_ok=False)
hashes={'linux-x64':'12d485d751fd7b301898d7186704f8826e639d9d246be12edc7f3bb0090e768d','darwin-arm64':'6ccded869a1211225ae94258a0988429fe02aedbdafd979e09fb91c9445a01b3'}
z=here/(target+'.zip')
if hashlib.sha256(z.read_bytes()).hexdigest()!=hashes[target]:raise ValueError('Wrong Electron archive. Use 45.7.0')
def run(*args,cwd=staging):
 subprocess.run(args,cwd=cwd,check=True)
def install(resources):
 (resources/'default_app.asar').unlink()
 folder=resources/'app'
 folder.mkdir()
 for f in ('desktop.cjs','icon.png'):shutil.copyfile(here/f,folder/f)
 launch_page(folder,'labs/')
 shutil.copytree(labs,folder/'labs')
 (folder/'package.json').write_text(json.dumps(dict(name='bytequest',productName='ByteQuest',main='desktop.cjs',version='13.0.0')))
 return folder
def docs(folder):
 for doc in ['Curriculum review.csv','Specialisation projects.csv','Optional workshops.csv','Advanced projects.csv','Capstone directory.csv','Lesson directory.csv','Course coverage.csv']:
  if (release/doc).exists():shutil.copyfile(release/doc,folder/doc)
 if (release/'Read me.md').exists():shutil.copyfile(release/'Read me.md',folder/'Read me.md')
 shutil.copyfile(out/'ByteQuest-10.0.6-Curriculum-Review.html',folder/'Previous curriculum audit.html')
 shutil.copyfile(out/'ByteQuest-10.md',folder/'Sunrise Bay.md')
 shutil.copyfile(out/'ByteQuest-Sailing.md',folder/'Sailing guide.md')
 shutil.copyfile(out/'ByteQuest-Course-Capstones.md',folder/'Course capstones.md')
 shutil.copyfile(out/'ByteQuest-Capstones.md',folder/'Capstones.md')
 shutil.copyfile(out/'ByteQuest-Signal-Lab.md',folder/'Signal Lab.md')
 shutil.copyfile(here/'Start Here.txt',folder/'Start Here.txt')
 shutil.copyfile(out/'ByteQuest-course-guide.md',folder/'Course guide.md')
 shutil.copyfile(out/'ByteQuest-AI.md',folder/'AI workshop.md')
 shutil.copyfile(out/'ByteQuest-AI-Research.md',folder/'AI research.md')
 shutil.copyfile(out/'ByteQuest-Field-Guide.md',folder/'Field guide.md')
if target=='linux-x64':
 folder=staging/'ByteQuest'
 folder.mkdir()
 run('unzip','-q',z,cwd=folder)
 (folder/'electron').rename(folder/'ByteQuest')
 app=install(folder/'resources')
 docs(folder)
 launch_page(folder,'resources/app/labs/')
 run('file',folder/'ByteQuest')
 run('tar','-czf',release/'ByteQuest-Linux-x64.tar.gz','ByteQuest')
else:
 folder=staging/'ByteQuest for Mac'
 folder.mkdir()
 run('unzip','-q',z,cwd=folder)
 root=folder/'ByteQuest.app'
 (folder/'Electron.app').rename(root)
 contents=root/'Contents'
 install(contents/'Resources')
 shutil.copyfile(here/'icon.icns',contents/'Resources'/'electron.icns')
 def rename(bundle):
  info=bundle/'Contents'/'Info.plist'
  config=plistlib.loads(info.read_bytes())
  old=config.get('CFBundleExecutable',bundle.stem)
  new=old.replace('Electron','ByteQuest')
  (info.parent/'MacOS'/old).rename(info.parent/'MacOS'/new)
  config.update(CFBundleExecutable=new,CFBundleDisplayName=new,CFBundleName=new,
    CFBundleShortVersionString='13.0.0',CFBundleVersion='13.0.0',
    CFBundleIdentifier=config['CFBundleIdentifier'].replace('com.github.Electron','games.bytequest.academy'))
  config.pop('ElectronAsarIntegrity',None)
  if '(' in new:config['CFBundleIdentifier']+='.'+new.split('(')[1][:-1].lower()
  if bundle==root:config.update(LSApplicationCategoryType='public.app-category.education')
  for k in list(config):
   if k.startswith('NS') and k.endswith('UsageDescription'):config.pop(k)
  info.write_bytes(plistlib.dumps(config))
  if bundle!=root:bundle.rename(bundle.with_name(new+'.app'))
 rename(root)
 for helper in list((contents/'Frameworks').glob('Electron Helper*.app')):rename(helper)
 docs(folder)
 launch_page(folder,'ByteQuest.app/Contents/Resources/app/labs/')
 run('file',contents/'MacOS'/'ByteQuest')
 signer=os.getenv('RCODESIGN',str(here/'rcodesign'))
 run(signer,'sign','--timestamp-url','none',root)
 from verify_mac import check
 check(root)
 run('zip','-qry',staging/'ByteQuest-Mac-Apple-Silicon.zip',folder.name)
 shutil.copyfile(staging/'ByteQuest-Mac-Apple-Silicon.zip',release/'ByteQuest-Mac-Apple-Silicon.zip')
print('Built',target,flush=True)


