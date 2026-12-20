"""Compare fresh profiles, active lessons and saved resume with local Chrome."""
from pathlib import Path
from statistics import median
import sys

from playwright.sync_api import sync_playwright


def measure(browser, path):
    page = browser.new_page(offline=True, viewport={"width": 1366, "height": 768})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.add_init_script("""let raf=window.requestAnimationFrame;window.framesSeen=0;
        window.requestAnimationFrame=f=>raf(t=>{framesSeen++;f(t)})""")
    session = page.context.new_cdp_session(page)
    session.send("Performance.enable")

    def tasks():
        metrics = session.send("Performance.getMetrics")["metrics"]
        return next(m["value"] for m in metrics if m["name"] == "TaskDuration")

    def sample():
        return page.evaluate("""()=>[performance.now(),performance.memory.usedJSHeapSize/1e6,
            document.querySelectorAll('*').length,
            document.evaluate('count(//node())', document, null, XPathResult.NUMBER_TYPE).numberValue]""")

    def idle():
        page.wait_for_timeout(400)
        page.evaluate("framesSeen=0")
        start = tasks()
        page.wait_for_timeout(1000)
        return [page.evaluate("framesSeen"), 1000 * (tasks() - start)]

    page.goto(path.as_uri(), wait_until="domcontentloaded")
    page.wait_for_selector("#ignite:visible,#predict:visible")
    row = sample() + idle()
    start = page.evaluate("performance.now()")
    if page.is_visible("#ignite"):
        page.click("#ignite")
        page.click("#depart")
        page.click("#begin")
    page.wait_for_selector("#predict")
    lesson = sample()
    row += [lesson[0] - start, *lesson[1:]] + idle()
    page.reload(wait_until="domcontentloaded")
    page.wait_for_selector("#predict")
    row += sample()
    row += page.evaluate("""async()=>{
        const start=performance.now();
        document.querySelector('#next11').click();
        const handler=performance.now()-start;
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
        return [handler,performance.now()-start];
    }""")
    page.context.close()
    assert not errors, errors
    return row


files = [Path(name).resolve() for name in (sys.argv[1:] or ["../outputs/ByteQuest.html"])]
runs = {path: [] for path in files}
with sync_playwright() as api:
    browser = api.chromium.launch(channel="chrome", args=["--enable-precise-memory-info"])
    print(browser.version, "ready ms / JS MB / elements / DOM nodes / RAF / task ms, "
          "lesson delta with same metrics, resume ms / JS MB / elements / nodes, switch handler / two RAF")
    for i in range(5):
        for path in files[::(-1 if i % 2 else 1)]:
            row = measure(browser, path)
            print(path.stat().st_size, [round(x, 2) for x in row], flush=True)
            runs[path].append(row)
    browser.close()
for path, values in runs.items():
    print(path, "median", [round(median(xs), 2) for xs in zip(*values)])
