from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 t=b.new_page(viewport=dict(width=1250,height=850),reduced_motion='reduce',offline=True)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto(Path('../outputs/ByteQuest.html').resolve().as_uri(),timeout=120000)
 t.wait_for_selector('#courses')
 result=t.evaluate("""async ()=>{
 const click=s=>document.querySelector(s).click()
 const tools=new Set(),pairs=new Set(),codes=new Set()
 for(let i=0;i<49;i++){
  click('#courses');click('[data-course="'+i+'"]');click('#outline14')
  const id=document.querySelector('#pick140').value
  if(!id)throw Error('Unmapped course '+i)
  tools.add(id)
  click('#close')
  click('[data-course="'+i+'"]');click('[data-index="0"]');click('#use14')
  if(document.querySelector('#pick140').value!==id)throw Error('Wrong tool '+i)
  click('#close')
  await new Promise(r=>setTimeout(r,35))
 }
 for(const id of tools){
  click('#courses');click('#fit14');click('[data-fit="'+id+'"]');click('#compare14')
  const choices=[...document.querySelector('#pick141').options].filter(o=>!o.disabled).map(o=>o.value)
  if(choices.length!==18||choices.includes(id))throw Error('Bad choices '+id)
  for(const alt of choices){
   const target=document.querySelector('#pick141');target.value=alt;target.dispatchEvent(new Event('change'))
   if(document.querySelector('#pick141').value!==alt)throw Error('Wrong pair '+alt)
   pairs.add([id,alt].sort().join('/'))
  }
  click('.fitTask summary');click('[data-code14="'+id+'"]')
  codes.add(document.querySelector('.reader h1').innerText)
  await new Promise(r=>setTimeout(r,30))
 }
 return [tools.size,pairs.size,codes.size]
 }""")
 print('Tools, pairs and distinct exercises',result,'errors',errors,flush=True)
 assert result==[19,171,19] and not errors
 b.close()
