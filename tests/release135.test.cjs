const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const {buildSync}=require("esbuild");
function bundle(contents,globals={}){
  const mod={exports:{}};
  const source=buildSync({stdin:{contents,resolveDir:process.cwd()},platform:"node",bundle:true,write:false}).outputFiles[0].text;
  new Function("module","exports","require",...Object.keys(globals),source)(mod,mod.exports,require,...Object.values(globals));
  return mod.exports;
}

test("Native textarea mirrors IME changes without replacing the composition or moving the caret",t=>{
  let writes=0,removed=false;
  const field={dataset:{},setAttribute(k,v){this[k]=v},focus(){this.focused=true},
    setSelectionRange(a,b,d){writes++;this.selectionStart=a;this.selectionEnd=b;this.selectionDirection=d}};
  const gutter={};
  const dom={firstChild:{firstChild:gutter,lastChild:field},remove(){removed=true}};
  const {nativeEditor,toggleLines}=bundle("export * from './src/play/native-editor';export * from './src/play/comments'");
  global.document={createElement:()=>dom};
  t.after(()=>delete global.document);
  const edits=[];
  const view=nativeEditor({lang:"JavaScript",doc:"let x = 2;",onEdit:s=>edits.push(s),
    parent:{append(){}},extra:[],showPosition(){},anchor:5});
  assert.match(dom.innerHTML,/<textarea .*enterkeyhint="enter"/);
  assert.equal(view.contentDOM,field);
  for(const attr of ["autocorrect","autocomplete","autocapitalize"])assert.equal(field[attr],"off");
  assert.equal(field.spellcheck,"false");
  view.focus();
  field.onbeforeinput({isComposing:true});
  field.value="let xyz = 2;";
  field.selectionStart=field.selectionEnd=7;
  field.oninput({isComposing:true});
  assert.equal(writes,1);
  assert.equal(view.state.selection.main.head,7);
  assert.equal(view.state.doc.toString(),edits.at(-1));
  field.setSelectionRange(4,7,"backward");
  dom.codeController.insertText("count");
  assert.equal(field.value,"let count = 2;");
  assert.equal(field.selectionStart,9);
  dom.codeController.undo();
  assert.equal(field.value,"let xyz = 2;");
  assert.equal(view.state.selection.main.head,4);
  view.dispatch({changes:{from:0,to:view.state.doc.length,insert:"if (x) {"},selection:{anchor:8}});
  field.onbeforeinput({cancelable:true,inputType:"insertLineBreak",preventDefault(){}});
  assert.equal(field.value,"if (x) {\n    ");
  field.onkeydown({key:"Tab",preventDefault(){}});
  assert.equal(field.selectionEnd,17);
  assert.equal(gutter.textContent,"1\n2");
  field.scrollTop=21;
  field.onscroll();
  assert.equal(gutter.scrollTop,21);
  view.dispatch({selection:{anchor:0}});
  toggleLines(view,"JavaScript");
  assert.ok(field.value.startsWith("// if"));
  view.destroy();
  assert.ok(removed);
});

