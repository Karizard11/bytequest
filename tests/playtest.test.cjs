const {test}=require("node:test")
const assert=require("node:assert/strict")
const {readFileSync}=require("node:fs")
const {buildSync}=require("esbuild")
const files=["walkthrough","src/lessons/coach","src/curriculum/catalogue","teaching","project-checks","project-briefs","project-room","src/state/rewards","src/feedback/celebrate","src/play/keyboard","playtest-log","editor"]
const contents=files.map(name=>"export * from './"+name+"'").join("\n")+
  "\nexport {EditorState} from '@codemirror/state';export {undo,history} from '@codemirror/commands'"
const mod={exports:{}}
new Function("module","exports","require",buildSync({stdin:{contents,resolveDir:process.cwd()},platform:"node",bundle:true,write:false}).outputFiles[0].text)(mod,mod.exports,require)
const {catalogue,plan,prepareGuide,walkthrough,coachStops,projectChecks,projectFor,projectRequirements,restoreRewards,milestones,milestoneState,typingAttributes,playtestCSV,EditorState,history,undo,insertText}=mod.exports

test("All authored walkthroughs match their examples and workshop guides render",()=>{
  let tours=0,lessons=0
  assert.equal(catalogue.length,117)
  for(const c of catalogue){
    for(const [i,l] of (c.base?.lessons||[]).entries()){
      const stops=walkthrough(c.base,i)
      assert.ok(stops.length,l.key)
      for(const {line,fragment,note} of stops){
        assert.ok(Number.isInteger(line)&&fragment&&note.trim()&&l.example.split("\n")[line-1]?.includes(fragment),l.key)
      }
      tours++
    }
    for(const row of c.lessons){
      const model=plan(c.ci,row.p)
      if(model.anchorIndex!=null)assert.ok(c.base.lessons[model.anchorIndex])
      else for(const [i,t] of model.tasks.entries()){
        if(c.visual)assert.ok(t.guide)
        else prepareGuide(c,row,model,i)
      }
      lessons++
    }
  }
  assert.equal(tours,1490)
  assert.equal(lessons,24822)
  const broken={id:"test",lessons:[{key:"stale",example:"a",tour:"2:b|Stale"}]}
  assert.throws(()=>walkthrough(broken,0))
  const warn=console.warn
  try{
    console.warn=()=>{}
    assert.deepEqual(coachStops(broken,0),[])
  }finally{console.warn=warn}
})

test("Non-repair missions across every course require more than a token correction",()=>{
  const check=(t,mode,key)=>{
    if(!t.start||!t.answer||t.repair||t.reproduce||/Debug/.test(mode))return
    if(/___|\b(?:repair|fix|change its type|wrong value|IndexError)\b/i.test([t.caption,t.topic,t.goal,t.start].join(" ")))return
    const [a,b]=[t.start,t.answer].map(x=>x.replace(/\s/g,""))
    let i=0,j=0
    while(i<a.length&&a[i]===b[i])i++
    while(j<Math.min(a.length,b.length)-i&&a.at(-1-j)===b.at(-1-j))j++
    assert.ok(Math.max(a.length,b.length)-i-j>3,key)
  }
  for(const c of catalogue){
    for(const l of c.base?.lessons||[])check(l,"Mission",l.key)
    for(const r of c.lessons){
      const model=plan(c.ci,r.p)
      for(const t of model.tasks||[])if(t.l)check(t,model.mode,c.id+" "+r.p)
    }
  }
  assert.equal(catalogue[0].base.lessons[7].start,"keys = 3\n")
  assert.ok(!plan(4,3).tasks.at(-1).start.includes("Taken"))
  assert.equal(plan(0,8).tasks.at(-1).start,'print("Ready"')
})

test("Capstones have stage requirements and escaped, loadable prior work",()=>{
  for(const c of catalogue.filter(c=>!c.visual)){
    for(const [n,[brief,trial]] of projectFor(c).sprints.entries()){
      const html=projectRequirements(n,brief,trial,projectChecks(c,n),()=>false,n?"<saved>":"")
      assert.match(html,/requirements11/)
      assert.equal(html.includes("Start your project from scratch"),n===0)
      assert.equal(html.includes("Previous stage code"),n>0)
      assert.equal(html.includes("Load previous code"),n>0)
      if(n)assert.ok(html.includes("&lt;saved&gt;"))
      if(!n&&c.id==="py")assert.match(html,/Expected output\nBAY\n5/)
    }
  }
})

test("Level, rank, shells, badge and chest events compare against the last snapshot",()=>{
  const r=restoreRewards()
  const before=milestoneState(95,r)
  assert.deepEqual(milestones(undefined,before),[])
  r.badges.start=true
  r.collection.cards.push("a","b","c","d","e")
  r.collection.owned.push(0)
  const next=milestoneState(700,r)
  const words=milestones(before,next).map(x=>x.text).join(" ")
  for(const phrase of ["Level 8","Code Alchemist","Gold shell","Violet shell","Festival flags","Lagoon","First landing","Milestone Chest · Captain"])assert.ok(words.includes(phrase),phrase)
  assert.deepEqual(milestones(next,next),[])
  r.badges.survivor=true
  assert.equal(milestones(next,milestoneState(700,r)).length,1)
})

test("Keyboard shortcuts replace selections, advance the caret and undo cleanly",()=>{
  const view={state:EditorState.create({doc:"abc",selection:{anchor:1,head:2},extensions:[history()]}),
    dispatch(tr){view.state=tr.state||view.state.update(tr).state}}
  insertText(view,"()")
  assert.equal(view.state.doc.toString(),"a()c")
  assert.equal(view.state.selection.main.head,3)
  assert.ok(undo(view))
  assert.equal(view.state.doc.toString(),"abc")
  assert.equal(typingAttributes(true).autocapitalize,"off")
  assert.equal(typingAttributes(true).autocorrect,"off")
  assert.equal(typingAttributes(false).autocorrect,"on")
  assert.match(readFileSync("style.css","utf8"),/prefers-reduced-motion:no-preference[^}]+codeBlink 1s/)
})

test("Playtest export quotes spreadsheet cells and Android accepts the matching CSV",()=>{
  assert.equal(playtestCSV([{t:"now",type:"press",view:"A,B",detail:'say "Hi"'}]),'time,event,screen,detail\r\n"now","press","A,B","say ""Hi"""')
  const java=readFileSync("android/GameActivity.java","utf8")
  const pattern=JSON.parse(java.match(/name\.matches\(("[^"]+")\)/)[1])
  assert.match("ByteQuest-playtest-2026-12-21T1050.csv",new RegExp("^"+pattern+"$"))
  assert.match(java,/text\/csv/)
})
