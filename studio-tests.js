import {groups,lab} from "./series-lab"

// The same runner is used inside Pyodide and in the exported project.
// An autouse fixture resets the subject before every student test.
export const suitePython=String.raw`
def check_suite(code,suite):
    import pytest,tempfile,sys,os,uuid,contextlib,io
    from pathlib import Path
    class Results:
        def __init__(self):
            self.failed=set()
            self.passed=set()
            self.errors=[]
        def pytest_runtest_logreport(self,report):
            if report.when=="call":
                if report.failed:self.failed.add(report.nodeid)
                if report.passed:self.passed.add(report.nodeid)
            elif report.failed:self.errors.append(str(report.longrepr)[-300:])
    store=Results()
    versions=[suite["service"]]+suite["mutants"]
    preamble="""import pytest
@pytest.fixture(autouse=True,params=range(%d),ids=lambda n: 'version'+str(n))
def _version(request):
    exec(%r[request.param], globals())
"""%(len(versions),versions)
    with tempfile.TemporaryDirectory() as folder:
        name="test_"+uuid.uuid4().hex
        path=Path(folder)/(name+".py")
        path.write_text(preamble+"\n"+code,encoding="utf8")
        output=io.StringIO()
        try:
            with contextlib.redirect_stdout(output),contextlib.redirect_stderr(output):
                rc=pytest.main(["-q","-s","--tb=short","-p","no:cacheprovider","--disable-warnings","--assert=plain","--rootdir="+folder,str(path)],plugins=[store])
        finally:
            sys.modules.pop(name,None)
        def present(group,i):
            return any(("version"+str(i)+"]") in s or ("version"+str(i)+"-") in s for s in group)
        if store.errors:raise ValueError(store.errors[0])
        if rc not in (0,1) or not present(store.passed,0):
            raise ValueError("Define a passing test_ function. "+output.getvalue()[:380])
        if present(store.failed,0):raise ValueError("Your test rejects the correct implementation. Check the expected values.")
        for i,label in enumerate(suite["labels"],1):
            if not present(store.failed,i):raise ValueError("An incorrect implementation still passes. Exercise this case: "+label)
    return "Correct implementation passed. Detected "+str(len(versions)-1)+" regressions."
`

