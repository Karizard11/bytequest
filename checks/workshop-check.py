"""Test the built offline application. Requires Playwright and local Chrome."""
from game_controls import choose_picker, editor_text
from journey import start_python
from pathlib import Path
import subprocess
import json
import sys
import zipfile
from playwright.sync_api import sync_playwright

url=(Path(__file__).resolve().parents[2]/"outputs"/"ByteQuest.html").as_uri()
mixed="mixed" in sys.argv
relay="relay" in sys.argv
design="design" in sys.argv
framework="framework" in sys.argv
portable="portable" in sys.argv
series="series" in sys.argv or framework or portable
cases=json.loads(subprocess.check_output(["node","tests/relay.test.cjs" if relay else "tests/series.test.cjs" if series else "tests/design.test.cjs" if design else "tests/workshop.test.cjs","--mixed" if mixed else "--cases"]))
if mixed:
    for script in ["tests/field.test.cjs","tests/design.test.cjs"]:
        cases+=json.loads(subprocess.check_output(["node",script,"--mixed"]))
if series:
    cases=[t for t in cases if (85<=t["ci"]<100 if portable else 70<=t["ci"]<85 if framework else not 70<=t["ci"]<100)]
assert len(cases)==(442 if mixed else 1100 if relay else 1575 if framework or portable else 2100 if series else 1500 if design else 1231)

