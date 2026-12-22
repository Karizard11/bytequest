"""Run all six operations lab formats and four project rooms in the standalone app."""
from game_controls import choose_picker
from journey import start_python
from pathlib import Path
import json
import sys
import zipfile
from playwright.sync_api import sync_playwright

url=(Path(__file__).resolve().parents[2]/'outputs'/'ByteQuest.html').as_uri()

def check(p):
    errors=[]
    p.on('pageerror',lambda error:errors.append(str(error)))
    p.on('request',lambda req:errors.append(req.url) if req.url.startswith(('http:','https:')) else None)
    p.set_default_timeout(16000)
    p.goto(url,timeout=90000)
    click,wait,read=p.click,p.wait_for_selector,p.inner_text
    start_python(p)
    def enter(ci,lesson):
        click('#courses')
        click('[data-course="'+str(ci)+'"]')
        click('[data-pos26="'+str(lesson-1)+'"]')
        click('#try26')
        wait('.opsControls')
    def write(source,editor='#editor26'):
        click(editor+' .cm-content')
        p.keyboard.press('ControlOrMeta+a')
        p.keyboard.insert_text(source)
    def practice(source,expected):
        write(source)
        if p.locator('.opsControls option').count()>1:
            choose_picker(p, '.opsControls bq-picker',index=1)
        click('.opsControls button')
        wait('.opsPractice .opsEvents')
        assert expected in read('.opsPractice'),read('.opsPractice')
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
    def submit(source):
        write(source)
        click('#check26')
        wait('#continue26')
        assert read('#result26').count('✓')==3
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
    enter(51,1)
    p.fill('.opsPrediction input','Ready')
    click('.opsControls button')
    wait('.opsPractice .opsEvents')
    assert 'You predicted · Ready' in read('.opsPractice')
    assert read('#xp')=='0 XP'
    enter(51,10)
    draft='jobs:\n  identify:\n    run: echo $REV\n  pin:\n    run: cat lock\n  review:\n    run: cat source\n    needs: [pin, identify]\n  finish:\n    needs: review\n    run: echo Ready'
    assert p.locator('.opsControls option').count()==1
    practice(draft,'Bay')
    assert read('#xp')=='0 XP'
    click('#reset26')
    assert not read('.opsPractice')
    write(draft.replace('needs: review','needs: pin'))
    click('#check26')
    wait('#feedback26:has-text("needs")')
    assert read('#xp')=='0 XP'
    submit(draft)
    assert read('#xp')=='70 XP'
    p.get_by_role('button',name='Immediately',exact=True).click()
    assert read('#xp')=='80 XP'
    with p.expect_download() as download:
        click('#export26')
    with zipfile.ZipFile(download.value.path()) as z:
        assert 'cat source' in z.read('Part-1-Solution.yaml').decode()
        assert len(json.loads(z.read('Scenarios.json')))==3
    print('Workflow, reset, incorrect dependency, alternate YAML, stars and export passed',flush=True)
    enter(52,5)
    src='FROM slim:1\nCOPY app .\nCMD ["serve", "app"]'
    practice(src,'serving')
    submit(src)
    enter(52,43)
    src='services:\n  store: {image: "db:1", healthcheck: {test: probe}}\n  api: {image: "web:1", depends_on: {store: {condition: service_healthy}}}'
    practice(src,'api · ready')
    submit(src)
    enter(52,64)
    src='apiVersion: v1\nkind: Service\nmetadata: {name: old}\nspec:\n  selector: {app: booking}\n  ports: [{port: 80, targetPort: 8080}]'
    practice(src,'1 ready endpoint')
    submit(src)
    print('Image build, late database and Service selector passed',flush=True)
    enter(53,50)
    src='resource "worker" "queue" {size=2 depends="db"}\nresource "service" "web" { size=var.size depends="db" }\nresource "network" "net" { size=1 }\nresource "store" "db" { protect=true size=2 depends="net" }'
    practice(src,'create net')
    submit(src)
    enter(54,7)
    write('answer 80 80 80')
    click('#check26')
    wait('#feedback26:has-text("Scenario 2")')
    submit('answer 80 60 90')
    enter(54,23)
    practice('requests | max','requests | max')
    click('#check26')
    wait('#feedback26:has-text("Scenario 2")')
    submit('requests | p95')
    enter(54,80)
    src='lead Kai\ninspect\nmitigate auto\nverify\nverify'
    practice(src,'recovery confirmed')
    submit(src)
    enter(54,100)
    submit('requests | availability\npage 2 2\ncapacity 6 1\nlead Kai\ninspect\nrespond database=failover load=scale network=reroute release=rollback\nverify\nverify\nclose rehearse')
    print('Reordered resource blocks, availability calculations and incident response passed',flush=True)
    for ci,name,source in [
        (51,'Timetable release','jobs:\n  identify: {run: echo $REV}\n  prepare:\n    cache: lock\n    run: cp lock deps && cat deps\n  build:\n    needs: [identify, prepare]\n    run: cat source lock > pkg\n    upload: pkg\n  evidence: {needs: build, download: build, run: cat artifact}'),
        (52,'Harbor booking cluster','FROM base:1\nWORKDIR /app\nCOPY app web\nUSER app\nEXPOSE 8080\nCMD ["serve","web"]'),
        (53,'Station environment','resource "service" "pier" { size = var.size }\nresource "service" "bay" { size = 1 }\nresource "store" "db" { size = 1 protect = true }'),
        (54,'Booking reliability desk','requests | count\nrequests | where status = partial | count\nrequests | availability')
    ]:
        click('#findAll')
        p.fill('#query11',name)
        click('[data-go11="project11/'+str(ci)+'/0"]')
        click('#startBuild11')
        wait('#projectEditor')
        write(source,'#projectEditor')
        click('#verify11')
        wait('#pass11')
        assert read('#report11').count('✓')>=3
        print(name+' first capstone passed',flush=True)
    assert not errors,errors

if __name__=='__main__':
    with sync_playwright() as pw:
        webkit='webkit' in sys.argv
        browser=pw.webkit.launch() if webkit else pw.chromium.launch(channel='chrome')
        try:
            check(browser.new_page(viewport=dict(width=390,height=844),offline=not webkit,reduced_motion='reduce'))
        finally:
            browser.close()
