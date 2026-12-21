const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const {courseIndex}=require("../course-index.cjs");
const {verifySize}=require("../build-web.cjs");
const index=courseIndex();
const mod={exports:{}};
const contents=["curriculum/catalogue","play/keyboard","play/comments","adventure/routes","state/storage","feedback/haptics"]
  .map(path=>"export * from './src/"+path+"'").join("\n");
new Function("module","exports","require",require("esbuild").buildSync({
  stdin:{contents,resolveDir:process.cwd()},define:{QUEST_INDEX:JSON.stringify(index)},
  bundle:true,platform:"node",write:false
}).outputFiles[0].text)(mod,mod.exports,require);
const {catalogue,route,identifiers,commentLines,prepareStorage,configureHaptics,haptic}=mod.exports;

test("The shipped index hydrates one course and keeps every route stable",()=>{
  const ready=()=>catalogue.filter(c=>!Object.getOwnPropertyDescriptor(c,"lessons").get);
  assert.equal(catalogue.length,117);
  assert.equal(ready().length,0);
  const py=catalogue[0];
  assert.equal(py.lessons.length,index.courses[0].total);
  assert.deepEqual(ready().map(c=>c.id),["py"]);
  for(const c of [...catalogue].reverse()){
    const count=c.mainCount;
    assert.ok(c.lessons.length>=count,c.id);
    assert.equal(c.mainCount,count);
    assert.equal(c.lessons.at(-1).p,c.lessons.length-1);
    if(!c.visual)assert.equal(c.lessons.length,index.courses[c.ci].total);
  }
});
test("Notebook identifiers ignore comments, strings, comparisons and repeats",()=>{
  assert.deepEqual(identifiers('tickets = 2\nlet clean = 1; int score = 3;\ndef greet(x):'),["tickets","clean","score","greet"]);
  assert.deepEqual(identifiers('a == b\n// a = 4\n"f = 4"\nfunction check(x) {\nx = 3\nx = 4'),["check","x"]);
});
test("One-based lesson links, trails and standalone destinations",()=>{
  for(const id of ["py","js","cs"])assert.deepEqual(route("#play/"+id+"/1"),{mode:"play",id,position:0});
  for(const name of ["blitz","island","arcade","library"])assert.equal(route("#"+name).mode,name);
  assert.equal(route("#trail/html").id,"html");
  for(const junk of ["#play/py/0","#play/py","#trail/html/1","#play/a/-2","#play/a/2/3"])assert.equal(route(junk),undefined);
});
test("Mod-/ toggles whole lines without discarding indentation",()=>{
  for(const [lang,prefix] of [["Python","#"],["C#","//"],["JavaScript","//"],["SQL","--"],["HTML","<!--"],["CSS","/*"]]){
    const src="  hello\n\nbye",comment=commentLines(lang,src);
    assert.ok(comment.startsWith("  "+prefix+" "));
    assert.equal(commentLines(lang,comment),src);
  }
});
test("Haptics prefer the private bridge and honour both settings",()=>{
  const calls=[],host={navigator:{vibrate:ms=>calls.push(ms)}};
  const save={};configureHaptics(save);haptic("run",host);
  host.questHaptic=k=>calls.push(k);
  haptic("hit",host);save.reduce=true;haptic("win",host);
  save.reduce=false;save.haptics=false;haptic("level",host);
  assert.deepEqual(calls,[8,"hit"]);
  assert.match(fs.readFileSync("android/GameActivity.java","utf8"),/game\.performHapticFeedback/);
  assert.doesNotMatch(fs.readFileSync("android/AndroidManifest.xml","utf8"),/VIBRATE/);
});
test("IndexedDB migration, explorer isolation, eviction request and fallback",async()=>{
  const records=new Map(),local=new Map();
  const storage={getItem:k=>local.get(k)??null,setItem:(k,v)=>local.set(k,v)};
  let asked=0;
  const db={transaction(){
    const tx={objectStore:()=>({
      put:(v,k)=>records.set(k,v),get:k=>({result:records.get(k)}),delete:k=>records.delete(k)
    })};
    queueMicrotask(()=>tx.oncomplete());return tx;
  }};
  const host={navigator:{storage:{persist:()=>{asked++;return Promise.reject(Error("denied"))}}},
    indexedDB:{open(){const req={result:db};queueMicrotask(()=>req.onsuccess());return req}}};
  const key="bytequest.save.v1",slot=key+"."+"a".repeat(24);
  for(const id of [key,slot]){
    local.set(id,"legacy");
    const store=await prepareStorage(storage,id,host);
    assert.equal(records.get(id),"legacy");
    const value=id+"!".repeat(8000);
    await store.write(value);
    assert.ok(local.get(id).length<64);
    assert.equal((await prepareStorage(storage,id,host)).initial,value);
    await assert.rejects(prepareStorage(storage,id,{}));
  }
  assert.equal(asked,4);
  const fallback=await prepareStorage(storage,"fresh",{});
  await fallback.write("safe");assert.equal(local.get("fresh"),"safe");
});
test("Web deployment rejects oversized chunks well before 24 MiB",()=>{
  verifySize(18*1024*1024);
  assert.throws(()=>verifySize(24*1024*1024));
});