def workers(p):
    source=subprocess.check_output(["node","-e", """
    process.stdout.write(require('esbuild').buildSync({entryPoints:['runner.js'],format:'iife',
      globalName:'RunnerTest',bundle:true,write:false}).outputFiles[0].text)
    """]).decode()
    p.add_script_tag(content=source)
    failures=[]
    if relay:
        assert sum(bool(t.get("dashboard")) for t in cases)==170
        assert sum(bool(t.get("observation")) and "fieldLab" in t["spec"] for t in cases)==100
        for t in cases:
            t["relay"]=True
    if series:
        for t in cases:
            t["series"]=True
    selected=sorted((t for t in cases if not t.get("lab")),key=lambda t:t["id"] not in ["php","ruby","react","front","three","blender"])
    for i in range(0,len(selected),20):
        result=p.evaluate(r"""async items=>{
          const host=document.createElement("div")
          document.body.append(host)
          const errors=[]
          for(const t of items){
            const run=async (code,spec=t.spec,l=t.l)=>{
              const job=RunnerTest.executeLesson(host,l,code,spec)
              const result=await job.result
              job.cancel()
              return result
            }
            const label=t.id+" "+t.p
            const r=await run(t.answer)
            if(r.error)errors.push([label,r.error])
            if(t.start && !(await run(t.start)).error)errors.push([label,"starter passed"])
            if(t.scaffold && !(await run(t.scaffold)).error)errors.push([label,"partial example passed"])
            if(t.sample && (t.spec.webTest?.entry || t.spec.rule)){
              const w=t.spec.webTest
              const sample=w?{webTest:{...w,practice:true,inputs:w.inputs.slice(0,1)}}:
                {replay:t.spec.replay.slice(0,1),practice:true}
              const demo=await run(t.sample,sample)
              if(demo.error)errors.push([label,"worked example",demo.error])
            }
            if(t.spec.fields){
              const key=t.spec.fields[0]
              const altered=t.answer.replaceAll(key,"missingField")
              if(!(await run(altered)).error)errors.push([label,"missing field passed"])
              if(!r.output.includes(key+" → "))errors.push([label,"missing label"])
            }
            if(t.spec.controlTrace){
              const {start,limit,clicks,code}=t.spec.controlTrace
              const frame={...t.spec.studioFrame,ids:[1,2],childDisplay:false,inputs:[[start,limit]]}
              const check=expected=>run(code,{studioFrame:{...frame,trace:{clicks,expected}}})
              const answer=t.steps.at(-1).answer
              const observed=await check(answer)
              if(observed.error)errors.push([label,"control prediction",observed.error])
              if(!(await check(String(Number(answer)+1))).error)errors.push([label,"incorrect control prediction passed"])
            }
            if(t.sample && t.spec.pageTrace){
              const {fixture,page}=t.spec.pageTrace
              const l={...t.l,fixture:t.l.lang==="React"?"":fixture}
              const example=await run(t.sample,{page},l)
              if(example.error)errors.push([label,"prediction",example.error])
              const expected=page.expected.slice()
              expected[expected.length-1]+=" incorrect"
              if(!(await run(t.sample,{page:{...page,expected}},l)).error)errors.push([label,"incorrect page prediction passed"])
            }
            if(t.input && ["php","ruby"].includes(t.id)){
              const replay=await run(t.sample,{replay:[[t.input,t.prediction]]})
              if(replay.error)errors.push([label,"prediction",replay.error])
              if(!(await run(t.sample,{replay:[[t.input,"wrong"]]})).error)errors.push([label,"wrong output passed"])
            }
            if(t.relay){
              const wrong=t.old||"incomplete"
              if(!(await run(wrong)).error)errors.push([label,"incorrect rebuild passed"])
              if(t.spec.coreRevision||t.spec.interfaceRevision||t.spec.toolsRevision){
                const near=await run(t.near)
                if(!near.error)errors.push([label,"incorrect revision passed"])
              }
              if(t.spec.webTest?.revision){
                const near=await run(t.near)
                if(!/^(Input |Run |Check both calls)/.test(near.error))errors.push([label,"revision mistake",near.error])
              }
              if(t.spec.decision){
                const near=await run(t.near)
                if(!t.spec.decision.some(label=>near.error?.includes(label)))
                  errors.push([label,"near miss needs a line-specific diagnostic",near.error])
              }
              if(t.old && t.spec.probes){
                // A faulty preview can return a plausible number while mutating the receiver.
                const change=t.answer.match(/(?:self\.|this\.|this->)#?\w+\s*=\s*initial/)[0]
                const broken=t.answer.replace(/(previewPair\([^)]*\)\s*(?:\{|:)\s*)return /,"$1"+change.replace("initial","1")+(t.l.lang==="Python"?"\n        ":";\n    ")+"return ")
                if(broken===t.answer||!(await run(broken)).error)errors.push([label,"mutating preview passed"])
              }
              if(t.observation&&t.spec.fieldLab&&!r.error){
                let value=r.view.value
                for(const key of t.observation)value=value[key]
                const text=typeof value==="number"?String(Math.round(value*100)/100):
                  typeof value==="boolean"?(value?"True":"False"):value
                if(t.edge[1]!==text)errors.push([label,"field observation",text,t.edge[1]])
              }
              if(t.dashboard){
                const {field,path,input,expected}=t.dashboard
                const lab={...t.spec.fieldLab,cases:[input],expected:[expected]}
                const replay=await run(t.answer,{...t.spec,fieldLab:lab})
                if(replay.error)errors.push([label,"dashboard replay",replay.error])
                else{
                  let value=replay.view.value[field]
                  for(const k of path)value=k==="size"?Object.keys(value).length:value[k]
                  const text=typeof value==="number"?String(Math.round(value*100)/100):
                    typeof value==="boolean"?(value?"True":"False"):value
                  if(t.edge[1]!==text)errors.push([label,"dashboard prediction",text,t.edge[1]])
                }
              }
              if(t.old && t.spec.fieldLab?.report){
                const key=t.spec.fieldLab.labels[0]
                const wrongKey=t.answer.replace('return {"'+key+'": ','return {"extra_'+key+'": ')
                if(wrongKey===t.answer)errors.push([label,"dashboard mutation failed"])
                const keyError=await run(wrongKey)
                if(!keyError.error?.includes("key names"))errors.push([label,"wrong key diagnostic",keyError.error])
                if(!t.spec.fieldLab.series){
                  const reversed=t.answer.replace(/return (\{[^\n]+\})$/,"return dict(reversed(list($1.items())))")
                  if(reversed===t.answer||(await run(reversed)).error)errors.push([label,"reordered keys rejected"])
                  const badValue=t.answer.replace(/return (\{[^\n]+\})$/,'return {**$1, "'+key+'": "changed value"}')
                  const result=await run(badValue)
                  if(!result.error?.includes("calculation for '"+key+"'"))errors.push([label,"wrong value diagnostic",result.error])
                }
              }
            }
            if(t.series && t.spec.fieldLab?.reportKeys && t.p%10===9){
              const key=t.spec.fieldLab.reportKeys[0]
              const wrong=t.answer.replace('"'+key+'":','"extra_'+key+'":')
              if(!(await run(wrong)).error?.includes("key names"))errors.push([label,"report key diagnostic"])
              const reverse=t.answer.replace(/return (\{\n[\s\S]*\n    \})$/,"return dict(reversed(list($1.items())))")
              if(reverse===t.answer||(await run(reverse)).error)errors.push([label,"reordered report"])
              const changed=t.answer.replace(/return (\{\n[\s\S]*\n    \})$/,'return {**$1, "'+key+'": "wrong value"}')
              if(!(await run(changed)).error?.includes("calculation for '"+key+"'"))errors.push([label,"report calculation diagnostic"])
            }
            if(t.series && (t.p>=100 || t.p%10===9)){
              const broken={"Node.js":"function create(){}","C#":"Console.WriteLine(0);",React:"function App(){return null}",SQL:"SELECT 1",Python:"def solve(x): return None",JavaScript:t.l.model?"const scene = new THREE.Scene()":"function solve(x){return null}",Git:"git status",Shell:"echo missing",HTML:"<p>Empty</p>","Workflow YAML":"jobs: {}"}
              if(!(await run(broken[t.l.lang]||"incomplete")).error)errors.push([label,"wrong project passed"])
            }
          }
          host.remove()
          return errors
        }""", selected[i:i+20])
        failures+=result
        if result or i%100==0:
            print(i,result[:3],flush=True)
    assert not failures,len(failures)
    print(f"All {len(selected):,} answers and nonempty drafts checked",flush=True)