const chapters=[
 ["Write a separate test_ function for each behavior. A failed assertion identifies the example that changed.","def fare(n): return n*3",[[0,0],[1,3],[2,6],[5,15]],"fare","What does an assertion compare?","Observed and expected values","Two filenames","Two test names"],
 ["A boundary test includes values just below and above a limit and the exact limit.","def board(n): return 0<n<=8",[[0,false],[1,true],[8,true],[9,false]],"board","Which valid party catches a strict upper bound?","8","9","0"],
 ["Pytest discovers module functions whose names begin with test_. Give the failure a name that explains the behavior.","def status(n): return 'invalid' if n<0 else 'empty' if not n else 'full' if n>=8 else 'open'",[[-1,"invalid"],[0,"empty"],[3,"open"],[8,"full"]],"status","Which function is discovered by default?","test_full","check_full","full_test_case"],
 ["Use pytest.raises(ValueError) as a context manager around just the call that should fail.","def reserve(n):\n    if not 1<=n<=8: raise ValueError('party')\n    return 8-n",[[-1,null],[0,null],[8,0],[9,null]],"reserve","Which exception should a negative party raise here?","ValueError","KeyError","IndexError"],
 ["Request tmp_path as a test parameter. It gives each test a private folder. Read the file back to verify its contents.","def save(path,n): path.write_text(str(n))",[[0,"0"],[2,"2"],[8,"8"],[13,"13"]],"save","Which fixture isolates file writes?","tmp_path","capsys","monkeypatch"],
 ["A fixture is a named source of fresh input. Use @pytest.fixture to supply a list called crew containing Jo and Mia.","def room(crew,n): return max(0,8-len(crew)-n)",[[0,6],[1,5],[6,0],[9,0]],"room","How many free seats are left before adding anyone?", "6","8","0"],
 ["Parametrization runs a test once per row. Each row should expose a different behavior of the pricing rule.","def price(n): return 0 if n<=0 else n*2 if n<4 else n+4",[[0,0],[1,2],[4,8],[6,10]],"price","How many runs do four parameter rows produce?","4","1","8"],
 ["Replace a time source for the duration of the test. monkeypatch restores the original attribute even when a test fails.","class Clock:\n    def now(self): return 0\nclock=Clock()\ndef wait(): return max(0,18-clock.now())",[[9,9],[17,1],[18,0],[21,0]],"wait","Which fixture restores the patched clock?","monkeypatch","tmp_path","capsys"],
 ["Roundoff can change the least significant digits. Compare the conversion with pytest.approx and a tolerance that still catches a whole-unit error.","def hours(n): return n/60",[[1,1/60],[30,.5],[90,1.5],[125,125/60]],"hours","Which helper accepts normal floating-point noise?","pytest.approx","pytest.raises","pytest.fail"],
 ["Combine valid responses, invalid arguments and a sold-out boundary. Keep the expected result independent of the implementation.","def left(n):\n    if n<0 or n>8: raise ValueError('count')\n    return 8-n",[[-1,null],[0,8],[8,0],[9,null]],"left","Which example distinguishes zero from an invalid argument?","left(0)","left(3)","left(9)"]
]
const py=v=>v===true?"True":v===false?"False":v===null?"None":JSON.stringify(v)
const regressions=[
 [7,21,"A larger party still pays three per passenger."],
 [7,true,"Seven fits below capacity. Check a valid interior point too."],
 [9,"full","Going over capacity is still full. Equality alone cannot detect overflow."],
 [1,7,"A single passenger is the smallest valid reservation."],
 [105,"105","A three-digit count must survive the file round trip intact."],
 [7,0,"The result must stay at zero when one extra passenger arrives."],
 [3,6,"Three is the upper end of the first positive price band."],
 [0,18,"A clock reading of zero is a real time, not missing data."],
 [0,0,"Zero minutes must not acquire a positive minimum charge."],
 [7,1,"The last free place matters just below the capacity boundary."]
]
const pytestTrace=[
 "Read the call inside assert first. A fare of three per rider gives six for two riders. An assertion comparing that result to seven fails.",
 "Trace one passenger through both comparisons. The count is positive and at most eight, so that passenger can board.",
 "During discovery pytest looks at the name of the test function. A helper named check_price is skipped by the default rule.",
 "Nine exceeds capacity. Execution stops at raise, so use pytest.raises to check the exception.",
 "Writing the number 12 converts it to the two characters 1 and 2. Reading the file gives text. Compare against a quoted string.",
 "With two people already present and one new arrival, five of eight places remain. A fresh fixture resets the list before the next test.",
 "Pick one parameter row and substitute its input into price. At four, the final branch adds four, giving eight.",
 "Supplying a clock reading of 15 leaves three hours before 18. At 20 the wait stays at zero. A patched clock makes both cases repeatable.",
 "Thirty minutes divided by sixty gives half an hour. approx checks a number within a tolerance instead of comparing formatted strings.",
 "At eight seats the remaining count is zero. Nine is outside the accepted interval, so test the exception on a separate call."
]
export function pytestLab(c,j,k,relay=false){
 const [idea,service,original,name,...edge]=chapters[j]
 const cases=relay?[...original,regressions[j].slice(0,2)]:original
 const ids=relay?[...groups[k],4]:groups[k]
 function examples(chosen){
  if(j===6)return 'import pytest\n@pytest.mark.parametrize("n,want",['+chosen.map(i=>"("+cases[i].join(",")+")").join(",")+'])\ndef test_price(n,want):\n    assert price(n)==want'
  const rows=chosen.map(i=>{
   const [n,y]=cases[i]
   const args=({4:"tmp_path",5:"crew",7:"monkeypatch"})[j]||""
   const call=name+"("+n+")"
   const body=y===null?"with pytest.raises(ValueError):\n        "+call:
    j===4?'p=tmp_path / "count.txt"\n    save(p,'+n+')\n    assert p.read_text()=='+py(y):
    j===5?"assert room(crew,"+n+")=="+y:
    j===7?'monkeypatch.setattr(clock,"now",lambda: '+n+')\n    assert wait()=='+y:
    "assert "+call+" == "+(j===8?"pytest.approx("+y+")":py(y))
   return "def test_"+name+"_"+String(n).replace("-","minus_")+"("+args+"):\n    "+body
  })
  return 'import pytest\n'+(j===5?'@pytest.fixture\ndef crew():return ["Jo","Mia"]\n\n':'')+rows.join("\n\n")
 }
 const mutants=ids.map(i=>{
  const [n,want]=cases[i],signature=service.match(new RegExp("def "+name+"\\([^)]*\\):"))[0]
  const wrong=j===4?'return path.write_text("wrong")':"return "+(typeof want==="boolean"?py(!want):typeof want==="number"?py(want+1):want===null?"0":'"other"')
  return service+"\n_original="+name+"\n"+signature+"\n    if "+(j===7?"clock.now()":"n")+"=="+n+": "+wrong+"\n    return _original("+(({4:"path,n",5:"crew,n",7:""})[j]??"n")+")"
 })
 const labels=ids.map(i=>{
  const [n,y]=cases[i]
  return (j===7?"clock.now() = "+n:j===4?"save(path,"+n+") file contents":j===5?"room(['Jo','Mia'],"+n+")":name+"("+n+")")+" → "+(y===null?"raises ValueError":py(y))
 })
 const suite={service,mutants,labels}
 const goal="Write pytest tests. We supply this implementation automatically. Do not copy it into the editor. Your tests must accept the working code and fail on each altered behavior.\n"+service+"\n"+labels.join("\n")+"\n"+idea
 const example=examples([(ids.at(-1)+1)%4])
 const n=[0,1,2,4,7,8,9,-1,10][k],minute=[0,9,17,18,19,20,21,16,14][k]
 const [question,value]=[
  ["An assertion expects "+(k%2?3*n+1:3*n)+" from fare("+n+"). Type pass or fail.",k%2?"fail":"pass"],
  ["With party "+n+", what exact Boolean should the board test expect?",py(n>0&&n<=8)],
  ["A module has "+(k+1)+" functions named test_status_0 through test_status_"+k+" and three functions named check_*. How many tests are discovered by default?",k+1],
  ["For reserve("+n+"), what should the test expect? Type a number or the exception name.",n<1||n>8?"ValueError":8-n],
  ["A private file is written by save(path,"+n+"). What text does path.read_text() return? Omit the quotes.",n],
  ["The crew fixture returns two people. What should room(crew,"+k+") return?",Math.max(0,6-k)],
  ["The parameter row is ("+n+", want). Which integer should price produce?",n<=0?0:n<4?n*2:n+4],
  ["monkeypatch sets clock.now() to "+minute+". Which number should the wait test expect?",Math.max(0,18-minute)],
  ["A test expects hours("+(15*(k+1))+") to equal pytest.approx(want). Give want in hours as a decimal or whole number with no trailing zeros.",(k+1)/4],
  ["The test calls left("+n+"). Type the remaining count or the exception name.",n<0||n>8?"ValueError":8-n]
 ][j]
 const forecast=[service+"\n\n"+question,value,idea]
 const result=lab(c,j,k,{lang:"Python",ext:"py",idea,sample:service+"\n\n# Example test\n"+example,trace:pytestTrace[j],answer:examples(ids),goal,title:labels.at(-1),forecast,edge,
  spec:{pySuite:suite,workshopId:c.id},start:k<8?(ids.length===1?"def test_"+name+"():\n    assert True":examples(ids.slice(0,-1))):""})
 if(relay){
  result.task.topic+="\nThe fifth behavior is a new regression. Keep the original four covered too."
  result.task.hint=regressions[j][2]
 }
 result.task.l.science="pytest"
 return result
}
export function pytestFiles(suite){
 return {"requirements.txt":"pytest\n","service.py":suite.service,
  "Run tests.txt":"Install pytest. Run python check_suite.py to test the working service and its regressions.",
  "check_suite.py":suitePython+'\nimport json\nfrom pathlib import Path\nfile=next(iter([*Path().glob("Part-*-Solution.py"), *Path().glob("Check.py")]))\nprint(check_suite(file.read_text(),json.loads('+JSON.stringify(JSON.stringify(suite))+')))\n'}
}
