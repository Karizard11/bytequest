"""Exercise the changed predictions through the built offline UI at phone width."""
from game_controls import editor_text
from journey import start_python
import json
import subprocess
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
url=(root.parent/"outputs"/"ByteQuest.html").as_uri()
source="""
const {buildSync}=require("esbuild")
const app={exports:{}}
new Function("module","exports","require",buildSync({
 stdin:{contents:"export * from './src/curriculum/catalogue';export * from './teaching'",resolveDir:process.cwd()},
 platform:"node",bundle:true,write:false
}).outputFiles[0].text)(app,app.exports,require)
const {library,plan,prepareGuide}=app.exports
const first={front:27,react:77,db:56,qa:26,arch:17,patterns:87,cs:84,cpp:85,java:48,rust:64,ruby:45,php:48,studio1:82,studio2:63,ragai:52}
const second={studio6:28,studio7:43,studio23:14,studio24:72,studio25:85,studio31:44,studio32:75,studio33:74,studio34:45,studio35:84,studio38:25,studio41:15,studio42:35,studio43:35,studio44:35}
// One-based lessons where the original question had an unseen operation
// or required context that was absent from the worked example.
const sequence={ts:6,node:76,db:1,studio2:1,studio3:17,studio6:1,studio7:77,studio12:87,studio14:67,studio20:47,studio21:17,studio22:77,studio24:27,studio26:37,studio1:17,studio15:61,studio30:1,studio31:1,studio36:1,studio37:51,studio42:11,studio44:11,studio45:1}
const selected=Object.fromEntries(Object.entries(sequence).map(([id,n])=>[id,n-1]))
const checking=process.argv.includes("sequence")
const tasks=Object.entries(checking?selected:process.argv.includes("first")?first:process.argv.includes("second")?second:{...first,...second}).map(([id,p])=>{
 const c=library.find(c=>c.id===id),model=plan(c.ci,p)
 const steps=model.tasks.slice(0,checking?model.tasks.findIndex(t=>t.file==="Prediction.txt")+1:-1)
 const guide=checking?prepareGuide(c,c.lessons[p],model,0):null
 if(!steps.some(t=>t.file==="Prediction.txt"))throw Error(id+" has no prediction")
 return {id,ci:c.ci,p,example:guide?.sample,steps:steps.map(t=>({answer:t.answer,choice:t.choices?.indexOf(t.answer),source:t.source,prior:t.priorChapter}))}
})
process.stdout.write(JSON.stringify(tasks))
"""
tasks=json.loads(subprocess.check_output(["node","-e",source,*sys.argv[1:]],cwd=root))
assert len(tasks)==(23 if "sequence" in sys.argv else 15 if {"first","second"}&set(sys.argv) else 30)

def accessibility(page):
    # Read the exact examples the game shows. Exercise native behavior independently.
    probe=source.split("const first=")[0]+"""
    const c=library.find(x=>x.id==="studio7")
    process.stdout.write(JSON.stringify([1,3].flatMap(j=>Array.from({length:9},(_,k)=>{
      const t=plan(c.ci,10*j+k).tasks.at(-2)
      return [j,t.source,t.answer]
    }))))
    """
    rows=json.loads(subprocess.check_output(["node","-e",probe],cwd=root))
    for chapter,prompt,answer in rows:
        question,html=prompt.split("\n",1)
        page.set_content(html)
        if chapter==1:
            for _ in range(int(question.split("Press Tab ")[1].split()[0])):
                page.keyboard.press("Tab")
            actual=page.evaluate("document.activeElement.id")
        else:
            page.evaluate("""()=>{
              window.submits=0
              document.querySelector("form").onsubmit=e=>{e.preventDefault();window.submits++}
            }""")
            box=page.locator("button").bounding_box()
            for _ in range(int(question.split("Try ")[1].split()[0])):
                page.mouse.click(box["x"]+5,box["y"]+5)
            actual=str(page.evaluate("window.submits"))
        assert actual==answer,(prompt,actual,answer)
    print(len(rows),"keyboard and button examples confirmed")

def play(page):
    def write(text):
        page.click("#editor26 .cm-content")
        page.keyboard.press("ControlOrMeta+a")
        page.keyboard.insert_text(text)
    for t in tasks:
        print(t["id"],t["p"]+1,flush=True)
        ci=t["ci"]
        if 55<=ci<100:
            page.click("#studio")
            page.click(f'[data-act="track26:{ci-55}"]')
        else:
            page.click("#courses")
            page.click(f'[data-course="{ci}"]')
        page.click(f'[data-pos26="{t["p"]}"]')
        if t.get("example"):
            page.wait_for_selector("#try26")
            shown=page.locator("#teach26 .demoBox26 pre").text_content()
            assert shown.strip()==t["example"].strip(),(t["id"],shown)
            assert page.inner_text("#teach26 .demoBox26 p").strip()
        for i,step in enumerate(t["steps"]):
            if page.locator("#try26").is_visible():
                page.click("#try26")
            if step.get("prior"):
                write(step["answer"])
                page.click("#check26")
            elif "choice" in step:
                page.click(f'[data-choice26="{step["choice"]}"]')
            else:
                assert editor_text(page, "#editor26 .cm-content").strip()==""
                assert page.inner_text("#challenge26 p").strip()
                write("incorrect result")
                page.click("#check26")
                message=page.inner_text("#feedback26").strip()
                assert message and not page.locator("#continue26").count()
                if len(step["answer"])>=3:
                    assert step["answer"] not in message,message
                write(step["answer"])
                assert not page.inner_text("#live27").strip()
                page.click("#check26")
            page.wait_for_selector("#continue26")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
            if i<len(t["steps"])-1:
                page.click("#continue26")

with sync_playwright() as pw:
    webkit="webkit" in sys.argv
    browser=pw.webkit.launch() if webkit else pw.chromium.launch(channel=None if "chromium" in sys.argv else "chrome")
    p=browser.new_page(viewport={"width":390,"height":844},offline=not webkit,reduced_motion="reduce")
    errors=[]
    p.on("pageerror",lambda e:errors.append(str(e)))
    p.on("request",lambda r:errors.append(r.url) if r.url.startswith(("http:","https:")) else None)
    p.set_default_timeout(12000)
    try:
        if "first" not in sys.argv:
            accessibility(p)
        p.goto(url,timeout=90000)
        start_python(p)
        play(p)
        assert not errors,errors
        print(len(tasks),"prediction sequences passed")
    except Exception:
        print(errors[:4],p.inner_text("body")[-480:])
        raise
    finally:
        p.context.close()
        browser.close()
