"""Run downloaded projects in isolated folders. Requires the relevant local SDKs."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

root = Path(__file__).resolve().parent
source = """
const m={exports:{}}
const src=require('esbuild').buildSync({stdin:{contents:
 "export * from './project-relay'; export * from './src/curriculum/catalogue'; export * from './workshop-batch'; export * from './voyage'",
 resolveDir:process.cwd()},platform:"node",bundle:true,write:false})
new Function("module","exports","require",src.outputFiles[0].text)(m,m.exports,require)
const {library,relayItem,plan,workshopFiles,kitFiles,tours}=m.exports
const result=[]
for(const id of JSON.parse(process.argv[1])){
 const course=library.find(c=>c.id==="studio"+id)
 if(process.argv[2]==="forecasts"){
  // Compile the nine exact snippets from each chapter in one executable.
  // The first insertion point lets the negative run add an extra line.
  for(let j=0;j<10;j++){
   const steps=Array.from({length:9},(_,k)=>plan(course.ci,10*j+k).tasks)
   const t=steps[0].at(-1)
   const examples=steps.map(tasks=>tasks.at(-1).spec.port.prediction)
   const replay=examples.map(({setup},i)=>[setup,steps[i].at(-2).answer])
   const files=workshopFiles({...t,spec:{...t.spec,replay}})
   let i=0
   files["Template.txt"]=files["Template.txt"].replaceAll("// BYTEQUEST_SOLUTION",tag=>{
    const code=examples[i++].code
    return i===1?tag:code
   })
   if(i!==9)throw Error("Expected nine separate traces")
   const file="Part-1-Solution."+t.spec.ext
   const first=examples[0].code
   result.push({id,position:10*j+1,file,bad:first+"\\n"+first,files:{...files,[file]:first}})
  }
  continue
 }
 if(process.argv[2]==="kits"){
  const kit=tours[id-1]
  result.push({id,position:0,files:kitFiles(id-1,kit.script),file:kit.file})
  continue
 }
 const relay=process.argv[2]==="relay"
 for(const k of (relay||process.argv[2]==="all"?Array.from({length:10},(_,j)=>j):[9])){
  const p=k*10+9,original=plan(course.ci,p).tasks.at(-1)
  const t=relay?relayItem(course,course.lessons[p]).model.tasks[0]:original
  if(relay&&!t.spec.decision&&!t.spec.toolsRevision)throw Error("Missing relay decision "+id+"."+p)
  const file="Part-1-Solution."+t.spec.ext
  const bad=t.spec.reportFields?t.answer.replace(/( :=? | = ).+/,(_,op)=>op+"987654"+(t.answer.split("\\n")[0].endsWith(";")?";":"")):relay?original.answer:plan(course.ci,p-(id===36?3:1)).tasks.at(-1).answer
  const near=t.spec.toolsRevision?require("./relay-tools-errors.cjs").toolMiss(course.id,k,t.answer):relay?require("./relay-errors.cjs").nearMiss(course.id,k,t.answer):undefined
  result.push({id,position:p+1,file,bad,near,files:{...workshopFiles(t,t.answer),[file]:t.answer}})
 }
}
process.stdout.write(JSON.stringify(result))
"""
mutations=[
    ("Party = 4","Party = 5"), ("8 - n","9 - n"), ("<scope>test","<scope>compile"),
    ("party <= 8","party < 8"), ("session.persist(ticket);","session.clear();"),
    ("party = 3","party = 5"), ("n >= party","n > party"), ("Party <= 8","Party < 8"),
    ("count = 200000","count = 2000"), ("aboard > 8","aboard >= 8"), ("aboard > 8","aboard >= 8"),
    ("Trip(8)","Trip(7)"), ("n <= seats","n < seats"), ("n > seats","n >= seats"),
    ("$aboard > 8","$aboard >= 8")
]
def inspect(job):
    path, step = job["id"], job["position"]
    command = ["php", "verify.php"] if path==45 and step else [sys.executable, "check.py"]
    with TemporaryDirectory() as cwd:
        for key, text in job["files"].items():
            dest = Path(cwd, key)
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_text(text, encoding="utf8")
        def run():
            return subprocess.run(command, cwd=cwd, text=True, capture_output=True, timeout=300)
        def error(proc):
            return f"Studio {path} step {step}\n{proc.stdout[-1300:]}\n{proc.stderr[-1500:]}"
        good=run()
        assert good.returncode==0,error(good)
        if not step:
            original=job["files"][job["file"]]
            job["bad"]=original.replace(*mutations[path-31])
            assert original!=job["bad"],path
        for mistake in ("bad","near"):
            if mistake not in job:
                continue
            Path(cwd,job["file"]).write_text(job[mistake],encoding="utf8")
            bad=run()
            assert bad.returncode and any(reason in bad.stderr+bad.stdout for reason in
                ("Expected ","differs from the brief","escaped detection","AssertionError")),error(bad)
        print(path,step,"passed", "and rejected original and near miss" if "near" in job else
              "and rejected wrong implementation" if "bad" in job else "",flush=True)

if __name__=="__main__":
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("tracks",nargs="*",type=int,default=list(range(31,46)))
    cli.add_argument("--mode",choices=["sample","all","kits","forecasts","relay"],default="sample")
    cli.add_argument("--jobs",type=int,default=1)
    args=cli.parse_args()
    if args.mode in ("forecasts","relay"):
        allowed=[31,32,35,37,38,39,40,41,42,43,44]
        if args.mode=="relay":
            allowed=list(range(31,46))
        if args.tracks==list(range(31,46)):
            args.tracks=allowed
        if not set(args.tracks)<=set(allowed):
            cli.error(args.mode+" covers Studio "+str(allowed))
    data=json.loads(subprocess.check_output(["node","-e",source,json.dumps(args.tracks),args.mode],cwd=root))
    assert len(data)==len(args.tracks)*(10 if args.mode in ("all","forecasts","relay") else 1)
    with ThreadPoolExecutor(args.jobs) as pool:
        list(pool.map(inspect,data))
