// Standalone checks for the five JavaScript repair projects.
const dom=`import {JSDOM} from "jsdom"
const {window}=new JSDOM("<!doctype html><body><main></main></body>",{url:"https://local.test/"})
const {document}=window
for(const key of ["window","document","Node","Element","HTMLElement","SVGElement"])globalThis[key]=window[key]
`
const board=`for(let n=0;n<=9;n++){
  const left=Math.max(0,8-n)
  assert.equal(document.querySelector("h1").textContent.trim(),left+" places left")
  const button=document.querySelector("button")
  assert.equal(button.disabled,left===0)
  await click(button)
}
`
const next=dom+`import {transform} from "sucrase"
import {createRequire} from "node:module"
const source=fs.readFileSync("app/page.jsx","utf8")
assert.match(source,/^\\s*["']use client["']/)
const code=transform(source,{transforms:["jsx","imports"],production:true}).code
const React=await import("react")
const {createRoot}=await import("react-dom/client")
const {flushSync}=await import("react-dom")
const page={}
new Function("require","exports","React",code)(createRequire(import.meta.url),page,React)
const root=createRoot(document.querySelector("main"))
flushSync(()=>root.render(React.createElement(page.default)))
const click=button=>flushSync(()=>button.click())
`+board+"root.unmount()\n"
const express=`import express from "express"
import request from "supertest"
// Capture the configured server. Supertest manages the temporary listener.
let app
const listen=express.application.listen
express.application.listen=function(){app=this}
try{await import("./server.mjs")}finally{express.application.listen=listen}
assert.ok(app)
for(const party of [1,8,9]){
  const response=await request(app).post("/book").send({party}).expect(200)
  assert.deepEqual(response.body,{fits:party<=8})
}
for(const party of [0,-1,2.5,"2",null,undefined]){
  await request(app).post("/book").send({party}).expect(400)
}
`
const vue=dom+`import {parse,compileScript} from "vue/compiler-sfc"
import {randomUUID} from "node:crypto"
const {descriptor,errors}=parse(fs.readFileSync("src/App.vue","utf8"))
assert.deepEqual(errors,[])
const {content}=compileScript(descriptor,{id:"test",inlineTemplate:true})
const filename="./test-"+randomUUID()+".mjs"
fs.writeFileSync(filename,content,{flag:"wx"})
let component
try{component=(await import(filename)).default}finally{fs.unlinkSync(filename)}
const {createApp,nextTick}=await import("vue")
const app=createApp(component)
app.mount("main")
const click=button=>{button.click();return nextTick()}
`+board+"app.unmount()\n"
const d3=dom+`await import("./bars.mjs")
const bars=[...document.querySelectorAll("svg rect")]
assert.deepEqual(bars.map(bar=>Number(bar.getAttribute("width"))),[90,240,150])
assert.deepEqual(bars.map(bar=>Number(bar.getAttribute("y"))),[0,32,64])
assert.ok(bars.every(bar=>Number(bar.getAttribute("height"))===24))
`
const browser=`import {JSDOM} from "jsdom"
const source=fs.readFileSync("index.html","utf8")
for(const saved of [null,"Port",""]){
  const {window}=new JSDOM(source,{url:"https://local.test/",runScripts:"dangerously",
    beforeParse(w){if(saved!==null)w.localStorage.setItem("bq-demo",saved)}})
  const field=window.document.querySelector("#dock")
  const display=window.document.querySelector("output")
  assert.equal(field.value,saved??"Bay")
  assert.equal(display.textContent,field.value)
  field.value="<b>East</b>"
  field.dispatchEvent(new window.Event("input"))
  assert.equal(display.textContent,field.value)
  assert.equal(window.localStorage.getItem("bq-demo"),field.value)
  window.close()
}
`
export function webKits(kits){
 for(const [i,code] of [next,express,vue,d3,browser].entries()){
  const files=kits[22+i].files
  const pkg=JSON.parse(files["package.json"]||'{"private":true,"scripts":{}}')
  pkg.scripts.test="node check.mjs"
  pkg.devDependencies=i===1?{supertest:"^7.0.0"}:{jsdom:"^26.1.0"}
  if(i===0)pkg.devDependencies.sucrase="^3.35.0"
  files["package.json"]=JSON.stringify(pkg,null,2)
  files["check.mjs"]='import assert from "node:assert/strict"\nimport fs from "node:fs"\n'+code+'console.log("Project checks passed")\n'
  files["README.md"]+="\nWith Node 22 or later, run npm install and npm test in this folder. These checks execute your local project. Only run code you trust. Change one boundary, predict the failure, then restore it.\n"
 }
}
