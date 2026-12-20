// Inspect rendered lesson plans, including linked questions outside the visible syllabus.
// Exact source matches are evidence of order. They don't measure overall comprehension.
const fs = require("node:fs");
const {buildSync} = require("esbuild");
const bundle = buildSync({
  stdin: {contents: "export * from './src/curriculum/catalogue';export * from './teaching';export {cases} from './src/curriculum/chapter-cases'",resolveDir:process.cwd()},
  platform:"node",bundle:true,write:false
}).outputFiles[0].text;
const target = {exports:{}};
new Function("module","exports","require",bundle)(target,target.exports,require);
const {library,plan,prepareGuide,cases,studyTasks}=target.exports;
function inspect(c) {
  const index=new Map(), issues=[], counts={};
  function record(p,label,detail) {
    issues.push([p+1,label,detail]);
    counts[label]=(counts[label]||0)+1;
  }
  function add(p,...terms) {
    for(const term of terms)if(term && !index.has(term))index.set(term,p);
  }
  for(const r of c.lessons) {
    const unit=c.units[r.j];
    if(c.ai && !r.studio && r.k<3) add(r.p,...unit.facts[r.k]);
    if(r.info) add(r.p,...r.info,r.title);
    if(c.kit && r.k===0) {
      const part=c.kit.units[r.j];
      if(part)add(r.p,part.good,part.bad,part.lesson,part.err,part.topic);
      else add(r.p,...unit.extra[0],unit.title);
    }
  }
  const keys=[];
  let questions=0,exercises=0,anchors=0;
  for(const r of c.lessons) {
    const {p,j,k}=r;
    const m=plan(c.ci,p);
    keys.push(r.key);
    if(m.anchorIndex!=null) {
      anchors++;
      const l=c.base.lessons[m.anchorIndex];
      if(!l.why || !l.read || !l.example || !l.goal)record(p,"thinAnchor",l.title);
      continue;
    }
    if (r.kind==='Recall' && !c.ai) {
      const from=c.units.findIndex(u=>r.title.startsWith('Carry forward · '+u.title+' to '));
      const task=m.tasks[0];
      const observed=index.get(task.answer);
      if(from>=0 && observed!=null && Math.floor(observed/10)!==from)
        record(p,"recallMismatch",[from+1,Math.floor(observed/10)+1]);
    }
    const start=prepareGuide(c,r,m,0);
    if(!start?.title || !start.idea || !start.sample)record(p,"noStart",r.title);
    if(j===0 && r.info && !start.trace)record(p,"noReasoning",r.title);
    if(j===0 && r.info && /^What does this example show/.test(m.tasks[0].prompt))record(p,"openingRecall",r.title);
    const prereq={py:45,js:33,cs:32,cpp:32,java:32,rust:91,go:82,lua:73,ruby:73,php:82};
    const material=[r.info?.[0], start?.sample,...m.tasks.map(t=>t.start)].join("\n")
    if(p+1<prereq[c.id] && /\b(function|def|return|func|fn|yield)\b/.test(material))
      record(p,"earlyDefinition",r.title);
    if(c.id==='py' && p<8 && /syntaxerror|syntax error|name or "Guest"/i.test(JSON.stringify(m)))
      record(p,"earlySyntax",r.title);
    if(['solid','patterns','systems','regex','fp','game'].includes(c.id) &&
        /\bre\.(fullmatch|IGNORECASE|findall|sub|finditer)|\b(def|None|lambda|yield from|elif)\b|\.append\(|\(\?P</.test(r.info?.[0]||""))
      record(p,"languageDrift",r.info[0]);
    for (const [i,t] of m.tasks.entries()) {
      if(t.choices) {
        questions++;
        const guide=prepareGuide(c,r,m,i);
        if(!guide?.idea || !guide.sample)record(p,"noGuide",i);
        if(index.get(t.answer)>p)record(p,"laterAnswer",[i+1,index.get(t.answer)+1,t.answer]);
        const ahead=t.choices.filter(x=>x!==t.answer && index.get(x)>p);
        if(ahead.length)record(p,"laterOptions",ahead.map(x=>[index.get(x)+1,x]));
        if(t.prompt.startsWith('Which task calls for this approach?'))record(p,'labelQuiz',t.prompt);
        if(c.ci>=49 && c.ci<=54 && !r.studio && k<6 && t.prompt===cases[c.ci-49][j][0])
          record(p,'earlyIncident',t.prompt);
      }else {
        exercises++;
        if(t.linked) {
          record(p,'linkedRepeat',t.l.title);
          const completed={marks:{[t.l.key]:7}};
          const fresh=studyTasks(m,completed,{},r.key);
          const active=studyTasks(m,completed,{["step26_"+r.key]:i},r.key);
          if(!fresh.length || fresh.includes(t) || !active.includes(t) ||
             !c.lessons.some(x=>x.key===t.l.key && x.p<p))
            record(p,'reviewOrder',t.l.title);
        }
        if(i===0 && !prepareGuide(c,r,m,i))record(p,"directEditor",t.caption);
        if(c.id==='py' && p<44 && /^def /m.test(t.start))record(p,"earlyFunction",t.caption);
      }
    }
  }
  return {ci:c.ci,id:c.id,name:c.name,prior:c.prior,category:c.kit?'Studio':c.ai?'AI':c.base?'Course':'Operations',
    first:c.lessons.slice(0,10).map(r=>r.title),keys,questions,exercises,anchors,counts,issues};
}
const rows=library.map(inspect);
const counts={};
for(const r of rows)for(const [k,v] of Object.entries(r.counts))counts[k]=(counts[k]||0)+v;
const sum=k=>rows.reduce((s,r)=>s+r[k],0);
console.log({routes:rows.length,lessons:rows.reduce((s,r)=>s+r.keys.length,0),anchors:sum("anchors"),questions:sum("questions"),exercises:sum("exercises"),counts});
for(const k in counts)console.log(k,rows.filter(r=>r.counts[k]).length,'paths');
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(rows));
const failed=Object.keys(counts).filter(k=>k!=="linkedRepeat");
if(failed.length){
 console.error(rows.flatMap(c=>c.issues.filter(i=>failed.includes(i[1])).map(i=>[c.id,...i])).slice(0,20))
 process.exitCode=1
}


// Run selected regular expression examples with JS semantics. A Python regex
// can look plausible in a multiple-choice prompt but behave differently here.
const assert=require("node:assert/strict");
const regex=library.find(c=>c.id==="regex");
const sample=n=>regex.lessons[n-1].info[0];
const run=(n,names=[],args=[])=>new Function(...names,"return "+sample(n))(...args);
for(const [n,expected] of [[5,true],[19,false],[39,true],[85,"Bay, Jo"]])assert.equal(run(n),expected);
assert.equal(run(6,["text"],["SEA"]),true);
assert.equal(run(6,["text"],["SEAL"]),false);
assert.equal(new RegExp(sample(9)).test("SEA ferry"),true);
assert.equal(new RegExp(sample(9)).test("SEAL"),false);
assert.equal(run(36).exec("café")[0],"caf");
assert.equal(run(66).exec("ID42").groups.id,"42");
assert.equal([...run(74,["text"],["1 2"])].length,2);
assert.equal(run(75,["text"],["A42 B51"]),"A[hidden] B[hidden]");
assert.equal(plan(0,3).tasks[1].spec.output,"Welcome\nAboard");
assert.match(plan(0,8).tasks[0].prompt,/Python run this line/);
assert.equal(plan(36,3).tasks[1].spec.swaps[0][2],"Seats 7");
assert.equal(plan(49,0).tasks.length,1);
assert.equal(plan(49,8).tasks[0].l.lang,"Shell");
assert.equal(plan(49,8).tasks[0].spec.shell.fixtures.length,3);
console.log("Output before repair, first incidents and JS pattern examples passed");
