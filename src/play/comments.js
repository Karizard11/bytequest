export function commentLines(lang,source){
  const [open,close]=/^(HTML|XML)/.test(lang)?["<!--","-->"]:lang==="CSS"?["/*","*/"]:
    [/Python|Ruby|Shell|Git|YAML|Dockerfile|HCL/.test(lang)?"#":/SQL|Lua/.test(lang)?"--":"//",""];
  const lines=source.split("\n");
  const remove=lines.every(line=>!line.trim()||(line.trimStart().startsWith(open)&&line.trimEnd().endsWith(close)));
  return lines.map(line=>{
    if(!line.trim())return line;
    const indent=line.match(/^\s*/)[0],body=line.slice(indent.length);
    if(!remove)return indent+open+" "+body+(close?" "+close:"");
    const end=close?body.lastIndexOf(close):body.length;
    const text=body.slice(open.length,end).replace(/^ /,"");
    return indent+(close?text.replace(/ $/,""):text);
  }).join("\n");
}
export function toggleLines(view,lang){
  const {doc,selection}=view.state,{from,to}=selection.main;
  const start=doc.lineAt(from).from,end=doc.lineAt(Math.max(from,to-1)).to;
  view.dispatch({changes:{from:start,to:end,insert:commentLines(lang,doc.sliceString(start,end))},userEvent:"input.comment"});
  return true;
}
