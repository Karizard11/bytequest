"""Stage the same game shell and resources as the APK, without credentials."""
from pathlib import Path
import shutil
import sys
root=Path(__file__).resolve().parent
android=root.parent
sys.path.insert(0,str(android))
from build import stage
app=root/'app/generated'
stage(app)
manifest=(android/'AndroidManifest.xml').read_text()
manifest=manifest.replace('package="games.bytequest.academy" ','').replace('.GameActivity','.PlayActivity')
manifest=manifest.replace('android:targetSdkVersion="35"','android:targetSdkVersion="36"')
(app/'AndroidManifest.xml').write_text(manifest)
(app/'java').mkdir(exist_ok=True)
shutil.copyfile(android/'GameActivity.java',app/'java/GameActivity.java')
for file in (app/'assets/labs').glob('*.js'):
    dest=root/file.stem/'src/main/assets/labs'
    dest.mkdir(parents=True,exist_ok=True)
    file.replace(dest/file.name)
