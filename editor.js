import {nativeEditor} from "./src/play/native-editor";
import {toggleLines} from "./src/play/comments";
import { Compartment, EditorState } from "@codemirror/state";
import { undo, isolateHistory } from "@codemirror/commands";
import { typingAttributes } from "./src/play/keyboard";
import {
  EditorView,
  keymap,
  drawSelection,
  lineNumbers,
  highlightActiveLine,
  highlightActiveLineGutter,
} from "@codemirror/view";
import {
  indentUnit,
  bracketMatching,
  HighlightStyle,
  syntaxHighlighting,
  StreamLanguage,
} from "@codemirror/language";
import { tags as t } from "@lezer/highlight";
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from "@codemirror/commands";
import { closeBrackets, closeBracketsKeymap } from "@codemirror/autocomplete";
import {yaml} from "@codemirror/legacy-modes/mode/yaml";
import {dockerFile} from "@codemirror/legacy-modes/mode/dockerfile";
import {shell} from "@codemirror/legacy-modes/mode/shell";
import {sql,SQLite} from "@codemirror/lang-sql";
import { python } from "@codemirror/lang-python";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { java } from "@codemirror/lang-java";
import { cpp } from "@codemirror/lang-cpp";
import { swift } from "@codemirror/legacy-modes/mode/swift";
import { xml } from "@codemirror/lang-xml";
import { kotlin, dart, csharp } from "@codemirror/legacy-modes/mode/clike";
import { rust } from "@codemirror/legacy-modes/mode/rust";
import { go } from "@codemirror/legacy-modes/mode/go";
import { php } from "@codemirror/lang-php";
import { ruby } from "@codemirror/legacy-modes/mode/ruby";
import { lua } from "@codemirror/legacy-modes/mode/lua";
const styles = HighlightStyle.define([
  { tag: t.comment, color: "#8696b5" },
  { tag: [t.keyword, t.controlKeyword, t.operatorKeyword], color: "#d4a4ff" },
  { tag: [t.number, t.bool], color: "#ffc878" },
  { tag: [t.typeName, t.className, t.tagName], color: "#7ce4d1" },
  { tag: [t.string, t.attributeValue], color: "#b7e68a" },
  { tag: [t.variableName, t.name], color: "#b3ccff" },
  {
    tag: [t.function(t.variableName), t.function(t.propertyName)],
    color: "#67d9ff",
  },
  { tag: [t.operator, t.punctuation], color: "#f6f4ff" },
]);
export function insertText(view,text) {
  const change = view.state.replaceSelection(text);
  view.dispatch({...change, scrollIntoView:true, userEvent:"input",
    annotations:isolateHistory.of("full")});
}

