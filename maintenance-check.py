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
    p.wait_for_selector('#predict')
    assert p.inner_text('.first11 output') == 'Welcome'
    assert not p.is_visible('#walkthrough')
    p.click('#lessonExtras > summary')
    assert p.is_visible('#walkthrough')
    p.click('#code .cm-content')
    p.keyboard.press('Escape')
    p.keyboard.press('Tab')
    assert p.evaluate("!document.activeElement.matches('.cm-content')")
    p.click('[data-guess="1"]')
    p.wait_for_selector('#proceed')
    assert p.locator('#feedback code').all_text_contents() == ['"Hello"', 'Hello']

    def replace(selector, source):
        p.click(selector)
        p.keyboard.press('ControlOrMeta+a')
        p.keyboard.insert_text(source)
        assert p.inner_text(selector) == source

    p.click('#proceed')
    replace('#code .cm-content', 'print("Ready")')
    p.click('#execute')
    p.click('#proceed')
    replace('#code .cm-content', 'print(Welcome Byte)')
    p.click('#execute')
    p.wait_for_selector('#helpStudy')
    assert 'quotation marks' in p.inner_text('#feedback')
    assert not p.is_visible('#traceLab')
    replace('#code .cm-content', 'print("Welcome Byte")')
    p.click('#execute')
    p.click('#proceed')
    assert 'print("Wind")' in p.inner_text('#teach26')
    p.click('#try26')
    assert p.inner_text('#challenge26 h2 code') == 'print("Bay")'
    p.click('[data-choice26="0"]')
    p.click('#continue26')
    p.click('#check26')
    p.wait_for_selector('#feedback26:has-text("NameError")')
    assert not p.is_visible('#replay26')
    replace('#editor26 .cm-content', "print('Hi')")
    p.click('#check26')
    p.wait_for_selector('#continue26')
    print('First Python lessons and feedback passed', flush=True)
    p.click('#courses')
    query = p.locator('#searchLessons')
    cards = p.locator('.course')
    assert cards.count() == 65
    assert p.locator('.courseGroup h3').all_text_contents()[:2] == ['Programming languages', 'Data & markup']
    assert '2 / 201' in p.inner_text('.welcome')
    assert not p.is_visible('#make15')
    p.click('.coursesHead summary')
    assert p.is_visible('#make15')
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
    if p.is_visible('#try26'):
        p.click('#try26')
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
    if p.is_visible('#try26'):
        p.click('#try26')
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
    for stop, code in enumerate(outputs, 1):
        assert f'Stop 0{stop}' in boat.locator('#kicker').text_content()
        editor.focus()
        p.keyboard.press('ControlOrMeta+a')
        p.keyboard.insert_text(code)
        boat.locator('#run').click()
        boat.locator('#run:enabled').wait_for()
        assert boat.locator('#advance').count(), (code,editor.inner_text(),boat.locator('#result').inner_text()[:350],errors)
        boat.locator('#advance').press('Enter')
    with p.expect_download() as export:
        boat.locator('#download').press('Enter')
    import zipfile
    with zipfile.ZipFile(export.value.path()) as archive:
        assert outputs[-1] in archive.read('last_ferry.py').decode()
    saved = json.loads(p.evaluate("localStorage.getItem('bytequest.save.v1')"))
    assert saved['voyage']['deployed']['b0']==outputs[-1]
    assert len(saved['voyage']['ferry']['solved'])==5
    assert not errors,errors
    print('Embedded ferry, final rule, saved progress and ZIP passed',flush=True)

