"""Offline scoring, reload and isolated review checks against a fresh profile."""
from game_controls import editor_text
from journey import start_python
from pathlib import Path
import json
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[2] / 'outputs' / 'ByteQuest.html').as_uri()


def check(page):
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(12000)
    click = page.click
    read = page.inner_text
    wait = page.wait_for_selector

    def saved():
        return json.loads(page.evaluate("localStorage.getItem('bytequest.save.v1')"))

    def replace(text, editor='#editor26 .cm-content'):
        click(editor)
        page.keyboard.press('ControlOrMeta+a')
        page.keyboard.insert_text(text)

    page.goto(url, timeout=90000)
    start_python(page)
    replace('print("My experiment")', '#code .cm-content')
    click('#execute')
    wait('#feedback:has-text("Explorer Bonus")')
    assert read('#xp') == '10 XP'
    click('#restore')
    click('[data-guess="1"]')
    wait('#proceed')
    assert read('#xp') == '10 XP', read('#xp')
    click('#outline')
    click('[data-pos26="1"]')
    click('#try26')
    click('[data-choice26="1"]')
    wait('#feedback26:not(:empty)')
    page.reload(timeout=90000)
    click('#try26')
    click('[data-choice26="0"]')
    click('#continue26')
    click('#hint26')
    click('#hint26')
    click('#hintText26 summary'); wait('#hintText26 pre')
    page.reload(timeout=90000)
    page.wait_for_selector('#try26:visible, #editor26 .cm-content:visible')
    if page.is_visible('#try26'):
        click('#try26')
    replace("print('Hi')")
    click('#check26')
    wait('#continue26')
    assert 'Guided' in read('#feedback26') and read('#xp') == '20 XP', read('#feedback26')
    click('#courses')
    wait('#startReview')
    before = saved()
    records = before['voyage']['learning']
    assert records['py0:stage:0']['first'] is False
    assert records['learn26_0_1::0']['attempts'] == 2
    assert records['learn26_0_1::1']['solutions'] == 1
    assert before['voyage']['lessonXP']['learn26_0_1'] == 10
    assert 'Squash 3 glitches' in read('#startReview')
    print('Experiment, missed prediction, persisted retry and reveal passed', flush=True)

    page.set_viewport_size(dict(width=390, height=844))
    click('#startReview')
    for answer in ['Hello', 'Bay']:
        page.locator(".options26").get_by_text(answer, exact=True).click()
        click('#continue26')
    wait('#editor26 .cm-content')
    assert editor_text(page, '#editor26 .cm-content') == 'print(Hi)'
    replace('print("Hi")')
    click('#check26')
    wait('#continue26')
    assert 'Independent recall' in read('#feedback26'),read('#feedback26')
    click('#continue26')
    wait('#repairDock')
    assert 'Next review' in read('#repairDock')
    assert not page.is_visible('#startReview')
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert read('#xp') == '35 XP'
    page.reload(timeout=90000)
    wait('#repairDock')
    after = saved()
    for field in ['wins','lessonXP','drafts','notes']:
        assert before['voyage'][field] == after['voyage'][field],field
    assert before['academy']['marks'] == after['academy']['marks']
    assert all(row['level'] == 1 for row in after['voyage']['learning'].values())
    print('Phone review, untouched drafts and next-day scheduling passed', flush=True)

    page.set_viewport_size(dict(width=1366,height=820))
    click("#courses")
    click('[data-course="0"]')
    click('[data-pos26="1"]')
    click('#try26')
    click('[data-choice26="0"]')
    click('#continue26')
    replace("print('Hi')")
    click('#check26')
    wait('#continue26')
    assert 'Practice complete' in read('#feedback26') and read('#xp') == '35 XP'
    click('#outline')
    click('[data-pos26="0"]')
    click('[data-step="2"]')
    click('#hintStudy')
    click('#workedSolution summary')
    wait('#workedSolution pre')
    click('#close')
    replace('print("Welcome Byte")','#code .cm-content')
    click('#execute')
    wait('#proceed')
    assert read('#xp') == '60 XP', read('#xp')
    assert '+25 XP' in read('#statusText')
    assert not errors,errors
    print('No repeat credit and original mission full XP after help passed',flush=True)


