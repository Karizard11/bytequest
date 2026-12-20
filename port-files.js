import {localFiles} from "./port-native"
import {phpFiles} from "./port-php"
import {versions,junitImports} from "./port-junit"
import kits from "./kits.json"
const verifyXml=`from pathlib import Path
from xml.etree import ElementTree as ET
import subprocess, tempfile

def model(path):
    def visit(element):
        name=element.tag.removeprefix("{http://maven.apache.org/POM/4.0.0}")
        fields={}
        for child in element:
            key, content=visit(child)
            fields.setdefault(key, []).append(content)
        return name, (element.attrib,(element.text or "").strip(),fields)
    return visit(ET.parse(path).getroot())

files=list(Path(".").glob("Part-*-Solution.xml"))+list(Path(".").glob("Check.xml"))
if len(files)!=1:
    raise SystemExit("Keep one solution XML beside this checker.")
if model(files[0])!=model("Model.xml"):
    raise SystemExit("The POM differs from the brief. Verify coordinates, nesting and scope.")
with tempfile.TemporaryDirectory() as work:
    Path(work,"pom.xml").write_bytes(files[0].read_bytes())
    subprocess.run(["mvn","-q","validate"],cwd=work,check=True)
print("Model and Maven validation passed")
`
const verifyJUnit=`from pathlib import Path
from xml.etree import ElementTree as ET
import json, subprocess, tempfile
root=Path(__file__).resolve().parent
files=list(root.glob("Part-*-Solution.java"))+list(root.glob("Check.java"))
if len(files)!=1:
    raise SystemExit("Keep one Java solution beside this checker.")
tests=(root/"Template.txt").read_text().replace("// TESTS",files[0].read_text())
for i,code in enumerate(json.loads((root/"Implementations.json").read_text())):
    with tempfile.TemporaryDirectory() as work:
        src=Path(work,"src/test/java")
        src.mkdir(parents=True)
        Path(work,"pom.xml").write_bytes((root/"pom.xml").read_bytes())
        (src/"GateTest.java").write_text(tests)
        (src/"Gate.java").write_text(code)
        result=subprocess.run(["mvn","-q","test"],cwd=work,capture_output=True,text=True)
        report=Path(work,"target/surefire-reports/TEST-GateTest.xml")
        if not report.exists():
            raise SystemExit("Tests did not compile or run. "+result.stdout[-1200:]+result.stderr[-500:])
        summary=ET.parse(report).getroot()
        errors,failures,tests_run,skipped=[int(summary.get(key,"0")) for key in ("errors","failures","tests","skipped")]
        if not tests_run or skipped or errors:
            raise SystemExit("Check skipped tests and unexpected errors.")
        if not i and (result.returncode or failures):
            raise SystemExit("A test rejects the working implementation.")
        if i and not failures:
            raise SystemExit("An incorrect version escaped detection. Check case "+str(i))
print("Working version accepted and all changes detected.")
`
export function portFiles(t){
 const s=t.spec
 if(s.port)return localFiles(t)
 if(s.phpProject)return phpFiles(s.replay)
 if(s.junit)return {"pom.xml":kits[33].files["pom.xml"],"Implementations.json":JSON.stringify(versions(s.junit),null,2),
  "Template.txt":junitImports+"class GateTest {\n// TESTS\n}\n","check.py":verifyJUnit,
  "Run tests.txt":"Use Python 3, Maven 3.9 and JDK 17 or newer. Run python check.py here. Each version gets its own temporary Maven project. Your tests must pass on the first version and fail on every changed implementation. Run only code you trust."}
 if(s.pom)return {"Model.xml":s.pom,"check.py":verifyXml,
  "Run tests.txt":"Use Python 3.9 or newer, Maven 3.9 and JDK 17 or newer. Run python check.py in this folder. Edit the solution XML to experiment. Run mvn -f Model.xml help:effective-pom to inspect the reference model. Only run trusted builds."}
 return {}
}
