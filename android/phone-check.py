"""Chrome touch regression tests using only the files in the signed APK."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "checks"))
from game_controls import choose_picker
from playwright.sync_api import sync_playwright
from zipfile import ZipFile
import json, base64

apk=Path(__file__).resolve().parents[2]/'outputs/ByteQuest-Android.apk'
origin="https://appassets.androidplatform.net/"
with ZipFile(apk) as archive,sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',args=['--disable-gpu'])
    p=browser.new_page(viewport={'width':390,'height':810},has_touch=True,is_mobile=True,device_scale_factor=1,reduced_motion='reduce')
    p.set_default_timeout(45000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('console',lambda e:print('console',e.text[:180],flush=True) if e.type=='error' else None)
    p.on('dialog',lambda d:(errors.append(d.message),d.dismiss()))
    def load(route):
        url=route.request.url
        if not url.startswith(origin):
            errors.append(url[:120]);route.abort();return
        path=url[len(origin):]
        assert path in archive.namelist(),path
        route.fulfill(body=archive.read(path),content_type='text/html' if path.endswith('.html') else 'text/javascript')
    p.route('**/*',load)
    p.goto(origin+'assets/index.html',timeout=120000)
    p.wait_for_selector('#bay10')
    def screen(tag):
        print(tag,p.evaluate('({width:innerWidth,height:innerHeight,body:document.documentElement.scrollWidth})'),flush=True)
        p.screenshot(path=tag+'.png',timeout=25000)
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),tag
    def tap(selector):
        p.locator(selector).first.tap()
    def act(name):
        tap('[data-bay="'+name+'"]')
    screen('phone-island')
    act('build');act('play:0');tap('[data-pick="2"]');act('verify')
    assert 'Medal earned' in p.inner_text('#answer10')
    act('lab:0')
    editor=p.locator('#workCode .cm-content')
    editor.tap()
    p.keyboard.press('Control+a')
    p.keyboard.insert_text('def unload(bow, stern)')
    p.keyboard.press('Control+End')
    p.set_viewport_size(dict(width=390,height=475))
    p.wait_for_selector('#phoneKeys button')
    p.locator('#phoneKeys button').nth(3).tap()
    p.wait_for_timeout(250)
    print('shortcut inserted',editor.input_value(),flush=True)
    assert editor.input_value().strip().endswith(':'), editor.input_value()
    p.keyboard.insert_text('\n    return bow + stern')
    p.wait_for_timeout(220)
    screen('phone-typing')
    tap('#exec8')
    p.wait_for_timeout(350)
    p.set_viewport_size(dict(width=390,height=810))
    p.wait_for_timeout(200)
    p.wait_for_function("!document.getElementById('exec8').disabled")
    assert '8 / 8' in p.inner_text('#feedback8'),p.inner_text('#feedback8')
    screen('phone-workshop')
    act('deploy')
    tap('#courses')
    assert p.locator('.course').count()==65
    screen('phone-courses')
    tap('#settings')
    p.evaluate("""()=>{
        const channel=new MessageChannel();window.outbox=[];
        channel.port1.onmessage=e=>outbox.push(e.data);
        window.dispatchEvent(new MessageEvent("message",{data:"bytequest-export",ports:[channel.port2]}));
    }""")
    tap('#backupQuest')
    p.wait_for_function("outbox.includes('end')",timeout=5000)
    chunks=p.evaluate('outbox')
    saved=json.loads(b''.join(base64.b64decode(s) for s in chunks[1:-1]))
    assert saved['format']=='ByteQuest-1' and 'bow + stern' in str(saved)
    assert p.evaluate('questBack()')
    p.wait_for_selector('#modal',state='hidden')
    p.reload(timeout=120000)
    p.wait_for_selector('#courses')
    assert p.evaluate("localStorage.getItem('bytequest.save.v1').includes('bow + stern')")
    tap('#findAll')
    p.fill('#query11','Sandbox')
    tap('[data-go11="sandbox"]')
    for i in range(14):
        selector=f'[data-act="laboratory:{i}"]'
        if p.locator('#phoneLanguage').count():
            choose_picker(p, '#phoneLanguage',str(i))
            p.wait_for_timeout(160)
        else:tap(selector)
        tap('#exec8')
        p.wait_for_selector('#exec8:enabled',timeout=100000)
        print(p.inner_text(selector),p.inner_text('#feedback8')[:76],flush=True)
        assert p.locator('#feedback8.ok8').count()
    assert not errors,errors
    print('Touch, coding, deployment, export, reload and all 14 offline starters passed',flush=True)
    browser.close()
