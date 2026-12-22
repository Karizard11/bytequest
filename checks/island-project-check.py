"""Run every available island project and follow a real learner's deployment."""
from game_controls import choose_picker
from pathlib import Path
import json,subprocess,sys
from playwright.sync_api import sync_playwright

url=(Path(__file__).resolve().parents[2]/"outputs"/"ByteQuest.html").as_uri()
programs=json.loads(subprocess.check_output(["node","-e", """
const m={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 stdin:{contents:"export * from './src/island/projects';export * from './src/curriculum/catalogue'",resolveDir:process.cwd()},
 bundle:true,platform:"node",write:false
}).outputFiles[0].text)(m,m.exports,require)
const {plan,waterfront,mast}=m.exports
const deployed={}
const groups=waterfront({deployed})
for(const [j,g] of groups.entries()){
 if(mast(g)!==0||!g.rows.length)throw Error(j)
 for(const [i,{r,c}] of g.rows.entries()){
  const key="chapter_"+r.key
  if(key in deployed)throw Error(key)
  deployed[key]=plan(c.ci,r.p).tasks.at(-1).answer
  const level=mast(waterfront({deployed})[j])
  if(level!==(i+1===g.rows.length?3:i+1>=g.rows.length/2?2:1))throw Error(key)
 }
}
process.stdout.write(JSON.stringify(deployed))
"""]))
assert len(programs)==80

def check(b,width):
    page=b.new_page(viewport={"width":width,"height":860},reduced_motion="reduce")
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.on("request",lambda r:errors.append(r.url) if r.url.startswith(("http:","https:")) else None)
    page.goto(url,timeout=90000)
    click=page.click
    click("#ignite")
    click("#depart")
    click("#begin")
    click("#outline")
    click('[data-pos26="9"]')
    click("#try26")
    click("#editor26 .cm-content")
    custom='name, pier = input(), input()\nprint("Welcome")\nprint(name)\nprint("Dock")\nprint(pier)\n# My own route'
    page.keyboard.insert_text(custom)
    click("#check26")
    click("#visitLandmark")
    page.wait_for_selector(".mast1")
    page.reload(timeout=90000)
    click("[data-bay=programs]")
    assert page.text_content("#bayProgram pre")==custom
    xp=page.inner_text("#xp")
    page.fill("#bayInput","Ada\nPier 29")
    click("#bayRun")
    page.wait_for_selector("#bayOutput:has-text('Pier 29')")
    assert page.inner_text("#xp")==xp
    assert page.evaluate("document.querySelector('#modal').scrollWidth<=document.querySelector('#modal').clientWidth+1")
    click("#bayEdit")
    page.wait_for_selector("#try26")
    if width>900:
        page.evaluate("""values=>{
          const k='bytequest.save.v1',s=JSON.parse(localStorage.getItem(k))
          Object.assign(s.voyage.deployed,values)
          localStorage.setItem(k,JSON.stringify(s))
        }""",programs)
        page.reload(timeout=90000)
        page.wait_for_selector("#try26")
        click("#town")
        click("[data-bay=programs]")
        assert page.locator(".mast3").count()==10
        total=0
        for i in range(10):
            choose_picker(page, "#landmark",str(i))
            for n in range(page.locator("#chapterProgram option").count()):
                choose_picker(page, "#chapterProgram",index=n)
                click("#bayRun")
                page.wait_for_selector("#bayRun:enabled",timeout=45000)
                state=page.inner_text("#bayStatus")
                assert "Run complete" in state,(i,n,state)
                assert page.locator("#bayOutput > *").count(),(i,n,"no visible output")
                total+=1
        assert total==80
    assert not errors,errors
    page.context.close()

with sync_playwright() as pw:
    for engine in sys.argv[1:] or ["chromium","webkit"]:
        browser=pw.chromium.launch(channel="chrome") if engine=="chromium" else pw.webkit.launch()
        for width in (390,1280):
            check(browser,width)
            print(engine,width,"passed",flush=True)
        browser.close()
