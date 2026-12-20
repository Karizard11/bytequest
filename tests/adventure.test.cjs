const {test}=require("node:test");
const assert=require("node:assert/strict");
const mod={exports:{}};
const contents=["src/state/progress","src/state/collection","src/play/tools","src/feedback/audio","rewards","learning","bay-games"]
  .map(path=>"export * from './"+path+"'").join("\n");
new Function("module","exports","require",require("esbuild").buildSync({
  stdin:{contents,resolveDir:process.cwd()},bundle:true,platform:"node",write:false,
}).outputFiles[0].text)(mod,mod.exports,require);
const {restoreVoyage,voyageXP,collect,purchase,equipment,shop,rank,explore,melody,fragments,badges,
  stageId,stageXP,recordTask,puzzle}=mod.exports;

test("Migration preserves both wallets once, drafts, old credit, island layout and music",()=>{
  const v=restoreVoyage({rewards:{crystals:12},notes:{music10:1},drafts:{code:"test"},
    deployed:{story10:'{"credits":42,"roof":1}'},learning:{"py0:stage:0":{credit:2}}});
  assert.equal(v.rewards.sparks,54);
  assert.equal(v.rewards.collection.music,true);
  assert.equal(v.drafts.code,"test");
  assert.equal(stageXP(v,"py0",1),5);
  assert.deepEqual(restoreVoyage(JSON.parse(JSON.stringify(v))),v);
});
test("Three stages, every hint, errors and prediction still pay 40 plus one remix",()=>{
  const v=restoreVoyage();
  for(const [i,event] of ["prediction","hint","solution"].entries()){
    const id=stageId("py0",i);
    recordTask(v,id,event);
    recordTask(v,id,"error");
    assert.equal(recordTask(v,id,"pass").credit,10);
    assert.equal(v.learning[id].first,false);
  }
  assert.equal(stageXP(v,"py0",7),40);
  assert.equal(explore(v.rewards,"py0"),5);
  assert.equal(explore(v.rewards,"py0"),0);
  assert.equal(voyageXP({voyage:restoreVoyage(v)}),5);
});
test("Milestones unlock unique gear, purchase and equip never charge twice",()=>{
  const v=restoreVoyage(),r=v.rewards;
  assert.equal(purchase(r,8),false);
  for(let i=1;i<=10;i++){
    const chest=collect(r,"py"+i,i===10?"0_0":null,()=>0);
    assert.equal(!!chest,i%5===0);
    assert.equal(collect(r,"py"+i),"");
  }
  assert.equal(r.sparks,20);
  assert.deepEqual(r.collection.owned,[0,1]);
  assert.equal(r.collection.chapters.length,1);
  for(let n=0;n<3;n++)assert.equal(purchase(r,8),true);
  assert.equal(r.sparks,20-shop[8].cost);
  assert.equal(equipment(restoreVoyage(v).rewards).pet,"🛸");
  assert.equal(purchase(r,-1),false);
  assert.ok(Object.keys(badges).length>=20);
  assert.equal(rank(1500),"Island Architect");
});
test("Code pieces preserve quotes and indentation. Synth escalates and then caps pitch",()=>{
  for(const s of ['print("Welcome Byte")','if x:\n    print(x)','console.log("Hi");'])assert.equal(fragments(s).join(""),s);
  assert.ok(melody("win",2)[0]>melody("win",1)[0]);
  assert.deepEqual(melody("win",99),melody("win",8));
  assert.ok(melody("bonk")[1]<melody("bonk")[0]);
});
test("Island toys reflect moves, collisions and target states",()=>{
  function play(id,moves){
    const a=[0,0,0,0,0];
    for(const k of moves)puzzle(id,0,a).change(k);
    return puzzle(id,0,a);
  }
  assert.equal(play(1,[0,1,2,2,2]).ok,true);
  assert.equal(play(2,[1]).ok,false);
  assert.equal(play(2,[2,2,1,1]).ok,true);
  assert.equal(play(9,[1,1,1,1]).ok,true);
  assert.equal(play(10,[0,2,1]).ok,true);
  assert.equal(play(11,[0,1]).ok,true);
});
