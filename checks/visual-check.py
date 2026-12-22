"""Exercise every foundation lesson in the built, offline game."""
from game_controls import choose_picker
from journey import start_python
from pathlib import Path
import json,sys,subprocess
from playwright.sync_api import sync_playwright

url=(Path(__file__).resolve().parents[2]/"outputs"/"ByteQuest.html").as_uri()
courses=json.loads(subprocess.check_output(["node","-e", """
const m={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 entryPoints:["visual-courses.js"],bundle:true,platform:"node",write:false
}).outputFiles[0].text)(m,m.exports,require)
console.log(JSON.stringify(m.exports.visualCourses.map(c=>[c.ci,c.id,c.lessons.map(r=>r.model.tasks[0].answer)])))
"""]))

def verify(page,width):
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.on("request",lambda r:errors.append(r.url) if r.url.startswith(("http:","https:")) else None)
    page.set_default_timeout(7000)
    page.goto(url,timeout=90000)
    start_python(page)
    click=page.click
    fill=page.fill
    text=page.inner_text
    def xp():
        return int(text("#xp").split()[0])
    def fits():
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    for ci,slug,answers in courses:
        click("#brand11")
        if ci!=110:
            fill("#searchLessons",slug)
        click(f"#library [data-course='{ci}']")
        click("#startVisual")
        for n,answer in enumerate(answers):
            page.wait_for_selector("#visualAnswer")
            fits()
            page.locator("#hintLab").evaluate("b=>b.click()")
            assert len(text("#labHint"))>=28
            page.locator("#hintLab").evaluate("b=>b.click()")
            if n==9:
                fill("#visualAnswer","draft")
                click(".reviewExamples > summary")
                click(".priorList summary")
                page.fill(".reviewExamples input","zzzz")
                assert "0 matches" in text(".reviewExamples")
                click("#labGuide")
                fill("#findLabTerm","zzzz")
                assert "shorter word" in text("#labDefinitions")
                fill("#findLabTerm","")
                assert page.locator("#labDefinitions details").count()==len(answers)//10
                click("#close")
                assert page.input_value("#visualAnswer")=="draft"
                click(".reviewExamples > summary")
            if ci==110:
                if n==0:
                    click(".bitRow button:last-child")
                    assert "00000001" in text("#reading")
                if n==10:
                    fill("#word","café")
                    assert "5 bytes" in text("#bytes")
                    click(".pixels button:first-child")
                    assert "9 / 64" in text("#lit")
                if n==20:
                    click("#more")
                    assert "Total 0" in text("#reading")
                if n==30:
                    choose_picker(page, "#low","XOR")
                    assert "4 / 4" in text("#pair")
                if n==40:
                    click("#stepCPU")
                    assert "Register 2" in text("#register")
                if n==49:
                    answer="LOAD 2\nADD 0\nHALT"
                    fill("#visualAnswer",answer)
                    click("#runCPU")
                    assert "Register 11" in text("#register")
                if n==50:
                    fill("#copy","B")
                    click("#storeFile")
                    fill("#copy","C")
                    click("#boot")
                    assert page.input_value("#copy")=="B"
                if n==60:
                    click("#buildCode")
                    fill("#sourceCode","print(7)")
                    click("#execute")
                    assert "Output   5" in text("#built")
                if n==70:
                    fill("#packet","41 FF")
                    assert "four pairs" in text("#decoded")
            if ci==111:
                if n==0:
                    fill("#rule","A XOR B")
                    assert "2 / 4" in text("#ruleInfo")
                if n==6:
                    answer="NOT B AND A"
                if n==10:
                    fill("#setA","Sam, Sam, Ada")
                    assert "Matching rows including repeats   3" in text("#setInfo")
                if n==20:
                    click("#tickMath")
                    assert "12 % 4 = 0" in text("#remainders")
                if n==30:
                    assert "4 → 2 → 1" in text("#halves")
                if n==40:
                    click("[data-edge='AD']")
                    assert "Moves   1" in text("#routeLab")
                    click("[data-edge='AD']")
                    click("[data-edge='AB']")
                    assert "No route" in text("#routeLab")
                if n==50:
                    for _ in range(7):
                        click("#nextCall")
                    assert "Total   6" in text("#stackRead")
            if ci==112:
                if n==0:
                    click("#sim-visit")
                    click("#sim-visit")
                    assert "Browser cache" in text("#labResult")
                if n==20:
                    choose_picker(page, "#sim-method","POST")
                    assert "201" in text("#labResult")
                if n==40:
                    choose_picker(page, "#sim-kind","Signed JWT")
                    fill("#sim-time","12")
                    assert "Expired" in text("#labResult")
            if ci==113:
                if n==10:
                    click("#sim-query")
                    page.wait_for_function("""document.querySelector('#labResult').textContent.includes('Crew ID   2')""")
                if n==20:
                    fill("#sim-comment","<b>Hi</b>")
                    assert "<b>Hi</b>" in text("#labResult")
                if n==40:
                    choose_picker(page, "#sim-user","Bo")
                    assert "Denied" in text("#labResult")
            if ci==114:
                if n==0:
                    fill("#sim-line","cd src")
                    click("#sim-run")
                    assert "/work/bay/src" in text("#labResult")
                if n==30:
                    click("#sim-into")
                    assert "Inside double" in text("#labResult")
            if ci==115 and n==20:
                assert "Counter   1" in text("#labResult")
                click("#sim-lock")
                assert "blocked" in text("#labResult")
                fill("#sim-order","ABABB")
                assert "Counter   2" in text("#labResult")
            if ci==116 and n==10:
                fill("#sim-src","2 + 3 * 4")
                assert "(+ 2 (* 3 4))" in text("#labResult")
                assert "Result   14" in text("#labResult")
            before=xp()
            guided=n==1
            if guided:
                fill("#visualAnswer","wrong")
                click("#checkLab")
                click("#revealLab")
                assert answer in text("#labSolution")
                assert "10 XP" in text("#labScore")
            # The same DOM events without waiting for hundreds of scroll animations.
            result=page.evaluate("""answer=>{
              const el=id=>document.getElementById(id)
              function check(value){
                el("visualAnswer").value=value
                el("visualAnswer").dispatchEvent(new Event("input",{bubbles:true}))
                el("checkLab").click()
                return [el("labFeedback").textContent,el("continueLab").hidden,el("xp").textContent]
              }
              return [check("!wrong!"),check(answer),check(answer)]
            }""",answer)
            fail,ok,again=result
            assert fail[0] and fail[1] and int(fail[2].split()[0])==before,(ci,n,fail)
            assert ok[0] and not ok[1] and xp()==before+10 and ok[2]==again[2],(ci,n,result)
            fits()
            if n%10==9:
                assert page.locator("#labChapter .rewardCard").count()==1
            page.locator("#continueLab").evaluate("b=>b.click()")
        assert "complete" in text("#content").lower()
        click("#close")
        assert not errors,errors
    before=xp()
    page.reload(timeout=90000)
    click("#brand11")
    assert str(sum(len(a) for _,_,a in courses))+" new lessons today" in text("#school")
    click("#library [data-course='110']")
    assert "80 / 80 complete" in text("#content").lower()
    page.locator('[data-pos26="49"]').evaluate("b=>b.click()")
    assert page.input_value("#visualAnswer").startswith("LOAD 2")
    assert before==xp() and not errors,errors
    print(width,sum(len(a) for _,_,a in courses),"positive, negative and repeat checks passed")

with sync_playwright() as pw:
    for engine in sys.argv[1:] or ["chromium","webkit"]:
        browser=pw.chromium.launch(channel="chrome") if engine=="chromium" else pw.webkit.launch()
        for width in [390,1280]:
            page=browser.new_page(viewport=dict(width=width,height=840),offline=engine=="chromium",reduced_motion="reduce")
            try:
                verify(page,width)
            except Exception:
                print(page.inner_text("body")[:600])
                raise
            finally:
                page.context.close()
        browser.close()