def relay_cards(p):
    # Exercise every prediction panel at phone width without having to earn
    # 1,100 projects. The separate play_relay flow uses the actual course UI.
    source=subprocess.check_output(["node","-e",'''process.stdout.write(require("esbuild").buildSync({
 stdin:{contents:"export * from './project-relay';export * from './src/curriculum/catalogue'",resolveDir:process.cwd()},
 format:"iife",globalName:"RelaySweep",bundle:true,write:false
}).outputFiles[0].text)'''],text=True)
    p.add_script_tag(content=source)
    counts=p.evaluate("""()=>{
     const {library,relayItem,relayPrediction}=RelaySweep
     const host=document.createElement("div")
     host.style="position:fixed;left:12px;top:0;width:336px;display:flex;background:#111;z-index:1000;overflow:auto;max-height:100vh"
     document.body.append(host)
     let cards=0,corrected=0,explain=0
     let wide=[]
     const esc=x=>{let p=document.createElement("p");p.textContent=x;return p.innerHTML}
     for(const c of library)for(const r of c.lessons.slice(0,c.mainCount).filter(r=>r.foundation?.mode==="Mini-project")){
       const data=relayItem(c,r), [,right,a,b,why]=data.edge
       let saves=0,advance=0
       const check=(valid,msg)=>{if(!valid)throw Error(c.id+' '+r.p+' '+msg)}
       const button=x=>Array.from(host.querySelectorAll("[data-relay]")).find(el=>el.textContent===String(x))
       function width(key){
        if(host.scrollWidth>host.clientWidth+1)wide.push([c.id,r.p,key,host.scrollWidth-host.clientWidth])
       }
       const wrong=cards%2?a:b
       relayPrediction(host,{...data,last:true,next:()=>advance++,finish:x=>{
          saves++
          check(x===wrong,"first choice")
          return [{title:r.title,helped:false,predicted:false}]
       }},esc,data.model.tasks[0].answer)
       if(data.trace){
         check(host.querySelector(".relayTrace").textContent===data.trace.input.trim(),"tracing input")
         check(host.querySelector(".relayCode pre").textContent===data.model.tasks[0].answer,"code as text")
         host.querySelector(".relayCode").open=true
         width("solution")
       }
       width("open")
       check(button(right)&&button(a)&&button(b),"three choices")
       button(wrong).click()
       check(button(wrong).disabled&&saves===1&&document.activeElement.id==="relayNote","hint")
       width("retry")
       if(cards%3===0){
         button(right).click()
         check(host.textContent.includes("Corrected with a hint"),"corrected")
         corrected++
       }else{
         if(cards%3===2)button(wrong===a?b:a).click()
         check(!host.querySelector("#continue26"),"no auto reveal")
         host.querySelector("#relayExplain").click()
         explain++
       }
       check(host.querySelector("p b").textContent===String(right),"answer shown")
       check(host.textContent.includes("Round complete · 0 / 1"),"first score kept")
       check(host.textContent.includes(why),"debrief")
       check(!!host.querySelector(".relayFeedback")===(!data.trace&&data.model.tasks[0].why!==why),"avoid repeating feedback")
       width("done")
       host.querySelector("#continue26").click()
       check(saves===1&&advance===1,"one result")
       cards++
     }
     host.remove()
     return {cards,corrected,explain,wide:wide.slice(0,12),count:wide.length}
    }""")
    assert counts=={"cards":1100,"corrected":367,"explain":733,"wide":[],"count":0},counts
    print("Relay panels at 360px",counts,flush=True)

