"""Build a standalone Android APK from a ByteQuest desktop bundle, using SDK 35 and JDK 17+."""
from pathlib import Path
import os,shutil,subprocess,tempfile,zipfile,hashlib,sys
here=Path(__file__).resolve().parent
src=here.parent
outputs=Path(os.environ.get('BYTEQUEST_OUTPUT',src.parent/'outputs'))
def run(*args):
    subprocess.run([str(x) for x in args],check=True)
def tool(name):
    return tools/(name+('.exe' if os.name=='nt' else ''))
def stage(build):
    res=build/'res'
    assets=build/'assets'
    for folder in [res/'drawable-nodpi',res/'values',assets/'labs']:folder.mkdir(parents=True,exist_ok=True)
    shutil.copytree(here/'res/xml',res/'xml',dirs_exist_ok=True)
    shutil.copyfile(src/'ports/icon.png',res/'drawable-nodpi/quest.png')
    shutil.copyfile(here/'styles.xml',res/'values/styles.xml')
    # Use the lightweight launch page. The seven optional local lab bundles stay separate.
    page=(src/'ports/ByteQuest.html').read_text(encoding='utf8')
    def replace(before,after):
        nonlocal page
        assert before in page,before[:95]
        page=page.replace(before,after,1)
    replace("window.QUEST_LABS='../UE/Content/UI/labs/';","window.QUEST_LABS='labs/';")
    replace("connect-src 'none';base-uri 'none';form-action 'none'\">","connect-src blob:;base-uri 'none';form-action 'none'\">")
    page=page.replace('</head>','<style>'+ (here/'mobile.css').read_text('utf8')+'</style></head>',1)
    # The shell contains templates for student iframe pages. Only patch the game body.
    cut=page.rindex('</body>')
    page=page[:cut]+'<script>'+ (here/'phone-layout.js').read_text('utf8')+'\n'+(here/'phone-shell.js').read_text('utf8')+'\n'+(here/'mobile.js').read_text('utf8')+'</script>'+page[cut:]
    open(assets/'index.html','w',encoding='utf8',newline='\n').write(page)
    for name in ('core','science','ml','solar','Ruby','PHP','studio'):
        shutil.copyfile(src/f'UE/Content/UI/labs/{name}.js',assets/f'labs/{name}.js')
def assemble(build):
    res=build/'res'
    assets=build/'assets'
    classes=build/'classes'
    dex=build/'dex'
    for folder in [res/'drawable-nodpi',res/'values',assets,classes,dex]:folder.mkdir(parents=True)
    stage(build)
    run(tool('aapt2'),'compile','--dir',res,'-o',build/'res.zip')
    run(tool('aapt2'),'link','-I',android,'--manifest',here/'AndroidManifest.xml',
        '-A',assets,'-o',build/'unsigned.apk',build/'res.zip')
    run('javac','--release','11','-encoding','UTF-8','-classpath',android,
        '-d',classes,here/'GameActivity.java')
    run('java','-cp',tools/'lib/d8.jar','com.android.tools.r8.D8','--release','--lib',android,
        '--min-api','28','--output',dex,*sorted(classes.rglob('*.class')))
    with zipfile.ZipFile(build/'unsigned.apk','a') as z:
        z.write(dex/'classes.dex','classes.dex',compress_type=zipfile.ZIP_STORED)
    run(tool('zipalign'),'-f','4',build/'unsigned.apk',build/'aligned.apk')
    signer=['java','-jar',tools/'lib/apksigner.jar']
    apk=build/'ByteQuest.apk'
    run(*signer,'sign','--ks',key,'--ks-key-alias','bytequest','--ks-pass','env:BYTEQUEST_PASSWORD',
        '--v4-signing-enabled','false','--out',apk,build/'aligned.apk')
    run(*signer,'verify','--verbose','--print-certs',apk)
    run(tool('zipalign'),'-c','4',apk)
    with zipfile.ZipFile(apk) as z:
        assert z.testzip() is None
        for f in assets.rglob('*'):
            if f.is_file():assert z.read(f.relative_to(build).as_posix())==f.read_bytes()
    outputs.mkdir(exist_ok=True)
    name='ByteQuest-Android.apk'
    shutil.copyfile(apk,outputs/name)
    sha=hashlib.sha256(apk.read_bytes()).hexdigest()
    (outputs/'ByteQuest-Android.sha256').write_text(sha+'  '+name+'\n',encoding='ascii')
    print(name,apk.stat().st_size,sha)
if __name__=='__main__':
    tools=Path(os.environ['ANDROID_BUILD_TOOLS'])
    android=Path(os.environ['ANDROID_JAR'])
    key=Path(os.environ['BYTEQUEST_STORE'])
    if not key.is_file() or not os.environ.get('BYTEQUEST_PASSWORD'):
        raise ValueError("Set BYTEQUEST_STORE and BYTEQUEST_PASSWORD outside the source tree")
    with tempfile.TemporaryDirectory(prefix='bytequest-apk-') as d:assemble(Path(d))
