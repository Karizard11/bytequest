import {parser} from "@lezer/html";

// DOMParser repairs broken markup. Inspect the original tags before grading
// the resulting tree. Fragments and common optional end tags are intentional.
const optional=new Set("html head body p li dt dd rt rp option optgroup colgroup thead tbody tfoot tr td th".split(" "));
export function markupIssue(source){
  let issue="";
  const fail=(node,msg)=>{
    issue="Line "+source.slice(0,node.from).split("\n").length+" · "+msg;
  };
  const name=node=>{const tag=node?.getChild("TagName");return tag && source.slice(tag.from,tag.to).toLowerCase()};
  parser.parse(source).iterate({enter(ref){
    if(issue)return false;
    const node=ref.node;
    if(node.type.isError){
      fail(node,"Check the tag here. Close each quoted value and finish the tag with >.");
    }else if(node.name==="MismatchedCloseTag"){
      fail(node,"This closing tag has no matching opening tag. Check the spelling and nesting.");
    }else if(node.name==="Element"){
      const open=node.firstChild, tag=name(open);
      if(!tag)return;
      const attrs=new Set();
      for(const attr of open.getChildren("Attribute")){
        const value=attr.getChild("AttributeValue");
        if(value?.lastChild?.type.isError)
          return fail(attr,"Close the quoted value in <"+tag+"> before the end of the tag.");
        const key=attr.getChild("AttributeName");
        if(!key)continue;
        const text=source.slice(key.from,key.to).toLowerCase();
        if(attrs.has(text))return fail(attr,"The "+text+" attribute appears twice on <"+tag+">. Keep one value.");
        attrs.add(text);
      }
      if(open.to>0 && source[open.to-1]!==">")
        return fail(open,"Finish the <"+tag+"> tag. Check the quotes around its attributes and the final >.");
      const close=node.getChild("CloseTag");
      if(close && name(close)!==tag)
        return fail(close,"The closing tag should match <"+tag+">. Check which element is still open.");
      if(!close && open.name==="OpenTag" && !optional.has(tag) && !node.getChild("MismatchedCloseTag"))
        fail(open,"Close <"+tag+"> with </"+tag+"> before leaving this part of the page.");
    }
  }});
  return issue;
}

const hidden='[hidden],[inert],[aria-hidden="true" i]';
function visible(el){
  if(el.closest(hidden))return false;
  for(let p=el;p;p=p.parentElement){
    if(p.style.display==="none" || p.style.visibility==="hidden")return false;
  }
  return true;
}
const find=selector=>[...document.body.querySelectorAll(selector)].filter(visible);
const clean=text=>text.replace(/\s+/g," ").trim();
function words(el,omitControls=false){
  const copy=el.cloneNode(true);
  for(const child of copy.querySelectorAll("*")){
    if(!visible(child) || (omitControls && child.matches("input,textarea,select,meter,progress")))child.remove();
  }
  return clean(copy.textContent);
}
function label(el){
  return [...el.labels||[]].filter(visible).map(l=>words(l,true)).filter(Boolean).join(" ");
}
function named(el){
  const ids=el.getAttribute("aria-labelledby")?.trim().split(/\s+/)||[];
  return ids.map(id=>document.getElementById(id)?.textContent.trim()).filter(Boolean).join(" ") ||
    el.getAttribute("aria-label")?.trim() || label(el);
}
function accessibilityIssue(destinations){
  const ids=new Set();
  for(const el of document.querySelectorAll("[id]")){
    if(!el.id || /\s/.test(el.id))return "Give each id a nonempty name without spaces.";
    if(ids.has(el.id))return 'The id "'+el.id+'" is repeated. A link or label needs one clear destination.';
    ids.add(el.id);
  }
  for(const image of find("img")){
    if(!image.hasAttribute("alt") || (image.alt && !image.alt.trim()))
      return 'Add alt text that explains the image. For decoration only, use alt="".';
  }
  for(const field of find("input:not([type=hidden],[type=submit],[type=reset],[type=button],[type=image]),select,textarea,progress,meter")){
    if(!named(field))return "Name the "+(field.name || field.id || field.localName)+" control. Wrap it in a label or match the label’s for to the field’s id.";
    for(const id of field.getAttribute("aria-describedby")?.trim().split(/\s+/)||[]){
      if(!document.getElementById(id)?.textContent.trim())return "The help text reference "+id+" needs a matching id on an explanation.";
    }
  }
  for(const el of find("label[for]"))if(!el.control)return "The label for "+el.htmlFor+" needs a matching control id.";
  for(const el of find("a,button,summary")){
    if(el.localName==="a"){
      const href=destinations.get(el);
      if(href==null)continue;
      if(href.startsWith("#") && href.length>1 && !document.getElementById(href.slice(1)))
        return "The link to "+href+" needs a destination with id "+href.slice(1)+".";
    }
    if(!words(el) && !named(el) && !el.querySelector("img[alt]")?.alt.trim())
      return "Give the "+el.localName+" a name that describes its destination or action.";
  }
  if(find("main").length>1)return "Use one visible main landmark for the page’s primary content.";
  if(find("header main,footer main,nav main,article main,aside main").length)
    return "Move main outside the header, footer, navigation, article or sidebar.";
  if(find("h1").length>1)return "For this page, keep one h1. Use lower heading levels for its sections.";
  let last=0;
  for(const el of find("h1,h2,h3,h4,h5,h6")){
    const level=Number(el.localName[1]);
    if(!words(el))return "Give each heading a visible name.";
    if(last && level>last+1)return "The headings jump from h"+last+" to h"+level+". Use h"+(last+1)+" for the next level.";
    if(level===1 && last)return "Place the page heading before its section headings.";
    last=level;
  }
  const navs=find("nav");
  if(navs.length>1 && (navs.some(x=>!named(x)) || new Set(navs.map(named)).size!==navs.length))
    return "Give each navigation region a distinct name using aria-label or aria-labelledby.";
  return "";
}