export function editor(lang, doc, onEdit, onRun, parent=document.getElementById("code"), loc=document.getElementById("location"),extra=[]) {
  const mode =
    {
      Python: python,
      "Workflow YAML": ()=>StreamLanguage.define(yaml),
      "Compose YAML": ()=>StreamLanguage.define(yaml),
      "Kubernetes YAML": ()=>StreamLanguage.define(yaml),
      Dockerfile: ()=>StreamLanguage.define(dockerFile),
      "Station HCL": ()=>StreamLanguage.define(shell),
      Reliability: ()=>StreamLanguage.define(shell),
      Git: ()=>StreamLanguage.define(shell),
      Shell: ()=>StreamLanguage.define(shell),
      SQL: () => sql({dialect:SQLite,upperCaseKeywords:true}),
      HTML: html,
      CSS: css,
      Java: java,
      XML: xml,
      Swift:()=>StreamLanguage.define(swift),
      Kotlin:()=>StreamLanguage.define(kotlin),
      Dart:()=>StreamLanguage.define(dart),
      Rust:()=>StreamLanguage.define(rust),
      Go:()=>StreamLanguage.define(go),
      PHP:()=>php({plain:true}),
      Ruby:()=>StreamLanguage.define(ruby),
      Lua:()=>StreamLanguage.define(lua),
      TypeScript:()=>javascript({typescript:true}),
      "C++": cpp,
      "C#": () => StreamLanguage.define(csharp),
      React: () => javascript({ jsx: true }),
    }[lang] || javascript;
  function showPosition(state) {
    const head = state.selection.main.head;
    const line = state.doc.lineAt(head);
    loc.textContent = "Ln " + line.number + "   Col " + (head - line.from + 1);
  }
  const anchor=Math.max(0,doc.includes("move(1)")?doc.indexOf("move(1)")+6:doc.indexOf("\n")+1);
  if(matchMedia("(pointer:coarse), (max-width:600px)").matches || /Android/.test(navigator.userAgent)){
    const view=nativeEditor({lang,doc,onEdit,onRun,parent,extra,showPosition,anchor});
    keyboardHint(view);
    return view;
  }
  const keyboard = new Compartment();
  const attributes = on => EditorView.contentAttributes.of(typingAttributes(on));
  const view = new EditorView({
    parent,
    doc,
    selection:{anchor},
    extensions: [
      extra,lineNumbers(),
      drawSelection({ cursorBlinkRate: 1000 }),
      highlightActiveLine(),
      highlightActiveLineGutter(),
      EditorView.lineWrapping,
      history(),
      bracketMatching(),
      EditorState.languageData.of(()=>[{closeBrackets:{brackets:["(","[","{","'","\"",...(/Script|React/.test(lang)?["`"]:[])]}}]),
      closeBrackets(),
      lang==="Text"?[]:mode(),
      indentUnit.of(
        ["Python", "JavaScript", "C++", "C#", "Java", "Rust", "Go"].includes(lang)
          ? "    "
          : "  ",
      ),
      syntaxHighlighting(styles),
      EditorView.contentAttributes.of({
        "aria-label": lang + " code",
        "aria-description": "Tab indents. Press Escape then Tab to leave the editor.",
      }),
      keyboard.of(attributes(true)),
      keymap.of([
        {key:"Mod-/",run:view=>toggleLines(view,lang)},
        {
          key: "Mod-Enter",
          run: () => {
            view.contentDOM.blur();
            onRun();
            return true;
          },
        },
        ...closeBracketsKeymap,
        ...defaultKeymap,
        ...historyKeymap,
        indentWithTab,
      ]),
      EditorView.updateListener.of((u) => {
        if (u.docChanged || u.selectionSet) showPosition(u.state);
        if (u.docChanged) onEdit(u.state.doc.toString());
      }),
    ],
  });
  view.dom.codeController = {
    lang,
    configure(on) {
      if (view.contentDOM.dataset.codeKeyboard !== (on ? "on" : "off"))
        view.dispatch({effects:keyboard.reconfigure(attributes(on))});
    },
    text: () => view.state.doc.toString(),
    cursor: () => view.coordsAtPos(view.state.selection.main.head),
    undo: () => undo(view),
    insertText: text => insertText(view,text),
  };
  showPosition(view.state);
  keyboardHint(view);
  return view;
}

// Sighted keyboard users get the same exit instructions screen readers announce.
// CodeMirror lets Tab leave the editor for two seconds after Escape.
let tabbedAt = 0;
function keyboardHint(view) {
  if (!tabbedAt) {
    tabbedAt = 1;
    document.addEventListener("keydown", (e) => {
      if (e.key === "Tab") tabbedAt = Date.now();
    }, true);
  }
  const hint = document.createElement("div");
  hint.className = "cm-keyHint";
  hint.setAttribute("aria-hidden", "true");
  hint.hidden = true;
  view.dom.append(hint);
  let timer;
  const show = (text, ms) => {
    clearTimeout(timer);
    hint.textContent = text;
    hint.hidden = false;
    if (ms) timer = setTimeout(() => (hint.hidden = true), ms);
  };
  const hide = () => {
    clearTimeout(timer);
    hint.hidden = true;
  };
  view.contentDOM.addEventListener("focus", () => {
    if (Date.now() - tabbedAt < 500) show("Tab indents · Esc then Tab leaves the editor");
  });
  view.contentDOM.addEventListener("blur", hide);
  view.dom.addEventListener("mousedown", hide);
  view.contentDOM.addEventListener("keydown", (e) => {
    if (e.key === "Escape") show("Press Tab now to leave the editor", 2000);
    else if (e.key !== "Tab" && !["Shift", "Control", "Alt", "Meta"].includes(e.key)) hide();
  });
}
