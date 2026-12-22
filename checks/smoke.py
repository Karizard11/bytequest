"""Test the generated offline game in a clean desktop browser profile."""
from game_controls import choose_picker
from pathlib import Path
from playwright.sync_api import sync_playwright


def play(page):
    page.goto((Path(__file__).resolve().parents[2] / "outputs" / "ByteQuest.html").as_uri())
    page.set_default_timeout(8000)
    page.click("#map")
    page.wait_for_selector("#run")
    page.click("#settings")
    choose_picker(page, "#speed", "2")
    page.click("#close")
    page.click("#run")
    page.wait_for_selector("#log .error")
    assert "tile 1" in page.inner_text("#log")

    def solve(index):
        page.click("#map")
        page.click(f'[data-level="{index}"]')
        page.click("#hint")
        page.click("#show")
        solution = page.inner_text("#content pre")
        page.click("#try")
        page.click(".cm-content")
        page.keyboard.press("ControlOrMeta+a")
        page.keyboard.insert_text(solution)
        page.click("#run")
        page.wait_for_selector("#run:not(.stop)")
        assert page.is_visible("#next"), page.inner_text("#log")
        print(page.inner_text("#title"), page.inner_text("#lang"), "passed", flush=True)
        page.click("#review")

    for index in range(21):
        solve(index)
    page.click("#lang")
    page.click('[data-lang="JavaScript"]')
    for index in [*range(8),*range(15,21)]:
        solve(index)
    page.reload()
    page.wait_for_selector("#run")
    assert page.inner_text("#xp") == "370 XP"
    assert page.evaluate("JSON.parse(localStorage.getItem('bytequest.save.v1')).voyage.rewards.sparks")==42
    assert page.inner_text("#lang") == "JavaScript"


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="chrome")
        play(browser.new_page(reduced_motion="reduce"))
        browser.close()

