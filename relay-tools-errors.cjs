// One mistake per revised practical exercise. Keep it separate from game code.
exports.toolMiss=(id,j,answer)=>{
 let bad
 if(id==="studio33")bad=answer.replace('<id>review</id>','<id>preview</id>')
 else if(id==="studio34")bad=j===5?answer.replace('"1, 2", ',""):answer.replace(/@Test void [^}]+\}\n/,"")
 else if(id==="studio36")bad=answer.split("\n").slice(0,-1).join("\n")
 else if(id==="studio20")bad=answer.replace(/str\(.+\),ha=/,'str(0),ha=')
 else if(["pi","arduino","stm32"].includes(id)){
  const [led,first,pwm,last]=answer.split("\n")
  bad=[led,last,pwm,first].join("\n")
 }
 else if(id==="linux"||id==="studio2"){
  const lines=answer.split("\n")
  if((id==="linux"&&[4,5,7].includes(j))||(id==="studio2"&&j===1))lines[lines.length-1]+=".bak"
  else lines.pop()
  bad=lines.join("\n")
 }
 else if(id==="gitops101"||id==="studio3")bad=answer.replace("git branch review ","git switch -c review ")
 else if(id==="devops"||id==="studio13")bad=answer.replace(/\$RESULT(?![\s\S]*\$RESULT)/,"$LIVE")
 else if(id==="iac")bad=answer.replace(/ depends = "[a-z_]+" }$/," }")
 else if(id==="sre")bad=answer.replace(/[^\n]+$/,"requests | count")
 else if(id==="containers")bad=j<3?answer.replace("SITE=Bay","SITE=Hill"):j<5?answer.replace("SITE: East","SITE: West"):j===6?answer.replace("targetPort: 8080","targetPort: 9090"):answer.replace(/replicas: \d+/,"replicas: 1")
 if(!bad||bad===answer)throw Error("No diagnostic case for "+id+" "+j)
 return bad
}
