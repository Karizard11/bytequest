import {haptic} from "../feedback/haptics";
import {logEvent} from "../../playtest-log"
import {showPrize} from '../feedback/prize'
import {activeCourse,isBoss} from '../adventure/trail'
import {adventure} from '../adventure/map'
import {feedbackSession} from '../feedback/celebrate'
import {harbourGames} from '../play/blitz'
import {stage,goalPeek} from '../play/stage'
import {toys,spotlight} from '../play/tools'
import {explore,shop} from '../state/collection'
import {levelNotice} from '../state/rewards'
import {applyTheme,mountRewards,finishLesson,chapterCard,starLabel} from '../adventure/rewards'
import {relayButton,relayItem,relayRound,finishRelay} from '../../project-relay'
import {dockSummary,repairSession} from './review'
import {stageId, stageXP, recordTask, resultLabel} from '../state/learning'
import {pythonLiteral} from '../../python-values'
import {offerReplay} from './replay'
import {orient} from './orientation'
import {tree,branchStatus} from './portfolio'
import {openProgress,rememberLesson} from '../state/progress'
import {routeButtons,connectRoutes} from '../../compare-studio'
import {courseFamily,courseTier} from "../../course-search"
import {courseBrowser} from '../adventure/library'
import {visualLesson,visualOutline} from '../../visual-labs'
import {catalogue as library,originalPos,earned,cleared,resumeAt} from '../curriculum/catalogue'
import {connectLesson} from '../../project-lesson'
import {projectRoom,ribbon,milestone} from '../../project-room'
import {gates,projectKey} from '../../project-briefs'
import {workshop} from './workshop'
import {programText,extension} from '../../island-languages'
import {visualResult} from '../../visual-result'
import {lessonCoach,feedbackCoach,lessonFocus} from './coach'
import {choices as createChoices} from '../../choices'
import {split} from '../play/split'
import {route} from '../adventure/routes'
import {sandbox} from '../play/sandbox'
import {navigation} from '../adventure/navigation'
import {energyIndex} from '../../energy'
import {createVoyage} from '../../world'
import {references} from '../../concepts'
import {langs,ids} from '../../polyglot'
import {wholeProgram,isLab} from '../../languages'
import {explorer} from '../../explorer'
import {decisions} from '../../decisions'
import {gridHTML,sqlResult} from '../../sql-grid'
import {dataset,seed} from '../../sqlcourse'
import {coachStops} from './coach'
import {signalLab} from '../../signal'
import {deviceGuide} from '../../devices'
import {practiceRoom} from '../../practice-room'
import {contracts} from '../../contracts'
import {nextPhase} from '../../cap-ui'
import {levelStudio} from '../../level-studio'
import {courses} from '../../catalog'
import {editor} from '../../editor'
import {setGear} from '../../art'
import {executeLesson} from '../../runner'
const $=id=>document.getElementById(id)
const stages=['Learn','Practice','Mission']
const pause=ms=>new Promise(r=>setTimeout(r,ms))
const num=n=>String(n+1).padStart(2,'0')

const count=m=>stages.filter((v,i)=>m&(1<<i)).length
const nextStage=m=>[0,1,2].find(i=>!(m&(1<<i)))??0
import {esc} from '../play/text'
const fmtToken=s=>s.trim()?esc(s):s.length+' spaces'

