"""Walk the standalone adventure with fresh offline profiles in both engines."""
from game_controls import choose_picker, editor_text
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[2]/'outputs'/'ByteQuest.html').as_uri()

def walk(p):
    errors=[]
    p.on('console',lambda msg: errors.append(msg.text[:240]) if msg.type=='error' else None)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('request',lambda r:errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    p.set_default_timeout(12000)
    p.goto(url,timeout=90000)
    click=p.click
    wait=p.wait_for_selector
    def code(s):
        click('#code .cm-content')
        p.keyboard.press('ControlOrMeta+a')
        p.keyboard.insert_text(s)
    def fit():
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    fit()
    assert p.locator('#quest-source').count()==1
    p.fill('#line','print(Hello)')
    click('#ignite')
    wait('.puzzled')
    assert p.is_hidden('#depart')
    p.fill('#line','print("Welcome")')
    click('#ignite')
    assert p.inner_text('.lit output')=='Welcome'
    click('#depart')
    wait('#begin')
    fit()
    assert p.locator('.trail button').count()==10
    click('#east')
    assert p.is_visible('[data-stop="19"]')
    click('#west')
    choose_picker(p, '#swapTrail','js')
    assert 'JavaScript' in p.inner_text('.adventure h1')
    choose_picker(p, '#swapTrail','py')
    click('#begin')
    click('.breakIt')
    click('#execute')
    wait('.dock .puzzled')
    click('.snap')
    click('.pieces [data-piece="1"]')
    click('.pieces button:text("Undo")')
    for i in range(3):
        click('.pieces [data-piece="%d"]'%i)
    assert editor_text(p, '#code .cm-content').strip()=='print("Hello")'
    click('.snap')
    code('name = "Mira"\nif name:\n    print(name)')
    click('.xray')
    wait('.values code')
    assert 'Mira' in p.inner_text('.values')
    click('#execute')
    wait('#proceed')
    assert 'Explorer Bonus' in p.inner_text('#feedback')
    assert 'Mira' in p.inner_text('.dock output')
    assert p.inner_text('#xp')=='10 XP'
    click('#proceed')
    click('#hintStudy')
    click('#spotlight summary')
    wait('#lineHint:not(:empty)')
    click('#coop')
    assert '___' in editor_text(p, '#code .cm-content')
    code('print("Ready")')
    click('#execute')
    wait('#proceed')
    click('#proceed')
    code('print("Welcome Byte")')
    click('#execute')
    wait('#proceed')
    assert p.inner_text('#xp')=='45 XP'
    click('#brand11')
    wait('.won')
    click('#notebook')
    wait('[data-card="0"]')
    click('#close')
    click('#shop')
    assert p.locator('.medals li').count()>=20
    click('[data-reward="music"]')
    click('[data-reward="music"]')
    click('#close')
    # A returning player one lesson from a chest, with nine chapter tasks cleared.
    p.evaluate("""()=>{
      const key='bytequest.save.v1',s=JSON.parse(localStorage.getItem(key));
      for(const id of ['py1','py2'])s.academy.marks[id]=7;
      for(const n of [1,3,5,6,7,8])s.voyage.wins['learn26_0_'+n]=true;
      s.voyage.rewards.collection.cards=['py0','py1','py2','learn26_0_1'];
      s.voyage.rewards.sparks=22;
      localStorage.setItem(key,JSON.stringify(s));
    }""")
    p.reload(timeout=90000)
    wait('#begin')
    assert not p.is_visible('#ignite')
    click('#shop')
    click('[data-reward="buy9"]')
    click('#close')
    click('[data-stop="9"]')
    wait('.dock svg .pet')
    click('#try26')
    program='person, place = input(), input()\nprint("Welcome")\nprint(person)\nprint("Dock")\nprint(place)'
    click('#editor26 .cm-content')
    p.keyboard.insert_text(program)
    click('#check26')
    wait('#breakTime')
    wait('.reactive .cleared')
    assert p.locator('.health progress').evaluate('el=>el.value')==0
    assert 'Milestone Chest' in p.inner_text('#feedback26')
    click('#breakTime')
    click('#fire')
    wait('#launchNote:text("7 rockets")')
    p.fill('#pattern','count = 4\nfor i in range(count):\n    rocket("blue", "star", i * 10)')
    click('#fire')
    wait('#launchNote:text("4 rockets")')
    p.fill('#pattern','for i in range(40):\n    rocket("blue", "star", 30)')
    click('#fire')
    wait('#launchNote:text("32 rockets")')
    click('[data-mix="2"]')
    wait('#launchNote:text("10 rockets")')
    click('#close')
    click('#brand11')
    click('#shelf')
    click('[data-card="0"]')
    if p.is_visible('#try26'):click('#try26')
    assert 'person, place' in editor_text(p, '#editor26 .cm-content')
    click('#check26')
    wait('#continue26')
    click('#town')
    wait('#land10')
    assert '1 beacon' in p.inner_text('#bay10')
    assert 'Welcome' in p.inner_text('.baySign') and 'Dock' in p.inner_text('.baySign')
    click('[data-bay="games"]')
    click('[data-bay="play:9"]')
    p.locator('#play10 input').press('Home')
    for _ in range(4):p.locator('#play10 input').press('ArrowRight')
    click('[data-bay="verify"]')
    assert 'Medal' in p.inner_text('#answer10')
    fit()
    click('#courses')
    wait('#searchLessons')
    fit()
    assert not errors,errors

with sync_playwright() as pw:
    for engine in sys.argv[1:] or ['chromium','webkit']:
        browser=pw.chromium.launch(channel='chrome') if engine=='chromium' else pw.webkit.launch()
        for width in [1366,390]:
            page=browser.new_page(offline=engine=='chromium',viewport={'width':width,'height':844 if width==390 else 768},reduced_motion='reduce' if width==390 else 'no-preference')
            walk(page)
            print(engine,width,'passed',flush=True)
            page.context.close()
        browser.close()
