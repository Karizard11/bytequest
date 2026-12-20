"""Exercise the ten revised Studio 22 test suites using local pytest."""
import json
from pathlib import Path
import subprocess

root = Path(__file__).resolve().parents[1]
bundle = """
const source = require("esbuild").buildSync({
  stdin:{contents:"export {suitePython} from './studio-tests'",resolveDir:process.cwd()},
  platform:"node",bundle:true,write:false
})
const mod = {exports:{}}
new Function("module","exports",source.outputFiles[0].text)(mod,mod.exports)
process.stdout.write(mod.exports.suitePython)
"""
scope = {}
exec(subprocess.check_output(["node", "-e", bundle], cwd=root), scope)
check = scope["check_suite"]
cases = json.loads(subprocess.check_output(["node", "tests/relay.test.cjs", "--cases"], cwd=root))
projects = [t for t in cases if t["id"] == "studio22"]
assert len(projects) == 10
for project in projects:
    suite = project["spec"]["pySuite"]
    assert len(suite["mutants"]) == len(suite["labels"]) == 5
    assert "Detected 5 regressions" in check(project["answer"], suite)
    for version, missing in [("old", -1), ("near", 0)]:
        try:
            check(project[version], suite)
        except ValueError as error:
            assert str(error).endswith(suite["labels"][missing]), (project["key"], error)
        else:
            raise AssertionError((project["key"], version))
print("10 revised pytest suites detected 50 regressions. All 20 omissions diagnosed.")