def play_relay(p):
    def write(text):
        p.click("#editor26 .cm-content")
        p.keyboard.press("ControlOrMeta+a")
        p.keyboard.insert_text(text)
    def voyage():
        return p.evaluate("JSON.parse(localStorage.getItem('bytequest.save.v1')).voyage")
    def submit(answer):
        write(answer)
        p.click("#check26")
    def pick(t,correct=True,action="correct"):
        p.wait_for_selector("[data-relay]")
        assert not p.locator("#continue26").count()
        options=p.locator("[data-relay]")
        labels=options.all_text_contents()
        assert len(set(labels))==3
        assert not p.locator("#relayExplain").is_visible()
        options.nth(labels.index(str(t["edge"][1 if correct else 2]))).click()
        if not correct:
            note=p.locator("#relayNote")
            assert "Try once more" in note.inner_text()
            assert not p.locator("#continue26").count()
            assert p.locator("[data-relay]:disabled").count()==1
            assert p.evaluate("document.activeElement.id")== "relayNote"
            assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
            stored=voyage()["relay"][t["key"]]
            assert not stored["predicted"]
            if action=="correct":
                options.nth(labels.index(str(t["edge"][1]))).click()
                assert "Corrected with a hint" in p.inner_text(".relayCheck")
            else:
                if action=="miss":
                    options.nth(labels.index(str(t["edge"][3]))).click()
                    assert not options.count()
                    assert not p.locator("#continue26").count()
                p.click("#relayExplain")
                assert "Compare your prediction" in p.inner_text(".relayCheck")
            assert voyage()["relay"][t["key"]]==stored
        p.wait_for_selector("#continue26")
        assert not p.locator("[data-relay]").count()
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    def enter(ci):
        if 55<=ci<100:
            p.click("#studio")
            p.click(f'[data-act="track26:{ci-55}"]')
        else:
            p.click("#courses")
            p.click(f'[data-course="{ci}"]')
    def project(t):
        p.click(f'[data-pos26="{t["p"]}"]')
        p.click("#try26")
        submit(t.get("old",t["answer"]))
        p.wait_for_selector("#continue26")
        p.click("#outline")
    def check_blank():
        p.wait_for_selector("#editor26 .cm-content")
        assert editor_text(p, "#editor26 .cm-content").strip()==""
        assert not p.locator("#demo26").is_visible()
        assert not p.locator("#teach26").is_visible()
        assert not p.locator("#export26").count()
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    def snapshot():
        v=voyage()
        return [p.inner_text("#xp")]+[v.get(k) for k in ("learning","rewards","drafts","wins","notes","lessonXP","links")]
    py=[t for t in cases if t["id"]=="py" and t["p"] in (9,49,89)]
    enter(0)
    assert not p.locator("#startRelay").count()
    for t in py:
        project(t)
    p.click("#startRelay")
    before=snapshot()
    check_blank()
    write("cancelled draft")
    p.click("#outline")
    p.click("#startRelay")
    for i,t in enumerate([py[0],py[2],py[1]]):
        check_blank()
        if i==1:
            assert 'File contents · "A,2\\nB,10\\n" → ["A", "B"]' in p.inner_text("#challenge26")
        if i==2:
            assert '}, {"tag": "B", "weight": 5}], 3) → ["B"]' in p.inner_text("#challenge26")
        if i==0:
            p.click("#hint26")
            p.click("#hint26")
            assert p.locator("#hintText26 pre").count()==1
        if i==1:
            submit(t["old"])
            p.wait_for_function("!document.querySelector('#check26').disabled")
            assert not p.locator("[data-relay]").count()
            submit(t["near"])
            p.wait_for_function("!document.querySelector('#check26').disabled")
            assert not p.locator("[data-relay]").count()
        submit(t["answer"])
        pick(t,i!=2)
        if i==2:
            assert "Round complete · 1 / 3" in p.inner_text(".relayCheck")
        p.click("#continue26")
    assert snapshot()==before
    assert "1 / 3" in p.inner_text(".relayIntro")
    p.reload(timeout=90000)
    p.wait_for_selector("#courses")
    enter(0)
    assert "1 / 3" in p.inner_text(".relayIntro")
    p.click("#modal #close")
    print("Mixed round, reload, hint, failure, retry and missed prediction passed")
    for t in cases:
        # Python already has three wins from the mixed round.
        if t["id"]=="py" or t["p"]!=(29 if t["id"]=="js" else 9) or not (t.get("old") or t["id"] in ("js","css","sql","linux","gitops101","workai","studio36","studio45")):
            continue
        print("Relay",t["id"])
        enter(t["ci"])
        project(t)
        p.click("#startRelay")
        check_blank()
        before=snapshot()
        if t["id"]=="js":
            assert "index = 1 → Mia Training" in p.inner_text("#challenge26")
        if t.get("old"):
            submit(t["old"])
            p.wait_for_function("!document.querySelector('#check26').disabled")
            if t["spec"].get("coreRevision") or t["spec"].get("interfaceRevision") or t["spec"].get("toolsRevision"):
                assert not p.locator("[data-relay]").count()
                submit(t["near"])
                p.wait_for_function("!document.querySelector('#check26').disabled")
                assert p.inner_text("#feedback26").strip()
            elif t["spec"].get("webTest",{}).get("revision"):
                submit(t["near"])
                p.wait_for_function("!document.querySelector('#check26').disabled")
                assert any(token in p.inner_text("#feedback26") for token in ["Input ","Run ","Check both calls"]),p.inner_text("#feedback26")
            elif t["spec"].get("decision"):
                assert "Line " in p.inner_text("#feedback26") or "extra output" in p.inner_text("#feedback26")
                submit(t["near"])
                p.wait_for_function("!document.querySelector('#check26').disabled")
                assert any(label in p.inner_text("#feedback26") for label in t["spec"]["decision"]),p.inner_text("#feedback26")
            elif t["spec"].get("fieldLab",{}).get("report"):
                assert "dictionary" in p.inner_text("#feedback26")
            else:
                assert "previewPair(n, m)" in p.inner_text("#feedback26"),p.inner_text("#feedback26")
            assert not p.locator("[data-relay]").count()
        submit(t["answer"])
        action="miss" if t["id"] in ("js","studio36") else "reveal" if t["id"] in ("css","workai") else "correct"
        pick(t,False,action)
        assert "Round complete · 0 / 1" in p.inner_text(".relayCheck")
        p.click("#continue26")
        assert "0 / 1" in p.inner_text(".relayIntro")
        assert snapshot()==before
        p.click("#startRelay")
        check_blank()
        submit(t["answer"])
        if t.get("retry"):
            assert voyage()["relay"][t["key"]]["trace"]==1
            pick({**t,"edge":[None,t["retry"]]})
            assert voyage()["relay"][t["key"]]["trace"]==2
        else:
            pick(t)
        assert "Round complete · 1 / 1" in p.inner_text(".relayCheck")
        p.click("#continue26")
        assert snapshot()==before
        assert "1 / 1" in p.inner_text(".relayIntro")
        p.click("#modal #close")


