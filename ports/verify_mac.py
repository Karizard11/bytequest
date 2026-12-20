"""Check arm64 architecture, local ad-hoc signing, resource files and runtime links.
An offline structural check cannot replace running macOS or Apple notarization.
"""
from pathlib import Path
from hashlib import sha256
import plistlib,sys,struct,math,mmap
def check_executable(f,info=None,resources=None):
 with f.open('rb') as stream, mmap.mmap(stream.fileno(),0,access=mmap.ACCESS_READ) as raw:
  assert raw[:4]==bytes.fromhex('cffaedfe'),f
  le=lambda i:struct.unpack_from('<I',raw,i)[0]
  be=lambda i:struct.unpack_from('>I',raw,i)[0]
  assert le(4)==0x100000c,('Not arm64',f)
  command=32
  for _ in range(le(16)):
   if le(command)==0x1d:break
   command+=le(command+4)
  else:raise ValueError('Missing signature on '+str(f))
  signature=le(command+8)
  assert be(signature)==0xfade0cc0
  slots={be(i):signature+be(i+4) for i in range(signature+12,signature+12+be(signature+8)*8,8)}
  cd=slots[0]
  assert be(cd)==0xfade0c02 and be(cd+12)&2
  table=cd+be(cd+16)
  size,algo,_,power=raw[cd+36:cd+40]
  total=be(cd+28)
  page=1<<power
  assert size==32 and algo==2 and be(cd+32)==signature and total==math.ceil(signature/page),f
  for i in range(total):
   hashed=sha256(raw[i*page:min((i+1)*page,signature)]).digest()
   assert hashed==raw[table+size*i:table+size*(i+1)],('Code digest mismatch',f,i)
  for n,item in ((1,info),(3,resources)):
   if item: assert sha256(item.read_bytes()).digest()==raw[table-size*n:table-size*(n-1)],item
  print('arm64, ad-hoc,',total,'page digests OK:',f.name)
def check(root):
 contents=root/'Contents'
 count=0
 for file in root.rglob('*'):
  if file.is_symlink():
   assert file.resolve(strict=True).is_relative_to(root.resolve())
   continue
  if not file.is_file():continue
  with file.open('rb') as stream:magic=stream.read(4)
  if magic==bytes.fromhex('cffaedfe'):
   if file.parent.name=='MacOS':
    parent=file.parent.parent
    info=parent/'Info.plist'
    assert plistlib.loads(info.read_bytes())['CFBundleExecutable']==file.name
    check_executable(file,info,parent/'_CodeSignature'/'CodeResources')
   else:check_executable(file)
   count+=1
 assert count>=10,count
 manifest=plistlib.loads((contents/'_CodeSignature'/'CodeResources').read_bytes())['files2']
 for name in ('ByteQuest.html','desktop.cjs','icon.png','package.json',*[f'labs/{k}.js' for k in ('core','science','ml','solar','studio','PHP','Ruby')]):
  path='Resources/app/'+name
  assert manifest[path]['hash2']==sha256((contents/path).read_bytes()).digest(),path
 assert (contents/'Frameworks'/'Electron Framework.framework'/'Electron Framework').is_file()
 print('Checked',count,'binaries and application resources')
if __name__=='__main__':check(Path(sys.argv[1]))

