const {test}=require("node:test");
const assert=require("node:assert/strict");
const {buildSync}=require("esbuild");
function bundle(contents){
  return buildSync({stdin:{contents,resolveDir:process.cwd()},bundle:true,platform:"node",write:false}).outputFiles[0].text;
}
const mod={exports:{}};
new Function("module","exports","require",bundle("export * from './src/curriculum/catalogue'; export * from './shell'; export * from './project-checks'; export * from './src/lessons/review'; export * from './src/state/learning'; export * from './src/state/progress'"))(mod,mod.exports,require);
const {library,plan,runShell,checkShell,cronError,projectChecks,restoreVoyage,recordTask,taskId,repairSession}=mod.exports;
const linux=library.find(c=>c.id==="linux");
const task=n=>plan(linux.ci,n-1).tasks.at(-1);
const worker={};
let response;
new Function("self","Sk","postMessage","require",bundle("import './sandbox'"))(worker,require("skulpt"),r=>response=r,require);
async function submit(t,code){
  response=undefined;
  await worker.onmessage({data:{lang:"Shell",spec:t.spec,code}});
  return response;
}

test("104 Linux workshops and five capstone stages run in the offline worker",async()=>{
  const main=linux.lessons.slice(0,linux.mainCount);
  assert.equal(main.length,104);
  const tasks=main.map(r=>task(r.p+1));
  assert.equal(tasks.filter(t=>!t.start).length,61);
  assert.equal(main.filter(r=>r.foundation.mode==="Mini-project").length,10);
  for(let i=0;i<5;i++)tasks.push(...projectChecks(linux,i));
  assert.equal(tasks.length,109);
  for(const t of tasks){
    assert.equal(t.l.lang,"Shell");
    assert.equal(t.spec.shell.fixtures.length,3);
    assert.equal(new Set(t.spec.shell.fixtures.map(f=>JSON.stringify(f))).size,3);
    const r=await submit(t,t.answer);
    assert.equal(r.error,"",t.caption+" "+r.error);
    assert.equal(r.output.match(/✓/g).length,3);
    assert.ok((await submit(t,t.start)).error,t.caption);
    assert.ok((await submit(t,"true")).error,t.caption);
    if(t.guide){
      assert.notEqual(t.guide.sample,t.answer);
      assert.ok(t.guide.trace && t.hint);
      for(const fixture of t.spec.shell.fixtures)runShell(t.guide.sample,fixture);
    }
  }
});

test("State grading accepts different programs and catches near misses on changed inputs",()=>{
  const verify=(n,src)=>checkShell(src,task(n).spec.shell);
  assert.equal(verify(10,'pwd; cd logs; ls; cat "last run"; cd /work').error,"");
  assert.match(verify(10,'pwd; cd logs; ls; cat "last run"').error,/Working folder/);
  assert.match(verify(10,'pwd; cd logs; ls; cat "last run"; cd ..; touch wrong').error,/File/);
  assert.match(verify(20,'grep -v OK logs/service > alerts; echo 3').error,/Run 2/);
  assert.equal(verify(20,'cat logs/service | grep -v OK > alerts; wc -l < alerts').error,"");
  assert.match(verify(26,'cat $1').error,/expected/);
  assert.match(verify(36,'kill 24; jobs -l').error,/Run 2/);
  assert.match(verify(39,'chmod 755 run.sh').error,/Permissions/);
  assert.match(verify(40,'jobs -l > before; cp before after; jobs | wc -l').error,/Standard output/);
  assert.equal(verify(50,'if [ "$#" -gt 0 ]; then head -n 1 "$1"; tail -n 1 "$1"; else echo Usage; exit 2; fi').error,"");
  assert.match(verify(60,'cut -d , -f 1 "$1" | sort | uniq -c > summary; echo 3').error,/Run 2/);
  assert.match(verify(70,'chmod 750 daily.sh; echo "70 4 * * * /work/daily.sh" > schedule').error,/minute/);
  assert.match(verify(80,task(80).answer.replace("exit 2","exit 0")).error,/Exit status/);
  assert.match(verify(90,task(90).answer+"\nrm live/crew").error,/live\/crew/);
  assert.match(verify(100,task(100).answer.replace("-s","-f")).error,/Run 3/);
  assert.equal(verify(104,task(104).answer.replace("touch reports/done","echo -n > reports/done")).error,"");
});

