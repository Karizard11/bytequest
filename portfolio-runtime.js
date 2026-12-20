// Shared by the offline worker and the downloaded Python test file. Each run
// gets a private working folder, including runs that intentionally raise.
export const portfolioPython=String.raw`
def portfolio_run(lab, source, args):
    import os, tempfile, copy
    previous = os.getcwd()
    with tempfile.TemporaryDirectory() as folder:
        try:
            os.chdir(folder)
            env = {"__name__": "exercise"}
            exec(compile(lab["support"], "helpers.py", "exec"), env)
            exec(compile(source, "editor.py", "exec"), env)
            scope = dict(env, args=copy.deepcopy(args))
            exec(compile(lab["probe"], "checks.py", "exec"), scope)
            return scope["result"]
        finally:
            os.chdir(previous)
`

export function portfolioFiles(lab){
 const {expected,cases,support,probe,launch}=lab
 const tests=portfolioPython+String.raw`
from pathlib import Path
import json, unittest
root = Path(__file__).resolve().parent
lab = json.loads((root / "checks.json").read_text(encoding="utf-8"))
program = next(root.glob("Part-*-Solution.py")).read_text(encoding="utf-8")

def exact(a, b):
    if isinstance(b, bool) or isinstance(a, bool):
        return a is b
    if isinstance(b, list):
        return isinstance(a, (tuple, list)) and len(a)==len(b) and all(exact(x,y) for x,y in zip(a,b))
    if isinstance(b, dict):
        return isinstance(a, dict) and a.keys()==b.keys() and all(exact(a[k],b[k]) for k in a)
    return a == b

class TestProject(unittest.TestCase):
    def test_examples(self):
        for args, expected in zip(lab["cases"], lab["expected"]):
            with self.subTest(args=args):
                got = portfolio_run(lab, program, args)
                self.assertTrue(exact(got, expected), (got, expected))

if __name__ == "__main__":
    unittest.main()
`
 return {"test_project.py":tests,"checks.json":JSON.stringify({expected,cases,support,probe},null,2),
   "Run tests.txt":"Keep the files together. Run python3 test_project.py in this folder. Each test starts in a temporary directory."+
   (launch?"\nRun python3 app.py to use the finished project. Files it saves stay in the current folder.":""),
   ...(launch?{"app.py":'from pathlib import Path\nsource = next(Path(__file__).resolve().parent.glob("Part-*-Solution.py"))\n'+support+'\nexec(source.read_text(encoding="utf-8"))\n'+launch+'\n'}:{})}
}
