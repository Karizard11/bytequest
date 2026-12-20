"""Check native projects, portable exports and the actual offline Pyodide engine."""
from journey import start_python
import json
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

root=Path(__file__).resolve().parents[1]
def node(src):
    return subprocess.check_output(["node","-e",src],cwd=root).decode()

rows=json.loads(node("""
const m={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 stdin:{contents:"export * from './src/curriculum/catalogue';export * from './field-course'",resolveDir:process.cwd()},
 bundle:true,platform:"node",write:false
}).outputFiles[0].text)(m,m.exports,require)
const {library,plan,fieldFiles}=m.exports
const rows=[]
for(const r of library[0].lessons.filter(r=>r.portfolio)){
 const t=plan(0,r.p).tasks.at(-1)
 const lab=t.spec.fieldLab
 rows.push({n:r.p+1,answer:t.answer,start:t.start,files:fieldFiles(lab),spec:t.spec,l:t.l})
}
console.log(JSON.stringify(rows))
"""))
assert len(rows)==101
apps={
    120:("add coffee\nquit\n", "1. coffee", "list\nquit\n"),
    132:("input.txt\n", '"tea": 5', None),
    152:("input.txt\nlake\n", "Lake View", None),
    171:("1\nrent rent return\n", "'missed': 1", None),
    181:("input.txt\n", "'total': 7", None),
    201:("add Lake|7\nquit\n", "Lake (7 min)", "list\nquit\n")
}
assert {r["n"] for r in rows if "app.py" in r["files"]} == set(apps)
fixtures={132:"name,qty\nTea,3\ntea,2\n",152:"Lake View\nHill\n",181:"Park|7\nbad\n"}

def native():
    errors=[]
    for r in rows:
        with TemporaryDirectory() as directory:
            cwd=Path(directory)
            for name,text in r["files"].items():
                (cwd/name).write_text(text,encoding="utf-8")
            def test(code):
                (cwd/"Part-1-Solution.py").write_text(code,encoding="utf-8")
                return subprocess.run([sys.executable,"test_project.py"],cwd=cwd,capture_output=True,text=True)
            good=test(r["answer"])
            if good.returncode:
                errors.append(r["n"])
                print(r["n"],good.stderr[-480:],flush=True)
            if r["n"] in apps:
                commands, expected, again=apps[r["n"]]
                if r["n"] in fixtures:
                    (cwd/"input.txt").write_text(fixtures[r["n"]],encoding="utf-8")
                for stdin in filter(None,[commands,again]):
                    result=subprocess.run([sys.executable,"app.py"],input=stdin,cwd=cwd,capture_output=True,text=True,timeout=10)
                    assert not result.returncode and expected in result.stdout,(r["n"],result)
            if r["n"]==173:
                assert test('def name_of(text):\n    return text.strip() or "Error: missing name"').returncode!=0
            if test(r["start"] or "pass").returncode==0:
                errors.append(r["n"])
                print("Draft passed",r["n"],flush=True)
    assert not errors,errors
    print(len(rows),"native exports, negative checks and six runnable apps passed",flush=True)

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
        print(engine,len(rows),"offline Python projects and negative checks passed",flush=True)
        b.close()

if "native" in sys.argv or not set(sys.argv)&{"chromium","webkit"}: native()
for engine in ["chromium","webkit"]:
    if engine in sys.argv: browser(engine)
