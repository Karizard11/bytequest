"""Check answers and unfinished drafts in the offline runners, e.g. python3 lesson-runner-check.py chromium studio1."""
from journey import start_python
import json
import subprocess
import sys
from pathlib import Path

root=Path(__file__).resolve().parents[1]
def node(src):
    return subprocess.check_output(["node","-e",src,*sys.argv[2:]],cwd=root).decode()

rows=json.loads(node("""
const m={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 stdin:{contents:"export * from './src/curriculum/catalogue';export * from './field-course'",resolveDir:process.cwd()},
 bundle:true,platform:"node",write:false
}).outputFiles[0].text)(m,m.exports,require)
const {library,plan,fieldFiles}=m.exports
const rows=[]
for(const c of library.filter(c=>process.argv.slice(1).includes(c.id))){
 for(const r of c.lessons.slice(0,c.mainCount)){
  const t=plan(c.ci,r.p).tasks?.at(-1)
  if(!t)continue
  if(t.spec?.fieldLab?.kind==="script" || t.experiment || t.guide?.workedCall){
    rows.push({n:c.id+" "+(r.p+1),answer:t.answer,start:t.start,spec:t.spec,l:t.l})
  }
 }
}
console.log(JSON.stringify(rows))
"""))
assert rows

def browser(engine):
    from playwright.sync_api import sync_playwright
    runner=node('process.stdout.write(require("esbuild").buildSync({entryPoints:["runner.js"],globalName:"Runner",bundle:true,write:false}).outputFiles[0].text)')
    with sync_playwright() as pw:
        b=getattr(pw,engine).launch()
        page=b.new_page(offline=engine=="chromium")
        external=[]
        page.on("request",lambda req:external.append(req.url) if req.url.startswith(("http:","https:")) else None)
        page.goto((root.parent/"outputs"/"ByteQuest.html").as_uri(),timeout=90000)
        start_python(page)
        page.add_script_tag(content=runner)
        for row in rows:
            result=page.evaluate("""async ({l,answer,start,spec})=>{
              const run=code=>Runner.executeLesson(document.createElement("div"),l,code,spec).result
              const good=await run(answer)
              const bad=await run(start||"pass")
              return [good.error, bad.error,good.output]
            }""",{k:v for k,v in row.items() if k!="files"})
            assert not result[0] and result[1],(row["n"],result)
        assert not external,external
        print(engine,len(rows),"offline exercises and negative checks passed",flush=True)
        b.close()


for engine in ["chromium","webkit"]:
    if engine in sys.argv: browser(engine)
