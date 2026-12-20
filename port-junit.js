import {groups,lab} from "./series-lab"
// Each mutation changes one observable input. The tests must first accept
// the unmodified implementation and then fail on every specified regression.
const topics=[
 ["JUnit discovers @Test methods even if their names do not begin with test. Use a void method without parameters.","fare","return n*3;",[0,1,3,7],n=>3*n],
 ["Name the behavior rather than the implementation. The API reports remaining places, not the quantity booked.","left","return 8-n;",[1,2,5,8],n=>8-n],
 ["An empty group has no charge. Every positive group pays a service fee exactly once.","charge","return n==0?0:n*2+1;",[0,1,3,8],n=>n===0?0:n*2+1],
 ["A single off-by-one error can admit an invalid party. Test both boundaries and their nearest neighbors.","fits","return n>0 && n<=8 ? 1 : 0;",[0,1,8,9],n=>+(n>0&&n<=8)],
 ["Verify the type of failure with assertThrows. Pass the call inside a lambda so JUnit can observe the throw.","reserve",'if(n<1||n>8)throw new IllegalArgumentException("party"); return 8-n;',[-1,0,9,10],n=>n<1||n>8?null:8-n],
 ["Use @ParameterizedTest and @CsvSource to run the same assertion with a separate expected integer for each input.","price","return n>=4?n+4:n*2;",[1,3,4,6],n=>n>=4?n+4:n*2],
 ["JUnit creates a fresh instance per test. Use @BeforeEach to give each case a new Gate instead of relying on execution order.","book","remaining-=n; return remaining;",[0,1,5,8],n=>8-n],
 ["Separate checks for linked outcomes make it easier to locate a regression. Group accepted counts at an upper boundary of eight.","capped","return Math.min(n,8);",[1,7,8,10],n=>Math.min(n,8)],
 ["Supply time with an IntSupplier. A lambda test double makes before, at and after closing reproducible without waiting.","waitAt","return Math.max(0,18-n);",[9,17,18,21],n=>Math.max(0,18-n)],
 ["Cover both successful returns and invalid input. Keep expected values independent of the implementation under test.","seats",'if(n<0||n>8)throw new IllegalArgumentException("count"); return 8-n;',[-1,0,8,9],n=>n<0||n>8?null:8-n]
]
const prefix=j=>j===6?"Gate gate;\n@BeforeEach void setup(){ gate = new Gate(); }\n":""
function source(j,bad){
 const [,name,body]=topics[j]
 const arg=j===8?"java.util.function.IntSupplier clock":"int n"
 return "class Gate {\n"+(j===6?"    int remaining=8;\n":"")+"    "+(j===6?"":"static ")+"int "+name+"("+arg+"){\n        "+(j===8?"int n=clock.getAsInt();\n        ":"")+(bad==null?"":"if(n=="+bad+")return 999;\n        ")+body+"\n    }\n}"
}
function call(j,n){return (j===6?"gate":"Gate")+"."+topics[j][1]+"("+(j===8?"() -> ":"")+n+")"}
function program(j,values){
 if(j===5)return '@ParameterizedTest\n@CsvSource({'+values.map(n=>'"'+n+', '+topics[j][4](n)+'"').join(", ")+'})\nvoid fares(int n,int want){ assertEquals(want, Gate.price(n)); }'
 return prefix(j)+values.map(n=>{
  const want=topics[j][4](n)
  const assertion=want===null?"assertThrows(IllegalArgumentException.class, () -> "+call(j,n)+");":"assertEquals("+want+", "+call(j,n)+");"
  return "@Test void "+topics[j][1]+(n<0?"Below"+(-n):"At"+n)+"(){\n    "+assertion+"\n}"
 }).join("\n")
}
export function checkJUnit(code,suite){
 const {j,targets}=suite
 const [,name,,,output]=topics[j],names=new Set(),observed=[]
 const add=(n,y)=>observed.push([Number(n),y===null?null:Number(y)])
 try{
  let text=code.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g,"").trim()
  if(j===6){
   const hook=/^Gate\s+gate\s*;\s*@BeforeEach\s+void\s+\w+\s*\(\s*\)\s*\{\s*gate\s*=\s*new\s+Gate\s*\(\s*\)\s*;\s*\}/
   if(!hook.test(text))throw Error("Declare Gate gate and initialize it in @BeforeEach before your tests.")
   text=text.replace(hook,"").trim()
  }
  if(j===5){
   const m=text.match(/^@ParameterizedTest\s*@CsvSource\s*\(\s*\{([^}]*)\}\s*\)\s*void\s+[A-Za-z_]\w*\s*\(\s*int\s+(\w+)\s*,\s*int\s+(\w+)\s*\)\s*\{\s*assertEquals\s*\(\s*(\w+)\s*,\s*Gate\.price\s*\(\s*(\w+)\s*\)\s*\)\s*;\s*\}$/)
   if(!m||m[2]!==m[5]||m[3]!==m[4]||m[2]===m[3])throw Error('Use @CsvSource({"n, want", ...}) and assertEquals with the two int parameters.')
   for(const row of m[1].split(/"\s*,\s*"/)){
    const pair=row.replace(/"/g,"").trim().match(/^(-?\d+)\s*,\s*(-?\d+)$/)
    if(!pair)throw Error("Use two integers per parameter row.")
    add(pair[1],pair[2])
   }
  }else while(text.length){
   const method=text.match(/^@Test\s+(?:public\s+)?void\s+([A-Za-z_]\w*)\s*\(\s*\)\s*\{([^{}]*)\}/)
   if(!method||names.has(method[1]))throw Error("Use a unique @Test void method name and one assertion per method.")
   names.add(method[1])
   const stmt=method[2].replace(/\s+/g,"")
   const check=stmt.match(/^assertEquals\((-?\d+),(.+)\);$/)
   const failure=stmt.match(/^assertThrows\(IllegalArgumentException\.class,\(\)->(.+)\);$/)
   const expr=check?.[2]||failure?.[1]||""
   const n=expr.match(/(-?\d+)\)$/)?.[1]
   if(n==null||expr!==call(j,n).replace(/\s+/g,""))throw Error("Check the assertion and the call to "+name+". Use a literal integer input.")
   add(n,check?check[1]:null)
   text=text.slice(method[0].length).trim()
  }
  if(!observed.length)throw Error("Write a test that exercises Gate.")
  for(const [n,y] of observed)if(output(n)!==y)throw Error("The correct implementation fails for input "+n+". Recheck its expected outcome.")
  for(const n of targets)if(!observed.some(([input])=>input===n))throw Error("A changed implementation still passes at input "+n+". Add a test for that boundary.")
  return {output:"Correct implementation passed. Your tests caught "+targets.length+" regressions."}
 }catch(e){return {error:e.message}}
}
export function junitLab(c,j,k,relay=false){
 const [idea,name,,values,result]=topics[j]
 const targets=groups[k].map(i=>values[i])
 if(relay)targets.push([2,7,2,7,1,2,7,9,0,7][j])
 const labels=targets.map(n=>call(j,n)+" → "+(result(n)??"IllegalArgumentException"))
 const hint=j===5?"Write one @ParameterizedTest with @CsvSource and two int parameters.":(j===6?"Declare Gate gate and initialize it in @BeforeEach. ":"")+"Write a distinct @Test void method per input. Use one assertEquals or assertThrows per method, with literal values."
 const goal="JUnit 5 · The browser checks a subset of assertions. Build on your computer for test discovery and execution. Supply only members inside GateTest. The imports and this implementation are provided.\n"+source(j)+"\n"+hint+"\n"+labels.join("\n")
 const input=[0,1,2,3,4,7,8,9,10,11,12][k]
 const probes=j===3&&k>=3&&k<9?[[0,1],[1,8],[8,9],[0,9],[-1,0,1],[1,2,8]][k-3]:[input]
 const calls=probes.map(n=>call(j,n)).join(" + ")
 const probe=probes.length===1?result(input):probes.reduce((sum,n)=>sum+result(n),0)
 const worked=values.find(n=>!probes.includes(n)&&!targets.includes(n))??values.find(n=>!probes.includes(n))
 const exampleInput=worked??5
 const shown=result(exampleInput)
 const trace="Start with a fresh Gate. "+call(j,exampleInput)+(shown==null?" throws IllegalArgumentException. The test must observe the exception.":" produces "+shown+". Compare the expected value on the left of assertEquals with the call on the right.")
 const exercise=lab(c,j,k,{lang:"Java",ext:"java",idea,goal,answer:program(j,targets),start:k>=8?"":targets.length>1?program(j,targets.slice(0,-1)):"// Add a named test here.",
  title:"Test "+name+" with "+targets.join(", "),trace,sample:source(j)+"\n\n// Inside GateTest\n"+program(j,[exampleInput]),
  forecast:[source(j)+"\nWith a fresh fixture, what is the result of "+calls+"? For an exception give the class name.",probe??"IllegalArgumentException",idea],
  edge:["Which outcome should a fresh "+call(j,5)+" check?",String(result(5)??"IllegalArgumentException"),"NullPointerException","999"],spec:{junit:{j,targets},workshopId:c.id}})
 if(relay)exercise.task.reviewCase=[call(j,targets.at(-1)),result(targets.at(-1))]
 return exercise
}
export const junitImports="import org.junit.jupiter.api.*;\nimport org.junit.jupiter.params.ParameterizedTest;\nimport org.junit.jupiter.params.provider.CsvSource;\nimport static org.junit.jupiter.api.Assertions.*;\n"
export function versions({j,targets}){return [source(j),...targets.map(n=>source(j,n))]}

export function assertionRecall(j){
 const result=topics[j][4],n=j===7?17:5
 const expected=result(n),sample=expected===null?999:expected+(j%2)
 return [source(j)+"\nA fresh test compares "+call(j,n)+" with "+sample+". Type pass, fail or throw.",expected===null?"throw":expected===sample?"pass":"fail"]
}
