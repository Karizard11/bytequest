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
    if(task.spec.fileInput)return "File contents · "+literal(args[0])+" → "+literal(want);
    const call=expr ? expr+"("+args.map(literal).join(", ")+")" : literal(args);
    return call+" → "+literal(want);
  }).join("\n");
}

export function assignment(names, input) {
  return names+" = "+(names.includes(",")?input.map(pythonLiteral).join(", "):pythonLiteral(input));
}

// Trial input is data. Use Python literals for replays and standalone ZIP examples.
export function pythonTrial(spec) {
  if(!spec.rows || !spec.expr)return;
  const args=spec.rows[0][0];
  const lines=spec.fileInput ? args[0].split("\n") : args.map(x=>JSON.stringify(x));
  const label=spec.fileInput ? "Edit the file contents here. Each line is a record." :
    "One argument per line in the order shown above. Use double quotes around text and square brackets for lists.";
  function program(src,input=lines) {
    if(spec.fileInput){
      return src+'\n\nimport tempfile, os\nwith tempfile.TemporaryDirectory() as folder:\n'+
        '    path = os.path.join(folder, "records.csv")\n'+
        '    with open(path, "w", encoding="utf-8", newline="") as fixture:\n'+
        '        fixture.write('+pythonLiteral(input.join("\n"))+')\n'+
        '    print('+spec.expr+'(path))\n';
    }
    if(input.length!==args.length)throw Error("Enter "+args.length+" argument(s), one per line.");
    const values=input.map((text,i)=>{
      try {return pythonLiteral(JSON.parse(text));}
      catch {throw Error("Check line "+(i+1)+". Use double quotes around text and commas between list items.");}
    });
    return src+"\n\nprint("+spec.expr+"("+values.join(", ")+"))\n";
  }
  return {lines,label,program};
}
