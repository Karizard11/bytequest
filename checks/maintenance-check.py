"""Regression checks for library search, editor preferences and the embedded ferry."""
from journey import start_python
from pathlib import Path
import json
import re
import sys
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[2] / 'outputs' / 'ByteQuest.html').as_uri()

def check(p):
    errors = []
    p.on("pageerror", lambda error: errors.append(str(error)))
    p.set_default_timeout(30000)
    p.goto(url, timeout=120000)
    start_python(p)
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
    assert cards.count() == 73
    assert p.locator('.courseGroup h3').all_text_contents()[:3] == ['Start here if you’re brand new', 'Programming languages', 'Data & markup']
    assert '2 / 201' in p.locator('[data-course="0"]').first.inner_text()
    assert not p.is_visible('#make15')
    p.click('.coursesHead summary')
    assert p.is_visible('#make15')
    assert len(set(cards.evaluate_all("all => all.map(b => b.dataset.course)"))) == 73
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
    # The first model example now asks for the prediction at zero crates.
    replace('#editor26 .cm-content', '1')
    p.click('#check26')
    p.click('#continue26')
    p.wait_for_selector('#tune27')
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
    p.wait_for_selector('#try26:visible, #editor26 .cm-content:visible')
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
    start_python(p)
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
    assert p.inner_text('#result26').count('✓') == 4
    assert p.inner_text('#xp') == '70 XP'
    assert p.inner_text('.rewardStars') == '★★☆'
    p.get_by_role('button', name='6', exact=True).click()
    assert p.inner_text('#xp') == '70 XP'
    p.get_by_role('button', name='4', exact=True).click()
    assert p.inner_text('#xp') == '80 XP'
    assert p.inner_text('.rewardStars') == '★★★'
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
    assert p.inner_text('#result26').count('✓') == 6
    print('Python projects, custom input, independent solution and ZIP passed', flush=True)

    def python_project(number, program, lines, expected, checks):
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
        assert p.inner_text('#result26').strip() == expected, p.inner_text('#result26')
        assert p.inner_text('#xp') == before and not p.is_visible('#continue26')
        p.click('#check26')
        p.wait_for_selector('#continue26')
        assert p.inner_text('#result26').count('✓') == checks + 1, p.inner_text('#result26')
        with p.expect_download() as export:
            p.click('#export26')
        with zipfile.ZipFile(export.value.path()) as archive:
            source = archive.read('Part-1-Solution.py').decode()
            assert program in source
            compile(source, 'Part-1-Solution.py', 'exec')
            if number == 90:
                assert archive.read('Sample-input.csv') == b'A,2\nB,10\n'
                assert 'TemporaryDirectory' in source
        print(f'Python {number} custom input, alternate solution and export passed', flush=True)

    python_project(60, 'def cargo(rows, cap):\n    out = []\n    for row in rows:\n'
                   '        try:\n            tag, text = row.split()\n            n = int(text)\n'
                   '        except ValueError:\n            continue\n'
                   '        if n in range(1, cap + 1):\n            out.append([tag.upper(), n])\n    return out',
                   '["bad", "q 4", "b 9"]\n4', "[['Q', 4]]", 6)
    python_project(70, 'def balance(n, changes):\n    old = []\n    for step in changes:\n'
                   '        if step == "undo":\n            if old:\n                n = old.pop()\n'
                   '        elif n + step >= 0:\n            old.append(n)\n            n += step\n    return n',
                   '6\n[-2, -9, "undo"]', '6', 7)
    python_project(80, 'def duplicates(tags):\n    first, issues = {}, []\n'
                   '    for i, raw in enumerate(tags, 1):\n        key = raw.strip().upper()\n'
                   '        if key and first.setdefault(key, i) != i:\n            issues.append([key, first[key], i])\n'
                   '    return issues', '[" z ", "", "Z"]', "[['Z', 1, 3]]", 6)
    python_project(90, 'import csv, io\n\ndef dispatch(file):\n    pairs = []\n'
                   '    with open(file, newline="") as f:\n        for row in csv.reader(f):\n'
                   '            try:\n                name, priority = row\n                if name:\n'
                   '                    pairs.append((name, int(priority)))\n            except ValueError:\n                pass\n'
                   '    buf = io.StringIO()\n    pairs.sort(key=lambda p: (-p[1], p[0]))\n'
                   '    csv.writer(buf, lineterminator="\\n").writerows(pairs)\n    return buf.getvalue()',
                   'Z,1\n"Quay, East",2\nbad', '"Quay, East",2\nZ,1', 6)
    p.set_viewport_size(dict(width=390,height=844))
    python_project(100, 'import statistics\n\ndef bulletin(lines):\n    data = {}\n    for line in lines:\n'
                   '        try:\n            site, raw = line.split(",")\n            value = int(raw)\n'
                   '        except ValueError:\n            continue\n        if site.strip():\n'
                   '            data.setdefault(site.strip(), []).append(value)\n'
                   '    return {k:[statistics.median(v), v[-1]-v[-2] if len(v)>1 else None] for k,v in data.items()}',
                   '["Pier,9","Pier,4"]', "{'Pier': [6.5, -5]}", 6)
    p.set_viewport_size(dict(width=1366,height=820))

    # Case comparisons live in JavaScript now that Python 101–201 uses projects.
    p.click('#courses')
    p.click('[data-course="1"]')
    p.click('[data-pos26="140"]')
    p.click('.sandbox13 summary')
    p.click('.sandbox13 button')
    p.click('#try26')
    assert p.locator('[data-choice26]').count() == 3
    assert 'B changes from no to yes' in p.inner_text('#challenge26')
    p.click('[data-choice26]:has-text("No change")')
    assert 'Evaluate the rule twice' in p.inner_text('#feedback26')
    assert not p.is_visible('#continue26')
    p.click('[data-choice26]:has-text("No → Yes")')
    p.wait_for_selector('#continue26')
    assert 'Before → No. After → Yes.' in p.inner_text('#feedback26')
    print('Case comparison, retry clue and corrected prediction passed', flush=True)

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
    assert p.inner_text('#result26').count('✓') == 6
    with p.expect_download() as export:
        p.click('#export26')
    with zipfile.ZipFile(export.value.path()) as archive:
        assert archive.read('Sample-input.txt') == b'Jo\n8\n3\n'
        assert archive.read('Part-1-Solution.js').decode().strip() == program
    print('JavaScript score log, custom input, six checks and ZIP passed', flush=True)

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
        assert p.inner_text('#result26').count('✓') == checks + 1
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
    p.set_viewport_size(dict(width=1366,height=820))
    p.click('#courses')
    p.click('[data-course="2"]')
    p.click('[data-pos26="49"]')
    before = p.inner_text('#xp')
    p.click('.htmlExample26 summary')
    p.frame_locator('.htmlExample26 iframe').locator('h1:has-text("Ship")').wait_for()
    assert p.inner_text('#xp') == before
    p.click('#try26')
    p.click('#editor26 .cm-content')
    assert p.inner_text('#editor26 .cm-content').strip() == ''
    exhibit = ('<main><h1>Gems</h1>\n<figure><img alt="Blue stone" src="gem.svg">'
               '<figcaption>Sapphire</figcaption></figure>\n<details><summary>Terms</summary>'
               '<dl><dt>Facet</dt><dd>Flat face</dd></dl></details></main>')
    p.keyboard.insert_text(exhibit.replace('alt="Blue stone" ', ''))
    p.click('#check26')
    p.wait_for_selector('#feedback26:has-text("alt text")')
    assert not p.is_visible('#continue26')
    p.click('#reset26')
    p.click('#editor26 .cm-content')
    p.keyboard.insert_text(exhibit)
    p.click('#check26')
    p.wait_for_selector('#continue26')
    frame = p.frame_locator('#previewPane iframe')
    assert frame.locator('img').evaluate('el=>el.naturalWidth') > 0
    frame.locator('summary').press('Enter')
    assert frame.locator('dd').is_visible()
    with p.expect_download() as export:
        p.click('#export26')
    with zipfile.ZipFile(export.value.path()) as archive:
        assert exhibit in archive.read('Part-1-Solution.html').decode()
        assert archive.read('gem.svg').startswith(b'<svg')
    print('HTML 50 missing alt, keyboard disclosure and offline image export passed', flush=True)
    p.set_viewport_size(dict(width=390,height=844))
    p.click('#outline')
    p.click('[data-pos26="99"]')
    p.click('#try26')
    p.click('#editor26 .cm-content')
    p.keyboard.insert_text('<main><h1>Register</h1><label for="s">Step</label><progress id="s" max="3" value="2"></progress>'
                           '<table><caption>Places</caption><thead><tr><th scope="col">Pier</th><th scope="col">Free</th></tr></thead>'
                           '<tbody><tr><td>Oak</td><td>5</td></tr></tbody></table>'
                           '<form><label for="address">Email</label><input required name="email" id="address" type="email" aria-describedby="help">'
                           '<p id="help">For tickets</p><button type="submit">Join</button></form></main>')
    p.click('#check26')
    p.wait_for_selector('#continue26')
    field = frame.get_by_label("Email")
    assert field.input_value() == ''
    field.fill('visitor@example.org')
    # On macOS, WebKit uses Option-Tab to include buttons in keyboard navigation.
    next_control = 'Alt+Tab' if webkit and sys.platform == 'darwin' else 'Tab'
    field.press(next_control)
    assert frame.locator('button').evaluate('el=>el.matches(":focus")')
    frame.locator('button').press('Enter')
    assert field.input_value() == 'visitor@example.org'
    print('HTML 100 phone layout, explicit labels, Tab order and contained submit passed', flush=True)
    p.click('#courses')
    p.click('[data-course="3"]')
    p.click('[data-pos26="39"]')
    p.click('#try26')
    lab = p.locator('#previewPane .cssLab')
    lab.locator('.cssStatus:has-text("Match this example")').wait_for()
    assert p.inner_text('#editor26 .cm-content').strip() == ''
    assert lab.locator('button:has-text("Your CSS")').is_disabled()
    lab.locator('button:has-text("Tablet")').click()
    assert lab.locator('iframe:visible').get_attribute('title') == 'Tablet CSS preview'
    assert lab.locator('iframe:visible').count() == 1
    lab.locator('button:has-text("Full size")').click()
    assert lab.locator('.cssWindow').evaluate('el=>el.scrollWidth') >= 768
    assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    before = p.inner_text('#xp')
    css = ('.board{display:grid;grid-template-columns:1fr;gap:12px}\n'
           '@media(min-width:600px){.board{grid-template-columns:repeat(2,1fr)}}\n'
           '.board div{background:#000080;color:#fff;padding:12px}')
    p.click('#editor26 .cm-content')
    p.keyboard.insert_text(css)
    p.click('#check26')
    p.wait_for_selector('#feedback26:has-text("Desktop")')
    assert lab.get_attribute('data-screen') == '2'
    assert lab.locator('.cssMismatch').count() >= 1
    assert p.inner_text('#xp') == before
    assert not p.is_visible('#continue26')
    lab.locator('button:has-text("Target")').click()
    desktop = lab.locator('iframe:visible').content_frame.locator('.board')
    p.wait_for_function("document.querySelector('.cssLab').dataset.screen==='2'")
    def columns():
        return desktop.evaluate("el=>getComputedStyle(el).gridTemplateColumns.split(' ').length")
    from playwright.sync_api import expect
    expect(desktop).to_have_css("display","grid")
    # Target and draft frames both use display:grid. Wait for the three
    # computed tracks so Chromium does not inspect the previous draft.
    expect(desktop).to_have_css("grid-template-columns", re.compile(r"^(?:[\d.]+px ){2}[\d.]+px$"))
    assert columns() == 3
    lab.locator('button:has-text("Your CSS")').click()
    expect(desktop).to_have_css("grid-template-columns","578px 578px")
    p.click('#reset26')
    p.click('#editor26 .cm-content')
    css += '\n@media(min-width:1000px){.board{grid-template-columns:1fr 1fr 1fr}}'
    p.keyboard.insert_text(css)
    p.click('#check26')
    p.wait_for_function("""() => document.querySelector('#continue26') ||
        document.querySelector('.cssLab .cssMismatch') ||
        document.querySelector('#feedback26')?.innerText.includes('px ·')""")
    assert p.is_visible('#continue26'), p.inner_text('#feedback26') + p.inner_text('.cssLab')
    assert lab.locator('.cssScreens button:visible:has-text("✓")').count() == 3
    with p.expect_download() as export:
        p.click('#export26')
    with zipfile.ZipFile(export.value.path()) as archive:
        source = archive.read('Part-1.html').decode()
        assert 'Part-1-Solution.css' in source and 'class="board"' in source
        assert css in archive.read('Part-1-Solution.css').decode()
    print('CSS 40 phone lab, desktop failure, computed styles, alternate solution and page export passed', flush=True)
    p.set_viewport_size(dict(width=1366,height=820))
    p.click('#outline')
    p.click('[data-pos26="74"]')
    p.click('#try26')
    p.click('#editor26 .cm-content')
    p.keyboard.insert_text('button:focus-visible { outline: 3px solid navy; outline-offset: 3px; }')
    p.click('#check26')
    p.wait_for_selector('#continue26')
    controls = lab.locator('iframe:visible').content_frame
    controls.get_by_text('Reserve').press(next_control)
    expect(controls.get_by_text('Change')).to_have_css('outline-width','3px')
    print('CSS 75 keyboard focus ring passed', flush=True)
    p.click('#outline')
    p.click('[data-pos26="5"]')
    p.click('#try26')
    lab.locator('.cssStatus:has-text("Match this example")').wait_for()
    lab.locator('button:has-text("200% text")').click()
    note = lab.locator('iframe:visible').content_frame.locator('.note')
    expect(note).to_have_css("font-size","48px")
    p.click('#editor26 .cm-content')
    p.keyboard.insert_text('.note { font-size: 24px; }')
    p.click('#check26')
    p.wait_for_selector('#feedback26:has-text("200%")')
    expect(note).to_have_css("font-size","24px")
    assert lab.locator('button:has-text("200% text")').get_attribute('aria-pressed') == 'true'
    print('CSS 6 enlarged target and fixed-size rejection passed', flush=True)
    assert not errors, errors


