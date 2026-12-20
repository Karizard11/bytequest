// Each task describes an observable outcome. Solutions are examples for hints
// and export. Only the worker evaluates a submission.
import {javascriptFoundation} from "./javascript-foundations"
import {foundation} from "./python-foundations"
import {previewCases, assignment} from "./python-values"
const py = "Python", js = "JavaScript";
function program(lang, caption, topic, start, answer, spec, why) {
  return { l:{lang}, caption, topic, start, answer, spec, why, application:true };
}
export function crewPlan(question) {
  const lead = "Three people are aboard. A teammate needs to know whether 3 counts people or crates. Choose a name that makes that clear. In Python, = stores a value under a name. Spaces around = help people read it.";
  return {
    mode:"Harbor shift", focus:"A different count", lead,
    example:"crates_on_deck = 8\nprint(crates_on_deck + 1)",
    meaning:"The + sign adds two numbers. The name tells us what the 8 counts. Taking on one crate gives 9. Changing the starting value changes the result without rewriting the calculation.",
    tasks:[
      question("The boat carries both people and crates. Which name makes it easiest to spot how many people are aboard?",
        "people_aboard = 3",["x = 3","cargo_weight = 3"],
        "All three store 3. The name helps the next person tell which value to use. Many other names would work."),
      program(py,"Record the crew size",
        "Three crew members are aboard. Create a variable and store the whole number 3. Choose your own name. You can write the number or calculate it.",
        "", "crew_count = 3",{crewAssignment:true},
        "Put a name on the left of = and the number on the right. For example, crates = 8 records eight crates."),
      crewArrival("crew_count")
    ]
  };
}
export function crewArrival(name) {
  // A saved name is data, never an expression to inject into a program.
  if(name==="print" || !/^[a-zA-Z_]\w*$/.test(name || "")) name="crew_count";
  return {...program(py,"Two more people board",
    "The game sets "+name+" before each run. Print the new total after two people board. Leave the starting value to the game.",
    "print(___)", "print("+name+" + 2)", {crewInput:name},
    "Use "+name+" inside print(). Adding 2 to the starting count works even when a different crew arrives."),
    target:"Starting count → total\n3 → 5     0 → 2     7 → 9"};
}

// The editor supplies the function signature. The learner can change parameter
// names or replace the entire implementation. A call site fixes the public API.
function fn(lang, caption, args, body, rows, why, extra={}) {
  const signature="solve("+args+")";
  const wrap=s=>lang===py?"def "+signature+":\n    "+s.replaceAll("\n","\n    "):
    "function "+signature+" {\n  "+s.replaceAll("\n","\n  ")+"\n}";
  return program(lang,caption,"Complete "+signature+". Keep the function name solve. The checks call it with different inputs.",
    wrap("return ___"),wrap(body),{expr:"solve",rows,...extra},why);
}
const one = (...pairs)=>pairs.map(([x,y])=>[[x],y]);
const python = {
  1:()=>({...program(py,"Fix the greeting","Run the starter code. Python tries to look up a name called Hi. Change the line so it displays the message Hi instead.",
    "print(Hi)",'print("Hi")',{output:"Hi"},"Without quotes, Python looks for a name called Hi. The quotes let it display the greeting even when no such name exists."),
    introduction:"How can Python tell a message from a name? A matching pair of single or double quotes marks the text you want to print."}),
};

function pythonTask(n) {
  const lesson=foundation(n+1);
  if(lesson)return {...lesson.task};
  return python[n]?.();
}