def series_recall(p,enter,write):
    selected=[t for t in cases if t["p"]==16]
    assert len(selected)==(15 if framework else 20)
    exercised=False
    for t in selected:
        print("Recall",t["id"])
        enter(t)
        assert "Recall" in p.inner_text("#challenge26 h2")
        steps=t["steps"]
        assert len(steps)>=1
        for i,f in enumerate(steps):
            if not i and not exercised:
                p.click("#check26")
                assert "guess" in p.inner_text("#feedback26")
                write("wrong output")
                p.click("#check26")
                assert not p.locator("#continue26").count()
                assert p.inner_text("#feedback26").strip()
            write(f["answer"])
            assert not p.inner_text("#live27").strip()
            p.click("#check26")
            if not i and not exercised:
                result=p.evaluate("""([ci,pos])=>{
                    const v=JSON.parse(localStorage.getItem('bytequest.save.v1')).voyage
                    return v.learning['learn26_'+ci+'_'+pos+':mixed1:0']||v.learning['ai27_'+(ci-100)+'_'+pos+':mixed1:0']
                }""",[t["ci"],t["p"]])
                assert result["credit"]==10 and result["attempts"]==2,result
                exercised=True
            p.click("#continue26")
            if p.locator("#try26").is_visible():
                p.click("#try26")
        write(t["answer"])
        p.click("#check26")
        p.wait_for_selector("#continue26")
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        if t["id"] in ("studio1","studio16","studio24","trainai"):
            with p.expect_download() as outgoing:
                p.click("#export26")
            with zipfile.ZipFile(outgoing.value.path()) as archive:
                assert archive.testzip() is None
                for index,f in enumerate(steps,1):
                    name=next(n for n in archive.namelist() if n.endswith(f"Part-{index}-Prediction.txt"))
                    body=archive.read(name).decode().replace("\r\n","\n")
                    assert "\nYour prediction\n"+f["answer"]+"\n" in body
                    assert ("Recall" in body.splitlines()[0])==(index==1)
            print("Prediction export",t["id"])
    for flag in ["scaffold","reproduce"]:
        t=next(t for t in cases if t.get(flag) and t["id"]==("studio24" if framework else "studio2"))
        print(flag,t["id"],t["p"])
        enter(t)
        for f in t["steps"]:
            write(f["answer"])
            p.click("#check26")
            p.click("#continue26")
            if p.locator("#try26").is_visible():
                p.click("#try26")
        if flag=="scaffold":
            assert editor_text(p, "#editor26 .cm-content").strip()==""
            write("preserved")
            p.click("#hint26")
            assert p.text_content("#hintText26 pre")==t["scaffold"]
            assert editor_text(p, "#editor26 .cm-content").strip()=="preserved"
        else:
            before=p.evaluate("JSON.parse(localStorage.getItem('bytequest.save.v1')).voyage.learning")
            p.click("#check26")
            p.wait_for_selector('#feedback26:has-text("Failure reproduced")')
            assert p.evaluate("JSON.parse(localStorage.getItem('bytequest.save.v1')).voyage.learning")==before
        write(t["answer"])
        p.click("#check26")
        p.wait_for_selector("#continue26")

