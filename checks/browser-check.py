"""Exercise the actual page runner with workshop, review and project code."""
from journey import start_python
from pathlib import Path
import subprocess
import sys
import json
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
def node(code):
    return subprocess.check_output(["node","-e",code],cwd=root).decode()

cases=json.loads(node("""
const m={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 stdin:{contents:"export * from './src/curriculum/catalogue';export * from './project-relay';export * from './project-checks';export * from './edge-cases';export * from './browser-lab'",resolveDir:process.cwd()},
 bundle:true,platform:"node",write:false
}).outputFiles[0].text)(m,m.exports,require)
const {library,plan,projectChecks,relayItem,cases,projectSpec,browserFiles}=m.exports
const c=library[1],rows=[]
function add(name,t,bad=[],spec=t.spec){
 rows.push({name,l:t.l,spec,answer:t.answer,bad:[t.start||"document.title='incomplete'",...bad],
  file:name==="page 94"||name==="page 100"?browserFiles(t,t.answer)["Open-me.html"]:null})
}
for(const r of c.lessons.slice(50,100)){
 const tasks=plan(c.ci,r.p).tasks,t=tasks.at(-1)
 if(!t.spec.browserLab||!t.l.view)throw Error(r.title)
 add("page "+(r.p+1),t,[],r.k===9?projectSpec(t.spec,cases.js[r.j]):t.spec)
 if(r.foundation.recall)add("recall "+r.p,tasks[0],[c.lessons[r.p-16].foundation.task.answer])
 if(r.k===9){
  const next=relayItem(c,r).model.tasks[0]
  add("relay "+r.j,next,[t.answer,require("./relay-core-errors.cjs").coreMiss("js",r.j,next.answer)])
 }
}
for(let n=0;n<5;n++)for(const t of projectChecks(c,n))if(t.spec?.browserLab)add("build "+n,t)
console.log(JSON.stringify(rows))
"""))
runner=node('process.stdout.write(require("esbuild").buildSync({entryPoints:["runner.js"],globalName:"Runner",bundle:true,write:false}).outputFiles[0].text)')
assert len(cases)>=62
url=(root.parent/"outputs"/"ByteQuest.html").as_uri()
with sync_playwright() as pw:
    for engine in sys.argv[1:] or ["chromium","webkit"]:
        browser=getattr(pw,engine).launch()
        page=browser.new_page(offline=engine=="chromium",viewport={"width":390,"height":844})
        external=[]
        page.on("request",lambda req:external.append(req.url) if req.url.startswith(("http:","https:")) else None)
        page.goto(url,timeout=90000)
        start_python(page)
        page.add_script_tag(content=runner)
        errors=[]
        for case in cases:
            failures=page.evaluate("""async t=>{
              const el=document.createElement("div")
              document.body.append(el)
              const failures=[]
              for(const [i,code] of [t.answer,...t.bad].entries()){
                const job=Runner.executeLesson(el,t.l,code,t.spec)
                const result=await job.result
                if(!i&&result.error || i&&!result.error)failures.push([t.name,i,result.error])
                job.cancel()
              }
              el.remove()
              return failures
            }""",case)
            if failures: print(failures,flush=True)
            errors+=failures
        assert not errors,errors
        for case in cases:
            if not case["file"]: continue
            page.set_content(case["file"])
            if case["name"]=="page 94":
                page.wait_for_function('document.querySelector("#out")?.textContent==="Trip Pier"',timeout=4000)
            else:
                page.click("#go",timeout=4000)
                page.click("li:last-child",timeout=4000)
                assert page.inner_text("#out")=="Hill"
        assert not external,external
        print(engine,len(cases),"pages, reviews and projects passed, including two exports")
        browser.close()
