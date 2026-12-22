"""Run with Playwright Python and Chrome after building the web bundle and APK."""
import base64
import csv
import io
import os
from pathlib import Path
import sys
from zipfile import ZipFile
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
outputs = Path(os.environ.get("BYTEQUEST_OUTPUT", root.parent / "outputs"))
origin = "https://appassets.androidplatform.net/"
key = "bytequest.save.v1"


def exercise(browser, mode):
    android = mode == "apk"
    mobile = mode != "desktop"
    width, height = (390, 844) if mobile else (1366, 840)
    p = browser.new_page(viewport=dict(width=width, height=height), is_mobile=mobile,
                         has_touch=mobile, device_scale_factor=1)
    p.set_default_timeout(7000)
    errors = []
    p.on("pageerror", lambda e: errors.append(e.stack))
    p.on("dialog", lambda d: (errors.append(d.message), d.dismiss()))
    if android:
        archive = ZipFile(outputs / "ByteQuest-Android.apk")
        def route(request):
            path = request.request.url.removeprefix(origin)
            if path == "favicon.ico":
                return request.fulfill(status=204)
            request.fulfill(body=archive.read(path),content_type="text/html" if path.endswith(".html") else "text/javascript")
        p.route(origin+"**",route)
        url=origin+"assets/index.html"
    else:
        url=(outputs/"ByteQuest.html").as_uri()
    def press(selector):
        node=p.locator(selector).first
        if mobile:
            node.tap()
        else:
            node.click()
    def screen(label):
        assert not errors, errors
        if os.environ.get("BYTEQUEST_SHOTS"):
            p.screenshot(path=str(Path(os.environ["BYTEQUEST_SHOTS"])/(mode+"-"+label+".png")))
        print(mode, label, flush=True)
    def lesson(index, step=0, ci=0, page="lesson", notes=None, marks=None, deployed=None):
        save=dict(version=1,idx=0,language="Python",done=[],drafts={},sound=False,
                  academy=dict(page=page,course=ci,step=step,recent={["py","js","html","css","front","react","node","back","sql","db","arch","qa","cs"][ci]:index},marks=marks or {},drafts={},reviews={}),
                  voyage=dict(notes=dict(taskDrafts=True,**(notes or {})),deployed=deployed or {}))
        p.wait_for_timeout(210)  # Let the previous editor flush its draft.
        p.evaluate("([key,v])=>localStorage.setItem(key,JSON.stringify(v))",[key,save])
        p.reload(timeout=60000)
        p.wait_for_selector(dict(lesson=".studyGrid",study26=".grid26",project11="#projectPage")[page])
        p.wait_for_timeout(150)
        assert not errors, errors
    def code():
        if mobile:
            press('[data-jump11="1"]')
        p.wait_for_selector(".cm-content:visible")
    def visible(selector):
        b=p.locator(selector).first.bounding_box()
        assert b and b["y"]>=0 and b["y"]+b["height"]<=height,(mode,selector,b)
    def setcode(value):
        p.locator(".cm-content:visible").first.focus()
        p.keyboard.press("ControlOrMeta+a")
        p.keyboard.insert_text(value)
    try:
        p.goto(url,timeout=60000)
        p.wait_for_selector("#line")
        if mobile:
            press("#line")
            press('#phoneKeys button:text-is("=")')
            assert "=" in p.input_value("#line")
            press('#phoneKeys button:text-is("Done")')
        press("#skip")
        p.wait_for_selector("#library")
        press("#settings")
        press('[data-play="toggle"]')
        assert "Recording" in p.inner_text(".logCount")
        press("#codeKeyboard")
        press("#close")
        p.evaluate("key=>localStorage.removeItem(key)",key)
        p.reload(timeout=60000)
        press("#ignite")
        press("#skip")
        p.wait_for_selector("#library")
        press("#settings")
        assert "Recording" in p.inner_text(".logCount")
        press('[data-play="view"]')
        assert "Harbour sign" in p.input_value(".playtestPanel textarea")
        press("#close")
        for index,word in [(5,"strip()"),(8,"gear[1]")]:
            lesson(index)
            press("#next13")
            assert word in p.inner_text("#page13")
            press("#next13")
            press("#back13")
            press("#jump13")
            assert p.locator("[data-try13]").count()==2
            press('[data-step="1"]')
            press('[data-step="0"]')
            screen("lesson"+str(index))
        lesson(0)
        visible(".first11 button")
        press(".first11 button:nth-child(2)")
        assert "Welcome" in p.inner_text(".reactive output")
        screen("toy")
        lesson(7,2,marks={"py0":7,"py1":7,"py7":3})
        code()
        visible(".reactive")
        assert p.locator(".cm-content:visible").first.evaluate("e=>e.value ?? e.innerText").strip()=="keys = 3"
        if mobile:
            press(".goalPeek summary")
            assert "Locked" in p.inner_text(".goalPeek")
            press(".goalPeek summary")
        press(".cm-content:visible")
        assert p.locator(".cm-content:visible").get_attribute("autocorrect")=="off"
        assert p.locator(".cm-content:visible").get_attribute("autocapitalize")=="off"
        if not mobile:
            assert p.locator(".cm-focused .cm-cursor").first.evaluate("n=>getComputedStyle(n).animationName")=="codeBlink"
        else:
            field = p.locator("textarea.cm-content:focus")
            assert field.input_value().strip() == "keys = 3"
            assert p.locator("#phoneKeys").count()==1
            press('#phoneKeys button:text-is("print()")')
            assert "print()" in p.locator(".cm-content:visible").first.evaluate("e=>e.value ?? e.innerText")
            press('#phoneKeys button:text-is("Undo")')
            assert "print()" not in p.locator(".cm-content:visible").first.evaluate("e=>e.value ?? e.innerText")
            press('#phoneKeys button:text-is("Done")')
            assert p.is_hidden("#phoneKeys")
        press("#execute")
        p.wait_for_selector(".feedback.problem")
        setcode('keys = 3\nif keys >= 3:\n    print("Open")\nelse:\n    print("Locked")')
        press("#execute")
        p.wait_for_selector(".reactive[data-state=good]")
        assert p.is_hidden("#phoneKeys")
        visible(".reactive")
        screen("gate")
        p.wait_for_selector(".celebration[open]")
        assert "Level 2 reached" in p.inner_text(".celebration")
        screen("celebration")
        press(".celebration button.subtle")
        press(".celebration .primary")
        assert "Portal open" in p.inner_text("#feedback")
        if mobile:
            press('[data-jump11="2"]')
        if mobile: visible("#proceed")
        press("#proceed")
        assert "Lists" in p.inner_text("#coach13")
        screen("next")
        press("#settings")
        assert "Recording" in p.inner_text(".logCount")
        press('[data-play="view"]')
        data=p.input_value(".playtestPanel textarea")
        records=list(csv.DictReader(io.StringIO(data)))
        assert {"view","press","run","error","complete"}<={r["event"] for r in records},records[-10:]
        assert "keys >= 3" not in data
        if android:
            p.evaluate("""() => {
              const c=new MessageChannel(); window.bridge=[];
              c.port1.onmessage=e=>bridge.push(e.data);
              window.dispatchEvent(new MessageEvent('message',{data:'bytequest-export',ports:[c.port2]}))
            }""")
            press('[data-play="export"]')
            p.wait_for_function("bridge.includes('end')")
            messages=p.evaluate("bridge")
            i=next(i for i,x in enumerate(messages) if x.startswith("file:ByteQuest-playtest-"))
            assert messages[i].endswith(".csv")
            assert base64.b64decode("".join(messages[i+1:-1])).decode().replace("\r\n","\n")==data
        else:
            with p.expect_download() as download:
                press('[data-play="export"]')
            assert download.value.path().read_bytes().decode().replace("\r\n","\n")==data
        # Check the clipboard payload without overwriting the tester's clipboard.
        p.evaluate("""() => Object.defineProperty(navigator,'clipboard',{
          configurable:true, value:{writeText:async value=>{window.copiedCSV=value}}
        }) && true""")
        press('[data-play="copy"]')
        p.wait_for_function("document.querySelector('.playtestPanel span').textContent.length>0")
        assert "Copied" in p.inner_text(".playtestPanel") and p.evaluate("copiedCSV")==data
        screen("csv")
        press("#close")
        lesson(0,page="project11",notes=dict(projectCourse=0,projectStage=0))
        press("#write11")
        assert "Start your project from scratch" in p.inner_text("#projectPage")
        assert "BAY\n5" in p.inner_text("#projectPage")
        screen("capstone1")
        lesson(0,page="project11",notes=dict(projectCourse=0,projectStage=1),deployed={"project11_0_0_work":"my_count = 42"})
        press("#write11")
        assert p.inner_text(".previous11 pre")=="my_count = 42"
        press("#carry11")
        assert p.input_value("#own11")=="my_count = 42"
        if mobile:
            press('#phoneKeys button:text-is(";")')
            assert ";" in p.input_value("#own11")
            press('#phoneKeys button:text-is("Undo")')
            assert p.input_value("#own11")=="my_count = 42"
            press('#phoneKeys button:text-is("Done")')
        screen("capstone2")
        lesson(0,page="study26",notes=dict(active26=1,recent26_0=10))
        if android:
            press('[data-jump11="1"]')
        elif p.is_visible("#try26"):
            press("#try26")
        setcode('name = input()\ndock = input()\nprint("Welcome")\nprint(name)\nprint("Dock")\nprint(dock)')
        press("#check26")
        p.wait_for_selector(".reactive .cleared")
        assert p.locator(".health progress").evaluate("n=>n.value")==0
        visible(".health")
        screen("boss")
        for ci in [1,2,8,12]:
            lesson(0,ci=ci)
            code()
            press("#execute")
            p.wait_for_selector(".feedback.correct",timeout=18000)
            screen("course"+str(ci))
        press("#settings")
        press("#codeKeyboard")
        press("#close")
        press(".cm-content:visible")
        assert p.locator(".cm-content:visible").get_attribute("autocapitalize")=="sentences"
        if mobile:
            press('#phoneKeys button:text-is("Done")')
        p.reload(timeout=60000)
        p.wait_for_selector(".studyGrid")
        press("#settings")
        assert not p.is_checked("#codeKeyboard")
        p.evaluate("""() => {
          const save=Storage.prototype.setItem;
          Storage.prototype.setItem=function(k,v){
            if(k.startsWith('bytequest-playtest-'))throw new DOMException('Quota exceeded')
            return save.call(this,k,v)
          }
        }""")
        press('[data-play="toggle"]')
        assert "Storage unavailable" in p.inner_text(".logCount")
        screen("storage")
        press("#close")
        if mobile:
            p.set_viewport_size(dict(width=915, height=412))
            p.goto("about:blank")
            p.goto(url+"#play/js/4", timeout=60000)
            p.wait_for_selector(".grid26")
            if p.is_visible("#try26"):
                press("#try26")
            if p.is_visible('[data-jump11="1"]'):
                press('[data-jump11="1"]')
            field = p.locator("textarea.cm-content:visible").first
            field.tap()
            p.wait_for_timeout(350)
            field.evaluate("e=>e.setSelectionRange(1,1)")
            original, top = field.input_value(), field.bounding_box()["y"]
            p.keyboard.type("signal")
            p.wait_for_timeout(320)
            assert field.input_value() == original[:1]+"signal"+original[1:]
            assert field.evaluate("e=>e===document.activeElement && e.selectionStart===7 && e.selectionEnd===7")
            assert field.bounding_box()["y"] == top
            screen("landscape typing")
        p.goto("about:blank")
    except Exception:
        print(errors,p.evaluate("document.body.innerText.slice(0,800)"),flush=True)
        p.screenshot(path="/tmp/bq-error-"+mode+".png")
        raise
    finally:
        p.close()
        if android:
            archive.close()


if __name__=="__main__":
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel="chrome",args=["--disable-gpu"])
        for mode in sys.argv[1:] or ["desktop","mobile","apk"]:
            exercise(browser,mode)
        # The Playwright context owns Chrome and closes it after the last page.