def warmups(p):
    applied="applied" in sys.argv
    academy="academy" in sys.argv or applied
    if academy:
        tracks=json.loads(subprocess.check_output(["node","tests/applied-teaching.test.cjs" if applied else "tests/academy-teaching.test.cjs","--cards"]))
        assert len(tracks)==(98 if applied else 113)
    else:
        tracks=[(i,0) for i in range(1,45)]
    for track,pos in tracks:
        if academy:
            p.click("#courses")
            card=p.locator(f'[data-course="{track}"]')
            if not card.is_visible():
                p.locator(".courseFamily",has=card).locator("summary").first.click()
            card.click()
        else:
            p.click("#studio")
            p.click(f'[data-act="track26:{track}"]')
        p.click(f'[data-pos26="{pos}"]')
        box=p.locator("[data-warmup]")
        box.wait_for()
        before=p.evaluate("localStorage.getItem('bytequest.save.v1')")
        options=box.get_by_role("button")
        assert options.count()==2
        responses=[]
        for i in range(2):
            options.nth(i).click()
            responses.append(box.get_by_role("status").inner_text())
            assert options.nth(i).get_attribute("aria-pressed")=="true"
        assert sum(text.startswith("Correct.") for text in responses)==1,track
        assert before==p.evaluate("localStorage.getItem('bytequest.save.v1')"),track
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),track
        p.click("#try26")
        p.wait_for_selector("#challenge26")
    print(len(tracks),"optional warm-ups checked on a phone layout")

