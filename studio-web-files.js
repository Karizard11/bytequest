import {routeFiles} from "./studio-next"
import {inspectFrame} from "./studio-verify"

const readSolution=`import fs from "node:fs"
const file=fs.readdirSync(".").find(n=>/^(Part-\\d+-Solution|Check)\\.(js|jsx)$/.test(n))
if(!file)throw Error("Extract the solution and checks together.")
const code=fs.readFileSync(file,"utf8")
`
const dom=`import {JSDOM} from "jsdom"
const {window}=new JSDOM("<!doctype html><body></body>",{url:"http://localhost/"})
for(const key of ["window","document","Node","Element","HTMLElement","SVGElement"])globalThis[key]=window[key]
const frame=JSON.parse(fs.readFileSync("Checks.json","utf8"))
const Vue=frame.engine==="vue"?await import("vue"):{}
const d3=frame.engine==="d3"?await import("d3"):{}
if(frame.engine==="next"){
 window.jsxLab={React:await import("react"),...await import("react"),...await import("react-dom/client"),...await import("react-dom"),...await import("sucrase")}
}
await verify(code,frame,window,d3,Vue)
console.log("Checks passed for "+frame.engine)
window.close()
`
const server=`import express from "express"
import request from "supertest"
import assert from "node:assert/strict"
const inputs=JSON.parse(fs.readFileSync("Inputs.json","utf8"))
const expected=fs.readFileSync("Reference.js","utf8")
async function run(source,batch){
 const app=new Function(source+"\\nreturn create")()(express)
 const log=[]
 for(const item of batch){
  const response=await request(app)[item.method.toLowerCase()](item.path).send(item.body)
  log.push([response.status,response.status===404?null:response.body])
 }
 return log
}
for(const batch of inputs)assert.deepEqual(await run(code,batch),await run(expected,batch))
console.log("Express requests passed")
`
export function webFiles(t,source){
 const frame=t.spec.studioFrame,kind=frame?.engine||"express"
 const dependencies={
  express:{express:"^5.1.0",supertest:"^7.0.0"},next:{react:"^19.0.0","react-dom":"^19.0.0",next:"^16.0.0",sucrase:"^3.35.0"},
  d3:{d3:"^7.9.0"},vue:{vue:"^3.5.0"}
 }[kind]||{}
 const pkg={private:true,type:"module",scripts:{test:"node check.mjs"},dependencies:{...(frame?{jsdom:"^26.1.0"}:{}),...dependencies}}
 let instructions="Extract the entire folder. Use Node 22 or later. Run npm install and npm test. Edit the exported solution file to try another implementation."
 const files={}
 if(frame){
  files["Checks.json"]=JSON.stringify(frame,null,2)
  files["check.mjs"]=readSolution+"\nconst verify="+inspectFrame.toString()+"\n"+dom
 }else{
  files["Reference.js"]=t.answer
  files["check.mjs"]=readSolution+server
 }
 if(kind==="next"){
  pkg.scripts.dev="next dev -H 127.0.0.1"
  files["app/layout.jsx"]="export default function Layout({children}){return <html lang='en'><body>{children}</body></html>}"
  pkg.scripts.build="next build --webpack"
  if(frame.server){
   Object.assign(files,routeFiles(frame,source))
   instructions+="\nRun npm run dev to try the server route. The app folder contains a separate copy of your solution. Data and writes are local examples. The action logs accepted numbers to the terminal and has no permanent storage. Tests record calls to load, save and revalidatePath."
  }else{
  files["app/page.jsx"]="import Counter from './counter'\nexport default function Page(){return <Counter start={1} limit={5}/>}"
  files["app/counter.jsx"]='"use client";\nimport React,{useState} from "react";\n'+source.replace(/^\s*['"]use client['"]\s*;?/,"")+"\nexport default App"
  instructions+="\nRun npm run dev to open the sample server page. Its client component in app/counter.jsx is a separate copy. The tests mount the original solution with React."
  }
 }
 if(kind==="plotly")instructions+="\nThe test checks trace data, layout and the accessible table. Inspect the interactive Plotly rendering in ByteQuest."
 return {...files,"package.json":JSON.stringify(pkg,null,2),"Run tests.txt":instructions}
}
