"""Test the built offline application. Requires Playwright and local Chrome."""
from pathlib import Path
import subprocess
import json
import sys
import zipfile
from playwright.sync_api import sync_playwright

url=(Path(__file__).resolve().parent.parent/"outputs"/"ByteQuest.html").as_uri()
design="design" in sys.argv
framework="framework" in sys.argv
portable="portable" in sys.argv
series="series" in sys.argv or framework or portable
cases=json.loads(subprocess.check_output(["node","series.test.cjs" if series else "design.test.cjs" if design else "workshop.test.cjs","--cases"]))
if series:
    cases=[t for t in cases if (85<=t["ci"]<100 if portable else 70<=t["ci"]<85 if framework else not 70<=t["ci"]<100)]
assert len(cases)==(1575 if framework or portable else 2100 if series else 1500 if design else 1216)

def workers(p):
    source=subprocess.check_output(["node","-e", """
    process.stdout.write(require('esbuild').buildSync({entryPoints:['runner.js'],format:'iife',
      globalName:'RunnerTest',bundle:true,write:false}).outputFiles[0].text)
    """]).decode()
    p.add_script_tag(content=source)
    failures=[]
    if series:
        for t in cases:
            t["series"]=True
    selected=sorted((t for t in cases if not t.get("lab")),key=lambda t:t["id"] not in ["php","ruby","react","front","three","blender"])
    for i in range(0,len(selected),20):
        result=p.evaluate("""async items=>{
          const host=document.createElement("div")
          document.body.append(host)
          const errors=[]
          for(const t of items){
            const run=async code=>{
              const job=RunnerTest.executeLesson(host,t.l,code,t.spec)
              const result=await job.result
              job.cancel()
              return result
            }
            const label=t.id+" "+t.p
            const r=await run(t.answer)
            if(r.error)errors.push([label,r.error])
            if(t.start && !(await run(t.start)).error)errors.push([label,"starter passed"])
            if(t.series && (t.p>=100 || t.p%10===9)){
              const broken={"Node.js":"function create(){}","C#":"Console.WriteLine(0);",React:"function App(){return null}",SQL:"SELECT 1",Python:"def solve(x): return None",JavaScript:t.l.model?"const scene = new THREE.Scene()":"function solve(x){return null}",Git:"git status",Shell:"echo missing",HTML:"<p>Empty</p>","Workflow YAML":"jobs: {}"}
              if(!(await run(broken[t.l.lang]||"incomplete")).error)errors.push([label,"wrong project passed"])
            }
          }
          host.remove()
          return errors
        }""", selected[i:i+20])
        failures+=result
        if result or i%100==0:
            print(i,result[:3],flush=True)
    assert not failures,len(failures)
    print(f"All {len(selected):,} answers and nonempty drafts checked",flush=True)

