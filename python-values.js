// Use the same Python spelling in test setup, feedback and exported examples.
export function pythonLiteral(x) {
  if(Array.isArray(x))return "["+x.map(pythonLiteral).join(", ")+"]";
  if(x===null)return "None";
  if(typeof x==="boolean")return x?"True":"False";
  if(typeof x==="object")return "{"+Object.entries(x).map(([k,v])=>JSON.stringify(k)+": "+pythonLiteral(v)).join(", ")+"}";
  return JSON.stringify(x);
}

export function assignment(names, input) {
  return names+" = "+(names.includes(",")?input.map(pythonLiteral).join(", "):pythonLiteral(input));
}
