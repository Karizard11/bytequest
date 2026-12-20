"""Check exported Studio exercises and kits in throwaway project directories."""
import json
import os
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

root = Path(__file__).resolve().parent
source = """
const m={exports:{}}
const bundle=require("esbuild").buildSync({stdin:{contents:
 "export * from './src/curriculum/catalogue';export * from './field-course';export * from './workshop-batch';export * from './voyage'",
 resolveDir:process.cwd()},bundle:true,platform:"node",write:false})
new Function("module","exports","require",bundle.outputFiles[0].text)(m,m.exports,require)
const {library,plan,fieldFiles,workshopFiles,kitFiles,tours}=m.exports
const output=[]
for(const i of [16,17,18,19,20,21,22]){
 const c=library.find(x=>x.id==="studio"+i)
 const kit=tours[i-1]
 output.push({i,files:kitFiles(i-1,kit.script),kit:true})
 if(i===21)continue
 const positions=process.argv.includes("chapters")?Array.from({length:10},(_,j)=>10*j+9):[i===22?49:99]
 for(const p of positions){
  const t=plan(c.ci,p).tasks.at(-1)
  const files=t.spec.fieldLab?fieldFiles(t.spec.fieldLab):workshopFiles(t)
  output.push({i,position:p+1,files:{...files,"Part-1-Solution.py":t.answer}})
 }
}
process.stdout.write(JSON.stringify(output))
"""
full = "--chapters" in sys.argv
projects = json.loads(subprocess.check_output(["node", "-e", source, "chapters" if full else "sample"], cwd=root))
assert len(projects) == (67 if full else 13)
for project in projects:
    i = project["i"]
    kit = project.get("kit", False)
    files = project["files"]
    python = os.getenv("MODEL_PYTHON", sys.executable) if i in (18,19) else sys.executable
    command = ["-m", "unittest", "discover", "-v"]
    if not kit and i in (18, 19) and project["position"] != 100:
        # The same optimizer experiment ships with each chapter. Run it once per path.
        command = ["-m", "unittest", "-v", "test_solution"]
    if i == 22:
        command = ["-m", "pytest", "-q", "test_gate.py"] if kit else ["check_suite.py"]
    if i == 20 and not kit:
        command = ["check_chart.py"]
    with TemporaryDirectory() as folder:
        for name, value in files.items():
            path = Path(folder, name)
            path.parent.mkdir(exist_ok=True, parents=True)
            path.write_text(value, encoding="utf8")
        def run():
            return subprocess.run([python, *command], cwd=folder, capture_output=True, text=True, timeout=180,
                                  env={**os.environ,"PYTHONDONTWRITEBYTECODE":"1","MPLBACKEND":"Agg"})
        good = run()
        assert good.returncode == 0 and "Ran 0 tests" not in good.stderr, (i,kit,good.stderr[-1500:],good.stdout[-300:])
        if kit:
            name, original, replacement = {
                16: ("app.py", "aboard <= 8", "aboard < 8"),
                17: ("main.py", "party <= 8", "party < 8"),
                18: ("demand.py", "2*x + 1", "3*x + 1"),
                19: ("training.py", "2*x+1", "3*x+1"),
                20: ("trend.py", "Power (kW)", "Power (W)"),
                21: ("interactive.py", "rangeslider_visible=True", "rangeslider_visible=False"),
                22: ("test_gate.py", "n <= 8", "n < 8")
            }[i]
            assert original in files[name], name
            Path(folder, name).write_text(files[name].replace(original, replacement))
            bad = run()
            assert bad.returncode and ("AssertionError" in bad.stderr or "1 failed" in bad.stdout), bad.stderr
        else:
            broken = {20:"import matplotlib.pyplot as plt\ndef draw(x): return plt.figure()",
                      22:"def test_pass(): assert True"}.get(i,files["Part-1-Solution.py"].splitlines()[0]+"\n    return None")
            Path(folder, "Part-1-Solution.py").write_text(broken)
            bad = run()
            assert bad.returncode and ("AssertionError" in bad.stderr or "incorrect implementation" in bad.stderr), bad.stderr
        print(i,"starter kit and mutation" if kit else f"lesson {project['position']} solution and failure",flush=True)