test("Game UI uses in-game menus, including generated phone and lab controls",()=>{
  const samples=new Set(["html-foundations.js","css-foundations.js","mission-examples.js","web.js"]);
  const paths=["src","android"].flatMap(dir=>fs.readdirSync(dir,{recursive:true}).map(f=>dir+"/"+f))
    .concat(fs.readdirSync(".")).filter(f=>/\.(js|html)$/.test(f)&&!f.includes("/gradle/"));
  for(const file of paths){
    const text=fs.readFileSync(file,"utf8");
    if(!samples.has(file))assert.doesNotMatch(text,/<select\b|(?:add|el)\(\w+,\s*["\x27]select["\x27]|(?:createElement|make|element)\(["']select["']|\?["']select["']\s*:/i,file);
    // Two lessons teach functions named alert and confirm in learner source.
    if(!["ai-code.js","engineering.js"].includes(file))assert.doesNotMatch(text,/\b(?:alert|confirm)\s*\(/,file);
  }
});

test("Six distinct openings, twelve distinct demos and a clickable JavaScript page",()=>{
  const {courses,firstStep}=bundle("export * from './catalog';export * from './src/lessons/first-steps'");
  const demos=["py","js","cs","cpp","java","rust","go","ruby","php","lua","ts","html"].map(firstStep);
  assert.equal(new Set(demos.map(d=>d.names.join())).size,12);
  for(const d of demos)assert.equal(new Set(d.names.map(d.make)).size,3);
  const titles=new Set();
  for(const [id,patterns] of Object.entries({
    js:[/querySelector/,/onclick/,/\.map\(/,/\.filter\(/,/JSON.parse/],
    rust:[/let mut/,/: u8/,/match /,/unwrap_or/],
    go:[/:=/,/range /,/map\[string\]int/,/, ok :=/],
    lua:[/\.\./,/hero.hp/,/ipairs/],ruby:[/#\{/,/\.times/,/\.each/,/:open/],
    php:[/<h1>/,/=>/,/\?\?/,/filter_var/,/json_encode/]
  })){
    const lessons=courses.find(c=>c.id===id).lessons.slice(0,15);
    const samples=lessons.map(l=>l.example).join("\n");
    for(const pattern of patterns)assert.match(samples,pattern,id);
    assert.doesNotMatch(samples,/Hello|Forest|fuel >= 3|rope.*torch/);
    for(const l of lessons)titles.add(l.title);
    if(id==="js")assert.ok(lessons[0].view&&lessons[0].test.check.includes("click"));
  }
  assert.equal(titles.size,90);
});

test("Rust, Go and Lua run all new examples, edits, solutions and alternate inputs in the shipped worker",async()=>{
  const {courses}=bundle("export * from './catalog'");
  const self={};
  let result;
  bundle("import './language-worker'",{self,postMessage:r=>result=r});
  for(const c of courses.filter(c=>["rust","go","lua"].includes(c.id))){
    for(const l of c.lessons.slice(0,15)){
      for(const [src,spec] of [["example",{}],["trial",l.practice],["answer",l.test],["start",l.test]]){
        await self.onmessage({data:{code:l[src],lang:l.lang,spec}});
        assert.equal(!!result.error,src==="start",l.key+" "+src+" "+result.error);
        if(src==="example")assert.equal(result.output,l.options[0]);
      }
    }
  }
});

test("PWA install downloads only the core and reuses successful lab downloads offline",async()=>{
  const events={},stored=new Map(),added=[],deleted=[];
  const url="https://example.test/game/";
  let calls=0;
  const cache={addAll:items=>added.push(...items),match:k=>stored.get(k),put:(k,v)=>stored.set(k,v)};
  const scope={CORE_FILES:["game.js","index.html"],LAB_FILES:["labs/a.bin"],CACHE:"new",URL,
    Request:class{constructor(file){this.file=file}},
    self:{registration:{scope:url},addEventListener:(k,f)=>events[k]=f,clients:{claim(){}}},
    caches:{open:async()=>cache,keys:async()=>["bytequest-/game/:old","bytequest-/other/:old"],delete:k=>deleted.push(k)},
    fetch:async()=>new Response("lab",{status:++calls===1?503:200})};
  vm.runInNewContext(fs.readFileSync("src/web/sw.js","utf8"),scope);
  let work;
  for(const event of ["install","activate"]){events[event]({waitUntil:p=>work=p});await work}
  assert.deepEqual(added.map(x=>x.file),scope.CORE_FILES);
  assert.deepEqual(deleted,["bytequest-/game/:old"]);
  const load=()=>events.fetch({request:{method:"GET",url:url+"labs/a.bin"},respondWith:p=>work=p});
  load();assert.equal((await work).status,503);assert.equal(stored.size,0);
  load();assert.equal(await (await work).text(),"lab");
  scope.fetch=()=>assert.fail("network request while offline");
  load();assert.equal(await (await work).text(),"lab");
});
