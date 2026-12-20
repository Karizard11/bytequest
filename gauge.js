// Compare one contract across real offline runtimes. Library functions shown
// in Compare languages have equivalent explicit branches in the small VMs.
const expressions={
 py:['Python','def display(x):\n    return max(0, min(x, 100))','def display(x):\n    return x'],
 js:['JavaScript','function display(x) {\n  return Math.max(0, Math.min(x, 100));\n}','function display(x) {\n  return x;\n}'],
 ts:['TypeScript','function display(x: number): number {\n  return Math.max(0, Math.min(x, 100));\n}','function display(x: number): number {\n  return x;\n}'],
 cs:['C#','static int Display(int x) {\n  if (x < 0) return 0;\n  if (x > 100) return 100;\n  return x;\n}','static int Display(int x) {\n  return x;\n}'],
 cpp:['C++','int display(int x) {\n  if (x < 0) return 0;\n  if (x > 100) return 100;\n  return x;\n}','int display(int x) {\n  return x;\n}'],
 java:['Java','static int display(int x) {\n  if (x < 0) return 0;\n  if (x > 100) return 100;\n  return x;\n}','static int display(int x) {\n  return x;\n}']
}
const scripts={
 rust:['Rust','let mut x = 112;','if x < 0 { x = 0; }\nif x > 100 { x = 100; }','println!("{}", x);'],
 go:['Go','x := 112','if x < 0 { x = 0 }\nif x > 100 { x = 100 }','fmt.Println(x)'],
 ruby:['Ruby','x = 112','x = x.clamp(0, 100)','puts x'],
 lua:['Lua','local x = 112','x = math.max(0, math.min(x, 100))','print(x)'],
 php:['PHP','$x = 112;','$x = max(0, min($x, 100));','echo $x;']
}
export function gaugeFor(id){
 const expr=expressions[id],script=scripts[id]
 if(!expr&&!script)return []
 const title='Battery display · commission the gauge'
 return [{id:'meter',title,make(ask){
  const lang=(expr||script)[0]
  const rows=[112,-12,54,0,100,79,81,1,80,101].map(n=>[[n],Math.max(0,Math.min(n,80))])
  const sample=expr?expr[1]:script.slice(1).join('\n')
  const guide={title,idea:'A battery display normally ranges from 0 to 100. Clamping means moving a value outside that range to the nearest end. Keep all readings inside the range unchanged.',
    sample,trace:'For 112 the upper limit wins, so the display reads 100. For 62 neither limit changes the number. For −3 the lower limit gives 0.',
    changes:[['Check the boundary','Input    −1   0   1    99  100  101\nShown     0   0   1    99  100  100','Testing exactly on each end and just beyond it helps catch a misplaced comparison.']]}
  const why='First enforce the floor of 0. Then limit the result to the new ceiling, 80. A value in the middle should pass through.'
  const predict=ask('The replacement battery uses a scale from 0 to 80. A technician sends −2, 46 and 93. Which readings should appear?','0, 46, 80',['−2, 46, 80','0, 46, 93'],why)
  const task={caption:'Build the 0 to 80 display',topic:'Keep the supplied '+(expr?'function name and return the result.':'first line. Print the result. The lab changes the starting number.')+' Limit values below 0 to 0 and above 80 to 80. Keep values in between.',l:{lang},guide,why,application:true}
  if(expr){
    task.start=expr[2]
    task.answer=sample.replaceAll('100','80')
    task.spec={expr:id==='cs'?'Display':'display',rows}
  }else{
    task.start=script[1]+'\n'+script[3]
    task.answer=sample.replaceAll('100','80')
    task.spec={output:'80',swaps:rows.slice(1).map(([[n],out])=>[script[1],script[1].replace('112',String(n)),String(out)])}
  }
  return {mode:'Field project',focus:title,lead:guide.idea,example:sample,meaning:guide.trace,tasks:[{...predict,guide},task]}
 }}]
}
