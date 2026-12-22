"""Publish only the Android project and its local build inputs, never signing credentials."""
from pathlib import Path
import zipfile,hashlib
here=Path(__file__).resolve().parent
work=here.parent
import os
out=Path(os.environ.get('BYTEQUEST_OUTPUT',work.parent/'outputs'))
files=[here/n for n in ('AndroidManifest.xml','GameActivity.java','styles.xml','mobile.js','phone-layout.js','phone-shell.js','ui-audit.py','touch-check.py','mobile.css',
 'README.md','build.py','build.ps1','phone-check.py','application-check.py','teaching-check.py','eleven-check.py','screen-check.py','package-source.py')]
files.extend(sorted((here/'res/xml').glob('*.xml')))
files.extend(here/'gradle'/name for name in (
 'settings.gradle','build.gradle','gradle.properties','prepare.py','app/build.gradle',
 'app/src/main/java/PlayActivity.java'))
files.extend([work/'checks/game_controls.py',work/'ports/icon.png',work/'ports/ByteQuest.html'])
files.extend(work/'UE/Content/UI/labs'/f'{lab}.js' for lab in ('core','science','solar','ml','PHP','Ruby','studio'))
name=out/'ByteQuest-Android-source.zip'
with zipfile.ZipFile(name,'w',zipfile.ZIP_DEFLATED,compresslevel=3) as z:
 for f in files:z.write(f,Path("work")/f.relative_to(work))
 z.writestr('START HERE.txt','Read work/android/README.md for Android build instructions. For the playable app, install the separate ByteQuest-Android.apk.\n')
with zipfile.ZipFile(name) as z:
 assert z.testzip() is None
 assert not any(f.endswith(('.p12','.keystore','.jks')) for f in z.namelist())
 print(len(z.namelist()),'entries verified',name.stat().st_size,'bytes')