def check_sql(p):
    import sqlite3
    import zipfile
    errors = []
    p.on("pageerror", lambda error: errors.append(str(error)))
    p.set_default_timeout(15000)
    p.goto(url, timeout=120000)
    start_python(p)
    p.click('#courses')
    p.click('[data-course="8"]')
    p.click('[data-pos26="3"]')
    p.click('#try26')
    assert p.locator('.sqlChoices table').count() == 3
    p.click('.sqlTables summary')
    assert p.locator('.sqlTables table').count() == 4
    p.click('.sqlTables summary')
    before = p.inner_text('#xp')
    p.locator('.sqlChoices button').filter(has=p.locator('td:text-is("3")')).click()
    assert 'pilot' in p.inner_text('#feedback26') and p.inner_text('#xp') == before
    p.locator('.sqlChoices button').filter(has=p.locator('td:text-is("4")')).filter(
        has_not=p.locator('td:text-is("1")')).click()
    p.click('#continue26')
    def submit(code):
        p.click('#editor26 .cm-content')
        p.keyboard.insert_text(code)
        p.click('#check26')
    submit("SELECT zone, hours FROM flights WHERE id<=4;")
    p.wait_for_selector('.sqlReport:has-text("Expanded roster")')
    assert 'Missing rows' in p.inner_text('.sqlDelta')
    assert not p.is_visible('#continue26')
    p.click('.sqlReport summary')
    assert p.locator('.sqlReport details table').count() == 4
    p.click('#reset26')
    submit('SELECT f.zone,f.hours FROM flights AS f ORDER BY f.id DESC;')
    p.wait_for_selector('#continue26')
    p.click('.sqlReport summary')
    assert 'SCAN' in p.inner_text('.sqlReport details')
    assert p.inner_text('#result26').count('✓') == 3
    assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    print('SQL 4 result prediction, extra records, query plan and alternate solution passed', flush=True)
    p.set_viewport_size(dict(width=1366,height=820))
    p.click('#outline')
    p.click('[data-pos26="37"]')
    p.click('#try26')
    submit('BEGIN; UPDATE pilots SET xp=xp WHERE id=1; ROLLBACK;')
    p.wait_for_selector('#feedback26:has-text("before ROLLBACK")')
    assert 'Missing rows' in p.inner_text('.sqlDelta') and 'Extra rows' in p.inner_text('.sqlDelta')
    assert not p.is_visible('#continue26')
    p.click('#reset26')
    submit('BEGIN; UPDATE pilots SET xp=xp+10 WHERE id=1; ROLLBACK;')
    p.wait_for_selector('#continue26')
    tables=p.locator('.sqlReport table')
    assert tables.count() == 3
    assert p.locator('.sqlChanges li').all_inner_texts() == ['ID 1 · xp changed from 40 to 50', 'ID 1 · xp changed from 50 to 40']
    assert [tables.nth(i).locator('tbody tr:first-child td').nth(3).inner_text() for i in range(3)] == ['40','50','40']
    with p.expect_download() as export:
        p.click('#export26')
    with zipfile.ZipFile(export.value.path()) as archive:
        sql = archive.read('Part-1-Solution.sql').decode()
        db = sqlite3.connect(':memory:')
        db.executescript(sql)
        assert db.execute('SELECT xp FROM pilots WHERE id=1').fetchone() == (40,)
        db.close()
    print('SQL 38 rollback, intermediate state, duplicate-aware diff and exported SQLite script passed', flush=True)
    assert not errors, errors