def play(p):
    def enter(t):
        if 55<=t["ci"]<100:
            p.click("#studio")
            p.click(f'[data-act="track26:{t["ci"]-55}"]')
        else:
            p.click("#courses")
            p.click(f'[data-course="{t["ci"]}"]')
        p.click(f'[data-pos26="{t["p"]}"]')
        p.click("#try26")
    def write(text,editor="#editor26"):
        p.click(editor+" .cm-content")
        p.keyboard.press("ControlOrMeta+a")
        p.keyboard.insert_text(text)
    for ci in dict.fromkeys(t["ci"] for t in cases):
        t=next(row for row in cases if row["ci"]==ci and row["p"]%10==9 and row["p"]<100)
        print("Project",t["id"],flush=True)
        enter(t)
        write(t["answer"])
        if t["spec"].get("replay") or t["spec"].get("webTest",{}).get("inputs"):
            before=p.inner_text("#xp")
            p.click(".inputLab .opsControls button")
            p.wait_for_selector('.opsPractice:has-text("Draft ·")')
            assert p.inner_text("#xp")==before
            if t["id"]=="studio36":
                step=p.get_by_label("Ownership step")
                assert step.input_value()=="4"
                step.press("ArrowLeft")
                assert "Step 3 of 4" in p.inner_text(".opsPractice")
            if t["id"]=="systems":
                p.click(".inputLab summary")
                current=p.inner_text(".inputLab details pre")
                p.locator(".inputLab details input").nth(1).press("ArrowRight")
                assert p.inner_text(".inputLab details pre")!=current
            if t["id"]=="game":
                p.locator(".opsPractice input").press("ArrowRight")
                assert "Move 1 right" in p.inner_text(".opsPractice")
        p.click("#check26")
        p.wait_for_selector("#continue26")
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        if portable:
            with p.expect_download() as outgoing:
                p.click("#export26")
            with zipfile.ZipFile(outgoing.value.path()) as archive:
                assert archive.testzip() is None
                checker="verify.php" if t["id"]=="studio45" else "check.py"
                assert any(n.endswith(checker) for n in archive.namelist())
                solution=next(n for n in archive.namelist() if "-Solution." in n)
                assert archive.read(solution).decode().strip()==t["answer"].strip()
        if series and t["id"]=="studio12":
            slider=p.get_by_label("Inspect frame")
            slider.press("ArrowRight")
            assert "Frame 2" in p.inner_text(".fieldStep")
        if series and t["id"]=="studio8":
            assert p.locator(".fieldChart").count()>0
        if framework and t["id"]=="studio20":
            p.wait_for_function("document.querySelector('.fieldLab img')?.naturalWidth>0")
        if series and t["id"] in ["studio15","studio4","studio6","studio12","studio16","studio20","studio22","studio23","studio24","studio30"]:
            with p.expect_download() as outgoing:
                p.click("#export26")
            with zipfile.ZipFile(outgoing.value.path()) as archive:
                assert archive.testzip() is None
                needed={"studio16":"test_solution.py","studio20":"check_chart.py","studio22":"check_suite.py",
                        "studio23":"check.mjs","studio24":"check.mjs","studio30":"Program.cs","studio15":"test_solution.py","studio4":"Expected.json","studio6":"Starting-data.sql","studio12":"Frames.json"}
                exported=next(name for name in archive.namelist() if name.endswith(needed[t["id"]]))
                if t["id"]=="studio30":
                    source=archive.read(exported).decode("utf8")
                    assert source.count("static void Solve(")==1
                    assert source.count("Solve(tickets, snapshot, fares);")==5
                    for line in t["answer"].splitlines():
                        assert source.count(line)==1, line
        if design and t["id"] in ["blender","vibeai","skillai"]:
            with p.expect_download() as outgoing:
                p.click("#export26")
            with zipfile.ZipFile(outgoing.value.path()) as archive:
                assert archive.testzip() is None
                assert any(n.endswith({"blender":".py","vibeai":"kiosk.html","skillai":"SKILL.md"}[t["id"]]) for n in archive.namelist())
        if design and t["id"]=="objpy":
            p.select_option('select[aria-label="Object design language"]',label="Java")
            assert p.locator('select[aria-label="Object design language"]').input_value()=="32-9"
        cap=next(row for row in cases if row["ci"]==ci and row["p"]>=100)
        p.click("#findAll")
        p.fill("#query11",cap["brief"])
        p.click(f'[data-go11="project11/{ci}/{cap["p"]-100}"]')
        p.click(f'[data-task11="{cap["index"]}"]')
        p.wait_for_selector("#projectEditor")
        write(cap["answer"],"#projectEditor")
        p.click("#verify11")
        p.wait_for_selector("#pass11")
        print("Capstone",cap["id"],flush=True)
    if portable:
        p.click("#courses")
        p.click('[data-course="11"]')
        p.click("#modal details.extras > summary")
        p.click('[data-linked-path="88"]')
        p.click("#modal details.extras > summary")
        p.click('[data-linked-path="11"]')
        p.wait_for_selector('#modal [data-pos26="0"]')
        p.click('#modal #close')
    if framework:
        p.click("#courses")
        p.click('[data-course="5"]')
        p.click("#modal details.extras > summary")
        p.click('[data-linked-path="77"]')
        p.click("#modal details.extras > summary")
        p.click('[data-linked-path="5"]')
        p.wait_for_selector('#modal [data-pos26="0"]')
        p.click('#modal #close')
    if series and not framework and not portable:
        p.click("#courses")
        p.click('[data-course="0"]')
        p.click("#modal details.extras > summary")
        p.click('[data-linked-path="55"]')
        p.click("#modal details.extras > summary")
        p.click('[data-linked-path="0"]')
        p.wait_for_selector('#modal [data-pos26="0"]')
        p.click('#modal #close')
    if design or series:
        for id in (["studio31","studio32","studio33","studio34","studio36","studio41","studio42","studio44","studio45"] if portable else ["studio16","studio20","studio22","studio23","studio24","studio25","studio26","studio30"] if framework else ["trainai","studio1","studio7","studio12","studio14","studio15"] if series else ["objjava","blender","arch","workai","skillai"]):
            t=next(t for t in cases if t["id"]==id and len(t["steps"])>=1 and (not portable or t["p"]==16) and (series and (id!="trainai" or t["p"]==3) or design and any("choice" in f for f in t["steps"])))
            enter(t)
            for f in t["steps"]:
                if "choice" in f:
                    p.click(f'[data-choice26="{f["choice"]}"]')
                else:
                    write(f["answer"])
                    p.click("#check26")
                p.click("#continue26")
                if p.locator("#try26").is_visible():
                    p.click("#try26")
            write(t["answer"])
            p.click("#check26")
            p.wait_for_selector("#continue26")
            print("Sequence",id,flush=True)
        return
    for id in ["cpp","react","db","qa","back"]:
        t=next(t for t in cases if t["id"]==id and t["prediction"])
        enter(t)
        write(t["prediction"])
        p.click("#check26")
        p.wait_for_selector("#continue26")
        p.click("#continue26")
        if p.locator("#try26").is_visible():
            p.click("#try26")
        write(t["answer"])
        p.click("#check26")
        p.wait_for_selector("#continue26")
        print("Forecast",id,flush=True)

with sync_playwright() as pw:
    webkit="webkit" in sys.argv
    browser=pw.webkit.launch() if webkit else pw.chromium.launch(channel="chrome")
    errors=[]
    p=browser.new_page(viewport=dict(width=390,height=844),offline=not webkit,reduced_motion="reduce")
    p.set_default_timeout(18000)
    p.on("pageerror",lambda error:errors.append(str(error)))
    p.on("request",lambda req:errors.append(req.url) if req.url.startswith(("http:","https:")) else None)
    try:
        p.goto(url,timeout=90000)
        p.wait_for_selector("#predict")
        if "ui" not in sys.argv:
            workers(p)
        if "workers" not in sys.argv:
            play(p)
        assert not errors,errors
    except Exception:
        print(errors[:4],p.evaluate("document.body.innerText.slice(-500)"),flush=True)
        raise
    finally:
        browser.close()
