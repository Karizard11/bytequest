import {EditorState, EditorSelection} from "@codemirror/state";
import {history, undo, redo, isolateHistory} from "@codemirror/commands";
import {toggleLines} from "./comments";
import {typingAttributes} from "./keyboard";

// Mirror native edits into CodeMirror's document/history without ever writing
// the composing text or selection back to the IME.
export function nativeEditor({lang,doc,onEdit,onRun,parent,extra,showPosition,anchor}) {
  const dom=document.createElement("div");
  dom.className="cm-editor nativeEditor";
  dom.innerHTML='<div class="cm-scroller"><div aria-hidden="true"></div><textarea class="cm-content" wrap="off" enterkeyhint="enter" data-code-field></textarea></div>';
  const gutter=dom.firstChild.firstChild, field=dom.firstChild.lastChild;
  field.setAttribute("aria-label",lang+" code");
  field.setAttribute("aria-description","Tab indents. Press Escape then Tab to leave the editor.");
  let state=EditorState.create({doc,selection:{anchor},extensions:[history(),extra]});
  field.value=state.doc.toString();
  field.setSelectionRange(anchor,anchor);
  function selection(){
    const {selectionStart:a,selectionEnd:b,selectionDirection:d}=field;
    return d==="backward"?EditorSelection.single(b,a):EditorSelection.single(a,b);
  }
  function syncSelection(){
    const next=selection();
    if(!next.eq(state.selection,true)&&field.value===state.doc.toString()){
      state=state.update({selection:next}).state;
      showPosition(state);
    }
    return state;
  }
  function update(tr){
    const lines=state.doc.lines;
    state=tr.state;
    if(lines!==state.doc.lines)numberLines();
    showPosition(state);
    if(tr.docChanged)onEdit(state.doc.toString());
  }
  function numberLines(){
    gutter.textContent=Array.from({length:state.doc.lines},(_,i)=>i+1).join("\n");
    gutter.scrollTop=field.scrollTop;
  }
  function dispatch(spec){
    const tr=spec.startState?spec:syncSelection().update(spec);
    if(tr.docChanged)field.value=tr.newDoc.toString();
    if(tr.docChanged||tr.selection){
      const {from,to,head}=tr.newSelection.main;
      field.setSelectionRange(from,to,head===from?"backward":"forward");
      if(tr.scrollIntoView&&field.clientHeight){
        const height=parseFloat(getComputedStyle(field).lineHeight);
        const top=(tr.newDoc.lineAt(head).number-1)*height;
        field.scrollTop=Math.max(0,Math.min(top,Math.max(field.scrollTop,top+height+20-field.clientHeight)));
      }
    }
    update(tr);
  }
  function insertText(text){
    dispatch({...syncSelection().replaceSelection(text),scrollIntoView:true,userEvent:"input",annotations:isolateHistory.of("full")});
  }
  field.onbeforeinput=e=>{
    syncSelection();
    if(e.isComposing||!e.cancelable)return;
    if(e.inputType==="insertLineBreak"||e.inputType==="insertParagraph"){e.preventDefault();newline()}
    if(e.inputType==="historyUndo"||e.inputType==="historyRedo"){
      e.preventDefault(); (e.inputType==="historyUndo"?undo:redo)(view);
    }
  };
  field.oninput=e=>{
    const old=state.doc.toString(),value=field.value;
    let from=0,end=old.length,stop=value.length;
    while(from<end&&from<stop&&old[from]===value[from])from++;
    while(end>from&&stop>from&&old[end-1]===value[stop-1]){end--;stop--}
    update(state.update({changes:{from,to:end,insert:value.slice(from,stop)},selection:selection(),
      userEvent:e.isComposing?"input.type.compose":e.inputType?.startsWith("delete")?"delete":"input.type"}));
  };
  field.onselect=field.onselectionchange=syncSelection;
  field.onscroll=()=>{gutter.scrollTop=field.scrollTop};
  const unit=/^(Python|JavaScript|C\+\+|C#|Java|Rust|Go)$/.test(lang)?"    ":"  ";
  function newline(){
    const pos=syncSelection().selection.main.from;
    const line=state.doc.sliceString(state.doc.lineAt(pos).from,pos);
    insertText("\n"+line.match(/^\s*/)[0]+(/[{:(\[]$/.test(line.trimEnd())?unit:""));
  }
  let escape=0;
  field.onkeydown=e=>{
    if(e.isComposing||e.keyCode===229)return;
    const mod=e.ctrlKey||e.metaKey;
    if(e.key==="Escape"){escape=Date.now();return}
    if(e.key==="Tab"&&!e.shiftKey&&Date.now()-escape>2000)insertText(unit);
    else if(e.key==="Enter"&&mod){field.blur();onRun()}
    else if(e.key==="Enter")newline();
    else if(mod&&e.key==="/")toggleLines(view,lang);
    else if(mod&&e.key.toLowerCase()==="z")(e.shiftKey?redo:undo)(view);
    else return;
    e.preventDefault();
  };
  const view={dom,contentDOM:field,get state(){return syncSelection()},dispatch,
    focus:()=>field.focus(),destroy:()=>dom.remove()};
  dom.codeController={lang,text:()=>state.doc.toString(),insertText,undo:()=>undo(view),
    cursor:()=>field.getBoundingClientRect(),
    configure(on){
      if(field.dataset.codeKeyboard===(on?"on":"off"))return;
      for(const [key,value] of Object.entries(typingAttributes(on)))field.setAttribute(key,value);
    }};
  dom.codeController.configure(true);
  parent.append(dom);
  numberLines();
  showPosition(state);
  return view;
}
