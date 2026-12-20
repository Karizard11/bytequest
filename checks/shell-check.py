"""Exercise the offline Linux simulator, grading, transfer and project room."""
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
        wait('.shellBox form')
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
    click('[data-course="49"]')
    enter(10)
    try_command('pwd')
    try_command('cd logs')
    try_command('ls')
    assert read('.shellBox label span') == '/work/logs $'
    assert 'last run' in read('.shellLog')
    try_command('echo "<b>Hello</b>" > copy')
    click('.shellTree > summary')
    assert '/work/logs/copy' in read('.shellTree')
    try_command('unsupported')
    assert 'Unsupported command' in read('.shellLog')
    assert read('#xp') == '0 XP'
    narrow()
    click('.shellTools button:last-child')
    assert read('.shellBox label span') == '/work $'
    assert not p.is_visible('.shellLog')
    try_command('pwd')
    try_command('cd logs')
    try_command('ls')
    try_command('cat "last run"')
    click('.shellTools button:first-child')
    click('#check26')
    wait('#feedback26:has-text("Working folder")')
    assert read('#xp')=='0 XP'
    try_command('cd ..')
    click('.shellTools button:first-child')
    click('#check26')
    wait('#continue26')
    assert read('#result26').count('✓')==3
    assert 'Bay' in read('#previewPane')
    assert read('#xp')=='70 XP'
    p.get_by_role('button',name='/work',exact=True).click()
    assert read('#xp')=='80 XP'
    with p.expect_download() as download:
        click('#export26')
    with zipfile.ZipFile(download.value.path()) as z:
        assert z.read('Part-1-Solution.sh').decode().endswith('cd ..')
        assert len(json.loads(z.read('Lab-inputs.json')))==3
    narrow()
    print("Practice, reset, alternate commands, wrong final folder, hidden runs, stars and script export passed",flush=True)
    click('#outline')
    enter(20)
    script('grep -v OK logs/service > alerts\nwc -l < alerts')
    click('#check26')
    wait('#continue26')
    assert read('#result26').count('✓')==3
    click('#outline')
    enter(66)
    click('#check26')
    wait('#feedback26:has-text("minute")')
    script('echo "0 8 * * * /work/daily.sh" > schedule')
    click('#check26')
    wait('#continue26')
    click('#outline')
    enter(100)
    script('echo "$PORT" > reports/today\ngrep -v OK "$1" | wc -l >> reports/today\necho "$1"')
    click('#check26')
    wait('#feedback26:has-text("Run 2")')
    assert 'night' in read('#previewPane')
    script('src="$1"\nif [ ! -s "$src" ]; then src=backup/service; fi\necho "$PORT" > reports/today\ngrep -v OK "$src" | wc -l >> reports/today\necho "$src"')
    click('#check26')
    wait('#continue26')
    assert read('#result26').count('✓')==3
    narrow()
    print("Pipelines, cron feedback, missing input and a different backup strategy passed",flush=True)
    click('#findAll')
    p.fill('#query11','Operations report')
    click('[data-go11="project11/49/0"]')
    click('#startBuild11')
    wait('#projectEditor')
    try_command('ls')
    script('grep WARN logs/service > warnings\ncat absent 2> errors\nwc -l < warnings','#projectEditor')
    click('#verify11')
    wait('#pass11')
    assert read('#report11').count('✓')>=3
    narrow()
    assert not errors,errors
    print("Operations report capstone passed",flush=True)

if __name__=='__main__':
    with sync_playwright() as pw:
        webkit='webkit' in sys.argv
        browser=pw.webkit.launch() if webkit else pw.chromium.launch(channel="chrome")
        try:
            check(browser.new_page(viewport=dict(width=390,height=844),offline=not webkit,reduced_motion="reduce"))
        finally:
            browser.close()