def goals(page):
    """Restore a chapter with nine passes, then finish its project on a phone."""
    import zipfile
    page.set_default_timeout(12000)
    page.goto(url,timeout=90000)
    start_python(page)
    page.click('#courses')
    page.click('[data-reward="open"]')
    page.click('[data-reward="goal1"]')
    page.click('#close')
    page.wait_for_function("""() => JSON.parse(localStorage.getItem('bytequest.save.v1')).voyage.rewards.goal===1""")
    page.evaluate("""() => {
      const k='bytequest.save.v1', data=JSON.parse(localStorage.getItem(k))
      for(const key of ['py0','py1','py2']) data.academy.marks[key]=7
      for(const n of [1,3,5,6,7,8]) data.voyage.wins['learn26_0_'+n]=true
      localStorage.setItem(k,JSON.stringify(data))
    }""")
    page.reload(timeout=90000)
    page.click('[data-course="0"]')
    page.click('[data-pos26="9"]')
    page.click('#try26')
    page.click('#editor26 .cm-content')
    program='person, place = input(), input()\nprint("Welcome")\nprint(person)\nprint("Dock")\nprint(place)'
    page.keyboard.insert_text(program)
    page.click('#check26')
    page.wait_for_selector('#continue26')
    assert 'Daily goal reached' in page.inner_text('#feedback26')
    assert 'Skills practised' in page.inner_text('#actions26')
    assert 'Crew welcome board' in page.inner_text('#actions26')
    assert page.inner_text('#xp') == '250 XP'
    with page.expect_download() as export:
        page.get_by_role('button',name='Export chapter portfolio').click()
    with zipfile.ZipFile(export.value.path()) as z:
        assert z.read('Project.py').decode() == program
        assert 'Your first program' in z.read('Chapter.txt').decode()
    page.get_by_role('button',name='4',exact=True).click()
    page.click('#courses')
    assert 'Goal met today' in page.inner_text('[data-rewards="summary"]')
    page.click('[data-reward="open"]')
    page.click('[data-reward="theme1"]')
    page.click('[data-reward="gear1"]')
    assert page.is_enabled('[data-reward="theme3"]')
    assert '1 day streak' in page.inner_text('[data-rewards="full"]')
    assert '5 Sparks' in page.inner_text('[data-rewards="full"] .rewardRow')
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    assert page.evaluate("document.querySelector('#content').scrollWidth <= document.querySelector('#content').clientWidth+1")
    page.click('#close')
    page.reload(timeout=90000)
    page.wait_for_selector('[data-reward="open"]')
    assert page.inner_text('#xp') == '260 XP'
    assert page.locator('html').get_attribute('data-palette') == '1'
    page.click('[data-reward="open"]')
    assert page.locator('[data-reward="gear1"]').get_attribute('aria-pressed') == 'true'
    page.click('#close')
    page.click('[data-course="0"]')
    assert '★★★' in page.inner_text('[data-pos26="9"]')
    page.click('[data-pos26="9"]')
    page.click('#try26')
    page.click('#check26')
    page.wait_for_selector('#continue26')
    assert 'Bonus complete' in page.inner_text('#actions26')
    assert not page.is_visible('[data-edge]')
    assert page.inner_text('#xp') == '260 XP'
    print('Phone goal, mixed chapter, project ZIP, stars, gear, theme, reload and replay passed',flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='chrome')
        try:
            check(browser.new_page(viewport=dict(width=1366,height=820), offline=True,reduced_motion='reduce'))
            goals(browser.new_page(viewport=dict(width=390,height=844),offline=True,reduced_motion='reduce'))
        finally:
            browser.close()
