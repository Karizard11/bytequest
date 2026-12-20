import {printLine} from "./port-runner"
import {efTypes} from "./port-services"
import {inspectOwners} from "./port-owners"
import kits from "./kits.json"
// Exercise sources live outside the compiler's source tree. The learner edits
// one snippet. Rebuild the test program from it for each run.
export function nativeProgram(lang,imports,blocks){
 const body=blocks.map(([setup,source])=>setup+"\n"+source+"\n")
 const join=(left,right="}")=>body.map(b=>left+"\n"+b+right).join("\n")
 switch(lang){
 case "C++":return imports+"\nint main(){std::cout << std::boolalpha;\n"+join("{")+"\n}\n"
 case "Rust":return "#![allow(unused)]\n"+imports+"\nfn main(){\n"+join("{")+"\n}\n"
 case "Go":return "package main\n"+imports+"\nfunc main(){\n"+join("{")+"\n}\n"
 case "Kotlin":return imports+"\nsuspend fun main(){\n"+join("run {")+"\n}\n"
 case "Swift":return imports+"\n"+join("do {")+"\n"
 case "Dart":return imports+"\nFuture<void> main() async {\n"+join("{")+"\n}\n"
 case "Java":{
  const orm=imports.includes("SessionFactory")
  const cases=blocks.map(([setup,code])=>"{\n"+setup+"\n"+code+"\n"+(orm?
   (setup.includes("Session next=")?"next.close();\n":"")+"if(session.isOpen())session.close();":"")+"\n}")
  return imports+'\npublic static void main(String[] args) throws Exception {\nSystem.setOut(new java.io.PrintStream("observed.txt"));\n'+cases.join("\n")+"\n"+(orm?"factory.close();":"app.close();")+"\n}}\n"
 }
 case "C#":return imports+"\n"+join("{")+"\n"+efTypes+"\n"
 }
 throw Error("Unknown local compiler "+lang)
}
const commands={
 "C++":["main.cpp",["c++","-std=c++20","main.cpp","-o","checks"],["./checks"],"a C++20 compiler"],
 Rust:["main.rs",["rustc","--edition=2021","main.rs","-o","checks"],["./checks"],"Rust 2021 or newer"],
 Go:["main.go",null,["go","run","main.go"],"Go"],
 Kotlin:["Main.kt",["kotlinc","Main.kt","-include-runtime","-d","checks.jar"],["java","-jar","checks.jar"],"Kotlin and a JDK"],
 Swift:["main.swift",["swiftc","main.swift","-o","checks"],["./checks"],"Swift 5.7 or newer"],
 Dart:["main.dart",null,["dart","main.dart"],"Dart 3"],
 Java:["Main.java",["javac","Main.java"],["java","Main"],"JDK 17 or newer"],
 "C#":["Program.cs",["dotnet","build","Checks.csproj","--verbosity","quiet"],["dotnet","run","--no-build","--project","Checks.csproj"],"the .NET 8 SDK"]
}
export function localFiles(t){
 const {port,replay,ext}=t.spec
 const [name,compile,run,tools]=commands[port.lang]
 const src=nativeProgram(port.lang,port.imports,replay.map(([setup])=>[setup,"// BYTEQUEST_SOLUTION"]))
 const cmd=x=>JSON.stringify(x)
 const check=`from pathlib import Path
import json, re, subprocess, tempfile

root = Path(__file__).resolve().parent
files = list(root.glob("Part-*-Solution.${ext}")) + list(root.glob("Check.${ext}"))
if len(files) != 1:
    raise SystemExit("Keep exactly one solution file next to this checker.")
snippet = files[0].read_text(encoding="utf8")
${t.spec.owner?'snippet = "\\n".join(line + "\\n" + '+JSON.stringify(inspectOwners)+' for line in snippet.splitlines() if line.strip() and not line.strip().startswith("//"))':""}
${t.spec.reportFields?'if re.search(r"\\breport\\w+\\s*(?::=|=)", snippet): snippet += '+cmd("\n"+t.spec.reportFields.map(key=>printLine(port.lang,key)).join("\n")):""}
program = (root/"Template.txt").read_text(encoding="utf8").replace("// BYTEQUEST_SOLUTION", snippet)
expected = json.loads((root/"Expected.json").read_text(encoding="utf8"))
with tempfile.TemporaryDirectory() as work:
    Path(work, "${name}").write_text(program, encoding="utf8")
    if (root/"Checks.csproj").exists():
        Path(work,"Checks.csproj").write_bytes((root/"Checks.csproj").read_bytes())
    ${port.lang==="Java"?`Path(work,"pom.xml").write_bytes((root/"pom.xml").read_bytes())
    subprocess.run(["mvn","-q","dependency:build-classpath","-Dmdep.outputFile=cp"],cwd=work,check=True)
    cp = str(Path(work)) + __import__("os").pathsep + Path(work,"cp").read_text().strip()
    subprocess.run(["javac","-cp",cp,"Main.java"],cwd=work,check=True)`:compile?"subprocess.run("+cmd(compile)+", cwd=work, check=True)":"# Run with the language's own driver"}
    result = subprocess.run(${port.lang==="Java"?'["java","-cp",cp,"Main"]':cmd(run)}, cwd=work, text=True, capture_output=True, timeout=90)
    if result.returncode:
        raise SystemExit(result.stderr or result.stdout)
    actual = (Path(work,"observed.txt").read_text() if Path(work,"observed.txt").exists() else result.stdout).rstrip().splitlines()
    if actual != expected:
        raise SystemExit(f"Expected {expected}, got {actual}")
    print("All scenarios passed")
`
 const files={"Template.txt":src,"Expected.json":JSON.stringify(replay.flatMap(([,value])=>value.split("\n")),null,2),"check.py":check,
 "Run tests.txt":"Use Python 3 and "+tools+". Extract the entire folder. Run python check.py in this directory. Edit your solution file to experiment. Template.txt contains setup and one insertion point per scenario. Only run trusted code."}
 if(port.lang==="C#")files["Checks.csproj"]=kits[30].files["Harbor.csproj"].replace("8.0.*","8.0.20")
 if(port.lang==="Java"){
  files["pom.xml"]=kits[t.spec.workshopId==="studio32"?31:34].files["pom.xml"].replace("</dependencies>",
   t.spec.workshopId==="studio32"?"<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-test</artifactId><scope>test</scope></dependency></dependencies>":"</dependencies>")
  files["Run tests.txt"]+=" Install Maven 3.9 as well. The first run downloads dependencies."
 }
 return files
}
