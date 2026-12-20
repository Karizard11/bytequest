"""Exercise starter trails and game tools on the standalone offline release."""
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[2]/'outputs'/'ByteQuest.html').as_uri()
tracks = {'html':'HTML','js':'JavaScript','sql':'SQL','cs':'C#'}
projects = {
    'html': '''<html lang="en"><head><title>Ferries</title></head><body>
<h1>Departures</h1>
<h2>Bay</h2><p>08:00</p>
<h2>Hill</h2><p>09:30</p>
</body></html>''',
    'js': '''const name = prompt("Player");
let score = Number(prompt("Start"));
const bonus = Number(prompt("Bonus"));
console.log("Player", name);
console.log("Start", score);
score += bonus;
console.log("Total", score);'''
}

def walk(p,starter):
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('console',lambda m:errors.append(m.text[:240]) if m.type=='error' else None)
    p.on('request',lambda r:errors.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    p.set_default_timeout(10000)
    click,wait=p.click,p.wait_for_selector
    def fit():
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
    def switch(track):
        p.select_option('#swapTrail',track)
        assert p.input_value('#swapTrail')==track
        fit()
    p.goto(url,timeout=90000)
    assert p.locator('[data-starter]').count()==11
    for track in ['css',starter]:
        click('[data-starter="'+track+'"]')
        assert p.is_hidden('#depart')
        line=p.input_value('#line')
        p.fill('#line','print("Wrong")')
        click('#ignite')
        assert p.is_hidden('#depart')
        p.fill('#line',line)
        click('#ignite')
        assert p.inner_text('.lit output')=='Ahoy!'
        if track=='css':
            assert p.locator('.lit output').evaluate('e=>e.style.color')=='gold'
        fit()
    click('#depart')
    wait('#swapTrail')
    assert p.input_value('#swapTrail')==starter
    assert p.locator('#swapTrail option').count()==117
    click('#crate')
    cards=p.locator('.supply>div')
    assert cards.count()==7
    rows=cards.evaluate_all('cards=>cards.map(c=>c.offsetTop)')
    assert rows.count(rows[0])==(4 if p.viewport_size['width']==390 else 7),rows
    assert p.locator('#modal').evaluate('m=>m.scrollWidth<=m.clientWidth+1')
    click('#close')
    switch('studio1')
    switch('langbuild')
    for _ in range(3):click('#east')
    assert p.is_disabled('#east') and 'Bug Boss' in p.inner_text('[data-stop="39"]')
    p.reload(timeout=90000)
    wait('#swapTrail')
    assert p.input_value('#swapTrail')=='langbuild'
    click('#begin')
    wait('.visualLab')
    click('#brand11')
    for track,name in tracks.items():
        switch(track)
        click('#mapBlitz,#repairBlitz')
        click('#relax')
        assert name in p.text_content('#blitz .overline')
        click('[data-zap="0"]')
        wait('#blitz .overline:text("2/10")')
        click('#close')
        click('#bounty')
        assert name in p.text_content('#blitz .overline')
        click('#close')
        click('[data-stop="0"]')
        wait('.snap')
        assert p.locator('.xray').count()==int(track=='js')
        def code():return p.inner_text('#code .cm-content').strip()
        original=code()
        click('.breakIt')
        assert original!=code()
        click('#execute')
        wait('#feedback.problem')
        assert p.is_hidden('#proceed')
        click('.snap')
        for i in range(p.locator('[data-piece]').count()):
            click('[data-piece="%d"]'%i)
        assert original==code(),(original,code())
        click('.snap')
        click('#execute')
        wait('#proceed')
        fit()
        click('#brand11')
        assert p.input_value('#swapTrail')==track
    for track,program in projects.items():
        switch(track)
        # Returning explorer with the first nine tasks already complete.
        p.evaluate("""id=>{
          const key='bytequest.save.v1',s=JSON.parse(localStorage[key]),ci=s.voyage.notes.active26-1;
          for(let i=0;i<3;i++)s.academy.marks[id+i]=7;
          for(let i=3;i<9;i++)s.voyage.wins['learn26_'+ci+'_'+i]=true;
          localStorage[key]=JSON.stringify(s);
        }""",track)
        p.reload(timeout=90000)
        click('[data-stop="9"]')
        click('#try26')
        wait('[data-stage=boss]')
        click('#editor26 .cm-content')
        p.keyboard.press('ControlOrMeta+a')
        p.keyboard.insert_text(program)
        click('#check26')
        wait('#breakTime')
        click('#breakTime')
        if track=='html':
            p.fill('#pattern','<h1>Sunset</h1><style>h1 {color: lime}</style>')
            heading=p.frame_locator('#banner').locator('h1')
            assert heading.inner_text()=='Sunset'
            assert heading.evaluate('h=>getComputedStyle(h).color')=='rgb(0, 255, 0)'
            click('[data-mode="JavaScript"]')
            wait('#launchNote:text("7 rockets")')
            click('[data-mode="HTML/CSS"]')
            assert 'Sunset' in p.input_value('#pattern')
        else:
            wait('#launchNote:text("7 rockets")')
            p.fill('#pattern','for (let i=0;i<4;i++) rocket("lime","star",i*10);')
            click('#fire')
            wait('#launchNote:text("4 rockets")')
        click('#close')
        click('#brand11')
    assert not errors,errors

with sync_playwright() as pw:
    for engine,pair in [('chromium',['html','sql']),('webkit',['js','cs'])]:
        browser=pw.chromium.launch(channel='chrome') if engine=='chromium' else pw.webkit.launch()
        for width,starter in zip([1366,390],pair):
            p=browser.new_page(offline=engine=='chromium',viewport={'width':width,'height':844 if width==390 else 768})
            try:
                walk(p,starter)
                print(engine,width,starter,'passed',flush=True)
            except Exception:
                print(p.inner_text('body')[-1150:],flush=True)
                raise
            p.context.close()
        browser.close()
