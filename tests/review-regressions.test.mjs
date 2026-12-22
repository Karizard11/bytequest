// Regression checks for verified beginner-facing bugs from the ByteQuest 13.0 review.
// Run with: npm run test:regressions
import { createRequire } from "node:module";
import { javascriptTrial } from "../javascript-foundations.js";
import { python } from "../basics.js";
import { offerReplay } from "../src/lessons/replay.js";
import { checkProfile, completedDrafts, loadProfile } from "../src/state/profile.js";

const require = createRequire(import.meta.url);
function bundle(contents) {
  return require("esbuild").buildSync({
    stdin:{contents,resolveDir:process.cwd()},bundle:true,platform:"node",write:false,
  }).outputFiles[0].text;
}
const paths = {exports: {}};
new Function("module", "exports", "require", bundle(
  "export * from './src/curriculum/catalogue'; export {projectChecks} from './project-checks';"
))(paths, paths.exports, require);
const lessons = new Map();
python((title, ...args) => lessons.set(title, {options: args[3], spec: args[9]}));
const worker = {};
let result;
new Function("self", "Sk", "postMessage", "require", bundle("import './sandbox';"))(
  worker, require("skulpt"), value => { result = value; }, require,
);
async function run(code, spec, lang = "Python") {
  result = null;
  await worker.onmessage({data: {code, spec, lang}});
  return result;
}

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("Bug 1: src/lessons/academy.js does not misclassify Skulpt 'bad input' syntax errors as indentation errors", () => {
  const src = read("src/lessons/academy.js");
  assert.doesNotMatch(
    src,
    /Indentation\|indent\|bad input/i,
    "Remove 'bad input' from the indentation regex in src/lessons/academy.js so syntax errors like unquoted print(Welcome Byte) do not show an indentation/colon hint.",
  );
});

test("Bug 2: src/lessons/academy.js prediction feedback does not wrap program output in curly quotes", () => {
  const src = read("src/lessons/academy.js");
  assert.doesNotMatch(
    src,
    /The program gives “/,
    "Do not wrap the expected output in quotation marks in src/lessons/academy.js (contradicts Python Lesson 1).",
  );
});

