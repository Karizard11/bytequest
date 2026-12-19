import {deviceCourses} from './devices'
import {gameDesign} from './game-course'
import {newLanguages} from './island-languages'
import {scriptCourses} from './script-courses'
import {expanded} from './expansion'
import {workshop} from './workshops'
import {solid,patterns,systems} from './designpaths'
import {objects,structures,algorithms} from './foundations'
import {csharp,cppCourse,javaCourse} from './languages'
import {typescript} from './topics'
import {queries} from './sqlcourse'
import {schema} from './schema'
import {architecture,testing} from './engineering'
import {python, javascript} from './basics'
import {html,css} from './design'
import {react,frontend} from './client'
import {node,backend} from './server'
export const courses=[
 ["py","Python","Start here if you’ve never written code. Build a working expedition inventory.","python","#70caff",python,"No experience needed","Supply tracker"],
 ["js","JavaScript","Learn how programs make decisions, process lists and respond to events.","javascript","#ffda67",javascript,"No experience needed","Scoreboard"],
 ["html","HTML","Give a web page meaning with headings, navigation, images and forms.","html5","#ff946a",html,"No experience needed","Festival page"],
 ["css","CSS","Style a page, arrange content and adapt a layout to different screens.","css","#be9aff",css,"Start with HTML","Explorer card"],
 ["front","Frontend","Connect a visible page to JavaScript. Make controls respond to people.","panel-top","#5ce2c9",frontend,"After HTML, CSS and JavaScript","Packing list"],
 ["react","React","Build a screen out of components that remember and update information.","react","#79e4ff",react,"After JavaScript and HTML","Crew selector"],
 ["node","Node.js","Explore modules, files, events and requests in an offline Node simulator.","nodedotjs","#a9e47c",node,"After JavaScript","Status server"],
 ["back","Backend","Design an API that checks input and manages records in a simulated service.","database","#ffa4cb",backend,"After JavaScript and Node.js","Quest API"],
 ["sql","SQL","Read and combine real tables. Turn a flight log into a report that works as the fleet grows.","table-2","#62e3d1",queries,"No experience needed","Dispatch board"],
 ["db","Database Design","Model relationships, enforce constraints and change a database without losing records.","database-zap","#ffc36d",schema,"After SQL","Flight bookings"],
 ["arch","Architecture","Separate business rules, data access and side effects in a JavaScript booking service.","workflow","#bba3ff",architecture,"After JavaScript","Booking service"],
 ["qa","Software Testing","Write tests that catch broken implementations, protect edge cases and support refactoring.","flask-conical","#ff95bd",testing,"After JavaScript","Regression suite"],
 ["cs","C#","Control a beacon with typed variables, lists and methods in a C# practice lab.","braces","#c0a3ff",csharp,"No experience needed","Beacon controller"],
 ["cpp","C++","Drive a rover with integer math, vectors, loops and reusable C++ functions.","cplusplus","#76caff",cppCourse,"After one language. Practise variables, loops and functions first.","Rover controller"],
 ["java","Java","Calculate ticket prices using Java strings, arrays, ArrayList and static methods.","coffee","#ffa77e",javaCourse,"No experience needed","Ticket controller"],
 ["ts","TypeScript","Use the type checker to catch mismatched inputs and model events before your code runs.","typescript","#73b8ff",typescript,"After JavaScript","Event ledger"],
 ["oop","Object-Oriented Programming","Give Python objects responsibilities. Practice encapsulation, composition and polymorphism.","boxes","#79c9ff",objects,"After Python","Cargo hold"],
 ["ds","Data Structures","Choose a stack, queue, set, dictionary, tree or graph for the task. Code it in Python.","list-tree","#87e4ae",structures,"After Python","Route map"],
 ["algo","Algorithms","Trace searches and sorting. Use Python to find a shortest path and compare running costs.","binary","#ffc470",algorithms,"After Data Structures","Shortest route"],
 ["solid","SOLID Principles","Explore five principles for changing responsibilities and replacing dependencies in JavaScript.","puzzle","#feae87",solid,"After JavaScript and Architecture","Reservation rules"],
 ["patterns","Design Patterns","Build factories, adapters and observers, then connect them in a JavaScript event pipeline.","waypoints","#caa1ff",patterns,"After JavaScript and Architecture","Event pipeline"],
 ["systems","System Design","Model capacity, caching, retries and overload with small JavaScript simulations.","server","#5de1ce",systems,"After JavaScript and Backend","Dispatch queue"],
 ["data","Data Analysis","Use Python to clean measurements, compare samples and report trends.","table-properties","#7ad6ee",()=>{},"After Python","Sensor bulletin"],
 ["regex","Regular Expressions","Read patterns in JavaScript. Validate forms, extract fields and parse a route manifest.","scan-search","#f6ae77",()=>{},"After JavaScript","Route parser"],
 ["fp","Functional Programming","Compose functions and transform data without changing your inputs. Uses JavaScript.","workflow","#baacff",()=>{},"After JavaScript","Score pipeline"],
 ...expanded,...newLanguages,...scriptCourses,
 ["game","Game Design","Build the rules behind ByteQuest in JavaScript. Sketch a level, test it and tune the challenge in Level Studio.","gamepad-2","#ffcc78",gameDesign,"Start in Level Studio without code. Learn JavaScript basics for the coding missions","Crystal Crossing"],
 ...deviceCourses
].map(([id,name,desc,icon,color,build,prior,project],ci)=>{
 const lessons=[]
 function add(title,why,read,source,options,because,practice,goal,start,answer,test,settings={}){
  let old='',change=''
  const example=source.replace(/@([^@]*)@([^@]*)@/,(m,a,b)=>{old=a;change=b;return a}).replaceAll("＠","@")
  const trial=source.replace(/@([^@]*)@([^@]*)@/,(m,a,b)=>b).replaceAll("＠","@")
  if(!old||trial===example)throw Error('Missing edit '+title)
  const key=id+lessons.length
  const lang=settings.lang||({py:'Python',html:'HTML',css:'CSS',react:'React',node:'Node.js'})[id]||'JavaScript'
  const normalize=t=>id==='html'?{...t,html:[]}:typeof t==='object'?t:{output:String(t)}
  lessons.push({title,why,read,example,trial,old,change,options,because,practice:normalize(practice),goal,start,answer,test:normalize(test),key,offset:source.indexOf("@"),lang,...settings})
 }
 build(add)
 const base=lessons.length
 for(let n=0;n<base&&!lessons[n].group;n++){
   lessons[n].group=n<Math.ceil(base/2)?'Foundations':'Applied skills'
   lessons[n].title=lessons[n].title.replace(/^Project · /,'Milestone · ')
 }
 workshop(id,add)
 if(lessons.length>base)project=lessons.at(-1).title.split('Project · ').at(-1)
 return {id,name,desc,icon,color,lessons,prior,project,ci}
})
export const total=courses.reduce((n,c)=>n+c.lessons.length,0)