def check_draft_resume(p):
    """Open a previous workshop draft and verify editing, autosave and reload."""
    p.set_default_timeout(12000)
    errors=[]
    p.on("pageerror",lambda error: errors.append(str(error)))
    p.add_init_script("""if (!localStorage.getItem("bytequest.save.v1")) {
        localStorage.setItem("bytequest.save.v1",JSON.stringify({
            version:1,idx:0,language:"Python",drafts:{},done:[],
            academy:{marks:{},drafts:{},recent:{},page:"study26"},
            voyage:{
                notes:{active26:1,recent26_0:4,step26_learn26_0_3py14:1,curriculum13:1,notebook:true},
                drafts:{learn26_0_3py14_sequence_app1:"print(42)"}
            }
        }))
    }""")
    p.goto(url,timeout=90000)
    editor=p.locator("#editor26 .cm-content")
    assert editor.inner_text().strip()=="print(42)"
    if p.is_visible("#try26"): p.click("#try26")
    editor.click()
    p.keyboard.press("ControlOrMeta+a")
    p.keyboard.insert_text("print(43)")
    p.wait_for_function("""() => JSON.parse(localStorage.getItem("bytequest.save.v1"))
        .voyage.drafts["learn26_0_3:py14:1"]==="print(43)" """)
    p.reload(timeout=90000)
    assert editor.inner_text().strip()=="print(43)"
    assert not errors,errors
    print("Workshop draft conversion, edit and reload passed",flush=True)

with sync_playwright() as pw:
    webkit = 'webkit' in sys.argv
    browser = pw.webkit.launch() if webkit else pw.chromium.launch() if 'chromium' in sys.argv else pw.chromium.launch(channel='chrome')
    try:
        check_draft_resume(browser.new_page(offline=not webkit,reduced_motion="reduce"))
        check(browser.new_page(viewport=dict(width=1366,height=820),offline=not webkit,reduced_motion='reduce'))
        check_sql(browser.new_page(viewport=dict(width=390,height=844),offline=not webkit,reduced_motion='reduce'))
        check_projects(browser.new_page(viewport=dict(width=1366,height=820),offline=not webkit,reduced_motion='reduce'))
    finally:
        browser.close()


