"""Regression checks for library search, editor preferences and the embedded ferry."""
from pathlib import Path
import json
import sys
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parent.parent / 'outputs' / 'ByteQuest.html').as_uri()

def check(p):
    errors = []
    p.on("pageerror", lambda error: errors.append(str(error)))
    p.set_default_timeout(30000)
    p.goto(url, timeout=120000)
    p.wait_for_selector('#bay10')
    p.click('#courses')
    query = p.locator('#searchLessons')
    cards = p.locator('.course')
    assert cards.count() == 65
    assert len(set(cards.evaluate_all("all => all.map(b => b.dataset.course)"))) == 65
    for term, ci in [('c sharp',12), ('C++',13), ('rs-485',46), ('node js',6), ('i2c',45)]:
        query.fill(term)
        assert p.locator(f'.course[data-course="{ci}"]').count(), term
    query.fill('a')
    assert p.locator('[data-jump]').count() == 36
    p.click('#moreLessons')
    assert p.locator('[data-jump]').count() == 72
    link = p.locator('[data-jump]').nth(40)
    link.click()
    p.click('#navBack')
    assert query.input_value() == 'a'
    assert p.locator('[data-jump]').count() == 72
    p.click('#clearCourse11')
    p.click('[data-filter="8"]')
    p.click('[data-jump="104-4"]')
    p.click('#settings')
    p.select_option('#size', '20px')
    p.click('#close')
    def size(editor):
        return editor.evaluate('e=>getComputedStyle(e).fontSize')
    assert size(p.locator('#editor26 .cm-content')) == '20px'
    p.click('#tune27 button:nth-child(2)')
    draft = p.inner_text('#editor26 .cm-content')
    assert 'Weight: 1' in draft
    for width, selector in [(390, '#challenge26 #live27'), (1280, '.brief26 #live27')]:
        p.set_viewport_size(dict(width=width, height=850))
        p.wait_for_selector(selector)
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert p.inner_text('#editor26 .cm-content') == draft
    p.reload(timeout=120000)
    p.wait_for_selector('#editor26 .cm-content')
    assert p.inner_text('#editor26 .cm-content') == draft
    assert size(p.locator('#editor26 .cm-content')) == '20px'
    print('Search, resizing and resume passed', flush=True)
    p.click('#findAll')
    p.fill('#query11','last ferry')
    p.click('[data-go11="ferry"]')
    boat = p.frame_locator('#boat8')
    editor = boat.locator('.cm-content')
    editor.wait_for()
    assert size(editor)=='20px'
    p.click('#settings')
    p.select_option('#size','18px')
    p.click('#close')
    assert size(editor)=='18px'
    outputs=['print(seats - aboard)', 'print(aboard + party)', 'print(aboard + party <= seats)',
        'def can_board(aboard, party, seats):\n    return aboard + party <= seats',
        'def can_board(aboard, party, seats):\n    return party > 0 and aboard + party <= seats']
    for code in outputs:
        editor.click()
        p.keyboard.press('Meta+a' if webkit else 'Control+a')
        p.keyboard.insert_text(code)
        boat.locator('#run').click()
        boat.locator('#run:enabled').wait_for()
        assert boat.locator('#advance').count(), (code,editor.inner_text(),boat.locator('#result').inner_text()[:350],errors)
        boat.locator('#advance').click()
    with p.expect_download() as export:
        boat.locator('#download').click()
    import zipfile
    with zipfile.ZipFile(export.value.path()) as archive:
        assert outputs[-1] in archive.read('last_ferry.py').decode()
    saved = json.loads(p.evaluate("localStorage.getItem('bytequest.save.v1')"))
    assert saved['voyage']['deployed']['b0']==outputs[-1]
    assert len(saved['voyage']['ferry']['solved'])==5
    assert not errors,errors
    print('Embedded ferry, final rule, saved progress and ZIP passed',flush=True)

with sync_playwright() as pw:
    webkit = 'webkit' in sys.argv
    browser = pw.webkit.launch() if webkit else pw.chromium.launch(channel='chrome')
    try:
        check(browser.new_page(viewport=dict(width=1366,height=820),offline=not webkit,reduced_motion='reduce'))
    finally:
        browser.close()


