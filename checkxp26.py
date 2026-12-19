"""Offline scoring, reload and isolated review checks against a fresh profile."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parent.parent / 'outputs' / 'ByteQuest.html').as_uri()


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
    wait('#predict')
    replace('print("My experiment")', '#code .cm-content')
    click('#execute')
    wait('#statusText:has-text("Experiment")')
    assert read('#xp') == '0 XP'
    click('#restore')
    click('[data-guess="1"]')
    wait('#proceed')
    assert read('#xp') == '3 XP', read('#xp')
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
    wait('#hintText26 pre')
    page.reload(timeout=90000)
    if page.is_visible('#try26'):
        click('#try26')
    replace("print('Hi')")
    click('#check26')
    wait('#continue26')
    assert 'Guided' in read('#feedback26') and read('#xp') == '7 XP', read('#feedback26')
    click('#courses')
    wait('#startReview')
    before = saved()
    records = before['voyage']['learning']
    assert records['py0:stage:0']['first'] is False
    assert records['learn26_0_1::0']['attempts'] == 2
    assert records['learn26_0_1::1']['solutions'] == 1
    assert before['voyage']['lessonXP']['learn26_0_1'] == 4
    assert 'Review 3 tasks' in read('#startReview')
    print('Experiment, missed prediction, persisted retry and reveal passed', flush=True)

    page.set_viewport_size(dict(width=390, height=844))
    click('#startReview')
    for answer in ['Hello', 'Bay']:
        page.locator(".options26").get_by_text(answer, exact=True).click()
        click('#continue26')
    wait('#editor26 .cm-content')
    assert page.inner_text('#editor26 .cm-content') == 'print(Hi)'
    replace('print("Hi")')
    click('#check26')
    wait('#continue26')
    assert 'Independent recall' in read('#feedback26'),read('#feedback26')
    click('#continue26')
    wait('#repairDock')
    assert 'Next review' in read('#repairDock')
    assert not page.is_visible('#startReview')
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert read('#xp') == '7 XP'
    page.reload(timeout=90000)
    wait('#repairDock')
    after = saved()
    for field in ['wins','lessonXP','drafts','notes']:
        assert before['voyage'][field] == after['voyage'][field],field
    assert before['academy']['marks'] == after['academy']['marks']
    assert all(row['level'] == 1 for row in after['voyage']['learning'].values())
    print('Phone review, untouched drafts and next-day scheduling passed', flush=True)

    page.set_viewport_size(dict(width=1366,height=820))
    click('[data-course="0"]')
    click('[data-pos26="1"]')
    click('#try26')
    click('[data-choice26="0"]')
    click('#continue26')
    replace("print('Hi')")
    click('#check26')
    wait('#continue26')
    assert 'Practice complete' in read('#feedback26') and read('#xp') == '7 XP'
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
    assert read('#xp') == '12 XP', read('#xp')
    assert 'Guided' in read('#statusText')
    assert not errors,errors
    print('No repeat credit and original mission solution weighting passed',flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='chrome')
        try:
            check(browser.new_page(viewport=dict(width=1366,height=820), offline=True,reduced_motion='reduce'))
        finally:
            browser.close()
