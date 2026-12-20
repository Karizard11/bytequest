"""Compare JUnit traces with the JDK, and profile questions with Maven."""
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory

root=Path(__file__).resolve().parents[1]
source="""
const app={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 stdin:{contents:"export * from './src/curriculum/catalogue';export * from './edge-cases'",resolveDir:process.cwd()},
 platform:"node",bundle:true,write:false
}).outputFiles[0].text)(app,app.exports,require)
const {library,plan,cases}=app.exports
const tasks=id=>library.find(c=>c.id===id).lessons.slice(0,100).flatMap(r=>{
 const items=[]
 for(const f of [r.foundation.forecast,r.foundation.recall]){
  if(f)items.push({j:f===r.foundation.recall?r.j-1:r.j,text:f.source,answer:f.answer})
 }
 if(r.k===9)items.push({j:r.j,text:cases[id][r.j][0],answer:cases[id][r.j][1]})
 return items
})
process.stdout.write(JSON.stringify([tasks("studio34"),tasks("studio33")]))
"""
junit,maven=json.loads(subprocess.check_output(["node","-e",source],cwd=root))

def verify_java(directory):
    chunks=[]
    expected=[]
    for j in range(10):
        rows=[t for t in junit if t["j"]==j]
        gate=rows[0]["text"].split("\nWith a fresh fixture")[0]
        chunks.append("static class Chapter"+str(j)+" {\nstatic "+gate+"\nstatic void run(){")
        for row in rows:
            text=row["text"]
            sample=re.search(r"what is the result of (.*?)\? For an exception",text)
            compare=re.search(r"A fresh test compares (.*?) with (-?\d+)\.",text)
            edge=re.search(r"Which outcome should a fresh (.*?) check\?",text)
            if sample:
                expression=sample[1]
            elif edge:
                expression=edge[1]
            else:
                assert compare,text
                expression=f'({compare[1]})=={compare[2]}?"pass":"fail"'
            failure="throw" if compare else "IllegalArgumentException"
            chunks.append("try { Gate gate=new Gate(); System.out.println("+expression+"); }"+
                          ' catch(IllegalArgumentException ex){System.out.println("'+failure+'");}')
            expected.append(str(row["answer"]))
        chunks.append("}}")
    calls="\n".join(f"Chapter{j}.run();" for j in range(10))
    program="class Main { public static void main(String[] args){"+calls+"}\n"+"\n".join(chunks)+"}"
    (directory/"Main.java").write_text(program)
    actual=subprocess.check_output(["java","Main.java"],cwd=directory,text=True).splitlines()
    assert len(actual)==len(expected)==109
    for index,(result,want) in enumerate(zip(actual,expected)):
        assert result==want,(index,result,want)
    print(len(actual),"Java results matched including exceptions, mixed recall and project predictions")

def verify_maven(directory):
    resources=directory/"src/main/resources"
    resources.mkdir(parents=True)
    (resources/"level.txt").write_text("\u0024{log.level}")
    rows=[t for t in maven if t["j"]==7]
    assert len(rows)==11
    for row in rows:
        sample=re.search(r"base log.level is (\w+)\. Profile (\w+) sets log.level to (\w+)\.",row["text"])
        base,profile,level=sample.groups()
        (directory/"pom.xml").write_text(f"""<project>
  <modelVersion>4.0.0</modelVersion>
  <groupId>org.port</groupId><artifactId>level</artifactId><version>1</version>
  <properties><log.level>{base}</log.level></properties>
  <profiles><profile><id>{profile}</id><properties><log.level>{level}</log.level></properties></profile></profiles>
  <build><resources><resource><directory>src/main/resources</directory>
    <filtering>true</filtering></resource></resources></build>
</project>""")
        target=directory/"target/classes/level.txt"
        target.unlink(missing_ok=True)
        command=["mvn","-q","org.apache.maven.plugins:maven-resources-plugin:3.3.1:resources"]
        if "-P"+profile in row["text"]:
            command.append("-P"+profile)
        subprocess.run(command,cwd=directory,check=True,timeout=120)
        assert target.read_text()==row["answer"],row
    print(len(rows),"profile answers matched Maven resource filtering")

with TemporaryDirectory() as tmp:
    verify_java(Path(tmp))
    verify_maven(Path(tmp))
