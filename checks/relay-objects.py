"""Run the two-step class exercises outside ByteQuest against their probe logs."""
import json
from pathlib import Path
import re
import subprocess
import sys
from tempfile import TemporaryDirectory

root=Path(__file__).resolve().parents[1]
rows=json.loads(subprocess.check_output(["node","tests/relay.test.cjs","--cases"],cwd=root))

def example(t):
    lang=t["l"]["lang"]
    name=re.search(r"class (\w+)",t["answer"])[1]
    emit={"Python":"print({})","JavaScript":"console.log({});","C++":"std::cout << {} << '\\n';",
          "Java":"System.out.println({});","C#":"System.Console.WriteLine({});"}[lang]
    lines=[]
    values=[]
    def declare(key,value):
        if lang=="Python":
            return f"{key}={name}({value})"
        if lang=="C++":
            return f"{name} {key}({value});"
        return ("const " if lang=="JavaScript" else name+" ")+f"{key}=new {name}({value});"

    for call,result,*init in t["spec"]["probes"]:
        if init:
            for line in init[0].splitlines():
                key,value=re.search(r"(\w+) = .*?\((\d+)\)",line).groups()
                lines.append(declare(key,value))
        lines.append(emit.format(call))
        values.append(str(result))
    # Derive an independent run from the learner's final question.
    start,n,m,read=re.search(r"starts at (\d+).*previewPair\((\d+), (\d+)\) and then (\w+)\(\)",t["edge"][0]).groups()
    lines.extend([declare("quote",start),emit.format(f"quote.previewPair({n},{m})"),emit.format(f"quote.{read}()")])
    values+=t["edge"][1].split(", ")
    return "\n".join(lines),values

def verify(course,d):
    lessons=[t for t in rows if t["id"]==course]
    assert len(lessons)==10
    lang=lessons[0]["l"]["lang"]
    classes=[]
    main=[]
    expected=[]
    for t in lessons:
        program,values=example(t)
        classes.append(t["answer"])
        main.append(program if lang=="Python" else "{\n"+program+"\n}")
        expected+=values
    prefix,begin,end,file,command={
      "Python":("","","","relay.py",[sys.executable,"relay.py"]),
      "JavaScript":("","","","relay.js",["node","relay.js"]),
      "Java":("","class Main { public static void main(String[] args){","}}","Main.java",["java","Main"]),
      "C++":("#include <iostream>","int main(){","}","relay.cpp",[str(d/"relay")]),
      "C#":("","class Program { static void Main(){","}}","Program.cs",["dotnet","run","--no-build"])
    }[lang]
    (d/file).write_text("\n".join([prefix,*classes,begin,*main,end]))
    if lang=="Java":
        subprocess.run(["javac",file],cwd=d,check=True)
    if lang=="C++":
        subprocess.run(["c++","-std=c++17",file,"-o","relay"],cwd=d,check=True)
    if lang=="C#":
        (d/"relay.csproj").write_text('<Project Sdk="Microsoft.NET.Sdk"><PropertyGroup><OutputType>Exe</OutputType><TargetFramework>net8.0</TargetFramework></PropertyGroup></Project>')
        subprocess.run(["dotnet","build","--nologo","-v:q"],cwd=d,check=True)
    actual=subprocess.check_output(command,cwd=d,text=True).splitlines()
    assert len(expected)==len(actual)
    for i,(want,got) in enumerate(zip(expected,actual)):
        assert want==got,(course,i,want,got)
    print(course,len(actual),"observations matched")

for course in ["oop","objpy","objjs","objjava","objcpp","objcs"]:
    with TemporaryDirectory() as folder:
        verify(course,Path(folder))
