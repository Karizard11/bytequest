const fs=require('fs')
const {zipSync,strToU8}=require('fflate')
const src=require('esbuild').buildSync({entryPoints:['cargo-lessons.js'],platform:'node',bundle:true,write:false,format:'cjs'}).outputFiles[0].text
const mod={}
Function('module',src)(mod)
const {fleet,langName,chapters}=mod.exports
const files={}
const put=(path,text)=>files[path]=strToU8(text+'\n')
const pad=i=>String(i+1).padStart(2,'0')
const guide=['## Cargo Yard','','Open Island → Challenges → Cargo Yard. Pick Python or JavaScript. Each language keeps its own work. Try the starter, then look at the first failed crate. Step selects another input. Replay shows one crate at a time. Write any implementation that passes the checks and earns 25 XP. The game saves the latest passing program in Portfolio.','','You can earn 1,000 XP across 20 missions in each of two languages. Mystery shipments add up to 400 bonus XP. A failed attempt adds the mission to island practice. Passing clears the reminder. The button above the scanner lists all missions.','']
guide.push('### Follow your own code', '', 'Choose mission 14, Weigh a batch. Try the starting function on the first crate. The target is 10. Select Code steps to trace your own function on just that input. Advance with Next step or the arrow keys. Watch total as each weight arrives. Does the assignment replace the total or add to it? Try changing the operation, then run the belt again.', '', 'Select a line to jump to its next recorded visit. A dimmed line has no recorded visit in this run. The debugger records up to 160 steps and displays simple local values. Larger values are shortened. Some JavaScript expressions, including compact arrow functions, may produce only a final result. The original Run belt checks decide the score.', '', '### Take a mystery shipment', '', 'Complete the ordinary mission, then open Mystery shipment. Pick the result you expect for the first crate. Check the explanation, run all five new inputs, then shuffle to try again. The game saves your mystery draft separately. You can earn one star and 10 bonus XP per mission per language. Return to lesson restores the ordinary exercise.', '')
const readme=['# ByteQuest · Cargo Yard','','Open the Starter folder and choose Python or JavaScript. Start with 01. Read the mission at the top of the file. Edit sortCargo, save your file and run it. Each file contains its own test cases. Try one correction at a time. The Reference folder contains one possible answer per mission. You can add your own cases at the end of each list.','','Run Python 3 or Node.js from the unpacked folder. These programs use only standard libraries.','','```sh','python3 Starter/Python/01.py','node Starter/JavaScript/01.js','```','','On Windows you can use py -3 instead of python3. This standalone practice set is separate from game progress.','']
for(const [i,m] of fleet.entries()){
 if(i%4===0)guide.push('### '+chapters[i/4],'')
 guide.push('**'+pad(i)+' · '+m.title+'**  '+m.goal,'')
 for(const l of [0,1]){
  const data=JSON.stringify(m.cases.map(c=>[c.args,c.want]),null,0)
  const test=l?`const assert = require("node:assert/strict")
const cases = ${data}
let passes = 0
for (const [args, target] of cases) {
    const got = sortCargo(...args)
    try {
        assert.deepStrictEqual(got, target)
        passes++
    } catch {
        console.log("Input", args, "expected", target, "received", got)
    }
}
console.log(passes, "of", cases.length, "passed")
if (passes !== cases.length) process.exitCode = 1`:`import json

cases = json.loads(r'''${data}''')
passed = 0
for args, target in cases:
    got = sortCargo(*args)
    if json.dumps(got) == json.dumps(target):
        passed += 1
    else:
        print("Input", args, "expected", target, "received", got)
print(passed, "of", len(cases), "passed")
if passed != len(cases):
    raise SystemExit(1)`
  const brief=[m.title,m.goal,m.teach,Array.isArray(m.sample)?m.sample[l]:m.sample].join('\n').replace(/^/gm,l?'// ':'# ')
  for(const mode of ['Starter','Reference']){
   const code=m.format(l,mode==='Starter'?m.initial:m.solution)
   put(mode+'/'+langName(l)+'/'+pad(i)+(l?'.js':'.py'),brief+'\n\n'+code+'\n\n\n'+test)
  }
 }
}
put('README.md',readme.concat(guide).join('\n'))
fs.writeFileSync('../outputs/ByteQuest-Cargo-Yard.zip',zipSync(files,{level:6}))
module.exports=guide
