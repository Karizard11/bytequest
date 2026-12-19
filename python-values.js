// Use the same Python spelling in test setup, feedback and exported examples.
export function pythonLiteral(x) {
  if(Array.isArray(x))return "["+x.map(pythonLiteral).join(", ")+"]";
  if(x===null)return "None";
  if(typeof x==="boolean")return x?"True":"False";
  if(typeof x==="object")return "{"+Object.entries(x).map(([k,v])=>JSON.stringify(k)+": "+pythonLiteral(v)).join(", ")+"}";
  return JSON.stringify(x);
}

// Preserve the language of nested values in the target and in the test call.
export function previewCases(task) {
  const {expr,rows}=task.spec || {};
  const literal=task.l?.lang==="Python" ? pythonLiteral : value=>JSON.stringify(value);
  return rows?.slice(0,3).map(([args,want])=>{
    const call=expr ? expr+"("+args.map(literal).join(", ")+")" : literal(args);
    return call+" → "+literal(want);
  }).join("\n");
}

export function assignment(names, input) {
  return names+" = "+(names.includes(",")?input.map(pythonLiteral).join(", "):pythonLiteral(input));
}
