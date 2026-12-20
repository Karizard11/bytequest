"""Verify exported Python lesson checks with local libraries.

Use numpy, scikit-learn, pvlib, Flask, FastAPI, Pydantic 2 and Django.
This tests each exercise's test_solution.py. Use studio-native.py for
the separate PyTorch and TensorFlow projects bundled with those exercises.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import runpy
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
script = """
const m={exports:{}}
const bundle=require('esbuild').buildSync({stdin:{contents:
 "export * from './src/curriculum/catalogue'; export * from './field-course'", resolveDir:process.cwd()},
 platform:'node',bundle:true,write:false})
new Function('module','exports','require',bundle.outputFiles[0].text)(m,m.exports,require)
const {library,plan,fieldFiles}=m.exports
const cases=[]
for(const course of library.filter(c=>c.kit||c.ai)){
 for(let i=0;i<100;i++){
  const t=plan(course.ci,i).tasks.at(-1)
  const lab=t.spec.fieldLab
  if(!lab?.entry||lab.entry==='solve')continue
  const files=fieldFiles(lab)
  const names=['Scenarios.json','Expected.json','test_solution.py','trip.py']
  cases.push([course.id,i+1,t.answer,Object.fromEntries(names.filter(k=>k in files).map(k=>[k,files[k]]))])
 }
}
process.stdout.write(JSON.stringify(cases))
"""
if len(sys.argv) == 1:
    cases = json.loads(subprocess.check_output(["node", "-e", script], cwd=root))
    assert len(cases) == 1415
    assert sum(row[0].endswith('ai') for row in cases) == 315
    # Django configures settings once per interpreter. Each chapter
    # shares one checker across ten exercises.
    django = [row for row in cases if row[0] == "studio15"]
    assert len(django) == 100
    for start in range(0, len(django), 10):
        group = django[start:start+10]
        subprocess.run([sys.executable, __file__, "django"], input=json.dumps(group), text=True, check=True)
    cases = [row for row in cases if row[0] != "studio15"]
else:
    cases = json.load(sys.stdin)
with TemporaryDirectory() as directory:
    folder = Path(directory)
    sys.path.insert(0, directory)
    namespace = None
    for course, position, answer, files in cases:
        for name, contents in files.items():
            (folder / name).write_text(contents, encoding="utf8")
        solution = folder / "Check.py"
        solution.write_text(answer, encoding="utf8")
        if course != "studio15" or namespace is None:
            namespace = runpy.run_path(str(folder / "test_solution.py"))
            checker = files["test_solution.py"]
        assert checker == files["test_solution.py"]
        test = namespace["Solution"]("test_scenarios")
        try:
            test.test_scenarios()
        except Exception:
            print(course, position, answer, flush=True)
            raise
        solution.write_text(answer.splitlines()[0] + "\n    return {'incorrect': True}\n", encoding="utf8")
        try:
            test.test_scenarios()
        except AssertionError:
            pass
        else:
            raise AssertionError((course, position, "broken solution passed"))
        if position == 100:
            print(course, "exports passed and rejected incorrect answers", flush=True)
