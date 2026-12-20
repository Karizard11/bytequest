"""Check earlier predictions and complete a mixed lesson in each of ten courses."""
from journey import start_python
import ast
import json
import os
from pathlib import Path
import sqlite3
import subprocess
import sys
from tempfile import TemporaryDirectory
import zipfile
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
source="""
const m={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 stdin:{contents:"export * from './src/curriculum/catalogue';export * from './basics-recall';export * from './shell'",resolveDir:process.cwd()},
 platform:"node",bundle:true,write:false}).outputFiles[0].text)(m,m.exports,require)
const {library,plan,recallExamples}=m.exports
const rows=Object.entries(recallExamples).flatMap(([id,examples])=>{
 const c=library.find(c=>c.id===id)
 return examples.map((row,j)=>{
  const p=16+j*10,lesson=c.lessons[p]
  const {tasks}=plan(c.ci,p),t=tasks[0]
  if(t!==lesson.foundation.recall||!t.evaluate(t.answer).ok||t.evaluate("wrong").ok)throw Error(id+" "+p)
  if(!t.prerequisiteLessons.length||!t.guide.sample||!t.guide.trace)throw Error(id+" missing review "+p)
  if(id==="linux"){
    const result=m.exports.runShell(row[0],row[3]||{})
    if(result.code||result.err||result.out.trim()!==t.answer)throw Error(id+" "+p+" "+JSON.stringify(result))
  }
  const prior=t.prerequisiteLessons.map(n=>{
   if(n<1||n>p-6)throw Error(id+" "+p+" depends on lesson "+n)
   const r=c.lessons[n-1]
   return r.foundation?.guide.sample||c.base.lessons[r.old].example
  })
  return {id,p,ci:c.ci,row,prior,lesson:t.prerequisiteLessons[0],steps:tasks.map(x=>({answer:x.answer,choice:x.choices?.indexOf(x.answer)}))}
 })
})
process.stdout.write(JSON.stringify(rows))
"""
rows=json.loads(subprocess.check_output(["node","-e",source],cwd=root))
assert len(rows)==90

def check_git():
    # Every repository and remote is an isolated directory. No network or user config.
    results=[]
    for j in range(9):
        with TemporaryDirectory() as tmp:
            path=Path(tmp)/"source"
            path.mkdir()
            env={"PATH":os.environ["PATH"],"HOME":tmp,"GIT_CONFIG_NOSYSTEM":"1",
                 "GIT_CONFIG_GLOBAL":os.devnull,"GIT_ALLOW_PROTOCOL":"file","LC_ALL":"C"}
            def git(*args,folder=None,expect=0):
                run=subprocess.run(["git",*args],cwd=folder or path,env=env,text=True,
                                   capture_output=True,timeout=15)
                assert run.returncode==expect,(j,args,run.stderr,run.stdout)
                return run.stdout.strip()
            def write(file,text):
                (path/file).write_text(text+"\n")
            def commit(title,file="fare",text=None):
                write(file,text or title)
                git("add",file)
                git("commit","-m",title)
                return git("rev-parse","HEAD")

            git("init","-b","main")
            git("config","user.name","ByteQuest fixture")
            git("config","user.email","fixture@example.invalid")
            write("map","north")
            git("add","map")
            commit("A",text="red")
            if j==0:
                write("fare","blue")
                git("add","fare")
                write("fare","gold")
                git("commit","-m","snapshot")
                result=git("show","HEAD:fare")
            elif j==1:
                write("map","west")
                commit("raise",text="green")
                result=git("diff","--name-only")
            elif j in (2,4,6):
                git("switch","-c","pier")
                commit("B")
                commit("C")
                if j==6:
                    git("switch","main")
                    git("merge","--ff-only","pier")
                    result=git("log","-1","--format=%s")
                else:
                    if j==4:
                        commit("D")
                    result=git("rev-list","--count","main..pier")
            elif j==3:
                other=Path(tmp)/"other"
                git("clone",str(path),str(other))
                commit("B")
                git("fetch","origin",folder=other)
                assert git("log","-1","--format=%s","origin/main",folder=other)=="B"
                result=git("log","-1","--format=%s","main",folder=other)
            elif j==5:
                git("switch","-c","proposal")
                commit("raise",text="12")
                git("switch","main")
                commit("lower",text="5")
                git("merge","proposal",expect=1)
                result=len(git("diff","--name-only","--diff-filter=U").splitlines())
            elif j==7:
                for title in "BCDE":
                    commit(title)
                git("revert","--no-edit","HEAD")
                result=git("rev-list","--count","HEAD")
            else:
                git("switch","-c","maintenance")
                commit("B")
                commit("C")
                git("switch","main")
                one=commit("dock","dock")
                two=commit("pier","pier")
                git("switch","maintenance")
                git("cherry-pick",one,two)
                result=git("rev-list","--count","HEAD")
            results.append(str(result))
    assert results==[t["steps"][0]["answer"] for t in rows if t["id"]=="gitops101"],results
    print(len(results),"Git predictions matched isolated local histories")


def python_features(code):
    """Detect new syntax such as a second print argument or tuple unpacking."""
    features=set()
    for node in ast.walk(ast.parse(code)):
        if isinstance(node,ast.Call):
            name=getattr(node.func,"id",None) or getattr(node.func,"attr",None)
            features.add(("call",name,len(node.args),tuple(k.arg for k in node.keywords)))
        elif isinstance(node,(ast.operator,ast.boolop,ast.cmpop,ast.Slice,ast.For,
                              ast.If,ast.List,ast.Dict,ast.Subscript)):
            features.add((type(node).__name__,))
        elif isinstance(node,ast.Tuple) and isinstance(node.ctx,ast.Store):
            features.add(("unpack",))
    return features


