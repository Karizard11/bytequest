
import {reviewFor} from './client-review'
import {clients} from './clients'
import {programText,extension} from './island-languages'
import {seed,extra} from './sqlcourse'
export {clients}
export const reward=p=>'finished19_'+p.key
export const draft=p=>'draft19_'+p.key
export const delivered=(v,p)=>!!v.wins[reward(p)]
export const ext=p=>extension[p.lang]||({'C#':'cs','C++':'cpp',Java:'java',Python:'py',SQL:'sql',TypeScript:'ts',HTML:'html',CSS:'css',React:'jsx'})[p.lang]||'js'
export function examples(p){
 const t=p.test
 if(p.sequences)return p.sequences.map(([start,a,b,y])=>`Initial ${start} · calls ${a}, ${b} → ${y}`)
 if(t.rows)return t.rows.map(([args,y])=>t.expr+'('+args.map(x=>JSON.stringify(x)).join(', ')+') → '+JSON.stringify(y))
 if(t.swaps)return [p.start.split('\n')[0]+' → '+t.output,...t.swaps.map(([,s,y])=>s+' → '+y)]
 if(t.probes)return t.probes.map(([expr,y,,label])=>label?label+' → '+(y?'accept':'reject'):expr+' → '+JSON.stringify(y))
 if(t.tests)return t.tests.map(x=>x.label)
 if(p.view)return p.checks
 if(p.model)return t.model.map((m,i)=>'Mesh '+(i+1)+' · centre in viewer XYZ ('+m.slice(5,8)+') · scale ('+m.slice(8,11)+')')
 return ['Match the supplied roster','Preserve column names and ordering','Repeat on an expanded dataset with duplicate names and additional flights']
}
export function previewSpec(p){
 const t=p.test
 for(const k of ['rows','probes','tests','swaps'])if(t[k])return {...t,[k]:t[k].slice(0,k==='swaps'?1:2)}
 if(p.view)return {check:p.checks.slice(0,2).map(s=>'('+s+')').join('&&')}
 if(p.model)return null
 if(p.id==='sql')return null
 return t
}
const instructions=p=>({
 py:p.id==='blender'?'Run the script in the Blender scripting workspace in an empty scene. The in-game viewer models a subset of bpy.':p.test.rows?'Run python3 check.py. '+(p.science?'Use a Python environment with the libraries imported in the file.':'The example uses Python 3.'):'Use the calls in the acceptance list with the class in project.py.',
 html:'Open project.html in a browser.',css:'Open index.html and edit project.css.',jsx:'Use App.jsx in a React application with JSX support.',ts:'Use a TypeScript project with strict type checking. The game checks outputs and typed signatures using a teaching compiler.',
 sql:'In an empty SQLite database run seed.sql then project.sql. For query projects repeat after applying extra.sql. Enable foreign keys for the schema checks.',
 js:p.view?'Open index.html to run the supplied fixture.':p.model?'Import the exported scene in a Three.js application with the three package installed.':p.test.rows?'Run node check.cjs from this folder. '+(p.id==='jslibs'?'Install lodash and d3-array in the local project first.':''):'Use the calls in the acceptance list to exercise the source in a JavaScript runtime.',
 cpp:'Use a C++17 project. The file contains application logic for your own test driver.',cs:'Use the class in a C# project with a test driver.',java:'Use the class in a Java project with a test driver.',
 rs:'Compile using rustc project.rs and run the resulting program.',go:'Run go run project.go.',rb:'Run ruby project.rb.',php:'Run php project.php.',lua:'Run lua project.lua.'
})[ext(p)]
export function summary(p){
 return `## ${p.title}

${p.course} · Brief ${p.number+1} of 3

${p.brief}

${p.task}

### Acceptance

${examples(p).map(s=>'    '+s).join('\n')}

### Client follow-up

${reviewFor(p)}

### Delivery

${instructions(p)}

Review the supplied code and dependencies before running locally. The in-game exercises use simulated services, course interpreters or browser runtimes. The acceptance file describes the game's checks. Write a test outside the examples above, document its predicted outcome and record one limitation or integration risk. Save the source, checks and operating notes together.
`
}
export function sourceFiles(p,src,report){
 const e=ext(p),files={'README.md':summary(p),'acceptance.json':JSON.stringify(p.test,null,2)}
 if(report)files['handover.txt']=report
 if(extension[p.lang])src=programText(p.lang,src)
 if(p.id==='three')src='import * as THREE from "three";\n'+src+'\nexport {scene};\n'
 if(p.lang==='React')src='import React, {useState} from "react";\n'+src+'\nexport default App;\n'
 if(p.id==='java'||p.id==='cs')src=(p.id==='cs'?'public ':'')+'class Project {\n  '+(p.id==='cs'?'public ':'')+src.replaceAll('\n','\n  ')+'\n}\n'
 if(p.fixture)files['index.html']='<!doctype html><meta charset="utf-8"><title>'+p.title+'</title>\n'+(e==='css'?'<link rel="stylesheet" href="project.css">':'')+'<body>'+p.fixture+(e==='js'?'<script src="project.js"></script>':'')+'</body>'
 if(e==='sql'){files['seed.sql']='PRAGMA foreign_keys=ON;\n'+seed;files['extra.sql']=extra}
 if(e==='py'&&p.test.rows)files['check.py']=`import json
from pathlib import Path
from project import ${p.test.expr}

cases = json.loads(Path(__file__).with_name("acceptance.json").read_text(encoding="utf8"))["rows"]
for args, expected in cases:
    result = ${p.test.expr}(*args)
    if result != expected:
        raise AssertionError((args, result, expected))
print(f"Passed {len(cases)} checks")
`
 if(e==='js'&&p.test.rows){
  if(p.id==='node'){
   files['crew.txt']='Jo,Kai'
   files['note.txt']='Ready'
  }
  if(p.id==='jslibs')src='let _, d3;\n'+src
  src+='\nmodule.exports = '+p.test.expr+';\n'
  if(p.id==='jslibs')src+='module.exports.setup = (lodash, array) => { _=lodash; d3=array; };\n'
  files['check.cjs']=`const assert = require('node:assert/strict')
const run = require('./project.js')
const {rows} = require('./acceptance.json')
;(async()=>{
  ${p.id==='jslibs'?"run.setup(require('lodash'),await import('d3-array'))":''}
  for(const [args,expected] of rows)assert.deepEqual(await run(...args),expected)
  console.log('Passed',rows.length,'checks')
})().catch(e=>{console.error(e);process.exitCode=1})
`
 }
 files[(e==='jsx'?'App':'project')+'.'+e]=src+'\n'
 return files
}
export function clientPortfolio(v,one){
 const out={}
 for(const p of (one?[one]:clients)){
  const code=v.deployed[draft(p)],report=v.deployed[reward(p)]
  if(!delivered(v,p)||!code||!report)continue
  for(const [file,s] of Object.entries(sourceFiles(p,code,report)))out['Client-work/'+p.key+'/'+file]=s
 }
 return out
}

