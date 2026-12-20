"""Run the beginner scripts, predictions and exported test harness with Python."""
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

data = subprocess.check_output(["node","-e", """
const m={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 stdin:{contents:"export * from './src/curriculum/catalogue';export * from './field-course'",resolveDir:process.cwd()},
 bundle:true,platform:"node",write:false
}).outputFiles[0].text)(m,m.exports,require)
const {library,plan,fieldFiles}=m.exports
const rows=[],calls=[],forecasts=[]
for(const c of library.filter(c=>["studio1","trainai","llmai","ragai","agentai","evalai"].includes(c.id)))for(const r of c.lessons.slice(0,100)){
 const m=plan(c.ci,r.p),t=m.tasks.at(-1)
 for(const q of m.tasks){
  if(q.source?.startsWith("What value does result hold at the end?"))forecasts.push([q.source,q.answer,q.guide.sample])
 }
 if(t.guide?.workedCall){
  const forecast=m.tasks.at(-2)
  calls.push([c.id,r.p+1,t.answer,t.guide.sample,t.guide.workedCall.output,forecast.source,forecast.answer,forecast.reportOperation])
 }
 if(t.spec?.fieldLab?.kind==="script")rows.push([t.answer,t.start,t.guide.sample,fieldFiles(t.spec.fieldLab)])
}
process.stdout.write(JSON.stringify({rows,calls,forecasts}))
"""],cwd=Path(__file__).resolve().parents[1])

def run(source, value=None):
    names = {"x": value}
    exec(source,names)
    return names["result"]

checks=json.loads(data)
assert len(checks["rows"])==135
assert len(checks["forecasts"])==139
assert len(checks["calls"])==100
for text,want,sample in checks["forecasts"]:
    run(sample)
    src=text.split("\n",1)[1].split("\nPut a space")[0]
    assert src != sample and str(run(src))==want,(src,want)
for course,n,fn,sample,example,question,answer,operation in checks["calls"]:
    assert run(fn+"\n"+sample)==example,(course,n,sample,example)
    call=next(line for line in question.splitlines() if line.startswith("result = "))
    assert call!=sample,(course,n)
    result=run(fn+"\n"+call)
    value=eval(operation,{"result":result})
    assert str(value)==answer or isinstance(value,float) and abs(value-float(answer))<0.001,(course,n,value,answer)
for n,(answer,draft,sample,files) in enumerate(checks["rows"],1):
    assert "def solve" not in answer+draft+sample
    run(sample)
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
print("135 export suites, 139 script predictions and 100 worked function calls and predictions passed")
