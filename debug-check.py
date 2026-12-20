"""Run the beginner scripts, predictions and exported test harness with Python."""
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

data = subprocess.check_output(["node","-e", """
const m={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 stdin:{contents:"export * from './paths26';export * from './field-course'",resolveDir:process.cwd()},
 bundle:true,platform:"node",write:false
}).outputFiles[0].text)(m,m.exports,require)
const {library,plan,fieldFiles}=m.exports
const c=library.find(c=>c.id==="studio1")
const rows=c.lessons.slice(0,50).map(r=>{
 const m=plan(c.ci,r.p),t=m.tasks.at(-1)
 const preds=m.tasks.slice(0,-1).map(q=>[q.source,q.answer])
 return [t.answer,t.start,t.guide.sample,preds,fieldFiles(t.spec.fieldLab)]
})
process.stdout.write(JSON.stringify(rows))
"""],cwd=Path(__file__).resolve().parent)

def run(source, value=None):
    names = {"x": value}
    exec(source,names)
    return names["result"]

count = 0
for n,(answer,draft,sample,preds,files) in enumerate(json.loads(data),1):
    assert "def solve" not in answer+draft+sample
    run(sample)
    for text,want in preds:
        src=text.split("\n",1)[1].split("\nWrite the list")[0]
        assert str(run(src))==want,(n,src,want)
        count+=1
    with TemporaryDirectory() as folder:
        root=Path(folder)
        for name,s in files.items():
            (root/name).write_text(s)
        (root/"Check.py").write_text(answer)
        # test_solution is a unittest module, loaded by discovery.
        check=subprocess.run([sys.executable,"-m","unittest","discover"],cwd=root,capture_output=True)
        assert check.returncode==0 and b"Ran 1 test" in check.stderr,(n,check.stderr)
        if draft:
            (root/"Check.py").write_text(draft)
            assert subprocess.run([sys.executable,"-m","unittest","discover"],cwd=root,capture_output=True).returncode!=0,n
assert count==49
print("50 export suites and",count,"predictions passed")
