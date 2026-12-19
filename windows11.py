"""Refresh only the loose Unreal UI and docs in the previous verified distribution."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import shutil
base = Path('../outputs')
out = base/'ByteQuest-13'
root = 'ByteQuest-Windows/'
prefix = root+'ByteQuest/Content/UI/'
ui = Path('UE/Content/UI')
target = out/'ByteQuest-Windows.zip'
with ZipFile(base/target.name) as old, ZipFile(target,'w',ZIP_DEFLATED,compresslevel=4) as new:
    for item in old.infolist():
        name = item.filename
        if name.startswith(prefix) or name==root+'Curriculum review.html':continue
        if name==root+'START HERE.txt':
            new.writestr(name,old.read(item).decode().replace('10.0.6','13.0 preview').replace('Curriculum review.html','Read me.md').replace('\r\r\n','\r\n'))
            continue
        with old.open(item) as a, new.open(name,'w') as b:shutil.copyfileobj(a,b,2**20)
    for f in ui.rglob('*'):
        if f.is_file():new.write(f,prefix+f.relative_to(ui).as_posix())
    for doc in ('Read me.md','Course coverage.csv','Lesson directory.csv','Curriculum review.csv','Specialisation projects.csv','Optional workshops.csv','Advanced projects.csv','Capstone directory.csv'):new.write(out/doc,root+doc)
with ZipFile(target) as z:
    assert z.testzip() is None
    assert z.read(root+'ByteQuest.exe')[:2]==b'MZ'
    for f in ui.rglob('*'):
        if f.is_file():assert z.read(prefix+f.relative_to(ui).as_posix())==f.read_bytes()
    print('Verified Windows archive and embedded lab files',len(z.namelist()),target.stat().st_size)
