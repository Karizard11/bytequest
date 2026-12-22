"""Exercise the catalogue, family switcher, project links and Arcade offline."""
from game_controls import choose_picker
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

url=(Path(__file__).resolve().parents[2]/"outputs"/"ByteQuest.html").as_uri()

def verify(page):
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.on("request",lambda r:errors.append(r.url) if r.url.startswith(("http:","https:")) else None)
    page.set_default_timeout(8000)
    page.goto(url,timeout=90000)
    page.click("#skip")
    click=page.click
    def fits():
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    click("#courses")
    page.wait_for_selector(".starterShelf")
    assert page.get_attribute("#courses","aria-current")=="page"
    assert page.locator(".coreStop").count()==9
    assert page.locator(".courseFamily").count()==5
    assert page.locator("#library [data-course]").count()==73
    fits()
    # Only the core and language shelves start open. The rest sit under one toggle.
    assert page.locator("details.moreCourses:not([open])").count()==1
    click("details.moreCourses > summary")
    fits()
    click(".courseFamily:has([data-course='16']) summary")
    fits()
    click("[data-course='16']")
    choose_picker(page, "#relatedCourse","33")
    assert "JavaScript" in page.inner_text("#content h2")
    click("#close")
    click(".courseFamily:has([data-course='104']) summary")
    click("[data-course='104']")
    choose_picker(page, "#relatedCourse","105")
    assert "Language models" in page.inner_text("#content h2")
    click("#close")
    page.fill("#searchLessons","Debugging for beginners")
    click("[data-course='55']")
    assert "Debugging" in page.inner_text("#content h2")
    click("#close")
    page.fill("#searchLessons","Language models")
    click("[data-course='105']")
    click("#close")
    click("#clearCourse11")
    click("[data-course='49']")
    click(".linkedProjects summary")
    click("[data-linked-path='56']")
    assert "Terminal" in page.inner_text("#content h2")
    click("#close")
    click("#studio")
    assert page.locator(".studioCard").count()==45
    assert "Build on your computer" in page.text_content(".studioCards")
    fits()
    for game in ["Ferry","Cargo","Rally"]:
        click("#map")
        click("#arcade"+game)
        page.wait_for_selector("#v8")
        assert page.get_attribute("#map","aria-current")=="page"
        click("#courses")
        page.wait_for_selector(".starterShelf")
    assert not errors,errors

with sync_playwright() as pw:
    for engine in sys.argv[1:] or ["chromium","webkit"]:
        browser=pw.chromium.launch(channel="chrome") if engine=="chromium" else pw.webkit.launch()
        for width in [390,1280,320]:
            page=browser.new_page(viewport={"width":width,"height":844},offline=engine=="chromium",reduced_motion="reduce")
            try:
                verify(page)
                print(engine,width,"passed",flush=True)
            except Exception:
                print(page.inner_text("body")[:500])
                raise
            finally:
                page.context.close()
        browser.close()