def play(p):
    def enter(t):
        if 55<=t["ci"]<100:
            p.click("#studio")
            p.click(f'[data-act="track26:{t["ci"]-55}"]')
        else:
            p.click("#courses")
            card=p.locator(f'[data-course="{t["ci"]}"]')
            if not card.is_visible():
                p.locator(".courseFamily",has=card).locator("summary").first.click()
            card.click()
        p.click(f'[data-pos26="{t["p"]}"]')
        p.click("#try26")
    def write(text,editor="#editor26"):
        p.click(editor+" .cm-content")
        p.keyboard.press("ControlOrMeta+a")
        p.keyboard.insert_text(text)
    if mixed:
        for ci in dict.fromkeys(t["ci"] for t in cases):
            t=next(t for t in cases if t["ci"]==ci)
            print("Earlier code",t["id"],flush=True)
            enter(t)
            assert p.inner_text("#challenge26 h2")==t["caption"],t["id"]
            assert not editor_text(p, "#editor26 .cm-content").strip()
            write(t["start"])
            p.click("#check26")
            p.wait_for_function("!document.querySelector('#check26').disabled")
            assert not p.locator("#continue26").count()
            assert p.inner_text("#feedback26").strip()
            write(t["answer"])
            p.click("#check26")
            for forecast in [*t["steps"],None]:
                p.click("#continue26")
                if p.locator("#try26").is_visible():
                    p.click("#try26")
                if isinstance(forecast,dict):
                    p.click(f'[data-choice26="{forecast["choice"]}"]')
                    continue
                if forecast is None:
                    assert bool(editor_text(p, "#editor26 .cm-content").strip())==bool(t["current"]["start"])
                    write(t["current"]["answer"])
                else:
                    assert not editor_text(p, "#editor26 .cm-content").strip()
                    write(forecast)
                p.click("#check26")
            p.wait_for_selector("#continue26")
            assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
            with p.expect_download() as outgoing:
                p.click("#export26")
            with zipfile.ZipFile(outgoing.value.path()) as archive:
                assert archive.testzip() is None
                def read(suffix):
                    name=next(n for n in archive.namelist() if n.split("/")[-1]==suffix)
                    return archive.read(name).decode().replace("\r\n","\n").strip()
                lab=t["spec"].get("fieldLab")
                title="Lab guide.txt" if lab else "Exercise.txt"
                assert read("Earlier-"+title)==t["topic"].strip()
                assert read(title) in t["current"]["topic"]
                if lab:
                    assert json.loads(read("Earlier-Scenarios.json"))==lab["cases"]
                    assert json.loads(read("Scenarios.json"))!=lab["cases"]
                ext=t.get("ext") or t["spec"]["ext"]
                assert read("Part-1-Solution."+ext)==t["answer"].strip()
                last=2+len(t["steps"])
                assert read(f"Part-{last}-Solution."+ext)==t["current"]["answer"].strip()
                for i,step in enumerate(t["steps"],2):
                    if isinstance(step,str):
                        assert "\nYour prediction\n"+step+"\n" in read(f"Part-{i}-Prediction.txt")
                for extra in ["Inputs.txt","Inputs.json","Starting-data.sql","Starting-page.html"]:
                    if any(n.split("/")[-1]==extra for n in archive.namelist()):
                        assert read("Earlier-"+extra)
        return
    for ci in dict.fromkeys(t["ci"] for t in cases):
        t=next(row for row in cases if row["ci"]==ci and row["p"]%10==9 and row["p"]<100)
        print("Project",t["id"],flush=True)
        enter(t)
        write(t["answer"])
        if t["spec"].get("replay") or t["spec"].get("webTest",{}).get("inputs"):
            before=p.inner_text("#xp")
            example=p.get_by_role("button",name="Run worked example",exact=True)
            if t["spec"].get("webTest",{}).get("entry") or t["spec"].get("rule"):
                draft=editor_text(p, "#editor26 .cm-content")
                example.click()
                p.wait_for_selector('.opsPractice:has-text("Worked example ·")')
                assert not p.locator(".opsPractice .opsWarn").count(),t["id"]
                assert editor_text(p, "#editor26 .cm-content")==draft
                assert p.inner_text("#xp")==before
            p.get_by_role("button",name="Try draft",exact=True).click()
            p.wait_for_selector('.opsPractice:has-text("Draft ·")')
            assert p.inner_text("#xp")==before
            if t["id"]=="studio36":
                step=p.get_by_label("Ownership step")
                assert step.input_value()=="4"
                step.press("ArrowLeft")
                assert "Step 3 of 4" in p.inner_text(".opsPractice")
            if t["id"]=="systems":
                p.click(".inputLab summary")
                current=p.inner_text(".inputLab details pre")
                p.locator(".inputLab details input").nth(1).press("ArrowRight")
                assert p.inner_text(".inputLab details pre")!=current
            if t["id"]=="game":
                p.locator(".opsPractice input").press("ArrowRight")
                assert "Move 1 right" in p.inner_text(".opsPractice")
        p.click("#check26")
        p.wait_for_selector("#continue26")
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        if portable:
            with p.expect_download() as outgoing:
                p.click("#export26")
            with zipfile.ZipFile(outgoing.value.path()) as archive:
                assert archive.testzip() is None
                checker="verify.php" if t["id"]=="studio45" else "check.py"
                assert any(n.endswith(checker) for n in archive.namelist())
                solution=next(n for n in archive.namelist() if "-Solution." in n)
                assert archive.read(solution).decode().strip()==t["answer"].strip()
        if series and t["id"]=="studio12":
            slider=p.get_by_label("Inspect frame")
            slider.press("ArrowRight")
            assert "Frame 2" in p.inner_text(".fieldStep")
        if series and t["id"]=="studio8":
            assert p.locator(".fieldChart").count()>0
        if framework and t["id"]=="studio20":
            p.wait_for_function("document.querySelector('.fieldLab img')?.naturalWidth>0")
        if series and t["id"] in ["studio15","studio4","studio6","studio12","studio16","studio20","studio22","studio23","studio24","studio30"]:
            with p.expect_download() as outgoing:
                p.click("#export26")
            with zipfile.ZipFile(outgoing.value.path()) as archive:
                assert archive.testzip() is None
                needed={"studio16":"test_solution.py","studio20":"check_chart.py","studio22":"check_suite.py",
                        "studio23":"check.mjs","studio24":"check.mjs","studio30":"Program.cs","studio15":"test_solution.py","studio4":"Expected.json","studio6":"Starting-data.sql","studio12":"Frames.json"}
                exported=next(name for name in archive.namelist() if name.endswith(needed[t["id"]]))
                if t["id"]=="studio30":
                    source=archive.read(exported).decode("utf8")
                    assert source.count("static void Solve(")==1
                    assert source.count("Solve(tickets, snapshot, fares);")==5
                    for line in t["answer"].splitlines():
                        assert source.count(line)==1, line
        if design and t["id"] in ["blender","vibeai","skillai"]:
            with p.expect_download() as outgoing:
                p.click("#export26")
            with zipfile.ZipFile(outgoing.value.path()) as archive:
                assert archive.testzip() is None
                assert any(n.endswith({"blender":".py","vibeai":"kiosk.html","skillai":"SKILL.md"}[t["id"]]) for n in archive.namelist())
        if design and t["id"]=="objpy":
            choose_picker(p, 'bq-picker[aria-label="Object design language"]',label="Java")
            assert p.locator('bq-picker[aria-label="Object design language"]').evaluate('e=>e.value')=="32-9"
        cap=next(row for row in cases if row["ci"]==ci and row["p"]>=100)
        p.click("#findAll")
        p.fill("#query11",cap["brief"])
        p.click(f'[data-go11="project11/{ci}/{cap["p"]-100}"]')
        p.click(f'[data-task11="{cap["index"]}"]')
        p.wait_for_selector("#projectEditor")
        write(cap["answer"],"#projectEditor")
        p.click("#verify11")
        p.wait_for_selector("#pass11")
        print("Capstone",cap["id"],flush=True)
    if portable:
        p.click("#courses")
        p.click('[data-course="11"]')
        p.click("#modal .linkedProjects > summary")
        p.click('[data-linked-path="88"]')
        p.click("#modal .linkedProjects > summary")
        p.click('[data-linked-path="11"]')
        p.wait_for_selector('#modal [data-pos26="0"]')
        p.click('#modal #close')
    if framework:
        p.click("#courses")
        p.click('[data-course="5"]')
        p.click("#modal .linkedProjects > summary")
        p.click('[data-linked-path="77"]')
        p.click("#modal .linkedProjects > summary")
        p.click('[data-linked-path="5"]')
        p.wait_for_selector('#modal [data-pos26="0"]')
        p.click('#modal #close')
    if series and not framework and not portable:
        p.click("#courses")
        p.click('[data-course="0"]')
        p.click("#modal .linkedProjects > summary")
        p.click('[data-linked-path="55"]')
        p.click("#modal .linkedProjects > summary")
        p.click('[data-linked-path="0"]')
        p.wait_for_selector('#modal [data-pos26="0"]')
        p.click('#modal #close')
    if design or series:
        for id in (["studio31","studio32","studio33","studio34","studio36","studio41","studio42","studio44","studio45"] if portable else ["studio16","studio20","studio22","studio23","studio24","studio25","studio26","studio30"] if framework else ["trainai","studio1","studio7","studio12","studio14","studio15"] if series else ["objjava","blender","arch","workai","skillai"]):
            t=next(t for t in cases if t["id"]==id and len(t["steps"])>=1 and (not portable or t["p"]==16) and (series and (id!="trainai" or t["p"]==3) or design and any("choice" in f for f in t["steps"])))
            enter(t)
            for f in t["steps"]:
                if "choice" in f:
                    p.click(f'[data-choice26="{f["choice"]}"]')
                else:
                    write(f["answer"])
                    p.click("#check26")
                p.click("#continue26")
                if p.locator("#try26").is_visible():
                    p.click("#try26")
            write(t["answer"])
            p.click("#check26")
            p.wait_for_selector("#continue26")
            print("Sequence",id,flush=True)
        if series and not portable:
            series_recall(p,enter,write)
        return
    for id in ["cpp","react","db","qa","back"]:
        t=next(t for t in cases if t["id"]==id and t["prediction"])
        enter(t)
        write(t["prediction"])
        p.click("#check26")
        p.wait_for_selector("#continue26")
        p.click("#continue26")
        if p.locator("#try26").is_visible():
            p.click("#try26")
        write(t["answer"])
        p.click("#check26")
        p.wait_for_selector("#continue26")
        print("Forecast",id,flush=True)

with sync_playwright() as pw:
    webkit="webkit" in sys.argv
    browser=pw.webkit.launch() if webkit else pw.chromium.launch(channel=None if "chromium" in sys.argv else "chrome")
    errors=[]
    p=browser.new_page(viewport=dict(width=360 if "cards" in sys.argv else 390,height=844),offline=not webkit,reduced_motion="reduce")
    p.set_default_timeout(18000)
    p.on("pageerror",lambda error:errors.append(str(error)))
    p.on("request",lambda req:errors.append(req.url) if req.url.startswith(("http:","https:")) else None)
    try:
        p.goto(url,timeout=90000)
        start_python(p)
        if "warmups" in sys.argv:
            warmups(p)
        elif "cards" in sys.argv:
            assert relay,"Use relay cards to check all relay predictions."
            relay_cards(p)
        else:
            if "ui" not in sys.argv:
                workers(p)
            if "workers" not in sys.argv:
                (play_relay if relay else play)(p)
        assert not errors,errors
        print("All selected checks passed",flush=True)
    except Exception:
        print(errors[:4],p.evaluate("document.body.innerText.slice(-500)"),flush=True)
        raise
    finally:
        p.context.close()
        browser.close()
