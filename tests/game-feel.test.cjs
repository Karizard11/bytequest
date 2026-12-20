const {test}=require("node:test");
const assert=require("node:assert/strict");
const mod={exports:{}};
const contents=["state/profiles","state/progress","state/harbour","state/collection","play/blitz","play/stage","play/tools","play/sandbox","adventure/byte","island/games"]
  .map(path=>"export * from './src/"+path+"'").join("\n");
new Function("module","exports","require",require("esbuild").buildSync({
  stdin:{contents,resolveDir:process.cwd()},bundle:true,platform:"node",write:false
}).outputFiles[0].text)(mod,mod.exports,require);
const {explorers,restoreVoyage,purchase,supply,settle,deck,puzzleFor,shuffled,sabotage,rockets,
  stageType,portrait,shop,puzzle}=mod.exports;

test("A default explorer reads the untouched legacy slot and switches without copying saves",()=>{
  const data=new Map([["bytequest.save.v1","legacy"]]);
  const io={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
  const first=explorers(io);
  assert.equal(io.getItem(first.key),"legacy");
  first.change("rename","home","Captain",1);
  first.change("create","home","Riley",2);
  const second=explorers(io);
  assert.notEqual(second.key,first.key);
  assert.equal(io.getItem(second.key),null);
  io.setItem(second.key,"new");
  assert.throws(()=>second.change("delete",second.current.id));
  second.change("switch","home");
  const back=explorers(io);
  assert.equal(back.current.name,"Captain");
  assert.equal(io.getItem(back.key),"legacy");
  back.change("delete",second.current.id);
  assert.equal(io.getItem(second.key),null);
  assert.equal(io.getItem(first.key),"legacy");
  io.setItem("bytequest.explorers.v1","bad");
  assert.throws(()=>explorers(io));
  assert.equal(io.getItem(first.key),"legacy");
});

test("Local day gaps pause the calendar. Restores, clock rollback and repeats cannot double-pay",()=>{
  let r=restoreVoyage().rewards;
  for(const [i,day] of [200,201,204,212,213,214,215].entries()){
    assert.ok(supply(r,day));
    r=restoreVoyage({rewards:r}).rewards;
    assert.equal(supply(r,day),"");
    assert.equal(supply(r,day-1),"");
    assert.equal(r.deliveries,i+1);
    if(i===2)assert.equal(r.collection.owned.length,1);
    if(i<6)assert.equal(purchase(r,13),false);
  }
  assert.equal(r.sparks,37);
  assert.ok(r.collection.owned.includes(13));
  assert.equal(supply(r,216),"2 Sparks!");
  assert.equal(settle(r,"daily",216,0,0),0);
  assert.equal(settle(r,"daily",216,100,1),4);
  assert.equal(settle(r,"daily",216,100,1),0);
  assert.equal(settle(r,"relaxed",216,4000,10),5);
  settle(r,"relaxed",216,100,1);
  settle(r,"sprint",217,1200,5);
  r=restoreVoyage({rewards:r}).rewards;
  assert.deepEqual([r.stamps,r.relaxedBest,r.blitzBest],[1,4000,1200]);
});

test("Bounties are reproducible, with exactly one answer and only learned concepts",()=>{
  const courses=[{lessons:[]},{lessons:[{key:"a",title:"Calculate a price"},{key:"b",title:"Conditionals"}]}];
  const beginner=deck([],courses),pool=deck(["a"],courses);
  assert.equal(beginner.js,false);
  assert.equal(pool.js,true);
  assert.ok(pool.types.includes("sum")&&!pool.types.includes("gate"));
  for(let n=0;n<90;n++){
    const q=puzzleFor(n,pool);
    assert.deepEqual(puzzleFor(n,pool),q);
    assert.equal(q.choices.filter(x=>x===q.answer).length,1);
    assert.equal(new Set(q.choices.map(String)).size,3);
    assert.notDeepEqual(q,puzzleFor(n+1,pool));
  }
});

test("Stage routing follows the program, visual lab, debug and chapter context",()=>{
  const row={title:"Hello",k:0};
  for(const [answer,expected] of [['print("hi")',"sign"],["price = 4","ticket"],["if n:\n    print(n)","gate"]])
    assert.equal(stageType(row,{answer}),expected);
  assert.equal(stageType(row,{l:{view:true}}),"creation");
  assert.equal(stageType(row,{lab:true}),"creation");
  assert.equal(stageType({...row,k:9},{}),"boss");
  assert.equal(stageType({...row,kind:"Debug"},{}),"boss");
  assert.equal(stageType(row,{},true),"boss");
  for(const {slot,value} of shop){
    const svg=portrait("cheering",{[slot]:value});
    assert.match(svg,/^<svg/);
    assert.notEqual(svg,portrait("cheering"));
    assert.doesNotMatch(svg,/undefined/);
  }
});

test("Snap shuffles are stable permutations. Dares change code and give distinct repair clues",()=>{
  const code='if n >= 3:\n    print("crew")\nelse:\n    print("rest")';
  const order=shuffled(code);
  assert.deepEqual(order,shuffled(code));
  assert.deepEqual([...order].sort(),[0,1,2,3]);
  assert.notDeepEqual(order,[0,1,2,3]);
  const examples=[code,'if n:\n    print(n)','print(1)\nprint(2)','print(n + 1)','print("Hi")','console.log(x);'];
  const dares=examples.map(sabotage);
  assert.equal(new Set(dares.map(d=>d.clue)).size,6);
  dares.forEach((d,i)=>assert.notEqual(d.code,examples[i]));
});

test("Sky Painter rejects malformed and excessive output before drawing",()=>{
  assert.equal(rockets("gold ring 50\npink star 5")[0].x,240);
  for(const x of ["","red moon 2","a fan -8","red ring Infinity","gold ring 40\n".repeat(33)])
    assert.throws(()=>rockets(x));
});

test("Direct manipulation of Island panels solves each round",()=>{
  for(let j=0;j<3;j++){
    const moves={0:[[2,3,4][j]],3:[j],4:[13+j],5:[13+j,39+j],6:[13-j,39],7:[12+j],8:[2-j]};
    for(const [id,seq] of Object.entries(moves)){
      const a=[0,0,0,0,0];
      for(const move of seq)puzzle(+id,j,a).change(move);
      const result=puzzle(+id,j,a);
      assert.ok(result.ok,id+" / "+j);
      assert.match(result.html,/class="console10"/);
    }
  }
});
