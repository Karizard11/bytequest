"""Play a workshop with the keyboard dismissed, and check narrow and landscape layouts."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from zipfile import ZipFile
import sys
apk=Path(__file__).resolve().parents[2]/'outputs/ByteQuest-Android.apk'
site="https://appassets.androidplatform.net/"
with ZipFile(apk) as archive,sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',args=['--disable-gpu'])
    p=browser.new_page(viewport={'width':360,'height':800},device_scale_factor=1,has_touch=True,is_mobile=True,reduced_motion='reduce')
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    def route(req):
        url=req.request.url
        assert url.startswith(site)
        req.fulfill(body=archive.read(url[len(site):]),content_type='text/html' if url.endswith('.html') else 'text/javascript')
    p.route('**/*',route)
    p.goto(site+'assets/index.html',timeout=90000)
    def tap(query):p.locator(query).first.tap()
    def size(w,h):
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(250)
    def layouts(area):
        for w,h in [(320,690),(844,390),(412,915),(360,800)]:
            size(w,h)
            actual=p.evaluate('document.documentElement.scrollWidth')
            print(area,w,h,actual,flush=True)
            if area != 'settings':
                assert p.evaluate("""() => {
                    const dock=document.querySelector('.pDock');
                    const rail=innerWidth>=670 && innerWidth>innerHeight;
                    const box=dock.getBoundingClientRect();
                    return (rail ? box.left===0 && box.width<100 : Math.abs(box.bottom-innerHeight)<1) &&
                      [...dock.children].every(el=>{
                        const r=el.getBoundingClientRect();
                        return parseFloat(getComputedStyle(el).fontSize)>=12 && r.height>=44 &&
                          el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
                      });
                }"""),(area,w,h)
            if area=='island' and w in (320,844):p.screenshot(path=f'layout-{w}.png')
            if actual>w+1:
                errors.append([area,w,actual])
                p.screenshot(path=f'{area}-{w}.png')
    p.wait_for_selector('#bay10')
    layouts('island')
    tap('[data-bay="build"]')
    tap('[data-bay="lab:0"]')
    p.wait_for_selector('#workCode')
    layouts('workshop')
    p.locator('#workCode .cm-content').tap()
    size(360,460)
    p.keyboard.press('Control+a')
    p.keyboard.insert_text("def unload(bow, stern):\n    return bow + stern")
    size(360,800)
    tap('#exec8')
    p.wait_for_timeout(350)
    p.wait_for_selector('#exec8:enabled')
    print(p.inner_text('#feedback8'),flush=True)
    assert '8 / 8' in p.inner_text('#feedback8')
    tap('#courses')
    layouts('library')
    tap('#begin')
    tap('[data-jump11="1"]')
    for w,h in [(320,690),(844,390),(390,810)]:
        size(w,h)
        assert p.evaluate("""() => {
            const controls=[...document.querySelectorAll('#jumps11 button,.pNavMenu')];
            return document.documentElement.scrollWidth<=innerWidth+1 && controls.length===4 &&
              controls.every(b=>{
                const r=b.getBoundingClientRect();
                return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
              });
        }"""),(w,h)
        if w==320:p.screenshot(path='layout-code.png')
    tap('#code .cm-content')
    size(390,465)
    p.wait_for_selector('#phoneKeys')
    tap('[data-jump11="2"]')
    p.wait_for_selector('#phoneKeys',state='hidden')
    size(390,810)
    tap('.pNavMenu')
    p.screenshot(path='phone-menu.png')
    assert p.evaluate('questBack()')
    assert p.is_visible('#execute')
    assert p.evaluate('questBack()')
    assert p.is_visible('.studyLeft')
    tap('#settings')
    layouts('settings')
    assert not errors,errors
    print('All four layouts and rotation passed')
    browser.close()
