"""Check the installed browser workers and play a project in each lab at phone width."""
from game_controls import editor_text
from journey import start_python
import json
from pathlib import Path
import subprocess
import sys
import zipfile
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[2] / "outputs" / "ByteQuest.html").as_uri()
cases = json.loads(subprocess.check_output(["node","tests/field.test.cjs","--cases"]))
assert len(cases) == 1105
assert sum(bool(t.get("led")) for t in cases) == 30

def workers(page):
    source = subprocess.check_output(["node","-e", """
    process.stdout.write(require('esbuild').buildSync({entryPoints:['runner.js'],format:'iife',
        globalName:'LabTest',bundle:true,write:false}).outputFiles[0].text)
    """]).decode()
    page.add_script_tag(content=source)
    for start in range(0,len(cases),40):
        errors=page.evaluate("""async items=>{
          const errors=[]
          for(const {id,l,spec,answer,start,sample,led} of items){
            const lab=spec.fieldLab
            const run=(code,s=spec)=>LabTest.executeLesson(document.createElement('div'),l,code,s).result
            const r=await run(answer)
            if(r.error||r.view==null||r.output.split("✓").length!==4)errors.push([id,r.error||"incomplete results"])
            if(["ds","algo"].includes(lab.kind)&&!r.view?.cost)errors.push([id,"missing trace"])
            if(led){
              const d=await run(sample,{fieldLab:{...lab,practice:true,cases:lab.cases.slice(0,1)}})
              if((d.view?.events||d.view)?.map(row=>row.led).join(" ")!==led)errors.push([id,"LED trace",d])
            }
            if(l.science){
              if(!(await run(start||"def solve(x): return 'wrong'")).error)errors.push([id,"bad answer accepted"])
              const demo=await run(sample,{fieldLab:{...lab,practice:true,cases:lab.cases.slice(0,1)}})
              if(demo.error)errors.push([id,demo.error])
              if(lab.reportKeys&&lab.blind&&id.endsWith("9")){
                const key=lab.reportKeys[0]
                const wrong=answer.replace('"'+key+'":','"extra_'+key+'":')
                if(!(await run(wrong)).error?.includes("key names"))errors.push([id,"key diagnostic"])
                const report=/return (\{\\n[\\s\\S]*\\n    \})$/
                const reverse=answer.replace(report,"return dict(reversed(list($1.items())))")
                if(reverse===answer||(await run(reverse)).error)errors.push([id,"reordered report"])
                const changed=answer.replace(report,'return {**$1, "'+key+'": "wrong value"}')
                if(!(await run(changed)).error?.includes("calculation for '"+key+"'"))errors.push([id,"value diagnostic"])
              }
            }
          }
          return errors
        }""", cases[start:start+40])
        assert not errors,errors[:3]
    print("All 1,105 solutions, 30 LED predictions and Python examples passed",flush=True)
    def challenge(name,src):
        task=next(t for t in cases if t["id"]==name)
        src=src.replace("def solve(","def "+task["spec"]["fieldLab"].get("entry","solve")+"(")
        return page.evaluate("""async ([t,src])=>LabTest.executeLesson(document.createElement('div'),t.l,src,t.spec).result""",[task,src])
    assert challenge("data44","import pandas as pd\ndef solve(x):\n    return pd.read_csv(x)['value'].median()")["error"]==""
    assert "budget" in challenge("algo93","def solve(x):\n    for a in x:\n        for b in x:\n            total=a+b\n    return min(x)")["error"]
    assert "bus" in challenge("i2c23","def solve(x): return x[1][0]")["error"]
    assert challenge("modbus5","def solve(x):\n    p=[x[0],3,0,0,0,2]\n    return bus.exchange(p+crc(p))[0]")["view"]["events"][0]==["TX",7,3,0,0,0,2,196,109]