const guidance={
 ...deviceGuide,
 ruby:'Give Byte a line to say with puts or print. Stay with core Ruby and the example data. Each run starts fresh without installed gems.',
 php:'Write the instructions after the opening tag. We’ve added the tag for you. Use echo to display text. No web server is involved.',
 rust:'This lab runs a Rust subset inside main. Choose Full program to see the file. It models simple moves, bindings, loops and selected methods. Use rustc for complete type, borrowing and lifetime checks.',
 go:'This lab runs a Go subset inside main, with fmt imported. It supports integer calculations, simple functions, slices and string-to-integer maps. Compile the full file with Go for complete checks.',
 lua:'Lua runs locally in Fengari with base, string, table, math and UTF-8 functions. File access, imports and system calls are unavailable. A fresh run resets the variables.',
 jslibs:'Lodash is available as _ and d3-array as d3. Return data from solve(xs) instead of printing it. Use the input and output cases to check order and grouping.',
 three:'This workshop supplies THREE.  Drag to orbit. Use Wireframe to see triangles and Expand for precise inspection.',
 blender:'This in-game Python simulation supports six mesh primitives, location, scale, X and Z rotations and viewport color. The Blender desktop API is larger. Start the accompanying project scripts in an empty Blender scene. Choose Object color in Solid shading to see viewport colors.',
 science:'Try NumPy, pandas and SciPy offline. The first run loads the libraries. Each run starts with fresh variables. Use the names imported at the top.',
 ml:'Use scikit-learn with small, fictional training sets. Each row is one sample and each column one feature. The worker uses a single process. Avoid downloads and large models.',
 solar:'This lab runs pvlib 0.13.0 in offline Python. Angles are in degrees unless noted. Irradiance uses W/m², temperatures use °C and power uses W. The examples are educational estimates, not site assessments.',
 regex:'Use JavaScript pattern literals between slashes. The console displays strings without surrounding quotes. A blank line can represent an empty string.',
 fp:'Use JavaScript. Keep the input intact and return the transformed value. Check the empty input and a repeated value before moving on.',
 data:'Use Python lists of readings. The output panel checks each returned statistic against several samples. Averages may contain fractional values.',
 cs:'C# programs start in Main. The lab provides System and collections imports. Use int, string, bool, int arrays, List<int>, loops and static integer methods. Open Full program to see the class and entry point.',
 java:'The Main class supplies public static void main. The lab supports int, String, boolean, int arrays, ArrayList<Integer>, loops and static integer methods. Open Full program to see the surrounding class.',
 cpp:'The C++ lab supplies iostream, string and vector. It supports integer arithmetic, bool, std::string, std::vector<int>, loops and integer functions. Full program shows how main calls your code.',
 ts:'TypeScript checks your code before it runs. This lab uses strict checking and built-in declarations for common values, arrays and collections. No project imports or browser APIs are needed.',
 oop:'The lab creates Python objects, calls methods and checks their state. Each new run starts fresh. Lines before a test show how its objects were prepared.',
 ds:'Use Python lists, sets and dictionaries. The tests check empty inputs and repeated values as well as ordinary cases. Nested arrays in the test cases represent lists.',
 algo:'Use Python. The Algorithm lab shows two fixed examples for each technique. Step through those to compare how the algorithm behaves, then run your own code in the editor.',
 game:'Learn the design idea, change the JavaScript example and write a rule in Mission. A function takes inputs in parentheses and sends a result back with return. Open Level Studio to test the idea on a map. The studio runs its own rules. Your code runs in the lesson editor.',
 solid:'Use JavaScript. Each exercise asks you to preserve a contract as a collaborator changes. Read each call and the value it should return before you start.',
 patterns:'Use JavaScript functions and objects. Each test substitutes a different input or collaborator. Focus on what the calling code needs to know.',
 systems:'Explore a model of a service in JavaScript. Requests run sequentially in memory. This lab models workload and failure cases without creating network traffic.',

 sql:'This lab runs SQLite locally. Select Data to inspect all three tables. Queries in Practice and Mission are checked against two independent sets of rows. The expanded set includes two pilots named Jo and additional flights.',
 db:'Each run starts from the same three SQLite tables. Your changes last for that run. Your code and progress are saved. The lab tests your design with valid and invalid writes. Green checks list the rules your design protected.',
 arch:'Use JavaScript functions to separate the booking rules from storage and notifications. We call your code with several inputs, including supplied test versions of other parts of the app.',
 qa:'For test missions, write check(candidate). The lab passes different functions to your check. Accept correct implementations and reject faulty ones. A good test checks the behavior the caller relies on.',
 py:'Python reads from top to bottom. Indent a group of instructions with four spaces. The output panel shows what you print. A returned value goes back to the caller.',
 js:'JavaScript distinguishes capital and lowercase letters. Use quotes around text and leave numbers unquoted for arithmetic. The console shows what you log.',
 html:'HTML describes content. Put visible text between a pair of tags. The slash in a closing tag marks the end. Indent nested elements to show what belongs inside what.',
 css:'The HTML is already here. Read the supplied markup, choose a selector, then put declarations in braces. Each declaration has a property, a colon and a value.',
 front:'The game supplies a page. Your JavaScript runs after that page exists. Use document.querySelector to find an element, then read or change it. Run again for a fresh page.',
 react:'The lab displays App and supplies React, useState and useEffect. All code here runs in the browser. Changing code requires another run. Clicking controls works immediately.',
 node:'This simulated terminal starts with node app.js Sky 4, REGION set to east, note.txt containing Ready and crew.txt containing Jo,Kai. Each run starts fresh.',
 back:'JavaScript functions act as a small server in this course. The tests supply requests and inspect returned responses. Data lives in memory for one run.'
}
export function createAcademy({sound,levels,save,persist,saveDraft,send,icon,fmt,files,xp,open,tone,leaveArcade,arcade}){
 const {state,v}=openProgress(save,library,cleared)
 const school=$('school'),code=$('code'),location=$('location')
 const oldCode=code.parentElement,oldLoc=location.parentElement
 let c,l,index,step,ed,job,serial=0,active=true,busy=false
 const done=course=>earned(state,v,library[course.ci])
 let play
 const feedback=feedbackSession(save,sound,({outfit,theme,item})=>{
  const {collection}=v.rewards
  if(outfit===3)item=8
  else if(outfit){v.gear=outfit;delete collection.equipped.paint}
  if(theme!=null){v.rewards.theme=theme;applyTheme(v.rewards,xp())}
  if(item!=null){
   if(!collection.owned.includes(item))collection.owned.push(item)
   collection.equipped[shop[item].slot]=item
  }
  refresh()
 })
 const browserPrefs={filter:0,query:""}
 const refresh=()=>{
  const total=xp()
  setGear(v.gear)
  feedback.update(total)
  persist()
  return total
 }
 applyTheme(v.rewards,xp())
 setGear(v.gear)
 let leaveLesson,teacher,nav
 const voyage=createVoyage({save,v,studyProgram:showLesson,xp,send,open,icon,refresh,saveDraft,tone,lesson,outline,home,tools:t=>t==='game'?game15():lab17.show(),visitPort:i=>nav.commit('town/'+i),enter(html){
  l=null;state.page='world';mount('<div id="v8">'+html+'</div>')
  $('courses').classList.remove('on');$('town').classList.toggle('on',!['studio','kit','contract','caps','client','clients'].includes(v.view));$('studio').classList.toggle('on',['studio','kit','contract','caps','client','clients'].includes(v.view))
  const key={rally:'rally/'+v.notes.route20,city:'city/'+v.district,client:'client/'+v.client19,contract:'contract/'+v.contract+'/'+v.phase,town:'town/'+v.district,kit:'kit/'+v.kit+'/'+v.unit,cargo:'cargo/'+v.cargo+'/'+v.track,boss:'boss/'+v.district,sandbox:'sandbox/'+v.language,jobs:'studio'}[v.view]||v.view
  nav.commit(key)
  refresh()
 }})
 function moveTo(route){
  const [name,a,b,p]=route.split('/')
  if(name==='project11')return buildRoom(+a,+b)
  if(name==='study26')return showLesson(+a,+b)
  if(name==='lesson')return lesson(courses[+a],+b,+p)
  if(name==='adventure')return trail()
  if(name==='home')return home()
  if(name==='arcade')return classic(+a)
  if(name==='cargo'){v.cargo=+a;v.track=+b}
  if(name==='client'){v.client19=+a;v.course19=Math.floor(v.client19/3)}
  if(name==='contract'){v.contract=+a;v.phase=+b}
  if(name==='kit'){v.kit=+a;v.unit=+b}
  if(name==='sandbox')v.language=+a
  if(name==='ferry')v.district=0
  if(name==='rally')v.notes.route20=+a
  if((name==='town'||name==='city'||name==='boss')&&a!=null)v.district=+a
  voyage.show(name)
 }
 function study(course,i){
  const phase=v.links.find(x=>x.startsWith('lesson/'+course.ci+'/'+i+'/'))?.split('/')[3]
  return lesson(course,i,phase===undefined?0:+phase)
 }
 const practice16=practiceRoom({courses,v,open,icon,study,refresh,tone})
 const lab17=signalLab({courses,v,icon,open,refresh,tone,study,outline})
 const game15=levelStudio({v,save,icon,open,tone,refresh,course:courses[41],outline,study})
 const tools14=createChoices({courses,v,icon,open,study,refresh,tone})
 nav=navigation({save,v,state,xp,refresh,tools14,game15,practice16,lab17,open,icon,levels,move:moveTo,outline,paths:()=>showPath(0),study})

 const marks=()=>state.marks[l?.key]||0
 function logStage(event){
  const id=stageId(l.key,step)
  // A pre-update save already earned full credit for completed stages.
  if((marks() & (1<<step)) && !v.learning[id])v.learning[id]={credit:10}
  return recordTask(v,id,event)
 }
 function redraw(){
  if(!active)return
  if(state.page==="world"){voyage.reflow();return}
 }
 function clear(){
  play=null;leaveLesson?.();leaveLesson=null
  teacher?.cancel();teacher=null
  nav.capture();voyage.clear()
  $('town').classList.remove('on');$('studio').classList.remove('on')
  serial++;job?.cancel();job=null;busy=false
  ed?.destroy();ed=null
  $('modal').close()
  oldCode.querySelector('.actions').before(code)
  oldLoc.querySelector('#clear').before(location)
  school.replaceChildren()
  window.scrollTo(0,0)
 }
 function mount(html){
  if(!active)leaveArcade()
  clear()
  active=true
  $('arcade').hidden=true
  school.hidden=false
  $('map').innerHTML=icon('gamepad-2')+'Arcade'
  $('map').ariaLabel='Arcade'
  $('map').onclick=classic
  $('courses').classList.add('on')
  $('bubble').hidden=true
  school.innerHTML=html
  split(school)
  redraw()
 }
 function classic(which){
  clear();active=false;state.page='arcade'
  split($('arcade'))
  $('arcade').hidden=false;school.hidden=true
  $('courses').classList.remove('on')
  $('map').innerHTML=icon('gamepad-2')+'Arcade';$('map').ariaLabel='Arcade'
  arcade(Number.isInteger(which)?which:undefined)
 }
function dataPanel(){
 open('<div class="overline">'+icon('database')+' SQLite · Starting data</div><h2>Flight log</h2><p>Each run begins with these records. Click a table to inspect its rows. A key identifies one row. A link stores the key of a related row.</p><div class="relations">'+dataset.map(([name,cols,rows],i)=>'<button data-table="'+i+'"><b>'+name+'</b>'+cols.map(col=>'<span class="'+(col==='id'?'pk':col.endsWith('_id')?'fk':'')+'">'+(col==='id'?'◆ ':col.endsWith('_id')?'↗ ':'')+col+'</span>').join('')+'</button>').join('<i>1 → many</i>')+'</div><div class="keys"><span>◆ Primary key</span><span>↗ Foreign key</span></div><div id="dataSample"></div><details class="review"><summary>See the SQL that builds this data</summary><pre>'+esc(seed)+'</pre></details>')
 function choose(i){
  const [name,columns,values]=dataset[i]
  const info=['A base can have many pilots. Reef has none yet.','Each base_id points to bases.id. Jo and Kai both belong to Bay.','Each pilot_id points to pilots.id. Jo has two flights. Bo has none.']
  $('dataSample').innerHTML='<h3>'+name+' · '+values.length+' rows</h3>'+gridHTML({columns,values})+'<p>'+info[i]+'</p>'
  document.querySelectorAll('[data-table]').forEach(b=>b.classList.toggle('selected',+b.dataset.table===i))
 }
 document.querySelectorAll('[data-table]').forEach(b=>b.onclick=()=>choose(+b.dataset.table))
 choose(1)
}
function decision(course,n=0){
 const cases=decisions[course.id], [title,situation,right,...answers]=cases[n]
 state.reviews??={}
 const key=course.id+n
 open('<div class="overline">'+icon(course.icon,course.color)+' Design review · '+(n+1)+' / '+cases.length+'</div><h2>'+title+'</h2><p>'+esc(situation)+'</p><div class="optionsReview">'+answers.map(([choice],i)=>'<button class="option" data-decision="'+i+'">'+esc(choice)+'</button>').join('')+'</div><div id="impact" aria-live="polite"></div><div class="row"><button class="subtle" id="toCourse">Lesson plan</button><div class="stretch"></div><button class="primary" id="nextCase" '+(state.reviews[key]?'':'hidden')+'>'+(n+1===cases.length?'Finish review':'Next case')+icon('arrow-right')+'</button></div>')
 $('toCourse').onclick=()=>outline(course)
 $('nextCase').onclick=()=>n+1===cases.length?outline(course):decision(course,n+1)
 document.querySelectorAll('[data-decision]').forEach(b=>b.onclick=()=>{
  const choice=+b.dataset.decision,correct=choice===right
  document.querySelectorAll('[data-decision]').forEach(el=>el.classList.toggle('selected',el===b))
  $('impact').className=correct?'goodReview':'retryReview'
  $('impact').innerHTML='<strong>'+(correct?'This fits the requirement.':'Consider what happens next.')+'</strong><p>'+esc(answers[choice][1])+'</p>'
  tone(correct?740:255)
  if(correct){state.reviews[key]=true;$('nextCase').hidden=false;refresh()}
 })
}

 const paths=[
 ['Zero to developer','Write your first program, save your work with Git, then build a page and connect it to data.',[0,49,50,114,2,3,1,8]],
 ['DevOps & cloud','Use a terminal, track changes and practise shipping and monitoring a service.',[49,50,51,52,53,54]],
 ['Data & AI','Use Python to clean data, explore a model and test how it behaves on new examples.',[0,22,25,26,104,109]],
 ['Computer science foundations','Experiment with a tiny computer. Use Python, logic and algorithms to solve problems.',[110,0,111,17,18,115,116,21]],
 ['First program','Start with Python. Learn how objects, data structures and algorithms fit together.',[0,16,17,18]],
 ['Web apps','Build a page, make it interactive, then add type checking and components.',[2,3,1,112,4,15,5,30]],
 ['Backend & data','Start with the language and runtime. Practice queries, design storage and model a service.',[1,112,6,7,8,9,113,21]],
 ['Software design','Practice structuring a program, protecting behavior and reasoning about changes.',[1,10,11,19,20]],
 ['Electronics & networks','Explore each device in Signal Lab. Use Python for Pi and communications. Arduino and STM32 exercises use C++.',[42,43,44,45,46,47,48]],
 ['Make a game','Sketch a level first. Learn JavaScript, write game rules and take your designs into 3D.',[1,41,28,29]],
 ['Compare five languages','Try the same first 15 concepts in Rust, Go, Lua, Ruby and PHP. Each course then branches into its own project.',[36,37,38,39,40]],
 ['Typed languages','Compare three languages on similar problems. Each course is independent, so choose any starting point.',[12,13,14]],
 ['Data analysis','Learn Python, practice clean transformations and report on flight data.',[0,17,22,8]],
 ['Text and functions','Use pattern matching and transformations to process and check data.',[1,23,24,11]],
 ['Python libraries','Start with Python, practice data analysis and explore the new offline scientific Python courses.',[0,22,25,26,27]],
 ['3D modeling','Build the same objects in JavaScript and Python. Compare their axes and assemble a solar garden.',[1,28,0,29]],
 ['Objects in five languages','Solve a design problem in your strongest language. Switch languages to compare the same lesson.',[31,32,33,34,35]]
 ]
 function showPath(i){
  const [,desc,ids]=paths[i]
  open('<div class="overline">'+icon('route')+' Learning paths</div><h2>What do you want to build?</h2><div class="pathTabs">'+paths.map(([name],j)=>'<button data-path="'+j+'" class="'+(i===j?'selected':'')+'">'+name+'</button>').join('')+'</div><p>'+desc+'</p><div class="optionsReview">'+ids.map((ci,j)=>{const ch=library[ci];return '<button class="option" data-visit="'+ci+'"><span class="num">'+num(j)+'</span>'+icon(ch.icon,ch.color)+ch.name+'<div class="stretch"></div>'+done(ch)+' / '+ch.mainCount+'</button>'}).join('')+'</div>')
  document.querySelectorAll('[data-path]').forEach(b=>b.onclick=()=>showPath(+b.dataset.path))
  document.querySelectorAll('[data-visit]').forEach(b=>b.onclick=()=>outline(library[+b.dataset.visit]))
 }
 function program(){
  const source=extension[l.lang]?programText(l.lang,ed.state.doc.toString()):wholeProgram(l.lang,ed.state.doc.toString(),step===2?l.test:null)
  open('<div class="overline">'+icon(c.icon,c.color)+' '+l.lang+' · Practice lab</div><h2>Full program</h2><p>The editor focuses on the lines you are learning. Here is your code with the imports, entry point and sample calls included. The lab interprets a limited subset of '+l.lang+'.</p><pre class="standalone">'+esc(source)+'</pre><p>'+guidance[c.id]+'</p>')
 }
 function buildRoom(ci,n,replay=false){
  const course=library[ci]
  if(!course||course.visual||!Number.isInteger(n)||n<0||n>=gates.length)return home()
  state.page='project11';l=null
  v.notes.projectCourse=ci;v.notes.projectStage=n;v.notes.active26=ci+1
  v.notes['building_'+ci]=n+1
  leaveLesson=projectRoom({c:course,n,v,replay,mount,outline,show:showLesson,go:buildRoom,refresh,saveDraft,tone,open,send})
  nav.commit('project11/'+ci+'/'+n);refresh()
 }
 function pending(course){
  if(course.visual)return -1
  const n=v.notes['building_'+course.ci]-1
  if(gates[n]!=null)return n
  const last=v.notes['recent26_'+course.ci]-1,index=gates.indexOf(last)
  return index>=0&&cleared(state,v,course.lessons[last])&&!v.wins[projectKey(course,index)]?index:-1
 }
 function showLesson(ci,p,replay=false){
  const course=library[ci],r=course?.lessons[p]
  if(!r)return home()
  if(r.kind==='Existing')return study(course.base,r.old)
  rememberLesson(v,ci,p);state.page='study26';l=null
  if(course.visual){
   leaveLesson=visualLesson({c:course,r,v,state,send,mount,refresh,show:showLesson,outline,saveDraft,esc,open})
   nav.commit('study26/'+ci+'/'+p);refresh();return
  }
  leaveLesson=workshop({ci,p,state,v,replay,reduce:save.reduce,mount,buildRoom,returnProject:()=>tree({c:course,state,v,open,outline,show:showLesson,refresh,saveDraft,send}).resume(),show:showLesson,outline,refresh,saveDraft,icon,tone,send,open,moveTo})
  nav.commit('study26/'+ci+'/'+p);refresh()
 }
 function startRelay(course){
  const round=relayRound(course,v),results=[]
  const back=()=>{home();outline(course)}
  function play(n){
   const r=round[n]
   if(!r)return back()
   const item=relayItem(course,r,v.relay[r.key])
   const review={...item,home:back,position:"Project "+(n+1)+" of "+round.length,
    last:n===round.length-1,next:()=>play(n+1),finish:answer=>{
     const result=finishRelay(v,item,answer)
     results.push({...result,title:r.title})
     refresh()
     return results
    }}
   leaveLesson=workshop({ci:course.ci,p:r.p,review,state,v,mount,refresh,saveDraft,icon,tone,send,open,moveTo})
  }
  play(0)
 }
 function reviewAt(items,n){
  const item=items[n]
  if(!item)return trail()
  const review={...item,home,position:(n+1)+' of '+items.length,last:n===items.length-1,next:()=>reviewAt(items,n+1)}
  leaveLesson=workshop({ci:item.ci,p:item.p,review,state,v,mount,refresh,saveDraft,icon,tone,send,open,moveTo})
 }
 const games=harbourGames(v,library,open,refresh,sound,()=>library[v.notes.active26-1]||library[0],row=>cleared(state,v,row))
 function trail(course,chapter){
  l=null;state.page='adventure'
  course=activeCourse(v,library,course?.id)
  const reviews=repairSession(v)
  adventure({state,v,games,library,mount,show:showLesson,home,open,xp,reviews,review:()=>reviewAt(reviews,0),esc,route:trail,capstone:pending,build:buildRoom,commit(){nav.commit('adventure');refresh()}},course,chapter)
 }
 function home(){
  l=null;state.page='home'
  const reviews=repairSession(v)
  const counts=new Map(library.map(c=>[c,done(c)]))
  mount(`<div class="playRow"><button id="adventureDoor" class="primary">← Adventure</button><button class="subtle" id="paths">Learning paths</button><button id="how">How to play</button></div>
    <section data-rewards="summary" aria-label="Learning progress"></section>
    ${dockSummary(v,reviews,esc)}
    <div class="coursesHead"><h2>Library · All ${library.length} courses</h2><details class="extras"><summary>Extras</summary><div id="courseExtras"><button class="subtle" id="signalHome17">Signal Lab</button><button class="subtle" id="practices16">Code practice</button><button class="subtle" id="make15">Level Studio</button><button class="subtle" id="fit14">Which language?</button><button class="subtle" id="newCourses">45 project tracks</button></div></details></div>
    <div class="catalogTools"><div class="filters"></div>
    <label class="courseSearch">${icon('search')}<input id="searchLessons" type="search" autocomplete="off" placeholder="Find a course or lesson" aria-label="Find a course or lesson"></label></div>
    <div id="matches11" hidden><span role="status"></span><button class="link" id="clearCourse11">Clear filters ${icon('x')}</button></div><div id="library"></div>`)
  $('adventureDoor').onclick=()=>trail()
  if($('repairBlitz'))$('repairBlitz').onclick=games.menu
  mountRewards(school,v,xp,refresh)
  if($('startReview'))$('startReview').onclick=()=>reviewAt(reviews,0)
  courseBrowser({
    school, prefs:browserPrefs, counts, icon, esc, show:showLesson, outline,
    recent:c=>v.notes['recent26_'+c.ci]||state.recent[c.id]!=null
  })
  $('signalHome17').onclick=()=>lab17.show()
  $('practices16').onclick=practice16.library
  $('make15').onclick=()=>game15()
  $('fit14').onclick=()=>tools14.library()
  $('paths').onclick=()=>showPath(0)
  $('newCourses').onclick=()=>voyage.show('studio')
  nav.commit('home')
  $('how').onclick=()=>open(`<div class="eyebrow">${icon('compass')} Getting started</div><h2>Start with one small change</h2>
  <ol><li><p>Read the example. A program is a list of instructions. What do you think the computer will do first?</p></li>
  <li><p>Try changing a word or a number in the editor. Run the code and see what changed. Fixing mistakes in your code costs no XP.</p></li>
  <li><p>Open Guide to look up a word. In a workshop, try a free nudge before asking for more help.</p></li>
  <li><p>Use what you learned in a mission. Your progress saves on this device. Visit Learning paths to choose what to build next.</p></li></ol>`)
  refresh()
 }
 function outline(course,optional=false){
  course=library[course.ci]
  if(course.visual)return visualOutline(course,v,open,esc,showLesson,resumeAt(state,v,course),()=>trail(course))
  const family=courseFamily(course)
  const related=library.filter(x=>x.parentPath===course.id||x.id===course.parentPath)
  const cap=contracts.findIndex(p=>p.links.includes(course.id))
  optional=optional===true&&!course.kit
  const lo=optional?course.mainCount:0,hi=optional?course.lessons.length:course.mainCount
  const visible=course.lessons.slice(lo,hi)
  const resume=resumeAt(state,v,course)
  const start=resume>=lo&&resume<hi?resume:visible.find(r=>!cleared(state,v,r))?.p??lo
  const units=course.units.map((u,j)=>({name:u.title,first:course.lessons.findIndex(x=>x.j===j),count:0,complete:0}))
  for(const r of visible){const u=units[r.j];u.count++;if(cleared(state,v,r))u.complete++}
  const countDone=units.reduce((n,u)=>n+u.complete,0)
  const path=v.notes['path13_'+course.ci]-1
  const active=course.design?.branches[path]
  const portfolioView=()=>tree({c:course,state,v,open,outline,show:showLesson,refresh,saveDraft,send})

  const header=i=>{
   const u=units.find(u=>u.first===i)
   return u?'<h3 class="unitTitle" id="unit'+i+'">'+esc(u.name)+' <small>'+u.complete+' / '+u.count+'</small></h3>':''
  }
  open(`<div class="overline" style="color:${course.color}">${icon(course.icon)} ${course.name} · ${countDone} / ${visible.length} ${optional?'optional':'complete'}</div>
  <span class="courseTier">${esc(courseTier(course))}</span>
  <h2>${course.name} ${optional?'practice':'course'}</h2>
  <p>${optional?'Shared workshops and cross-course practice. These give separate credit and never change course completion.':esc(course.design?.goal||course.desc)}</p>
  <button class="primary syllabusStart">${start>lo||countDone?'Continue':optional?'Start practice':'Start course'} ${icon('arrow-right')}</button>
  ${optional?'':'<button id="courseTrail" class="subtle">Adventure map</button>'}
  ${optional?'':relayButton(course,v)}
  ${family?.courses.length>1?`<label class="familySelect">${esc(family.name)}<bq-picker id="relatedCourse">${family.courses.map(x=>`<option value="${x.ci}" ${x===course?"selected":""}>${esc(x.name)}</option>`).join("")}</bq-picker></label>`:""}
  ${related.length?`<details class="linkedProjects"><summary>${course.kit?"Parent course":"Related project tracks · "+related.length}</summary>
  ${related.map(x=>`<button class="subtle" data-linked-path="${x.ci}">${esc(x.name)} · ${esc(courseTier(x))}</button>`).join("")}</details>`:""}
  <details class="extras" ${optional?'open':''}><summary>Extras</summary>
  ${course.kit?'':`<div class="actions13">
  <button class="subtle" id="swap13">${optional?'‹ Course lessons · '+course.mainCount:'Optional practice · '+(course.lessons.length-course.mainCount)}</button>
  <button class="subtle" id="portfolioView">${icon('git-branch')} ${active?esc(active.name)+' · '+branchStatus(course,v,path)+'/5':'Specialisations'}</button></div>`}
  ${course.kit||optional?'':`<details class="review plan13"><summary>Starting skills &amp; course plan</summary><p>${esc(course.prior)}</p><p>${esc(course.design.primer)}</p>
  ${course.design.entry.map(ref=>`<button class="subtle" data-prior13="${ref.ci}-${ref.p}">${esc(library[ref.ci].name)} · ${ref.p+1} · ${esc(library[ref.ci].lessons[ref.p].title)}</button>`).join('')}
  <p>Build your foundation first. Use the specialisations to develop two different portfolio projects. You can try any lesson.</p>
  <button class="link" data-depthjump="${course.mainCount-1}">Final review · ${course.mainCount}</button>
  ${course.extensionStart<course.mainCount-1?`<button class="link" data-depthjump="${course.extensionStart}">Advanced work · ${course.extensionStart+1}</button>`:''}</details>`}
  ${optional?'':ribbon(course,v)}
  ${optional?'':routeButtons(course)}
  ${optional?'':course.base?`  ${decisions[course.id]?'<button id="reviewDesign" class="subtle">'+icon('git-branch')+' Design review · '+decisions[course.id].filter((_,i)=>state.reviews?.[course.id+i]).length+'/3</button>':''}
  ${['game','lua'].includes(course.id)?'<button id="lab15" class="subtle">'+icon('gamepad-2')+' Level Studio</button>':''}
  <button class="subtle" id="rally20">${icon("ship")} Reef Rally</button>
  <button class="subtle" id="cap19">${icon('hammer')} 3 course capstones</button>
  ${cap>=0?'<button class="subtle" id="cap18">'+icon('hammer')+' Field project · '+contracts[cap].title+'</button>':''}
  ${course.id==='modbus'?'<button class="subtle" id="microgrid22">'+icon('zap')+' Microgrid lab</button>':''}
  ${deviceGuide[course.id]?'<button class="subtle" id="lab17">'+icon('circuit-board')+' Signal Lab</button>':''}
  <button class="subtle" id="outline16">${icon('git-branch')} ${course.id==='java'||course.id==='objjava'?'Encapsulation & code practice':'Code practice'}</button>
  <button class="subtle" id="outline14">${icon('compass')} Real-world uses</button>
`:course.kit?'<button class="subtle" id="kitShortcut26">Project repairs &amp; build</button>':''}
  </details>
  <h3>Jump to a chapter</h3><div class="unitList">${units.filter(u=>u.count).map(u=>`<button class="subtle ${start>=u.first&&start<u.first+u.count?'selected':''}" data-unit="${u.first}"><b>${num(u.first-lo)}</b> ${esc(u.name)}</button>`).join('')}</div>
  ${visible.map((item,n)=>{const i=n+lo;return header(i)+`<button class="option ${i===start?'selected':''}" data-pos26="${i}" ${item.kind==='Existing'?'data-index="'+item.old+'"':''}><span class="num">${num(i-lo)}</span>${esc(item.title)}<div class="stretch"></div><small>${cleared(state,v,item)?starLabel(v,item.key)+(v.notes['guided_'+item.key]?'Guided ':'')+icon('circle-check',course.color):item.kind==='Existing'?count(state.marks[item.key])+'/3':item.foundation?.mode||item.kind}</small></button>`+milestone(course,v,i)}).join('')}`)
  document.querySelectorAll('[data-build11]').forEach(b=>b.onclick=()=>buildRoom(course.ci,+b.dataset.build11))
  document.querySelectorAll('[data-depthjump]').forEach(b=>b.onclick=()=>showLesson(course.ci,+b.dataset.depthjump))
  document.querySelectorAll('[data-linked-path]').forEach(b=>b.onclick=()=>outline(library[+b.dataset.linkedPath]))
  if($('courseTrail'))$('courseTrail').onclick=()=>trail(course)
  if($('relatedCourse'))$('relatedCourse').onchange=e=>outline(library[+e.target.value])
  if($('startRelay'))$('startRelay').onclick=()=>startRelay(course)
  if($('swap13'))$('swap13').onclick=()=>outline(course,!optional)
  if($('portfolioView'))$('portfolioView').onclick=()=>portfolioView().resume()
  document.querySelectorAll('[data-prior13]').forEach(b=>b.onclick=()=>showLesson(...b.dataset.prior13.split('-').map(Number)))
  const due=optional?-1:pending(course)
  if(due>=0)document.querySelector('.syllabusStart').textContent='Resume capstone '+(due+1)
  if(!optional)connectRoutes(course,library,open,outline,esc,showLesson)
  document.querySelectorAll('[data-unit]').forEach(b=>b.onclick=()=>{
    const index=b.dataset.unit
    $('unit'+index).scrollIntoView({block:'start'})
    document.querySelector('[data-pos26="'+index+'"]').focus({preventScroll:true})
  })
  document.querySelector('.syllabusStart').onclick=()=>due>=0?buildRoom(course.ci,due):showLesson(course.ci,start)
  document.querySelectorAll('[data-pos26]').forEach(b=>b.onclick=()=>showLesson(course.ci,+b.dataset.pos26))
  if($('kitShortcut26'))$('kitShortcut26').onclick=()=>{const i=course.ci-55,j=course.kit.units.findIndex((_,k)=>!v.wins['r'+i+'_'+k]);moveTo('kit/'+i+'/'+(j<0?course.kit.units.length:j))}
  if(optional||!course.base)return
  if($('lab15'))$('lab15').onclick=()=>game15()
  $('rally20').onclick=()=>{const id=course.ci*3;const next=[id,id+1,id+2].find(k=>!v.wins['tide20_'+k]);$('modal').close();moveTo('rally/'+(next??id))}
  $('cap19').onclick=()=>{$('modal').close();v.course19=course.ci;voyage.show('clients')}
  if($('cap18'))$('cap18').onclick=()=>{$('modal').close();moveTo('contract/'+cap+'/'+nextPhase(v,cap))}
  if($('lab17'))$('lab17').onclick=()=>lab17.show(course.id)
  if($('microgrid22'))$('microgrid22').onclick=()=>lab17.show('modbus',2)
  $('outline16').onclick=()=>['java','objjava'].includes(course.id)?practice16.begin('java',0):practice16.begin(...practice16.related(course,-1))
  $('outline14').onclick=()=>tools14.profile(tools14.profileID(course))
  if($('reviewDesign'))$('reviewDesign').onclick=()=>decision(course,Math.max(0,decisions[course.id].findIndex((_,i)=>!state.reviews?.[course.id+i])))
 }
 const initial=()=>step===2?l.start:l.example
 const slot=()=>l.key+'-'+step
 function paintStages(){
  $('steps').innerHTML=stages.map((label,i)=>`<button data-step="${i}" class="${step===i?'current':''}" aria-pressed="${step===i}">${marks()&(1<<i)?icon('circle-check','#55f1c2'):'<b>'+(i+1)+'</b>'} ${label}</button>`).join('')
  $('steps').querySelectorAll('button').forEach(b=>b.onclick=()=>lesson(c,index,+b.dataset.step))
  $('lessonXP').textContent=stageXP(marks())+' / 40 XP'
 }
 function lesson(course,i,phase){
  c=course;index=i;l=c.lessons[i];step=phase??nextStage(marks())
  state.course=c.ci;state.recent[c.id]=index;state.page='lesson';state.step=step
  const pos=originalPos(c.ci,i);rememberLesson(v,c.ci,pos)
  const offset=(i+c.ci*2+1)%3
  const choices=[0,1,2].map(j=>(offset+j)%3)
  const original=state.drafts[slot()]??initial()
  const prompt=step===1?`Replace <code>${fmtToken(l.old)}</code> with <code>${fmtToken(l.change)}</code> in the example. ${l.practice.output!==undefined?'Aim for this output.':'Run the code to check the change.'}`:fmt(l.goal)
  const spec=step===1?l.practice:l.test
  const literal=l.lang==='Python'?pythonLiteral:x=>JSON.stringify(x)
  const targets=spec.probes&&c.id==='qa'?undefined:spec.rows?.slice(0,3).map(([args,v])=>spec.expr+'('+args.map(literal).join(', ')+') → '+literal(v))||spec.probes?.slice(0,3).map(([s,v,init])=>(init&&l.lang==='Python'?init+'\n':'')+s+' → '+literal(v))
  mount(`<div class="lesson" style="--accent:${c.color}">
   <div class="rail"><button class="subtle" id="outline">${icon(c.icon,c.color)} ${c.name} ${icon('chevron-down')}</button><div class="pager11"><button id="prev11" aria-label="Previous lesson" title="Previous lesson" ${pos===0?'disabled':''}>${icon('chevron-left')}</button><span>Lesson ${num(pos)} / ${library[c.ci].mainCount}</span><button id="next11" aria-label="Next lesson" title="Next lesson" ${pos===library[c.ci].mainCount-1?'disabled':''}>${icon('chevron-right')}</button></div><div class="stretch"></div><div id="steps"></div><div class="stretch"></div><span id="lessonXP"></span><button id="guidebook" class="subtle">${icon('book-open')} Guide</button></div>
   <div class="studyGrid"><div class="studyLeft">
   <section class="card reader">${step===0?'<div id="coach13"></div>':`<div class="overline">${step===0?'The idea':step===1?'Make one change':index===c.lessons.length-1?'Final project':'Your mission'}</div>
    <h1>${esc(l.title)}</h1>
    ${step===2&&l.missionExample?'<div class="missionExample"><b>Try a smaller example</b><pre>'+esc(l.missionExample[0])+'</pre><p>'+esc(l.missionExample[1])+'</p></div><b>Your turn</b>':''}
    <p>${prompt}</p>${spec.output!==undefined||targets?`<pre class="target">${esc(spec.output??targets.join('\n'))}</pre>`:''}
     <details class="review"><summary>Review the example</summary><pre>${esc(l.example)}</pre><p>${fmt(l.read.replace(/(?<!\|)\|(?!\|)/g,' '))}</p><p>${fmt(l.because)}</p></details>
     <button id="hintStudy" class="link">${icon('lightbulb')} Get a hint</button>`}
    ${step===2&&l.test.tests?'<details class="review"><summary>What the lab checks</summary><ul>'+l.test.tests.map(t=>'<li>'+esc(t.label)+'</li>').join('')+'</ul></details>':''}
    ${step===2&&l.test.rows?'<button class="link" id="caseStudy">'+icon('table-properties')+' Compare test cases</button>':''}
    <details class="extras" id="lessonExtras"><summary>Extras</summary></details>
    ${extension[l.lang]?'<details><summary>Lab info</summary><p class="languageNote">'+(({Lua:'Lua 5.3 · Fengari VM',Ruby:'Ruby 3.3 · Offline',PHP:'PHP 8.3 · Opening tag supplied'})[l.lang]||l.lang+' · Practice subset')+'</p></details>':''}
    ${extension[l.lang]&&index<15?'<button id="across12" class="link">'+icon('braces')+' Compare languages</button>':''}
    ${step===2&&l.test.swaps?.length?'<details class="review"><summary>Try '+l.test.swaps.length+' other input'+(l.test.swaps.length===1?'':'s')+'</summary><p>Keep the first line. The game also runs your solution with these inputs.</p>'+l.test.swaps.map(([,line,result])=>'<pre>'+esc(line)+' → '+esc(result)+'</pre>').join('')+'</details>':''}
    </section></div>
    <div class="studyRight">
    <section class="card workbench">
     ${goalPeek(l.title,step?prompt:fmt(l.why))}
     <div class="bar"><div class="tab">${icon(c.icon,c.color)} ${l.poly&&l.lang==='Java'?l.poly.name+'.java':({node:'app.js',react:'App.jsx',back:'service.js',sql:'query.sql',db:'schema.sql',arch:'booking.js',qa:'tests.js',cpp:'main.cpp',java:'Main.java',cs:'Program.cs',ts:'ledger.ts',rust:'main.rs',go:'main.go',lua:'game.lua',ruby:'team.rb',php:'event.php'})[c.id]||files[l.lang][0]}</div><div class="stretch"></div><span id="cursorHere"></span>${l.poly?'<button id="switchObject" class="subtle">Compare languages</button>':''}${l.lang==='SQL'?'<button id="dataset" class="subtle">'+icon('table-properties')+' Data</button>':''}${(isLab(l.lang)||['Rust','Go'].includes(l.lang))&&!l.poly?'<button id="program" class="subtle">Full program</button>':''}${c.id==='algo'&&index<10?'<button id="algoLab" class="subtle">Algorithm lab</button>':''}${l.fixture?'<button id="markup" class="subtle">View HTML</button>':''}</div>
     <div id="editHere"></div>
     <div class="actions"><button id="restore" title="Restore this stage’s starting code">${icon('rotate-ccw')} Reset</button><button id="walkthrough">${icon("list-ordered")} Walkthrough</button><button id="execute" class="${step?'primary':'subtle'}">${icon("play")} Run ${step===0?'example':'code'} <kbd>${navigator.platform.includes('Mac')?'⌘':'Ctrl'} ↵</kbd></button></div>
    </section>
    <section class="card results"><div class="resultHead">${icon(l.view?'panel-top':'terminal')} ${l.model?'3D preview · drag to orbit':l.view?'Live preview':l.lang==='SQL'?'Query results':c.id==='qa'&&step===2?'Test results':'Output'}<div class="stretch"></div><span id="statusText"></span></div>
     <div id="predict" ${step?'hidden':''}><h3>What will ${l.key==='js0'?'the badge':l.key==='py0'?'<code>'+esc(l.example)+'</code>':'the original example'} ${l.key==='js0'?'show after you tap Tune in':l.view?'show or do':'display'}?</h3><div>${choices.map(k=>`<button class="subtle" data-guess="${k}"><code>${esc(l.options[k])}</code></button>`).join('')}</div><p>${l.key==='py0'?'Start with the guide, then pick an answer here to run the code.':'Pick an answer to run it.'} It’s fine to guess.</p></div>
     <div id="previewPane"></div><div id="sqlOutput"></div><pre id="printed"></pre><div id="actual13"></div><button id="traceLab" hidden class="link">${icon("step-forward")} Follow the values</button>
     <div class="feedback" role="status" id="feedback">${step===1?'Edit the selected text, then choose Run code.':step===2?'Write your code, then run it to check your work.':''}</div>
     <div id="continuation"></div>
    </section></div></div></div>`)
  paintStages()
  const extras=$('lessonExtras')
  orient(extras,library[c.ci],library[c.ci].lessons[pos],library,showLesson)
  connectLesson(extras,library[c.ci],library[c.ci].lessons[pos])
  $('outline').onclick=()=>outline(c)
  $('prev11').onclick=()=>showLesson(c.ci,pos-1)
  $('next11').onclick=()=>showLesson(c.ci,pos+1)
  $('guidebook').onclick=guide
  if($('across12'))$('across12').onclick=compareLanguages
  if(l.poly)$('switchObject').onclick=()=>compareObjects(l.poly.which)
  $('walkthrough').onclick=()=>explainExample()
  if((isLab(l.lang)||['Rust','Go'].includes(l.lang))&&!l.poly)$('program').onclick=program
  if(c.id==='algo'&&index<10)$('algoLab').onclick=()=>explorer(open,l,index,icon)
  if(l.lang==='SQL')$('dataset').onclick=dataPanel
  if(l.fixture)$('markup').onclick=()=>open(`<div class="eyebrow">Provided by ByteQuest</div><h2>Page HTML</h2><pre>${esc(l.fixture)}</pre><p>${l.poly?objectHelp():c.guide||guidance[c.id]}</p>`)
  if($('caseStudy'))$('caseStudy').onclick=compareCases
  if(step){$('hintStudy').title='Three clues. All your XP.';$('hintStudy').onclick=hint}
  const extra=document.createElement('button');extra.className='link';extra.id='investigate8';extra.innerHTML=icon('scan-search')+' Investigate & debug'
  extra.onclick=()=>voyage.inspect(l,c,index,step,ed.state.doc.toString())
  const helpers=document.createElement('div');helpers.className='helper13'
  if($('across12'))helpers.append($('across12'))
  const field=document.createElement('button');field.id='use14';field.className='link';field.innerHTML=icon('compass')+' Real-world uses'
  field.onclick=()=>tools14.profile(tools14.profileID(c))
  const good=document.createElement('button')
  good.id='practice16';good.className='link';good.innerHTML=icon('git-branch')+' Code practice'
  good.onclick=()=>practice16.begin(...practice16.related(c,index))
  helpers.prepend(good,field)
  if(l.bench){
   const sim=document.createElement('button')
   field.innerHTML=icon('compass')+' '+l.lang+' uses'
   sim.id='lab17';sim.className='link';sim.innerHTML=icon('circuit-board')+' Signal Lab'
   sim.onclick=()=>lab17.show(l.bench,l.bench==='modbus'?energyIndex(index):undefined)
   helpers.prepend(sim)
  }
  if(c.id==='game'){
   const lab=document.createElement('button')
   lab.id='lab15';lab.className='link';lab.innerHTML=icon('gamepad-2')+' Try in Level Studio'
   lab.onclick=()=>game15(index,step===2&&index===29?ed.state.doc.toString():undefined)
   helpers.prepend(lab)
  }
  helpers.append(extra)
  helpers.prepend($('walkthrough'))
  extras.append(helpers)
  $('editHere').replaceWith(code);$('cursorHere').replaceWith(location)
  ed=editor(l.lang,original,onEdit,()=>run(),code,location,lessonFocus)
  const row=library[c.ci].lessons[pos]
  play=stage(school.querySelector('.studyLeft'),v,row,[{l},{l,spec:l.practice,answer:l.trial},{l,spec:l.test,answer:l.answer}],step,isBoss(library[c.ci],row),tone)
  toys({ed,host:code,lang:l.lang,answer:step===1?l.trial:step===2?l.answer:l.example,play,replace,early:pos<80,reduce:save.reduce,spec:step?spec:null})
  if(!step)teacher=lessonCoach({course:c,index,ed,fmt,icon,gridHTML,play})
  $('restore').onclick=()=>{replace(initial());focusCode(initial());if(!step){$('predict').hidden=false;school.querySelector('.results').classList.remove('draftResult')}}
  $('execute').onclick=()=>run()
  school.querySelectorAll('[data-guess]').forEach(b=>b.onclick=()=>{if(!busy){if(ed.state.doc.toString()!==l.example)replace(l.example);run(+b.dataset.guess)}})
  nav.commit('lesson/'+c.ci+'/'+index+'/'+step)
  focusCode(original)
  if(step&&marks()&(1<<step)){
    $('feedback').textContent=marks()===7?'Lesson complete. Run again to see the result, or reopen the lesson plan.':'You’ve cleared this step. Run again or select another stage.'
    $('continuation').innerHTML='<button class="primary" id="resumeNext">'+(marks()!==7?stages[nextStage(marks())]:'Next lesson')+' '+icon('arrow-right')+'</button>'
    $('resumeNext').onclick=()=>marks()!==7?lesson(c,index):showLesson(c.ci,pos+1)
  }
  if(!step&&original!==l.example)$('predict').hidden=true
  refresh()
 }


 function focusCode(original){
  const selection=step===1&&original===l.example?{anchor:l.offset,head:l.offset+l.old.length}:{anchor:step===2&&l.gap!=null&&original===l.start?l.gap:step===2&&original.includes('\n  \n')?original.indexOf('\n  \n')+3:step===0?0:original.length}
  ed.dispatch({selection,scrollIntoView:innerWidth>900})
  if(innerWidth>900){ed.focus();window.scrollTo(0,0)}
 }
 function replace(value){ed.dispatch({changes:{from:0,to:ed.state.doc.length,insert:value}})}
 function onEdit(value){
  play?.edited();teacher?.edited()
  if(job){job.cancel();job=null;serial++;busy=false;$('execute').disabled=false;redraw()}
  if(value===initial())delete state.drafts[slot()]
  else if(value.length<=16000)state.drafts[slot()]=value
  if(value.length<=16000)saveDraft()
  else $('saved').textContent='Draft too long'
  // Keep the previous result's footprint while typing, including at the
  // bottom of the document where a shorter page would clamp scrollY.
  const results=school.querySelector('.results')
  results.classList.toggle('draftResult',!!step||value!==l.example||!!$('statusText').textContent)
 }
function explainExample(stop=0){
 const steps=coachStops(c,index)
 if(!steps.length)return open('<h2>'+esc(l.title)+'</h2><pre>'+esc(l.example)+'</pre><p>'+fmt(l.read)+'</p>')
 const current=steps[stop]
 const lines=l.example.split('\n').map((line,i)=>{
   const matched=i+1===current.line
   const from=line.indexOf(current.fragment)
   const html=matched?esc(line.slice(0,from))+'<mark>'+esc(current.fragment)+'</mark>'+esc(line.slice(from+current.fragment.length)):esc(line)
   return '<div class="'+(matched?'highlight':'')+'"><i>'+num(i)+'</i><span>'+html+'</span></div>'
 }).join('')
 open('<div class="overline">'+icon(c.icon,c.color)+' '+c.name+' · Example</div><h2>'+esc(l.title)+'</h2><div class="trace">'+lines+'</div><div class="walkNote" aria-live="polite"><strong>Step '+(stop+1)+' of '+steps.length+' &nbsp; · &nbsp; Line '+current.line+'</strong><p>'+esc(current.note)+'</p></div><div class="row"><button id="earlier" class="subtle" '+(stop===0?'disabled':'')+'>'+icon('chevron-left')+' Back</button><div class="stretch"></div><button id="later" class="primary">'+(stop===steps.length-1?'Back to editor':'Next step')+icon('arrow-right')+'</button></div>')
 $('earlier').onclick=()=>explainExample(stop-1)
 $('later').onclick=()=>stop+1<steps.length?explainExample(stop+1):$('modal').close()
 $('later').focus({preventScroll:true})
}

 function objectHelp(){
  return 'The same class exercise is available in five languages. Switch using Compare languages. Each course remembers its own drafts. '+(isLab(l.lang)?'The class lab supports the lesson syntax for integer fields, constructors, methods and simple inheritance. It translates this subset in a local worker. Use the supplied class and member names.':'Use the class and method names in the starter. Check which values belong to one instance.')
 }
 function compareLanguages(){
  const peers=courses.filter(k=>extension[k.name])
  open('<div class="overline">Language comparison · Lesson '+num(index)+'</div><h2>'+esc(l.title)+'</h2><p>Explore how each language tackles its own project. Each course saves your work separately.</p>'+peers.map(k=>{
   const t=k.lessons[index]
   return '<section class="languageSample"><button class="subtle" data-peer="'+k.ci+'" '+(k===c?'disabled':'')+'>'+icon(k.icon,k.color)+k.name+(k===c?' · Current':icon('arrow-right'))+'</button><h3>'+esc(t.title)+'</h3><pre>'+esc(t.example)+'</pre><p>Output <code>'+esc(t.options[0])+'</code></p></section>'
  }).join(''))
  document.querySelectorAll('[data-peer]').forEach(b=>b.onclick=()=>lesson(courses[+b.dataset.peer],index,step))
 }
 function compareObjects(which){
  const target=courses.find(x=>x.id===ids[which]),item=target.lessons[index]
  open('<div class="overline">'+icon('braces')+' Object design · Lesson '+num(index)+'</div><h2>'+esc(item.title)+'</h2><div class="pathTabs">'+langs.map((lang,i)=>'<button class="'+(i===which?'selected':'')+'" data-object="'+i+'">'+lang+'</button>').join('')+'</div><p>'+fmt(item.read.split('|')[0])+'</p><pre class="standalone">'+esc(item.example)+'</pre><p>'+esc(item.because)+'</p><button class="primary" id="openObject">Practice in '+item.lang+'</button>')
  document.querySelectorAll('[data-object]').forEach(b=>b.onclick=()=>compareObjects(+b.dataset.object))
  $('openObject').onclick=()=>lesson(target,index,step)
 }
 function vocabulary(){
  const terms=references(l)
  if(!terms.length)return ''
  return '<h3>Terms in this lesson</h3>'+terms.map(([term,def,sample])=>'<details class="review"><summary>'+esc(term)+'</summary><p>'+esc(def)+'</p><pre>'+esc(sample)+'</pre></details>').join('')
 }
 function compareCases(){
   const cases=l.test.rows
   const show=l.lang==='Python'?pythonLiteral:x=>JSON.stringify(x)
   const columns=l.samples?['Arguments','Example','Your target']:['Arguments','Your target']
   const values=cases.map(([a,v],j)=>[a.map(show).join(', '),...(l.samples?[show(l.samples[j])]:[]),show(v)])
   open('<div class="overline">'+icon('table-properties')+' Test cases</div><h2>'+esc(l.title)+'</h2><p>'+fmt(l.goal)+'</p>'+gridHTML({columns,values})+'<h3>Trace a case</h3><p>'+esc(l.contrast||'The arguments on the left go to your function in order. Compare its return value with the target on the right.')+'</p><p>'+fmt(l.why)+'</p><button class="primary" id="backCode">Back to editor</button>')
   $('backCode').onclick=()=>{$('modal').close();ed.focus()}
 }
 function guide(){
  open(`<div class="overline">${icon(c.icon,c.color)} ${c.name} · Lesson ${num(index)}</div><h2>${esc(l.title)}</h2>
  <p>${fmt(l.why)}</p><pre>${esc(l.example)}</pre>
  ${l.read.split(/(?<!\|)\|(?!\|)/).map(s=>'<p>'+fmt(s)+'</p>').join('<br>')}
  <h3>What happens when it runs?</h3><p>${fmt(l.because)}</p>
  ${vocabulary()}<h3>How the lab works</h3><p>${l.poly?objectHelp():c.guide||guidance[c.id]}</p>
  <h3>Progress</h3><p>Play with the example, make a change and solve the mission. Finish all three to open the portal. Switch stages at any time. Your drafts are saved separately.</p>`)
 }
 function hint(){
  logStage('hint');v.notes[l.key]=true;refresh()
  const spec=step===1?l.practice:l.test
  const answer=step===1?l.trial:l.answer
  open(`<div class="overline">${icon("lightbulb")} Byte’s Nudge</div><h2>${esc(l.title)}</h2><p>${fmt(spec.hint||l.read.split(/(?<!\|)\|(?!\|)/)[1])}</p>
   <details id="spotlight"><summary>Spotlight · find the line</summary><p id="lineHint"></p><pre>${esc(l.example)}</pre><p>${fmt(l.read.replace(/(?<!\|)\|(?!\|)/g,' '))}</p><p>${fmt(l.because)}</p>
   </details><button id="coop">Co-op Fix · finish the blank</button>
   <details class="review" id="workedSolution"><summary>See one solution</summary><pre>${esc(answer)}</pre><p>${esc(step===2&&l.contrast?l.contrast:l.changed||l.because)}</p><p>Trace one input through this code. Close the solution and try making the change yourself.</p></details>`)
  $('spotlight').ontoggle=()=>{if($('spotlight')?.open)$('lineHint').textContent='Look at line '+spotlight(ed,answer)+'. Compare it to this example.'}
  $('coop').onclick=()=>{logStage('solution');$('modal').close();spotlight(ed,answer,true);refresh()}
  const solution=$('workedSolution')
  solution.ontoggle=()=>{
   if(solution.open&&solution.isConnected){logStage('solution');refresh()}
  }
 }
 function coach(error){
  if(l.poly)return objectHelp()
  if(isLab(l.lang))return step===2?l.test.hint:'Compare your code to the walkthrough. Full program shows which lines the practice lab supplies.'
  if(l.lang==='TypeScript'&&/Line \d+/.test(error))return 'Check the declared type on that line and the value being supplied. The compiler checks types before running your code.'
  if(l.lang==='SQL'){
   if(/no such (table|column)/i.test(error))return 'Open Data and compare your names to the column and table names there. Use single quotes around text values.'
   if(/syntax error|incomplete input/i.test(error))return 'Look just before the reported error for a missing comma, quote or closing parenthesis. End each instruction with a semicolon.'
   if(/readonly/i.test(error))return 'Query missions are read only. Use SELECT to report a value. Try the data change workshops in SQL for temporary edits.'
   return (step===1?l.practice:l.test).hint
  }
  if(/NameError|is not defined/.test(error))return 'A name was used before the program knew its value. Check capitalization. Put literal text in quotes.'
  if(/indent/i.test(error))return 'Check the preceding line and indentation. After a colon, indent the lines that belong to that block.'
  if(l.lang==='Python'&&/bad input|SyntaxError|ParseError/i.test(error))
   return 'Put quotation marks around text, as in print("Welcome"). Check that each opening parenthesis or bracket has a matching closing one.'
  if(/SyntaxError|unexpected token|unterminated/i.test(error))return 'The computer could not read that instruction. Compare matching quotes, brackets and punctuation with the example.'
  if(/TypeError|AttributeError/.test(error))return l.view?'Check that your selector finds an element and that its name matches the page.':'Check the type of each value. Numbers and strings have different operations.'
  if(/IndexError/.test(error))return 'Positions begin at zero. The last valid index is one less than the length.'
  return (step===1?l.practice:l.test).hint||l.read.split(/(?<!\|)\|(?!\|)/)[1].replaceAll('~','')
 }
 async function run(guess){
    haptic("run");
  if(busy||$('modal').open)return
  logEvent('run',stages[step])
  job?.cancel()
  const token=++serial
  busy=true
  $('execute').disabled=true
  const value=ed.state.doc.toString()
  const spec=step===0?undefined:step===1?l.practice:l.test
  school.querySelector('.results').classList.remove('draftResult')
  $('predict').hidden=true
  $('statusText').textContent=l.science?'Running Python · first load can take a moment…':'Running…'
  $('continuation').replaceChildren()
  let res
  try{
   job=executeLesson($('previewPane'),l,value,spec)
   res=await job.result
  }catch(e){res={error:String(e)}}
  if(token!==serial)return
  const out=$('printed'),msg=$('feedback'),after=$('continuation')
  if(l.lang==='SQL')$('sqlOutput').innerHTML=sqlResult(res)
  offerReplay($('traceLab'),open,l,value,spec,res)
  out.textContent=res.output||''
  $('actual13').innerHTML=step===0&&!res.error&&!l.view&&!res.grid?visualResult(res.output):''
  if(l.view&&job)job.onTitle=title=>{if(serial===token)out.textContent=title?'Page title · '+title:''}
  const custom=!step&&value.trim()&&value.trim()!==l.example.trim()
  res.error ||= play.fault(value)
  if(res.error){
   if(step){logStage('error');v.miss[l.key]=(v.miss[l.key]||0)+1;refresh()}
   $('statusText').textContent='Try again'
   msg.className='feedback problem'
   feedbackCoach({l,step,ed,res,code:value,spec,fallback:coach(res.error)})
   logEvent('error',stages[step])
   play.error(res.error,res,value);sound.effect('bonk')
   after.innerHTML='<button class="link" id="helpStudy">'+icon('lightbulb')+' '+(step?'See hint':'Review the example')+'</button>'
   $('helpStudy').onclick=step?hint:guide
  }else{
   const bonus=custom?explore(v.rewards,l.key):0
   logEvent('complete',stages[step])
   play.win(res.output,res,value)
   teacher?.completed()
   if(step===2&&!v.notes[l.key])delete v.miss[l.key]
   const before=marks()
   const hadChain=v.rewards.badges.chain
   const row=logStage(step || guess===0 ? 'pass' : guess>0 ? 'prediction' : 'example')
   state.marks[l.key]=before|(1<<step)
   const gain=stageXP(marks())-stageXP(before)+bonus
   const course=library[c.ci]
   let completion
   if(before!==7 && marks()===7){
    const guided=[0,1,2].some(i=>v.learning[stageId(l.key,i)]?.solutions)
    completion=finishLesson(course,course.lessons[originalPos(c.ci,index)],state,v,{guided,blank:l.start===""})
   }
   paintStages()
   const notice=levelNotice(refresh(),gain)
   $('statusText').textContent=(gain?(step?'Passed · '+resultLabel(row):guess>0?'Prediction missed':'Example ran')+'  ·  +'+gain+' XP':'Practice · XP already earned')
   msg.className='feedback correct'
   msg.textContent=step===0?(guess===0?'Correct! ':'')+l.because:
    step===1?(l.changed||'That change worked. Now try using the same idea in a new situation.'):
    marks()===7?'Portal open! You completed all three stages.':'Mission passed. Clear the other steps to finish the lesson.'
   if(!custom&&!step&&guess>0){
    const predicted=document.createElement('code'),actual=document.createElement('code')
    predicted.textContent=l.options[guess]
    actual.textContent=l.options[0]
    msg.className='feedback'
    msg.prepend('Your prediction differed. You chose ',predicted,'. The result was ',actual,'. ')
   }
   if(custom)msg.textContent=bonus?'Explorer Bonus · +5 XP! What happens if you change it again?':'Your remix worked!'

   if(gain && row.due)msg.append(' It’s saved in Repair Dock on the Learn screen so you can try it again later.')
   if(notice)msg.append('\n'+notice)
   if(!hadChain && v.rewards.badges.chain)msg.append(' Badge earned · 10 first tries in a row.')
   if(completion?.notes.length)msg.append('\n'+completion.notes.join('\n'))
   const full=marks()===7
   const next=full?index+1:nextStage(marks())
   const label=full?'Next lesson':stages[next]
   after.innerHTML=`<button id="proceed" class="primary">${label} ${icon('arrow-right')}</button>`
   if(completion)showPrize(completion,tone,save.reduce)
   if(completion?.rows)chapterCard(after,course,completion.rows,v,send,open,esc)
   if(!step&&guess>0){
    const why=document.createElement('button');why.id='why13';why.className='subtle';why.textContent='Show me why'
    why.onclick=()=>teacher?.review()
    after.prepend(why)
   }
   if(step===2){
    const reviewButton=document.createElement('button')
    reviewButton.className='subtle';reviewButton.id='quality8';reviewButton.textContent='Improve my code'
    reviewButton.onclick=()=>voyage.review(value,l.lang,l.key,l,()=>practice16.begin(...practice16.related(c,index)))
    after.prepend(reviewButton)
   }
   $('proceed').onclick=()=>{
    if(!full)return lesson(c,index,next)
    return showLesson(c.ci,originalPos(c.ci,index)+1)
   }

  }
  if(token!==serial)return
  $('execute').disabled=false;busy=false
 }
 function start(destination,starter=window.questStarter){
  $('arcadeBlitz').onclick=games.menu
  $('arcadeFerry').onclick=()=>moveTo('ferry')
  $('arcadeRally').onclick=()=>moveTo('rally/'+(v.notes.route20||0))
  $('arcadeCargo').onclick=()=>moveTo('cargo/'+(v.cargo||0)+'/'+(v.track||0))
  $('town').onclick=()=>voyage.show('bay')
  $('studio').onclick=()=>voyage.show('studio')
  $('courses').onclick=home
  $('courses').ariaLabel='Library · All '+library.length+' courses'
  document.addEventListener('keydown',e=>{if(active&&ed&&!$('modal').open&&!e.defaultPrevented&&e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();run()}})
  function follow(){
   const target=route(window.location.hash)
   if(!target)return false
   const {mode,id,position}=target,c=library.find(x=>x.id===id)
   if($('modal').open)$('modal').close()
   if(mode==='play'&&c&&position<(c.total??c.lessons.length))showLesson(c.ci,position)
   else if(mode==='trail'&&c)trail(c)
   else if(mode==='blitz'){trail();games.menu();history.replaceState(history.state,'','#blitz')}
   else if(mode==='arcade')classic()
   else if(mode==='library')home()
   else if(mode==='projects'||mode==='island')voyage.show(mode==='projects'?'studio':'bay')
   else trail()
   return true
  }
  window.addEventListener('hashchange',follow)
  $('scratch134').onclick=()=>sandbox(open,library[v.notes.active26-1]||library[0])
  if(follow())return
  if(starter)activeCourse(v,library,starter)
  if(destination==='courses')return home()
  if(!state.page||state.page==='adventure'){
   trail()
   if(destination && !['brand11','adventure','adventure134'].includes(destination))$(destination)?.click()
  }
  else if(state.page==='world')voyage.show(v.view)
  else if(state.page==='project11')buildRoom(v.notes.projectCourse,v.notes.projectStage)
  else if(state.page==='study26')showLesson(v.notes.active26-1,v.notes['recent26_'+(v.notes.active26-1)]-1)
  else if(state.page==='arcade')classic()
  else if(state.page==='lesson'&&courses[state.course])lesson(courses[state.course],state.recent[courses[state.course].id],state.step)
  else home()
 }
 async function autoTest(validate){
  const shot=async index=>{await pause(1200);send('shot',{index});await pause(750)}
  try{
   save.sound=false
   console.log('School resume '+JSON.stringify([state.page,state.course,state.step,state.marks.py0,state.drafts['py0-2']]))
   if(state.marks.py0===7){await shot(5);return}
   await pause(1400);await shot(0);await voyage.nativeTest();home()
   if(!document.querySelector('#library'))throw Error('Academy totals')
   showLesson(104,4)
   if(!$('live27'))throw Error('AI lab')
   console.log('AI course lab ready')
   outline(library[49])
   if(document.querySelectorAll('[data-pos26]').length!==library[49].mainCount)throw Error('DevOps map')
   showLesson(49,0)
   Array.from(document.querySelectorAll('[data-choice26]')).find(b=>b.textContent.includes('sam@bay')).click()
   $('continue26').click()
   if(!$('editor26')?.querySelector('.cm-content'))throw Error('DevOps editor')
   showLesson(99,99)
   if(!$('editor26')?.querySelector('.cm-content'))throw Error('Studio capstone')
   console.log('100 lesson paths and DevOps editor loaded')
   lesson(courses[0],0,0);await shot(1);explainExample(0);await shot(6);$("modal").close()
   await run(1);await shot(2)
   for(const phase of [1,2]){
    lesson(courses[0],0,phase);replace(phase===1?l.trial:l.answer);await run()
    console.log('Study '+phase+' '+$('feedback').textContent)
   }
   await shot(3)
   voyage.show('town')
   if(!$('port20')?.innerText.toLowerCase().includes('beacon lit'))throw Error('Expected the Python beacon to light')
   console.log('Python beacon lit after lesson')
   lesson(courses[5],9,2);replace(l.answer);await run();await shot(4)
   console.log('React project '+$('feedback').textContent)
   lesson(courses[8],10,0);await run(0);await shot(7);dataPanel();await shot(8);$('modal').close()
   lesson(courses[9],13,2);replace(l.answer);await run();console.log('Design project '+$('feedback').textContent);await shot(9)
   lesson(courses[12],8,0);await run(0);await shot(10);program();await shot(11);$('modal').close()
   lesson(courses[18],1,0);explorer(open,l,index,icon,false,1);await shot(12);$('modal').close()
   lesson(courses[15],0,0);await run(0);console.log('TS check '+$('feedback').textContent)
   lesson(courses[22],26,2);replace(l.answer);await run();console.log('Data workshop '+$('feedback').textContent);compareCases();await shot(13);$('modal').close()
   lesson(courses[23],0,0);outline(courses[23]);await shot(14);$('modal').close()
   lab17.show('modbus',0)
   for(const [k,n] of [[0,1],[1,0],[2,1]])document.querySelector('[data-part17="'+k+'"][data-val17="'+n+'"]').click()
   $('check17').click()
   console.log('Signal Lab '+$('readout17').textContent+' '+$('status17').textContent)
   await shot(17);$('modal').close()
   lab17.show('modbus',5)
   $('start22').value='300';$('link22').value='0';$('link22').dispatchEvent(new Event('input'))
   $('check17').click()
   if(!$('readout17').textContent.includes('68% SOC')||!$('status17').textContent.includes('verified'))throw Error('Rack BMS decode')
   console.log('Microgrid BMS '+$('readout17').textContent)
   await shot(26);$('modal').close()
   practice16.begin('java',0)
   document.querySelector('[data-choice16="1"]').click()
   document.querySelector('[data-wallet16="write"]').click()
   console.log('Code practice '+$('result16').textContent+' '+$('balances16').textContent)
   await shot(16);$('modal').close()
   game15()
   $('start15').click()
   for(const k of 'rrruruuullrdrdruru')$('pad15').children['uldr'.indexOf(k)].click()
   console.log('Level Studio '+$('status15').textContent)
   await shot(15);$('modal').close()
   lesson(courses[18],1,0)
   await validate(s=>console.log('ACADEMY '+s))
  }catch(e){console.error('Academy error '+e+' '+e.stack)}
  finally{send('quit')}
 }
 return {get active(){return active},refresh,start,redraw,autoTest,arcadeVisit(i){nav.commit('arcade/'+i)}}
}
