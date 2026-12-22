"""Real touch flows for application checks using the delivered APK assets."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "checks"))
from game_controls import choose_picker
from zipfile import ZipFile
from playwright.sync_api import sync_playwright

apk=Path(__file__).resolve().parents[2]/"outputs/ByteQuest-Android.apk"
site="https://appassets.androidplatform.net/"
with ZipFile(apk) as archive, sync_playwright() as pw:
    b=pw.chromium.launch(channel="chrome",args=["--disable-gpu"])
    p=b.new_page(viewport=dict(width=390,height=810),is_mobile=True,has_touch=True,reduced_motion="reduce")
    p.set_default_timeout(8500)
    errors=[]
    p.on("pageerror",lambda e:errors.append(str(e)))
    def route(r):
        path=r.request.url[len(site):]
        r.fulfill(body=archive.read(path),content_type="text/html" if path.endswith("html") else "text/javascript")
    p.route("**/*",route)
    def tap(q):
        p.locator(q).first.tap()
        p.wait_for_timeout(160)
        assert not errors,errors
    def lesson(pos):
        if p.is_visible(".pNavMenu"):
            tap(".pNavMenu")
            tap(".pMenuItem:nth-child(2)")
        else:tap("#courses")
        if not p.is_visible('[data-course="0"]'):tap('.courseGroup:has([data-course="0"]) .pShelf')
        tap('[data-course="0"]')
        choose_picker(p, '#phoneChapter',str(pos//10))
        tap('[data-pos26="'+str(pos)+'"]')
        tap(".pContinue")
    def submit(code,good=True):
        tap("#editor26 .cm-content")
        p.keyboard.press("Control+a")
        p.keyboard.insert_text(code)
        p.wait_for_timeout(120)
        tap("#check26")
        p.wait_for_function("document.querySelector('#feedback26').textContent.length && !document.querySelector('#feedback26').textContent.startsWith('Running')",timeout=160000)
        status=p.inner_text("#feedback26")
        print(code[:40],status[:130],flush=True)
        assert p.is_visible("#continue26")==good, status
    try:
        p.goto(site+"assets/index.html",timeout=90000)
        lesson(5)
        tap('[data-choice26]:has-text("people_aboard")')
        tap('#continue26')
        p.screenshot(path="crew-task.png")
        submit("print(3)",False)
        submit("aboard = '3'",False)
        assert "stores text" in p.inner_text("#feedback26")
        submit("aboard=1+2")
        assert 'aboard' in p.inner_text('#feedback26')
        p.screenshot(path="crew-count.png")
        tap("#continue26")
        assert "aboard" in p.inner_text("#challenge26")
        submit("print(5)",False)
        p.screenshot(path="crew-test.png")
        p.wait_for_timeout(700)
        p.reload(timeout=90000)
        p.wait_for_selector("#global11")
        lesson(5)
        assert 'aboard' in p.inner_text("#challenge26")
        submit("print(2+aboard)")
        assert "Lesson clear" in p.inner_text("#feedback26")
        p.screenshot(path="crew-result.png")
        lesson(5)
        tap('[data-choice26]:has-text("people_aboard")')
        tap('#continue26')
        submit("crew_count=3")
        tap("#continue26")
        assert "print(5)" not in p.inner_text("#editor26")
        submit("total = crew_count + 2\nprint(total)")
        assert "Practice complete" in p.inner_text("#feedback26")
        for pos,choice,code in [
            (85,"quoted fields","def solve(line):\n    import csv\n    return next(csv.reader([line]))"),
            (88,"containing commas","def solve(names):\n    import csv, io\n    out = io.StringIO()\n    csv.writer(out).writerow(names)\n    return out.getvalue().rstrip('\\r\\n')"),
            (95,"Import the function","def solve(readings):\n    from statistics import median\n    return median(readings)")]:
            lesson(pos)
            tap('[data-choice26]:has-text("'+choice+'")')
            tap('#continue26')
            submit(code)
        assert not errors,errors
        print("Name reuse, variable spacing, functional changes, restart, XP and CSV/module labs passed")
    except Exception:
        print(errors,flush=True)
        p.screenshot(path="application-error.png")
        raise
    finally:b.close()