function javascriptTask(n) {
  const lesson=javascriptFoundation(n+1);
  if(lesson)return {...lesson.task};
  const solve=(...a)=>fn(js,...a);
  const ask=(goal,topic,start,answer,probes,why)=>program(js,goal,topic,start,answer,{probes},why);
  switch(n) {
    case 53:return solve("Write a test that accepts exactly four points.","score","return score === 4",one([4,true],[3,false],["4",false],[5,false]),"Test values either side of the target as well as the expected score.");
    case 54:return solve("Return the index of the first true flag or -1 when none are ready.","flags","return flags.findIndex(Boolean)",one([[false,true],1],[[],-1],[[true],0]),"findIndex returns a position. A missing position is -1.");
    case 55:return solve("Return true if all scores are nonnegative, including an empty list.","scores","return scores.every(x => x >= 0)",one([[2,0],true],[[],true],[[2,-1],false]),"An empty array has no counterexample.");
    case 58:return solve("Return true if any player is at least 12.","ages","return ages.some(x => x >= 12)",one([[11,12],true],[[],false],[[9],false]),"some needs at least one match.");
    case 63:return solve("Sum all points. An empty list scores zero.","points","return points.reduce((s,x) => s + x, 0)",one([[2,5],7],[[],0],[[-1,2],1]),"Supplying a zero starting value also handles an empty array.");
    case 64:return solve("Keep the first occurrence of each tag in arrival order.","tags","return [...new Set(tags)]",one([[3,1,3],[3,1]],[[2,2],[2]],[[],[]]),"A Set remembers the insertion order of distinct values.");
    case 65:return solve("Return names in alphabetical order. Leave the input intact.","names","return [...names].sort((a,b) => a.localeCompare(b))",one([["Jo","Ana"],["Ana","Jo"]],[[],[]],[["B","C","A"],["A","B","C"]]),"Copy the array before using sort.",{keepInputs:true});
    case 68:return solve("Return [id, score] pairs by decreasing score, breaking ties by lower id.","rows","return [...rows].sort((a,b) => b[1]-a[1] || a[0]-b[0])",one([[[2,4],[3,5],[1,4]],[[3,5],[1,4],[2,4]]],[[],[]]),"Compare the ids when the score difference is zero.");
    case 73:return solve("Collect the items arrays from each group into one flat list.","groups","return groups.flatMap(g => g.items)",one([[{items:[1]},{items:[2,3]}],[1,2,3]],[[],[]]),"flatMap joins one level of arrays after mapping.");
    case 74:return solve("Return row.count or zero when the property is absent.","row","const {count = 0} = row\nreturn count",one([{count:2},2],[{},0],[{count:null},null]),"A destructuring default applies to undefined. An explicit null survives.");
    case 75:return solve("Copy the row and set ready to true without editing the input.","row","return {...row, ready:true}",one([{id:3},{id:3,ready:true}],[{ready:false},{ready:true}]),"Spread the original fields before overriding one.",{keepInputs:true});
    case 78:return solve("Increase stats.xp by two. Preserve the rest of the record and leave the input unchanged.","p","return {...p, stats:{...p.stats, xp:p.stats.xp+2}}",one([{id:2,stats:{xp:0}},{id:2,stats:{xp:2}}],[{stats:{xp:5,n:1}},{stats:{xp:7,n:1}}]),"Copy each changed layer to avoid sharing the edited object.",{keepInputs:true});
    case 83:return solve("Return [key, value] pairs in property order.","crew","return Object.entries(crew)",one([{id:1,score:2},[["id",1],["score",2]]],[{},[]]),"Object.entries keeps each name beside its value.");
    case 84:case 88:{
      const fallback=n===84?10:1;
      return solve("Return the score or "+fallback+" when it is null. Keep zero.","score","return score ?? "+fallback,one([0,0],[null,fallback],[4,4]),"The nullish operator preserves a valid zero.");
    }
    case 85:return solve("Return the nested profile name or null if missing.","user","return user.profile?.name ?? null",one([{profile:{name:"Jo"}},"Jo"],[{},null],[{profile:null},null]),"Optional chaining stops at a missing profile.");
    case 93:return ask("Keep separate running totals","Return a function from make that adds each new value to its own total and returns the total.",
      "function make() { return ___ }","function make() { let total = 0; return x => total += x }",
      [["a(2)",2,"const a = make(), b = make()"],["a(3)",5],["b(4)",4]],"Each call to make creates a new binding that its returned function can update.");
    case 94:return ask("Clean before ranking","Return the result of cleaning rows first, then ranking the cleaned rows.",
      "function solve(rows,clean,rank) { return ___ }","function solve(rows,clean,rank) { return rank(clean(rows)) }",
      [["solve(3, x=>x+1, x=>x*2)",8],["solve(2, x=>x*3, x=>x-1)",5]],"The inner call supplies the input to the outer call.");
    case 95:return ask("Collect all responses","Return a promise for the list of resolved values in request order.",
      "function solve(tasks) { return ___ }","function solve(tasks) { return Promise.all(tasks) }",
      [["solve([Promise.resolve(3), Promise.resolve(2)])",[3,2]],["solve([])",[]]],"Promise.all groups results in the original input order.");
    case 98:return solve("Return the response only when its id matches the latest request. Otherwise return null.","id, latest, data","return id === latest ? data : null",[[[2,2,"New"],"New"],[[1,2,"Old"],null],[[3,3,0],0]],"An old response must not overwrite newer data.");
  }
}

export function application(ci,p) {
  const t=ci===0?pythonTask(p):ci===1?javascriptTask(p):null;
  if(!t)return;
  if(t.spec.logCases) {
    const {names,rows}=t.spec.logCases;
    t.target=rows.slice(0,t.guide && t.start==="" ? 1 : 3).map(([args,result])=>names.map((name,n)=>name+" = "+JSON.stringify(args[n])).join(", ")+" → "+String(result)).join("\n");
  }
  if(t.spec.loader){
    const [text,args,want]=t.spec.loader.cases[0];
    t.target="Local reply · "+text+(args.length?"\nMinimum · "+args[0]:"")+"\nReturn · "+JSON.stringify(want);
  }
  if(t.spec.flags)t.target="paid = True, ready = True → True\npaid = True, ready = False → False";
  if(ci===0 && t.spec.rows)t.target=previewCases(t);
  if(t.spec.inputPrint) {
    const [name,cases]=t.spec.inputPrint;
    t.target=cases.map(([x,y])=>assignment(name,x)+" → "+(y===""?(t.spec.blankLine?"blank line":"no output"):String(y).replaceAll("\n"," ↵ "))).join("\n");
  }
  return t;
}
