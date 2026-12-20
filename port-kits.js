// Checks for the original repair projects, separate from typed chapter exports.
const setup=`from pathlib import Path
import os, subprocess, tempfile, shutil, re
from xml.etree import ElementTree as ET

def run(*args):
    result=subprocess.run(args,cwd=folder,timeout=150,capture_output=True,text=True)
    if result.returncode:
        raise AssertionError(result.stderr[-600:]+result.stdout[-1200:])
    return result.stdout.strip()

with tempfile.TemporaryDirectory() as folder:
    for item in Path(".").iterdir():
        if item.is_file() and item.suffix in (".cs",".csproj",".xml",".cpp",".h",".go",".rs",".kt",".swift",".dart",".php"):
            shutil.copy2(item,folder)
    if Path("src").is_dir():
        shutil.copytree("src",Path(folder,"src"))
`
const springTest=`package port;
import org.junit.jupiter.api.Test;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class AppTest {
    @Test void checksCapacity() throws Exception {
        var mvc=MockMvcBuilders.standaloneSetup(new App()).build();
        for(int n:new int[]{0,3,8}){
            mvc.perform(get("/seats").param("aboard",Integer.toString(n)))
               .andExpect(status().isOk()).andExpect(jsonPath("$.free").value(8-n));
        }
        for(String value:new String[]{"bad","-1","9"}){
            mvc.perform(get("/seats").param("aboard",value)).andExpect(status().isBadRequest());
        }
        mvc.perform(get("/seats")).andExpect(status().isBadRequest());
    }
}`
const maven=`    run("mvn","-q","test")
    reports=list(Path(folder,"target/surefire-reports").glob("TEST-*.xml"))
    assert reports and sum(int(ET.parse(file).getroot().get("tests")) for file in reports)>0
`
const tests=[
 `    run("dotnet","build","Harbor.csproj","--verbosity","quiet")
    for attempt in range(2):
        assert run("dotnet","bin/Debug/net8.0/Harbor.dll")=="4", "Keep one saved row across repeated runs"
`,
 maven,
 `    root=ET.parse("pom.xml").getroot()
    ns="{http://maven.apache.org/POM/4.0.0}"
    assert root.findtext(ns+"artifactId")=="tickets"
    assert root.findtext(f"{ns}properties/{ns}maven.compiler.target")=="17"
    assert root.findtext(f"{ns}dependencies/{ns}dependency/{ns}scope")=="test"
`+maven,
 maven,
 `    run("mvn","-q","compile","dependency:build-classpath","-Dmdep.outputFile=cp")
    classpath="target/classes"+os.pathsep+Path(folder,"cp").read_text().strip()
    assert run("java","-cp",classpath,"port.App").splitlines()[-1]=="1", "Check the generated id"
`,
 `    run("c++","-std=c++20","lifetime.cpp","-o","demo")
    assert run("./demo")=="3", "Read from the new owner"
`,
 `    run("c++","-std=c++20","routes.cpp","-o","demo")
    assert run("./demo")=="4", "The first exact fit is valid"
`,
 `    # Compile the actual method in a small lamp double. Engine wiring needs UE.
    method=re.search(r"void\\s+UpdateGate\\s*\\([^)]*\\)\\s*\\{[^{}]*\\}",Path("FerryBeacon.h").read_text())
    assert method, "Keep the UpdateGate method"
    source="""#include <cassert>
using int32=int;
struct Light{float value;void SetIntensity(float n){value=n;}} light;
Light* Lamp=&light;
"""+method.group()+"""
int main(){
    for(int n=-1;n<=10;n++){
        UpdateGate(n);
        assert(light.value==(n>0 && n<=8 ? 5000.f:0.f));
    }
}
"""
    Path(folder,"rule.cpp").write_text(source)
    run("c++","-std=c++20","rule.cpp","-o","demo")
    run("./demo")
`,
 `    run("c++","-std=c++20","measure.cpp","-o","demo")
    assert re.fullmatch(r"200000 items in [0-9]+ us",run("./demo")), "Check work count and units"
`,
 `    assert run("go","run","main.go").splitlines()==["5","0","invalid count"]
`,
 `    run("rustc","--edition=2021","main.rs","-o","demo")
    assert run("./demo").splitlines()==["5","0","invalid count"]
`,
 `    run("kotlinc","Main.kt","-include-runtime","-d","checks.jar")
    assert run("java","-jar","checks.jar").splitlines()==["5","0","Invalid"]
`,
 `    assert run("swift","main.swift").splitlines()==["5","0","Invalid"]
`,
 `    assert run("dart","main.dart").splitlines()==["5","0","Invalid"]
`,
 `    import json
    assert json.loads(run("php","index.php"))==[5,0,None]
`
]
export function extendPortKits(kits){
 tests.forEach((body,i)=>{
  const files=kits[30+i].files
  if(i===0)files["Harbor.csproj"]=files["Harbor.csproj"].replace("8.0.*","8.0.20").replace("</Project>",'<ItemGroup><Compile Remove="Reference/**/*.cs" /></ItemGroup></Project>')
  if(i===1){
   files["src/test/java/port/AppTest.java"]=springTest
   files["pom.xml"]=files["pom.xml"].replace("</dependencies>","<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-test</artifactId><scope>test</scope></dependency></dependencies>")
  }
  files["check.py"]=setup+body+'print("Project checks passed")\n'
  files["README.md"]+="\nUse Python 3 and your project tools. Run python check.py in the extracted folder. This tests your working files in a temporary directory. Try changing one boundary and rerun. Only execute code you trust.\n"
  if(i===7)files["README.md"]+="The C++ test runs UpdateGate against a lamp double. Build and play in Unreal Engine to check generated code, actor registration and lighting.\n"
 })
}