function locationName(selector){
  if(selector.includes(","))return "the controls";
  const tag=selector.split(/\s+/).pop();
  const match=tag.match(/^[a-z0-9]+/i);
  const name=tag.match(/\[name=([^\]]+)\]/)?.[1];
  const id=tag.match(/#([\w-]+)/)?.[1];
  const element=match ? "<"+match[0]+">" : "element";
  if(name)return "the "+element+" named "+name;
  if(id)return "the "+element+" for "+id;
  return "the "+element;
}

function checkRule([kind,selector,...args],destinations){
  if(kind==="title")return clean(document.title)===selector ? "" : "Set the tab title to "+selector+" inside head.";
  if(kind==="lang")return document.documentElement.lang.toLowerCase()===selector ? "" : "Set lang on html to "+selector+".";
  if(kind==="relative")return find("a").some(a=>destinations.get(a)===selector && words(a)===args[0]) ? "" :
    "Give the link "+args[0]+" the relative address "+selector+".";
  const matches=find(selector), el=matches[0], [value,tip]=args;
  // Keep the selector in author data. Learners may not have studied CSS yet.
  const part=locationName(selector);
  if(kind==="has")return el ? "" : value;
  if(kind==="count")return matches.length===value ? "" : tip;
  if(kind==="text"){
    const got=matches.map(node=>words(node));
    return JSON.stringify(got)===JSON.stringify(args) ? "" :
      "Check "+part+". Expected "+args.join(" then ")+". Found "+(got.join(" then ")||"no visible text")+".";
  }
  if(kind==="order"){
    const nodes=[selector,...args].map(s=>find(s)[0]);
    return nodes.every((n,i)=>n && (!i || nodes[i-1].compareDocumentPosition(n)&4)) ? "" :
      "Check the reading order. Place "+[selector,...args].map(locationName).join(" before ")+".";
  }
  if(!el)return "Check "+part+". It is missing, hidden or has different attributes.";
  if(kind==="label")return matches.length===1 && label(el)===value ? "" :
    "Connect the visible label "+value+" to "+part+". The control needs to belong to that label.";
  if(kind==="own"){
    const copy=el.cloneNode(true);
    copy.querySelectorAll("ul,ol").forEach(node=>node.remove());
    return matches.length===1 && words(copy)===value ? "" : "Check the parent list item. It should read "+value+".";
  }
  if(kind==="progress")return el.hasAttribute("value") && Number(el.getAttribute("value"))===value && el.max===tip ? "" :
    "Show "+value+" completed steps out of "+tip+" using value and max.";
  if(kind==="suggest"){
    const options=Array.from(el.list?.options||[],o=>o.value);
    return JSON.stringify(options)===JSON.stringify(args) ? "" : "Connect the list to a datalist offering "+args.join(" then ")+".";
  }
  if(kind==="lines")return el.textContent.trim()===value ? "" : "Check the line breaks and spelling inside "+selector+".";
  if(kind==="grid"){
    const rows=[...el.rows].map(row=>[...row.cells].filter(visible).map(cell=>words(cell)));
    return JSON.stringify(rows)===JSON.stringify(args) ? "" : "Read the table one row at a time. Expected "+args.map(row=>row.join(" / ")).join(" then ")+".";
  }
  if(kind==="contrast"){
    const css=getComputedStyle(el);
    const luminance=color=>{
      const match=/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/.exec(color);
      if(!match)return null;
      return match.slice(1).reduce((sum,v,i)=>{
        const n=Number(v)/255;
        return sum+[.2126,.7152,.0722][i]*(n<=.04045?n/12.92:((n+.055)/1.055)**2.4);
      },0);
    };
    const a=luminance(css.color),b=luminance(css.backgroundColor);
    if(a==null||b==null||css.backgroundImage!=="none"||css.opacity!=="1"||!el.style.color)
      return "Set opaque foreground and background colors directly on "+selector+". Try hex or named colors.";
    const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    return ratio>=4.5?"":"Contrast on "+selector+" is "+ratio.toFixed(2)+" to 1. Aim for 4.5 to 1 or more.";
  }
  if(kind==="outline"){
    const css=getComputedStyle(el);
    return css.outlineStyle==="solid"&&parseFloat(css.outlineWidth)>=2&&css.outlineColor!=="rgba(0, 0, 0, 0)"&&css.outlineColor!==css.backgroundColor?"":"Give "+selector+" a visible solid outline of 2px or more.";
  }
  if(kind==="scalable"){
    const size=el.style.fontSize;
    return size.endsWith("rem")&&parseFloat(size)>=1&&!["nowrap","pre"].includes(getComputedStyle(el).whiteSpace)?"":"Use at least 1rem on "+selector+" and allow text to wrap.";
  }
  if(kind==="focus")return matches.every(x=>!x.matches(":disabled") && x.tabIndex===0) ? "" :
    "Make "+part+" reachable in normal keyboard order. Check disabled and tabindex.";
  if(kind==="value")return el.value===value ? "" : "Check the starting value of "+part+". Expected "+value+".";
  if(kind==="valid"){
    if(!el.willValidate || el.form?.noValidate || el.form?.querySelector("[formnovalidate]"))return "Enable the browser’s built-in validation for "+part+".";
    const old=el.value;
    try{
      for(const [sample,expected] of value){
        el.value=sample;
        if(el.validity.valid!==expected)return "Check "+part+". It should "+(expected?"accept ":"reject ")+(sample || "an empty value")+".";
      }
    }finally{ el.value=old; }
    return "";
  }
  if(kind==="data"){
    const entries=new FormData(el);
    for(const [key,expected] of Object.entries(value)){
      if(JSON.stringify(entries.getAll(key))!==JSON.stringify(expected))
        return "Check what the form sends for "+key+". Review the name, value and selected controls.";
    }
    return "";
  }
  if(kind==="help"){
    const refs=(el.getAttribute("aria-describedby")||"").trim().split(/\s+/);
    return refs.some(id=>clean(document.getElementById(id)?.textContent||"")===value) ? "" :
      "Link the field to the help text "+value+" with aria-describedby.";
  }
  throw Error("Unknown HTML check "+kind);
}

export function gradeHtml(source,rules,destinations){
  const issue=markupIssue(source) || accessibilityIssue(destinations);
  if(issue)return issue;
  for(const rule of rules){
    const error=checkRule(rule,destinations);
    if(error)return error;
  }
  return "";
}
