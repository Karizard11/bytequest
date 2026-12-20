"""Run the generated examples and exercises through the game's offline workers."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import subprocess,sys
build="""const esbuild=require('esbuild');const src="export {fieldLessons} from './field-engine';export {packs} from './field-cases';export {executeLesson} from './runner';export {library,plan} from './src/curriculum/catalogue'";
require('fs').writeFileSync('depth-harness.tmp',esbuild.buildSync({stdin:{contents:src,resolveDir:process.cwd()},bundle:true,minify:true,write:false,globalName:'DepthChecks'}).outputFiles[0].text)"""
subprocess.run(['node','-e',build],check=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--disable-gpu','--allow-file-access-from-files'])
 p=b.new_page()
 p.goto(Path('ports/ByteQuest.html').resolve().as_uri(),timeout=90000)
 p.wait_for_selector('#courses')
 p.evaluate(Path('depth-harness.tmp').read_text(encoding='utf8')+';window.QA=DepthChecks;true')
 problems=[]
 for lang in sys.argv[1:] or 'cs java cpp py js ts rust go lua php ruby'.split():
  data=p.evaluate("""async lang=>{
    const {fieldLessons,packs,executeLesson,library,plan}=window.QA
    const host=document.createElement('div')
    document.body.append(host)
    const failures=[],seen=new Set()
    async function run(t,key){
     if(!t.l || seen.has(key))return
     seen.add(key)
     let job=executeLesson(host,t.l,t.answer,t.spec)
     const result=await job.result;job.cancel()
     if(result.error)failures.push([t.caption,t.answer,result.error])
     if(t.project13){
      const mutation=t.start.includes('___')?t.start.replace('___','0'):t.start
      const broken=executeLesson(host,t.l,mutation,t.spec)
      const rejected=await broken.result
      broken.cancel()
      if(!rejected.error)failures.push([t.caption,'starter unexpectedly passed'])
     }
    }
    if(lang==='shared'){
     const covered=new Set()
     for(const c of library)for(const r of c.lessons.filter(r=>r.kind==='Shared')){
      const key=r.studio.source
      if(covered.has(key))continue
      const t=plan(c.ci,r.p).tasks.find(t=>t.l)
      if(t){
       await run(t,key)
       covered.add(key)
      }
     }
    }else if(lang==='applied'){
     for(let c of library)for(let r of c.lessons.filter(r=>r.depth&&!r.optional)){
      for(let t of plan(c.ci,r.p).tasks)await run(t,JSON.stringify([t.l?.lang,t.answer,t.spec]))
     }
    }else{
     for(let [name,{rows}] of Object.entries(packs)){
      const ls=fieldLessons(name,lang)
      for(let [i,d] of rows.entries()){
       const t=ls[i*2].make(()=>({})).tasks[1]
       await run(t,d.op)
      }
     }
    }
    host.remove()
    return [seen.size,failures]
  }""",lang)
  print(lang,data[0],len(data[1]),data[1][:4],flush=True)
  problems+=data[1]
 b.close()
 assert not problems,len(problems)
