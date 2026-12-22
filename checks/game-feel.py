"""Exercise the standalone file across input sizes and profile reloads."""
from game_controls import choose_picker
from pathlib import Path
from playwright.sync_api import sync_playwright

url=(Path(__file__).resolve().parents[2]/'outputs'/'ByteQuest.html').as_uri()

def walk(p):
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('console',lambda msg:errors.append(msg.text[:240]) if msg.type=='error' else None)
    p.on('request',lambda req:errors.append(req.url) if req.url.startswith(('http:', 'https:')) else None)
    p.set_default_timeout(9000)
    click=p.click
    wait=p.wait_for_selector
    def fit():
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
    def solve():
        title=p.inner_text('#blitz h2')
        line=p.inner_text('#blitz pre')
        values=p.locator('[data-zap]').all_text_contents()
        if title=='Pick the output':
            answer=line.split('"')[1]
        elif title=='Spot the broken line':
            answer=next(x for x in values if x.count('"')==1)
        else:
            answer=line+')'
        click('[data-zap="%d"]'%values.index(answer))
    def rewards():
        return p.evaluate("JSON.parse(localStorage['bytequest.save.v1']).voyage.rewards")
    p.goto(url,timeout=90000)
    wait('#ignite')
    assert p.evaluate("document.querySelector('#logo').getContext('2d').getImageData(0,0,26,22).data.some(x=>x)")
    click('[data-word]:first-child')
    wait('[data-word][aria-pressed="true"]')
    click('#depart')
    click('#crate')
    assert p.locator('.supply>div').count()==7
    click('#unpack')
    assert p.is_disabled('#unpack') and rewards()['sparks']==2
    click('#hunt')
    solve()
    wait('#again')
    assert rewards()['stamps']==1 and rewards()['sparks']==6
    click('#close')
    click('#bounty')
    wait('.supply')
    click('#close')
    click('#mapBlitz')
    click('#relax')
    for i in range(10):
        solve()
    wait('#again')
    assert rewards()['relaxedBest']==4000 and rewards()['sparks']==11
    click('#close')
    click('#shop')
    assert p.locator('.wardrobe').count()==1
    assert 'Byte’s equipment' not in p.inner_text('#content')
    assert p.locator('.wardrobe button').evaluate_all('(bs)=>bs.every(b=>b.scrollWidth<=b.clientWidth+1)')
    click('[data-reward="buy2"]')
    wait('[data-reward="buy2"][aria-pressed="true"]')
    assert rewards()['sparks']==6
    click('#close')
    click('#begin')
    assert p.locator('.reactive').count()==1 and not p.is_visible('#scene')
    wait('[data-stage=sign] svg.buddy')
    assert p.locator('#coach13 h1').bounding_box()['y']<500
    if p.viewport_size['width']==390:
        click('[data-jump11="1"]')
        assert p.locator('.reactive').bounding_box()['y']>=60
    fit()
    click('#brand11')
    click('#east')
    click('[data-stop="10"]')
    click('#execute')
    wait('[data-stage=ticket][data-state=good]')
    assert p.inner_text('.reactive output')=='14'
    click('#brand11')
    click('#east')
    click('[data-stop="21"]')
    click('#execute')
    wait('[data-stage=gate] output:text("if · Go")')
    click('#settings')
    p.fill('.explorers input','Blue')
    choose_picker(p, '.explorers bq-picker','2')
    click('[data-action=create]')
    wait('#ignite')
    click('#ignite')
    click('#depart')
    wait('#begin')
    assert p.inner_text('#mapSparks')=='0'
    click('#settings')
    click('[data-action=switch]')
    wait('#predict')
    assert rewards()['relaxedBest']==4000 and rewards()['sparks']==6
    click('#settings')
    click('[data-action=delete]')
    click('.questSheet[open] button.primary')
    p.wait_for_function("JSON.parse(localStorage['bytequest.explorers.v1']).list.length===1")
    wait('#predict')
    click('#courses')
    click('[data-course="2"]')
    click('[data-pos26="0"]')
    wait('[data-stage=creation]')
    assert not p.is_visible('#scene') and not p.is_visible('.reactive')
    click('#execute')
    wait('#previewPane iframe')
    click('#brand11')
    choose_picker(p, '#swapTrail','py')
    while not p.is_disabled('#west'):
        click('#west')
    click('[data-stop="9"]')
    wait('[data-stage=boss] progress')
    assert p.locator('.health progress').evaluate('el=>el.max')>=2
    click('#town')
    click('[data-bay=games]')
    for i,key in [(0,2),(2,2),(3,0),(4,13),(5,13),(6,13),(7,12),(8,2),(10,0)]:
        click('[data-bay="play:%d"]'%i)
        wait('.console10')
        old=p.inner_html('#play10')
        p.locator('.console10 [data-pick="%d"]'%key).first.click()
        assert p.inner_html('#play10')!=old,i
        fit()
    click('#map')
    click('#arcadeBlitz')
    click('#sprint')
    solve()
    wait('#clock')
    click('#close')
    assert p.is_visible('#scene')
    for level,program in enumerate(['move(4)', 'move(2)\njump()\nmove(1)']):
        click('#code .cm-content')
        p.keyboard.press('ControlOrMeta+a')
        p.keyboard.insert_text(program)
        click('#run')
        wait('#next')
        assert p.evaluate("JSON.parse(localStorage['bytequest.save.v1']).done.includes(%d)"%level)
        if not level:
            click('#next')
    assert not errors,errors

with sync_playwright() as pw:
    for engine in ['chromium','webkit']:
        b=pw.chromium.launch(channel='chrome') if engine=='chromium' else pw.webkit.launch()
        for width,height in [(1366,768),(390,844)]:
            p=b.new_page(viewport={'width':width,'height':height},offline=engine=='chromium',
                         reduced_motion='reduce' if width==390 else 'no-preference')
            walk(p)
            print(engine,width,'passed',flush=True)
            p.context.close()
        b.close()