def check_examples(page):
    db=sqlite3.connect(":memory:")
    db.executescript("""CREATE TABLE trips(id INTEGER, pilot TEXT, hours INTEGER, zone TEXT);
      INSERT INTO trips VALUES(1,'Mia',2,'E'),(2,'Kai',5,'E'),(3,'Mia',5,'W'),(4,NULL,1,'W');""")
    count=0
    for t in rows:
        kind=t["id"]
        code=t["row"][0]
        expected=t["steps"][0]["answer"]
        if kind=="py":
            taught=set().union(*(python_features(sample) for sample in t["prior"]))
            unseen=python_features(code)-taught
            assert not unseen,("Python recall",t["p"]+1,unseen)
        if kind in ["py","linux"]:
            with TemporaryDirectory() as tmp:
                command=[sys.executable,"-I","-c"] if kind=="py" else ["/bin/sh","-c"]
                command.append(code)
                if kind=="linux":
                    fixture=t["row"][3] if len(t["row"])>3 else {}
                    for name,contents in fixture.get("files",{}).items():
                        path=Path(tmp)/name
                        path.parent.mkdir(exist_ok=True,parents=True)
                        path.write_text(contents)
                    command.extend(["lesson",*fixture.get("args",[])])
                result=subprocess.check_output(command,cwd=tmp,text=True,timeout=10).strip()
        elif kind=="sql":
            values=db.execute(code).fetchall()
            assert len(values)==1 and len(values[0])==1,(code,values)
            result=values[0][0]
        elif kind=="html":
            page.set_content(code)
            result=page.evaluate(t["row"][-1])
        elif kind=="css":
            page.set_content('<style>'+code+'</style><section style="width:400px"><div id="box" class="box"><a aria-current="page" href="#"></a><span></span></div></section>')
            result=page.evaluate("""key=>{
              const box=document.querySelector("#box")
              if(key==="child")return box.firstChild.getBoundingClientRect().width
              if(key==="width")return box.getBoundingClientRect().width
              if(key==="link")return getComputedStyle(box.firstChild).fontWeight
              return parseFloat(getComputedStyle(box)[key])
            }""",t["row"][-1])
        else:
            continue
        assert str(result)==expected,(kind,t["p"],result,expected)
        count+=1
    db.close()
    assert count==45
    print(count,"examples matched Python, shell, SQLite, HTML and CSS execution")

def play(page):
    def write(text):
        page.click("#editor26 .cm-content")
        page.keyboard.press("ControlOrMeta+a")
        page.keyboard.insert_text(text)
    for t in rows:
        if t["p"]!=16:
            continue
        print("Recall",t["id"],flush=True)
        page.click("#courses")
        page.click(f'[data-course="{t["ci"]}"]')
        page.click(f'[data-pos26="{t["p"]}"]')
        for index,step in enumerate(t["steps"]):
            if index==0:
                page.wait_for_selector("#try26")
                assert "lesson "+str(t["lesson"]) in page.inner_text("#teach26"),t["id"]
            if t["id"]=="py":
                page.wait_for_selector("#try26")
                guide=page.inner_text("#teach26")
                if index==0:
                    assert "lesson 10" in guide and 'print("Dock")' in guide and 'print("Dock",' not in guide,guide
                else:
                    assert "comma" in guide and 'print("Bags", bags)' in guide and "Bags 4" in guide,guide
            if page.locator("#try26").is_visible():
                page.click("#try26")
            if index==0:
                assert "Recall" in page.inner_text("#challenge26 h2")
                if t["id"]=="py":
                    prompt=page.inner_text("#challenge26")
                    assert 'print("Ahoy")' in prompt and 'print("Ahoy",' not in prompt,prompt
                write("Ahoy Lia" if t["id"]=="py" else "wrong")
                page.click("#check26")
                assert page.inner_text("#feedback26").strip() and not page.locator("#continue26").count()
                if len(step["answer"])>=3:
                    assert step["answer"] not in page.inner_text("#feedback26")
            if "choice" in step:
                page.click(f'[data-choice26="{step["choice"]}"]')
            else:
                if t["id"]=="py" and index==0:
                    write("Ahoy")
                    page.keyboard.press("Enter")
                    page.keyboard.insert_text("Lia")
                else:
                    write(step["answer"])
                page.click("#check26")
            page.wait_for_selector("#continue26")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
            if index+1<len(t["steps"]):
                page.click("#continue26")
        with page.expect_download() as outgoing:
            page.click("#export26")
        with zipfile.ZipFile(outgoing.value.path()) as archive:
            assert archive.testzip() is None
            name=next(n for n in archive.namelist() if n.endswith("Part-1-Prediction.txt"))
            assert "\nYour prediction\n"+t["steps"][0]["answer"]+"\n" in archive.read(name).decode().replace("\r\n","\n")

check_git()

with sync_playwright() as pw:
    webkit="webkit" in sys.argv
    browser=pw.webkit.launch() if webkit else pw.chromium.launch(channel=None if "chromium" in sys.argv else "chrome")
    p=browser.new_page(viewport={"width":390,"height":844},offline=not webkit,reduced_motion="reduce")
    errors=[]
    p.on("pageerror",lambda e:errors.append(str(e)))
    p.on("request",lambda r:errors.append(r.url) if r.url.startswith(("http:","https:")) else None)
    p.set_default_timeout(12000)
    try:
        check_examples(p)
        p.goto((root.parent/"outputs"/"ByteQuest.html").as_uri(),timeout=90000)
        start_python(p)
        play(p)
        assert not errors,errors
        print("All ten mixed lessons passed")
    except Exception:
        print(errors[:3],p.inner_text("body")[-360:])
        raise
    finally:
        p.context.close()
        browser.close()
