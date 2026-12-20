"""Exercise the offline Git repository, grading, transfer and project room."""
from journey import start_python
from pathlib import Path
from playwright.sync_api import sync_playwright
import json
import sys
import zipfile

url = (Path(__file__).resolve().parents[2] / 'outputs' / 'ByteQuest.html').as_uri()

def check(p):
    errors = []
    p.on("pageerror",lambda error:errors.append(str(error)))
    p.on("request",lambda req:errors.append(req.url) if req.url.startswith(("https:","http:")) else None)
    p.set_default_timeout(15000)
    p.goto(url,timeout=90000)
    click, read, wait = p.click, p.inner_text, p.wait_for_selector
    start_python(p)
    def enter(position):
        click('[data-pos26="'+str(position-1)+'"]')
        click('#try26')
        wait('.gitState .gitGraph')
    def try_command(cmd):
        field=p.get_by_label('Practice command')
        field.fill(cmd)
        field.press("Enter")
        wait('.shellBox input:enabled')
        assert cmd in read('.shellLog'),read('.shellLog')
    def script(src,editor='#editor26'):
        click(editor+' .cm-content')
        p.keyboard.press('ControlOrMeta+a')
        p.keyboard.insert_text(src)
    def narrow():
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    click('#courses')
    click('[data-course="50"]')
    enter(10)
    try_command('git status')
    try_command('echo Express > route.txt')
    assert 'Express' in read('.gitFiles')
    try_command('git merge absent')
    assert 'Save or restore' in read('.shellLog')
    assert read('#xp') == '0 XP'
    narrow()
    click('.shellTools button:last-child')
    wait('.shellBox input:enabled')
    assert 'Express' not in read('.gitFiles')
    assert not p.is_visible('.shellLog')
    try_command('echo Express > route.txt')
    try_command('git diff')
    try_command('git add .')
    click('.shellTools button:first-child')
    click('#check26')
    wait('#feedback26:has-text("Run 1")')
    assert read('#xp')=='0 XP'
    try_command('git commit -m "Express route"')
    assert p.locator('.gitState circle').count()==2
    click('.shellTools button:first-child')
    click('#check26')
    wait('#continue26')
    assert '3 repositories' in read('#result26')
    assert read('#xp')=='70 XP'
    p.get_by_role('button',name='The staged version',exact=True).click()
    assert read('#xp')=='80 XP'
    with p.expect_download() as download:
        click('#export26')
    with zipfile.ZipFile(download.value.path()) as z:
        assert 'git add .' in z.read('Part-1-Solution.txt').decode()
        assert len(json.loads(z.read('Starting-repositories.json')))==3
    narrow()
    print("Practice, reset, grading, XP, prediction and export passed",flush=True)
    click('#outline')
    enter(60)
    try_command('git merge topic')
    assert 'Conflict' in read('.gitState')
    try_command('echo Bay Hill > route.txt')
    try_command('git add route.txt')
    try_command('git commit -m "Join stops"')
    assert '2 parents' in read('.gitState')
    assert p.locator('.gitState path').count()==4
    try_command('git show HEAD:route.txt')
    click('.shellTools button:first-child')
    click('#check26')
    wait('#continue26')
    narrow()
    click('#outline')
    enter(80)
    script('git bisect start HEAD HEAD~4\ngit bisect good\ngit bisect bad\ngit bisect reset\ngit revert HEAD~1\ncat check.txt')
    click('#check26')
    wait('#continue26')
    assert 'Break gate' in read('#result26')
    print("Merge graph, bisect and recovery passed",flush=True)
    click('#findAll')
    p.fill('#query11','Collaborative release')
    click('[data-go11="project11/50/0"]')
    click('#startBuild11')
    wait('#projectEditor')
    wait('.gitState .gitGraph')
    try_command('git status')
    script('git add crew.txt\ngit commit -m "Staff rota"\ngit diff','#projectEditor')
    click('#verify11')
    wait('#pass11')
    assert '3 repositories' in read('#report11')
    narrow()
    assert not errors,errors
    print("Collaborative release capstone passed",flush=True)

if __name__=='__main__':
    with sync_playwright() as pw:
        webkit='webkit' in sys.argv
        browser=pw.webkit.launch() if webkit else pw.chromium.launch(channel="chrome")
        try:
            check(browser.new_page(viewport=dict(width=390,height=844),offline=not webkit,reduced_motion="reduce"))
        finally:
            browser.close()
