import {XMLParser,XMLValidator} from "fast-xml-parser"
import {lab,groups,instructions} from "./series-lab"
const text=(tag,value)=>"<"+tag+">"+value+"</"+tag+">"
const coords=(group,artifact,version)=>text("groupId",group)+text("artifactId",artifact)+text("version",version)
const node=(group,name,version,scope="")=>text("dependency",coords(group,name,version)+(scope?text("scope",scope):""))
const junit=node("org.junit.jupiter","junit-jupiter","5.11.4","test")
const plugin=(name,v)=>text("plugin",coords("org.apache.maven.plugins","maven-"+name+"-plugin",v))
const profile=(id,level)=>text("profile",text("id",id)+text("properties",text("log.level",level)))
const parts=[
 ["Project metadata explains the artifact without changing how consumers resolve it. Keep the machine-readable coordinates and human-readable name separate.",
  ["name","Port tickets"],["description","Seat counter"],["url","https://example.org/port"],["inceptionYear","2026"]],
 ["Maven uses groupId, artifactId and version as the coordinates. Packaging selects the output type.",
  ["groupId","org.example.harbor"],["artifactId","gate"],["version","2.1.0"],["packaging","jar"]],
 ["A release level limits the Java API and class format. Put compiler settings inside properties. A property name may contain dots.",
  ["properties/maven.compiler.release","17"],["properties/project.build.sourceEncoding","UTF-8"],["properties/project.reporting.outputEncoding","UTF-8"],["properties/maven.compiler.parameters","true"]],
 ["Use exact versions in dependencyManagement. Properties are named settings. Compare the pinned version to its property before replacing a literal with a property reference.",
  ["properties/junit.version","5.11.4"],["properties/h2.version","2.3.232"],
  ["dependencyManagement/dependencies/dependency",coords("org.junit.jupiter","junit-jupiter","5.11.4")],["dependencyManagement/dependencies/dependency",coords("com.h2database","h2","2.3.232")]],
 ["Test libraries should not enter the production classpath. A database driver needed only at runtime can use runtime scope.",
  ["dependencies",junit],["dependencies",node("com.h2database","h2","2.3.232","runtime")],["dependencies",node("org.slf4j","slf4j-api","2.0.16")],["dependencies",node("jakarta.servlet","jakarta.servlet-api","6.1.0","provided")]],
 ["Read the dependency tree from the root out. An exclusion belongs to a specific dependency. Compare the graph using mvn dependency:tree after export.",
  ["dependencies",node("org.slf4j","slf4j-simple","2.0.16").replace("</dependency>",'<exclusions><exclusion><groupId>org.slf4j</groupId><artifactId>slf4j-api</artifactId></exclusion></exclusions></dependency>')],
  ["dependencies",node("org.slf4j","slf4j-api","2.0.16")],["dependencies",junit],["dependencies",node("com.h2database","h2","2.3.232","test")]],
 ["Surefire runs unit tests during test. Declaring a dependency supplies classes. A plugin configures a build step.",
  ["properties/maven.compiler.release","17"],["dependencies",junit],["build/plugins",plugin("compiler","3.13.0")],["build/plugins",plugin("surefire","3.5.2")]],
 ["Profiles override properties. Give each profile a stable id. Inspect a merged profile with mvn help:effective-pom -Pdev.",
  ["properties/log.level","WARN"],["profiles",profile("dev","DEBUG")],["profiles",profile("ci","INFO")],["profiles",profile("quiet","ERROR")]],
 ["The install phase writes a local artifact under the group path, artifact and version. A SNAPSHOT identifies a development build. Never publish from the game.",
  ["artifactId","port-store"],["version","1.1.0-SNAPSHOT"],["build/finalName","harbor"],["build/plugins",plugin("install","3.1.3")]],
 ["Pin the compiler and test runner, install test-only dependencies and target Java 17. Inspect the generated jar and run mvn test before sharing.",
  ["properties/maven.compiler.release","17"],["build/plugins",plugin("compiler","3.13.0")],["build/plugins",plugin("surefire","3.5.2")],["dependencies",junit]]
]
function pom(chapter,ids){
 const tree={modelVersion:"4.0.0",groupId:"org.example",artifactId:"tickets",version:"1.0.0"}
 for(const i of ids){
  const [path,fragment]=chapter[i+1]
  const names=path.split("/"),key=names.pop()
  let o=tree
  for(const n of names)o=o[n]??={}
  if(["plugins","dependencies","profiles"].includes(key))o[key]=(o[key]||"")+fragment
  else if(key==="dependency")o[key]=(o[key]||"")+text("dependency",fragment)
  else o[key]=fragment
 }
 function tags(row){
  return Object.entries(row).map(([key,val])=>key==="dependency"?val:text(key,typeof val==="string"?val:tags(val))).join("\n")
 }
 return "<project>\n"+tags(tree)+"\n</project>"
}
function parse(xml){
 if(/<!|<\?[^x]/i.test(xml))throw Error("Use plain POM elements only.")
 const valid=XMLValidator.validate(xml)
 if(valid!==true)throw Error("XML line "+valid.err.line+" · "+valid.err.msg)
 const parser=new XMLParser({ignoreAttributes:false,parseTagValue:false,processEntities:false,trimValues:true})
 const doc=parser.parse(xml)
 if(!doc.project||typeof doc.project!=="object")throw Error("Start with a project root and modelVersion.")
 delete doc["?xml"]
 if(doc.project["@_xmlns"]==="http://maven.apache.org/POM/4.0.0")delete doc.project["@_xmlns"]
 return doc
}
function difference(want,got,path){
 if(want===got)return ""
 if(!want||!got||typeof want!=="object"||typeof got!=="object"||Array.isArray(want)!==Array.isArray(got))return path
 for(const key of new Set([...Object.keys(want),...Object.keys(got)])){
  const child=difference(want[key],got[key],path+"/"+key)
  if(child)return child
 }
 return ""
}
export function checkPom(code,xml){
 try{
  const at=difference(parse(xml),parse(code),"")
  return at?{error:"Check "+at+". Look at nesting, value, scope and the order of repeated entries."}:{output:"The POM model matches. Export to run Maven."}
 }catch(e){return {error:e.message}}
}
function predict(j,k){
 const id="trip-"+(k+1),v="1."+k+".0"
 const base=["WARN","INFO","WARN"][k%3]
 const level=["DEBUG","TRACE","ERROR"][Math.floor(k/3)%3]
 const active=k%3!==1
 const item=[
  ["A project has name Harbor "+k+" and artifactId "+id+". Which artifactId does dependency resolution use?",id],
  ["Group org.port, artifact "+id+", version "+v+". Type group:artifact:version.","org.port:"+id+":"+v],
  ["A JDK 21 build sets maven.compiler.release to "+(9+k)+". Which Java release is targeted?",9+k],
  ["The property library.version equals "+v+". Which version does "+'$'+"{library.version} resolve to?",v],
  ["There are "+(k+2)+" direct test dependencies and "+(k+1)+" compile dependencies. With no transitive dependencies how many of these are on the standard runtime path?",k+1],
  ["The root has "+(k+2)+" direct dependencies. One adds two new transitive artifacts, one of which is excluded. How many artifacts remain besides the root?",k+3],
  ["Surefire discovers "+(k+4)+" test methods and disables two. How many run?",k+2],
  ["The base log.level is "+base+". Profile dev"+k+" sets log.level to "+level+". "+(active?"Run with -Pdev"+k+".":"Run without any active profiles.")+" What value does the build read for log.level?",active?level:base],
  ["Under org/port/"+id+"/"+v+"/, what is the default installed jar filename?",id+"-"+v+".jar"],
  ["A clean test report shows "+(k+10)+" tests, no skips, two errors and one failure. How many passed?",k+7]
 ][j]
 return [...item,parts[j][0]]
}
export const modelRecall=j=>predict(j,11)
export function pomLab(c,j,k,relay=false){
 let reviewProperty
 const chapter=[...parts[j]],ids=[...groups[k]]
 if(relay){
  const [name,value,override]=[
   ["station.port","Bay","Lake"],["region","west","east"],["report.mode","compact","full"],
   ["suite","unit","all"],["db.mode","local","memory"],["log.level","WARN","DEBUG"],
   ["test.groups","fast","full"],["audit","off","on"],["channel","snapshot","release"],["tests.mode","quick","strict"]
  ][j]
  reviewProperty=[name,value,override]
  chapter.push(["properties/"+name,value],["profiles",text("profile",text("id","review")+text("properties",text(name,override)))])
  ids.push(4,5)
 }
 const answer=pom(chapter,ids)
 const labels=chapter.slice(1).map(([p,v])=>{
  if(!v.includes("<"))return [p+" = "+v]
  const fields=[...v.matchAll(/<([\w.]+)>([^<]+)<\/\1>/g)].map(([,key,value])=>key+" = "+value)
  const exclusion=v.includes("<exclusion>")?". The last group and artifact pair belong under exclusions/exclusion":""
  const tag=v.startsWith("<plugin>")?"plugin":v.startsWith("<profile>")?"profile":"dependency"
  return [p+(p.endsWith("/"+tag)?"":"/"+tag)+" · "+fields.join(", ")+exclusion]
 })
 const goal="Build on your computer · Maven. Write a complete POM. Use project with modelVersion 4.0.0 and coordinates org.example:tickets:1.0.0 unless changed below. Add only the specified entries, in the given order for repeated elements. Paths show nesting. The browser parses XML without fetching dependencies.\n"+instructions(labels,ids)
 const edge=predict(j,12)
 const result=lab(c,j,k,{lang:"XML",ext:"xml",idea:chapter[0],goal,answer,sample:pom(chapter,[(ids.at(-1)+1)%4]),trace:chapter[0],
  title:chapter[ids.at(-1)+1][0],start:k<8?pom(chapter,ids.slice(0,-1)):"",forecast:predict(j,k),edge:[edge[0],String(edge[1]),"Not configured","Build failure"],
  spec:{pom:answer,workshopId:c.id}})
 if(relay)result.task.reviewProperty=reviewProperty
 return result
}
