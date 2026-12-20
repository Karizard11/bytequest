"""Exercise HTML lessons in fresh, sandboxed previews using the production runner."""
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
const {library,plan,projectChecks}=m.exports, c=library[2], tests=[];
const add=(name,src,spec,expect="")=>tests.push({name,src,spec,expect});
for(const r of c.lessons.slice(0,c.mainCount)){
  const q=plan(2,r.p), n=r.p+1;
  if(q.anchorIndex!=null){
    const l=c.base.lessons[q.anchorIndex];
    add(n+" practice",l.trial,l.practice);
    add(n+" mission",l.answer,l.test);
  }else for(const t of q.tasks){
    if(t.l?.lang!=="HTML")continue;
    add(n+" answer",t.answer,t.spec);
    add(n+" draft","<p>Work in progress</p>",{});
    if(t.start.trim())add(n+" repair",t.start,t.spec,"reject");
    if(r.foundation)add(n+" empty page","<p>unfinished</p>",t.spec,"reject");
  }
}
for(let n=0;n<5;n++){
  const [t]=projectChecks(c,n);
  add("festival "+n,t.answer,t.spec);
  add("festival "+n+" unfinished","<h1>Festival</h1>",t.spec,"reject");
}
const check=(n,src,expect)=>add("alternative "+n,src,plan(2,n-1).tasks.at(-1).spec,expect);
check(16,"<OL><li>Queue<li>Scan<li>Board</OL>");
check(35,"<input name=reply id=x required type=email><label for=x>Reply</label>");
check(35,"<input name=reply type=email required placeholder=Reply>","Name the");
check(35,"<label>Reply<input name=reply type=email required disabled></label>","validation");
check(65,"<ul><li>North <ol><li>Bay</li><li>Hill</li></ol></li></ul>");
check(85,"<label>Seats<input type=number min=1 max=7 required></label>","reject 7");
check(87,"<label>Phone<input aria-describedby='a b'></label><p id=a>Dial</p><p id=b>Include area code</p>");
check(55,"<pre><code>dock unload</code></pre>","line breaks");
check(30,"<a href='#work' tabindex='-1'>Skip</a><nav><a href='#kit'>Tools</a></nav><main id=work><h1>Workshop</h1><h2 id=kit>Tools</h2><button type=button>Start</button></main>","keyboard");
for(const [source,reason] of [
  ["<main>\n<h1>Test</h2></main>","Line 2"],
  ['<label for="lost>Hi</label>',"quoted value"],
  ['<a href="#missing">Trips</a>',"needs a destination"],
  ["<p id=x ID=y>Test</p>","appears twice"],
  ["<h1>A</h1><h3>B</h3>","jump"],
  ["<img src='gem.svg'>","alt text"],
  ["<nav></nav><nav></nav>","distinct name"],
  ["<main></main><main></main>","main landmark"],
  ["<a id=x></a><p id=x>Second</p>","repeated"],
  ["<button></button>","name"],
  ["<label>Test<input aria-describedby=lost></label>","help text"],
])add("diagnostic "+reason,source,{html:[]},reason);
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
      for(const {name,src,spec,expect} of tests){
        const result=await Runner.executeLesson(host,{view:true,lang:"HTML"},src,spec).result;
        const error=result.error||"";
        if((expect ? !error || (expect!=="reject" && !error.includes(expect)) : error) ||
           /Time limit|Unknown HTML|is not a function|is not defined|Cannot read/.test(error))
          failures.push([name,expect||"pass",error||"accepted"]);
      }
      host.remove();
      return failures;
    }""", data["tests"][offset:offset+20])
    browser.close()
    for failure in failures:
        print(*failure, sep=" | ")
    print(len(data["tests"]), "HTML preview cases,", len(failures), "failures")
    sys.exit(bool(failures))
