"""Generate or verify worked results using the same offline Python as the game."""
from pathlib import Path
import json, subprocess, sys
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parent
url=(root.parent/"outputs"/"ByteQuest.html").as_uri()
bundle=subprocess.check_output(["node","-e","""
process.stdout.write(require('esbuild').buildSync({stdin:{contents:
  "export {executeLesson} from './runner';export * from './series-unit';export * from './series-ai';export * from './series-data';export * from './series-apps';export * from './studio-servers';export * from './studio-models'",
  resolveDir:process.cwd()},bundle:true,globalName:'Lab',format:'iife',write:false}).outputFiles[0].text)
"""],cwd=root).decode()

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel=None if "chromium" in sys.argv else "chrome")
    page=browser.new_page(offline=True)
    page.goto(url,timeout=90000)
    page.wait_for_selector("#predict")
    page.add_script_tag(content=bundle)
    traces={}
    for key in page.evaluate("Object.keys({...Lab.aiBanks,...Lab.dataBanks,...Lab.appBanks,...Lab.serverBanks,...Lab.modelBanks})"):
        traces[key]=page.evaluate("""async id=>{
            const bank=({...Lab.aiBanks,...Lab.dataBanks,...Lab.appBanks,...Lab.serverBanks,...Lab.modelBanks})[id]
            const results=[]
            for(const [j,u] of bank.entries()){
              const answer=Lab.functionFor(u,[0,1,2,3])
              const rows=[]
              for(const input of u.cases){
                const spec={fieldLab:{kind:u.kind||"studio",cases:[input],answer,practice:true}}
                const r=await Lab.executeLesson(document.createElement("div"),{lang:"Python",science:u.runtime||"core"},answer,spec).result
                if(r.error||r.view?.value?.length!==4)throw Error(id+" "+j+" "+r.error+"\\n"+answer)
                rows.push(r.view.value)
              }
              results.push(rows)
            }
            return results
        }""",key)
        assert len(traces[key])==10,key
        print(key,flush=True)
    browser.close()
target=root/"series-traces.json"
if "--write" in sys.argv:
    target.write_text("{\n"+",\n".join(' "'+key+'": [\n  '+",\n  ".join(json.dumps(unit,separators=(",",":")) for unit in value)+'\n ]' for key,value in traces.items())+"\n}\n")
else:
    assert traces==json.loads(target.read_text()),"Recheck worked results before updating series-traces.json."
