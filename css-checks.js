// Both stylesheets run against the same document, viewport, fonts and base rules.
// No selector or declaration spelling is required of the learner.
export const cssBase=`
body{margin:16px;font:1rem/1.5 system-ui,sans-serif;background:#f3f6fc;color:#203452}
:where(h1,h2,p){margin:0}
:where(button,input,select){font:inherit;color:inherit}
:where(button,select){background:white;padding:6px 10px;border:1px solid #91a6bd;border-radius:6px}
:where(.board > *,.row > *,.filters > *){background:#dae8ff;border-radius:6px;padding:8px}
:where(.card,.notice,.panel,.ticket,.toolbar){background:white}
:where(.badge){background:#ffdc85;color:#412d00}
`;
export function cssDocument(fixture,file){
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ByteQuest CSS workshop</title><style>'+cssBase+'</style><link rel="stylesheet" href="'+file+'"></head><body>'+fixture+'</body></html>';
}

function measure(el,key){
  const rect=el.getBoundingClientRect();
  if(key==="defines-ink")return getComputedStyle(el).getPropertyValue("--ink").trim() ? "defined" : "missing --ink";
  if(key==="outer-width")return Math.round(rect.width*10)/10+"px";
  if(key==="outer-height")return Math.round(rect.height*10)/10+"px";
  if(key==="fits")return el.scrollWidth<=el.clientWidth+1 && el.scrollHeight<=el.clientHeight+1 ? "fits" : "overflows";
  if(key==="columns" || key==="rows"){
    const axis=key==="columns"?"left":"top";
    return String(new Set([...el.children].map(x=>Math.round(x.getBoundingClientRect()[axis]))).size);
  }
  return getComputedStyle(el).getPropertyValue(key).trim().replace(/^flow-end$/,"flex-end");
}
function states(style,css,checks){
  const values=[];
  function capture(prefix,filter){
    for(const [selector,properties,when] of checks){
      if(when!==filter)continue;
      const matches=[...document.querySelectorAll(selector)];
      if(!matches.length)throw Error("Missing CSS fixture "+selector);
      for(const key of properties.split(" ")){
        const entries=matches.map(el=>measure(el,key));
        const value=entries.every(x=>x===entries[0]) ? entries[0] : entries.join(" / ");
        values.push({selector,key:prefix+key,value});
      }
    }
  }
  style.textContent=css;
  capture("");
  // Simulate user preferences without changing the device or stealing keyboard focus.
  if(checks.some(c=>c[2]==="theme")){
    document.body.style.setProperty("--ink","rebeccapurple","important");
    capture("Changed --ink · ","theme");
    document.body.style.removeProperty("--ink");
  }
  if(checks.some(c=>c[2]==="filter")){
    const menu=document.querySelector("select");
    menu.selectedIndex=1;
    capture("Ferries · ","filter");
    menu.selectedIndex=0;
  }
  if(checks.some(c=>c[2]==="large")){
    document.documentElement.style.setProperty("font-size","32px","important");
    capture("200% · ","large");
    document.documentElement.style.removeProperty("font-size");
  }
  if(checks.some(c=>c[2]==="focus")){
    const active=document.querySelector("[data-action]");
    active.classList.add("bqFocus");
    alterRules(style.sheet.cssRules,rule=>{
      if(rule.selectorText)rule.selectorText=rule.selectorText.replace(/:focus(?:-visible)?\b/g,".bqFocus");
    });
    capture("Focus · ","focus");
    active.classList.remove("bqFocus");
    style.textContent="";
    style.textContent=css;
  }
  for(const preference of ["reduce","no-preference"]){
    if(!checks.some(c=>c[2]===preference))continue;
    // Start from the unmodified sheet for each condition. Reassigning the
    // same source after a CSSOM mutation can retain the prior media rule.
    style.textContent=css.replace(/\(\s*prefers-reduced-motion\s*(?::\s*(reduce|no-preference)\s*)?\)/gi,
      (_,value)=>(value||"reduce").toLowerCase()===preference?"(min-width:0px)":"(max-width:0px)");
    capture(preference+" · ",preference);
    style.textContent=css;
  }
  return values;
}
function alterRules(rules,fn){
  for(const rule of rules){
    fn(rule);
    if(rule.cssRules)alterRules(rule.cssRules,fn);
  }
}
function equivalent(a,b){
  if(a===b)return true;
  // Let browser subpixel rounding vary without accepting changed track counts.
  const px=/^-?[\d.]+px$/;
  return px.test(a)&&px.test(b)&&Math.abs(parseFloat(a)-parseFloat(b))<0.1;
}
export function inspectCss(style,code,{target,checks,preview,practice}){
  document.head.querySelector("style").textContent=cssBase;
  const freeze=document.createElement("style");
  freeze.textContent="*{animation-name:none!important}";
  document.head.append(freeze);
  const expected=states(style,target,checks);
  const actual=preview ? expected : states(style,code,checks);
  const rows=expected.map(({selector,key,value},i)=>({
    selector,key,target:value,actual:actual[i].value,pass:equivalent(actual[i].value,value)
  }));
  freeze.remove();
  const show=targetMode=>{style.textContent=targetMode?target:code};
  show(preview);
  window.addEventListener("message",e=>{
    if(e.source!==parent || typeof e.data?.cssTarget!=="boolean")return;
    if(e.data.large)document.documentElement.style.setProperty("font-size","32px","important");
    else document.documentElement.style.removeProperty("font-size");
    show(e.data.cssTarget);
  });
  const failed=rows.find(row=>!row.pass);
  const error=failed&&!practice ? failed.selector+" · "+failed.key+" is "+(failed.actual||"unset")+". Aim for "+(failed.target||"unset")+"." : "";
  parent.postMessage({error,rows,width:innerWidth},"*");
}