def check_projects(p):
    """Check a custom run, changed inputs, independent work and export offline."""
    import zipfile
    errors = []
    p.on("pageerror", lambda error: errors.append(str(error)))
    p.set_default_timeout(15000)
    p.goto(url, timeout=120000)
    p.wait_for_selector('#predict')
    p.click('#outline')
    p.click('[data-pos26="9"]')
    p.click('#try26')
    p.click('#editor26 .cm-content')
    p.keyboard.insert_text('who = input()\nwhere = input()\nprint("Welcome")\nprint(who)\nprint("Dock")\nprint(where)')
    p.click('.trial26 summary')
    p.fill('#replies26', 'Jo Lee\nPier 3')
    p.click('#trial26')
    p.wait_for_selector('#feedback26:has-text("Practice run only")')
    assert p.inner_text('#result26') == 'Welcome\nJo Lee\nDock\nPier 3'
    assert not p.is_visible('#continue26')
    p.click('#check26')
    p.wait_for_selector('#continue26')
    assert p.inner_text('#result26').count('✓') == 3
    with p.expect_download() as export:
        p.click('#export26')
    with zipfile.ZipFile(export.value.path()) as archive:
        assert archive.read('Sample-input.txt') == b'Jo\nWest\n'
        assert b'who = input()' in archive.read('Part-1-Solution.py')

    p.click('#outline')
    p.click('[data-pos26="49"]')
    p.click('#try26')
    p.click('#editor26 .cm-content')
    p.keyboard.insert_text('def manifest(rows, cap):\n    return [r["tag"] for r in rows if 0 < r.get("weight", 0) <= cap]')
    p.click('#check26')
    p.wait_for_selector('#continue26')
    assert p.inner_text('#result26').count('✓') == 5
    print('Python projects, custom input, independent solution and ZIP passed', flush=True)

    p.click('#courses')
    p.click('[data-course="1"]')
    p.click('[data-pos26="9"]')
    p.click('#try26')
    p.click('#editor26 .cm-content')
    program = ('const who = prompt(), start = +prompt();\n'
               'console.log("Player", who);\nconsole.log("Start", start);\n'
               'console.log("Total", start + Number(prompt()));')
    p.keyboard.insert_text(program)
    before = p.inner_text('#xp')
    p.click('.trial26 summary')
    p.fill('#replies26', 'Ana Lee\n012\n4')
    p.click('#trial26')
    p.wait_for_selector('#feedback26:has-text("Practice run only")')
    assert p.inner_text('#result26') == 'Player Ana Lee\nStart 12\nTotal 16'
    assert not p.is_visible('#continue26')
    assert p.inner_text('#xp') == before
    p.click('#check26')
    p.wait_for_selector('#continue26')
    assert p.inner_text('#result26').count('✓') == 5
    with p.expect_download() as export:
        p.click('#export26')
    with zipfile.ZipFile(export.value.path()) as archive:
        assert archive.read('Sample-input.txt') == b'Jo\n8\n3\n'
        assert archive.read('Part-1-Solution.js').decode().strip() == program
    print('JavaScript score log, custom input, five checks and ZIP passed', flush=True)

    def javascript_project(number, program, lines, expected, checks):
        p.click('#outline')
        p.click(f'[data-pos26="{number - 1}"]')
        p.click('#try26')
        p.click('#editor26 .cm-content')
        assert p.inner_text('#editor26 .cm-content').strip() == ''
        p.keyboard.insert_text(program)
        before = p.inner_text('#xp')
        p.click('.trial26 summary')
        p.fill('#replies26', lines)
        p.click('#trial26')
        p.wait_for_selector('#feedback26:has-text("Practice run only")')
        assert p.inner_text('#result26') == expected, p.inner_text('#result26')
        assert p.inner_text('#xp') == before
        assert not p.is_visible('#continue26')
        p.click('#check26')
        p.wait_for_selector('#continue26')
        assert p.inner_text('#result26').count('✓') == checks
        with p.expect_download() as export:
            p.click('#export26')
        with zipfile.ZipFile(export.value.path()) as archive:
            source = archive.read('Part-1-Solution.js').decode()
            assert program in source
            if number == 20:
                assert archive.read('Sample-input.txt') == b'Night Cup\n2\n3\n4\n'
            if number == 30:
                assert 'const team =' in source and 'const index =' in source
            if number == 50:
                assert 'results(async () =>' in source
        print(f'JavaScript {number} custom input, alternate solution and export passed', flush=True)

    javascript_project(20, 'const eventName = prompt(), count = +prompt() + +prompt(), price = +prompt();\n'
                       'console.log("Event",eventName);\nconsole.log("Tickets",count);\n'
                       'console.log("Cost",price*count);\nconsole.log("Empty",!count);',
                       '007\n4\n2\n0', 'Event 007\nTickets 6\nCost 0\nEmpty false', 5)
    javascript_project(30, 'console.log("Size",team.length);\nconst row = team[index];\n'
                       'if(row){ console.log("Player",row.name); console.log("Score",row.score ?? "Pending"); }\n'
                       'else console.log("Unknown player");',
                       '[{"name":"Kai","score":0}]\n0', 'Size 1\nPlayer Kai\nScore 0', 6)
    javascript_project(40, 'function transform(a,m,b){\n  const out=[];\n'
                       '  for(const x of a) out.push(Math.max(0,x*m+b));\n  return out;\n}',
                       '[4,-2,4]\n3\n-2', '[10,0,10]', 6)
    p.set_viewport_size(dict(width=390,height=844))
    javascript_project(50, 'async function results(read,min){\n  const names=[];\n  try {\n'
                       '    for (const row of JSON.parse(await read())) {\n'
                       '      if(row.score>=min) names.push(row.name);\n    }\n'
                       '  } catch { return []; }\n  return names;\n}',
                       '[{"name":"Sky","score":5}]\n5', '["Sky"]', 9)
    assert not errors, errors


with sync_playwright() as pw:
    webkit = 'webkit' in sys.argv
    browser = pw.webkit.launch() if webkit else pw.chromium.launch(channel='chrome')
    try:
        check(browser.new_page(viewport=dict(width=1366,height=820),offline=not webkit,reduced_motion='reduce'))
        check_projects(browser.new_page(viewport=dict(width=1366,height=820),offline=not webkit,reduced_motion='reduce'))
    finally:
        browser.close()