def play(p):
    def enter(ci,pos):
        p.click("#courses")
        card=p.locator(f'[data-course="{ci}"]')
        if not card.is_visible():
            p.locator(".courseFamily",has=card).locator("summary").first.click()
        card.click()
        p.click(f'[data-pos26="{pos}"]')
        p.click("#try26")
    def write(text,editor="#editor26"):
        p.click(editor+" .cm-content")
        p.keyboard.press("ControlOrMeta+a")
        p.keyboard.insert_text(text)
    for t in cases:
        if t["p"]!=9:
            continue
        kind=t["spec"]["fieldLab"]["kind"]
        print("Project",kind,flush=True)
        enter(t["ci"],9)
        p.wait_for_selector(".fieldLab")
        assert p.locator(".fieldLab option").count()==1
        before=p.inner_text("#xp")
        write(t["answer"])
        if kind=="arduino":
            p.click(".fieldLab summary")
            p.uncheck(".fieldLab input[type=checkbox]")
            p.locator(".fieldLab input[type=range]").press("End")
            assert "[125,0,1023,0]" in p.inner_text(".fieldLab pre")
        if kind!="regex":
            example=p.get_by_role("button",name="Run worked example")
            draft=editor_text(p, "#editor26 .cm-content")
            example.click()
            p.wait_for_selector('.opsPractice:has-text("Worked example ·")')
            assert not p.locator(".opsPractice .opsWarn").count(),kind
            assert not p.locator(".opsPractice .fieldResults").count(),kind
            assert editor_text(p, "#editor26 .cm-content")==draft
            assert p.inner_text("#xp")==before
            p.get_by_role("button",name="Try draft",exact=True).click()
        p.wait_for_selector('.opsPractice:has-text("Draft ·")')
        assert p.inner_text("#xp")==before
        lab=t["spec"]["fieldLab"]
        if lab.get("reportKeys"):
            assert p.locator(".opsPractice .fieldResults dt").count()==len(lab["reportKeys"]),kind
            assert "Missing key" not in p.inner_text(".opsPractice"),kind
        if kind in ("pi","arduino","stm32","ds","algo"):
            p.wait_for_selector(".fieldStep")
            p.locator(".fieldStep input").press("ArrowRight")
            assert "2 /" in p.inner_text(".fieldStep")
        if kind=="regex":
            p.wait_for_selector(".fieldMatch mark")
        p.click("#check26")
        p.wait_for_selector("#continue26")
        assert p.inner_text("#result26").count("✓")==3
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),kind
        if kind=="pi":
            p.get_by_role("button",name="0",exact=True).click()
            with p.expect_download() as download:
                p.click("#export26")
            with zipfile.ZipFile(download.value.path()) as z:
                assert len(json.loads(z.read("Scenarios.json")))==3
                assert "LED(17)" in z.read("Part-1-Solution.py").decode()
    enter(43,4)
    write("0 1 0 0")
    p.click("#check26")
    p.wait_for_selector("#feedback26:has-text('tick 3')")
    write("0 1 1 0")
    p.click("#check26")
    p.wait_for_selector("#continue26")
    print("Board prediction and correction passed",flush=True)
    for t in cases:
        if t["p"]!=100:
            continue
        p.click("#findAll")
        p.fill("#query11",t["brief"])
        p.click(f'[data-go11="project11/{t["ci"]}/0"]')
        p.click('[data-task11="1"]')
        p.wait_for_selector("#projectEditor")
        write(t["answer"],"#projectEditor")
        p.click("#verify11")
        p.wait_for_selector("#pass11")
        assert p.inner_text("#report11").count("✓")>=3
        print("Capstone",t["id"],flush=True)

with sync_playwright() as pw:
    webkit="webkit" in sys.argv
    b=pw.webkit.launch() if webkit else pw.chromium.launch(channel=None if "chromium" in sys.argv else "chrome")
    errors=[]
    p=b.new_page(viewport=dict(width=390,height=844),offline=not webkit,reduced_motion="reduce")
    p.set_default_timeout(20000)
    p.on("pageerror",lambda error:errors.append(str(error)))
    p.on("request",lambda req:errors.append(req.url) if req.url.startswith(("http:","https:")) else None)
    try:
        p.goto(url,timeout=90000)
        start_python(p)
        if "ui" not in sys.argv:
            workers(p)
        play(p)
        assert not errors,errors
    except Exception:
        print(errors[:4],p.locator("body").inner_text()[-650:])
        raise
    finally:
        b.close()