test("Bug 3: Python Lesson 1 does not display 'Hello' as 'What appears' while asking to predict print('Hello')", () => {
  const firstSteps = read("src/lessons/first-steps.js");
  const basics = read("basics.js");
  // Lesson 1 asks the learner to predict print("Hello"). If firstDemo defaults to "Hello",
  // the answer is visible right beside the prediction quiz.
  const lesson1UsesHello = /print\("@Hello@/.test(basics);
  const firstDemoStartsWithHello = /const names=\['Hello'/.test(firstSteps) && /pick\(0\)/.test(firstSteps);
  assert.ok(
    !(lesson1UsesHello && firstDemoStartsWithHello),
    "Python Lesson 1's firstDemo shows print('Hello') -> Hello immediately beside the print('Hello') prediction quiz. Use a different demo word or hide the prediction until the learner clicks through.",
  );
});

test("Bug 4: the generated explanation and the opening demo teach the same example", () => {
  const {example, meaning, tasks} = paths.exports.plan(0, 1);
  const {guide} = tasks[0];
  assert.equal(example, guide.sample);
  const word = /^print\("([a-zA-Z]+)"\)$/.exec(example)[1];
  for (const text of [meaning, guide.idea, guide.trace]) assert.ok(text.includes(word));
});

test("Bug 5: both first predictions use copyable quotes", async () => {
  assert.deepEqual(lessons.get("Your first program").options, ["Hello", '"Hello"', "print"]);
  const {prompt, choices, answer} = paths.exports.plan(0, 1).tasks[0];
  assert.deepEqual([...choices].sort(), ['"Bay"', "Bay"]);
  const code = prompt.match(/print\("Bay"\)/)[0];
  assert.equal((await run(code)).output, answer);
  const repair = paths.exports.plan(0, 1).tasks[1];
  assert.match((await run(repair.start, repair.spec)).error, /NameError/);
  assert.equal((await run("print('Hi')", repair.spec)).error, "");
});

test("Bug 6: Code font ligatures are disabled globally in CSS so != does not render as ≠", () => {
  const cssFiles = fs.readdirSync(new URL("../", import.meta.url)).filter((f) => f.endsWith(".css"));
  const combined = cssFiles.map(read).join("\n");
  assert.match(
    combined,
    /font-variant-ligatures\s*:\s*none/i,
    "Set font-variant-ligatures: none on monospace code elements (editor, console, snippets, replay) so beginners never see != rendered as ≠.",
  );
});

test("Bug 7: src/lessons/replay.js does not offer 'Replay execution' after a syntax/runtime error with no trace", () => {
  const src = read("src/lessons/replay.js");
  assert.match(
    src,
    /!res\.error|res\.error\s*\?/,
    "offerReplay in src/lessons/replay.js should hide Replay execution when res.error is present (unless there are valid observations/trace frames to inspect).",
  );
});

test("Bug 8: app.js preserves corrupt localStorage saves and warns visibly instead of silently overwriting", () => {
  const src = read("app.js");
  assert.doesNotMatch(
    src,
    /Object\.assign\(save,\s*JSON\.parse\(localStorage\.getItem\(key\)\)\s*\|\|\s*\{\}\);\s*\}\s*catch\s*\{\}/,
    "Do not silently catch JSON.parse errors on localStorage in app.js; back up the raw corrupt payload under a recovery key and notify the user.",
  );
});

test("Accessibility: editor.js documents or handles keyboard escape from indentWithTab", () => {
  const src = read("editor.js");
  const hasIndentWithTab = /indentWithTab/.test(src);
  const hasEscapeHandling = /Escape|tabFocus|indentWithTab\s*,\s*\/\/|disableTab/i.test(src);
  assert.ok(
    !hasIndentWithTab || hasEscapeHandling,
    "editor.js uses indentWithTab without an Escape-to-leave-focus mechanism (WCAG 2.1.2 keyboard trap).",
  );
});

test("Accessibility: keyboard users can see how to leave the editor", () => {
  const src = read("editor.js");
  assert.match(src, /cm-keyHint/);
  assert.match(src, /Esc then Tab leaves the editor/);
  assert.match(read("style.css"), /\.cm-keyHint\s*\{/);
});

test("Replay only offers available evidence after a failed run", () => {
  const button = {};
  const offer = res => offerReplay(button, null, {lang:"Python"}, "", null, res);
  offer({});
  assert.equal(button.hidden, false);
  offer({error:"ParseError"});
  assert.equal(button.hidden, true);
  offer({error:"Wrong answer", output:"× cost(2) → 0"});
  assert.equal(button.textContent, "Inspect test runs");
  assert.equal(button.hidden, false);
});

test("Legacy saves upgrade, damaged saves are backed up, and failed backups block writes", t => {
  const legacy = {idx:0, language:"Python", done:[1], drafts:{}};
  assert.deepEqual(checkProfile(legacy, 3), {...legacy, version:1});
  assert.throws(() => checkProfile({...legacy, version:2}, 3));
  const store = new Map([["key", "{broken"]]);
  const storage = {getItem:key => store.get(key), setItem:(k,v) => store.set(k,v)};
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", {configurable:true, value:storage});
  t.after(() => original ? Object.defineProperty(globalThis, "localStorage", original) : delete globalThis.localStorage);
  const notice = loadProfile("key", 3);
  assert.ok(notice.message);
  assert.equal(store.get([...store.keys()].find(k => k.startsWith("bytequest.save.corrupt."))), "{broken");
  storage.setItem = () => {throw Error("QuotaExceededError")};
  assert.equal(loadProfile("key", 3).blocked, true);
  assert.equal(store.get("key"), "{broken");
});

test("Draft cleanup leaves open lessons, unfinished work and projects alone", () => {
  const academy = {page:"lesson", recent:{py:1}, marks:{py0:7,py1:7,py2:1},
    drafts:{"py0-2":"done","py1-1":"open","py2-0":"unfinished"}};
  const voyage = {wins:{learn26_0_1:true}, drafts:{learn26_0_1_app1:"done",project:"keep"}};
  assert.deepEqual(completedDrafts({academy,voyage}, "py1").map(([,slot]) => slot), ["py0-2", "learn26_0_1_app1"]);
});

test("Bug 10: valid variations pass the Python worker, hardcoded output still fails", async () => {
  for (const [title, code] of [
    ["Update a list", 'items = ["boots"]\nitem = "shield"\nitems.append(item)\nprint(len(items))'],
    ["Lists and positions", 'supplies = ["food","torch","water","map"]\nprint(supplies[2])\nprint(len( supplies ))'],
    ["Repeat with for", "weights = [4,1,7]\ntotal = 0\nfor i in range(len(weights)):\n    total += weights[i]\nprint(total)"],
    ["Clean up a string", 'tag = "  ByTE  "\nprint(tag.lower().strip())'],
    ["Clean up a string", 'tag = "  ByTE  "\nclean = tag.strip()\nprint(clean.lower())'],
  ]) {
    const {spec} = lessons.get(title);
    assert.equal((await run(code, spec)).error, "", title);
    assert.match((await run("print("+JSON.stringify(spec.output)+")", spec)).error, /technique/);
  }
});

test("Offline lab limits are distinct from ordinary Python mistakes", async () => {
  assert.match((await run("match x:\n    case 1:\n        print(1)")).error, /match\/case.*if, elif/);
  for (const name of ["pathlib", "subprocess"]) {
    const {error} = await run("import " + name);
    assert.match(error, /offline lab/);
    assert.ok(error.includes(name));
  }
  assert.match((await run("print(Welcome Byte)")).error, /SyntaxError/);
  assert.equal((await run("import math\nprint(math.sqrt(9))")).error, "");
  for (const [lang, code] of [
    ["C#", "double amount = 1.5;"],
    ["Java", 'System.out.printf("Hi");'],
    ["C++", "#include <iostream>"],
    ["Node.js", 'require("node:os")'],
  ]) assert.match((await run(code, {}, lang)).error, /offline (teaching subset|simulation)/);
  const {systemsLab} = await import("../systems-lab.js");
  assert.throws(() => systemsLab("use std::io;", "Rust"), /offline teaching subset.*use/);
  assert.throws(() => systemsLab('fmt.Printf("Hi")', "Go"), /offline teaching subset.*fmt.Printf/);
  assert.equal(systemsLab('fmt.Println("Hi")', "Go").output, "Hi");
});

import {previewCases} from "../python-values.js";
import {choiceHint, givesAnswer} from "../choice-feedback.js";

test("Targets use Python literals recursively and keep JavaScript spellings elsewhere", () => {
  const spec={expr:"select",rows:[[[[true,null]],{ready:false}]]};
  assert.equal(previewCases({l:{lang:"Python"},spec}),'select([True, None]) → {"ready": False}');
  assert.equal(previewCases({l:{lang:"JavaScript"},spec}),'select([true,null]) → {"ready":false}');
});

test("Prerequisites describe the supported tools and language experience", () => {
  const course=id=>paths.exports.library.find(c=>c.id===id);
  for(const id of ["cpp","go","rust"])assert.match(course(id).prior,/After one language/);
  assert.match(course("linux").prior,/simulated shell/);
});

test("React keys, Studio framework examples and Linux checkpoints stay in context", () => {
  const {library,plan}=paths.exports;
  const lesson=(id,n)=>plan(library.find(c=>c.id===id || c.name===id).ci,n-1);
  const keys=lesson("react",19).tasks[0];
  assert.equal(keys.answer,"key={person.id}");
  assert.ok(!keys.choices.includes("key={row.id}"));
  assert.match(choiceHint(keys,"key={index}"),/position/);
  const model=lesson("Django",61).tasks[0].guide;
  assert.match(model.sample,/models\.Model/);
  assert.match(model.trace,/columns.*migration.*Trip\.objects/);
  const repair=lesson("Next.js",3).tasks[0];
  assert.ok(repair.repair && repair.guide.sample.includes("use client"));
  const jobs=lesson("linux",40);
  assert.match(jobs.example,/ps -ef|jobs -l/);
  assert.doesNotMatch(jobs.example,/drwx/);
});

test("A wrong choice gets a safe clue even with absent or revealing feedback", () => {
  const task={prompt:"Which statement?",answer:"return 42",why:"Use return 42."};
  const hint=choiceHint(task,"print(42)");
  assert.doesNotMatch(hint,/42/);
  task.feedback={"print(42)":"Try RETURN 42 instead."};
  assert.equal(choiceHint(task,"print(42)"),hint);
  task.feedback["print(42)"]="Who needs the result, the screen or the caller?";
  assert.equal(choiceHint(task,"print(42)"),task.feedback["print(42)"]);
});

test("JavaScript 1–50 runs the examples and requires code in every lesson", async () => {
  const {library,plan}=paths.exports;
  const course=library[1];
  const js=(code,spec)=>run(code,spec,"JavaScript");
  const projects=[];
  let blank=0, repairs=0, anchors=0;
  const units=require("../review25/tracks.json")[1].units;
  for(let p=0;p<50;p++){
    const model=plan(course.ci,p);
    const row=course.lessons[p];
    if(model.anchorIndex!=null){
      anchors++;
      const l=course.base.lessons[model.anchorIndex];
      if(l.view){
        const preview=(source,spec)=>{
          const elements={"#badge":{textContent:"Offline"},button:{}};
          new Function("document",source)({querySelector:key=>elements[key]});
          const text=key=>elements[key].textContent;
          const click=key=>{elements[key].onclick();return true};
          if(spec)return new Function("text","click","return "+spec.check)(text,click);
          click("button");
          return text("#badge");
        };
        assert.equal(preview(l.example),l.options[0]);
        assert.ok(preview(l.trial,l.practice));
        assert.ok(!preview(l.start,l.test));
        assert.ok(preview(l.answer,l.test));
        continue;
      }
      assert.equal((await js(l.example,{})).output,String(l.options[0]));
      assert.equal((await js(l.trial,l.practice)).error,"");
      assert.ok((await js(l.start,l.test)).error);
      assert.equal((await js(l.answer,l.test)).error,"");
      continue;
    }
    assert.equal(model.tasks.length,1);
    const [task]=model.tasks;
    assert.equal(task.l.lang,"JavaScript");
    assert.deepEqual(row.skill.refs.map(r=>r.p+1),row.foundation.requires);
    assert.equal(row.skill.goal,task.topic);
    assert.equal(row.title,task.guide.title);
    assert.ok(row.foundation.requires.every(n=>n>0 && n<=p));
    assert.equal(units[row.j].rows[row.k][2],task.topic);
    if(row.info)assert.deepEqual(row.info,[task.guide.sample,task.guide.trace]);
    if(model.mode==="Debug"){
      repairs++;
      assert.ok(task.start.trim());
    }
    if(model.mode==="Mini-project"){
      projects.push(p+1);
      assert.equal(task.start,"");
      const cases=task.spec.stdin||task.spec.logCases?.rows||task.spec.rows||task.spec.loader.cases;
      assert.ok(cases.length>=5);
    }
    if(task.spec.stdin){
      const [lines,want]=task.spec.stdin[0];
      assert.equal((await js(task.answer,{previewInput:lines})).output,want);
    }
    const trial=javascriptTrial(task.spec);
    if(trial){
      const wanted=task.spec.logCases ? String(task.spec.logCases.rows[0][1]) :
        JSON.stringify(task.spec.rows ? task.spec.rows[0][1] : task.spec.loader.cases[0][2]);
      const example=await js(trial.program(task.answer,trial.lines,true),{});
      assert.equal(example.error,"",row.title);
      assert.equal(example.output,wanted,row.title);
      const output=[];
      const execute=new Function("console",trial.program(task.answer));
      execute({log:(...values)=>output.push(values.map(x=>typeof x==="object"?JSON.stringify(x):String(x)).join(" "))});
      await new Promise(resolve=>setImmediate(resolve));
      assert.equal(output.join("\n"),wanted,"Export for "+row.title);
    }
    assert.equal((await js(model.example,{previewInput:["Blue Foxes"]})).error,"",row.title);
    assert.ok((await js(task.start,task.spec)).error,row.title);
    assert.equal((await js(task.answer,task.spec)).error,"",row.title);
    if(!task.start.trim())blank++;
  }
  assert.equal(anchors,15);
  assert.deepEqual(projects,[10,20,30,40,50]);
  assert.ok(blank>=16 && repairs>=15);
  for(const stage of [0,1]){
    const checks=paths.exports.projectChecks(course,stage);
    assert.equal(checks.length,stage+1);
    for(const task of checks){
      assert.ok((await js(task.start,task.spec)).error);
      assert.equal((await js(task.answer,task.spec)).error,"",task.title);
    }
  }
  assert.ok((await js("let limit = 5;",plan(1,4).tasks[0].spec)).error);
});

test("JavaScript status cards accept alternate code and check all page states",async()=>{
  const {spec,answer}=paths.exports.plan(1,9).tasks[0];
  const js=code=>run(code,spec,"JavaScript");
  const alt='console.log("Station",station);console.log("Online",+current + +joined);';
  const passed=await js(alt);
  assert.equal(passed.error,"");
  assert.equal(passed.output.match(/✓/g).length,5);
  const trial=javascriptTrial(spec);
  const preview=await run(trial.program(answer,['"<Team A>"','"012"','"5"']),{},"JavaScript");
  assert.equal(preview.output,'Station <Team A>\nOnline 17');
  assert.match((await js('console.log("Station FM");console.log("Online 11")')).error,/Blue Sky/);
  assert.match((await js(answer.replace('Number(joined)','joined'))).error,/83/);
  assert.ok((await js(answer+'\nconsole.log(1)')).error);
  assert.ok((await js(alt.replace('station','"station"'))).error);
});

test("JavaScript projects reject sample-only answers and handle custom data",async()=>{
  const task=n=>paths.exports.plan(1,n-1).tasks[0];
  const js=(n,code)=>run(code,task(n).spec,"JavaScript");
  const wrong=[
    [20,task(20).answer.replace("total === 0","total * minutes === 0")],
    [30,task(30).answer.replace("??","||")],
    [40,"function transform(a,m,b){return a.map(n=>Math.max(0,(n+b)*m))}"],
    [50,task(50).answer.replace(">= minimum","> minimum")],
    [50,"async function results(load,min){return JSON.parse(await load()).filter(p=>p.score>=min).map(p=>p.name)}"]
  ];
  for(const [n,code] of wrong)assert.ok((await js(n,code)).error,"Lesson "+n);
  const offline=await js(46,task(46).start);
  assert.match(offline.error,/Request rejected/);
  const feed=await js(50,task(50).answer);
  assert.match(feed.output,/Request rejected · minimum 1 → \[\]/);
  assert.doesNotMatch(feed.output,/async \(\)/);
  const mutation=await js(40,"function transform(a,m,b){return a.map((n,i)=>a[i]=Math.max(0,n*m+b))}");
  assert.match(mutation.error,/changed its input/);
  const roster=javascriptTrial(task(30).spec);
  assert.throws(()=>roster.program("",["broken","0"]),/line 1/);
  assert.throws(()=>roster.program("",["[]"]),/exactly 2/);
  const trial=javascriptTrial(task(50).spec);
  for(const [text,want] of [["!offline","[]"],["bad","[]"],['[{"name":"A","score":7}]','["A"]']]){
    const result=await run(trial.program(task(50).answer,[text,"7"],true),{},"JavaScript");
    assert.equal(result.error,"");
    assert.equal(result.output,want);
  }
});

test("Case investigations compare one changed fact against the actual decision rule",()=>{
  const {library,plan}=paths.exports;
  const outcomes=new Set();
  for(const c of library)for(const r of c.lessons.filter(r=>r.kind==="Case investigation")){
    const [q,practice]=plan(c.ci,r.p).tasks;
    const {names,marker,rule}=q.guide.decision;
    const [prompt,stated,...lines]=q.prompt.split("\n");
    assert.equal(rule,stated);
    const [,letter,from,to]=prompt.match(/only ([ABC]) changes from (yes|no) to (yes|no)/);
    const before=lines.map((line,k)=>{
      const v=line.endsWith(" = yes");
      assert.equal(line,"ABC"[k]+" · "+names[k]+" = "+(v?"yes":"no"));
      return Number(v);
    });
    assert.equal(before.length,3);
    const index="ABC".indexOf(letter);
    assert.equal(before[index],Number(from==="yes"));
    assert.notEqual(from,to);
    const after=before.slice();
    after[index]=Number(to==="yes");
    const first=marker(before),second=marker(after);
    assert.equal(q.answer,first===second?"No change":first?"Yes → No":"No → Yes");
    assert.equal(new Set(q.choices).size,3);
    for(const choice of q.choices.filter(x=>x!==q.answer)){
      assert.equal(choiceHint(q,choice),q.feedback[choice]);
    }
    outcomes.add(q.answer);
    assert.ok(practice.lab || practice.l);
  }
  assert.equal(outcomes.size,3);
  for(let p=100;p<105;p++){
    const [q]=plan(0,p).tasks;
    assert.equal(new Set(q.choices).size,3);
    const misses=q.choices.filter(x=>x!==q.answer);
    assert.equal(new Set(misses.map(x=>choiceHint(q,x))).size,2);
  }
});

test("All main paths have goals, distinct neighbours, explained repairs and aligned checkpoints",()=>{
  const {library,plan}=paths.exports;
  for(const c of library){
    let previous=new Set();
    for(const r of c.lessons.slice(0,c.mainCount)){
      const label=c.id+" lesson "+(r.p+1);
      const goal=r.skill.goal;
      assert.ok(goal && goal!==r.title,label);
      const model=plan(c.ci,r.p);
      const current=new Set();
      assert.doesNotMatch(model.lead||"",/module workshop to practi/i,label);
      if(r.kind==="Checkpoint"||r.kind==="Capstone"){
        assert.ok(model.example,label);
        assert.equal(model.example,model.tasks[0].guide.sample,label);
      }
      for(const t of model.tasks||[]){
        if(c.kit)assert.ok(t.guide?.trace && t.guide.sample,label);
        if(c.ai)assert.doesNotMatch(t.why||"",/[a-z]\.\.(?!\.)/i,label);
        if(!t.choices)continue;
        const key=JSON.stringify([t.prompt,t.answer]);
        assert.ok(!previous.has(key),label);
        current.add(key);
        assert.notEqual(t.why,t.answer,label);
        assert.notEqual(t.why,t.prompt.split("\n").at(-1),label);
        for(const option of t.choices.filter(x=>x!==t.answer)){
          const message=choiceHint(t,option);
          assert.ok(message && !givesAnswer(message,t.answer),label);
        }
      }
      previous=current;
    }
  }
});

test("HTML diagnostics catch repaired markup while allowing fragments and optional tags",()=>{
  const module={exports:{}};
  new Function("module","exports","require",bundle(
    "export {markupIssue} from './html-checks'"
  ))(module,module.exports,require);
  const {markupIssue}=module.exports;
  for(const src of ["<p>Hi<br>there","<OL><LI>One<LI>Two</OL>",'<img alt="a > b">',"<input required />"])
    assert.equal(markupIssue(src),"",src);
  assert.match(markupIssue("<main>\n<h1>News</h2></main>"),/^Line 2 .*match/);
  assert.match(markupIssue('<label for="port>Stop</label>'),/quoted value/);
  assert.match(markupIssue('<input id="a" ID="b">'),/appears twice/);
  assert.match(markupIssue("<nav>Menu"),/Close <nav>/);
});

test("HTML workshops, hints, prerequisites and five festival builds stay in sync",()=>{
  const {library,plan,projectChecks}=paths.exports;
  const c=library[2], units=require("../review25/tracks.json")[2].units;
  const module={exports:{}};
  new Function("module","exports","require",bundle(
    "export {markupIssue} from './html-checks'"
  ))(module,module.exports,require);
  const answers=new Set();
  let anchors=0, repairs=0;
  for(const r of c.lessons.slice(0,100)){
    const q=plan(c.ci,r.p);
    if(q.anchorIndex!=null){
      const l=c.base.lessons[q.anchorIndex];
      assert.ok(l.test.html && l.practice.html);
      anchors++;
      continue;
    }
    const mixed=r.j>0 && r.k===6;
    assert.equal(q.tasks.length,mixed?2:1);
    if(mixed){
      assert.equal(q.tasks[0].file,"Prediction.txt");
      assert.equal(q.tasks[0],r.foundation.recall);
      assert.equal(q.tasks[0].evaluate(q.tasks[0].answer).ok,true);
      assert.equal(q.tasks[0].evaluate("wrong answer").ok,false);
    }
    const t=q.tasks.at(-1);
    assert.equal(t.l.lang,"HTML");
    assert.ok(t.l.view && t.spec.html.length);
    assert.ok(t.hint && t.hint!==t.guide.trace);
    assert.equal(t.guide.title,r.title);
    assert.equal(t.topic,r.skill.goal);
    assert.deepEqual(r.skill.refs.map(x=>x.p+1),r.foundation.requires);
    assert.ok(r.foundation.requires.every(n=>n>0 && n<=r.p));
    assert.equal(units[r.j].rows[r.k][2],t.topic);
    if(r.info)assert.deepEqual(r.info,[t.guide.sample,t.guide.trace]);
    if(t.start){
      assert.equal(q.mode,"Debug");
      assert.notEqual(t.start,t.answer);
      repairs++;
    }
    if(r.k===9){
      assert.equal(q.mode,"Mini-project");
      assert.equal(t.start,"");
      assert.ok(t.spec.html.length>=5);
    }
    for(const src of [t.guide.sample,t.answer])
      assert.equal(module.exports.markupIssue(src),"",r.title);
    answers.add(t.answer);
  }
  assert.equal(anchors,30);
  assert.equal(repairs,26);
  for(let n=0;n<5;n++){
    const [t]=projectChecks(c,n);
    assert.equal(t.start,"");
    assert.equal(t.l.lang,"HTML");
    assert.ok(t.spec.html.length>=5);
    assert.equal(module.exports.markupIssue(t.answer),"");
    answers.add(t.answer);
  }
  assert.equal(answers.size,75);
});

test("CSS lessons keep visual references, earlier prerequisites and independent builds aligned",()=>{
  const {library,plan,projectChecks}=paths.exports;
  const c=library[3], units=require("../review25/tracks.json")[3].units;
  const answers=new Set();
  let anchors=0,repairs=0,blank=0;
  function checkTarget(t){
    assert.equal(t.l.lang,"CSS");
    assert.ok(t.l.view && t.l.fixture.length);
    assert.equal(t.spec.css.target,t.answer);
    assert.ok(t.spec.css.checks.length);
    assert.ok(t.spec.css.checks.every(([selector,keys])=>selector && keys));
    assert.ok(t.spec.css.breakpoints.every(n=>n>360 && n<1200));
    assert.notEqual(t.start,t.answer);
    answers.add(t.answer);
  }
  for(const r of c.lessons.slice(0,100)){
    const q=plan(c.ci,r.p);
    if(q.anchorIndex!=null){anchors++;continue}
    const mixed=r.j>0 && r.k===6;
    assert.equal(q.tasks.length,mixed?2:1);
    if(mixed){
      assert.equal(q.tasks[0].file,"Prediction.txt");
      assert.equal(q.tasks[0],r.foundation.recall);
      assert.equal(q.tasks[0].evaluate(q.tasks[0].answer).ok,true);
      assert.equal(q.tasks[0].evaluate("wrong answer").ok,false);
    }
    const t=q.tasks.at(-1);
    checkTarget(t);
    assert.equal(r.title,t.guide.title);
    assert.equal(r.skill.goal,t.topic);
    assert.equal(units[r.j].rows[r.k][2],t.topic);
    if(r.info)assert.deepEqual(r.info,[t.guide.sample,t.guide.trace]);
    assert.deepEqual(r.skill.refs.map(x=>x.p+1),r.foundation.requires);
    assert.ok(r.foundation.requires.every(n=>n>0 && n<=r.p));
    assert.ok(t.hint && t.hint!==t.guide.trace);
    if(t.start){assert.equal(q.mode,"Debug");repairs++}
    else blank++;
    if(r.k===9){
      assert.equal(q.mode,"Mini-project");
      assert.equal(t.start,"");
      assert.ok(t.spec.css.checks.length>=5);
    }
  }
  assert.deepEqual([anchors,repairs,blank],[30,31,39]);
  for(let n=0;n<5;n++){
    const [t]=projectChecks(c,n);
    checkTarget(t);
    assert.equal(t.start,"");
    assert.ok(t.spec.css.checks.length>=4);
  }
  assert.equal(answers.size,75);
});
