const fs = require('fs')
const {courses,total} = require('./library.cjs')
const list = [
 ['Programming languages',[0,1,12,13,14,15,36,37,38,39,40]],
 ['Core concepts',[16,17,18,19,23,24]],
 ['Software design',[10,11,20,21,41]],
 ['Data and markup',[8,9,2,3,22]],
 ['Application development',[4,5,6,7]],
 ['Libraries and applied science',[25,26,27,30]],
 ['3D modeling',[28,29]],
 ['Electronics and networks',[42,43,44,45,46,47,48]],
 ['Objects in five languages',[31,32,33,34,35]]
]
const out=['# ByteQuest 10.0 · Course guide','','**'+courses.length+' courses · '+total+' lessons · '+courses.length+' course projects · 147 course capstones · 10 field capstones · 6 graduation projects**','','Use the search field in Courses to open any lesson by title. Each lesson has a worked example, a practice edit and an independent mission. You can switch between stages without losing your code. Use the chapter shortcuts to start at a particular topic. Your existing lessons, XP and drafts carry over within the same edition. Former final projects are now milestones.','','## Sunrise Bay','','Select Island to open the town. Build the Harbor, solve Data Detective and write a rule in Python or JavaScript. Advance a shift to see the simulated economy use your code. Graduation links client projects with town integrations.','','## Real-world capstones','','Choose Course capstones from an outline to see three briefs. Open Projects → 10 field capstones to build, test and deliver a complete program. Use the client briefs at the end of this guide. Each accepted portfolio includes a CLI and CSV report tool.','','## Captain’s chart','','Choose Island → Sailing, then pick a port and course. Complete a Reef Rally route and one full lesson or course capstone for its beacon. The 3D city button returns to the original districts. See Sailing guide.md for the 147 routes and autopilot instructions.','','## Choose a starting point','','| Goal | Suggested route |','| --- | --- |','| Learn to program | Python → Object-Oriented Programming → Data Structures → Algorithms |','| Build web pages | HTML → CSS → JavaScript → Frontend → TypeScript → React |','| Store and serve data | JavaScript → Node.js → Backend → SQL → Database Design → System Design |','| Design maintainable software | JavaScript → Architecture → Software Testing → SOLID Principles → Design Patterns |','| Compare typed languages | Pick C#, C++ or Java. The three courses can be studied independently. |','| Analyze readings | Python → Data Structures → Data Analysis → SQL |','| Process text | JavaScript → Regular Expressions → Functional Programming → Software Testing |','| Explore energy and forecasts | Python → Data Analysis → Scientific Python → Machine Learning or Solar Energy |','| Prepare chart data | JavaScript → JavaScript Libraries |','| Build a game | Level Studio → JavaScript → Game Design → Three.js or Blender Python |','| Build a sensor network | Raspberry Pi or Arduino → STM32 → I²C → RS-485 → Modbus → Networking (Network+) |','| Make 3D models | JavaScript → Three.js or Python → Blender Python |','| Compare objects | Start with one language, then try the same lesson in another using the language switcher. |','','## How to study a lesson','','1. Start with Learn. Predict the result and run the example. Use Lesson notes & terms to look up unfamiliar words.','2. Select Practice. Replace the highlighted part. Before running, say what you expect to change and why.','3. Open Mission and write your own solution. In function exercises, Compare test cases shows the arguments and expected returns. New function workshops also show what the example would return for those inputs.','4. Try a boundary case. For a list, try no entries. For a price cutoff, try the exact limit. After passing, close the solution and try explaining your code line by line.','','## Lab tools','','- **New labs** shows all eleven new courses. For scientific Python, wait for the local packages to load on the first run. No package installation or internet connection is needed.','- **3D modeling** uses real Three.js and a teaching simulation of Blender Python. Run a scene, drag it to orbit, and zoom with the wheel. Use the separate 3D Workshop for native Blender scripts.','- **Objects** teaches the same 30 designs in five languages. The Java, C# and C++ labs interpret a limited subset of each language.','- **Walkthrough** explains each highlighted part of the worked example.','- **Full program** puts C#, C++ and Java exercises inside a complete file. The practice labs implement a limited subset. After running, use **Follow the values** to see assignments and decisions.','- **Algorithm lab** plays two step-by-step demonstrations for each of the first ten algorithm lessons. Run your own Python in the editor to check your solution.','- **Data** shows the starting tables and their relationships. The SQLite database resets each run. Your draft stays saved.','- **Design review** in SQL, Database Design, Architecture and Software Testing lets you compare two decisions and see the consequences.','','Rust and Go use small offline teaching interpreters. Full program shows the surrounding file. Lua uses Fengari with base, math, string, table and UTF-8 tools. Ruby 3.3 and PHP 8.3 run locally with WebAssembly. Try all five in Sandbox. The Language Kit includes complete programs and alternate inputs.','','## Course directory','']
for(const [group,ids] of list){
 out.push('### '+group,'','| Course | Lessons | Suggested experience | Final project |','| --- | ---: | --- | --- |')
 for(const i of ids){let c=courses[i];out.push('| '+c.name+' | '+c.lessons.length+' | '+c.prior+' | '+c.project+' |')}
 out.push('')
}
for(const [group,ids] of list){
 out.push('## '+group,'')
 for(const i of ids){
 const c=courses[i]
 out.push('### '+c.name,'',c.desc,'')
 c.lessons.forEach((l,j)=>{
   if(!j||c.lessons[j-1].group!==l.group)out.push('','#### '+l.group,'')
   out.push((j+1)+'. **'+l.title+'**  ', '   '+l.why.replaceAll('~',String.fromCharCode(96)).replaceAll('<','&lt;'))
 })
 out.push('','**Project brief**  ',c.lessons.at(-1).goal.replaceAll('~',String.fromCharCode(96)).replaceAll('<','&lt;'),'')
 }
}
require('./guide8.cjs')(out)
require('./devices-guide.cjs')(out,courses)
require('./field-export.cjs')(out,courses)
out.push('',require('./client-export.cjs'))
require('./cap-export.cjs')
out.push('',fs.readFileSync('../outputs/ByteQuest-Capstones.md','utf8'))
fs.writeFileSync('../outputs/ByteQuest-course-guide.md',out.join('\n'))
console.log(courses.length,total)