test("Fresh snapshots preserve the seed and distinguish stdout, stderr, status and file modes",()=>{
  const seed={files:{"old file":"abc\n"},processes:{12:"demo"},jobs:[12]};
  const v=runShell('mkdir -p new/sub; cd new; cp "../old file" sub/data; chmod +x sub/data; kill 12; cat sub/data; cat missing 2> errors',seed);
  assert.equal(v.out,"abc\n");
  assert.equal(v.err,"");
  assert.equal(v.code,1);
  assert.equal(v.cwd,"/work/new");
  assert.match(v.files["/work/new/errors"],/missing/);
  assert.equal(v.modes["/work/new/sub/data"],"755");
  assert.deepEqual(v.processes,{});
  const fresh=runShell("jobs -l; ls",seed);
  assert.equal(fresh.out,"[1] 12 Running demo\nold file\n");
  assert.deepEqual(fresh.files,{"/work/old file":"abc\n"});
  assert.equal(runShell('cat absent || echo "$?"').out,"1\n");
  assert.equal(runShell("echo OK > file; echo New >> file; cat file").out,"OK\nNew\n");
  assert.equal(runShell("echo test > /scratch; cd /; cat scratch").out,"test\n");
});

test("Quoting, positional arguments, loops and functions keep input boundaries",()=>{
  const fixture={args:["Bay logs","East",""],env:{REGION:"North Dock"}};
  assert.equal(runShell('echo "$REGION"; echo \'$REGION\'; echo "$#"',fixture).out,"North Dock\n$REGION\n3\n");
  assert.equal(runShell('for f in "$@"; do echo "$f"; done',fixture).out,"Bay logs\nEast\n\n");
  assert.equal(runShell('while [ "$#" -gt 0 ]; do echo "$1"; shift; done',fixture).out,"Bay logs\nEast\n\n");
  assert.equal(runShell('readname() { echo "$1"; }; readname X; echo "$1"',fixture).out,"X\nBay logs\n");
  assert.equal(runShell("false && echo skip || echo ok").out,"ok\n");
  assert.equal(runShell("echo one; exit 7; echo two").out,"one\n");
  assert.equal(runShell("echo one; exit 7; echo two").code,7);
});

test("Each chapter project meets its independent workspace contract",()=>{
  const result=n=>{
    const t=task(n)
    return runShell(t.answer,t.spec.shell.fixtures[0])
  }
  assert.equal(result(10).out,"/work\nlast run\nservice\nBay\n")
  assert.equal(result(20).files["/work/alerts"],"WARN,pier\nWARN,gate\nERROR,pump\n")
  assert.equal(result(30).files["/work/settings"],"Bay\nEast\n")
  assert.equal(result(40).files["/work/before"],"[1] 24 Running report\n")
  assert.equal(result(40).files["/work/after"],"")
  assert.equal(result(50).out,"Jo\nAna\n")
  assert.equal(result(60).files["/work/summary"],"      1 ERROR\n      2 OK\n      2 WARN\n")
  assert.equal(result(70).files["/work/schedule"],"10 4 * * * /work/daily.sh > /work/latest 2> /work/issues\n")
  assert.equal(result(80).files["/work/health"],"Bay\n")
  assert.equal(result(90).files["/work/manifest"],"practice/crew\npractice/daily log\npractice/note\n")
  assert.equal(result(100).files["/work/reports/today"],"Bay\n3\n")
});

test("Unsupported commands, runaway programs and malformed blocks stop within the simulation",()=>{
  for(const [src,expected] of [
    ["not-a-command",/Unsupported command/],["echo $(pwd)",/substitution/],
    ["while true; do true; done",/1,000 steps/],["again() { again; }; again",/nested calls/],
    ["cat 'note",/quote/],["echo ready |",/command/],["echo test >",/filename/],
    ["if true; then echo hi",/fi/],["echo hello | cd /",/Pipes/]
  ])assert.throws(()=>runShell(src),expected,src);
  assert.equal(runShell("cat /absent").code,1);
  assert.equal(runShell("kill 999").code,1);
});

test("Cron fields are checked without running jobs",()=>{
  for(const text of ["*/5 9-17 * * 1-5 job","0 0 1 1,6 * job","59 23 31 12 7 job"])assert.equal(cronError(text),"");
  for(const text of ["60 0 * * * x","0 24 * * * x","0 0 0 * * x","* * * 13 * x","* * * * 8 x","*/0 * * * * x","* * * * 5-2 x","* * * * *"])assert.ok(cronError(text),text);
});

test("Failed scripts are reconstructed in Repair Dock without the learner's draft",()=>{
  const v=restoreVoyage(),r=linux.lessons[8],id=taskId(r.key,plan(linux.ci,r.p).revision,0);
  recordTask(v,id,"error",10);
  recordTask(v,id,"error",11);
  const [review]=repairSession(restoreVoyage(v),12);
  assert.equal(review.ci,linux.ci);
  assert.equal(review.model.tasks[0].start,"cat logs/last run");
  assert.equal(review.model.tasks[0].spec.shell.fixtures.length,3);
});
