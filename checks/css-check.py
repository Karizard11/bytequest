"""Exercise CSS lessons in fresh, sandboxed previews using the production runner."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
payload = subprocess.check_output(["node", "-e", r"""
const esbuild=require("esbuild"),m={exports:{}};
const build=opts=>esbuild.buildSync({...opts,bundle:true,write:false,minify:true}).outputFiles[0].text;
const code=build({stdin:{contents:"export * from './src/curriculum/catalogue'; export {projectChecks} from './project-checks'",resolveDir:process.cwd()},platform:"node"});
new Function("module","exports","require",code)(m,m.exports,require);
const {library,plan,projectChecks}=m.exports, c=library[3], tests=[];
const add=(name,src,l,spec,expect="")=>tests.push({name,src,l:{lang:"CSS",view:true,fixture:l.fixture},spec,expect});
for(const r of c.lessons.slice(0,c.mainCount)){
  const q=plan(3,r.p), n=r.p+1;
  if(q.anchorIndex!=null){
    const l=c.base.lessons[q.anchorIndex];
    add(n+" practice",l.trial,l,l.practice);
    add(n+" mission",l.answer,l,l.test);
  }else for(const t of q.tasks){
    if(t.l?.lang!=="CSS")continue;
    add(n+" answer",t.answer,t.l,t.spec);
    add(n+" draft",".test { color:red }",t.l,t.spec.css?{css:t.spec.css,practice:true}:{});
    if(r.foundation){
      add(n+" unrelated",".elsewhere { color: tomato; }",t.l,t.spec,"reject");
      if(t.start.trim())add(n+" repair",t.start,t.l,t.spec,"reject");
    }
  }
}
for(let n=0;n<5;n++){
  for(const t of projectChecks(c,n)){
    add("project "+n,t.answer,t.l,t.spec);
    add("incomplete "+n,"p { color: navy; }",t.l,t.spec,"reject");
  }
}
const check=(n,src,expect)=>{
  const t=plan(3,n-1).tasks.at(-1);
  add("variation "+n,src,t.l,t.spec,expect);
};
check(4,"article {color:#0000ff}");
check(6,".note {font-size:24px}","200%");
check(14,".notice {box-sizing:border-box; width:240px; padding:10px}");
check(36,".row{display:flex;gap:8px}@media(max-width:639px){.row{flex-direction:column}}");
check(36,".row{display:flex;gap:8px}@media(max-width:640px){.row{flex-direction:column}}","At 640px");
check(36,".row{display:flex;gap:8px}@media(max-width:638px){.row{flex-direction:column}}","Below 639px");
check(36,".row{display:flex;gap:8px}","Phone");
check(36,".row{display:flex;gap:8px;flex-direction:column}","Tablet");
check(40,".board {display:grid;gap:12px;grid-template-columns:1fr} @media(min-width:600px){.board{grid-template-columns:repeat(2,1fr)}}.board div {background:navy;color:white;padding:12px}","Desktop");
check(75,"button {outline:3px solid navy;outline-offset:3px}","outline-style");
check(75,"button:focus-visible {outline:solid #000080 3px;outline-offset:3px}");
check(96,"button{transition:background-color 0s}","no-preference");
const page=plan(3,99).tasks.at(-1)
check(100,page.answer.replaceAll("var(--ink)","navy"),"Changed --ink")
check(100,page.answer.replace("--ink: navy;","").replaceAll("var(--ink)","var(--ink, navy)"),"missing --ink")
check(100,page.answer.replace("640px","641px"),"At 640px")
check(100,page.answer.replace("640px","639px"),"Below 639px")
check(100,page.answer.replace("navy","rgb(0 0 128)"))
add("ungraded comparison",".board { display:block }",page.l,{...page.spec,practice:true},"")
const [final]=projectChecks(c,4);
add("missing filter",final.answer.split("body:has")[0],final.l,final.spec,"Ferries");
const frame=build({entryPoints:["frame.js"],format:"iife"});
const runner=build({entryPoints:["runner.js"],format:"iife",globalName:"Runner"});
console.log(JSON.stringify({tests,runner,frame}));
"""], cwd=root)
data = json.loads(payload)
with tempfile.NamedTemporaryFile(suffix=".html") as host, sync_playwright() as pw:
    webkit = "webkit" in sys.argv
    browser = pw.webkit.launch() if webkit else pw.chromium.launch(channel=None if "chromium" in sys.argv else "chrome")
    page = browser.new_page(offline=not webkit)
    # WebKit also blocks file navigation in offline mode.
    page.route("http://**/*", lambda route: route.abort())
    page.route("https://**/*", lambda route: route.abort())
    page.goto(Path(host.name).as_uri())
    page.evaluate("frame=>{window.PACK={frame}}", data["frame"])
    page.add_script_tag(content=data["runner"])
    failures = []
    for offset in range(0,len(data["tests"]),20):
        failures += page.evaluate("""async tests=>{
      const host=document.createElement('section'), failures=[];
      document.body.append(host);
      for(const {name,src,l,spec,expect} of tests){
        const job=Runner.executeLesson(host,l,src,spec);
        const result=await job.result;
        job.cancel();
        if(spec.css && result.views?.some(v=>!v.rows?.length || v.rows.some(x=>x.key.endsWith("fits") && x.target!=="fits")))
          failures.push([name,"viewport or reference failure",JSON.stringify(result.views.map(v=>[v.error,v.rows?.filter(x=>x.key==="fits")]))]);
        const error=result.error||"";
        if((expect ? !error || (expect!=="reject" && !error.includes(expect)) : error) ||
           /Time limit|Unknown CSS|is not a function|is not defined|Cannot read/.test(error))
          failures.push([name,expect||"pass",error||"accepted"]);
      }
      host.remove();
      return failures;
    }""", data["tests"][offset:offset+20])
    browser.close()
    for failure in failures:
        print(*failure, sep=" | ")
    print(len(data["tests"]), "CSS preview cases,", len(failures), "failures")
    sys.exit(bool(failures))
