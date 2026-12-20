"""Exercise the actual exported Python files with local packages."""
from pathlib import Path
import json
import os
import subprocess
import sys
from tempfile import TemporaryDirectory

root = Path(__file__).resolve().parent
source = """
const m={exports:{}}
const bundle=require("esbuild").buildSync({stdin:{contents:
 "export * from './src/curriculum/catalogue'; export * from './field-course'; export * from './voyage'; export * from './series-course'",
 resolveDir:process.cwd()},bundle:true,platform:"node",write:false})
new Function("module","exports","require",bundle.outputFiles[0].text)(m,m.exports,require)
const {seriesIds,library,plan,fieldFiles,kitFiles,tours}=m.exports
const files={departures:kitFiles(14,tours[14].script)}
for(const c of library.filter(x=>seriesIds.includes(x.id))){
 const i=c.id==="studio15"?69:99
 const t=plan(c.ci,i).tasks.at(-1),lab=t.spec?.fieldLab
 if(lab&&(!c.kit||c.ci<70))files[c.id]={...fieldFiles(lab),"Check.py":t.answer,broken:lab.kind==="script"?"result = None":"def "+(lab.entry||"solve")+"(x): return None"}
}
process.stdout.write(JSON.stringify(files))
"""
exports = json.loads(subprocess.check_output(["node", "-e", source], cwd=root))
assert len(exports) == 14
for name, files in exports.items():
    with TemporaryDirectory() as directory:
        broken = files.pop("broken", None)
        for filename, text in files.items():
            path = Path(directory, filename)
            path.parent.mkdir(exist_ok=True, parents=True)
            path.write_text(text, encoding="utf8")
        def run_tests():
            return subprocess.run([sys.executable, "-m", "unittest", "discover"],
                                  cwd=directory, capture_output=True, text=True,
                                  env={**os.environ, "PYTHONDONTWRITEBYTECODE": "1"})
        good = run_tests()
        assert good.returncode == 0 and "Ran 0 tests" not in good.stderr, (name, good.stderr)
        if name == "departures":
            Path(directory, "manage.py").write_text(files["manage.py"].replace("18:00", "08:00"))
        else:
            Path(directory, "Check.py").write_text(broken, encoding="utf8")
        bad = run_tests()
        assert bad.returncode and "AssertionError" in bad.stderr, (name, bad.stderr)
        print(name, "accepted the solution and rejected the wrong result", flush=True)
