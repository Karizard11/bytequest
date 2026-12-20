"""Run against the rebuilt offline page with bundled Playwright browsers."""
from journey import start_python
from pathlib import Path
import sys
import zipfile
from playwright.sync_api import sync_playwright

url=(Path(__file__).resolve().parents[2]/"outputs"/"ByteQuest.html").as_uri()

def verify(page):
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.on("request",lambda r:errors.append(r.url) if r.url.startswith(("http:","https:")) else None)
    page.set_default_timeout(9000)
    page.goto(url,timeout=90000)
    start_python(page)
    click=page.click
    read=page.inner_text
    def run(code):
        click("#editor26 .cm-content")
        page.keyboard.press("ControlOrMeta+a")
        page.keyboard.insert_text(code)
        click("#check26")
        page.wait_for_selector("#check26:enabled")
        page.wait_for_selector("#feedback26 .tip13")
    def record():
        return page.evaluate("JSON.parse(localStorage.getItem('bytequest.save.v1'))?.voyage?.learning")
    click("#outline")
    click('[data-pos26="3"]')
    click("#guidebook")
    assert "Variable" in read("#content")
    click("#close")
    click("#try26")
    click('[data-choice26="2"]')
    click("#continue26")
    before=record()
    assert "Spotlight" in read("#hint26")
    click("#nudge26")
    assert read("#hintText26") and before==record()
    run('print("welcome")\nprint("Aboard")')
    assert "Yours" in read("#feedback26") and "Goal" in read("#feedback26")
    run('name="Bay"\nprint(Name)')
    assert "Capitalization" in read("#feedback26"), read("#feedback26")
    assert page.locator("#editor26 .error13").count()
    click("#fix13")
    page.wait_for_function("document.querySelector('#editor26').contains(document.activeElement)")
    run("print(Welcome)")
    assert "quotes" in read("#feedback26")
    assert page.locator("#feedback26 .engine13").count()
    click("#hint26")
    assert "Co-op Fix" in read("#hint26")
    click("#hint26")
    click("#hintText26 summary")
    assert "Welcome" in read("#hintText26")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    click("#courses")
    click("#paths")
    click('[data-path="1"]')
    click('[data-visit="50"]')
    click('[data-pos26="0"]')
    click('#teach26 .first11 button:nth-child(2)')
    assert "route" in read("#teach26 .first11 output")
    click("#guidebook")
    assert "Branch" in read("#content")
    click("#close")
    click("#courses")
    click('[data-course="1"]')
    click('[data-pos26="113"]')
    click("#try26")
    click("#editor26 .cm-content")
    page.keyboard.press("ControlOrMeta+a")
    page.keyboard.insert_text("function fillReadings(readings) { return readings.map(n => n ?? -1); }")
    click(".trial26 summary")
    assert page.input_value("#replies26")=="[null,0,null]"
    before=record()
    page.fill("#replies26","[")
    click("#trial26")
    assert "line 1" in read("#feedback26")
    page.fill("#replies26","[37,null,0]")
    click("#trial26")
    page.wait_for_function("document.querySelector('#feedback26').innerText.includes('Practice run only')")
    assert "37" in read("#result26") and "-1" in read("#result26")
    assert before==record() and not page.locator("#continue26").is_visible()
    click("#check26")
    page.wait_for_selector("#continue26")
    click("#courses")
    for number, lesson, text in [(2,73,"selected"),(3,23,"flex-direction"),(8,12,"COALESCE")]:
        click(f'[data-course="{number}"]')
        click(f'[data-pos26="{lesson-1}"]')
        click('[data-step="2"]')
        assert text in read(".missionExample pre")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        click("#courses")
    click('[data-course="2"]')
    click('[data-pos26="3"]')
    click("#try26")
    click("#editor26 .cm-content")
    page.keyboard.press("ControlOrMeta+a")
    page.keyboard.insert_text("<h2>Preview only</h2>")
    before=record()
    click("#tryDraft26")
    page.wait_for_function("document.querySelector('#feedback26').innerText.includes('Practice only')")
    assert page.frame_locator("#previewPane iframe").locator("h2").inner_text()=="Preview only"
    assert before==record() and not page.locator("#continue26").is_visible()
    click("#courses")
    click('[data-course="3"]')
    click('[data-pos26="99"]')
    assert "--sea" in read("#teach26")
    click("#try26")
    assert "var(--ink)" in read("#challenge26")
    click("#editor26 .cm-content")
    page.keyboard.insert_text(".board { display: block }")
    before=record()
    click("#tryDraft26")
    page.wait_for_function("document.querySelector('#feedback26').innerText.includes('Practice only')")
    assert before==record() and not page.locator("#continue26").is_visible()
    assert page.locator(".cssMismatch").count()>0
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    click("#editor26 .cm-content")
    page.keyboard.press("ControlOrMeta+a")
    page.keyboard.insert_text("""body { --ink: navy }
.toolbar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; padding:16px }
.badge { background:var(--ink); color:white; border-radius:12px }
h2 { color:var(--ink) }
.board { display:grid; grid-template-columns:1fr; gap:12px }
@media (min-width:640px) { .board { grid-template-columns:repeat(2,1fr) } }
button:focus-visible { outline:3px solid navy; outline-offset:3px }""")
    click("#check26")
    page.wait_for_selector("#continue26")
    frame=page.frame_locator('iframe[title="Phone CSS preview"]')
    page.get_by_role("button", name="Full size",exact=True).click()
    frame.locator("input").fill("3")
    frame.locator("button").click()
    assert frame.locator("input").input_value()=="1"
    frame.locator("summary").first.click()
    assert frame.locator("details[open]").count()==1
    with page.expect_download() as download:
        click("#export26")
    with zipfile.ZipFile(download.value.path()) as archive:
        assert archive.testzip() is None
        def content(name):
            return archive.read(next(n for n in archive.namelist() if n.endswith(name))).decode()
        assert 'href="Part-1-Solution.css"' in content("Part-1.html")
        assert '<button type="reset"' in content("Part-1.html")
        assert "repeat(2,1fr)" in content("Part-1-Solution.css")
        assert "640px" in content("Review.txt")
    click("#courses")
    click('[data-course="8"]')
    click('[data-pos26="97"]')
    click("#try26")
    page.get_by_text("Compare plans before and after an index",exact=True).click()
    click("#editor26 .cm-content")
    page.keyboard.insert_text("CREATE INDEX by_zone ON flights(zone);\nSELECT hours FROM flights WHERE zone = 'Ice';")
    before=record()
    click("#tryDraft26")
    page.wait_for_selector("#previewPane .indexComparison")
    assert "SCAN flights" in read(".indexComparison")
    assert "SEARCH flights USING INDEX by_zone" in read(".indexComparison")
    assert not page.locator("#continue26").is_visible() and before==record()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    click("#editor26 .cm-content")
    page.keyboard.press("ControlOrMeta+a")
    page.keyboard.insert_text("SELECT name, xp FROM pilots WHERE id=3;")
    click("#check26")
    page.wait_for_selector("#continue26")
    assert "Ada" in read("#previewPane")
    click("#courses")
    click('[data-course="1"]')
    click('[data-pos26="50"]')
    assert "DOM" in read("#teach26")
    click("#try26")
    click("#editor26 .cm-content")
    page.keyboard.insert_text("Mon")
    click("#check26")
    click("#continue26")
    if page.locator("#try26").is_visible():
        click("#try26")
    assert "Departures" in read("#challenge26")
    click("#editor26 .cm-content")
    page.keyboard.press("ControlOrMeta+a")
    page.keyboard.insert_text('document.querySelector("#title").textContent = "Departures";')
    page.get_by_role("button",name="Try page",exact=True).click()
    page.wait_for_function("document.querySelector('#feedback26').innerText.includes('Try the page')")
    assert page.frame_locator("#previewPane iframe").locator("h2").inner_text()=="Departures"
    assert not page.locator("#continue26").is_visible()
    click("#check26")
    page.wait_for_selector("#continue26")
    for ci, lesson, snippet in [(1,116,"trim"),(14,102,"null"),(56,1,"pwd"),(57,3,"git switch")]:
        if ci>=55:
            click("#studio")
            click(f'[data-act="track26:{ci-55}"]')
        else:
            click("#courses")
            click(f'[data-course="{ci}"]')
        click(f'[data-pos26="{lesson-1}"]')
        assert snippet in read("#teach26 .skillExample26")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        if ci==56:
            click("#try26")
            text=read("#challenge26")
            assert "• app/.version" in text and "3.10" in text and "Environment variables" in text
            assert '{"files"' not in text
    click("#studio")
    click('[data-act="track26:0"]')
    click('[data-pos26="0"]')
    assert "NameError" in read("#teach26")
    assert "def solve" not in read("#teach26")
    click("#try26")
    click("#editor26 .cm-content")
    page.keyboard.insert_text("7")
    click("#check26")
    click("#continue26")
    if page.locator("#try26").is_visible():
        click("#try26")
    assert "result = X" in read("#editor26 .cm-content")
    click("#check26")
    page.wait_for_selector("#check26:enabled")
    click("#feedback26 .engine13 summary")
    assert "NameError" in read("#feedback26")
    assert "Capitalization" in read("#feedback26")
    click("#editor26 .cm-content")
    page.keyboard.press("ControlOrMeta+a")
    page.keyboard.insert_text("result = x")
    click("#check26")
    page.wait_for_selector("#continue26")
    click("#courses")
    click('[data-course="0"]')
    click('[data-pos26="200"]')
    assert "trip journal" in read("#teach26").lower()
    click("#try26")
    assert "trips.json" in read("#challenge26")
    assert "def journal(" in page.text_content(".fieldLab details")
    assert page.locator(".fieldLab option").count()==1
    click("#editor26 .cm-content")
    page.keyboard.insert_text('def app(lines):\n    return "5"')
    page.get_by_role("button",name="Try draft",exact=True).click()
    page.wait_for_selector(".opsPractice .opsWarn")
    assert "trips.json" in read(".opsPractice")
    assert not page.locator("#continue26").is_visible()
    click("#editor26 .cm-content")
    page.keyboard.press("ControlOrMeta+a")
    page.keyboard.insert_text('def app(lines):\n    trips = journal("trips.json", lines)\n    if trips is None:\n        return "Check file"\n    active = until_quit(lines)\n    return respond(trips, active[-1] if active else "list")')
    click("#check26")
    page.wait_for_selector("#continue26")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    with page.expect_download() as download:
        click("#export26")
    with zipfile.ZipFile(download.value.path()) as archive:
        assert archive.testzip() is None
        for name in ["app.py","test_project.py","checks.json","Part-1-Solution.py"]:
            entry=next(n for n in archive.namelist() if n.endswith(name))
            if name.endswith("Solution.py"):
                assert "trips = journal" in archive.read(entry).decode()
    assert not errors,errors

with sync_playwright() as pw:
    for engine in sys.argv[1:] or ["chromium","webkit"]:
        browser=pw.chromium.launch(channel="chrome") if engine=="chromium" else pw.webkit.launch()
        for width in [390,1280]:
            page=browser.new_page(viewport={"width":width,"height":844},offline=engine=="chromium",reduced_motion="reduce")
            try:
                verify(page)
                print(engine,width,"passed",flush=True)
            except Exception:
                print(page.inner_text("body")[-700:])
                raise
            finally:
                page.context.close()
        browser.close()
