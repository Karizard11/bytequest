"""Check the eight language relays with a single native run per language."""
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

root=Path(__file__).resolve().parents[1]
cases=json.loads(subprocess.check_output(["node","tests/relay.test.cjs","--cases"],cwd=root))
# Each block gets fresh declarations. Include wrong programs in the same
# compilation so that syntax errors cannot masquerade as failed calculations.
formats={
    "cs":("using System;\nclass Program { static void Main() {","}}","Program.cs",["dotnet","run","--no-build"]),
    "cpp":("#include <iostream>\n#include <vector>\nint main(){","}","main.cpp",["./main"]),
    "java":("class Main { public static void main(String[] args){","}}","Main.java",["java","Main"]),
    "rust":("fn main(){","}","main.rs",["./main"]),
    "go":('package main\nimport "fmt"\nfunc main(){',"}","main.go",["go","run","main.go"]),
    "lua":("","","main.lua",["lua","main.lua"]),
    "ruby":("","","main.rb",["ruby","main.rb"]),
    "php":("<?php","","main.php",["php","main.php"])
}

def verify(course,d):
    prefix,suffix,filename,run=formats[course]
    code=[prefix]
    tasks=[t for t in cases if t["id"]==course]
    assert len(tasks)==10
    expected=[]
    for t in tasks:
        for version in ("answer","near","old"):
            size=3 if version=="old" else 2
            for setup,want in t["spec"]["replay"]:
                begin,end={"lua":("do","end"),"ruby":("begin","end")}.get(course,("{","}"))
                code.extend((begin,setup,t[version],end))
                expected.append((t["p"],version,size,want.splitlines()))
    (d/filename).write_text("\n".join(code+[suffix]))
    if course=="cs":
        (d/"relay.csproj").write_text('<Project Sdk="Microsoft.NET.Sdk"><PropertyGroup><OutputType>Exe</OutputType><TargetFramework>net8.0</TargetFramework></PropertyGroup></Project>')
        (d/"NuGet.Config").write_text("<configuration><packageSources><clear/></packageSources></configuration>")
        subprocess.run(["dotnet","build","--nologo","-v:q"],cwd=d,check=True)
    elif course=="java":
        subprocess.run(["javac",filename],cwd=d,check=True)
    elif course=="cpp":
        subprocess.run(["c++","-std=c++17",filename,"-o","main"],cwd=d,check=True)
    elif course=="rust":
        subprocess.run(["rustc",filename],cwd=d,check=True)
    lines=subprocess.check_output(run,cwd=d,text=True).splitlines()
    pos=0
    rejected=set()
    for p,version,size,want in expected:
        actual=lines[pos:pos+size]
        pos+=size
        if version=="answer":
            assert actual==want,(course,p,want,actual)
        elif actual!=want:
            rejected.add((p,version))
    assert pos==len(lines),(course,pos,len(lines))
    assert len(rejected)==20,(course,rejected)
    print(course,"70 cases passed, 10 originals and 10 boundary mistakes rejected")

for course in formats:
    with TemporaryDirectory() as work:
        verify(course,Path(work))
