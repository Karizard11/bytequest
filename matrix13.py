"""Exercise the packaged content in a separate, disposable Chrome profile."""
from pathlib import Path
from zipfile import ZipFile
from playwright.sync_api import sync_playwright
import json,sys,os
out=Path(os.environ.get('BYTEQUEST_OUTPUT','../outputs/ByteQuest-13')).resolve()
mobile='phone' in sys.argv
site='https://appassets.androidplatform.net/'
data=json.loads(Path('education-cases.json').read_text(encoding='utf8'))
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--allow-file-access-from-files','--disable-gpu'])
 p=b.new_page(viewport={'width':390,'height':810} if mobile else {'width':1366,'height':860},has_touch=mobile,is_mobile=mobile,reduced_motion='reduce')
 p.set_default_timeout(9000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 if mobile:
  apk=ZipFile(out/'ByteQuest-Android.apk')
  def route(r):
   name=r.request.url[len(site):]
   if name not in apk.namelist():return r.abort()
   r.fulfill(body=apk.read(name),content_type='text/html' if name.endswith('html') else 'text/javascript')
  p.route('**/*',route)
 url=site+'assets/index.html' if mobile else (out/'ByteQuest.html' if 'web' in sys.argv else Path('ports/ByteQuest.html').resolve()).as_uri()
 p.goto(url,timeout=90000)
 p.wait_for_selector('#courses')
 p.click('#courses')
 p.wait_for_selector('[data-course]',state='attached')
 result=p.evaluate("""async ()=>{
 const all=q=>[...document.querySelectorAll(q)]
 const click=q=>{const b=document.querySelector(q);if(!b)throw Error('Missing '+q);b.click()}
 const ids=all('[data-course]').map(b=>b.dataset.course)
 const reports=[]
 let stages=0,targets=0
 for(const ci of ids){
  click('[data-course="'+ci+'"]')
  const count=all('[data-pos26]').length
  if(count<=100)throw Error('Count for course '+ci)
  if(!document.querySelector('#swap13'))throw Error('Missing practice '+ci)
  click('#swap13')
  const first=all('[data-pos26]')[0]
  if(+first.dataset.pos26!==count)throw Error('Course '+ci+' optional boundary')
  click('#swap13')
  click('#tree13')
  if(all('[data-track13]').length!==2)throw Error('Branch count '+ci)
  for(let branch=0;branch<=1;branch++){
   click('[data-track13="'+branch+'"]')
   for(let stage=0;stage<5;stage++){
    click('[data-stage13="'+stage+'"]')
    const links=all('[data-proof13]')
    if(!links.length||!links.every(b=>+b.dataset.proof13<count))throw Error('Missing or invalid checkpoint '+ci)
    if(!document.querySelector('#own13')||!document.querySelector('#notes13'))throw Error('Missing draft '+ci)
    if(document.querySelector('#submit13'))throw Error('Unexpected unlocked checkpoint '+ci)
    stages++;targets+=links.length
    click('#return13')
   }
   click('#return13')
  }
  click('#close')
  reports.push([ci,count])
  await new Promise(r=>setTimeout(r,15))
 }
 return [ids.length, reports.reduce((n,r)=>n+r[1],0),stages,targets]
 }""")
 print(result,errors[:4])
 assert result[:3]==[65,7869,650] and not errors
 b.close()
