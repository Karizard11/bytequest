export const names=['Harbor','Commerce','Data centre','Solar farm','Research lab','Robotics','Design studio','Operations']
export const symbols=['ship','store','database','sun','brain-circuit','cog','box','cloud']
export const roles=['Guide passengers home','Build the ticket office','Manage a manifest','Power the ferries','Forecast the next rush','Move cargo safely','Model a new dock','Operate a reliable service']
export const tree=[[0,16,17,18,31],[2,3,4,5,15,30,40],[8,9,6,7],[0,22,25,27],[22,25,26,18],[12,13,14,34,35,36,42,43,44,45],[1,28,29,38,39,41],[37,1,6,7,10,11,19,20,21,23,24,32,33,46,47,48]]
export const impacts=['Ferries run across the bay.','The ticket counter uses live arrival data.','The manifest counts confirmed bookings.','The farm supplies power to the boat.','The lab predicts the next group.','Cargo handling capacity is online.','A new solar canopy shelters the dock.','The control tower schedules departures.']
const fn=(lang,expr,start,answer,examples)=>({lang,start,answer,test:{expr,rows:examples.map(([xs,want])=>[xs,want])}})
export const bosses=[
 {name:'The last ferry',tool:'Python',goal:'Count the empty seats, debug an exact fit, then send a boarding decision to the gate. Clear all five stops to launch the ferry service.'},
 {name:'Live ticket office',tool:'React',goal:'Build App with a button labeled Board and a paragraph showing the available count. Read the supplied free value. Each click reduces the count by one. Disable the button at zero.',tip:'Use useState(free) to remember availability. Derive disabled from the remaining count. During a shift the board receives live capacity.',lang:'React',view:true,prefix:'const free = 2;\n',
 start:'function App() {\n  const [left, setLeft] = useState(free);\n  return <><p>{left}</p><button>Board</button></>;\n}',
 answer:'function App() {\n  const [left, setLeft] = useState(free);\n  return <><p>{left}</p><button disabled={left === 0} onClick={() => setLeft(n => n-1)}>Board</button></>;\n}',test:{check:'text("p")==="2" && text("button")==="Board" && !$("button").disabled && click("button") && text("p")==="1" && !$("button").disabled && click("button") && text("p")==="0" && $("button").disabled'}},
 {name:'Manifest audit',tool:'SQLite',goal:'The table booking(party, status) holds group sizes. Return one value, the total number of passengers with status confirmed. An empty boat must return 0.',tip:'Filter with WHERE first. SUM adds group sizes. COALESCE can turn a missing sum into zero.',lang:'SQL',start:"SELECT COUNT(*) FROM booking;",answer:"SELECT COALESCE(SUM(party),0) FROM booking WHERE status='confirmed';",
 cases:[[[[3,'confirmed'],[2,'cancelled'],[1,'confirmed']],4],[[[2,'cancelled']],0],[[[5,'confirmed']],5],[[],0]]},
 {name:'Capture the sunlight',tool:'Python · pvlib',goal:'Return modeled DC watts from solar(g) for a 400 W panel at 25°C and a temperature coefficient of −0.004. The incoming effective irradiance g is measured in W/m². Use pvlib’s PVWatts model.',tip:'The function pv.pvsystem.pvwatts_dc receives irradiance, cell temperature, rated watts and temperature coefficient in that order. At reference temperature, half the reference irradiance gives half the rated power. This exercise ignores system losses.',
 science:'solar',...fn('Python','solar','import pvlib as pv\n\ndef solar(g):\n    return 0','import pvlib as pv\n\ndef solar(g):\n    return float(pv.pvsystem.pvwatts_dc(g, 25, 400, -0.004))',[[[0],0],[[500],200],[[1000],400],[[725],290]])},
 {name:'Rush hour',tool:'Python · scikit-learn',goal:'Fit a straight line to successive hourly counts, then predict the next count. Return the nearest integer. Never return fewer than one traveler.',tip:'Give LinearRegression one feature column with times 0, 1, … and use counts as the target. For three readings the next time is 3. Predict on a two-dimensional array. This is a teaching baseline on short sequences.',
 science:'ml',...fn('Python','forecast','from sklearn.linear_model import LinearRegression\n\ndef forecast(counts):\n    return counts[-1]','from sklearn.linear_model import LinearRegression\n\ndef forecast(counts):\n    times = [[i] for i in range(len(counts))]\n    model = LinearRegression().fit(times, counts)\n    value = model.predict([[len(counts)]])[0]\n    return max(1, round(float(value)))',[[[[1,2,3]],4],[[[4,3,2]],1],[[[2,4,6,8]],10],[[[2,2,5]],6],[[[1,1,1]],1]])},
 {name:'Cargo lift',tool:'C++ · classroom subset',goal:'The loading robot has n energy units. Moving one crate costs three. Return the number of whole crates it can move, stopping when fewer than three units remain.',tip:'Try keeping two values, one for energy remaining and one for completed lifts. Check the exact limit before deducting. The input is never negative.',
 ...fn('C++','crates','int crates(int n) {\n  return 0;\n}','int crates(int n) {\n  int count = 0;\n  while (n >= 3) {\n    n -= 3;\n    count++;\n  }\n  return count;\n}',[0,1,2,3,4,6,9,13,21].map(n=>[[n],Math.floor(n/3)]))},
 {name:'Pier canopy',tool:'Three.js',goal:'Create a canopy using one box with side length 1. Scale it to width 6, height 0.25 and depth 2, centered at (0, 3, 0). Give the canopy the supplied turquoise material and add it to scene.',tip:'Create a THREE.Mesh using THREE.BoxGeometry and the supplied material. Position and scale use X, Y, Z. The Y axis points upward.',
 lang:'JavaScript',model:true,view:true,
 start:'const scene = new THREE.Scene();\nconst paint = new THREE.MeshStandardMaterial({color:0x37d7ba});\n',
 answer:'const scene = new THREE.Scene();\nconst paint = new THREE.MeshStandardMaterial({color:0x37d7ba});\nconst roof = new THREE.Mesh(new THREE.BoxGeometry(1,1,1), paint);\nroof.position.set(0,3,0);\nroof.scale.set(6,0.25,2);\nscene.add(roof);',
 test:{model:[['box',1,2,24,0.18,0,3,0,6,.25,2,0,0,0x37d7ba]]}},
 {name:'Dispatch control',tool:'JavaScript',goal:'Write dispatch(fits, watts). Return "wait" when a group does not fit. If it fits but power is below 160 W, return "charge". Otherwise return "sail".',tip:'Guard the seat limit before looking at power. Test both 159 and 160. This is a simplified rule for the game.',
 ...fn('JavaScript','dispatch','function dispatch(fits, watts) {\n  return "wait";\n}','function dispatch(fits, watts) {\n  if (!fits) return "wait";\n  if (watts < 160) return "charge";\n  return "sail";\n}',[[[false,400],'wait'],[[true,159],'charge'],[[true,160],'sail'],[[false,0],'wait'],[[true,245],'sail']])}
]
export const schema=rows=>'CREATE TABLE booking(party INTEGER, status TEXT);\n'+rows.map(([n,s])=>"INSERT INTO booking VALUES ("+Number(n)+",'"+(s==='confirmed'?'confirmed':'cancelled')+"');").join('\n')+'\n'
export const checkCode=(src,lang)=>{
 const lines=src.split('\n'),issues=[]
 const live=lines.filter(l=>l.trim()&&!/^\s*(#|\/\/|--)/.test(l)),trim=live.map(l=>l.trim())
 const weak=src.match(/(?:\b(?:var|let|const|int|double)\s+|^\s*)(foo|bar|tmp|temp1|[a-z])\s*=(?!=)/m)
 if(weak)issues.push('Naming · Could “'+weak[1]+'” describe its role or unit? Short names can work for a local index.')
 const repeated=trim.find((s,i)=>s.length>=14&&trim.indexOf(s)!==i)
 if(repeated)issues.push('Duplication · “'+repeated.slice(0,65)+'” occurs more than once. Would a helper or loop clarify the shared behavior?')
 const long=lines.findIndex(l=>l.length>100)
 if(long>=0)issues.push('Readability · Line '+(long+1)+' exceeds 100 characters. Consider giving an intermediate result a name.')
 if(/==\s*(true|false|True|False)\b/.test(src))issues.push('Conditions · When a value is already Boolean, consider using the value directly.')
 if(/(while|for)\b[^{}]*\{[^{}]*(while|for)\b|\bfor\b[^\n]*:\n\s+for\b/.test(src))issues.push('Efficiency · Nested loops can multiply the work. Could a set or a lookup table help?')
 const code=live.join('\n')
 if(['Java','C#'].includes(lang)&&/\bpublic\s+(?:int|double|String|bool|boolean)\s+\w+\s*[;=]/.test(code))issues.push('Encapsulation · A public field can be changed without calling a method. If the value has rules, make the field private and provide a checked operation.')
 if(lang==='Java'&&/(?:==|!=)\s*"|"\s*(?:==|!=)/.test(code))issues.push('Text · Compare String contents with equals. An identity comparison may work for a literal and fail for text built at runtime.')
 if(lang==='Python'&&/def\s+\w+\s*\([^)]*=\s*(?:\[\s*\]|\{\s*\})/.test(code))issues.push('Shared state · A mutable default is created once. Try calling the function twice with no collection supplied.')
 if(lang==='JavaScript'&&/[^=!<>]==[^=]/.test(code))issues.push('Types · Loose equality can convert one side. Would a numeric string and a number mean the same thing here? If not, prefer ===.')
 if(lang==='TypeScript'&&/\bas (?:number|string|boolean)\b/.test(code))issues.push('Input checks · A type assertion will not convert the value. Try a runtime type guard for data from outside your program.')
 if(lang==='SQL'&&/(?:=|<>)\s*null\b/i.test(code))issues.push('Missing data · An ordinary comparison with NULL will not pick out missing rows. Use IS NULL or IS NOT NULL.')
 if(lang==='React'&&/key=\{\s*(i|index)\s*\}/.test(code))issues.push('Identity · If this list can change order, use a stable ID for each key. Try moving a row after typing into it.')
 if(!issues.length)issues.push('No repeated long statements, oversize lines or unclear temporary assignments found by the quick checks. Read your code aloud and try another input.')
 issues.push(lang==='SQL'?'Testing · Check an empty table and duplicate names. Compare counts before and after each join.':lang==='React'||lang==='HTML'?'Testing · Use Tab to move between controls. Can you recover from an empty submission without losing data?':'Testing · Try zero, the exact boundary and one beyond it. Give the expected result before running the code.')
 return issues
}

