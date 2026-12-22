// All panels implement the same clamp on known integer inputs.
// The visual model is independent of any compiler on the player's device.
const styles={
 py:['Python','def clamp(x):\n    return max(0, min(x, 100))','min selects the smaller value. max then sets a floor of zero. The indentation puts return inside the function.','Good for experimenting with data. Check incoming types at runtime.'],
 js:['JavaScript','function clamp(x) {\n  return Math.max(0, Math.min(x, 100));\n}','Math provides numeric functions. Work from the inner parentheses outwards.','Works directly in a dashboard. Validate text from a form before calling this function.'],
 cs:['C#','static int Clamp(int x) {\n    return Math.Clamp(x, 0, 100);\n}','The first int is the result type. The second describes the input. Math.Clamp takes the value, lower bound and upper bound in that order.','A typed .NET API makes a desktop tool easy to check. The full .NET library is larger than our practice interpreter.'],
 java:['Java','static int clamp(int x) {\n    return Math.max(0, Math.min(x, 100));\n}','This method belongs inside a class. static lets you use it without making an object. int means it accepts a whole number.','Useful in a service with a shared data model. A Java runtime is needed on the host.'],
 cpp:['C++','#include <algorithm>\nint clamp(int x) {\n    return std::clamp(x, 0, 100);\n}','The algorithm header provides std::clamp in C++17. Return by value so the caller gets its own integer.','Suited to native controllers with tight resource budgets. You manage the build and target hardware.'],
 rust:['Rust','fn clamp(x: i32) -> i32 {\n    x.clamp(0, 100)\n}','i32 is a signed whole number. The last expression without a semicolon supplies the return value.','Strong compile-time checks suit reliable device software. Types and ownership require deliberate design.'],
 go:['Go','func clamp(x int) int {\n    return max(0, min(x, 100))\n}','Go puts types after parameter names. The built-in min and max here require Go 1.21 or newer.','Useful in a network collector. Keep shared updates coordinated when readings arrive concurrently.'],
 ts:['TypeScript','function clamp(x: number): number {\n  return Math.max(0, Math.min(x, 100));\n}','The annotations tell the type checker what comes in and goes out. The number type can also hold fractions.','Good for typed web dashboards. Type annotations disappear when converted to JavaScript, so validate external data.'],
 lua:['Lua','local function clamp(x)\n  return math.max(0, math.min(x, 100))\nend','The math table contains both functions. end closes the function body.','Small embedded scripts are a good fit. The host chooses which libraries are available.'],
 ruby:['Ruby','def clamp(x)\n  x.clamp(0, 100)\nend','clamp is an operation on the number. Ruby returns the last expression automatically.','Concise for business rules. A value of the wrong type can fail when the method is called.'],
 php:['PHP','function clamp(int $x): int {\n  return max(0, min($x, 100));\n}','The dollar sign starts a variable name. The type after the colon describes the result.','Convenient on web servers. Validate incoming request strings before treating them as integers.']
}
const branches={
 py:['science','ml','solar','objpy','blender','pi','data','modbus'],js:['front','react','node','jslibs','three','game','objjs'],cs:['objcs','solid','patterns','qa','arch'],cpp:['objcpp','arduino','stm32','ds'],java:['objjava','patterns','systems','algo'],rust:['ds','algo','systems'],go:['systems','containers','sre'],ts:['react','front','node'],lua:['game','algo'],ruby:['oop','qa'],php:['sql','db','back'],html:['css','front'],css:['front','react'],sql:['db','data','back'],react:['ts','qa','front'],node:['back','db','devops'],back:['sql','systems','containers'],solar:['ml','modbus'],modbus:['rs485','pi','netplus']
}
export function routeButtons(c){
 return '<div class="route11">'+(styles[c.id]?'<button class="subtle" id="compare11">Compare languages</button>':'')+
  (branches[c.id]?'<button class="subtle" id="branch11">Related courses</button>':'')+
  (c.mainCount>c.coreCount?'<button class="subtle" id="extra11">Beyond the core · '+(c.mainCount-c.coreCount)+'</button>':'')+'</div>'
}
export function connectRoutes(c,library,open,outline,esc,show){
 const get=id=>document.getElementById(id)
 const back=()=>{get('back11').onclick=()=>outline(c)}
 if(get('extra11'))get('extra11').onclick=()=>show(c.ci,c.coreCount)
 if(get('branch11'))get('branch11').onclick=()=>{
   const targets=branches[c.id].map(id=>library.find(t=>t.id===id))
   open('<div class="overline">'+esc(c.name)+' · Next steps</div><h2>What do you want to build?</h2><p>Choose a related course. Each has its own prerequisites and may use a different language. Your current progress stays saved.</p><button class="link" id="back11">← Course outline</button>'+targets.map(t=>'<button class="option branch11" data-branch="'+t.ci+'"><b>'+esc(t.name)+'</b><span>'+esc(t.desc)+'</span><small>'+esc(t.prior)+'</small></button>').join(''))
   back()
   document.querySelectorAll('[data-branch]').forEach(b=>b.onclick=()=>outline(library[+b.dataset.branch]))
 }
 if(!get('compare11'))return
 get('compare11').onclick=()=>{
   const select=(id)=>Object.entries(styles).map(([k,[label]])=>'<option value="'+k+'" '+(id===k?'selected':'')+'>'+label+'</option>').join('')
   open('<div class="overline">Language comparison · Battery display</div><h2>Keep the gauge between 0 and 100</h2><p>A function is a named set of instructions. Here it takes one reading called x and returns a safe display value. Clamping limits the display. Keep the original reading for diagnostics.</p><button class="link" id="back11">← Course outline</button><section id="lab11"><div class="meter11"><label>Sensor input <output></output><input aria-label="Sensor input" type="range" min="-20" max="120" value="112"></label><progress max="100"></progress><strong aria-live="polite"></strong></div><div class="pairs11">'+[c.id,c.id==='py'?'cs':'py'].map((id,i)=>'<article><bq-picker aria-label="Language '+(i+1)+'">'+select(id)+'</bq-picker><pre></pre><p></p><small></small></article>').join('')+'</div><p>Visual model · These examples show equivalent logic. No compiler runs in this view.</p><button id="meterStart" class="primary">Build a gauge in '+esc(c.name)+'</button></section>')
   back()
   const root=get('lab11'),input=root.querySelector('input')
   get('meterStart').onclick=()=>show(c.ci,c.lessons.find(r=>r.studio?.id==='meter').p)
   input.oninput=()=>{
    const x=Number(input.value),y=Math.max(0,Math.min(100,x))
    root.querySelector('output').textContent=x+'%'
    root.querySelector('progress').value=y
    root.querySelector('strong').textContent='Display '+y+'% · '+(x>100?'Above the ceiling':x<0?'Below the floor':'Within range')
   }
   input.oninput()
   root.querySelectorAll('article').forEach(el=>{
    const select=el.querySelector('bq-picker')
    select.onchange=()=>{
     const [,code,explain,use]=styles[select.value]
     el.querySelector('pre').textContent=code
     el.querySelector('p').textContent=explain
     el.querySelector('small').textContent=use
    }
    select.onchange()
   })
 }
}

