"""Run our authored lesson cases in native tools, grouping snippets in isolated blocks."""
import json, subprocess, tempfile
from pathlib import Path
cases=json.loads(Path('language-tests.json').read_text())
with tempfile.TemporaryDirectory() as tmp:
 for name,tool,header,footer,left,right in [
   ('Rust',['rustc','-Awarnings','batch.rs'],'fn main() {','}','{','}'),
   ('Go',['go','build','batch.go'],'package main\nimport "fmt"\nfunc main() {','}','{','}'),
   ('Lua',['lua5.4','batch.lua'],'','','do','end')]:
  tests=[(k,s,w) for k,l,s,w in cases if name==l]
  path=Path(tmp)/tool[-1]
  path.write_text('\n'.join([header]+[left+'\n'+s+'\n'+right for _,s,_ in tests]+[footer]))
  def run(cmd):
   return subprocess.run(cmd,cwd=tmp,check=True,capture_output=True,text=True,timeout=100)
  try:
   proc=run(tool)
   if name!='Lua': proc=run(['./batch'])
   lines=proc.stdout.splitlines()
   assert len(lines)==len(tests),(len(lines),len(tests))
   for (label,src,w),got in zip(tests,lines):assert got==w,(label,src,w,got)
   print(name,len(lines),'passed',flush=True)
  except subprocess.CalledProcessError as e:
   print(e.stderr[:2200],flush=True)
   raise

# Run one file per process so classes and functions have a clean namespace.
import shutil,re
from zipfile import ZipFile
with ZipFile('../outputs/ByteQuest-Language-Kit.zip') as kit, tempfile.TemporaryDirectory() as tmp:
 for name,tool,version,args,ext in [('Ruby','ruby','ruby3.2',['--disable-gems'],'rb'),('PHP','php','php8.3',['-n'],'php')]:
  count=0
  interpreter=shutil.which(tool) or shutil.which(version)
  if not interpreter:
   print('Skipped',name,'native verification. Install',tool,'for this step.')
   continue
  for k,l,s,w in cases:
   if l!=name:continue
   i,stage=re.fullmatch(r'[a-z]+(\d+)(.*)',k).groups()
   code=('<?php\n' if name=='PHP' else '')+s+'\n'
   if not stage.startswith('case'):
    source=kit.read(f'{name}/{int(i)+1:02}/{stage}.{ext}').decode()
    assert source==code,(k,source,code)
   path=Path(tmp)/('mission.'+ext)
   path.write_text(code)
   result=subprocess.run([interpreter,*args,str(path)],text=True,capture_output=True,timeout=5)
   assert not result.returncode and result.stdout.rstrip('\n')==w,(k,w,result.stdout,result.stderr)
   count+=1
  print(name,count,'passed',flush=True)

